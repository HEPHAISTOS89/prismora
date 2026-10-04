/** Explicit installer step: provision pinned browser/native; execute local WASM smoke. */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fetchEngine,nativeDetect,engineSpec} from '../runtime/engine.mjs';
import {detectRendered,upstreamBundle} from '../runtime/detect.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),require=createRequire(import.meta.url);
const marker=path.join(root,'.prismora/installation.json');
// A failed repeat provisioning must not leave stale success metadata.
fs.rmSync(marker,{force:true});
if(!engineSpec().url)throw Error('No checksum-pinned native engine for this OS/architecture; use --skills-only or a supported platform');
const playwright=path.dirname(require.resolve('playwright/package.json'));
execFileSync(process.execPath,[path.join(playwright,'cli.js'),'install','chromium'],{stdio:'inherit',timeout:600000});
const native=await fetchEngine({project:root});
upstreamBundle(); // Verify the licensed WASM bundle before executing it.
const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'prismora-install-smoke-'));
const server=http.createServer((_req,res)=>{res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><head><title>Synthetic install check</title><style>.card{padding:20px;border:1px solid #ddd;border-radius:20px}</style></head><body><h1>Install check</h1><div class="card border"><div class="card border"><div class="card border">Synthetic only</div></div></div></body></html>');});
try{
 const target=path.join(fixture,'positive.html');fs.writeFileSync(target,'<h1 class="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Synthetic check</h1>');
 // Use the downloaded root explicitly until all capabilities pass and shared marker is written.
 // nativeDetect enforces project containment: fixture inside root for this one bounded invocation.
 const local=path.join(root,'.prismora/engine/installation-positive.html');fs.writeFileSync(local,fs.readFileSync(target));
 let result;try{result=nativeDetect({project:root,target:'.prismora/engine/installation-positive.html'});}finally{fs.rmSync(local,{force:true});}
 if(result.status!=='executed'||!result.findings.some(f=>f.antipattern==='gradient-text'))throw Error('Native detector positive smoke failed');
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const rendered=await detectRendered({url:`http://127.0.0.1:${server.address().port}`,width:390});
 if(!JSON.stringify(rendered.result).includes('nested-cards'))throw Error('WASM rendered positive smoke failed');
 const receipt={version:JSON.parse(fs.readFileSync(path.join(root,'package.json'))).version,browser:'chromium-launched',native:{...native,status:'verified-and-executed',sha256:engineSpec().sha256},wasm:{status:'verified-and-executed',upstream:rendered.upstream},globalHooksInstalled:false};
 fs.writeFileSync(marker,JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt,null,2));
}finally{if(server.listening)await new Promise(r=>server.close(r));fs.rmSync(fixture,{recursive:true,force:true});}
