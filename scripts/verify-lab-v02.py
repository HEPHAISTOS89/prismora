#!/usr/bin/env python3
"""Verify frozen laboratory source/outcome/capture integrity; not aesthetic superiority."""
from pathlib import Path
import json,hashlib
ROOT=Path(__file__).resolve().parents[1]
def read(p):return json.loads(p.read_text())
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def check(root=ROOT):
 lab=root/'evidence/v02/comparative';summary=read(lab/'summary.json');assert len(summary['arms'])==8
 seen=set();actions=assertions=0
 for row in summary['arms']:
  key=(row['case'],row['arm']);assert key not in seen;seen.add(key)
  p=root/row['evidence_dir'];assert p.resolve().is_relative_to(lab.resolve()) and not p.is_symlink()
  assert sha(p/'index.html')==row['source_sha256']
  generation=read(p/'generation.json');assert generation['index_sha256']==row['source_sha256']
  assert generation['turn_completed']==row['generation_turn_completed'] and generation['exit_code']==row['generation_exit_code']
  journey=read(p/'journey.json');assert journey['source_sha256']==row['source_sha256']
  assert [w['width'] for w in journey['widths']]==[1440,390,320]
  a=sum(sum(e['status']=='performed' for e in w['events']) for w in journey['widths']);c=sum(len(w['assertions']) for w in journey['widths']);f=sum(len(w['failures']) for w in journey['widths'])
  assert a==row['journey']['actions'] and c==row['journey']['assertions_passed'] and f==row['journey']['failures']
  assert f==0 and journey['status']=='passed';actions+=a;assertions+=c
  for width,digest in row['first_capture_sha256'].items():assert sha(p/f'first-{width}.png')==digest
  inspect=read(p/'inspection.json');assert any(s['path']=='index.html' and s['sha256']==row['source_sha256'] for s in inspect['source_files'])
  errors={}
  for finding in inspect['findings']:
   if finding['severity']=='error':errors[finding['rule']]=errors.get(finding['rule'],0)+1
  assert errors==row['inspector']['technical_error_observations']
 assert seen=={(c,a) for c in ['L2','O2R'] for a in ['baseline','impeccable','taste','prismora']}
 assert next(a for a in summary['arms'] if (a['case'],a['arm'])==('O2R','taste'))['generation_turn_completed'] is False
 repair=lab/'L2/prismora-repaired';r=read(repair/'repair.json');assert r['phase']=='repair-retest-not-first-generation' and r['repair']['not_rescored_as_first_output']
 assert sha(repair/'index.html')==r['index_sha256']==summary['repair']['source_sha256'];assert r['original_source_sha256']!=r['index_sha256']
 assert not any(f['severity']=='error' for f in read(repair/'inspection.json')['findings'])
 j=read(repair/'journey.json');assert j['status']=='passed' and j['source_sha256']==r['index_sha256']
 assert (lab/'initial-deadline-batch/impeccable/late-artifact.html').is_file();assert not (lab/'initial-deadline-batch/impeccable/index.html').exists()
 return {'status':'PASS_BOUNDED_RECORDED_INTEGRITY','arms':8,'observed_actions':actions,'outcome_assertions':assertions,'first_prismora_landing_failures':'preserved','timed_out_taste_repeat':'preserved','repair_separate':True,'creative_or_universal_superiority':'NOT_PROVEN','not_a_browser_reexecution':True}
if __name__=='__main__':
 try:print(json.dumps(check(),indent=2))
 except (AssertionError,KeyError,OSError,ValueError) as e:print(json.dumps({'status':'FAIL','error':str(e)}));raise SystemExit(1)
