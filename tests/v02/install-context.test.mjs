import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {installResources,updateResources,uninstallResources,doctor} from '../../runtime/install.mjs';
const source=fileURLToPath(new URL('../../',import.meta.url));
function fixture(t) {
 const project=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'prismora-installed-context-')));
 t.after(()=>fs.rmSync(project,{recursive:true,force:true}));
 fs.writeFileSync(path.join(project,'index.html'),'<main><button>Continue</button></main>');
 fs.writeFileSync(path.join(project,'PRODUCT.md'),'Synthetic creator portal. Preserve settlement semantics and permissions.');
 fs.writeFileSync(path.join(project,'DESIGN.md'),'Quiet typography and readable financial tables.');
 return {project,source,resources:path.join(project,'.prismora/resources')};
}
function run(bin,...args){const r=spawnSync(process.execPath,[bin,...args],{encoding:'utf8',timeout:30000});assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout);}
function mountDependencies(o){
 // Deliberate test-only mount, not an installer capability or implicit download.
 fs.symlinkSync(path.join(source,'node_modules'),path.join(o.resources,'node_modules'),'dir');
}
test('real installed CLI preserves routed context and guidance for every advertised mode',t=>{
 const o=fixture(t);installResources(o);mountDependencies(o);
 const installed=path.join(o.resources,'bin/prismora.mjs'),original=path.join(source,'bin/prismora.mjs');
 const modes=Object.keys(JSON.parse(fs.readFileSync(path.join(source,'modes.json'))).modes);
 for(const mode of modes){
  assert.equal(run(installed,'route',mode).mode,mode);
  const args=['--project',o.project,'--target','index.html','--mode',mode];
  const a=run(original,'context',...args),b=run(installed,'context',...args);
  assert.deepEqual(b,a,`context parity: ${mode}`);
  assert.deepEqual(run(installed,'guidance',...args),run(original,'guidance',...args),`guidance parity: ${mode}`);
 }
 assert.equal(doctor(o).capabilities.runtime.status,'prerequisites-ready');
 assert.equal(doctor(o).capabilities.runtime.execution,'not-attempted');
});
test('unprovisioned installed CLI boots and emits context/guidance without dependency mounts',t=>{
 const o=fixture(t);installResources(o);
 assert.equal(fs.existsSync(path.join(o.resources,'node_modules')),false);
 const installed=path.join(o.resources,'bin/prismora.mjs');
 const help=spawnSync(process.execPath,[installed,'--help'],{encoding:'utf8',timeout:30000});
 assert.equal(help.status,0,help.stderr);assert.match(help.stdout,/Prismora/);
 const args=['--project',o.project,'--target','index.html','--mode','repair'];
 assert.equal(run(installed,'context',...args).kind,'target-context');
 assert.equal(run(installed,'guidance',...args).kind,'model-guidance');
 const d=run(installed,'doctor','--project',o.project);
 assert.equal(d.capabilities.context_runtime.status,'prerequisites-ready');
 assert.equal(d.capabilities.context_runtime.execution,'not-attempted');
 assert.equal(d.capabilities.runtime.status,'not-ready');
 assert.equal(d.capabilities.runtime.scope,'all-declared-dependencies');
 assert.ok(d.capabilities.dependencies.some(v=>v.status==='missing'));
});
test('doctor reports missing dependencies and corpus separately from installation presence',t=>{
 const o=fixture(t);installResources(o);
 let d=doctor(o);assert.equal(d.installed,true);assert.equal(d.capabilities.context_corpus.status,'available');
 assert.ok(d.capabilities.dependencies.some(v=>v.status==='missing'));
 assert.equal(d.capabilities.runtime.status,'not-ready');assert.equal(d.capabilities.context_runtime.status,'prerequisites-ready');
 mountDependencies(o);assert.equal(doctor(o).capabilities.runtime.status,'prerequisites-ready');
 fs.unlinkSync(path.join(o.resources,'skills/prismora-direction/references/atomic/index.json'));
 d=doctor(o);assert.equal(d.installed,true);assert.equal(d.capabilities.context_corpus.status,'missing');assert.equal(d.capabilities.context_runtime.status,'not-ready');assert.equal(d.capabilities.runtime.status,'not-ready');
});
test('runtime corpus is owned: edits block update/uninstall; repaired files upgrade and remove safely',t=>{
 const o=fixture(t);installResources(o);mountDependencies(o);
 const corpus=path.join(o.resources,'skills/prismora-direction/references/atomic/index.json'),original=fs.readFileSync(corpus);
 fs.writeFileSync(corpus,'user changes');assert.throws(()=>updateResources(o),/Resource conflict/);assert.throws(()=>uninstallResources(o),/Resource conflict/);
 assert.equal(fs.readFileSync(corpus,'utf8'),'user changes');fs.writeFileSync(corpus,original);
 updateResources(o);assert.deepEqual(fs.readFileSync(corpus),original);
 fs.writeFileSync(path.join(o.resources,'user-note.txt'),'keep');uninstallResources(o);
 assert.equal(fs.existsSync(corpus),false);assert.equal(fs.existsSync(path.join(o.project,'.agents/skills/prismora/SKILL.md')),false);
 assert.equal(fs.readFileSync(path.join(o.resources,'user-note.txt'),'utf8'),'keep');
 assert.equal(fs.existsSync(path.join(o.resources,'node_modules')),true);assert.match(fs.readFileSync(path.join(o.project,'PRODUCT.md'),'utf8'),/Synthetic/);
});
test('update migrates an old manifest without claiming existing unowned corpus',t=>{
 const o=fixture(t);installResources(o);
 const mp=path.join(o.project,'.prismora/install-manifest.json'),m=JSON.parse(fs.readFileSync(mp));
 const corpusPrefix='.prismora/resources/skills/';const removed=m.files.filter(f=>f.path.startsWith(corpusPrefix));
 for(const f of removed)fs.unlinkSync(path.join(o.project,f.path));
 m.files=m.files.filter(f=>!f.path.startsWith(corpusPrefix));fs.writeFileSync(mp,JSON.stringify(m));
 const p=path.join(o.resources,'skills/prismora/SKILL.md');fs.writeFileSync(p,'user-owned');
 assert.throws(()=>updateResources(o),/Resource conflict/);assert.equal(fs.readFileSync(p,'utf8'),'user-owned');
 fs.unlinkSync(p);updateResources(o);assert.equal(doctor(o).capabilities.context_corpus.status,'available');
});
