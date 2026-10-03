/* Local opt-in action; no all_urls, no external requests, no source writes. */
let chain=Promise.resolve();
function localTab(tab){const u=new URL(tab.url);if(!['http:','https:'].includes(u.protocol)||!['127.0.0.1','localhost','[::1]'].includes(u.hostname)||u.username||u.password)throw Error('Only credential-free local previews supported');return u;}
async function ensureCore(){if(!await chrome.offscreen.hasDocument())await chrome.offscreen.createDocument({url:'offscreen.html',reasons:['WORKERS'],justification:'Run shared local WASM diagnostics outside page CSP'});}
async function inspect(tab){
 localTab(tab);await ensureCore();let captured=false;
 try{
  await chrome.scripting.executeScript({target:{tabId:tab.id},files:['snapshot.js']});
  captured=true;const capture=await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{
   const cap=window.PrismoraLocalSnapshot.capture({maxBytes:4000000});if(cap.error)throw Error(cap.error);
   window.PrismoraLocalCapture=cap;
   window.PrismoraLocalRevision={changed:false,observer:new MutationObserver(()=>{window.PrismoraLocalRevision.changed=true;})};
   window.PrismoraLocalRevision.observer.observe(document,{subtree:true,childList:true,attributes:true,characterData:true});
   const s=JSON.parse(cap.json);s.html='<html><body></body></html>';s.bodyInnerText=null;
   for(const el of s.els){if(!el)continue;el.a=(el.a??[]).filter(([k])=>! /^(value|name|data-.*|on.*|srcdoc|nonce)$/i.test(k));if(['SCRIPT','INPUT','TEXTAREA','STYLE'].includes(String(el.t).toUpperCase()))el.c=[];}
   return JSON.stringify(s);
  }});
  let result=await chrome.runtime.sendMessage({target:'prismora-offscreen',action:'start',snapshot:capture[0].result});
  for(let round=0;result.status==='needs-facts'&&round<12;round++){
   const answers=await chrome.scripting.executeScript({target:{tabId:tab.id},func:needs=>{
    const revision=window.PrismoraLocalRevision;if(!revision||revision.changed||revision.observer.takeRecords().length)throw Error('DOM changed during scan; retry on stable preview');
    return window.PrismoraLocalSnapshot.answer(needs,window.PrismoraLocalCapture);
   },args:[result.needs]});
   result=await chrome.runtime.sendMessage({target:'prismora-offscreen',action:'continue',facts:answers[0].result});
  }
  if(result.status==='needs-facts')throw Error('Incomplete scan: unresolved DOM facts');
  if(result.status!=='observed')throw Error(result.error??'Scan incomplete');
  await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{const r=window.PrismoraLocalRevision;if(!r||r.changed||r.observer.takeRecords().length)throw Error('DOM changed during scan; retry on stable preview');}});
  const count=Array.isArray(result.findings)?result.findings.length:Object.keys(result.findings??{}).length;
  await chrome.action.setBadgeText({tabId:tab.id,text:String(Math.min(count,99))});await chrome.action.setTitle({tabId:tab.id,title:`Prismora: ${count} diagnostic groups; contextual review required`});
  globalThis.prismoraLastScan={tabId:tab.id,...result};return result;
 }finally{
  await chrome.runtime.sendMessage({target:'prismora-offscreen',action:'clear'}).catch(()=>{});
  if(captured)await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{window.PrismoraLocalRevision?.observer.disconnect();delete window.PrismoraLocalRevision;delete window.PrismoraLocalCapture;}}).catch(()=>{});
 }
}
globalThis.prismoraInspectLocal=tab=>{const run=chain.then(()=>inspect(tab)).catch(async e=>{globalThis.prismoraLastScan={tabId:tab.id,status:'error',error:String(e.message).slice(0,200)};await chrome.action.setBadgeText({tabId:tab.id,text:'!'}).catch(()=>{});await chrome.action.setTitle({tabId:tab.id,title:'Inspection unavailable; retry on a stable local preview'}).catch(()=>{});throw e;});chain=run.catch(()=>{});return run;};
chrome.action.onClicked.addListener(tab=>globalThis.prismoraInspectLocal(tab).catch(async e=>{globalThis.prismoraLastScan={tabId:tab.id,status:'error',error:e.message};await chrome.action.setBadgeText({tabId:tab.id,text:'!'});await chrome.action.setTitle({tabId:tab.id,title:'Inspection unavailable: '+e.message});}));

chrome.runtime.onMessage.addListener((message,sender,respond)=>{if(message.target!=='prismora-background'||message.action!=='inspect')return false;chrome.tabs.get(message.tabId).then(tab=>globalThis.prismoraInspectLocal(tab)).then(respond).catch(e=>respond({status:'error',error:e.message}));return true;});
