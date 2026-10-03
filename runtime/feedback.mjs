/** Provider delivery adapters. This records emitted bytes, never 'model understood'. */
import fs from 'node:fs';
import path from 'node:path';
import {hash,inside,save} from './paths.mjs';
import {detectSource} from './detect.mjs';
export function compactFeedback(findings,{limit=8,seen=[]}={}){const known=new Set(seen),unique=new Map();for(const f of findings){const id=hash(JSON.stringify([f.rule_id,f.location,f.evidence]));if(!known.has(id))unique.set(id,{...f,fingerprint:id});}const all=[...unique.values()].sort((a,b)=>(a.priority??2)-(b.priority??2));return {items:all.slice(0,limit),pending:all.slice(limit).map(f=>f.fingerprint),fingerprints:all.slice(0,limit).map(f=>f.fingerprint)};}
export function providerPayload(provider,event,text){if(!text)return null;if(!['codex','claude','cursor','github'].includes(provider))throw Error('Unsupported delivery provider');if(provider==='cursor')return {additional_context:text};if(provider==='github')return {additionalContext:text};if(event==='Stop')return {decision:'block',reason:text};return {hookSpecificOutput:{hookEventName:'PostToolUse',additionalContext:text}};}
export function eventTargets(input){const t=input.tool_input??input.input??{};const direct=[t.file_path,t.path,t.target].filter(v=>typeof v==='string');const patch=String(t.patch??t.input??'');for(const m of patch.matchAll(/^\*\*\* (?:Update|Add) File: (.+)$/gm))direct.push(m[1]);return [...new Set(direct)];}
export function designHook({project,input,provider='codex'}){
 const configPath=inside(project,'.prismora/hooks.json',{exists:false});if(!fs.existsSync(configPath)||JSON.parse(fs.readFileSync(configPath)).enabled!==true)return null;
 const event=input.hook_event_name??'PostToolUse';if(!['PostToolUse','Stop'].includes(event))return null;
 const statePath=inside(project,'.prismora/feedback-state.json',{exists:false});let state=fs.existsSync(statePath)?JSON.parse(fs.readFileSync(statePath)):{};
 const session=typeof input.session_id==='string'?input.session_id:'unknown';if(session==='unknown'||! /^[a-zA-Z0-9_-]{1,128}$/.test(session)||['__proto__','constructor','prototype'].includes(session))return null;
 const old=state[session]??{seen:[],targets:[],stop_count:0};const targets=event==='Stop'?old.targets:eventTargets(input).map(v=>path.isAbsolute(v)?path.relative(project,v):v);
 const findings=[];const accepted=[];for(const target of targets){if(!/\.(?:html?|css|jsx|tsx|vue|svelte)$/.test(target))continue;try{inside(project,target);findings.push(...detectSource({project,target}).findings);accepted.push(target);}catch{/* Missing/deleted/escaping paths are never read. */}}
 if(event==='Stop'&&old.stop_count>=2)return null;
 const result=compactFeedback(findings,{seen:old.seen});if(!result.items.length)return null;
 const text='Prismora design feedback (observed source candidates; not an aesthetic verdict):\n'+result.items.map(f=>`- ${f.rule_id}: ${f.location.file}:${f.location.line}. ${f.message}`).join('\n')+`\n${result.pending.length} additional candidates deferred. Reproduce relevant issues before fixing. Preserve user scope; technical findings do not authorize unrelated changes. Transmission is emitted, not proof of model receipt.`;
 state[session]={seen:[...old.seen,...result.fingerprints].slice(-500),targets:[...new Set([...old.targets,...accepted])].slice(-100),stop_count:old.stop_count+(event==='Stop'?1:0),last_emission_sha256:hash(text)};save(project,'.prismora/feedback-state.json',state);return providerPayload(provider,event,text);
}
export function hookManifest({provider,command}){if(!['codex','claude','cursor','github'].includes(provider)||typeof command!=='string'||!command.trim())throw Error('Explicit provider and command required');if(provider==='cursor')return {hooks:{afterFileEdit:[{command:command+' hook --provider cursor'}]}};if(provider==='github')return {version:1,hooks:{postToolUse:[{type:'command',bash:command+' hook --provider github',timeoutSec:5}]}};return {hooks:{PostToolUse:[{matcher:'Edit|Write|apply_patch',hooks:[{type:'command',command:command+` hook --provider ${provider}`,timeout:5}]}]}};}
