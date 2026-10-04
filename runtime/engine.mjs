/** Optional pinned native engine. Download is explicit; detection never installs. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {hash,inside,save} from './paths.mjs';
const release=JSON.parse(fs.readFileSync(fileURLToPath(new URL('../vendor/impeccable/native-release.json',import.meta.url))));
export function engineSpec(platform=process.platform,arch=process.arch){const key=`${platform==='win32'?'windows':platform}-${arch}`;return {key,...release.targets[key],version:release.version};}
const installedRoot=fileURLToPath(new URL('../',import.meta.url));
export function verifiedEngine(project){const spec=engineSpec();if(!spec.url)return null;
 const local=inside(project,`.prismora/engine/impeccable${process.platform==='win32'?'.exe':''}`,{exists:false});
 // Only a successfully provisioned plugin is a shared fallback. No downloads during detection.
 const marker=path.join(installedRoot,'.prismora/installation.json');
 const shared=fs.existsSync(marker)?path.join(installedRoot,'.prismora/engine',process.platform==='win32'?'impeccable.exe':'impeccable'):null;
 const file=fs.existsSync(local)?local:shared&&fs.existsSync(shared)?shared:null;if(!file)return null;
 if(fs.lstatSync(file).isSymbolicLink()||hash(fs.readFileSync(file))!==spec.sha256)throw Error('Native engine checksum mismatch; refusing execution');return file;
}
export async function fetchEngine({project}){const spec=engineSpec();if(!spec.url)throw Error('No pinned release for this platform');const existing=verifiedEngine(project);if(existing)return {status:'already-verified',platform:spec.key,version:spec.version};const file=inside(project,`.prismora/engine/impeccable${process.platform==='win32'?'.exe':''}`,{exists:false});const response=await fetch(spec.url,{signal:AbortSignal.timeout(60000)});if(!response.ok)throw Error(`Engine download failed: ${response.status}`);const chunks=[];let size=0;for await(const chunk of response.body){size+=chunk.length;if(size>50000000)throw Error('Engine download exceeds limit');chunks.push(chunk);}const bytes=Buffer.concat(chunks);if(hash(bytes)!==spec.sha256)throw Error('Downloaded engine checksum mismatch');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,bytes,{flag:'wx',mode:0o700});save(project,'.prismora/engine/provenance.json',{...spec,sha256:hash(bytes),license:'Apache-2.0',status:'verified-download-not-platform-certification'});return {status:'downloaded-and-verified',platform:spec.key,version:spec.version};}
export function nativeDetect({project,target,timeout=4000}){if(!Number.isInteger(timeout)||timeout<100||timeout>4000)throw Error('Invalid native execution bound');const file=verifiedEngine(project);if(!file)return {status:'unavailable',findings:[],reason:'Explicit engine-fetch required; no automatic download'};const input=inside(project,target);if(!/\.(?:html?|css|jsx|tsx|vue|svelte)$/.test(target))throw Error('Native detection requires a UI source file');let output;try{output=execFileSync(file,['detect','--json','--no-config',input],{cwd:project,timeout,maxBuffer:2000000,encoding:'utf8',env:{PATH:process.env.PATH??'',HOME:project,NO_COLOR:'1'}});}catch(e){if(e.status!==2||!e.stdout)throw e;output=e.stdout;}const results=JSON.parse(output);if(!Array.isArray(results))throw Error('Unexpected upstream native result');return {status:'executed',version:release.version,findings:results,limitations:['Native release and browser bundle have separate pinned versions; parity is not asserted.','Upstream candidates require rendered/contextual verification.']};}
