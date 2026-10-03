/** Mechanical regression only. This does NOT certify exhaustive meaning or design quality. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const read=p=>JSON.parse(fs.readFileSync(fileURLToPath(new URL('../../'+p,import.meta.url)),'utf8'));
test('source rules keep provenance, coherent precedence and original severity floor',()=>{
 const coverage=read('skills/prismora-direction/references/source-rule-coverage.json');
 assert.equal(coverage.schema_version,2);assert.equal(coverage.not_a_union_blacklist,true);
 assert.match(coverage.precedence[0],/authorization/);assert.match(coverage.precedence[1],/accessibility/);
 const policies=new Set(coverage.policies.map(p=>p.id));assert.ok(policies.has('SC-INTEGRITY'));assert.ok(policies.has('SC-TRUTH'));
 const manual=read('research/anti-slop-v02/manual-rule-decisions.json');assert.equal(new Set(manual.map(m=>m.id)).size,manual.length);
 for(const m of manual){assert.ok(policies.has(m.policy_id),m.id);assert.ok(['adopt','adapt','reject'].includes(m.decision),m.id);assert.match(m.source_sha256,/^[a-f0-9]{64}$/);assert.ok(m.rule.trim()&&m.reason.trim());assert.ok(m.lines[0]>0&&m.lines[1]>=m.lines[0]);}
 const legacy=read('skills/prismora-direction/references/anti-slop-rules.json').rules;assert.equal(legacy.length,53);
 assert.deepEqual(Object.fromEntries(['F','D','C'].map(l=>[l,legacy.filter(r=>r.level===l).length])),{F:11,D:28,C:14});
 const floor=legacy.filter(r=>r.level==='F');assert.ok(floor.every(r=>r.required_rendered_or_test_evidence&&r.contextual_exception));
});
test('all source candidates are dispositions, not fabricated runtime or semantic proof',()=>{
 const coverage=read('skills/prismora-direction/references/source-rule-coverage.json');
 assert.equal(coverage.counts.included_taste_texts,40);
 const detectors=read('research/anti-slop-v02/native-detectors.json').detectors;assert.equal(detectors.length,61);
 assert.equal(new Set(detectors.map(d=>d.id)).size,61);
 const statements=read('research/anti-slop-v02/source-statements.json').statements;assert.equal(statements.length,coverage.counts.source_statements);
 assert.ok(statements.every(s=>s.semantic_status&&s.decision&&s.source_clause_sha256));
 // Counts and valid hashes do not establish that each compound source meaning has been reviewed.
 assert.ok(coverage.material_gaps || coverage.limitations,'Explicit scope/semantic limits must remain available.');
});
test('only exact independently reviewed atomic snapshots enter installed lazy policies', async()=>{
 const index=read('skills/prismora-direction/references/atomic/index.json');
 assert.equal(index.status,'PARTIAL_WHOLE_CORPUS_REVIEW');assert.ok(index.remaining_population);
 const unique=new Map();
 for(const p of index.policies){
  const doc=read('skills/prismora-direction/references/atomic/'+p.file);
  assert.equal(doc.rules.length,p.entries);assert.equal(doc.not_runtime_detectors,true);
  for(const a of doc.rules){assert.ok(a.scope&&a.constraint&&a.reason);assert.ok(a.policies.includes(p.id));assert.ok(['F','D','C'].includes(a.level));assert.match(a.source.sha256,/^[a-f0-9]{64}$/);unique.set(a.id,a);}
 }
 assert.equal(unique.size,index.count_unique_entries);
 for(const shard of index.shards){assert.ok(shard.review_status.startsWith('PASS'));assert.match(shard.review_sha256,/^[a-f0-9]{64}$/);}
 const {execFileSync}=await import('node:child_process');
 const result=JSON.parse(execFileSync('/opt/homebrew/bin/python3.13',[fileURLToPath(new URL('../../scripts/build_atomic_rules.py',import.meta.url)),'--check'],{encoding:'utf8'}));
 assert.equal(result.status,'PASS_MECHANICAL');assert.equal(result.remaining_whole_corpus,'PENDING');
});
