#!/usr/bin/env python3
"""Validate actual system wiring and run regression suites; no aesthetic score."""
from __future__ import annotations
import argparse,json,re,subprocess,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
MODES=set('init explore create redesign audit repair polish assets animate typography layout responsive verify resume'.split())
def structure(root:Path)->list[str]:
 errors=[]
 def require(ok,message):
  if not ok:errors.append(message)
 try:
  manifest=json.loads((root/'.codex-plugin/plugin.json').read_text());market=json.loads((root/'.agents/plugins/marketplace.json').read_text());modes=json.loads((root/'modes.json').read_text())['modes']
  package=json.loads((root/'package.json').read_text())
  require(package.get('name')=='prismora' and package.get('bin',{}).get('prismora')=='bin/prismora.mjs','npm CLI identity mismatch')
  require(package.get('version')==manifest.get('version'),'npm/plugin version mismatch')
  require(manifest['name']=='prismora','plugin identity mismatch');require(manifest['skills']=='./skills/','plugin skill root mismatch')
  require(any(p['name']=='prismora' and p['source'].get('path')=='./' for p in market['plugins']),'marketplace source mismatch')
  require(set(modes)==MODES,'mode coverage differs from declared language')
  skills=list((root/'skills').glob('*/SKILL.md'));require(len(skills)==9,'expected one router plus eight explicit specialist skills')
  implicit=[]
  for p in skills:
   text=p.read_text();front=re.match(r'^---\n(.*?)\n---\n',text,re.S)
   require(bool(front),f'{p.parent.name}: missing frontmatter')
   if front:
    require(re.search(r'^name: '+re.escape(p.parent.name)+r'$',front[1],re.M) is not None,f'{p.parent.name}: frontmatter name mismatch')
    require(re.search(r'^description:\s*\S',front[1],re.M) is not None,f'{p.parent.name}: no description')
   yaml=p.parent/'agents/openai.yaml';require(yaml.is_file(),f'{p.parent.name}: missing host policy')
   if yaml.is_file():
    y=yaml.read_text();require('allow_implicit_invocation:' in y,f'{p.parent.name}: unspecified implicit policy')
    if re.search(r'allow_implicit_invocation:\s*true',y):implicit.append(p.parent.name)
   for href in re.findall(r'\]\(([^)]+)\)',text):
    if re.match(r'^(https?://|#|mailto:)',href):continue
    target=(p.parent/href.split('#')[0]).resolve();require(target.is_relative_to(root.resolve()),f'link escapes payload: {href}');require(target.is_file(),f'{p.parent.name}: broken link {href}')
  require(implicit==['prismora'],'only the router may invoke implicitly')
  for mode,value in modes.items():require((root/'skills'/value['skill']/'SKILL.md').is_file(),f'{mode}: missing routed skill')
  catalog=json.loads((root/'skills/prismora-direction/references/anti-slop-rules.json').read_text())['rules']
  require(len(catalog)==53 and len({r['id'] for r in catalog})==53,'combined anti-slop catalog missing or duplicate rules')
  require({level:sum(r['level']==level for r in catalog) for level in ('F','D','C')}=={'F':11,'D':28,'C':14},'combined anti-slop severity contract mismatch')
  for r in catalog:
   require(all(isinstance(r.get(k),str) and r[k].strip() for k in ('visual_pattern','product_harm','trigger','creative_correction','contextual_exception','required_rendered_or_test_evidence')),'incomplete anti-slop decision: '+r['id'])
   require(bool(r.get('sources')),'anti-slop rule lacks provenance: '+r['id'])
   for source in r.get('sources',[]):
    require(bool(re.fullmatch(r'[a-f0-9]{40}',source.get('commit',''))) and bool(re.fullmatch(r'[a-f0-9]{64}',source.get('file_sha256',''))),'anti-slop source is not pinned: '+r['id'])
    require(source.get('commit','') in source.get('permalink',''),'anti-slop permalink differs from pin: '+r['id'])
  for p in (root/'skills').rglob('*'):require(not p.is_symlink(),f'symlink in skills: {p}')
 except (OSError,KeyError,ValueError,TypeError) as exc:errors.append(str(exc))
 return errors

def main():
 parser=argparse.ArgumentParser();parser.add_argument('--structure-only',action='store_true',help='Payload wiring only; not a test/quality certificate');args=parser.parse_args()
 if sys.version_info<(3,11):print('Python3.11+ required',file=sys.stderr);return 1
 errors=structure(ROOT)
 if errors:print(json.dumps({'structural_errors':errors},indent=2));return 1
 if args.structure_only:print(json.dumps({'structure':'pass','test_execution':'not-requested','aesthetic_quality':'not-evaluated'}));return 0
 if not list((ROOT/'tests').glob('test_*.py')) or not list((ROOT/'tests/browser').glob('*.test.mjs')):
  print('Missing regression suite: resource ZIP supports --structure-only, source repo required for full tests',file=sys.stderr);return 1
 commands=[[sys.executable,'-m','unittest','discover','-s','tests','-p','test_*.py'],['npm','run','test:browser'],['npm','run','test:v02'],['npm','run','test:v03'],['npm','run','test:framework']]
 for cmd in commands:
  try:result=subprocess.run(cmd,cwd=ROOT,timeout=120)
  except (OSError,subprocess.TimeoutExpired) as exc:print(str(exc),file=sys.stderr);return 1
  if result.returncode:return result.returncode
 print(json.dumps({'structure':'pass','regression_suites':'executed-successfully','aesthetic_quality':'not-evaluated'}));return 0
if __name__=='__main__':raise SystemExit(main())
