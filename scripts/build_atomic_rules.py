#!/usr/bin/env python3
"""Ship only independently reviewed atomic interpretations; never certify whole corpus."""
import hashlib,json,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
RESEARCH=ROOT/'research/anti-slop-v02/atomic'
OUT=ROOT/'skills/prismora-direction/references/atomic'
def load(p):return json.loads(p.read_text())
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def assemble():
 coverage=load(OUT.parent/'source-rule-coverage.json'); policies={p['id'] for p in coverage['policies']}
 candidates=[('taste-core','taste-core-review'),('style-presets','style-presets-review'),('impeccable-core','impeccable-core-review'),('taste-remaining','taste-remaining-review'),('impeccable-remaining','impeccable-remaining-review')]
 shards=[];rows=[];ids=set();pending=[]
 for name,reviewname in candidates:
  p=RESEARCH/(name+'.json'); rp=RESEARCH/'reviews'/(reviewname+'.json')
  if not p.exists() or not rp.exists():pending.append(name);continue
  d,r=load(p),load(rp)
  if not r['status'].startswith('PASS'):pending.append(name);continue
  expected=r.get('reviewed_artifact_sha256',r.get('reviewed_catalog_sha256',r.get('snapshot',{}).get('sha256')))
  if expected!=digest(p):raise ValueError(f'{name}: independent review snapshot stale')
  if set(r['reviewed_ids'])!={a['id'] for a in d['atoms']}:raise ValueError(f'{name}: independent reviewed ID population mismatch')
  for a in d['atoms']:
   if a['id'] in ids:raise ValueError('Duplicate atomic identifier')
   ids.add(a['id']);source=a.get('source',{'repository':a.get('repository','impeccable'),'path':a.get('path'),'sha256':a.get('source_sha256',a.get('file_sha256')),'lines':a.get('lines')})
   ps=a.get('policy_ids',[a.get('policy_id',a.get('mappings',{}).get('policy_id'))])
   if 'mapping' in a:ps=a['mapping'].get('policy_ids',[])
   if not ps or not set(ps)<=policies:raise ValueError(f"Unknown policy for {a['id']}")
   if a['level'] not in ['F','D','C'] or a['decision'] not in ['adopt','adapt','reject']:raise ValueError('Invalid disposition')
   rows.append({'id':a['id'],'level':a['level'],'decision':a['decision'],'scope':a['scope'],'constraint':a.get('prismora_constraint',a.get('rule')),'reason':a.get('rationale',a.get('reason')),'source':source,'source_meaning':a.get('source_meaning'), 'additional_provenance':a.get('additional_provenance',[]),'semantic_origin':a.get('semantic_origin','source-located interpretation'),'policies':ps,'reviewed_shard':name,'interpretation_metadata':{k:v for k,v in a.items() if k not in {'id','scope','level','decision','prismora_constraint','rule','rationale','reason','source','source_meaning','additional_provenance','semantic_origin'}}})
  shards.append({'name':name,'entries':len(d['atoms']),'sha256':digest(p),'review_sha256':digest(rp),'review_status':r['status'],'review_scope':r['scope']})
 docs={}
 for policy in sorted(policies):
  selected=[a for a in rows if policy in a['policies']]
  docs[policy+'.json']={'schema_version':1,'policy':policy,'status':'INDEPENDENTLY_REVIEWED_SCOPED_INTERPRETATIONS','not_runtime_detectors':True,'not_whole_corpus_completion':True,'rules':selected}
 index={'schema_version':1,'status':'PARTIAL_WHOLE_CORPUS_REVIEW','count_unique_entries':len(rows),'shards':shards,'pending_core_shards':pending,'remaining_population':'Pending shards are not shipped. Reviewed source interpretations do not certify runtime tooling or rendered quality. Whole-source accounting and cross-source integration closure remain separate gates.','precedence':coverage['precedence'],'loading':'Load only applicable policy JSON from this directory. Entries retain scope and source-specific recipe conditions. Reject dispositions prohibit importing that source behavior; they are not commands to perform it.','limits':['Semantic source interpretation is not rendered quality, invocation or scanner implementation proof.','Retain duplicate source occurrences for provenance; same domain is not exact equivalence.','F constraints do not permit style exceptions; D needs demonstrated product-specific justification; C applies only inside its named scope.','No source tooling, seed, quota or execution recipe overrides host authorization or available capabilities.'],'policies':[{'id':p,'file':p+'.json','entries':len(docs[p+'.json']['rules'])} for p in sorted(policies)]}
 docs['index.json']=index
 return docs
def main():
 docs=assemble();check='--check' in sys.argv
 for name,data in docs.items():
  text=json.dumps(data,indent=2,ensure_ascii=False)+'\n';p=OUT/name
  if check:
   if not p.exists() or p.read_text()!=text:raise ValueError(f'Stale shipped atomic catalog: {name}')
  else:OUT.mkdir(parents=True,exist_ok=True);p.write_text(text)
 print(json.dumps({'status':'PASS_MECHANICAL' if check else 'GENERATED_SCOPED','unique_entries':docs['index.json']['count_unique_entries'],'remaining_whole_corpus':'PENDING'}))
if __name__=='__main__':main()
