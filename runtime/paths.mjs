import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
export const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
export function inside(root,relative,{exists=true}={}) {
 root=fs.realpathSync(root); if(typeof relative!=='string'||!relative||path.isAbsolute(relative)||relative.split(/[\\/]/).includes('..'))throw Error('Project-relative path required');
 const p=path.resolve(root,relative); if(!p.startsWith(root+path.sep))throw Error('Path outside project');
 for(let q=p;q!==root;q=path.dirname(q)){try{if(fs.lstatSync(q).isSymbolicLink())throw Error('Symlink target denied');}catch(e){if(e.code!=='ENOENT')throw e;}}
 if(exists&&!fs.existsSync(p))throw Error(`Missing path: ${relative}`);return p;
}
export function save(project,relative,value){const p=inside(project,relative,{exists:false});fs.mkdirSync(path.dirname(p),{recursive:true});const tmp=p+'.'+crypto.randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(value,null,2)+'\n',{flag:'wx',mode:0o600});fs.renameSync(tmp,p);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}return p;}
export function localURL(value){const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||!['127.0.0.1','localhost','[::1]'].includes(u.hostname)||u.username||u.password||u.search||u.hash)throw Error('Credential-free local URL required');return u;}
