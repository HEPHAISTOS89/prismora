/** Read-only diagnostics from a real Playwright Page; never exports values or storage. */
export async function capturePrismora(page, options={}) {
  const maxControls=Math.min(Math.max(options.maxControls??250,1),1000);
  const maxRegions=Math.min(Math.max(options.maxRegions??100,1),500);
  const maxText=Math.min(Math.max(options.maxText??160,0),300);
  const data=await page.evaluate(({maxControls,maxRegions,maxText})=>{
    const visible=e=>{if(e.checkVisibility&&!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))return false;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0;};
    const box=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};};
    // User data may be in DOM text. Avoid text of inputs/editable elements entirely;
    // expose short accessible names only. Consumers must keep artifacts local.
    const name=e=>{let n=e.getAttribute('aria-label')||e.getAttribute('alt')||''; if(!n&&!e.matches('input,textarea,[contenteditable]')) n=(e.textContent||''); return n.replace(/\s+/g,' ').trim().slice(0,maxText);};
    const style=e=>{const s=getComputedStyle(e);return {fontFamily:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing,color:s.color,backgroundColor:s.backgroundColor,display:s.display,position:s.position,overflowX:s.overflowX,overflowY:s.overflowY};};
    const item=e=>({tag:e.tagName.toLowerCase(),role:e.getAttribute('role'),id:e.id||null,name:name(e),box:box(e),style:style(e),disabled:e.matches(':disabled')||e.getAttribute('aria-disabled')==='true',tabIndex:e.tabIndex,focused:e===document.activeElement,clippedHorizontally:e.getBoundingClientRect().right>innerWidth||e.getBoundingClientRect().left<0});
    const controls=[...document.querySelectorAll('button,a[href],input:not([type=hidden]),textarea,select,[role=button],[role=link],[role=checkbox],[role=tab],[role=switch],[tabindex]')].filter(visible);
    const regions=[...document.querySelectorAll('main,nav,header,footer,section,article,aside,[role=main],[role=navigation],[role=region],[role=dialog]')].filter(visible);
    const overflow=[...document.querySelectorAll('body *')].filter(e=>visible(e)&&e.getBoundingClientRect().width>innerWidth+1).slice(0,50).map(e=>({tag:e.tagName.toLowerCase(),id:e.id||null,box:box(e)}));
    return {viewport:{width:innerWidth,height:innerHeight,devicePixelRatio},document:{width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1},regions:regions.slice(0,maxRegions).map(item),controls:controls.slice(0,maxControls).map(e=>({...item(e),targetHint:e.matches('a[href]')?(e.getAttribute('href')||'').split(/[?#]/)[0].slice(0,120):e.type||null})),overflow,truncated:{controls:controls.length>maxControls,regions:regions.length>maxRegions,overflow:overflow.length===50,textLimit:maxText},counts:{controls:controls.length,regions:regions.length},reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
  },{maxControls,maxRegions,maxText});
  const url=new URL(page.url());url.search='';url.hash='';url.username='';url.password='';
  return {schema_version:1,kind:'dom-probe',captured_at:new Date().toISOString(),url:url.toString(),diagnostic_notice:'Geometry and styles are observations, not aesthetic quality verdicts. No input values or auth storage exported. DOM labels may still contain private content; artifacts stay local.',...data};
}
