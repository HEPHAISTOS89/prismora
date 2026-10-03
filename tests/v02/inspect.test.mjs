import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {inspectProject,validateAudit} from '../../runtime/inspect.mjs';
const fixtures=fileURLToPath(new URL('./fixtures/',import.meta.url));
const listen=server=>new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve(`http://127.0.0.1:${server.address().port}`)));
const close=server=>new Promise(resolve=>server.close(resolve));

test('real Chrome: seeded technical defects, repair, legitimate pattern, source freshness and secret minimization',async()=>{
 const project=await fs.mkdtemp(path.join(os.tmpdir(),'prismora-inspect-'));
 await fs.cp(fixtures,project,{recursive:true});
 const server=http.createServer(async(req,res)=>{try{const data=await fs.readFile(path.join(project,req.url==='/'?'corrected.html':req.url.slice(1)));res.setHeader('Content-Type','text/html');res.end(data);}catch{res.statusCode=404;res.end('missing');}});
 const url=await listen(server);
 try{
  const defective=await inspectProject({project,url:`${url}/defective.html`});
  assert.equal(defective.coverage.states.length,3);
  assert.ok(defective.coverage.states.every(s=>s.navigation==='observed'&&s.geometry==='observed'&&s.accessibility==='observed'));
  for(const rule of ['horizontal-overflow','content-clipping','broken-image','runtime-error','axe:button-name','axe:color-contrast'])assert.ok(defective.findings.some(f=>f.rule===rule),rule);
  const localized=defective.findings.filter(f=>f.rule.startsWith('axe:'));assert.ok(localized.length);assert.ok(localized.every(f=>f.location.status==='localized-dom'&&f.location.selector.includes(':nth-of-type(')));
  assert.equal(defective.coverage.interactions,'not_attempted');assert.equal(defective.coverage.aesthetic,'unknown');
  for(const secret of ['INPUT_SECRET','STORAGE_SECRET','ERROR_SECRET','SECRET_SELECTOR_VALUE'])assert.ok(!JSON.stringify(defective).includes(secret));
  assert.ok(defective.findings.every(f=>!('html' in f.evidence)&&f.source_association.status==='unknown'));
  assert.equal((await validateAudit(defective,{project})).valid,true);
  await fs.appendFile(path.join(project,'defective.html'),'<!-- source changed -->');
  assert.equal((await validateAudit(defective,{project})).valid,false);
  const corrected=await inspectProject({project,url:`${url}/corrected.html`,capture:true,out:path.join(project,'.prismora','inspection.json')});
  assert.equal(corrected.status,'observed');assert.ok(!corrected.findings.some(f=>f.severity==='error'));
  assert.equal((await validateAudit(corrected,{project})).valid,true);
  for(const state of corrected.coverage.states)assert.ok((await fs.stat(path.join(project,'.prismora',state.screenshot))).size>100);
  const catalog=await inspectProject({project,url:`${url}/legitimate-pattern.html`,widths:[390]});
  assert.ok(catalog.findings.some(f=>f.category==='contextual'&&f.rule==='repeated-structure'));
  assert.equal(catalog.status,'observed');assert.ok(!catalog.findings.some(f=>f.category==='contextual'&&f.severity==='error'));
 }finally{await close(server);await fs.rm(project,{recursive:true,force:true});}
});

test('real Chrome: blocks external, mutation, WebSocket and permissions; rejects nonlocal/credential/query URLs',async()=>{
 const project=await fs.mkdtemp(path.join(os.tmpdir(),'prismora-network-'));
 let external=0,mutation=0,granted=0,denied=0,sw=0;
 const other=http.createServer((req,res)=>{external++;res.end('unexpected');});const externalURL=await listen(other);
 const template=await fs.readFile(path.join(fixtures,'network-control.html'),'utf8');
 await fs.writeFile(path.join(project,'index.html'),template.replace('EXTERNAL_ENDPOINT',externalURL).replace('WEBSOCKET_ENDPOINT',externalURL.replace('http:','ws:')));
 const server=http.createServer(async(req,res)=>{if(req.method!=='GET')mutation++;if(req.url==='/permission-granted')granted++;if(req.url==='/permission-denied')denied++;if(req.url==='/sw.js')sw++;res.setHeader('Content-Type','text/html');res.end(req.url==='/'?await fs.readFile(path.join(project,'index.html')):'OK');});const url=await listen(server);
 try{
  const report=await inspectProject({project,url,widths:[390]});
  assert.equal(report.coverage.states[0].navigation,'observed');
  assert.ok(report.network.blocked_external>=1);assert.ok(report.network.blocked_mutation>=1);assert.ok(report.network.blocked_websocket>=1);
  assert.equal(external,0);assert.equal(mutation,0);assert.equal(granted,0);assert.equal(denied,1);assert.equal(sw,0);
  assert.ok(!JSON.stringify(report).includes('SECRET_MUTATION_BODY'));
  for(const unsafe of ['https://example.com','http://user:pass@localhost','http://localhost/?token=secret','file:///tmp/a','http://127.0.0.1#secret'])await assert.rejects(inspectProject({project,url:unsafe}));
  await assert.rejects(inspectProject({project,url,widths:[390,390]}));
  await fs.writeFile(path.join(project,'user.json'),'{"keep":true}');
  await assert.rejects(inspectProject({project,url,out:path.join(project,'user.json')}));
  assert.equal(await fs.readFile(path.join(project,'user.json'),'utf8'),'{"keep":true}');
  await fs.symlink(path.join(project,'user.json'),path.join(project,'link.json'));
  await assert.rejects(inspectProject({project,url,out:path.join(project,'link.json')}));
  await assert.rejects(inspectProject({project,url,capture:true}));
  assert.equal((await validateAudit({...report,schema_version:1},{project})).valid,false);
  assert.equal((await validateAudit({...report,source_files:[{path:'../escape.html',sha256:'a'.repeat(64)}]},{project})).valid,false);
 }finally{await close(server);await close(other);await fs.rm(project,{recursive:true,force:true});}
});
