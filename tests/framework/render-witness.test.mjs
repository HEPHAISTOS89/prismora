import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {jsxRenderWitness,guardFinancialCopy} from '../../runtime/framework-render-witness.mjs';
const sha=s=>createHash('sha256').update(s).digest('hex');
const witness=(markup,text,tag='h1')=>{const actual=jsxRenderWitness(markup);assert(actual);assert.equal(actual.textSha256,sha(text));assert.equal(actual.tag,tag);assert.match(actual.classSha256,/^[a-f0-9]{64}$/);};
test('static JSX text witness ignores attributes, class, input values and placeholder',()=>{
 witness('<h1 id="heading" className="foo">Hello</h1>','Hello');
 witness('<h1 id="heading" className="bar" title="Other">Hello</h1>','Hello');
 witness('<div><input value="999 USD" placeholder="Secret"/><img alt="Not child text"/><br/></div>','','div');
});
test('native static nested text concatenates without invented whitespace',()=>{
 witness('<h1>Hello<strong>world</strong>!</h1>','Helloworld!');
 witness('<h1>Hello <strong>world</strong> !</h1>','Hello world !');
 witness('<section><p>First</p><p>Second</p></section>','FirstSecond','section');
});
test('React multiline JSX whitespace then normalized textContent',()=>{
 witness('<h1>\n  Hello\n  world\n</h1>','Hello world');
 witness('<h1>\n  Hello <strong>world</strong>\n  again\n</h1>','Hello worldagain');
 witness('<h1> Hello\t  world \r\n </h1>','Hello world');
 witness('<pre> a\n b </pre>','a b','pre');
});
test('Babel JSX entities yield rendered characters, not entity spelling',()=>{
 witness('<h1>A &amp; B &lt; C &gt; D &quot;Q&quot; &#39;S&#39;</h1>',`A & B < C > D "Q" 'S'`);
 witness('<h1>&#65;&#x1F600;&nbsp;Z</h1>','A😀 Z');
});
test('ordinary attribute expressions retain deterministic child text',()=>{
 witness('<button id="add" onClick={()=>setCount(n=>n+1)} disabled={busy} style={{color: "red"}}>Add one</button>','Add one','button');
 assert.equal(jsxRenderWitness('<h1 className={classes} aria-label={name}>Hello</h1>'),null,'Dynamic classes have no static class witness');
});
test('expressions anywhere in children have unknown witness',()=>{
 for(const markup of ['<h1>{count}</h1>','<h1>{"literal"}</h1>','<h1>{/* comment */}Hello</h1>','<h1>Hello <span>{value}</span></h1>','<h1>{...items}</h1>','<h1><>Hello</></h1>','<>Hello</>'])assert.equal(jsxRenderWitness(markup),null,markup);
});
test('unsupported, dynamic ownership and executable/opaque nodes fail closed',()=>{
 for(const markup of ['<Title>Hello</Title>','<ui.Title>Hello</ui.Title>','<custom-element>Hello</custom-element>','<h1 id={id}>Hello</h1>','<h1 {...props}>Hello</h1>','<h1 dangerouslySetInnerHTML={{__html:"x"}}/>','<div><span {...props}>Hello</span></div>','<script>Hello</script>','<style>Hello</style>','<textarea>Hello</textarea>','<template>Hello</template>','<slot>Hello</slot>','<h1><script>Hello</script></h1>','<svg><text>Hello</text></svg>','<input>Hello</input>','<img>Wrong</img>'])assert.equal(jsxRenderWitness(markup),null,markup);
});
test('invalid source and bounds return unknown without executing source',()=>{
 for(const markup of [null,{},123,'','<h1>broken','<h1>x</h1><h1>y</h1>','call()','<h1>'+ 'a'.repeat(100001)+'</h1>'])assert.equal(jsxRenderWitness(markup),null);
});
test('unchanged protected literals and class-only edits are allowed',()=>{
 for(const texts of [['$120','Commission'],['Taux 4%'],['Balance €0'],['Total'],['12/05/2026']])assert.equal(guardFinancialCopy(texts,[...texts]),true);
 assert.equal(guardFinancialCopy([],[]),true);
 assert.equal(jsxRenderWitness('<p className="a">$120</p>').textSha256,jsxRenderWitness('<p className="b">$120</p>').textSha256);
});
test('ordinary nonfinancial copy changes are allowed',()=>{
 for(const [before,after] of [[['Add one'],['Add one unit']],[['Welcome'],['Bienvenue']],[[],['Hello']],[['Hello'],[]],[['Show','more'],['Explore']]])assert.equal(guardFinancialCopy(before,after),true);
});
test('numeric, currency, percentage, date changes are conservatively refused',()=>{
 for(const token of ['1','١','１２','½','Ⅳ','$','€','£','¥','₹','₿','USD','EUR','CHF','BTC','USDT','%','‰','‱','Monday','January','May','lundi','février','août','date','2026-10-03']){
  assert.throws(()=>guardFinancialCopy([token],['Hello']),/Protected/,token);
  assert.throws(()=>guardFinancialCopy(['Hello'],[token]),/Protected/,token);
 }
 assert.throws(()=>guardFinancialCopy(['$120'],['$121']),/Protected/);
 assert.throws(()=>guardFinancialCopy(['$120','Hello'],['$120','Welcome']),/Protected/,'whole selected copy protected, not just numeric token');
});
test('EN/FR financial words on either side protect literal copy',()=>{
 for(const word of ['earnings','commission','balance','payout','revenue','refund','payment','interest','rate','tax','fee','price','amount','subscription','debt','investment','montant','devise','frais','paiement','remboursement','bénéfice','impôt','dépôt','intérêt','prêt','taux','coût','financière','sous-total']){
  assert.throws(()=>guardFinancialCopy([word],['Changed']),/Protected/,word);
  assert.throws(()=>guardFinancialCopy(['Changed'],[word]),/Protected/,word);
 }
 assert.throws(()=>guardFinancialCopy(['Rate this app'],['Review this app']),/Protected/,'deliberate conservative false positive');
});
test('literal arrays must be valid bounded arrays, without coercion',()=>{
 for(const bad of [null,{},'text',[1],[null],['a'.repeat(100001)],Array(10001).fill('x'),Array(1),Array(81).fill('a'.repeat(100000))]){
  assert.throws(()=>guardFinancialCopy(bad,[]),/Bounded/);assert.throws(()=>guardFinancialCopy([],bad),/Bounded/);
 }
});

test('class-only root and nested variants have distinct complete static subtree witnesses; dynamic child classes fail closed',()=>{const a=jsxRenderWitness('<div className="a"><span className="x">Same</span></div>'),b=jsxRenderWitness('<div className="a"><span className="y">Same</span></div>');assert.equal(a.textSha256,b.textSha256);assert.notEqual(a.classSha256,b.classSha256);assert.equal(a.classSha256,sha(JSON.stringify([['div','a'],['span','x']])));assert.equal(jsxRenderWitness('<div><span className={classes}>Same</span></div>'),null);});
