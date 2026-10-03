import test from 'node:test';
import assert from 'node:assert/strict';
import {isAllowedDevelopmentHmr,validatePlan} from '../../scripts/browser/run.mjs';
const plan={schema_version:1,environment:'local-mock',baseURL:'http://127.0.0.1:4176',allowDevHmr:true,coverage:{declared:['fixture'],excluded:[]},steps:[{type:'goto',url:'/',expect:{type:'visible',locator:{css:'body'}}}]};
test('explicit same-origin fixture HMR accepted; default/read-only remain denied',()=>{
 assert.equal(isAllowedDevelopmentHmr(plan,'ws://127.0.0.1:4176/_next/hmr'),true);
 for(const change of [{allowDevHmr:false},{allowDevHmr:undefined},{environment:'local-readonly'},{environment:'production'}])assert.equal(isAllowedDevelopmentHmr({...plan,...change},'ws://127.0.0.1:4176/_next/hmr'),false);
 assert.equal(isAllowedDevelopmentHmr(plan,'ws://127.0.0.1:4176/_next/hmr?id=123456789012345678901'),true);
 assert.equal(isAllowedDevelopmentHmr(plan,'ws://127.0.0.1:4176/_next/hmr?id=client-abc_01'),true);
 assert.doesNotThrow(()=>validatePlan(plan));
 assert.throws(()=>validatePlan({...plan,environment:'local-readonly'}),/fixture\/mock/);
 assert.throws(()=>validatePlan({...plan,allowDevHmr:'true'}),/explicit boolean/);
});
test('no external, secondary origin, credentials, alternate socket or disguised paths',()=>{
 for(const url of ['ws://example.com:4176/_next/hmr','ws://127.0.0.1:54321/_next/hmr','ws://localhost:4176/_next/hmr','ws://user:pass@127.0.0.1:4176/_next/hmr','wss://127.0.0.1:4176/_next/hmr','ws://127.0.0.1:4176/financial','ws://127.0.0.1:4176/_next/webpack-hmr','ws://127.0.0.1:4176/_next/hmr?token=secret','ws://127.0.0.1:4176/_next/hmr#x','ws://127.0.0.1:4176/_next/%68mr','ws://127.0.0.1:4176/_next/hmr?id=a&id=b','ws://127.0.0.1:4176/_next/hmr?id=a&token=x','ws://127.0.0.1:4176/_next/hmr?id=','ws://127.0.0.1:4176/_next/hmr?id='+ 'a'.repeat(65),'nonsense']) assert.equal(isAllowedDevelopmentHmr(plan,url),false,url);
 assert.equal(isAllowedDevelopmentHmr({...plan,baseURL:'https://[::1]:4176'},'wss://[::1]:4176/_next/hmr'),true);
 assert.equal(isAllowedDevelopmentHmr({...plan,baseURL:'http://example.com:4176'},'ws://example.com:4176/_next/hmr'),false);
});
