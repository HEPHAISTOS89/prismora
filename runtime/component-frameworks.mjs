/** Compiler-backed authored Vue/Svelte associations, not reconstructed runtime owners. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {parse as parseSFC,compileScript,compileTemplate,compileStyle} from '@vue/compiler-sfc';
import {parse as parseVueTemplate} from '@vue/compiler-dom';
import {parse as parseSvelte,compile as compileSvelte} from 'svelte/compiler';
import {hash,inside,save} from './paths.mjs';
import {withSourceLock} from './lock.mjs';
import {guardFinancialCopy} from './framework-render-witness.mjs';
const maxSourceBytes=1000000;
function associationError(code,message){const error=Error(message);error.code=code;return error;}
function readSource(project,target){
 if(typeof target!=='string'||! /\.(vue|svelte)$/.test(target)||target.split(/[\\/]/).some(v=>['node_modules','.next','.git','.prismora','dist','build'].includes(v)))throw Error('Authored Vue/Svelte component required');
 const file=inside(project,target),stat=fs.statSync(file);if(!stat.isFile()||stat.size>maxSourceBytes)throw Error('Component source exceeds regular-file bound');
 return {file,text:fs.readFileSync(file,'utf8'),mode:stat.mode};
}
function canonical(value){
 if(Array.isArray(value))return value.map(canonical);if(!value||typeof value!=='object')return value;
 const out={};for(const [k,v] of Object.entries(value)){if(['start','end','loc','nameLoc','name_loc','extra','leadingComments','trailingComments','innerComments','comments','metadata'].includes(k))continue;out[k]=canonical(v);}return out;
}
function vueStaticId(n){const p=n.props?.find(p=>p.type===6&&p.name==='id');return p?.value?.content??null;}
function vueDynamicId(n){return n.props?.some(p=>p.type===7&&(p.name==='html'||p.name==='bind'&&(!p.arg||!p.arg.isStatic||p.arg.content==='id')));}
function vueSignature(n,parent=''){
 if(n.type===2)return {type:2,...(['script','style','textarea'].includes(parent)?{content:n.content}:{})};
 if(n.type!==1)return canonical(n);
 return {type:n.type,tag:n.tag,ns:n.ns,tagType:n.tagType,props:n.props.map(p=>p.type===6&&p.name==='class'?{type:6,name:'class',value:'static-visual-class'}:canonical(p)),children:n.children.map(c=>vueSignature(c,n.tag))};
}
function svelteStaticId(n){const p=n.attributes?.find(a=>a.type==='Attribute'&&a.name==='id');return Array.isArray(p?.value)&&p.value.length===1&&p.value[0].type==='Text'?p.value[0].data:null;}
function svelteDynamicId(n){return n.attributes?.some(a=>a.type==='SpreadAttribute'||(a.type==='Attribute'&&a.name==='id'&&svelteStaticId({attributes:[a]})===null));}
function svelteSignature(n,parent=''){
 if(n.type==='Text')return {type:'Text',...(['script','style','textarea'].includes(parent)?{data:n.data,raw:n.raw}:{})};
 if(n.type==='Fragment')return {type:n.type,nodes:n.nodes.map(c=>svelteSignature(c,parent))};
 const out={};for(const [k,v] of Object.entries(n)){
  if(['start','end','loc','name_loc','metadata','comments'].includes(k))continue;
  if(k==='attributes')out[k]=v.map(a=>a.type==='Attribute'&&a.name==='class'&&Array.isArray(a.value)&&a.value.every(x=>x.type==='Text')?{type:'Attribute',name:'class',value:'static-visual-class'}:canonical(a));
  else if(k==='fragment')out[k]=svelteSignature(v,n.name??parent);
  else out[k]=canonical(v);
 }return out;
}
function vueDocument(text,target){
 const {descriptor,errors}=parseSFC(text,{filename:target});if(errors.length)throw Error('Invalid Vue SFC syntax');
 const t=descriptor.template;if(!t||t.src||t.lang&&t.lang!=='html')throw Error('Local HTML Vue template required; external/preprocessed ownership unknown');
 if(descriptor.script?.src||descriptor.scriptSetup?.src)throw Error('External Vue script validation unsupported');
 if(descriptor.script||descriptor.scriptSetup)compileScript(descriptor,{id:'prismora-component-validate'});
 for(const style of descriptor.styles){if(style.src||style.lang&&style.lang!=='css')throw Error('External/preprocessed Vue style validation unsupported');if(compileStyle({source:style.content,filename:target,id:'prismora-component-validate',scoped:style.scoped}).errors.length)throw Error('Invalid Vue style syntax');}
 const compiled=compileTemplate({source:t.content,filename:target,id:'prismora-component-validate'});if(compiled.errors.length)throw Error('Invalid Vue template syntax or expression');
 return {framework:'vue',root:parseVueTemplate(t.content),offset:t.loc.start.offset};
}
function svelteDocument(text,target){compileSvelte(text,{filename:target,generate:'client'});return {framework:'svelte',root:parseSvelte(text,{modern:true}).fragment,offset:0};}
function documentFor(text,target){return target.endsWith('.vue')?vueDocument(text,target):svelteDocument(text,target);}
function located(text,target,id){
 if(typeof id!=='string'||!id||id.length>128)throw Error('Explicit bounded literal element ID required');
 const doc=documentFor(text,target),matches=[];let dynamic=false;
 if(doc.framework==='vue'){
  const visit=(n,repeated=false)=>{if(n.type===1){dynamic ||= !!vueDynamicId(n);const loop=repeated||n.props.some(p=>p.type===7&&p.name==='for');if(vueStaticId(n)===id)matches.push({node:n,repeated:loop});for(const c of n.children)visit(c,loop);}else for(const c of n.children??[])visit(c,repeated);};visit(doc.root);
 }else{
  const visit=(n,repeated=false)=>{if(!n||typeof n!=='object')return;dynamic ||= n.type==='HtmlTag';const loop=repeated||n.type==='EachBlock';if(n.attributes){dynamic ||= !!svelteDynamicId(n);if(svelteStaticId(n)===id)matches.push({node:n,repeated:loop});}for(const [k,v] of Object.entries(n)){if(['attributes','expression','loc','metadata'].includes(k))continue;if(Array.isArray(v))v.forEach(c=>visit(c,loop));else if(v&&typeof v==='object')visit(v,loop);}};visit(doc.root);
 }
 if(dynamic||matches.length>1)throw associationError('PRISMORA_ID_AMBIGUOUS','No unique provable literal component ID; dynamic or ambiguous ownership unknown');
 if(matches.length===0)throw associationError('PRISMORA_ID_ABSENT','Literal component element ID absent from validated source');
 const {node,repeated}=matches[0];const native=doc.framework==='vue'?node.type===1&&node.tagType===0:node.type==='RegularElement'&&!node.name.includes('-');
 const tag=doc.framework==='vue'?node.tag:node.name;
 if(!native||repeated||['script','style','textarea'].includes(tag))throw associationError('PRISMORA_ID_AMBIGUOUS','Custom, repeated or executable element ownership unsupported');
 const start=doc.framework==='vue'?doc.offset+node.loc.start.offset:node.start,end=doc.framework==='vue'?doc.offset+node.loc.end.offset:node.end;
 return {doc,node,start,end,line:text.slice(0,start).split('\n').length,markup:text.slice(start,end)};
}
export function locateComponent({project,target,id}){
 const {text}=readSource(project,target),n=located(text,target,id);
 return {schema_version:3,status:'mapped-source-node',framework:n.doc.framework,file:target,id,tag:n.doc.framework==='vue'?n.node.tag:n.node.name,line:n.line,start:n.start,end:n.end,sha256:hash(text),markup:n.markup,limitations:['Compiler AST literal source association only, not runtime component ownership. Rendered selector uniqueness and actual browser behavior require independent checks.','Dynamic IDs/spreads/raw HTML, repeated loops, custom components and preprocessed/external Vue templates/styles are unsupported, never guessed.']};
}
// Literal template children only. Attribute values, directives, scripts/styles,
// textarea contents and expression ASTs are protected separately, never treated as copy.
function literalTemplateTexts(node,framework){
 const texts=[];
 if(framework==='vue'){
  const visit=n=>{if(n.type===2){texts.push(n.content);return;}if(n.type===1&&['script','style','textarea'].includes(n.tag))return;for(const child of n.children??[])visit(child);};visit(node);
 }else{
  const visit=n=>{if(!n||typeof n!=='object')return;if(n.type==='Text'){texts.push(n.data);return;}if(['script','style','textarea'].includes(n.name)||n.type==='ExpressionTag'||n.type==='HtmlTag'||n.type==='ConstTag'||n.type==='DebugTag')return;
   // Compiler-defined template structural edges; never recurse attributes or expressions.
   for(const child of n.nodes??[])visit(child);
   for(const key of ['fragment','body','fallback','consequent','alternate','pending','then','catch'])if(n[key]?.type==='Fragment')visit(n[key]);
  };visit(node);
 }
 // Joining catches financial words authored across nested inline text nodes.
 return [...texts,texts.join('')];
}
function writeBackup(project,relative,text){const file=inside(project,relative,{exists:false});fs.mkdirSync(path.dirname(file),{recursive:true});if(fs.existsSync(file)){if(hash(fs.readFileSync(file))!==hash(text))throw Error('Backup collision or drift');return;}const temp=file+'.'+crypto.randomUUID();try{fs.writeFileSync(temp,text,{flag:'wx',mode:0o600});fs.renameSync(temp,file);}finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}}
function componentReplacement(text,target,id,variant){
  const original=located(text,target,id),next=text.slice(0,original.start)+variant+text.slice(original.end),proposed=located(next,target,id);
  // Only the selected compiler node may occupy the replacement, not new sibling/script/style nodes.
  if(proposed.start!==original.start||proposed.end!==original.start+variant.length)throw Error('Variant must replace exactly one compiler element');
  const sig=original.doc.framework==='vue'?vueSignature:svelteSignature;
  if(JSON.stringify(sig(original.node))!==JSON.stringify(sig(proposed.node)))throw Error('Variant changes protected template structure, handlers, expressions, directives, routes or attributes');
  guardFinancialCopy(literalTemplateTexts(original.node,original.doc.framework),literalTemplateTexts(proposed.node,proposed.doc.framework));
  return {original,next,proposed};
}
export function validateComponentVariant({project,target,id,variant,expectedSha}){
 if(typeof variant!=='string'||Buffer.byteLength(variant)>100000)throw Error('Bounded component variant required');
 const {text}=readSource(fs.realpathSync(project),target);if(expectedSha!==undefined&&hash(text)!==expectedSha)throw Error('Source drift: component validation refused');
 const {original,next}=componentReplacement(text,target,id,variant);return {framework:original.doc.framework,before:hash(text),after:hash(next)};
}
export function componentRenderWitness({framework,markup}){
 if(!['vue','svelte'].includes(framework)||typeof markup!=='string'||Buffer.byteLength(markup)>100000)return null;
 try{
  const root=framework==='vue'?parseVueTemplate(markup):parseSvelte(markup,{modern:true}).fragment;
  const children=framework==='vue'?root.children:root.nodes;if(children.length!==1)return null;
  const visit=n=>{
   if(framework==='vue'){
    if(n.type===2)return n.content;
    if(n.type!==1||n.tagType!==0||['script','style','textarea','template','slot'].includes(n.tag)||n.props.some(p=>p.type===7&&['if','else','else-if','for','text','html','show'].includes(p.name)))return null;
    let text='';for(const child of n.children){const v=visit(child);if(v===null)return null;text+=v;}return text;
   }
   if(n.type==='Text')return n.data;
   if(n.type!=='RegularElement'||n.name.includes('-')||['script','style','textarea','template','slot'].includes(n.name)||n.attributes.some(a=>a.type==='SpreadAttribute'))return null;
   let text='';for(const child of n.fragment.nodes){const v=visit(child);if(v===null)return null;text+=v;}return text;
  };
  const node=children[0],text=visit(node);if(text===null)return null;const classTree=[];
  const classes=n=>{
   if(framework==='vue'&&n.type===2||framework==='svelte'&&n.type==='Text')return;
   let classText='';if(framework==='vue'){if(n.props.some(p=>p.type===7&&p.name==='bind'&&(!p.arg||p.arg.content==='class')))throw Error('Dynamic classes');const attrs=n.props.filter(p=>p.type===6&&p.name==='class');if(attrs.length>1)throw Error('Repeated class');classText=attrs[0]?.value?.content??'';}else{if(n.attributes.some(a=>a.type==='ClassDirective'))throw Error('Dynamic classes');const attrs=n.attributes.filter(a=>a.type==='Attribute'&&a.name==='class');if(attrs.length>1||attrs.some(a=>!Array.isArray(a.value)||a.value.some(v=>v.type!=='Text')))throw Error('Dynamic classes');classText=attrs[0]?.value?.map(v=>v.data).join('')??'';}
   classTree.push([framework==='vue'?n.tag:n.name,[...new Set(classText.split(/\s+/u).filter(Boolean))].sort().join(' ')]);for(const child of framework==='vue'?n.children:n.fragment.nodes)classes(child);
  };classes(node);if(classTree.length>512)return null;
  return {textSha256:hash(text.replace(/\s+/gu,' ').trim()),classSha256:hash(JSON.stringify(classTree)),tag:framework==='vue'?node.tag:node.name};
 }catch{return null;}
}
export function acceptComponentVariant({project,target,id,variant,expectedSha}){
 project=fs.realpathSync(project);
 if(typeof variant!=='string'||Buffer.byteLength(variant)>100000)throw Error('Bounded component variant required');
 return withSourceLock({project,target},()=>{
  const {file,text,mode}=readSource(project,target);if(hash(text)!==expectedSha)throw Error('Source drift: component acceptance refused');
  const {original,next}=componentReplacement(text,target,id,variant);
  const targetKey=hash(target),backup=`.prismora/framework/backups/${expectedSha}.txt`,receiptPath=`.prismora/framework/component-receipts/${targetKey}.json`;
  const receipt={schema_version:3,status:'prepared',framework:original.doc.framework,target,id,before:expectedSha,after:hash(next),backup};
  writeBackup(project,backup,text);save(project,receiptPath,receipt);
  const temp=file+'.prismora-'+crypto.randomUUID();try{fs.writeFileSync(temp,next,{flag:'wx',mode});if(inside(project,target)!==file||hash(fs.readFileSync(file))!==expectedSha)throw Error('Source drift before component replacement');fs.renameSync(temp,file);}finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}
  save(project,receiptPath,{...receipt,status:'accepted'});
  return {...receipt,status:'accepted',receipt:receiptPath,limitations:['Cooperative lock and final hash refusal, not atomic compare-and-swap against noncooperating filesystem writers.','Literal numeric/currency/date and EN/FR financial-copy guards are conservative, not universal semantic understanding.',
   'Compiler validity and preserved parsed structure do not prove financial meaning, accessibility, runtime behavior or actual browser rendering. Retest the affected application.']};
 });
}
