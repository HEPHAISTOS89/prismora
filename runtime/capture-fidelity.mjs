/** Explicit local synthetic capture: controlled viewport, stable pixels, source revision. */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {hash,inside,localURL,save} from './paths.mjs';import {measureFidelity} from './fidelity.mjs';
export async function captureFidelity({project,url,reference,width,height,regions=[],sources=[],synthetic=false}){
 if(synthetic!==true)throw Error('Explicit synthetic-data confirmation required for local capture');
 if(![width,height].every(Number.isInteger)||width<240||height<240||width>4096||height>4096||width*height>16000000)throw Error('Bounded explicit viewport required');
 project=fs.realpathSync(project);const u=localURL(url);if(!Array.isArray(sources)||sources.length>50)throw Error('Bounded source revision list required');
 const fingerprints=()=>sources.map(target=>{const file=inside(project,target);if(fs.statSync(file).size>1000000)throw Error('Source revision exceeds bound');return {target,sha256:hash(fs.readFileSync(file))};});
 const before=fingerprints(),{chromium}=await import('@playwright/test');const browser=await chromium.launch();let result;
 try{
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,colorScheme:'light',reducedMotion:'reduce',serviceWorkers:'block',permissions:[],acceptDownloads:false});
  await context.route('**/*',r=>new URL(r.request().url()).origin===u.origin&&['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());await context.routeWebSocket('**/*',s=>s.close());
  const page=await context.newPage();page.on('popup',p=>p.close().catch(()=>{}));page.on('download',d=>d.cancel().catch(()=>{}));await page.goto(u.href,{waitUntil:'load',timeout:15000});await page.evaluate(()=>document.fonts.ready);
  if(new URL(page.url()).origin!==u.origin)throw Error('Capture origin changed');
  let previous=await page.screenshot({animations:'disabled'}),stable=null;
  for(let round=0;round<3;round++){await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));const current=await page.screenshot({animations:'disabled'});if(hash(previous)===hash(current)){stable=current;break;}previous=current;}
  if(!stable)throw Error('Rendered pixels changed during collection; no stable fidelity result');
  const after=fingerprints();if(JSON.stringify(before)!==JSON.stringify(after))throw Error('Authored source changed during collection; retry');
  const id=crypto.randomUUID(),relative=`.prismora/fidelity/${id}/render.png`,file=inside(project,relative,{exists:false});fs.mkdirSync(path.dirname(file),{recursive:true,mode:0o700});fs.writeFileSync(file,stable,{flag:'wx',mode:0o600});
  try{const metric=measureFidelity({reference,render:file,regions});result={schema_version:3,status:'observed-stable-capture',capture_id:id,render:relative,url:u.origin+u.pathname,viewport:{width,height,device_scale_factor:1,color_scheme:'light',reduced_motion:'reduce',screenshot_animations:'disabled'},sources:before,stable_pixel_sha256:hash(stable),browser_version:browser.version(),metric,limits:['Animations are disabled by the screenshot API; this controlled capture is not an unmodified animated state.',
'Two equal screenshot hashes establish sampled pixel stability, not a universal animation-free page.','Source revisions cover explicitly declared files only; omitted dependencies remain unknown.','Synthetic local initial state, not authenticated production, mobile touch behavior or design approval.']};save(project,`.prismora/fidelity/${id}/receipt.json`,result);}catch(e){fs.rmSync(path.dirname(file),{recursive:true,force:true});throw e;}
 }finally{await browser.close();}return result;
}
