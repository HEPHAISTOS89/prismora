#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {installResources,updateResources,uninstallResources,doctor} from '../runtime/install.mjs';
import {buildGuidance} from '../runtime/guidance.mjs';
import {fetchEngine,nativeDetect} from '../runtime/engine.mjs';
import {resolveSource} from '../runtime/source-map.mjs';
import {assembleContext} from '../runtime/context.mjs';
import {detectSource,detectRendered} from '../runtime/detect.mjs';
import {designHook,hookManifest} from '../runtime/feedback.mjs';
import {initProject,validateProject,recordDecision,recordAsset} from '../runtime/project.mjs';
const source=fileURLToPath(new URL('../',import.meta.url));
const pkg=JSON.parse(fs.readFileSync(path.join(source,'package.json'),'utf8'));
const help=`Prismora ${pkg.version} — private experimental web-design infrastructure
Usage: prismora <command> [options]
  install | update | uninstall   Manage owned Codex resources (never dependencies)
  live --target FILE.html        Static-HTML picker/variants/accept/discard local lab
  framework-live --file JSON     Opt-in synthetic hydrated controller (Next webpack / Vite React, Vue, Svelte)
  live-request --file JSON        Send a declared local lab request
  source-map --selector CSS --file JSON  Verify explicit source association
  fidelity --reference PNG --render PNG  Measure equal-size pixel/region differences
  context --target FILE --mode MODE [--page N] Emit routed context, not model-receipt proof
  model-prepare --id ID           Prepare selection-bound context and source diagnostics
  model-ack --file JSON           Record matching caller acknowledgement (not independent host proof)
  model-status --id PACKET_ID     Read delivery and repair evidence
  guidance --target FILE --mode MODE   Bounded Prismora context for model delivery
  capture-fidelity --file JSON         Controlled local synthetic capture and regional metrics
  framework-owner --id ID [--url URL]  Unique parsed source and local rendered association
  component-map --target FILE --id ID   Parsed Vue/Svelte literal source association
  component-accept --file JSON         Accept hash-bound Vue/Svelte variant
  jsx-map --target FILE --id ID         Parsed literal-ID source association
  jsx-accept --file JSON                Accept declared hash-bound safe JSX variant
  engine-fetch                   Explicit verified project-local native engine download
  native-detect --target FILE     Execute pinned shared native source detector
  detect --target FILE | --url URL  Source candidates or shared pinned WASM render detector
  hook --provider codex          Opt-in project feedback from native event JSON on stdin
  hook-manifest --provider NAME --command PATH   Print only; does not install/activate
  doctor                         Check installation; missing capabilities stay unknown
  init                           Create preserved PRODUCT.md / DESIGN.md / project model
  validate                       Check config and source freshness
  audit --url URL --out FILE      Inspect actual local render (initial states only)
  verify --plan FILE --out DIR    Execute declared local browser journey
  coverage --report FILE         Check source-bound journey coverage
  decide --file FILE             Record sourced rationale and alternatives
  asset --file FILE              Record actual asset, rights, crop and model identity
  route MODE                     Show matching Codex skill, not execute an AI model
Options: --project PATH (default cwd), --scope project|global, --home PATH,
         --dry-run, --widths 1440,390,320, --capture, --product NAME, --url URL
Browser commands require installed dependencies and Chrome/Chromium. No public
npm publication, model invocation, deployment or production operation is implicit.
Installed skills: invoke Codex's supported skill picker; /prismora is shorthand,
not proof of a registered custom slash command. See docs/v02/SPEC.md.`;
const args=process.argv.slice(2),command=args.shift();
const known=new Set(['project','scope','home','source','url','out','plan','report','file','widths','product','target','mode','page','provider','command','width','port','reference','render','selector','id']);
const flags=new Set(['dry-run','capture','help','version']);
function options(){const o={};for(let i=0;i<args.length;i++){const a=args[i];if(!a.startsWith('--'))throw Error(`Unexpected argument: ${a}`);const key=a.slice(2);if(key in o)throw Error(`Duplicate option: --${key}`);if(flags.has(key)){o[key]=true;continue;}if(!known.has(key))throw Error(`Unknown option: --${key}`);const v=args[++i];if(v===undefined||v.startsWith('--'))throw Error(`--${key} requires a value`);o[key]=v;}return o;}
function readJSON(p){if(!p)throw Error('A JSON file path is required.');return JSON.parse(fs.readFileSync(path.resolve(p),'utf8'));}
function required(o,key){if(!o[key])throw Error(`--${key} is required.`);return o[key];}
async function main(){
 if(!command||command==='--help'||command==='help'){console.log(help);return;}
 if(command==='--version'){console.log(pkg.version);return;}
 if(command==='route'){const mode=args.shift();const o=options();if(o.help){console.log(help);return;}const entry=JSON.parse(fs.readFileSync(path.join(source,'modes.json'),'utf8')).modes[mode];if(!entry)throw Error('Unknown mode; see modes.json.');console.log(JSON.stringify({mode,...entry,execution:'not_attempted',next_step:`Invoke the ${entry.skill} skill in Codex.`},null,2));return;}
 const o=options();if(o.help){console.log(help);return;}const project=path.resolve(o.project??process.cwd());
 const common={project,source:o.source?path.resolve(o.source):source,scope:o.scope??'project',...(o.home?{home:path.resolve(o.home)}:{}),dryRun:!!o['dry-run']};let result;
 switch(command){
 case 'model-prepare':{const {prepareModelPacket}=await import('../runtime/model-loop.mjs');result=await prepareModelPacket({project,id:required(o,'id'),mode:o.mode??'repair'});break;}
 case 'model-ack':{const {acknowledgeModelPacket}=await import('../runtime/model-loop.mjs');result=acknowledgeModelPacket({...readJSON(required(o,'file')),project});break;}
 case 'model-status':{const {modelPacket}=await import('../runtime/model-loop.mjs');result=modelPacket({project,id:required(o,'id')});break;}
 case 'guidance':result=buildGuidance({project,target:required(o,'target'),mode:o.mode??'repair'});break;
 case 'capture-fidelity':{const {captureFidelity}=await import('../runtime/capture-fidelity.mjs');result=await captureFidelity({...readJSON(required(o,'file')),project});break;}
 case 'framework-owner':{const {frameworkOwner}=await import('../runtime/framework-owner.mjs');result=await frameworkOwner({project,id:required(o,'id'),url:o.url});break;}
 case 'component-map':{const {locateComponent}=await import('../runtime/component-frameworks.mjs');result=locateComponent({project,target:required(o,'target'),id:required(o,'id')});break;}
 case 'component-accept':{const {acceptComponentVariant}=await import('../runtime/component-frameworks.mjs');result=acceptComponentVariant({...readJSON(required(o,'file')),project});break;}
 case 'jsx-map':{const {locateJSX}=await import('../runtime/framework.mjs');result=locateJSX({project,target:required(o,'target'),id:required(o,'id')});break;}
 case 'jsx-accept':{const {acceptJSXVariant}=await import('../runtime/framework.mjs');result=acceptJSXVariant({...readJSON(required(o,'file')),project});break;}
 case 'engine-fetch':result=await fetchEngine({project});break;
 case 'native-detect':result=nativeDetect({project,target:required(o,'target')});break;
 case 'live':{const {startLive}=await import('../runtime/live.mjs');const {server,session}=await startLive({project,target:required(o,'target'),port:Number(o.port??4298)});console.log(JSON.stringify({status:'listening',origin:session.origin,target:session.target,limitations:['Static HTML only; no framework adapter or automatic generation.']},null,2));for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>server.close(()=>process.exit(0)));return;}
 case 'framework-live':{const {startFrameworkLive}=await import('../runtime/framework-live.mjs');const live=await startFrameworkLive({...readJSON(required(o,'file')),project});console.log(JSON.stringify({status:'running-synthetic-framework-live',origin:live.origin,limitations:live.limits},null,2));let closing=false;for(const signal of ['SIGINT','SIGTERM'])process.once(signal,async()=>{if(closing)return;closing=true;try{await live.close();}catch(e){console.error(JSON.stringify({status:'cleanup-unconfirmed',error:e.message}));process.exitCode=1;}});return;}
 case 'live-request':{const {liveRequest}=await import('../runtime/live.mjs');result=await liveRequest({project,request:readJSON(required(o,'file'))});break;}
 case 'fidelity':{const {measureFidelity}=await import('../runtime/fidelity.mjs');result=measureFidelity({reference:required(o,'reference'),render:required(o,'render')});break;}
 case 'source-map':result=resolveSource({project,selector:required(o,'selector'),entries:readJSON(required(o,'file'))});break;
 case 'context':result=assembleContext({project,target:required(o,'target'),mode:o.mode??'audit',page:Number(o.page??0)});break;
 case 'detect':if(!!o.target===!!o.url)throw Error('Choose exactly one target or URL');result=o.target?detectSource({project,target:o.target}):await detectRendered({url:o.url,width:Number(o.width??1440)});break;
 case 'hook':result=designHook({project,input:JSON.parse(fs.readFileSync(0,'utf8')),provider:o.provider??'codex'});if(result===null)return;break;
 case 'hook-manifest':result=hookManifest({provider:required(o,'provider'),command:required(o,'command')});break;
 case 'install': result=installResources(common);break;
 case 'update': result=updateResources(common);break;
 case 'uninstall': result=uninstallResources(common);break;
 case 'doctor': result=doctor({project:common.scope==='global'?undefined:project,home:common.home});break;
 case 'init': result=initProject({project,url:o.url??null,product:o.product??'Unknown product'});break;
 case 'validate': result=validateProject({project});if(!result.fresh)process.exitCode=2;break;
 case 'audit': {const {inspectProject}=await import('../runtime/inspect.mjs');const config=validateProject({project}).config;result=await inspectProject({project,url:o.url??config.environment.base_url,widths:o.widths?o.widths.split(',').map(Number):config.widths,out:required(o,'out'),capture:!!o.capture});if(result.status!=='observed')process.exitCode=2;break;}
 case 'verify': {const {verifyProject}=await import('../runtime/verify.mjs');result=await verifyProject({project,plan:readJSON(required(o,'plan')),out:required(o,'out')});if(result.status!=='pass')process.exitCode=2;break;}
 case 'coverage': {const {validateJourney}=await import('../runtime/verify.mjs');result=validateJourney(readJSON(required(o,'report')),{project,artifactRoot:path.dirname(path.resolve(o.report))});if(!result.valid)process.exitCode=2;break;}
 case 'decide':result=recordDecision({project,decision:readJSON(required(o,'file'))});break;
 case 'asset':result=recordAsset({project,asset:readJSON(required(o,'file'))});break;
 default:throw Error(`Unknown command: ${command}. Run prismora --help.`);
 }
 console.log(JSON.stringify(result,null,2));
}
main().catch(e=>{console.error(JSON.stringify({status:'error',error:e.message,next_step:'Review the named prerequisite/input; no overwrite bypass is provided.'}));process.exitCode=1;});
