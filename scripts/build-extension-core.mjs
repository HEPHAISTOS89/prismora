/** Deterministic licensed extraction; does not compile or modify vendored upstream. */
import fs from 'node:fs';import crypto from 'node:crypto';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const raw=fs.readFileSync('vendor/impeccable/detector.js','utf8');const pinned=JSON.parse(fs.readFileSync('vendor/impeccable/provenance.json'));
if(hash(raw)!==pinned.files['detector.js'])throw Error('Pinned bundle drift');
const start=raw.indexOf('// --- browser-bundle/10-probe.js ---'),snap=raw.indexOf('// --- browser-bundle/15-snapshot.js ---'),glue=raw.indexOf('// --- wasm-bindgen glue'),end=raw.indexOf('// --- browser-bundle/30-scan-common.js ---');if([start,snap,glue,end].some(n=>n<0))throw Error('Expected licensed bundle seams unavailable');
const header='/* Derived from pinned Impeccable e103efe under Apache-2.0, copyright2026 Paul Bakaus. LICENSE/NOTICE retained. Extraction: scripts/build-extension-core.mjs. */\n';
const core=header+'(function(){\n'+raw.slice(start,end)+'\nif(!__impeccable)throw Error("Pinned WASM initialization failed");window.PrismoraLocalCore=__impeccable;})();\n';
const snapshot=header+'(function(){if(window.PrismoraLocalSnapshot)return;\n'+raw.slice(snap,glue)+'\nwindow.PrismoraLocalSnapshot=__impeccableSnapshot;})();\n';
fs.writeFileSync('extension/core.js',core);fs.writeFileSync('extension/snapshot.js',snapshot);
fs.writeFileSync('extension/extraction.json',JSON.stringify({upstream:pinned.upstream,commit:pinned.commit,license:pinned.license,source_sha256:hash(raw),derivation:'Exact source seams with explicit namespaced exports and initialization guard; no rule changes or Rust compilation',files:{'core.js':hash(core),'snapshot.js':hash(snapshot)}},null,2)+'\n');
