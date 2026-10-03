import fs from 'node:fs/promises';
import {inventorySources} from './project.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const EXT = /\.(html?|css|[cm]?js|jsx|tsx?|vue|svelte|json)$/i;
const SKIP = new Set(['node_modules','.git','.prismora','dist','build','coverage','outputs','test-results','playwright-report']);
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
async function inventory(project, exclude) {
  const root = await fs.realpath(project), files = [], exclusions = [];
  const authoredExclusions=new Set(inventorySources({project}).exclusions.filter(x=>!x.includes('*')&&!x.includes(' ')));
  let bytes = 0, entries = 0, truncated = false;
  async function walk(dir) {
    for (const entry of (await fs.readdir(dir, {withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
      if (++entries > 10000) { truncated=true; return; }
      const full = path.join(dir,entry.name), rel = path.relative(root,full).split(path.sep).join('/');
      if (entry.name.startsWith('.next')||authoredExclusions.has(rel)||full === exclude || entry.isSymbolicLink() || entry.name.startsWith('.env') || SKIP.has(entry.name)) { exclusions.push(rel); continue; }
      if (entry.isDirectory()) await walk(full);
      else if (entry.isFile() && EXT.test(entry.name)) {
        const stat = await fs.stat(full);
        if (files.length >= 500 || bytes + stat.size > 10*1024*1024) { truncated=true; continue; }
        const data=await fs.readFile(full); bytes+=data.length;
        files.push({path:rel,sha256:hash(data)});
      }
    }
  }
  await walk(root);
  return {files,scope:{extensions:EXT.source,excluded:exclusions.slice(0,100),excluded_truncated:exclusions.length>100,truncated,max_files:500,max_bytes:10*1024*1024,max_entries:10000,out_file:exclude && exclude.startsWith(root+path.sep)?path.relative(root,exclude):null}};
}
function localURL(value) {
  const url=new URL(value);
  if (!['http:','https:'].includes(url.protocol) || !['localhost','127.0.0.1','[::1]'].includes(url.hostname) || url.username || url.password || url.search || url.hash) throw new Error('Inspection requires a localhost HTTP URL without credentials, query, or fragment.');
  return url;
}
async function localizedAxeNode(page,target) {
  // Resolve internally; export only tag/nth-of-type structure, never raw IDs/classes/text.
  if(!Array.isArray(target)||target.length!==1||typeof target[0]!=='string')return {selector:null,status:'unknown',reason:'Frame/shadow target not localized by this bounded adapter.'};
  try {
    const node=page.locator(target[0]);if(await node.count()!==1)return {selector:null,status:'unknown',reason:'Target did not resolve uniquely.'};
    const selector=await node.evaluate(e=>{if(e.getRootNode()!==document)return null;const parts=[];for(let n=e;n&&n.nodeType===1;n=n.parentElement){if(parts.length>=32)return null;let i=1;for(let p=n.previousElementSibling;p;p=p.previousElementSibling)if(p.tagName===n.tagName)i++;parts.unshift(`${n.tagName.toLowerCase()}:nth-of-type(${i})`);}return parts.join(' > ');});
    return {selector,status:selector?'localized-dom':'unknown',...(selector?{}:{reason:'Structural depth exceeded bounded adapter.'})};
  }catch{return {selector:null,status:'unknown',reason:'Target became unavailable during localization.'};}
}
const association = () => ({status:'unknown',rationale:'Source hashes bind this observation to the inventory; no DOM-to-source map was established.'});

/** Read-only initial rendered state. Does not invoke product actions or upstream engines. */
export async function inspectProject({project,url,widths=[1440,390,320],out,capture=false}) {
  const target=localURL(url);
  if (!Array.isArray(widths) || !widths.length || widths.length>10 || widths.some(w=>!Number.isInteger(w)||w<200||w>3840) || new Set(widths).size!==widths.length) throw new Error('Provide 1–10 distinct integer widths between 200 and 3840.');
  const root=await fs.realpath(project);
  const destination=out ? path.resolve(out) : null;
  if(capture && !destination)throw new Error('Capture requires an output report path.');
  if(destination){
    if(path.extname(destination)!=='.json')throw new Error('Output report path must end in .json.');
    try{const stat=await fs.lstat(destination);if(stat.isSymbolicLink())throw new Error('unsafe');const prior=JSON.parse(await fs.readFile(destination,'utf8'));if(prior.kind!=='inspection'||prior.schema_version!==2)throw new Error('unsafe');}
    catch(error){if(error.code!=='ENOENT')throw new Error('Refusing to overwrite a symlink or non-inspection output file.');}
  }
  const sources=await inventory(root,destination);
  const report={schema_version:2,kind:'inspection',tool:{name:'prismora-inspect',implementation_sha256:hash(await fs.readFile(new URL(import.meta.url)))},captured_at:new Date().toISOString(),url:target.href,source_files:sources.files,source_scope:sources.scope,coverage:{requested_widths:widths,states:[],interactions:'not_attempted',aesthetic:'unknown'},findings:[],runtime_failures:[],network:{blocked_external:0,blocked_mutation:0,blocked_websocket:0},limitations:['Only initial unauthenticated page states are observed; no button, persistence, backend, real-device, or journey success is inferred.','Accessibility rules and geometry are diagnostics, not complete accessibility certification. Contrast can remain incomplete for imagery, overlays, complex backgrounds or inaccessible nodes.','GET-only same-origin requests are allowed; a server that mutates on GET cannot be guaranteed read-only.','DOM-to-source association and aesthetic quality are unknown. No input values, storage, DOM text, raw axe HTML or console messages are exported.']};
  const add=(width,rule,category,severity,rationale,location={},evidence={})=>report.findings.push({id:`finding-${report.findings.length+1}`,width,state:'initial',rule,category,severity,rationale,location,source_association:association(),evidence});
  let browser;
  try { browser=await chromium.launch({channel:'chrome',headless:true}); }
  catch { report.runtime_failures.push({code:'browser_unavailable',recovery:'Install Google Chrome, then rerun inspection; no browser coverage was obtained.'}); }
  if(browser) try {
    for(const width of widths) {
      const context=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',permissions:[],acceptDownloads:false});
      await context.route('**/*',async route=>{
        const request=route.request(); let parsed; try {parsed=new URL(request.url());} catch {return route.abort();}
        if(parsed.origin!==target.origin || parsed.username || parsed.password) {report.network.blocked_external++;return route.abort();}
        if(request.method()!=='GET') {report.network.blocked_mutation++;return route.abort();}
        await route.continue();
      });
      if(context.routeWebSocket) await context.routeWebSocket('**/*',socket=>{report.network.blocked_websocket++;socket.close();});
      else report.limitations.push('WebSocket blocking unavailable in this browser library.');
      const page=await context.newPage();
      page.on('popup',popup=>{popup.close().catch(()=>{});});
      let runtimeErrors=0,failedAssets=0;
      page.on('pageerror',()=>runtimeErrors++);
      page.on('response',response=>{if(response.status()>=400 && ['image','font','stylesheet','script'].includes(response.request().resourceType()))failedAssets++;});
      const state={width,state:'initial',navigation:'unknown',geometry:'not_attempted',accessibility:'not_attempted',interactions:'not_attempted',truncated:false}; report.coverage.states.push(state);
      try {
        const response=await page.goto(target.href,{waitUntil:'load',timeout:15000});
        if(!response || response.status()>=400) throw new Error('navigation failed');
        state.navigation='observed';
        const geometry=await page.evaluate(()=>{
          const selector=e=>{let parts=[];for(let n=e;n&&n.nodeType===1&&parts.length<8;n=n.parentElement){let i=1;for(let p=n.previousElementSibling;p;p=p.previousElementSibling)if(p.tagName===n.tagName)i++;parts.unshift(`${n.tagName.toLowerCase()}:nth-of-type(${i})`);}return parts.join(' > ');};
          const all=[...document.querySelectorAll('body *')], visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&s.opacity!=='0';};
          const nodes=all.slice(0,3000).filter(visible), overflow=[],clipping=[];
          for(const e of nodes){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.right>innerWidth+1||r.left< -1)overflow.push({selector:selector(e),x:Math.round(r.x),width:Math.round(r.width)});
            if((['hidden','clip'].includes(s.overflowX)&&e.scrollWidth>e.clientWidth+2)||(['hidden','clip'].includes(s.overflowY)&&e.scrollHeight>e.clientHeight+2))clipping.push({selector:selector(e)});}
          return {horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1,overflow:overflow.slice(0,30),clipping:clipping.slice(0,30),brokenImages:nodes.filter(e=>e.tagName==='IMG'&&e.complete&&e.naturalWidth===0).slice(0,30).map(e=>({selector:selector(e)})),sections:nodes.filter(e=>e.tagName==='SECTION').length,cardLike:nodes.filter(e=>['article','li'].includes(e.tagName.toLowerCase())&&getComputedStyle(e).borderRadius!=='0px').length,truncated:all.length>3000||overflow.length>30||clipping.length>30};
        });
        state.geometry='observed';state.truncated=geometry.truncated;
        if(geometry.horizontalOverflow)add(width,'horizontal-overflow','technical','error','The document extends beyond the declared viewport. Localize and test intended scroll regions before repair.',{}, {document_overflow:true});
        for(const location of geometry.overflow)add(width,'viewport-outside','technical','warning','Visible geometry extends outside the viewport; intentional carousels/off-canvas content may explain this observation.',location);
        for(const location of geometry.clipping)add(width,'content-clipping','technical','warning','Hidden/clip overflow contains content larger than its box; deliberate cropping is possible and requires contextual review.',location);
        for(const location of geometry.brokenImages)add(width,'broken-image','technical','error','An image completed without decoded pixels.',location);
        if(geometry.sections>=4 || geometry.cardLike>=6)add(width,'repeated-structure','contextual','hypothesis','Repeated sections or card-like regions were observed. This may be appropriate for catalog/data tasks; assess against product intent, not a universal style rule.',{}, {section_count:geometry.sections,card_like_count:geometry.cardLike});
        try {
          const axe=await new AxeBuilder({page}).analyze();
          state.accessibility='observed';state.accessibility_counts={violations:axe.violations.length,incomplete:axe.incomplete.length};
          for(const violation of axe.violations)for(const node of violation.nodes.slice(0,30)){const location=await localizedAxeNode(page,node.target);add(width,`axe:${violation.id}`,'technical',violation.impact==='critical'||violation.impact==='serious'?'error':'warning',`Accessibility rule ${violation.id} reported ${violation.impact||'unspecified'} impact. Review the rendered node and rule documentation.`,{...location,rule_url:violation.helpUrl},{impact:violation.impact});}
          if(axe.violations.some(v=>v.nodes.length>30))state.truncated=true;
          if(axe.incomplete.length)report.limitations.push(`Width ${width}: ${axe.incomplete.length} accessibility rules require manual review; contrast completeness is not asserted.`);
        } catch {state.accessibility='unavailable';report.runtime_failures.push({code:'accessibility_scan_failed',width});}
        if(capture) {
          if(!destination)throw new Error('Capture requires an output report path.');
          const file=path.join(path.dirname(destination),`inspection-${Date.now()}-${width}.png`);await fs.mkdir(path.dirname(file),{recursive:true});
          await page.screenshot({path:file,fullPage:false,mask:[page.locator('input,textarea,[contenteditable]')]});state.screenshot=path.basename(file);
          report.limitations.push('Requested screenshots mask editable controls only; other displayed content may be private. Keep artifacts local.');
        }
      } catch {state.navigation=state.navigation==='observed'?'observed':'failed';report.runtime_failures.push({code:'page_inspection_failed',width,recovery:'Check the local URL and server, then rerun.'});}
      if(runtimeErrors)add(width,'runtime-error','technical','error','Page JavaScript emitted unhandled errors. Messages are omitted to avoid exporting secrets.',{}, {count:runtimeErrors});
      if(failedAssets)add(width,'asset-response-failure','technical','error','Same-origin script/style/font/image responses returned HTTP errors.',{}, {count:failedAssets});
      await context.close();
    }
  } finally {await browser.close();}
  report.status=report.runtime_failures.length || report.coverage.states.length!==widths.length?'incomplete':report.findings.some(f=>f.category==='technical'&&f.severity==='error')?'technical_findings':'observed';
  if(sources.scope.truncated)report.limitations.push('Source inventory truncated; freshness applies only to listed files.');
  if(destination){await fs.mkdir(path.dirname(destination),{recursive:true});await fs.writeFile(destination,JSON.stringify(report,null,2)+'\n');}
  return report;
}

/** Freshness/shape validation is not cryptographic proof that an inspection ran. */
export async function validateAudit(report,{project}) {
  const errors=[];
  if(!report||report.schema_version!==2||report.kind!=='inspection'||!Array.isArray(report.source_files)||!Array.isArray(report.findings)||!Array.isArray(report.coverage?.states)||!Array.isArray(report.coverage?.requested_widths))return {valid:false,status:'invalid',errors:['Unsupported or malformed inspection report.']};
  const root=await fs.realpath(project),seen=new Set();
  for(const file of report.source_files){
    if(!file||typeof file.path!=='string'||path.isAbsolute(file.path)||file.path.split(/[\\/]/).includes('..')||! /^[a-f0-9]{64}$/.test(file.sha256)||seen.has(file.path)){errors.push('Invalid source file record.');continue;}
    seen.add(file.path);
    try {const full=await fs.realpath(path.join(root,file.path));if(!full.startsWith(root+path.sep))throw new Error();if(hash(await fs.readFile(full))!==file.sha256)errors.push(`Source changed: ${file.path}`);}catch {errors.push(`Source unavailable: ${file.path}`);}
  }
  const exclusion=report.source_scope?.out_file;
  const safeExclusion=typeof exclusion==='string'&&!path.isAbsolute(exclusion)&&!exclusion.split(/[\\/]/).includes('..')?path.join(root,exclusion):null;
  const current=await inventory(root,safeExclusion);
  if(!report.source_scope?.truncated)for(const file of current.files)if(!seen.has(file.path))errors.push(`Source inventory changed: ${file.path}`);
  for(const finding of report.findings)if(!['technical','contextual'].includes(finding.category)||!report.coverage.requested_widths.includes(finding.width)||typeof finding.rationale!=='string'||!finding.source_association || (finding.category==='contextual' && finding.severity!=='hypothesis') || (finding.category==='technical' && !['error','warning'].includes(finding.severity)))errors.push('Malformed finding.');
  const observedWidths=new Set();
  for(const state of report.coverage.states){if(!report.coverage.requested_widths.includes(state.width)||observedWidths.has(state.width)||state.state!=='initial'||state.interactions!=='not_attempted')errors.push('Malformed or duplicate coverage state.');observedWidths.add(state.width);}
  if(report.coverage.interactions!=='not_attempted'||report.coverage.aesthetic!=='unknown')errors.push('Unsupported interaction or aesthetic claim.');
  return {valid:errors.length===0,status:errors.length?'stale_or_invalid':'source_current',errors,limitations:['Validation establishes listed source freshness and report shape, not receipt authenticity or successful journeys.',...(report.source_scope?.truncated||current.scope.truncated?['Source inventory is bounded/truncated; unlisted sources are not verified.']:[])]};
}
