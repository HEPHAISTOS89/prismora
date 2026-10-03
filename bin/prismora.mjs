#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {installResources,updateResources,uninstallResources,doctor} from '../runtime/install.mjs';
import {initProject,validateProject,recordDecision,recordAsset} from '../runtime/project.mjs';
const source=fileURLToPath(new URL('../',import.meta.url));
const pkg=JSON.parse(fs.readFileSync(path.join(source,'package.json'),'utf8'));
const help=`Prismora ${pkg.version} — private experimental web-design infrastructure
Usage: prismora <command> [options]
  install | update | uninstall   Manage owned Codex resources (never dependencies)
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
const known=new Set(['project','scope','home','source','url','out','plan','report','file','widths','product']);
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
