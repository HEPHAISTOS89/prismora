#!/usr/bin/env python3
"""Current project delivery verification. Checks consistency; never generates a taste score."""
from __future__ import annotations
import argparse,hashlib,json,os,subprocess,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def load(p):return json.loads(p.read_text())
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def insist(ok,msg):
 if not ok:raise ValueError(msg)
def run(argv,env=None,cwd=ROOT):
 p=subprocess.run(argv,cwd=cwd,env=env,capture_output=True,text=True,timeout=45)
 insist(p.returncode==0,'Verification command failed: '+argv[0]+' '+argv[1]);return p.stdout

def portals():
 e=ROOT/'evidence/portals';s=load(e/'summary.json');snap=load(e/'source-snapshot.json');checkout=Path(snap['checkout'])
 insist(s['boundary']=='local-mock' and s['production_mutated'] is False,'Wrong portal boundary')
 insist(s['baseline_initial']=={'passed':17,'failed':11},'Initial failed baseline must be retained')
 stats=load(e/'final-run.json')['stats'];insist(stats['expected']==32 and all(stats[k]==0 for k in ('unexpected','skipped','flaky')),'Final portal suite must have32 genuine passes, no skipped/flaky result')
 insist(s['unit']['passed']==212 and s['unit']['failed']==0 and s['unit']['exit']==0 and s['lint_exit']==0 and s['typecheck_exit']==0,'Affected source checks failed')
 insist(len(snap['files'])>=100,'Portal source binding missing')
 for record in snap['files']:
  p=checkout/record['path'];insist(p.resolve().is_relative_to(checkout.resolve()) and sha(p)==record['sha256'],'Stale portal source: '+record['path'])
 base=Path(s['baseline_original']);insist(run(['git','rev-parse','HEAD'],cwd=base).strip()==s['original_head'],'Original checkout HEAD changed')
 insist(run(['git','status','--porcelain'],cwd=base)==s['original_status']=='','Original checkout changed')
 probes=[load(p) for p in (e/'surfaces').glob('*.json')];insist(len(probes)==38,'All19 declared product surfaces need two probes')
 insist(all(p['kind']=='dom-probe' and not p['document']['horizontalOverflow'] for p in probes),'Missing DOM proof or page overflow')
 widths={p['viewport']['width'] for p in probes};insist(widths=={1505,390},'Declared viewport matrix not established')
 records=[load(p) for p in (e/'final').glob('*/*/result.json')];insist(len(records)==32 and all(p['status']=='passed' for p in records),'Per-test observations incomplete')
 events=[v for p in records for v in p['events']];insist(sum(v['type']=='click' for v in events)>20 and any(v['type']=='change' for v in events) and any(v['type']=='click' and v['name']=='Save item' for v in events) and any(v['type']=='click' and v['name']=='Import report' for v in events),'No actual interaction event evidence')
 before=[load(p) for p in (e/'repro-before').glob('*/*/result.json')];insist(len(before)==2 and all(p['status']=='failed' for p in before),'Negative reproduction missing')
 return {'portal_browser_tests':32,'source_unit_tests':212,'surface_states':38,'original_checkout':'unchanged','boundary':'local-mock','limits':s['limitations']}

def installation():
 s=load(ROOT/'evidence/installation/current.json');cache=Path(s['plugin']['installedPath']);version=load(ROOT/'.codex-plugin/plugin.json')['version']
 listed=json.loads(run(['codex','plugin','list','--json']))
 # Discovery record is independently collected by the actual app-server, not fabricated from the manifest.
 entries=load(ROOT/'evidence/installation/app-server-discovery.json').get('result',{}).get('data',[]);skills=[v for e in entries for v in e.get('skills',[])]
 insist(len(skills)==9 and all(v['enabled'] and v['path'].startswith(str(cache)) for v in skills),'Host discovery incomplete')
 insist(s['plugin']['version']==version and cache.is_dir(),'Installed plugin version mismatch')
 insist('prismora@prismora-private' in json.dumps(listed),'Plugin no longer installed')
 for record in s['files']:
  insist(sha(ROOT/record['path'])==record['sha256']==sha(cache/record['path']),'Installed skill stale: '+record['path'])
 invocation=load(ROOT/'evidence/installation/invocation.json');insist(invocation['exit_code']==0 and invocation['turn_completed'] and invocation['installed_skill_reads_exit_zero'],'No real Codex installed-skill forward execution')
 for record in invocation['source_files']:
  insist(sha(ROOT/record['path'])==record['sha256'],'Installed-skill forward evidence stale: '+record['path'])
 insist(invocation['automatic_skill_discovery_in_model_context'] is False,'Do not disguise observed skill-budget warning')
 return {'plugin_version':version,'host_discovered_skills':9,'explicit_installed_skill_forward_test':'passed','slash_alias':'design-language shorthand, not custom host command','model_visible_skill_budget':'overloaded; explicit installed-path fallback used'}

def github():
 token=run(['gh','auth','token','--user','HEPHAISTOS89']).strip();env={**os.environ,'GH_TOKEN':token}
 metadata=json.loads(run(['gh','repo','view','HEPHAISTOS89/prismora','--json','nameWithOwner,isPrivate,url'],env=env))
 insist(metadata['isPrivate'] and metadata['nameWithOwner']=='HEPHAISTOS89/prismora','Repository privacy/owner mismatch')
 local=run(['git','rev-parse','HEAD']).strip();remote=run(['gh','api','repos/HEPHAISTOS89/prismora/commits/main','--jq','.sha'],env=env).strip();insist(local==remote,'Remote commit does not match current deliverable')
 insist(run(['git','remote','get-url','origin']).strip()=='https://github.com/HEPHAISTOS89/prismora.git','Unexpected origin')
 return {**metadata,'local_commit':local,'remote_commit':remote}

def main():
 p=argparse.ArgumentParser();p.add_argument('kind',choices=['portals','installation','github']);a=p.parse_args()
 try:result=globals()[a.kind]();print(json.dumps({'verified':a.kind,**result},indent=2));return 0
 except (OSError,ValueError,KeyError,subprocess.TimeoutExpired) as exc:print(json.dumps({'verified':False,'error':str(exc)}));return 1
if __name__=='__main__':raise SystemExit(main())
