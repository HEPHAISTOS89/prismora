import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {withExclusiveLock} from './lock.mjs';
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const payload = ['docs','README.md','bin','package.json','runtime','scripts','schemas','templates','src','assets','modes.json','LICENSE','THIRD_PARTY_NOTICES.md','vendor','extension'];
function roots({project,scope='project',home=os.homedir()}) {
  if (!['project','global'].includes(scope)) throw Error('Scope must be project or global.');
  if (scope==='project' && !project) throw Error('Project path is required.');
  const base=path.resolve(scope==='global'?home:project);
  return {base,skills:path.join(base,'.agents/skills'),data:path.join(base,scope==='global'?'.codex/prismora':'.prismora'),scope};
}
function safe(base,target) {
  if (target!==base && !target.startsWith(base+path.sep)) throw Error(`Path escapes target: ${target}`);
  let p=target;
  while (true) { if(fs.existsSync(p) || (()=>{try{return fs.lstatSync(p).isSymbolicLink();}catch{return false;}})()) {if(fs.lstatSync(p).isSymbolicLink() && !(['/var','/tmp'].includes(p) && fs.realpathSync(p)==='/private'+p)) throw Error(`Symlink is not allowed: ${p}`);} if(p===path.dirname(p)) break;p=path.dirname(p); }
}
function collect(dir,rel='',files=[]) {
  safe(dir,path.join(dir,rel));
  for(const name of fs.readdirSync(path.join(dir,rel)).sort()) {
    if(['node_modules','.git','research','evidence','__pycache__'].includes(name) || name.endsWith('.pyc')) continue;
    const r=path.join(rel,name),p=path.join(dir,r),s=fs.lstatSync(p);
    if(s.isSymbolicLink()) throw Error(`Source symlink is not allowed: ${p}`);
    if(s.isDirectory()) collect(dir,r,files); else if(s.isFile()) files.push([r,fs.readFileSync(p)]);
  } return files;
}
function desired(source,r) {
  if(!source) throw Error('Resource source is required.'); source=path.resolve(source);safe(source,source);
  const result=new Map(),skillRoot=path.join(source,'skills');safe(source,skillRoot);
  if(!fs.existsSync(skillRoot)) throw Error('Source must contain skills/.');
  for(const name of fs.readdirSync(skillRoot).sort()) if(/^prismora(?:-[a-z0-9-]+)?$/.test(name)) {
    const d=path.join(skillRoot,name);safe(source,d);
    if(!fs.statSync(d).isDirectory() || !fs.existsSync(path.join(d,'SKILL.md'))) throw Error(`Invalid skill resource: ${name}`);
    for(const [rel,b] of collect(d)) {
      result.set(path.join(r.skills,name,rel),b);
      // Keep a managed runtime-local corpus as well as the host discovery copy.
      result.set(path.join(r.data,'resources','skills',name,rel),b);
    }
  }
  if(!result.size) throw Error('No Prismora skills found in source.');
  for(const name of payload) {const p=path.join(source,name);safe(source,p);if(!fs.existsSync(p)) continue;
    const s=fs.lstatSync(p);const files=s.isDirectory()?collect(p):[[ '',fs.readFileSync(p) ]];
    for(const [rel,b] of files) result.set(path.join(r.data,'resources',name,rel),b);
  }return result;
}
function manifest(r) {
  const p=path.join(r.data,'install-manifest.json');safe(r.base,p);
  if(!fs.existsSync(p))return null;
  let m;try{m=JSON.parse(fs.readFileSync(p,'utf8'));}catch{throw Error('Invalid install manifest; restore a valid manifest before changing resources.');}
  if(!m || typeof m!=='object' || m.schema_version!==2 || !Array.isArray(m.files) || m.scope!==r.scope) throw Error('Unsupported install manifest.');
  for(const f of m.files) {
    if(!f || typeof f.path!=='string'||! /^[a-f0-9]{64}$/.test(f.sha256)) throw Error('Malformed owned file entry.');
    const p=path.resolve(r.base,f.path);safe(r.base,p);
    if(!p.startsWith(r.skills+path.sep)&&!p.startsWith(path.join(r.data,'resources')+path.sep)) throw Error('Manifest ownership escapes resource roots.');
  }return m;
}
function transaction(r,writes,deletes) {
  const backup=new Map();
  const targets=[...new Set([...writes.keys(),...deletes])];
  for(const p of targets) {safe(r.base,p);if(fs.existsSync(p)&&!fs.statSync(p).isFile()) throw Error(`Expected regular file: ${p}`);backup.set(p,fs.existsSync(p)?fs.readFileSync(p):null);}
  const created=[];
  const mkdir=p=> {if(fs.existsSync(p))return;mkdir(path.dirname(p));fs.mkdirSync(p);created.push(p);};
  try {for(const [p,b] of writes) {mkdir(path.dirname(p));const temp=p+'.prismora-'+crypto.randomUUID();try{fs.writeFileSync(temp,b,{flag:'wx'});fs.renameSync(temp,p);}finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}}for(const p of deletes)if(fs.existsSync(p))fs.unlinkSync(p);}
  catch(e) {for(const [p,b] of [...backup].reverse()) {if(b===null){if(fs.existsSync(p))fs.unlinkSync(p);}else fs.writeFileSync(p,b);}for(const p of created.reverse())try{fs.rmdirSync(p);}catch{}throw Error(`Resource transaction rolled back: ${e.message}`);}
}
function operateLocked(opts,mode,r) {
  safe(r.base,r.base); const old=manifest(r),next=mode==='uninstall'?new Map():desired(opts.source,r);
  const owned=new Map((old?.files??[]).map(f=>[path.resolve(r.base,f.path),f.sha256]));
  if(mode==='install'&&old) throw Error('Prismora is already installed; use update.');
  if(mode==='update'&&!old) throw Error('Prismora is not installed; use install.');
  const writes=new Map(),deletes=[],conflicts=[];
  for(const [p,h]of owned) {safe(r.base,p);if(fs.existsSync(p)&&(!fs.statSync(p).isFile()||hash(fs.readFileSync(p))!==h)) conflicts.push(path.relative(r.base,p));else if(!next.has(p))deletes.push(p);}
  for(const [p,b]of next) {safe(r.base,p);if(fs.existsSync(p)&&!owned.has(p)) conflicts.push(path.relative(r.base,p));else if(!fs.existsSync(p)||hash(fs.readFileSync(p))!==hash(b))writes.set(p,b);}
  if(conflicts.length) throw Error(`Resource conflict: ${[...new Set(conflicts)].join(', ')}. Preserve or move edited/unowned files before retrying.`);
  const mp=path.join(r.data,'install-manifest.json');
  if(mode==='uninstall'){if(old)deletes.push(mp);}else writes.set(mp,Buffer.from(JSON.stringify({schema_version:2,scope:r.scope,version:'0.2',files:[...next].map(([p,b])=>({path:path.relative(r.base,p),sha256:hash(b)}))},null,2)+'\n'));
  const result={schema_version:2,operation:mode,scope:r.scope,dry_run:!!opts.dryRun,changed:!!(writes.size||deletes.length),writes:[...writes.keys()].map(p=>path.relative(r.base,p)),removals:deletes.map(p=>path.relative(r.base,p)),limitations:['No tools, models, dependencies or browser installed.','Uninstall preserves project models, documents and unowned files.']};
  if(!opts.dryRun)transaction(r,writes,deletes);return result;
}
function operate(opts,mode){const r=roots(opts),lock=path.join(r.data,'install.lock');safe(r.base,lock);if(opts.dryRun){if(fs.existsSync(lock))throw Error('Installation locked; dry-run cannot promise a coherent snapshot. Inspect the writer before retrying.');return operateLocked(opts,mode,r);}return withExclusiveLock({root:r.base,lock},()=>operateLocked(opts,mode,r));}
export const installResources=opts=>operate(opts,'install');
export const updateResources=opts=>operate(opts,'update');
export const uninstallResources=opts=>operate(opts,'uninstall');
/** Presence is not runtime readiness. Resolve prerequisites without importing or installing them. */
export function doctor({project,home}={}) {
 const r=roots({project,home,scope:project?'project':'global'});safe(r.base,path.join(r.data,'install.lock'));
 const m=manifest(r),resourceRoot=path.join(r.data,'resources');
 const files=(m?.files??[]).map(f=>{const p=path.join(r.base,f.path);return {...f,status:!fs.existsSync(p)?'missing':!fs.statSync(p).isFile()?'invalid':hash(fs.readFileSync(p))===f.sha256?'current':'edited'};});
 const dependencyManifest=path.join(resourceRoot,'package.json');let dependencies=[];
 if(fs.existsSync(dependencyManifest)) {
  try {const pkg=JSON.parse(fs.readFileSync(dependencyManifest,'utf8')),require=createRequire(dependencyManifest);
   dependencies=Object.keys(pkg.dependencies??{}).map(name=>{try{return {name,status:'resolved',path:require.resolve(name)};}catch{return {name,status:'missing',recovery:'Provision this declared dependency explicitly in the installed resource environment; Prismora never installs dependencies silently.'};}});
  }catch(e){dependencies=[{name:'package.json',status:'invalid',reason:e.message}];}
 }
 const atomicRoot=path.join(resourceRoot,'skills/prismora-direction/references/atomic');let corpus={status:'missing',recovery:'Update owned resources from a complete Prismora source. The runtime needs its own skills corpus, not only host skill-discovery copies.'};
 try {const index=JSON.parse(fs.readFileSync(path.join(atomicRoot,'index.json'),'utf8'));if(!Array.isArray(index.policies)||!index.policies.length)throw Error('Invalid policy index');
  for(const policy of index.policies){if(!/^SC-[A-Z]+$/.test(policy.id))throw Error('Invalid policy ID');const entry=JSON.parse(fs.readFileSync(path.join(atomicRoot,policy.id+'.json'),'utf8'));if(!Array.isArray(entry.rules))throw Error('Invalid policy rules');}
  corpus={status:'available',policies:index.policies.length};
 }catch(e){corpus.reason=e.message;}
 const ownership=!!m&&files.every(f=>f.status==='current');
 const nodeSupported=Number(process.versions.node.split('.')[0])>=20;
 const cliPresent=fs.existsSync(path.join(resourceRoot,'bin/prismora.mjs'));
 const contextReady=ownership&&nodeSupported&&cliPresent&&corpus.status==='available';
 const ready=contextReady&&fs.existsSync(dependencyManifest)&&dependencies.every(d=>d.status==='resolved');
 return {schema_version:2,write_lock:{status:fs.existsSync(path.join(r.data,'install.lock'))?'present':'absent',recovery:'Do not remove an active or unknown lock. Inspect owner and interrupted operation before manual recovery.'},node:process.versions.node,installed:!!m,scope:r.scope,files,
  capabilities:{resource_ownership:ownership?'current':'not-current',node:nodeSupported?'supported':'unsupported',cli:cliPresent?'present':'missing',context_corpus:corpus,dependencies,context_runtime:{status:contextReady?'prerequisites-ready':'not-ready',commands:['context','guidance'],dependencies:'Node built-ins only',execution:'not-attempted'},runtime:{scope:'all-declared-dependencies',status:ready?'prerequisites-ready':'not-ready',execution:'not-attempted',limitations:['Resolution and owned hashes are prerequisite checks, not proof of CLI execution, browser availability or model receipt.']}},
  prerequisites:[{name:'Chromium',status:'unknown',recovery:'Run the complete Codex installer to provision Chromium; doctor does not launch or download it.'},{name:'Native tools and model access',status:'unknown',recovery:'Discover available tools in your Codex session.'}]};
}
