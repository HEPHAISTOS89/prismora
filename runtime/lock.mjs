/** Cooperative cross-process write exclusion; never auto-delete unknown owners. */
import {inside,hash} from './paths.mjs';
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
function safe(root,target){const base=path.resolve(root),p=path.resolve(target);if(p!==base&&!p.startsWith(base+path.sep))throw Error('Lock path escapes root.');for(let q=p;;q=path.dirname(q)){try{if(fs.lstatSync(q).isSymbolicLink()&&!(['/var','/tmp'].includes(q)&&fs.realpathSync(q)==='/private'+q))throw Error('Lock symlink rejected.');}catch(e){if(e.code!=='ENOENT')throw e;}if(q===path.dirname(q))break;}}
export function withExclusiveLock({root,lock},fn){
 safe(root,lock);const created=[];
 function mkdir(p){safe(root,p);if(fs.existsSync(p)){if(!fs.statSync(p).isDirectory())throw Error('Lock parent is not a directory.');return;}const parent=path.dirname(p);if(p!==path.resolve(root))mkdir(parent);try{fs.mkdirSync(p,{mode:0o700});created.push(p);}catch(e){if(e.code!=='EEXIST')throw e;safe(root,p);if(!fs.statSync(p).isDirectory())throw e;}}
 const clean=()=>{for(const p of [...created].reverse())try{fs.rmdirSync(p);}catch{}};
 let owned=false;const nonce=crypto.randomUUID(),content=JSON.stringify({schema_version:1,pid:process.pid,nonce,created_at:new Date().toISOString()});
 try{mkdir(path.dirname(lock));safe(root,lock);let fd;try{fd=fs.openSync(lock,'wx',0o600);owned=true;fs.writeFileSync(fd,content);}catch(e){if(e.code==='EEXIST')throw Error(`Prismora write lock exists: ${lock}. Another writer or an interrupted operation may own it; inspect the owner before manual recovery. Never remove an active or unknown lock.`);throw e;}finally{if(fd!==undefined)fs.closeSync(fd);}
  const result=fn();if(result&&typeof result.then==='function')throw Error('Write-lock callback must be synchronous.');return result;
 }finally{if(owned){safe(root,lock);if(fs.existsSync(lock)){if(fs.readFileSync(lock,'utf8')!==content)throw Error(`Lock ownership changed; preserved ${lock} for manual inspection.`);fs.unlinkSync(lock);}}clean();}
}
/** Canonical-file exclusion also honors the former relative-target lock name. */
export function withSourceLock({project,target},fn){
 const root=fs.realpathSync(project),file=inside(root,target),canonicalKey=hash(file),legacyKey=hash(String(target));
 const lock=key=>inside(root,`.prismora/framework/locks/${key}.lock`,{exists:false});
 return withExclusiveLock({root,lock:lock(canonicalKey)},()=>canonicalKey===legacyKey?fn():withExclusiveLock({root,lock:lock(legacyKey)},fn));
}
