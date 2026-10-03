/** Independent local pilot render capture. No aesthetic score; no remote requests. */
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {capturePrismora} from '../scripts/browser/probe.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const OUT=path.join(ROOT,'evidence/benchmarks/L1');
const allowed=['baseline','impeccable','taste','prismora'];
const arms=process.argv.slice(2);if(!arms.length||arms.some(x=>!allowed.includes(x)))throw new Error('Specify known local pilot arm');
const browser=await chromium.launch({channel:'chrome',headless:true});
try {for(const arm of arms){
 const out=path.join(OUT,arm);await fs.mkdir(out,{recursive:true});const results=[];
 for(const width of [1440,390,320]){
  const context=await browser.newContext({viewport:{width,height:width===1440?1000:844},serviceWorkers:'block'});
  const errors=[],external=[],requests=[];
  await context.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!=='http://127.0.0.1:4282'){external.push({origin:u.origin,type:route.request().resourceType()});return route.abort();}requests.push({path:u.pathname,method:route.request().method()});return route.continue();});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const response=await page.goto(`http://127.0.0.1:4282/${arm}/index.html`);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:path.join(out,`${width}-initial.png`),fullPage:true,animations:'disabled'});
  const probe=await capturePrismora(page);await fs.writeFile(path.join(out,`${width}-probe.json`),JSON.stringify(probe,null,2));
  const semantic=await page.evaluate(()=>({title:document.title,language:document.documentElement.lang,bodyText:document.body.innerText.slice(0,30000),headings:[...document.querySelectorAll('h1,h2,h3')].map(x=>({tag:x.tagName,text:x.textContent})),form:[...document.querySelectorAll('input,textarea,select')].map(x=>({tag:x.tagName,id:x.id,type:x.type,name:x.name,required:x.required,label:[...(x.labels||[])].map(y=>y.textContent)})),animations:document.getAnimations().map(a=>({targetTag:a.effect?.target?.tagName,targetId:a.effect?.target?.id,timing:a.effect?.getComputedTiming()}))}));await fs.writeFile(path.join(out,`${width}-semantics.json`),JSON.stringify(semantic,null,2));
  const axe=await new AxeBuilder({page}).analyze();await fs.writeFile(path.join(out,`${width}-axe.json`),JSON.stringify({violations:axe.violations,incomplete:axe.incomplete},null,2));
  await page.emulateMedia({reducedMotion:'reduce'});const reduced=await page.evaluate(()=>({matches:matchMedia('(prefers-reduced-motion: reduce)').matches,activeAnimations:document.getAnimations().filter(x=>x.playState==='running').map(a=>({target:a.effect?.target?.tagName,timing:a.effect?.getComputedTiming()}))}));await fs.writeFile(path.join(out,`${width}-reduced.json`),JSON.stringify(reduced,null,2));
  results.push({viewport:width,status:response.status(),horizontalOverflow:probe.document.horizontalOverflow,errors,external,requests,axeViolations:axe.violations.length,axeIncomplete:axe.incomplete.length,reducedMotion:reduced});await context.close();
 }
 await fs.writeFile(path.join(out,'initial-observations.json'),JSON.stringify({schema_version:1,kind:'actual-browser-observations',boundary:'local-fixture',arm,results,limits:['Initial states only; no user journey from these captures','Automated axe is not full accessibility','Screenshot and geometry are not aesthetic quality verdicts']},null,2));console.log(JSON.stringify({arm,initialStates:3,results:results.map(x=>({width:x.viewport,status:x.status,overflow:x.horizontalOverflow,errors:x.errors.length,external:x.external.length,axe:x.axeViolations}))}));
}}finally{await browser.close();}
