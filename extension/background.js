/* No all_urls permission, no remote requests, no source edits, no automatic injection. */
chrome.action.onClicked.addListener(async tab=>{
 try {
  const u=new URL(tab.url);if(!['http:','https:'].includes(u.protocol)||!['127.0.0.1','localhost','[::1]'].includes(u.hostname))throw Error('Only local previews are supported');
  await chrome.scripting.executeScript({target:{tabId:tab.id},func:()=>{window.__IMPECCABLE_CONFIG__={autoScan:false};}});
  await chrome.scripting.executeScript({target:{tabId:tab.id},files:['detector.js']});
  await chrome.scripting.executeScript({target:{tabId:tab.id},func:async()=>{await window.impeccableScanAsync();}});
  await chrome.action.setBadgeText({tabId:tab.id,text:'ON'});
 } catch(e){await chrome.action.setBadgeText({tabId:tab.id,text:'!'});await chrome.action.setTitle({tabId:tab.id,title:'Inspection unavailable: '+e.message});}
});
