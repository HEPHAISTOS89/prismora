/** Provider delivery adapters. This records emitted bytes, never 'model understood'. */
import {withExclusiveLock} from './lock.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {hash,inside,save} from './paths.mjs';
import {buildGuidance} from './guidance.mjs';
import {detectSource} from './detect.mjs';
import {pendingModelDelivery,commitModelDelivery} from './model-loop.mjs';
function findingFingerprint(f){return hash(JSON.stringify([f.rule_id,f.location,f.evidence]));}
export function compactFeedback(findings,{limit=8,seen=[]}={}){const known=new Set(seen),unique=new Map();for(const f of findings){const id=findingFingerprint(f);if(!known.has(id))unique.set(id,{...f,fingerprint:id});}const all=[...unique.values()].sort((a,b)=>(a.priority??2)-(b.priority??2));return {items:all.slice(0,limit),pending:all.slice(limit).map(f=>f.fingerprint),fingerprints:all.slice(0,limit).map(f=>f.fingerprint)};}
export function providerPayload(provider,event,text){if(!text)return null;if(!['codex','claude','cursor','github'].includes(provider))throw Error('Unsupported delivery provider');if(provider==='cursor')return {additional_context:text};if(provider==='github')return {additionalContext:text};if(event==='Stop')return {decision:'block',reason:text};return {hookSpecificOutput:{hookEventName:event,additionalContext:text}};}
export function eventTargets(input){
 let t=input.tool_input??input.input??{};const tool=String(input.tool_name??'').split(/[.:/]/).at(-1);
 if(typeof t==='string'){if(t.length>1000000)return [];try{const parsed=JSON.parse(t);t=parsed&&typeof parsed==='object'?parsed:{input:t};}catch{t={input:t};}}
 if(!t||typeof t!=='object'||Array.isArray(t))return [];
 const direct=[t.file_path,t.path,t.target].filter(v=>typeof v==='string'&&v.length<=4096);
 // Only explicit patch arguments or the declared apply_patch tool. Never interpret shell commands.
 const raw=t.patch??t.input??(tool==='apply_patch'?t.command:'')??'';
 if(typeof raw==='string'&&raw.length<=1000000){for(const m of raw.matchAll(/^\*\*\* (?:Update File|Add File|Move to): (.+)$/gm)){if(m[1].length<=4096)direct.push(m[1].replace(/\r$/,''));}}
 return [...new Set(direct)].slice(0,100);
}
export function designHook(options){const project=fs.realpathSync(options.project);options={...options,project};const config=inside(project,'.prismora/hooks.json',{exists:false});if(!fs.existsSync(config)||JSON.parse(fs.readFileSync(config)).enabled!==true)return null;return withExclusiveLock({root:project,lock:inside(project,'.prismora/feedback.write.lock',{exists:false})},()=>unlockedDesignHook(options));}
function unlockedDesignHook({project,input,provider='codex'}){
 const configPath=inside(project,'.prismora/hooks.json',{exists:false});if(!fs.existsSync(configPath)||JSON.parse(fs.readFileSync(configPath)).enabled!==true)return null;
 const event=input.hook_event_name??'PostToolUse';if(!['PreToolUse','PostToolUse','Stop'].includes(event))return null;
 const statePath=inside(project,'.prismora/feedback-state.json',{exists:false});let state=fs.existsSync(statePath)?JSON.parse(fs.readFileSync(statePath)):{};
 const session=typeof input.session_id==='string'?input.session_id:'unknown';if(session==='unknown'||! /^[a-zA-Z0-9_-]{1,128}$/.test(session)||['__proto__','constructor','prototype'].includes(session))return null;
 const old=state[session]??{seen:[],targets:[],stop_count:0};
 if(event==='PreToolUse'){
  const targets=eventTargets(input).map(v=>path.isAbsolute(v)?path.relative(project,v):v),deliveries=[],fingerprints=[],seen=old.context_seen??[];
  for(const target of targets.slice(0,3)){
   try{
    inside(project,target);let pending=null,selectionUnavailable=false;
    try{pending=pendingModelDelivery({project,target,session,provider,event});}catch{selectionUnavailable=true;}
    let packet=pending??buildGuidance({project,target,mode:'repair',maxChars:3500});
    if(selectionUnavailable){const prefix='PRISMORA_SELECTION_UNAVAILABLE: selected packet is stale or unavailable; current canonical guidance follows, not a verified selected association.\n';packet={...packet,text:prefix+packet.text,fingerprint:hash(prefix+packet.fingerprint)};}
    if(!seen.includes(packet.fingerprint)){
     if(pending)commitModelDelivery({project,id:pending.id,session,provider,event});
     deliveries.push(packet.text);fingerprints.push(packet.fingerprint);
    }
   }catch{
    try{inside(project,target);const fingerprint=hash(JSON.stringify(['guidance-unavailable',target]));if(!seen.includes(fingerprint)){deliveries.push('PRISMORA_CONTEXT_UNAVAILABLE '+JSON.stringify({target,status:'unverified'})+'\nTargeted guidance did not assemble. Inspect canonical project/context configuration before design decisions; no empty or complete context is established.');fingerprints.push(fingerprint);}}catch{/* Invalid/deleted/escaping targets are not read. */}
   }
  }
  if(!deliveries.length)return null;
  const text=deliveries.join('\n\n')+`\n${Math.max(0,targets.length-3)} targets deferred. Emission does not establish host receipt.`;
  state[session]={...old,context_seen:[...seen,...fingerprints].slice(-100)};save(project,'.prismora/feedback-state.json',state);return providerPayload(provider,event,text);
 }
const targets=event==='Stop'?old.targets:eventTargets(input).map(v=>path.isAbsolute(v)?path.relative(project,v):v);
 const findings=[];const observations={};const errors=[];const started=Date.now();let deferredTargets=0;for(const [i,target] of targets.entries()){if(i>=3||Date.now()-started>2000){deferredTargets=targets.length-i;break;}if(!/\.(?:html?|css|jsx|tsx|vue|svelte)$/.test(target))continue;try{inside(project,target);const scan=detectSource({project,target,nativeTimeout:750});findings.push(...scan.findings);observations[target]={source_sha256:scan.source_sha256,native_executed:scan.native.status==='executed',findings:scan.findings};}catch(e){try{inside(project,target);errors.push({rule_id:'prismora-detector-unavailable',kind:'technical',priority:1,message:'Detector did not complete. Verify the pinned engine checksum and parser inputs locally; no clean result is established.',location:{file:target,line:null},evidence:{failure:true},status:'unverified'});}catch{/* Invalid/deleted/escaping paths are not read. */}}}
 if(event==='Stop'&&old.stop_count>=2)return null;
 const tracked=targets.filter(target=>{if(!/\.(?:html?|css|jsx|tsx|vue|svelte)$/.test(target))return false;try{inside(project,target);return true;}catch{return false;}});// State v2 is an active, per-target lifecycle, not a permanent session blacklist.
 // Retire absent findings only for lanes actually scanned. Failed/deferred targets
 // and unavailable native engines cannot prove resolution of earlier findings.
 const previous=old.lifecycle_version===2?(old.active_findings??{}):{};
 const active={...previous};
 for(const [target,scan] of Object.entries(observations)){
  const retained=(previous[target]??[]).filter(f=>f.rule_id.startsWith('impeccable-')&&!scan.native_executed);
  active[target]=[...scan.findings.map(f=>({rule_id:f.rule_id,fingerprint:findingFingerprint(f)})),...retained].slice(0,500);
 }
 for(const f of errors){const target=f.location.file;active[target]=[...(active[target]??[]).filter(x=>x.rule_id!==f.rule_id),{rule_id:f.rule_id,fingerprint:findingFingerprint(f)}].slice(-500);}
 const trackedTargets=[...new Set([...old.targets,...tracked])].slice(-100);
 // Bound stored metadata by the same target window; never store source snippets.
 for(const target of Object.keys(active))if(!trackedTargets.includes(target))delete active[target];
 const activeIds=new Set(Object.values(active).flat().map(f=>f.fingerprint));
 const seen=(old.lifecycle_version===2?old.seen:[]).filter(id=>activeIds.has(id));
 const result=compactFeedback([...findings,...errors],{seen});
 const next={...old,lifecycle_version:2,active_findings:active,seen,targets:trackedTargets,stop_count:event==='PostToolUse'?0:old.stop_count};
 if(!result.items.length){state[session]=next;save(project,'.prismora/feedback-state.json',state);return null;}
 const text='Prismora design feedback (observed source candidates; not an aesthetic verdict):\n'+result.items.map(f=>`- ${f.rule_id}: ${f.location.file}:${f.location.line}. ${f.message}`).join('\n')+`\n${result.pending.length} additional candidates and ${deferredTargets} targets deferred. Reproduce relevant issues before fixing. Preserve user scope; technical findings do not authorize unrelated changes. Transmission is emitted, not proof of model receipt.`;
 state[session]={...next,seen:[...seen,...result.fingerprints].slice(-500),stop_count:next.stop_count+(event==='Stop'?1:0),last_emission_sha256:hash(text)};save(project,'.prismora/feedback-state.json',state);return providerPayload(provider,event,text);
}
export function hookCapabilities(provider){if(!['codex','claude','cursor','github'].includes(provider))throw Error('Unsupported delivery provider');return {provider,stop:['codex','claude'].includes(provider),receipt:'not-established-by-manifest',limitations:['cursor','github'].includes(provider)?['No Stop hook generated; post-edit feedback only. Native host receipt is unproven.']:['Stop manifest schema supported; generation does not prove host dispatch or model receipt.']};}
export function hookManifest({provider,command}){if(!['codex','claude','cursor','github'].includes(provider)||typeof command!=='string'||!command.trim())throw Error('Explicit provider and command required');if(provider==='cursor')return {hooks:{afterFileEdit:[{command:command+' hook --provider cursor'}]}};if(provider==='github')return {version:1,hooks:{postToolUse:[{type:'command',bash:command+' hook --provider github',timeoutSec:5}]}};return {hooks:{Stop:[{hooks:[{type:'command',command:command+` hook --provider ${provider}`,timeout:5}]}],PreToolUse:[{matcher:provider==='codex'?'(^|[.:/])(Edit|Write|apply_patch)$':'Edit|Write|apply_patch',hooks:[{type:'command',command:command+` hook --provider ${provider}`,timeout:5}]}],PostToolUse:[{matcher:provider==='codex'?'(^|[.:/])(Edit|Write|apply_patch)$':'Edit|Write|apply_patch',hooks:[{type:'command',command:command+` hook --provider ${provider}`,timeout:5}]}]}};}
