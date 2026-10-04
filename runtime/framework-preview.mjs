/** Isolated previews for explicitly trusted synthetic Next App Router or Vite React/Vue/Svelte projects. Not a hostile-code sandbox. */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';
import {spawn} from 'node:child_process';
import {hash,inside} from './paths.mjs';
import {acceptJSXVariant} from './framework.mjs';
const forbidden=new Set(['.git','.next','node_modules','.prismora','.ssh','.aws','.vercel']);
const extensions=new Set(['.js','.jsx','.ts','.tsx','.mjs','.cjs','.json','.css','.md','.svg','.png','.jpg','.jpeg','.webp','.woff','.woff2','.html','.vue','.svelte']);
function authored(root,name){if(typeof name!=='string'||name.includes('\\')||name.split('/').some(p=>!p||p==='.'||p==='..'||forbidden.has(p)||p.startsWith('.env')||/^(?:credentials|secrets?)(?:\.|$)/i.test(p))||!extensions.has(path.extname(name)))throw Error('Explicit non-secret authored regular file required');let authoredPath=root;for(const segment of name.split('/')){authoredPath=path.join(authoredPath,segment);if(fs.lstatSync(authoredPath).isSymbolicLink())throw Error('Authored symlinks are not allowed');}const p=inside(root,name);const stat=fs.lstatSync(p);if(!stat.isFile()||stat.size>1000000)throw Error('Regular authored file exceeds bound');return p;}
async function freePort(){const server=net.createServer();await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});const port=server.address().port;await new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()));return port;}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function freeze(value){if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
export async function createFrameworkPreview({project,files,target,id,variant,expectedSha,dependencyRoot,framework='next',synthetic=false,sessionId,startupTimeoutMs=45000}={}){
 if(sessionId!==undefined&&! /^[A-Za-z0-9_-]{16,128}$/.test(sessionId))throw Error('Bounded preview session ID required');
 if(synthetic!==true)throw Error('Explicit trusted synthetic project opt-in required');
 if(!['next','react','vue','svelte'].includes(framework))throw Error('Unsupported real framework preview adapter');
 if(!Number.isInteger(startupTimeoutMs)||startupTimeoutMs<500||startupTimeoutMs>120000)throw Error('Startup deadline must be bounded');
 project=fs.realpathSync(project);
 if(!Array.isArray(files)||files.length<3||files.length>128||new Set(files).size!==files.length)throw Error('Unique explicit authored file allowlist of 3–128 entries required');
 if(!files.includes(target)||!files.includes('package.json'))throw Error('Target/package must be explicitly allowed');
 if(framework==='next'&&(!files.some(f=>/^app\/layout\.[jt]sx$/.test(f))||!files.some(f=>/^app\/page\.[jt]sx$/.test(f))))throw Error('App Router layout and page must be explicitly allowed');
 if(framework!=='next'&&(!files.includes('index.html')||!files.includes('vite.config.mjs')))throw Error('Vite entry/config must be explicitly allowed');
 const snapshots=[];let bytes=0;for(const name of files){const p=authored(project,name),data=fs.readFileSync(p);bytes+=data.length;if(bytes>8000000)throw Error('Preview copy exceeds total byte bound');snapshots.push({name,data,sha256:hash(data)});}
 const original=snapshots.find(s=>s.name===target);if(original.sha256!==expectedSha)throw Error('Source drift: preview refused');
 const verifySource=()=>{for(const s of snapshots){if(hash(fs.readFileSync(authored(project,s.name)))!==s.sha256)throw Error('Source snapshot drift: '+s.name);}return freeze({status:'unchanged',files:snapshots.map(s=>({file:s.name,sha256:s.sha256}))});};verifySource();
 // Dependencies are an explicit trusted preinstalled fixture mount, never copied or installed.
 dependencyRoot=fs.realpathSync(dependencyRoot);const dependencies=path.join(dependencyRoot,'node_modules');if(!fs.statSync(dependencies).isDirectory())throw Error('Explicit preinstalled dependency root required');
 const engine=framework==='next'?'next':'vite',bin=inside(dependencyRoot,framework==='next'?'node_modules/next/dist/bin/next':'node_modules/vite/bin/vite.js');const enginePkg=JSON.parse(fs.readFileSync(inside(dependencyRoot,`node_modules/${engine}/package.json`),'utf8'));if(enginePkg.name!==engine||!(framework==='next'?/^16\./:/^8\./).test(enginePkg.version))throw Error('Validated framework fixture dependency required');
 const required=framework==='next'?['react','react-dom']:framework==='react'?['react','react-dom','@vitejs/plugin-react']:framework==='vue'?['vue','@vitejs/plugin-vue']:['svelte','@sveltejs/vite-plugin-svelte'];
 for(const dep of required)if(JSON.parse(fs.readFileSync(inside(dependencyRoot,`node_modules/${dep}/package.json`),'utf8')).name!==dep)throw Error('Required fixture dependency absent');
 const directory=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'prismora-framework-preview-'+(sessionId?sessionId+'-':''))));let child,exited=false,exitPromise,closePromise,logs='',origin;
 async function waitExit(){let timer;try{await Promise.race([exitPromise,new Promise(resolve=>{timer=setTimeout(resolve,5000);})]);}finally{clearTimeout(timer);}}
 const groupAlive=()=>{if(!child?.pid)return false;try{process.kill(-child.pid,0);return true;}catch(e){if(e.code==='ESRCH')return false;throw e;}};
 async function close(){if(closePromise)return closePromise;closePromise=(async()=>{if(child&&!exited){try{process.kill(-child.pid,'SIGTERM');}catch(e){if(e.code!=='ESRCH')throw e;}await waitExit();if(!exited){try{process.kill(-child.pid,'SIGKILL');}catch(e){if(e.code!=='ESRCH')throw e;}await waitExit();}if(!exited)throw Error('Owned preview process exit unconfirmed; directory preserved');}if(groupAlive()){try{process.kill(-child.pid,'SIGKILL');}catch(e){if(e.code!=='ESRCH')throw e;}const until=Date.now()+5000;while(groupAlive()&&Date.now()<until)await pause(25);if(groupAlive())throw Error('Owned preview process group exit unconfirmed; directory preserved');}fs.rmSync(directory,{recursive:true,force:true});if(fs.existsSync(directory))throw Error('Owned preview directory cleanup unconfirmed');return freeze({status:'closed',processExited:!child||exited,directoryRemoved:true});})();return closePromise;}
 try{
  for(const s of snapshots){const dest=path.join(directory,s.name);fs.mkdirSync(path.dirname(dest),{recursive:true,mode:0o700});fs.writeFileSync(dest,s.data,{flag:'wx',mode:0o600});}
  fs.symlinkSync(dependencies,path.join(directory,'node_modules'),'dir');
  const accept=framework==='vue'||framework==='svelte'?(await import('./component-frameworks.mjs')).acceptComponentVariant:acceptJSXVariant;const acceptance=accept({project:directory,target,id,variant,expectedSha});verifySource();
  const port=await freePort();origin=`http://127.0.0.1:${port}`;
  child=spawn(process.execPath,framework==='next'?[bin,'dev','--webpack','--hostname','127.0.0.1','--port',String(port)]:[bin,'--host','127.0.0.1','--port',String(port),'--strictPort','--config','vite.config.mjs','--configLoader','runner'],{cwd:directory,detached:true,env:{PATH:path.dirname(process.execPath)+':/usr/bin:/bin',HOME:directory,TMPDIR:directory,NODE_ENV:'development',NEXT_TELEMETRY_DISABLED:'1',CI:'1'},stdio:['ignore','pipe','pipe']});
  exitPromise=new Promise(resolve=>{child.once('exit',()=>{exited=true;resolve();});child.once('error',()=>{exited=true;resolve();});});
  const append=b=>{logs=(logs+b.toString()).slice(-16000);};child.stdout.on('data',append);child.stderr.on('data',append);
  const deadline=Date.now()+startupTimeoutMs;let ready=false;while(Date.now()<deadline){if(exited)throw Error('Owned framework preview startup failed');try{const response=await fetch(origin,{redirect:'manual',signal:AbortSignal.timeout(Math.min(1000,Math.max(1,deadline-Date.now())))});ready=response.ok;await response.body?.cancel();if(ready)break;}catch{}await pause(75);}
  if(!ready)throw Error('Owned framework preview startup deadline exceeded');
  const sourceUnchanged=verifySource();
  const descriptor=freeze({schema_version:1,status:'running-preview',framework:framework==='next'?'next-app-router-webpack':framework+'-vite',frameworkVersion:enginePkg.version,origin,directory,pid:child.pid,target,id,before:expectedSha,after:acceptance.after,variantSha256:hash(variant),previewFiles:snapshots.map(s=>({file:s.name,sha256:hash(fs.readFileSync(path.join(directory,s.name)))})),files:snapshots.map(s=>({file:s.name,sha256:s.sha256})),statePolicy:'independent-reset',limitations:['Trusted synthetic authored app/config execute normally; no hostile-code sandbox.','Original application HMR/state untouched; preview starts independent state.','Dependency mount is shared read-only by policy, not OS-enforced.','No automatic source acceptance; only explicitly configured trusted fixtures.']});
  return {origin,descriptor,sourceUnchanged,verifySource,close,getLog:()=>logs};
 }catch(error){try{await close();}catch(cleanupError){throw new AggregateError([error,cleanupError],'Preview failed and cleanup is unconfirmed');}throw error;}
}
