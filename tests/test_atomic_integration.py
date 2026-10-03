"""Fail-closed publication gate tests, not source-semantic certification."""
import importlib.util,json,shutil,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('atomic_build',ROOT/'scripts/build_atomic_rules.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class AtomicIntegration(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.base=Path(self.tmp.name)
  shutil.copytree(ROOT/'research/anti-slop-v02/atomic',self.base/'atomic')
  (self.base/'references/atomic').mkdir(parents=True)
  shutil.copy(ROOT/'skills/prismora-direction/references/source-rule-coverage.json',self.base/'references/source-rule-coverage.json')
  self.old=(m.RESEARCH,m.OUT);m.RESEARCH=self.base/'atomic';m.OUT=self.base/'references/atomic'
 def tearDown(self):m.RESEARCH,m.OUT=self.old;self.tmp.cleanup()
 def edit(self,name,fn):
  p=m.RESEARCH/name;d=json.loads(p.read_text());fn(d);p.write_text(json.dumps(d))
 def test_current_reviewed_only(self):
  d=m.assemble()['index.json'];self.assertEqual(d['count_unique_entries'],sum(x['entries'] for x in d['shards']));self.assertIn('taste-remaining',[x['name'] for x in d['shards']]);self.assertEqual(d['status'],'PARTIAL_WHOLE_CORPUS_REVIEW')
 def test_source_catalog_changed_rejected(self):
  self.edit('taste-core.json',lambda d:d['atoms'][0].update(rule='mutated constraint'))
  with self.assertRaisesRegex(ValueError,'snapshot stale'):m.assemble()
 def test_missing_reviewed_identifier_rejected(self):
  self.edit('reviews/taste-core-review.json',lambda d:d['reviewed_ids'].pop())
  with self.assertRaisesRegex(ValueError,'population mismatch'):m.assemble()
 def test_failed_review_not_shipped(self):
  self.edit('reviews/taste-core-review.json',lambda d:d.update(status='BLOCKED'))
  d=m.assemble()['index.json'];self.assertIn('taste-core',d['pending_core_shards']);self.assertEqual(d['count_unique_entries'],sum(x['entries'] for x in d['shards']));self.assertNotIn('taste-core',[x['name'] for x in d['shards']])
