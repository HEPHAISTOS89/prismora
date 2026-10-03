/** Explicit opt-in DOM observation bridge. No source capability, DOM replacement or framework internals. */
const mounted=new WeakMap();
const protocol='prismora-framework-picker',version=1;
const boundedId=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,127}$/.test(v);
const channel=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{16,128}$/.test(v);
const request=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(v);
function localOrigin(value){const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Exact credential-free loopback controller origin required');return u.origin;}
export function mountFrameworkPicker({controllerOrigin,parentWindow,channelId}={}){
 const win=window,doc=document;controllerOrigin=localOrigin(controllerOrigin);localOrigin(win.location.origin);
 parentWindow??=win.parent!==win?win.parent:win.opener;
 if(!parentWindow||parentWindow===win||parentWindow!==win.parent&&parentWindow!==win.opener)throw Error('Explicit actual parent/opener controller association required');
 if(!channel(channelId))throw Error('Bounded session channel ID required');
 if(mounted.has(doc))throw Error('Framework picker already mounted; teardown before pairing another session');
 let closed=false,picking=false,connected=false,domRevision=0,routeRevision=0,route=win.location.href,gesture=null,sequence=0;
 const documentId=win.crypto.randomUUID(),seen=new Set();
 const revision=()=>{if(route!==win.location.href){route=win.location.href;routeRevision++;}return {documentId,dom:domRevision,route:routeRevision};};
 const send=(type,requestId,data={})=>{if(!closed)parentWindow.postMessage({protocol,version,type,channelId,requestId,...data},controllerOrigin);};
 const eventId=()=>`sdk-${documentId}-${++sequence}`;
 const error=(requestId,reason)=>send('error',requestId,{reason,revision:revision()});
 const unique=id=>{if(!boundedId(id))return {error:'unsupported-id'};const nodes=doc.querySelectorAll(`[id="${id}"]`);if(nodes.length!==1)return {error:nodes.length?'duplicate-id':'id-absent',count:Math.min(nodes.length,1000000)};const el=nodes[0];if(el.getRootNode()!==doc)return {error:'unsupported-root'};const r=el.getBoundingClientRect(),values=[r.x,r.y,r.width,r.height];if(values.some(v=>!Number.isFinite(v)||Math.abs(v)>1000000)||r.width<=0||r.height<=0)return {error:'geometry-unavailable'};const style=win.getComputedStyle(el);if(style.display==='none'||style.visibility==='hidden'||Number(style.opacity)===0||el.closest('[inert],[hidden]'))return {error:'element-unavailable'};return {element:el,metadata:{id,tag:el.tagName.toLowerCase().slice(0,64),count:1,rect:{x:Math.round(r.x*10)/10,y:Math.round(r.y*10)/10,width:Math.round(r.width*10)/10,height:Math.round(r.height*10)/10},revision:revision()}};};
 const candidate=target=>{if(!target||typeof target.closest!=='function'||target.getRootNode()!==doc)return null;return target.closest('[id]');};
 const cancel=reason=>{if(!picking)return;picking=false;gesture=null;send('cancelled',eventId(),{reason,revision:revision()});};
 const onPointerDown=e=>{if(picking&&e.isPrimary!==false&&e.button===0)gesture={pointerId:e.pointerId,target:candidate(e.target),ended:false,cancelled:false};};
 const onPointerUp=e=>{if(picking&&gesture&&gesture.pointerId===e.pointerId){gesture.ended=true;gesture.cancelled=gesture.target!==candidate(e.target);}};
 const onPointerCancel=e=>{if(picking&&(!gesture||gesture.pointerId===e.pointerId))cancel('pointer-cancelled');};
 const onClick=e=>{
  if(!picking||e.button!==0)return;
  // Only explicit pick mode consumes the intended application action; disabled SDK does not interfere.
  e.preventDefault();e.stopImmediatePropagation();
  if(e.detail>0&&(!gesture||!gesture.ended||gesture.cancelled||gesture.target!==candidate(e.target))){error(eventId(),'cancelled-or-unpaired-pointer');gesture=null;return;}
  const el=candidate(e.target);if(!el){error(eventId(),'unsupported-target');gesture=null;return;}
  const result=unique(el.id);gesture=null;if(result.error){error(eventId(),result.error);return;}
  picking=false;send('selected',eventId(),{selection:result.metadata});
 };
 const onKey=e=>{if(picking&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cancel('escape');}};
 const onRoute=()=>revision();
 const validate=data=>{
  if(!data||typeof data!=='object'||Array.isArray(data)||data.protocol!==protocol||data.version!==version||data.channelId!==channelId||!request(data.requestId))return false;
  if(!['hello','pick-mode','revalidate','close'].includes(data.type))return false;
  const extra={hello:[], 'pick-mode':['enabled'],revalidate:['id','revision'],close:[]}[data.type];
  const allowed=new Set(['protocol','version','type','channelId','requestId',...extra]);if(Object.keys(data).some(k=>!allowed.has(k)))return false;
  if(data.type==='pick-mode'&&typeof data.enabled!=='boolean'||data.type==='revalidate'&&!boundedId(data.id))return false;
  if(data.type==='revalidate'&&data.revision!==undefined){const r=data.revision;if(!r||typeof r!=='object'||Object.keys(r).some(k=>!['documentId','dom','route'].includes(k))||typeof r.documentId!=='string'||! /^[A-Za-z0-9_-]{1,128}$/.test(r.documentId)||!Number.isSafeInteger(r.dom)||r.dom<0||!Number.isSafeInteger(r.route)||r.route<0)return false;}
  return true;
 };
 const onMessage=e=>{
  if(closed||e.origin!==controllerOrigin||e.source!==parentWindow)return;
  const data=e.data;if(!validate(data))return;
  if(seen.has(data.requestId)){error(data.requestId,'replayed-request');return;}
  // Never evict replay protection while this document/session is paired. A full
  // session fails closed; callers must teardown and explicitly pair anew.
  if(seen.size>=4096){error(data.requestId,'session-request-limit');return;}
  seen.add(data.requestId);
  if(data.type==='hello'){connected=true;send('ready',data.requestId,{revision:revision(),picking,reducedMotion:win.matchMedia('(prefers-reduced-motion: reduce)').matches});return;}
  if(!connected){error(data.requestId,'handshake-required');return;}
  if(data.type==='pick-mode'){picking=data.enabled;gesture=null;send('pick-mode',data.requestId,{enabled:picking,revision:revision()});}
  else if(data.type==='revalidate'){const current=revision();if(data.revision&&(data.revision.documentId!==current.documentId||data.revision.dom!==current.dom||data.revision.route!==current.route)){error(data.requestId,'stale-revision');return;}const result=unique(data.id);if(result.error)error(data.requestId,result.error);else send('selection-current',data.requestId,{selection:result.metadata});}
  else if(data.type==='close'){send('closed',data.requestId,{revision:revision()});teardown();}
 };
 const observer=new MutationObserver(()=>{if(!closed){domRevision++;revision();}});observer.observe(doc.documentElement,{subtree:true,childList:true,characterData:true,attributes:true});
 const handlers=[[doc,'pointerdown',onPointerDown],[doc,'pointerup',onPointerUp],[doc,'pointercancel',onPointerCancel],[doc,'click',onClick],[doc,'keydown',onKey],[win,'message',onMessage],[win,'popstate',onRoute],[win,'hashchange',onRoute]];
 for(const [target,type,fn]of handlers)target.addEventListener(type,fn,true);
 function teardown(){if(closed)return;closed=true;picking=false;connected=false;gesture=null;observer.disconnect();for(const [target,type,fn]of handlers)target.removeEventListener(type,fn,true);seen.clear();mounted.delete(doc);}
 const api={teardown,getState:()=>({closed,picking,connected,revision:revision(),reducedMotion:win.matchMedia('(prefers-reduced-motion: reduce)').matches})};mounted.set(doc,api);return api;
}
