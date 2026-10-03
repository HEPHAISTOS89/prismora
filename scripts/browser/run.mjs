#!/usr/bin/env node
/** Executes an allowlisted local browser plan; no arbitrary evaluation. */
import {chromium,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {capturePrismora} from './probe.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const types=new Set(['goto','click','fill','select','press','check','uncheck','setViewport','assert','screenshot']);
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export function localOrigin(value){const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&!u.hash;}
// Explicit fixture-only dev channel; strict default remains deny-all WebSockets.
export function isAllowedDevelopmentHmr(plan, value) {
  if (plan.allowDevHmr !== true || !['local-fixture','local-mock'].includes(plan.environment)) return false;
  try {
    const base = new URL(plan.baseURL), socket = new URL(value);
    return localOrigin(base.origin) && !socket.username && !socket.password
      && socket.protocol === (base.protocol === 'https:' ? 'wss:' : 'ws:')
      && socket.host === base.host && socket.pathname === '/_next/hmr'
      && !socket.hash && (!socket.search || (
        [...socket.searchParams.keys()].length === 1 && socket.searchParams.has('id')
        && /^[A-Za-z0-9_.-]{1,64}$/.test(socket.searchParams.get('id'))
      ));
  } catch { return false; }
}
function cleanURL(value){const u=new URL(value);u.search='';u.hash='';u.username='';u.password='';return u.toString();}
function locator(page,l){
  if(!l||typeof l!=='object')throw Error('locator required');
  if(l.role)return page.getByRole(l.role,{name:l.name,exact:l.exact??true});
  if(l.label)return page.getByLabel(l.label,{exact:l.exact??true});
  if(l.testid)return page.getByTestId(l.testid);
  if(l.css)return page.locator(l.css);
  throw Error('locator must specify role, label, testid or css');
}
export function validatePlan(p){
  if(p.schema_version!==1)throw Error('schema_version must be 1');
  if(!['local-fixture','local-mock','local-readonly'].includes(p.environment))throw Error('unsupported environment; production mutations denied');
  if(!localOrigin(new URL(p.baseURL).origin))throw Error('baseURL must be localhost');
  if(p.allowDevHmr !== undefined && typeof p.allowDevHmr !== 'boolean')throw Error('allowDevHmr must be an explicit boolean');
  if(p.allowDevHmr === true && !['local-fixture','local-mock'].includes(p.environment))throw Error('Development HMR requires a fixture/mock boundary');
  if(!Array.isArray(p.steps)||!p.steps.length)throw Error('steps required');
  if(!p.coverage||!Array.isArray(p.coverage.declared)||!p.coverage.declared.length||!Array.isArray(p.coverage.excluded))throw Error('explicit coverage required');
  for(const o of p.allowedOrigins??[])if(!localOrigin(o))throw Error('only explicit localhost allowedOrigins accepted');
  for(const s of p.steps){
    if(!types.has(s.type))throw Error(`unsupported step: ${s.type}`);
    if(['click','fill','select','press','check','uncheck'].includes(s.type)&&!['local-fixture','local-mock'].includes(p.environment))throw Error('interaction requires explicit safe local-fixture/local-mock boundary');
    if(!s.expect&&s.type!=='screenshot')throw Error('every non-screenshot step requires observable expect');
    if(s.type==='goto'){const u=new URL(s.url,p.baseURL);if(!localOrigin(u.origin))throw Error('external goto denied');}
  }
}
async function outcome(page,e){
  if(!e||typeof e!=='object')throw Error('expected observable outcome missing');
  const options={timeout:Math.min(e.timeout??5000,15000)};
  if(e.type==='url'){const actual=cleanURL(page.url());if(!actual.endsWith(e.endsWith??e.value))throw Error('URL expectation not met');return {type:e.type,actual};}
  if(e.type==='viewport'){const actual=page.viewportSize();if(actual.width!==e.width||actual.height!==e.height)throw Error('viewport expectation not met');return {type:e.type,actual};}
  if(e.type==='no-horizontal-overflow'){const p=await capturePrismora(page);if(p.document.horizontalOverflow)throw Error('horizontal overflow');return {type:e.type,actual:false};}
  const l=locator(page,e.locator);
  switch(e.type){
    case 'visible':await expect(l).toBeVisible(options);break;
    case 'hidden':await expect(l).toBeHidden(options);break;
    case 'text':await expect(l).toHaveText(e.value,options);break;
    case 'containsText':await expect(l).toContainText(e.value,options);break;
    case 'value':await expect(l).toHaveValue(e.value,options);break;
    case 'checked':await expect(l).toBeChecked(options);break;
    case 'unchecked':await expect(l).not.toBeChecked(options);break;
    case 'enabled':await expect(l).toBeEnabled(options);break;
    case 'disabled':await expect(l).toBeDisabled(options);break;
    case 'attribute':await expect(l).toHaveAttribute(e.name,e.value,options);break;
    case 'count':await expect(l).toHaveCount(e.value,options);break;
    default:throw Error(`unsupported expectation: ${e.type}`);
  }
  return {type:e.type,matched:true}; // Never export input values, even for value assertions.
}
export async function runPlan(plan,out){
  validatePlan(plan);
  out=path.resolve(out);try{await fs.lstat(out);throw Error('output directory already exists; refusing overwrite');}catch(e){if(e.code!=='ENOENT')throw e;}
  for(let ancestor=out;ancestor!==path.dirname(ancestor);ancestor=path.dirname(ancestor)){try{if((await fs.lstat(ancestor)).isSymbolicLink())throw Error('symlink output ancestor rejected');}catch(e){if(e.code!=='ENOENT')throw e;}}
  await fs.mkdir(out,{recursive:true});
  const allowed=new Set([new URL(plan.baseURL).origin,...(plan.allowedOrigins??[])]),network=[],allowedDevelopmentSockets=[],consoleErrors=[],httpErrors=[],steps=[],artifacts=[];
  const write=async(name,data)=>{const bytes=typeof data==='string'?Buffer.from(data):data;await fs.writeFile(path.join(out,name),bytes,{flag:'wx'});artifacts.push({path:name,sha256:sha(bytes)});};
  let browser,page,fatal;
  try{
    let channel=plan.browserChannel;
    if(channel&&!['chrome','chromium'].includes(channel))throw Error('browserChannel must be chrome or chromium');
    if(!channel){const candidates=['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/google-chrome-stable'];for(const candidate of candidates){try{await fs.access(candidate);channel='chrome';break;}catch{}}}
    browser=await chromium.launch({headless:true,...(channel==='chrome'?{channel:'chrome'}:{})});
    const ctx=await browser.newContext({viewport:plan.viewport??{width:1440,height:1000},reducedMotion:plan.reducedMotion??'reduce',serviceWorkers:'block'});
    await ctx.route('**/*',async route=>{const r=route.request(),u=new URL(r.url());if(!allowed.has(u.origin)){network.push({url:cleanURL(r.url()),method:r.method(),reason:'origin blocked'});await route.abort('blockedbyclient');}else if(plan.environment==='local-readonly'&&!['GET','HEAD','OPTIONS'].includes(r.method())){network.push({url:cleanURL(r.url()),method:r.method(),reason:'mutation blocked'});await route.abort('blockedbyclient');}else await route.continue();});
    await ctx.routeWebSocket('**/*',ws=>{if(isAllowedDevelopmentHmr(plan,ws.url())){allowedDevelopmentSockets.push({url:cleanURL(ws.url()),reason:'explicit same-origin Next development HMR'});ws.connectToServer();return;}network.push({url:cleanURL(ws.url()),method:'WEBSOCKET',reason:'websocket blocked'});ws.close();});
    ctx.on('page',p=>{if(page&&p!==page)p.close().catch(()=>{});});
    page=await ctx.newPage();page.on('response',r=>{if(r.status()>=400)httpErrors.push({url:cleanURL(r.url()),status:r.status()});});page.on('console',m=>{if(m.type()==='error')consoleErrors.push({type:'console',observation:'browser console error; raw message omitted to protect secrets'});});page.on('pageerror',()=>consoleErrors.push({type:'pageerror',observation:'uncaught page error; raw message omitted to protect secrets'}));
    for(let i=0;i<plan.steps.length;i++){
      const s=plan.steps[i],prefix=String(i+1).padStart(3,'0');let status='pass',observed,error;
      await write(`${prefix}-before.json`,JSON.stringify(await capturePrismora(page),null,2));
      try{
        switch(s.type){
          case 'goto':await page.goto(new URL(s.url,plan.baseURL).toString(),{waitUntil:'domcontentloaded',timeout:15000});break;
          case 'click':await locator(page,s.locator).click({timeout:5000});break;
          case 'fill':await locator(page,s.locator).fill(s.value,{timeout:5000});break;
          case 'select':await locator(page,s.locator).selectOption(s.value,{timeout:5000});break;
          case 'press':await locator(page,s.locator).press(s.key,{timeout:5000});break;
          case 'check':await locator(page,s.locator).check({timeout:5000});break;
          case 'uncheck':await locator(page,s.locator).uncheck({timeout:5000});break;
          case 'setViewport':await page.setViewportSize({width:s.width,height:s.height});break;
          case 'assert':break;
          case 'screenshot':break;
        }
        observed=s.expect?await outcome(page,s.expect):{type:'screenshot',actual:'captured; no interaction claim'};
      }catch(e){status='fail';error=String(e.message).split('\n')[0].slice(0,180);}
      await write(`${prefix}-after.json`,JSON.stringify(await capturePrismora(page),null,2));
      await write(`${prefix}.png`,await page.screenshot({fullPage:true}));
      steps.push({id:s.id??`step-${i+1}`,type:s.type,executed:true,status,action:s.type,expected:s.expect?.type??'screenshot capture',observation:observed?JSON.stringify(observed):error,method:s.type==='screenshot'?'screenshot':'browser-interaction',claim:s.type==='screenshot'?'visual':'interaction',artifact_paths:[`${prefix}-before.json`,`${prefix}-after.json`,`${prefix}.png`]});
      if(status==='fail'&&!plan.continueOnFailure)break;
    }
    if(plan.axe){const a=await new AxeBuilder({page}).analyze();await write('axe.json',JSON.stringify({violations:a.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,failureSummary:n.failureSummary}))})),incomplete:a.incomplete.map(v=>({id:v.id})),notice:'Automated checks do not prove full accessibility'},null,2));if(a.violations.length)fatal='automated accessibility violations';}
  }catch(e){fatal=String(e.message).split('\n')[0].slice(0,180);}
  finally{await browser?.close();}
  const passed=!fatal&&!network.length&&!consoleErrors.length&&!httpErrors.length&&steps.length===plan.steps.length&&steps.every(s=>s.status==='pass');
  const result={schema_version:1,kind:'journey',environment:{boundary:plan.environment,base_url:cleanURL(plan.baseURL)},model_identity:{status:'not-applicable'},created_at:new Date().toISOString(),coverage:plan.coverage,artifact_root:plan.artifact_root??null,steps,checks:steps,artifacts,source_files:plan.source_files??[],network,allowedDevelopmentSockets,consoleErrors,httpErrors,fatal:fatal??null,status:passed?'pass':'fail',notice:'Browser assertions prove only declared local coverage. No production or exact image model proof.'};
  await fs.writeFile(path.join(out,'evidence.json'),JSON.stringify(result,null,2),{flag:'wx'});return result;
}
async function cli(){const args=process.argv.slice(2);if(args.includes('--help')){console.log('node scripts/browser/run.mjs --plan <local JSON> --out <new directory>\nSemantic steps: goto click fill select press check uncheck setViewport assert screenshot; each non-screenshot requires expect. Local origins only.');return;}const pi=args.indexOf('--plan'),oi=args.indexOf('--out');if(pi<0||oi<0)throw Error('--plan and --out required');const result=await runPlan(JSON.parse(await fs.readFile(args[pi+1],'utf8')),args[oi+1]);console.log(JSON.stringify({status:result.status,steps:result.steps.length,fatal:result.fatal,blockedRequests:result.network.length}));if(result.status!=='pass')process.exitCode=1;}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)cli().catch(e=>{console.error(JSON.stringify({status:'fail',error:e.message}));process.exitCode=1;});
