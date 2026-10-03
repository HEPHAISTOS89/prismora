import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {initProject} from '../../runtime/project.mjs';
import {verifyProject,validateJourney} from '../../runtime/verify.mjs';
test('actual Chrome declared form journey, negative controls, retest, provenance and unknown coverage',async()=>{
 const project=await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(),'prismora-journey-v2-')));
 const source=path.join(project,'index.html');
 const html=broken=>`<!doctype html><html lang="en"><meta charset="utf-8"><title>Local fixture</title><body><main><form><label>Name<input id="name" required></label><button type="submit">Save</button><p role="status"></p></form></main><script>document.querySelector('form').onsubmit=e=>{e.preventDefault();${broken?'':"document.querySelector('[role=status]').textContent='Saved locally';"}}</script></body></html>`;
 await fs.writeFile(source,html(true));const server=http.createServer(async(req,res)=>{res.setHeader('Content-Type','text/html');res.end(await fs.readFile(source));});await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const baseURL=`http://127.0.0.1:${server.address().port}`;
 initProject({project,url:baseURL,product:'Synthetic form'});const cp=path.join(project,'.prismora/config.json');const config=JSON.parse(await fs.readFile(cp,'utf8'));config.environment.boundary='local-fixture';await fs.writeFile(cp,JSON.stringify(config));
 const plan={schema_version:1,environment:'local-fixture',baseURL,coverage:{declared:['load','save'],excluded:['Live backend']},steps:[{type:'goto',url:'/',coverage_ids:['load'],expect:{type:'visible',locator:{role:'button',name:'Save'}}},{type:'fill',locator:{label:'Name'},value:'Synthetic',coverage_ids:['save'],expect:{type:'value',locator:{label:'Name'},value:'Synthetic'}},{type:'click',locator:{role:'button',name:'Save'},coverage_ids:['save'],expect:{type:'text',locator:{role:'status'},value:'Saved locally',timeout:150}}]};
 try{
  const failed=await verifyProject({project,plan,out:path.join(project,'.prismora','failed')});assert.equal(failed.status,'incomplete');assert.equal(failed.coverage.declared[1].status,'fail');
  await fs.writeFile(source,html(false));const out=path.join(project,'.prismora','retested');const passed=await verifyProject({project,plan,out});assert.equal(passed.status,'pass');assert.equal(validateJourney(passed,{project,artifactRoot:out}).valid,true);
  await fs.appendFile(source,'<!-- changed -->');assert.equal(validateJourney(passed,{project,artifactRoot:out}).valid,false);
  const unknown=await verifyProject({project,plan:{...plan,coverage:{declared:['load','save','undeclared-state'],excluded:[]}},out:path.join(project,'.prismora','unknown')});assert.equal(unknown.status,'incomplete');assert.equal(unknown.coverage.declared[2].status,'unknown');
  await assert.rejects(verifyProject({project,plan:{...plan,environment:'local-readonly'},out:path.join(project,'denied')}));
  const screenOnly=await verifyProject({project,plan:{...plan,steps:[{type:'screenshot'}],coverage:{declared:['screenshot-alone'],excluded:[]}},out:path.join(project,'.prismora','screen-only')});assert.equal(screenOnly.status,'incomplete');
  assert.equal(validateJourney({...passed,source_files:[{path:'../escape',sha256:'a'.repeat(64)}]},{project,artifactRoot:out}).valid,false);
  const tampered=structuredClone(passed);tampered.coverage.declared[0].step_indices=[99];assert.equal(validateJourney(tampered,{project,artifactRoot:out}).valid,false);
 }finally{await new Promise(resolve=>server.close(resolve));await fs.rm(project,{recursive:true,force:true});}
});
