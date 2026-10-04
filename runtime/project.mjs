import {withExclusiveLock} from './lock.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const exclusions=['.git','.agents','.codex','node_modules','.prismora','.cache','.vite','.vite-cache','dist','build','coverage','test-results','playwright-report','research','evidence','package-lock.json'];
function root(project){if(!project)throw Error('Project path required.');const r=path.resolve(project);check(r);return r;}
function check(p){let c=p;while(true){try{if(fs.lstatSync(c).isSymbolicLink() && !(['/var','/tmp'].includes(c) && fs.realpathSync(c)==='/private'+c))throw Error(`Symlink not allowed: ${c}`);}catch(e){if(e.code!=='ENOENT')throw e;}if(c===path.dirname(c))break;c=path.dirname(c);}}
function file(r,name){const p=path.join(r,'.prismora',name);check(p);return p;}
function read(r,name){const p=file(r,name);try{return JSON.parse(fs.readFileSync(p,'utf8'));}catch(e){throw Error(`Cannot read ${name}: ${e.code==='ENOENT'?'run prismora init first':'invalid JSON'}`);}}
function write(p,obj){check(p);fs.mkdirSync(path.dirname(p),{recursive:true});const tmp=p+'.'+crypto.randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(obj,null,2)+'\n',{flag:'wx'});fs.renameSync(tmp,p);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}}
// Read static distDir literals only; never execute project configuration or read env files.
function generatedOutputRoots(r) {
  const roots = new Set()
  for (const name of ['next.config.js','next.config.mjs','next.config.cjs','next.config.ts']) {
    const p = path.join(r,name)
    if (!fs.existsSync(p)) continue
    const stat = fs.lstatSync(p)
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 262144) continue
    const source = fs.readFileSync(p,'utf8')
    for (const match of source.matchAll(/\bdistDir\s*:\s*(['"])([^'"\r\n]+)\1/g)) {
      const value = match[2]
      if (path.isAbsolute(value) || value.split(/[\\/]/).includes('..')) continue
      const relative = value.replaceAll('\\','/').replace(/\/$/,'')
      // Text-only config discovery is not authoritative enough to suppress authored roots.
      const segments = relative.split('/').filter(segment => segment && segment !== '.')
      if (segments.some(segment => ['src','docs','app','pages','public','tests','config','runtime','scripts'].includes(segment))) continue
      if (relative && relative !== '.') roots.add(relative)
    }
  }
  return roots
}
export function inventorySources({project}) {
  const r=root(project),files=[],generatedRoots=generatedOutputRoots(r)
  let bytes=0,truncated=false
  const sourceExtension=/\.(?:md|json|html|css|[cm]?js|jsx|ts|tsx|vue|svelte)$/
  // Known root configuration and authored source/docs precede ancillary trees under the cap.
  const priority=(name)=> /^(?:package\.json|(?:next|tsconfig|vite|vitest|playwright|eslint|postcss|tailwind)[.-].*)$/.test(name)?0:name==='src'?1:name==='docs'?2:sourceExtension.test(name)?3:4
  function walk(dir,depth) {
    if(depth>8){truncated=true;return}
    const names=fs.readdirSync(dir).sort((a,b)=>depth===0?priority(a)-priority(b)||a.localeCompare(b):a.localeCompare(b))
    for(const n of names) {
      if(exclusions.includes(n)||n.startsWith('.env'))continue
      const p=path.join(dir,n),stat=fs.lstatSync(p)
      if(stat.isSymbolicLink())continue
      if(stat.isDirectory()) {
        const relative=path.relative(r,p).split(path.sep).join('/')
        if(n.startsWith('.next')||generatedRoots.has(relative))continue
        walk(p,depth+1)
      } else if(stat.isFile()&&sourceExtension.test(n)) {
        if(files.length>=250||stat.size>262144||bytes+stat.size>2097152){truncated=true;continue}
        const content=fs.readFileSync(p);bytes+=content.length
        files.push({path:path.relative(r,p),sha256:sha(content),bytes:content.length,status:'observed',observation:'File presence and hash only; no semantic understanding inferred.'})
      }
    }
  }
  walk(r,0)
  return {files,exclusions:[...exclusions,'.next* directories',...generatedRoots],max_files:250,max_bytes:2097152,max_file_bytes:262144,max_depth:8,truncated,limitations:['Inventory is not product or design understanding.','Symlinks and environment files excluded.','Agent metadata/resource roots (.agents/.codex) are not authored application sources. Known generated output directories excluded; static Next distDir literals read without executing configuration. Computed custom output paths remain unknown.','Bounded inventory prioritizes root configuration, src and docs; truncation can omit relevant authored files.']}
}

function validConfig(c){if(!c || typeof c!=='object' || c.schema_version!==2)throw Error('Unsupported config schema_version; expected 2.');if(!c.environment||!['local-fixture','local-mock','local-readonly'].includes(c.environment.boundary))throw Error('Config requires a supported local environment boundary.');if(!Array.isArray(c.surface_contracts))throw Error('Config surface_contracts must be an array.');for(const v of c.surface_contracts) if(!v || typeof v.id!=='string' || !v.id.trim() || !['observed','proposed','unknown'].includes(v.status)) throw Error('Each surface contract requires id and observed/proposed/unknown status.');if(c.widths!==undefined && (!Array.isArray(c.widths)||c.widths.some(v=>!Number.isInteger(v)||v<200||v>3840))) throw Error('Widths must be integers between 200 and 3840.');if(c.allowed_scopes!==undefined && (!Array.isArray(c.allowed_scopes)||c.allowed_scopes.some(v=>v!=='project'))) throw Error('Project config permits only project scope.');if(c.environment.base_url!==null){let u;try{u=new URL(c.environment.base_url);}catch{throw Error('Config base_url must be a localhost HTTP URL.');}if(!['http:','https:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||u.username||u.password)throw Error('Config base_url must be a credential-free localhost URL.');}}
function validModel(m){if(!m||typeof m!=='object'||m.schema_version!==2||!m.product||!Array.isArray(m.decisions)||!Array.isArray(m.assets)||!Array.isArray(m.source_inventory?.files))throw Error('Malformed or unsupported project model; expected schema 2.');for(const s of m.source_inventory.files)if(typeof s.path!=='string'||path.isAbsolute(s.path)||s.path.split(/[\\/]/).includes('..')||!/^[a-f0-9]{64}$/.test(s.sha256))throw Error('Invalid source provenance.');}
export function initProject({project,url=null,product='Unknown product'}){const r=root(project);fs.mkdirSync(r,{recursive:true});const cp=file(r,'config.json'),mp=file(r,'model.json');const c={schema_version:2,environment:{boundary:'local-readonly',base_url:url},surface_contracts:[],allowed_scopes:['project'],widths:[1440,390,320],exclusions:[]};validConfig(c);if(fs.existsSync(cp))validConfig(read(r,'config.json'));if(fs.existsSync(mp))validModel(read(r,'model.json'));const created=[];if(!fs.existsSync(cp)){write(cp,c);created.push('.prismora/config.json');}if(!fs.existsSync(mp)){write(mp,{schema_version:2,product:{name:String(product),status:'proposed',rationale:'User-supplied label; product behavior remains unknown.'},source_inventory:inventorySources({project:r}),surfaces:[],decisions:[],assets:[],unknowns:['Target users, user journeys, backend behavior and design direction require evidence.']});created.push('.prismora/model.json');}for(const [n,t]of [['PRODUCT.md',`# ${product}\n\nStatus: proposed.\n\n## Product truth\nTarget users, problem, desired outcome and supported journeys: UNKNOWN. Validate against product sources and user evidence.\n`],['DESIGN.md','# Design direction\n\nStatus: proposed. Existing design is evidence, not an immutable constraint.\n\nRecord rationale, alternatives, accessibility, surface contracts, asset rights, layering and motion intent. No visual quality claim is established by initialization.\n']]){const p=path.join(r,n);check(p);if(!fs.existsSync(p)){fs.writeFileSync(p,t,{flag:'wx'});created.push(n);}}return {schema_version:2,created,preserved:['PRODUCT.md','DESIGN.md','.prismora/config.json','.prismora/model.json'].filter(n=>!created.includes(n)),next_step:'Review PRODUCT.md and DESIGN.md; define surface contracts before browser verification.'};}
export function getProjectModel({project}){const m=read(root(project),'model.json');validModel(m);return m;}
export function validateProject({project}){const r=root(project),c=read(r,'config.json');validConfig(c);const m=getProjectModel({project:r});const source_files=m.source_inventory.files.map(s=>{const p=path.join(r,s.path);check(p);return {...s,freshness:!fs.existsSync(p)?'missing':sha(fs.readFileSync(p))===s.sha256?'current':'stale'};});const evidence=m.decisions.flatMap(d=>(d.provenance??[]).map(p=>({owner:d.id,...p}))).concat(m.assets.filter(a=>a.provenance).map(a=>({owner:a.id,...a.provenance}))).map(s=>{const current=referenceFreshness(r,s);return {...s,freshness:current};});return {schema_version:2,valid:true,fresh:[...source_files,...evidence].every(s=>s.freshness==='current'),source_files,evidence,config:c,limitations:m.source_inventory.limitations,exclusions:m.source_inventory.exclusions};}
function reference(r,ref){if(typeof ref!=='string'||!ref||path.isAbsolute(ref)||ref.split(/[\\/]/).includes('..'))throw Error('Reference must be a real project-relative file.');const p=path.join(r,ref);check(p);if(!fs.existsSync(p)||!fs.statSync(p).isFile())throw Error(`Reference not found: ${ref}`);return {path:ref,sha256:sha(fs.readFileSync(p))};}
function required(o,k){if(typeof o[k]!=='string'||!o[k].trim())throw Error(`${k} must be an explicit nonempty string (use unknown where needed).`);}
function status(o){if(!['observed','proposed','unknown'].includes(o.status))throw Error('status must be observed, proposed or unknown.');}
export function recordDecision({project,decision}){const r=root(project);return withExclusiveLock({root:r,lock:file(r,'model.write.lock')},()=>{const m=getProjectModel({project:r});for(const k of ['id','rationale'])required(decision,k);status(decision);if(!Array.isArray(decision.references)||!decision.references.length)throw Error('Decision requires actual source/evidence references.');if(!Array.isArray(decision.alternatives)||!decision.alternatives.length)throw Error('Decision requires alternatives considered.');if(m.decisions.some(d=>d.id===decision.id))throw Error('Decision ID already exists; preserve history with a new ID.');const d={...decision,provenance:decision.references.map(v=>reference(r,v))};m.decisions.push(d);write(file(r,'model.json'),m);return d;});}
export function recordAsset({project,asset}){const r=root(project);return withExclusiveLock({root:r,lock:file(r,'model.write.lock')},()=>{const m=getProjectModel({project:r});for(const k of ['id','path','rationale','rights','crop','motion'])required(asset,k);status(asset);if(!Array.isArray(asset.layers)||!asset.layers.length)throw Error('Asset requires explicit layers.');if(!asset.model||typeof asset.model.desired!=='string'||typeof asset.model.reported!=='string')throw Error('Asset model requires separate desired and reported identities; use unknown honestly.');if(m.assets.some(a=>a.id===asset.id))throw Error('Asset ID already exists.');const a={...asset,provenance:reference(r,asset.path)};m.assets.push(a);write(file(r,'model.json'),m);return a;});}

function referenceFreshness(r,s){if(typeof s.path!=='string'||path.isAbsolute(s.path)||s.path.split(/[\\/]/).includes('..'))throw Error('Invalid evidence provenance path.');const p=path.join(r,s.path);check(p);return !fs.existsSync(p)?'missing':fs.statSync(p).isFile()&&sha(fs.readFileSync(p))===s.sha256?'current':'stale';}
