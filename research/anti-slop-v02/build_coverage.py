#!/usr/bin/env python3
"""Offline source accountability. Does not execute upstream or certify semantics/design."""
import hashlib,json,re,collections
from pathlib import Path
BASE=Path(__file__).resolve().parents[2]
WORK=BASE.parents[1]/'work'
OUT=BASE/'research/anti-slop-v02'
ROOTS={'impeccable':WORK/'audit-impeccable/source','taste-skill':WORK/'audit-taste-skill/source'}
COMMITS={'impeccable':'e103efe779e2dd01274dabae83531fef00bf2563','taste-skill':'ce26fc25c0e5e8cab638f883de62d9a86ee5e45b'}
REPOS={'impeccable':'https://github.com/pbakaus/impeccable','taste-skill':'https://github.com/Leonxlnx/taste-skill'}
def sha(b):return hashlib.sha256(b).hexdigest()
def dump(name,v): (OUT/name).write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
inv={r:json.loads((BASE/f'research/{r}/inventory.json').read_text()) for r in ROOTS}
notes=json.loads((BASE/'research/impeccable/semantic-notes.json').read_text())
old=json.loads((BASE/'research/visual-exclusions/matrix.json').read_text())['rules']
policies=json.loads((OUT/'policies.json').read_text())
polmap={p['id']:p for p in policies}
native_overrides=json.loads((OUT/'native-overrides.json').read_text())
# These are classifications of intent, not semantic proof. Their origin is declared.
def policy_for(s,path):
 s=s.lower()
 if re.search(r'simulat.{0,45}(python|execut)|mock python|mock.{0,20}output|structured simulated user|both fail.*delegat',s):return 'SC-INTEGRITY'
 if re.search(r'pretend|fake|random.{0,40}(date|number|data)|invent.{0,35}(number|date|claim)|trademark|claims|testimonial|realistic data|illustrative|approval|approved|user approves|delegates|permission|consent',s):return 'SC-TRUTH'
 if re.search(r'font|typograph|serif|monospace|tracking|letter.spacing|descender|line.height|line limit|headline.{0,30}(line|wrap)|h1.{0,25}line',s):return 'SC-TYPE'
 if re.search(r'contrast|legib|readab|placeholder.as.label|aria|accessible|accessibility|keyboard|focus|screen.reader|touch.target|safe.area',s):return 'SC-ACCESS'
 if re.search(r'eyebrow|kicker|meta.label|section number|question 0|section 0',s):return 'SC-LABEL'
 if re.search(r'palette|color|colour|purple|lila|beige|cream|saturat|grayscale|neon|accent',s):return 'SC-COLOR'
 if re.search(r'motion|animation|animate|gsap|scrolltrigger|marquee|spring|ease|linear transition|framer|opacity|transform|reduced.motion|pinning|scrub',s):return 'SC-MOTION'
 if re.search(r'image|asset|raster|plate|picture|photo|crop|cut.out|transparent|texture|svg|illustrat|grain|noise|dither',s):return 'SC-MEDIA'
 if re.search(r'grid|bento|column|card|bezel|radius|rounded|nest|border|shadow|elevation',s):return 'SC-STRUCTURE'
 if re.search(r'hero|navigation|navbar|cta|layout|spacing|padding|whitespace|rhythm|viewport|overlap',s):return 'SC-COMPOSITION'
 if re.search(r'button|control|state|loading|error|empty|form|input|route|toast|modal|interaction|filter',s):return 'SC-BEHAVIOR'
 if re.search(r'copy|punctuation|em.dash|en.dash|words|language|label|tone|microcopy|content',s):return 'SC-COPY'
 if re.search(r'performance|cleanup|fps|frame|gpu|will.change|memory|dependency|package|react|tailwind|next.js|rsc|server.component|client.component',s):return 'SC-ENGINEERING'
 if re.search(r'mobile|android|ios|native|device|breakpoint|responsive|adapt',s):return 'SC-RESPONSIVE'
 if re.search(r'brand|identity|world|mode|direction|concept|archetype|aesthetic|design system|design.md|product.md',s):return 'SC-DIRECTION'
 if path.startswith('research/laziness/'):return 'SC-UNSUPPORTED'
 return 'SC-WORKFLOW'

def population_reason(repo,f):
 p=f['path']
 if repo=='taste-skill':
  if f['kind']=='text':return 'include','text','All 40 tracked text files included, including styles, image-only skills, research claims, configuration and empty marker; not all are design instructions.'
  return 'exclude','asset','Binary/vector artwork is not a prose rule; no assets copied. Existing inventory/vector review records rights and visual scope limits.'
 if p.startswith('skill/') and p.endswith('.md'):return 'include','text','Canonical router, all references (including native and operational), and role instructions: retain complete line accountability.'
 if p in ['LICENSE','NOTICE.md','README.md','docs/ENGINE.md']:return 'include','text','Attribution, public capability/verification boundaries and engine scope.'
 if p.startswith('crates/core/src/') or p.startswith('crates/foundation/src/'):
  return 'include','native_metadata','Native core/foundation definitions and implementations: diagnostic metadata, not automatic aesthetic convictions.'
 if p.startswith('crates/context/src/') and any(k in p for k in ['palette','quality','concept','context_cli','seed','world','surface','comp_spec','build_phase','generate_image','font']):
  return 'include','native_metadata','Context defaults, quality/comp gates, palettes and direction/material semantics supplement skill prose.'
 if f.get('source_map') and f['source_map'].get('equivalence') in ['verified_provider_transform','exact_blob_equivalent','exact_blob']:
  return 'mapped','provider_derivative','Verified prior source mapping; derivative does not introduce an independent style rule. Source-map target retained; no coverage inherited unless included target exists.'
 if f['category']=='generated_provider_distribution':return 'exclude','provider_distribution','Generated distribution is not canonical rule authoring; prior inventory states exact assessed mapping or explicit provenance exception. Not claimed independently semantically closed here.'
 if f['category'] in ['binary_asset','generated_browser_asset']:return 'exclude','binary_or_bundle','Binary/generated engine browser artifact: no new prose rules asserted; prior review/provenance limits remain. Registry and maintained native source included.'
 if f['category']=='dataset_or_lock':return 'exclude','data','Lock/dataset/reference records supply reproducibility or catalog candidates, not maintained normative rule definitions; no aesthetic instruction inferred from each data value.'
 if f['category']=='test_source_or_fixture':return 'exclude','test','Test and fixture are validation intent/sample, not additional shipping design law; native registry and implementations included. No upstream tests run.'
 return 'exclude','supporting_source','Build/provider/install/integration/documentation support outside canonical rule prose or core/context diagnostic definitions; prior full audit remains applicable. No instruction adopted from excluded support paths.'

population=[];sources=[];statements=[];line_maps=[];tagids=[]
for repo in ROOTS:
 for f in inv[repo]['files']:
  p=f['path'];path=ROOTS[repo]/p;b=path.read_bytes();action,kind,why=population_reason(repo,f)
  entry={'repository':repo,'path':p,'sha256':sha(b),'bytes':len(b),'expected_git_blob':f.get('blob',f.get('git_blob')),'inclusion':action,'kind':kind,'reason':why,'prior_review_status':f.get('review_status',f.get('status'))}
  if f.get('source_map'):entry['prior_source_map']=f['source_map']
  population.append(entry)
  if action!='include':continue
  text=b.decode();lines=text.splitlines();sid=f'{"I" if repo=="impeccable" else "T"}{len(sources)+1:03d}'
  src={**entry,'source_id':sid,'commit':COMMITS[repo],'line_count':len(lines),'prior_semantic_note':notes.get(p,'') if repo=='impeccable' else f.get('semantic_note',''),'prior_review_evidence':f'research/{repo}/'+('semantic-notes.json' if repo=='impeccable' else 'inventory.json'),'current_review':'targeted rereads plus valid prior source audit; mechanical statement segmentation is not semantic atomization'}
  sources.append(src)
  if kind=='native_metadata':
   line_maps.append({'source_id':sid,'segments':[[1,len(lines),'native_metadata']] if lines else [],'note':'Full file identity preserved; diagnostic registry entries are atomized separately. Implementation lines are metadata, not style prescriptions.'});continue
  seg=[];fence=False;front=False
  for n,line in enumerate(lines,1):
   cat='prose'
   if n==1 and line=='---':front=True;cat='frontmatter'
   elif front:
    cat='frontmatter'
    if line=='---':front=False
   elif line.strip().startswith('```'):fence=not fence;cat='code_fence'
   elif fence:cat='code_example'
   elif not line.strip():cat='blank'
   elif line.lstrip().startswith('#'):cat='heading'
   elif re.fullmatch(r'[\s|:\-]+',line) or line.strip() in ['<codex>','</codex>','<gemini>','</gemini>']:cat='structure'
   elif re.fullmatch(r'<!--.*-->',line.strip()):cat='annotation'
   if seg and seg[-1][2]==cat:seg[-1][1]=n
   else:seg.append([n,n,cat])
   for tag in re.findall(r'<!--\s*rule:([^\s>]+)\s*-->',line):tagids.append({'upstream_id':tag,'source_id':sid,'lines':[n,n]})
   if cat!='prose':continue
   # Every prose line is retained. Split explicit sentence/semicolon boundaries;
   # columns identify the exact source clause without copying its prose.
   # Multi-clause bullets/commas and markup require semantic review, declared below.
   boundaries=[0]+[m.end() for m in re.finditer(r'(?<=[.!?;])\s+(?=[A-Z*`<])',line)]+[len(line)]
   for a,z in zip(boundaries,boundaries[1:]):
    clause=line[a:z]
    if not clause.strip():continue
    policy=policy_for(clause,p)
    existing=[r['id'] for r in old for t in r['sources'] if t['repo']==repo and t['path']==p and t['lines'][0]<=n<=t['lines'][1]]
    statement_id=f'S{len(statements)+1:05d}'
    normative=bool(re.search(r'\b(must|never|ban(?:ned)?|avoid|always|forbid|require|do not|don.t|discourag|only|ensure|should|mandatory|reject|refuse)\b',clause,re.I)) or bool(re.match(r'\s*(?:[-*]|\d+[.)])\s',line))
    decision='reject' if policy in ['SC-INTEGRITY','SC-UNSUPPORTED'] else 'adapt'
    statements.append({'id':statement_id,'source_id':sid,'lines':[n,n],'columns':[a,z],'source_clause_sha256':sha(clause.encode()),'kind':'normative_candidate' if normative else 'context_statement','decision':decision,'policy_id':policy,'reason':polmap[policy]['reason'],'existing_53_ids':sorted(set(existing)),'mapped_rule':policy,'semantic_status':'source-accounted; candidate segmentation, not individually human-validated atomic rule','normative_detection':'lexical aid plus bullet recognition; not relevance or completeness proof'})
  line_maps.append({'source_id':sid,'segments':seg,'note':'Every physical line classified. All prose clauses map to original policy; headings/code/frontmatter are non-rule context, preserved by hash/range, not executed.'})
# Exhaustively enumerate only actual built-in registry block, excluding test rows.
p=ROOTS['impeccable']/'crates/foundation/src/registry.rs';rt=p.read_text();start=rt.index('pub static ANTIPATTERNS');end=rt.index('\n];',start)+3;body=rt[start:end];detectors=[]
registry_source=next(s for s in sources if s['repository']=='impeccable' and s['path']=='crates/foundation/src/registry.rs')
for m in re.finditer(r'Antipattern\s*\{(.*?)\n    \}',body,re.S):
 block=m.group(0);idmatch=re.search(r'\bid:\s*"([^"\n]+)"',block)
 if not idmatch:continue
 did=idmatch.group(1);a=start+m.start();z=start+m.end();lo=rt[:a].count('\n')+1;hi=rt[:z].count('\n')+1
 policy,original_rule=native_overrides[did];category=re.search(r'category:\s*"([^"]+)"',block).group(1)
 # No literal upstream description copied; name/id are identification metadata.
 name=re.search(r'name:\s*"((?:\\.|[^"\\])*)"',block).group(1)
 implementation=[]
 for s in sources:
  if s['repository']!='impeccable' or s['kind']!='native_metadata' or s['path'].endswith('registry.rs'):continue
  for n,l in enumerate((ROOTS['impeccable']/s['path']).read_text().splitlines(),1):
   if f'"{did}"' in l:implementation.append({'source_id':s['source_id'],'lines':[n,n]})
 detectors.append({'id':did,'mapping_origin':'manual per-ID original interpretation following independent review','rule':original_rule,'name_metadata':name,'upstream_category':category,'source_id':registry_source['source_id'],'lines':[lo,hi],'definition_sha256':sha(block.encode()),'decision':'adapt','policy_id':policy,'mapped_rule':policy,'reason':'Retain diagnostic identity and implementation references; upstream severity/matcher is not proof of product harm. Independently test applicable technical requirements; contextual detections require observed evidence and product judgment.','implementation_occurrences':implementation,'implementation_coverage':'quoted-ID occurrences in included native implementation; not a callgraph or runtime behavior proof','semantic_status':'diagnostic metadata inventory, not adopted executable detector'})
manual=json.loads((OUT/'manual-rule-decisions.json').read_text())
manual_single_line={(r['source_id'],r['lines'][0]) for r in manual if r['lines'][0]==r['lines'][1]}
manual_small_spans={(r['source_id'],n) for r in manual if r['lines'][1]-r['lines'][0]<=15 for n in range(r['lines'][0],r['lines'][1]+1)}
for stmt in statements:
 stmt['manual_context_refs']=[r['id'] for r in manual if r['source_id']==stmt['source_id'] and r['lines'][0]<=stmt['lines'][0]<=r['lines'][1]]
# Annotation IDs are domain-addressed, with explicit web/native scope and source maps.
for tag in tagids:
 sid=tag['source_id'];n=tag['lines'][0];uid=tag['upstream_id'];src=next(q for q in sources if q['source_id']==sid)
 native=uid.startswith(('ios-','android-'))
 if any(t in uid for t in ['hardware-honesty','material-honesty','truth-binds','capture-validity']):pid='SC-TRUTH'
 elif any(t in uid for t in ['contrast','touch-target','safe-area','window-insets','system-back','edge-swipe']):pid='SC-ACCESS'
 elif any(t in uid for t in ['eyebrow','kicker','numbered-section']):pid='SC-LABEL'
 elif any(t in uid for t in ['typo','font','tracking','line-length','display-face']):pid='SC-TYPE'
 elif any(t in uid for t in ['motion','image-hover','page-load']):pid='SC-MOTION'
 elif any(t in uid for t in ['color','glow','gradient','theme','palette']):pid='SC-COLOR'
 elif any(t in uid for t in ['raster','plate','asset','comp-spec','sketch','glyph','geometric','stripes','grid-background']):pid='SC-MEDIA'
 elif any(t in uid for t in ['card','elevation','radius','over-round','border']):pid='SC-STRUCTURE'
 elif any(t in uid for t in ['states','loading','empty','affordance','dropdown','modality','fab','snackbar','modal','components']):pid='SC-BEHAVIOR'
 elif any(t in uid for t in ['spacing','layout','viewport']):pid='SC-COMPOSITION'
 elif any(t in uid for t in ['copy']):pid='SC-COPY'
 elif any(t in uid for t in ['world','register','visitor-mode','concept','direction','brief-wins','floor-not-ceiling']):pid='SC-DIRECTION'
 else:pid='SC-WORKFLOW'
 tag.update({'decision':'adapt','policy_id':pid,'mapped_rule':pid,'reason':('Native-platform prescription retained as a conditional platform rule; Prismora web does not inherit native controls, dp/pt sizes, materials or hardware proof. Transfer the task/accessibility purpose, applying actual web requirements.' if native else polmap[pid]['reason']),'scope':'native-only technical values; web transfer only when role applies' if native else 'requested surface/mode and authorized scope','manual_interpretation_ids':[r['id'] for r in manual if r['source_id']==sid and r['lines'][0]<=n<=r['lines'][1]],'existing_53_ids':sorted({r['id'] for r in old for t in r['sources'] if t['repo']==src['repository'] and t['path']==src['path'] and t['lines'][0]<=n<=t['lines'][1]}),'mapping_origin':'identifier-domain interpretation plus explicit source-range manual links; not independent full semantic atomization'})
# Every legacy rule is represented unchanged, with exact provenance freshness.
legacy=[]
for r in old:
 refs=[]
 for t in r['sources']:
  refs.append({**t,'current_sha256':sha((ROOTS[t['repo']]/t['path']).read_bytes()),'hash_matches':sha((ROOTS[t['repo']]/t['path']).read_bytes())==t['file_sha256']})
 legacy.append({'id':r['id'],'level':r['level'],'decision':'adopt','reason':'Original product-sensitive F/D/C catalog retained unchanged. This supplementary source ledger is not a replacement or claim that the 53 are the literal upstream union.','sources':refs})
counts={'tracked_population':len(population),'included_sources':len(sources),'included_text_sources':sum(s['kind']=='text' for s in sources),'included_taste_texts':sum(s['repository']=='taste-skill' for s in sources),'native_sources':sum(s['kind']=='native_metadata' for s in sources),'source_statements':len(statements),'normative_candidates':sum(s['kind']=='normative_candidate' for s in statements),'context_statements':sum(s['kind']=='context_statement' for s in statements),'canonical_rule_annotations':len(tagids),'unique_canonical_rule_annotation_ids':len({s['upstream_id'] for s in tagids}),'native_detector_ids':len(detectors),'maintained_policies':len(policies),'legacy_rules':len(legacy),'manual_scoped_interpretations':len(manual),'normative_candidates_in_manually_interpreted_single_lines':sum(t['kind']=='normative_candidate' and (t['source_id'],t['lines'][0]) in manual_single_line for t in statements),'normative_candidates_in_manually_interpreted_small_spans':sum(t['kind']=='normative_candidate' and (t['source_id'],t['lines'][0]) in manual_small_spans for t in statements),'normative_candidates_outside_manually_interpreted_small_spans':sum(t['kind']=='normative_candidate' and (t['source_id'],t['lines'][0]) not in manual_small_spans for t in statements),'statement_decisions':dict(collections.Counter(s['decision'] for s in statements)),'population_decisions':dict(collections.Counter(s['inclusion'] for s in population))}
dump('source-population.json',{'schema_version':2,'commits':COMMITS,'sources':population})
dump('line-accountability.json',{'schema_version':2,'maps':line_maps})
dump('source-statements.json',{'schema_version':2,'limitation':'Exhaustive prose line accountability and boundary candidates, not certified semantic atomization. Source wording remains in pinned checkout; policy summaries are original. Multi-rule sentences, code-example injunctions and false lexical topic assignment remain possible.','statements':statements})
dump('native-detectors.json',{'schema_version':2,'definition_source':'crates/foundation/src/registry.rs:ANTIPATTERNS only; exclude registry test fake rule pack IDs','detectors':detectors})
dump('canonical-rule-annotations.json',{'schema_version':2,'annotations':tagids})
coverage={'schema_version':2,'status':'source-accountability-complete_for_declared_population; semantic-atomic-completeness-pending','commits':COMMITS,'counts':counts,'scope':'All tracked paths classified. Canonical Impeccable router/references/agents, all 40 Taste texts, relevant native core/foundation/context sources included. Generated/test/data/support exclusions explicit per path.','precedence':['host/system authorization and execution integrity','verified product truth, task completion, accessibility, safety and agreed budgets','user surface brief and explicit redesign/refinement scope','visitor mode: Operate/Read/Persuade/Experience','incumbent identity and chosen direction where not explicitly replaced','conditional style recipe/default','upstream generic aesthetic prohibition or quota'], 'not_a_union_blacklist':True,'semantic_sources':[{k:s[k] for k in ['source_id','repository','path','commit','sha256','line_count','kind']} for s in sources],'legacy_53':legacy,'policies':policies,'manual_interpretations':manual,'native_detector_dispositions':detectors,'canonical_annotation_dispositions':tagids,'research_ledgers':{'population':'research/anti-slop-v02/source-population.json','all_lines':'research/anti-slop-v02/line-accountability.json','prose_candidates':'research/anti-slop-v02/source-statements.json','annotation_ids':'research/anti-slop-v02/canonical-rule-annotations.json','detector_ids':'research/anti-slop-v02/native-detectors.json'},'material_gaps':['All prose clauses have a disposition/policy link, but each machine segmentation and topic assignment is NOT individually semantically validated; cannot honestly claim every atomic ban is correctly decomposed.','Code examples/frontmatter/headings are hash-accounted context, not extracted atomic normative rules; a prose/code mismatch needs targeted review.','Diagnostic IDs are complete for the pinned built-in registry, but quoted-ID implementation references are not exhaustive control/data-flow verification.','Mapped/excluded provider/build/data/test/support paths are not independent source-semantic closure in this supplementary audit; prior review statuses and exclusions are explicit.','No upstream engine executed; no detector accuracy, visual quality, design superiority, rights clearance or production/browser behavior proved.'],'licenses':{'impeccable':'Apache-2.0; LICENSE and NOTICE.md source-accounted; derived ios/android attribution in NOTICE must be retained for substantial reuse. No trademark grant.','taste-skill':'MIT Copyright 2026 Leonxlnx; LICENSE source-accounted. No clearance inferred for brand marks, photos, premium fonts or sponsored assets.','prismora':'Original paraphrased policies and range/hash metadata. No upstream executable/assets copied or executed. IDs/names are diagnostic identification metadata, not substituted authoring.'}}
(BASE/'skills/prismora-direction/references/source-rule-coverage.json').write_text(json.dumps(coverage,ensure_ascii=False,indent=2)+'\n')
dump('source-metadata.json',{'sources':sources})
remaining=collections.Counter(t['source_id'] for t in statements if t['kind']=='normative_candidate' and (t['source_id'],t['lines'][0]) not in manual_small_spans)
dump('remaining-semantic-population.json',{'warning':'Counts are unresolved machine candidates, not confirmed relevant atomic rules. Manual small spans <=16 lines interpret context but do not certify every sentence atom.','counts':counts,'by_source':[{'source_id':sid,'path':next(q['path'] for q in sources if q['source_id']==sid),'unresolved_normative_candidates':n} for sid,n in remaining.most_common()]})
dump('counts.json',counts)
print(json.dumps(counts,indent=2))
