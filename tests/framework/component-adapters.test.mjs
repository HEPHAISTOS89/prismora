import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {locateComponent,acceptComponentVariant} from '../../runtime/component-frameworks.mjs';
import {hash} from '../../runtime/paths.mjs';
const definitions={
 vue:{target:'app/Control.vue',source:`<script setup>import {ref} from 'vue';const count=ref(0);const name=ref('');</script>\n<template><section><p>é😀 sibling</p><button id="cta" type="button" @click="count++" class="old">Add {{ count }}</button><form @submit.prevent="count++"><input id="name" v-model="name" required/><button type="submit">Save</button></form></section></template>\n<style scoped>button{padding:12px;color:#17352b}</style>`},
 svelte:{target:'app/Control.svelte',source:`<script>let count=0;let name='';</script>\n<section><p>é😀 sibling</p><button id="cta" type="button" on:click={()=>count++} class="old">Add {count}</button><form on:submit|preventDefault={()=>count++}><input id="name" bind:value={name} required/><button type="submit">Save</button></form></section>\n<style>button{padding:12px;color:#17352b}</style>`}
};
function fixture(definition){const project=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'prismora-components-')));fs.mkdirSync(path.join(project,'app'));fs.writeFileSync(path.join(project,definition.target),definition.source);return {project,target:definition.target};}
for(const [framework,definition] of Object.entries(definitions)){
 test(`${framework}: actual compiler ranges, text/static-class acceptance preserve script/styles/state/sibling`,()=>{const {project,target}=fixture(definition);try{const node=locateComponent({project,target,id:'cta'});assert.equal(node.framework,framework);assert.equal(node.line,2);assert.equal(definition.source.slice(node.start,node.end),node.markup);assert.equal(node.start,definition.source.indexOf('<button id="cta"'));const variant=node.markup.replace('Add ','Add one ').replace('class="old"','class="refined"');const result=acceptComponentVariant({project,target,id:'cta',variant,expectedSha:node.sha256});assert.equal(result.status,'accepted');const next=fs.readFileSync(path.join(project,target),'utf8');assert.equal(next,definition.source.slice(0,node.start)+variant+definition.source.slice(node.end));assert.equal(fs.readFileSync(path.join(project,result.backup),'utf8'),definition.source);assert.equal(fs.statSync(path.join(project,result.backup)).mode&0o777,0o600);assert.equal(JSON.parse(fs.readFileSync(path.join(project,result.receipt))).status,'accepted');assert(!fs.existsSync(path.join(project,'.prismora/framework/locks',hash(target)+'.lock')));assert.throws(()=>acceptComponentVariant({project,target,id:'cta',variant,expectedSha:node.sha256}),/drift/);}finally{fs.rmSync(project,{recursive:true,force:true});}});
 test(`${framework}: refuses handler/expression/structure/form-attribute changes without source mutation`,()=>{const {project,target}=fixture(definition);try{const node=locateComponent({project,target,id:'cta'});const invalid=[node.markup.replace('type="button"','type="submit"'),node.markup.replace('count++','count--'),node.markup.replace(framework==='vue'?'{{ count }}':'{count}',framework==='vue'?'{{ name }}':'{name}'),node.markup.replace('<button','<a').replace('</button>','</a>'),node.markup+'<p>Injected sibling</p>',node.markup.replace('class="old"',framework==='vue'?':class="name"':'class={name}')];for(const variant of invalid){assert.throws(()=>acceptComponentVariant({project,target,id:'cta',variant,expectedSha:node.sha256}),/protected|exactly|Invalid/);assert.equal(fs.readFileSync(path.join(project,target),'utf8'),definition.source);}const input=locateComponent({project,target,id:'name'});assert.throws(()=>acceptComponentVariant({project,target,id:'name',variant:input.markup.replace(' required',''),expectedSha:input.sha256}),/protected/);assert.equal(fs.readFileSync(path.join(project,target),'utf8'),definition.source);}finally{fs.rmSync(project,{recursive:true,force:true});}});
 test(`${framework}: refuses ambiguous/dynamic/custom/repeated ownership and invalid source syntax`,()=>{const {project,target}=fixture(definition);try{const file=path.join(project,target);const cases=framework==='vue'?[
 '<template><button id="cta">One</button><button id="cta">Two</button></template>',
 '<template><button :id="name">Dynamic</button></template>',
 '<template><Unknown id="cta"/></template>',
 '<template><button v-for="i in [1,2]" id="cta">One</button></template>',
 '<template><button id="cta">One</button><p :id="name">Potential collision</p></template>',
 '<script setup>const broken = ;</script><template><button id="cta">One</button></template>',
 '<template><button id="cta">Unclosed</template>',
 '<template src="external.html"/>',
 '<template><button id="cta">One</button></template><style>button { color:red</style>',
 '<template><button id="cta">One</button></template><style lang="scss">$unknown: 1;</style>',
 ]:[
 '<button id="cta">One</button><button id="cta">Two</button>',
 '<script>let name="cta";</script><button id={name}>Dynamic</button>',
 '<script>let Unknown;</script><Unknown id="cta"/>',
 '{#each [1,2] as i}<button id="cta">One</button>{/each}',
 '<script>let name="cta";</script><button id="cta">One</button><p id={name}>Potential collision</p>',
 '<script>const broken = ;</script><button id="cta">One</button>',
 '<button id="cta">Unclosed',
 '<script>let props={};</script><button id="cta" {...props}>Unprovable ID</button>',
 ];for(const source of cases){fs.writeFileSync(file,source);assert.throws(()=>locateComponent({project,target,id:'cta'}));assert.equal(fs.readFileSync(file,'utf8'),source);}}finally{fs.rmSync(project,{recursive:true,force:true});}});
 test(`${framework}: rejects escaping/symlink targets, unsupported preprocessed source and bounded input`,()=>{const {project,target}=fixture(definition);try{assert.throws(()=>locateComponent({project,target:'../outside.'+framework,id:'cta'}));fs.symlinkSync(path.join(project,target),path.join(project,'alias.'+framework));assert.throws(()=>locateComponent({project,target:'alias.'+framework,id:'cta'}),/Symlink/);assert.throws(()=>locateComponent({project,target,id:''}),/bounded/);assert.throws(()=>acceptComponentVariant({project,target,id:'cta',variant:'x'.repeat(100001),expectedSha:hash(definition.source)}),/Bounded/);fs.writeFileSync(path.join(project,target),'x'.repeat(1000001));assert.throws(()=>locateComponent({project,target,id:'cta'}),/bound/);}finally{fs.rmSync(project,{recursive:true,force:true});}});
 test(`${framework}: refuses a preexisting cooperative source lock, preserves owner and source`,()=>{const {project,target}=fixture(definition);try{const node=locateComponent({project,target,id:'cta'});const lock=path.join(project,'.prismora/framework/locks',hash(target)+'.lock');fs.mkdirSync(path.dirname(lock),{recursive:true});fs.writeFileSync(lock,'unknown owner');assert.throws(()=>acceptComponentVariant({project,target,id:'cta',variant:node.markup.replace('Add ','Refined '),expectedSha:node.sha256}),/lock exists/);assert.equal(fs.readFileSync(lock,'utf8'),'unknown owner');assert.equal(fs.readFileSync(path.join(project,target),'utf8'),definition.source);}finally{fs.rmSync(project,{recursive:true,force:true});}});
}

for(const [framework,definition] of Object.entries(definitions)){
 test(`${framework}: classifies validated ID absence separately from unresolved ambiguity/compiler failure`,()=>{const {project,target}=fixture(definition);try{assert.throws(()=>locateComponent({project,target,id:'not-here'}),e=>e.code==='PRISMORA_ID_ABSENT');const file=path.join(project,target);const ambiguous=framework==='vue'?[
 '<template><button id="cta">One</button><button id="cta">Two</button></template>',
 '<template><button :id="name">Dynamic no literal match</button></template>',
 '<template><div v-html="html"></div></template>',
 '<template><Unknown id="cta"/></template>',
 '<template><button v-for="i in [1,2]" id="cta">One</button></template>',
 ]:[
 '<button id="cta">One</button><button id="cta">Two</button>',
 '<script>let name="cta";</script><button id={name}>Dynamic no literal match</button>',
 '<script>let html="";</script>{@html html}',
 '<script>let Unknown;</script><Unknown id="cta"/>',
 '{#each [1,2] as i}<button id="cta">One</button>{/each}',
 ];for(const text of ambiguous){fs.writeFileSync(file,text);assert.throws(()=>locateComponent({project,target,id:'cta'}),e=>e.code==='PRISMORA_ID_AMBIGUOUS');}fs.writeFileSync(file,framework==='vue'?'<template><button>Broken</template>':'<button>Broken');assert.throws(()=>locateComponent({project,target,id:'absent'}),e=>e.code!=='PRISMORA_ID_ABSENT'&&e.code!=='PRISMORA_ID_AMBIGUOUS');}finally{fs.rmSync(project,{recursive:true,force:true});}});
 test(`${framework}: acceptance normalizes an explicit project-root alias before source lock`,()=>{const {project,target}=fixture(definition);const aliasContainer=fs.mkdtempSync(path.join(os.tmpdir(),'prismora-component-alias-'));try{const alias=path.join(aliasContainer,'project');fs.symlinkSync(project,alias,'dir');const node=locateComponent({project:alias,target,id:'cta'});const result=acceptComponentVariant({project:alias,target,id:'cta',variant:node.markup.replace('Add ','Refined '),expectedSha:node.sha256});assert.equal(result.status,'accepted');assert(fs.readFileSync(path.join(project,target),'utf8').includes('Refined '));assert(fs.existsSync(path.join(project,result.backup)));if(project.startsWith('/private/var/')){const nativeAlias=project.replace(/^\/private\/var\//,'/var/');const current=locateComponent({project:nativeAlias,target,id:'cta'});const second=acceptComponentVariant({project:nativeAlias,target,id:'cta',variant:current.markup.replace('Refined ','Precise '),expectedSha:current.sha256});assert.equal(second.status,'accepted');}}finally{fs.rmSync(aliasContainer,{recursive:true,force:true});fs.rmSync(project,{recursive:true,force:true});}});
}
