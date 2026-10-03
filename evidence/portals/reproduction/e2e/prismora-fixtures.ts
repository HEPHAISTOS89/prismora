import { test as base } from '@playwright/test'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { capturePrismora } from '../../../outputs/prismora/scripts/browser/probe.mjs'
const root=process.env.PRISMORA_EVIDENCE_DIR
export const test=base.extend<{ _prismoraEvidence: void }>({
 _prismoraEvidence: [async ({page},use,testInfo)=>{
  await page.addInitScript(()=>{(window as any).__prismoraEvents=[];for(const type of ['click','change','submit','keydown'])document.addEventListener(type,event=>{const e=event.target as HTMLElement;const a=e.closest('button,a,input,select,textarea,summary,[role=tab]') as HTMLElement|null;if(!a)return;(window as any).__prismoraEvents.push({type,tag:a.tagName.toLowerCase(),role:a.getAttribute('role'),name:(a.getAttribute('aria-label')||(a.matches('input,textarea,select')?'':a.textContent)||'').trim().replace(/\s+/g,' ').slice(0,100),key:type==='keydown'?(event as KeyboardEvent).key:null,at:Date.now()})},true)})
  await use()
  if(!root||page.isClosed())return
  const dir=path.join(root,testInfo.project.name,testInfo.title.replace(/[^a-z0-9]+/gi,'-').toLowerCase());mkdirSync(dir,{recursive:true})
  const source=path.relative(process.cwd(),testInfo.file);const probe=await capturePrismora(page)
  writeFileSync(path.join(dir,'dom.json'),JSON.stringify(probe,null,2))
  await page.screenshot({path:path.join(dir,'final.png'),fullPage:true})
  const events=await page.evaluate(()=>(window as any).__prismoraEvents??[])
  writeFileSync(path.join(dir,'result.json'),JSON.stringify({schema_version:1,kind:'portal-test-result',title:testInfo.title,status:testInfo.status,expected_status:testInfo.expectedStatus,viewport:page.viewportSize(),source_files:[{path:source,sha256:createHash('sha256').update(readFileSync(testInfo.file)).digest('hex')}],events,event_notice:'Actual DOM events from this final page; navigation resets per-document log. No input values, tokens or auth storage exported. Test source + actual Playwright assertions define journey expectations.',boundary:'local-mock'},null,2))
 },{auto:true}]
})
