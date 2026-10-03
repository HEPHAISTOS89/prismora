#!/usr/bin/env python3
"""Mechanical provenance/maps/freshness checks, never semantic or visual certification."""
import argparse,collections,hashlib,json,re,sys,tempfile
from pathlib import Path
B=Path(__file__).resolve().parents[2];D=B/'research/anti-slop-v02';W=B.parents[1]/'work';ROOT={'impeccable':W/'audit-impeccable/source','taste-skill':W/'audit-taste-skill/source'}
def sha(b):return hashlib.sha256(b).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def verify(path):
 c=read(path);checks=collections.Counter();sm={s['source_id']:s for s in c['semantic_sources']};assert len(sm)==len(c['semantic_sources'])
 old={r['id'] for r in read(B/'research/visual-exclusions/matrix.json')['rules']};pol={p['id'] for p in c['policies']};manual={r['id'] for r in c['manual_interpretations']};assert len(manual)==len(c['manual_interpretations'])
 pop=read(D/'source-population.json')['sources'];assert len(pop)==3455;assert len({(r['repository'],r['path']) for r in pop})==len(pop)
 for r in pop:
  assert r['inclusion'] in ['include','exclude','mapped'] and r['reason'];p=ROOT[r['repository']]/r['path'];assert p.resolve().is_relative_to(ROOT[r['repository']].resolve());b=p.read_bytes();assert sha(b)==r['sha256'];assert len(b)==r['bytes'];blob=hashlib.sha1(f'blob {len(b)}\0'.encode()+b).hexdigest();assert blob==r['expected_git_blob'],r['path'];checks['tracked_hashes_and_git_blobs']+=1
 def source(sid,a,z):
  s=sm[sid];p=ROOT[s['repository']]/s['path'];b=p.read_bytes();assert sha(b)==s['sha256'];lines=b.decode().splitlines();assert len(lines)==s['line_count'];assert 1<=a<=z<=len(lines);checks['ranges']+=1;return lines,s
 for s in sm.values():
  p=ROOT[s['repository']]/s['path'];assert sha(p.read_bytes())==s['sha256'];checks['included_hashes']+=1
 maps=read(D/'line-accountability.json')['maps'];assert {m['source_id'] for m in maps}==set(sm)
 prose=set()
 for m in maps:
  sid=m['source_id'];expected=1
  for a,z,kind in m['segments']:
   assert a==expected;source(sid,a,z);expected=z+1
   if kind=='prose':prose.update((sid,n) for n in range(a,z+1))
  assert expected-1==sm[sid]['line_count'];checks['contiguous_full_line_maps']+=1
 ss=read(D/'source-statements.json')['statements'];assert len({t['id'] for t in ss})==len(ss);covered=set()
 for t in ss:
  assert t['decision'] in ['adopt','adapt','reject'];assert t['policy_id'] in pol and t['mapped_rule']==t['policy_id'];assert set(t['existing_53_ids'])<=old;assert set(t.get('manual_context_refs',[]))<=manual;ls,s=source(t['source_id'],*t['lines']);assert t['lines'][0]==t['lines'][1];a,z=t['columns'];l=ls[t['lines'][0]-1];assert 0<=a<z<=len(l);assert sha(l[a:z].encode())==t['source_clause_sha256'];covered.add((t['source_id'],t['lines'][0]));checks['statement_maps_and_clause_hashes']+=1
 assert covered==prose
 for r in c['manual_interpretations']:
  ls,s=source(r['source_id'],*r['lines']);assert s['repository']==r['repository'] and s['path']==r['path'];assert r['source_sha256']==s['sha256'];assert r['decision'] in ['adopt','adapt','reject'] and r['reason'] and r['rule'];assert r['policy_id'] in pol;assert set(r['existing_53_ids'])<=old;checks['manual_interpretation_maps']+=1
 registry=(ROOT['impeccable']/'crates/foundation/src/registry.rs').read_text();a=registry.index('pub static ANTIPATTERNS');z=registry.index('\n];',a)+3;blocks={}
 for m in re.finditer(r'Antipattern\s*\{(.*?)\n    \}',registry[a:z],re.S):
  b=m.group(0);i=re.search(r'\bid:\s*"([^"\n]+)"',b).group(1);blocks[i]=b
 det=read(D/'native-detectors.json')['detectors'];assert [t['id'] for t in det]==list(blocks);assert len(det)==61;assert c['native_detector_dispositions']==det
 for r in det:
  source(r['source_id'],*r['lines']);assert sha(blocks[r['id']].encode())==r['definition_sha256'];assert r['decision'] in ['adopt','adapt','reject'] and r['policy_id'] in pol;assert r['mapping_origin'].startswith('manual');
  for q in r['implementation_occurrences']:
   ls,s=source(q['source_id'],*q['lines']);assert '"'+r['id']+'"' in ls[q['lines'][0]-1]
  checks['native_registry_definitions_and_maps']+=1
 tags=read(D/'canonical-rule-annotations.json')['annotations'];actual=[]
 for s in sm.values():
  if s['repository']!='impeccable' or s['kind']!='text':continue
  for n,l in enumerate((ROOT['impeccable']/s['path']).read_text().splitlines(),1):
   for t in re.findall(r'<!--\s*rule:([^\s>]+)\s*-->',l):actual.append((t,s['source_id'],n))
 assert [(q['upstream_id'],q['source_id'],q['lines'][0]) for q in tags]==actual
 assert c['canonical_annotation_dispositions']==tags
 for q in tags:
  assert q['decision'] in ['adopt','adapt','reject'] and q['policy_id'] in pol and q['mapped_rule']==q['policy_id']
  assert q['reason'] and q['scope'] and set(q['manual_interpretation_ids'])<=manual and set(q['existing_53_ids'])<=old
 checks['canonical_annotations_and_dispositions']=len(tags)
 assert {r['id'] for r in c['legacy_53']}==old
 for r in c['legacy_53']:
  assert r['decision'] in ['adopt','adapt','reject'];
  for t in r['sources']:
   b=(ROOT[t['repo']]/t['path']).read_bytes();assert sha(b)==t['file_sha256']==t['current_sha256'];assert 1<=t['lines'][0]<=t['lines'][1]<=len(b.decode().splitlines());assert t['hash_matches'];checks['legacy_source_receipts']+=1
 assert 'pending' in c['status'];assert c['counts']['manual_scoped_interpretations']==len(manual);assert c['counts']['source_statements']==len(ss);assert c['counts']['native_detector_ids']==len(det)
 return dict(checks)
if __name__=='__main__':
 ap=argparse.ArgumentParser();ap.add_argument('--coverage',type=Path,default=B/'skills/prismora-direction/references/source-rule-coverage.json');ap.add_argument('--negative-controls',action='store_true');a=ap.parse_args()
 try:
  checks=verify(a.coverage);negative=[]
  if a.negative_controls:
   for label in ['hash','range','policy','decision']:
    c=read(a.coverage)
    if label=='hash':c['semantic_sources'][0]['sha256']='0'*64
    elif label=='range':c['manual_interpretations'][0]['lines']=[0,1]
    elif label=='policy':c['manual_interpretations'][0]['policy_id']='missing'
    else:c['manual_interpretations'][0]['decision']='silently_drop'
    with tempfile.TemporaryDirectory(prefix='prismora-coverage-negative-') as t:
     p=Path(t)/'coverage.json';p.write_text(json.dumps(c))
     try:verify(p)
     except (AssertionError,KeyError):negative.append({'control':label,'expected_rejection_observed':True})
     else:raise AssertionError('negative control accepted '+label)
  result={'status':'PASS','claim':'mechanical provenance/range/map/status checks only; NOT semantic completeness, scanner implementation, runtime or design quality','checks':checks,'negative_controls':negative};print(json.dumps(result,indent=2))
 except Exception as e:
  print(json.dumps({'status':'FAIL','error':str(e),'type':type(e).__name__}));sys.exit(1)
