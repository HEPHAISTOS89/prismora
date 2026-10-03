#!/usr/bin/env node
/** Actual local npx package experiment. No public npm release or global-user mutation. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const repo=fileURLToPath(new URL('../',import.meta.url));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const lab=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'prismora-npx-lab-')));
const target=path.join(lab,'project'),home=path.join(lab,'fake-home');fs.mkdirSync(target);fs.mkdirSync(home);
const steps=[];
function execute(argv,cwd=repo,expected=0){const r=spawnSync(argv[0],argv.slice(1),{cwd,encoding:'utf8',timeout:90000});steps.push({command:argv.map(a=>a.replaceAll(lab,'<disposable>')),expected_exit:expected,exit:r.status,output_sha256:hash((r.stdout??'')+(r.stderr??'')),passed:r.status===expected});if(r.status!==expected)throw Error(`Experiment failed: ${argv[0]} ${argv[1]}; exit ${r.status}: ${(r.stderr??'').slice(0,180)}`);return r.stdout;}
try{
 const packed=JSON.parse(execute(['npm','pack','--json','--pack-destination',lab]))[0];
 const forbidden=packed.files.filter(f=>f.path.split('/').some(s=>['research','evidence','.git','node_modules','__pycache__'].includes(s))||f.path.endsWith('.pyc')||f.path.split('/').some(s=>s.startsWith('.env')));
 if(forbidden.length)throw Error('Unsafe package content');const tar=path.join(lab,packed.filename);
 const npx=(...args)=>execute(['npx','--offline','--yes','--package',tar,'prismora',...args]);
 npx('--version');npx('install','--project',target,'--dry-run');if(fs.readdirSync(target).length)throw Error('Dry-run changed project');
 npx('install','--project',target);npx('init','--project',target,'--product','Synthetic npx lab');npx('update','--project',target);
 const doctor=JSON.parse(npx('doctor','--project',target));if(!doctor.installed||doctor.files.some(f=>f.status!=='current'))throw Error('Installed hashes not current');
 npx('uninstall','--project',target);if(!fs.existsSync(path.join(target,'PRODUCT.md'))||!fs.existsSync(path.join(target,'.prismora','model.json')))throw Error('Uninstall lost user project data');
 npx('install','--scope','global','--home',home);const globalDoctor=JSON.parse(npx('doctor','--scope','global','--home',home));if(globalDoctor.scope!=='global'||!globalDoctor.installed)throw Error('Fake-home global install not observed');npx('uninstall','--scope','global','--home',home);
 const report={schema_version:2,kind:'local-npx-laboratory',created_at:new Date().toISOString(),status:'pass',package:{name:packed.name,version:packed.version,sha256:hash(fs.readFileSync(tar)),files:packed.files.map(f=>f.path)},steps,source_files:['package.json','package-lock.json','bin/prismora.mjs','runtime/install.mjs','scripts/lab-npx-v02.mjs'].map(p=>({path:p,sha256:hash(fs.readFileSync(path.join(repo,p)))})),limitations:['Local tarball npx with cached dependencies; public npm registry publication/name ownership not tested.','Only disposable project and fake-home global targets modified.','Resource installation is not model execution, native plugin activation, browser availability or design superiority.']};
 const out=path.join(repo,'evidence','v02','npx-lab.json');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,steps:steps.length,package_files:packed.files.length,report:'evidence/v02/npx-lab.json'}));
}finally{fs.rmSync(lab,{recursive:true,force:true});}
