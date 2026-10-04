/** Trusted local controller pairing only. No preview/source acceptance or capabilities sent to app. */
const protocol='prismora-framework-picker',version=1;
const id=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,127}$/.test(v);
const requestId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(v);
const reasons=new Set(['unsupported-id','duplicate-id','id-absent','unsupported-root','geometry-unavailable','element-unavailable','cancelled-or-unpaired-pointer','unsupported-target','replayed-request','handshake-required','stale-revision','session-request-limit','render-witness-unavailable','render-changed']);
function localOrigin(value){const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Credential-free exact loopback origin required');return u.origin;}
function keys(value,allowed){return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).every(k=>allowed.includes(k));}
function revision(r){return keys(r,['documentId','dom','route'])&&requestId(r.documentId)&&Number.isSafeInteger(r.dom)&&r.dom>=0&&Number.isSafeInteger(r.route)&&r.route>=0;}
function selection(s){return keys(s,['id','tag','count','rect','revision'])&&id(s.id)&&typeof s.tag==='string'&&/^[a-z][a-z0-9:-]{0,63}$/.test(s.tag)&&s.count===1&&revision(s.revision)&&keys(s.rect,['x','y','width','height'])&&['x','y','width','height'].every(k=>typeof s.rect[k]==='number'&&Number.isFinite(s.rect[k])&&Math.abs(s.rect[k])<=1000000)&&s.rect.width>0&&s.rect.height>0;}
function failure(code){return Object.assign(Error(code),{code});}
export function mountFrameworkLiveClient({iframe,appOrigin,channelId,timeoutMs=3000,onEvent}={}){
 const win=window,doc=document;localOrigin(win.location.origin);appOrigin=localOrigin(appOrigin);
 if(!(iframe instanceof win.HTMLIFrameElement)||iframe.ownerDocument!==doc||!iframe.isConnected||!iframe.contentWindow)throw Error('Connected controller-owned application iframe required');
 if(!/^[A-Za-z0-9_-]{16,128}$/.test(channelId??''))throw Error('Bounded channel ID required');
 if(!Number.isInteger(timeoutMs)||timeoutMs<50||timeoutMs>30000)throw Error('Timeout must be bounded 50–30000 milliseconds');
 if(onEvent!==undefined&&typeof onEvent!=='function')throw Error('onEvent must be a function');
 const prefix=win.crypto.randomUUID();let sequence=0,generation=0,closed=false,lastEvent=0,connectionPromise=null;
 const pending=new Map(),controls=new Set();
 let state={status:'idle',connected:false,picking:false,selection:null,revision:null,lastError:null};
 const clone=v=>win.structuredClone(v);
 const render=()=>{for(const c of controls){if(c.pickButton)c.pickButton.disabled=!state.connected||state.picking;if(c.cancelButton)c.cancelButton.disabled=!state.connected||!state.picking;if(c.revalidateButton)c.revalidateButton.disabled=!state.connected||!state.selection;if(c.statusElement)c.statusElement.textContent=state.status+(state.selection?' · '+state.selection.id:'')+(state.lastError?' · '+state.lastError:'');}};
 const emit=(type,data={})=>{render();if(onEvent)try{const r=onEvent(clone({type,...data,state}));if(r&&typeof r.catch==='function')r.catch(()=>{state.lastError='callback-failed';render();});}catch{state.lastError='callback-failed';render();}};
 const reset=(status,code)=>{generation++;connectionPromise=null;for(const p of pending.values()){win.clearTimeout(p.timer);p.reject(failure(code));}pending.clear();lastEvent=0;state={status,connected:false,picking:false,selection:null,revision:null,lastError:code??null};emit(status);};
 const sourceWindow=()=>{if(!iframe.isConnected||!iframe.contentWindow)throw failure('disconnected');const u=new URL(iframe.src,win.location.href);if(u.origin!==appOrigin||u.username||u.password)throw failure('origin-changed');return iframe.contentWindow;};
 function send(type,payload={},allowDisconnected=false){
  if(closed)return Promise.reject(failure('closed'));if(!allowDisconnected&&!state.connected)return Promise.reject(failure('not-connected'));
  if(pending.size>=16)return Promise.reject(failure('request-queue-full'));
  const requestId=`controller-${prefix}-${++sequence}`;
  return new Promise((resolve,reject)=>{const item={type,payload,generation,resolve,reject,timer:win.setTimeout(()=>{if(pending.get(requestId)!==item)return;pending.delete(requestId);reject(failure('timeout'));reset('timeout','timeout');},timeoutMs)};pending.set(requestId,item);try{sourceWindow().postMessage({protocol,version,type,channelId,requestId,...payload},appOrigin);}catch{win.clearTimeout(item.timer);pending.delete(requestId);reject(failure('disconnected'));reset('disconnected','disconnected');}});
 }
 function packet(data){
  if(!data||data.protocol!==protocol||data.version!==version||data.channelId!==channelId||!requestId(data.requestId))return false;
  const extra={ready:['revision','picking','reducedMotion'],'pick-mode':['revision','enabled'],selected:['selection'],'selection-current':['selection'],'render-witness':['selection','matches','expectedTextHash','expectedClassHash'],cancelled:['reason','revision'],error:['reason','revision'],closed:['revision'],available:['revision']}[data.type];
  if(!['ready','pick-mode','selected','selection-current','render-witness','cancelled','error','closed','available'].includes(data.type)||!keys(data,['protocol','version','type','channelId','requestId',...extra]))return false;
  if(data.type==='render-witness')return selection(data.selection)&&typeof data.matches==='boolean'&&/^[a-f0-9]{64}$/.test(data.expectedTextHash??'');
  if(['selected','selection-current'].includes(data.type))return selection(data.selection);
  if(!revision(data.revision))return false;
  if(data.type==='ready')return typeof data.picking==='boolean'&&typeof data.reducedMotion==='boolean';
  if(data.type==='pick-mode')return typeof data.enabled==='boolean';
  if(data.type==='cancelled')return ['escape','pointer-cancelled'].includes(data.reason);
  if(data.type==='error')return reasons.has(data.reason);return true;
 }
 function onMessage(e){
  if(closed||e.origin!==appOrigin||e.source!==iframe.contentWindow||!packet(e.data))return;
  const data=e.data,reply=pending.get(data.requestId),r=data.selection?.revision??data.revision;
  if(data.type==='available'){if(!state.connected&&connectionPromise){send('hello',{},true).catch(()=>{});}else if(!state.connected||state.revision?.documentId!==r.documentId){reset('connecting',null);pair().catch(()=>{});}return;}
  if(reply){
   if(reply.generation!==generation)return;
   const expected={hello:'ready','pick-mode':'pick-mode',revalidate:'selection-current','verify-render':'render-witness',close:'closed'}[reply.type];if(data.type!=='error'&&data.type!==expected)return;
   if(reply.type!=='hello'&&(!state.revision||r.documentId!==state.revision.documentId))return;
   if(['selection-current','render-witness'].includes(data.type)&&data.selection.id!==reply.payload.id)return;
   if(data.type==='render-witness'&&(data.expectedTextHash!==reply.payload.expectedTextHash||data.expectedClassHash!==reply.payload.expectedClassHash))return;
   win.clearTimeout(reply.timer);pending.delete(data.requestId);
   if(data.type==='error'){state.selection=null;state.picking=false;state.revision=clone(r);state.lastError=data.reason;state.status=data.reason==='stale-revision'?'stale':data.reason==='session-request-limit'?'session-limit':'error';if(data.reason==='session-request-limit')state.connected=false;emit('error',{reason:data.reason});reply.reject(failure(data.reason));return;}
   state.lastError=null;state.revision=clone(r);
   if(data.type==='ready'){for(const [key,p]of pending){if(p.type==='hello'&&p.generation===generation){win.clearTimeout(p.timer);pending.delete(key);p.resolve(clone(data));}}state.connected=true;state.picking=data.picking;state.status=data.picking?'picking':'connected';emit('ready',{reducedMotion:data.reducedMotion});}
   else if(data.type==='pick-mode'){state.picking=data.enabled;state.selection=null;state.status=data.enabled?'picking':'connected';emit('pick-mode',{enabled:data.enabled});}
   else if(data.type==='render-witness'){state.selection=clone(data.selection);state.status=data.matches?'render-witness':'render-mismatch';emit('render-witness',{matches:data.matches,selection:data.selection});}
   else if(data.type==='selection-current'){state.selection=clone(data.selection);state.status='selected';emit('selection-current',{selection:data.selection});}
   reply.resolve(clone(data));return;
  }
  if(!state.connected||!state.revision||r.documentId!==state.revision.documentId)return;
  const prefix=`sdk-${r.documentId}-`;if(!data.requestId.startsWith(prefix))return;const suffix=data.requestId.slice(prefix.length);if(!/^\d{1,15}$/.test(suffix))return;const event=Number(suffix);if(!Number.isSafeInteger(event)||event<=lastEvent)return;
  if(data.type==='selected'&&!state.picking)return;
  if(!['selected','cancelled','error'].includes(data.type))return;lastEvent=event;
  state.revision=clone(r);state.lastError=null;
  if(data.type==='selected'){state.picking=false;state.selection=clone(data.selection);state.status='selected';emit('selected',{selection:data.selection});}
  else if(data.type==='cancelled'){state.picking=false;state.selection=null;state.status='connected';emit('cancelled',{reason:data.reason});}
  else{state.selection=null;state.lastError=data.reason;state.status='error';emit('error',{reason:data.reason});}
 }
 function pair(){if(closed)return Promise.reject(failure('closed'));if(connectionPromise)return connectionPromise;reset('connecting',null);const p=send('hello',{},true);connectionPromise=p;return p.finally(()=>{if(connectionPromise===p)connectionPromise=null;});}
 function setPicking(enabled){if(typeof enabled!=='boolean')return Promise.reject(failure('invalid-pick-mode'));return send('pick-mode',{enabled});}
 function revalidate(options={}){const elementId=options.id??state.selection?.id,expected=Object.hasOwn(options,'revision')?options.revision:state.selection?.revision;if(!id(elementId)||expected!==undefined&&!revision(expected))return Promise.reject(failure('invalid-selection'));return send('revalidate',{id:elementId,...(expected?{revision:clone(expected)}:{})});}
 const onLoad=()=>{if(closed)return;reset('reloading',null);pair().catch(()=>{});};
 const observer=new MutationObserver(records=>{if(closed)return;if(!iframe.isConnected){if(state.status!=='disconnected')reset('disconnected','disconnected');return;}if(records.some(r=>r.type==='attributes'&&r.target===iframe&&r.attributeName==='src'))reset('reloading',null);});observer.observe(doc.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 win.addEventListener('message',onMessage);iframe.addEventListener('load',onLoad);
 function mountControls(c={}){const handlers=[];for(const key of ['pickButton','cancelButton','revalidateButton','statusElement'])if(c[key]&&(c[key].ownerDocument!==doc||!c[key].isConnected))throw Error('Connected controller-owned UI required');for(const [key,fn]of [['pickButton',()=>setPicking(true)],['cancelButton',()=>setPicking(false)],['revalidateButton',()=>revalidate()]])if(c[key]){const h=()=>fn().catch(()=>{});c[key].addEventListener('click',h);handlers.push([c[key],h]);}controls.add(c);render();return ()=>{controls.delete(c);for(const [el,h]of handlers)el.removeEventListener('click',h);};}
 function teardown(){if(closed)return;try{sourceWindow().postMessage({protocol,version,type:'close',channelId,requestId:`controller-${prefix}-${++sequence}`},appOrigin);}catch{}closed=true;reset('closed','closed');observer.disconnect();win.removeEventListener('message',onMessage);iframe.removeEventListener('load',onLoad);for(const c of [...controls]){c.pickButton&&(c.pickButton.disabled=true);c.cancelButton&&(c.cancelButton.disabled=true);c.revalidateButton&&(c.revalidateButton.disabled=true);}for(const remove of controlCleanups)remove();controls.clear();}
 const controlCleanups=new Set();
 function verifyRender({id:elementId,expectedTextHash,expectedClassHash,expectedTag,revision:expected}={}){if(!id(elementId)||! /^[a-f0-9]{64}$/.test(expectedTextHash??'')||! /^[a-z][a-z0-9:-]{0,63}$/.test(expectedTag??'')||expected!==undefined&&!revision(expected))return Promise.reject(failure('invalid-render-witness'));if(expectedClassHash!==undefined&&! /^[a-f0-9]{64}$/.test(expectedClassHash))return Promise.reject(failure('invalid-render-witness'));return send('verify-render',{id:elementId,expectedTextHash,expectedTag,...(expectedClassHash===undefined?{}:{expectedClassHash}),...(expected?{revision:clone(expected)}:{})});}
 return {pair,setPicking,revalidate,verifyRender,getState:()=>clone(state),mountControls:c=>{const cleanup=mountControls(c);controlCleanups.add(cleanup);return ()=>{cleanup();controlCleanups.delete(cleanup);};},teardown};
}
