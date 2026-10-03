import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const bin=fileURLToPath(new URL('../../bin/prismora.mjs',import.meta.url));
const run=(...args)=>spawnSync(process.execPath,[bin,...args],{encoding:'utf8'});
test('real CLI project lifecycle, helpful errors, owned updates and retained user data',async()=>{
 const project=await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(),'prismora-cli-')));
 try{
  assert.equal(run('--help').status,0);assert.match(run('--help').stdout,/not proof of a registered/);
  assert.equal(run('install','--project',project,'--dry-run').status,0);assert.equal((await fs.readdir(project)).length,0);
  let r=run('install','--project',project);assert.equal(r.status,0,r.stderr);
  r=run('init','--project',project,'--product','Synthetic');assert.equal(r.status,0,r.stderr);
  assert.equal(run('update','--project',project).status,0);
  r=run('doctor','--project',project);assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).installed,true);
  assert.equal(run('route','redesign').status,0);assert.equal(run('route','invented').status,1);
  assert.equal(run('init','--wat').status,1);assert.equal(run('init','--project').status,1);
  assert.equal(run('uninstall','--project',project).status,0);
  assert.match(await fs.readFile(path.join(project,'PRODUCT.md'),'utf8'),/Synthetic/);
  assert.equal(JSON.parse(run('doctor','--project',project).stdout).installed,false);
 }finally{await fs.rm(project,{recursive:true,force:true});}
});
