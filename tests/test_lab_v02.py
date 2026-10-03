"""Recorded-source integrity controls; no aesthetic or live browser reexecution claim."""
import importlib.util,json,shutil,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];spec=importlib.util.spec_from_file_location('lab_verify',ROOT/'scripts/verify-lab-v02.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class LabIntegrity(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);shutil.copytree(ROOT/'evidence/v02/comparative',self.root/'evidence/v02/comparative');self.lab=self.root/'evidence/v02/comparative'
 def tearDown(self):self.tmp.cleanup()
 def mutate(self,fn):
  p=self.lab/'summary.json';d=json.loads(p.read_text());fn(d);p.write_text(json.dumps(d))
 def test_actual_recorded_scope(self):self.assertEqual(m.check(self.root)['observed_actions'],264)
 def test_source_change_rejected(self):
  p=self.lab/'L2/prismora/index.html';p.write_text(p.read_text()+' changed')
  with self.assertRaises(AssertionError):m.check(self.root)
 def test_timeout_cannot_be_completed_by_summary(self):
  self.mutate(lambda d:next(a for a in d['arms'] if (a['case'],a['arm'])==('O2R','taste')).update(generation_turn_completed=True))
  with self.assertRaises(AssertionError):m.check(self.root)
 def test_initial_failure_cannot_be_erased(self):
  self.mutate(lambda d:next(a for a in d['arms'] if (a['case'],a['arm'])==('L2','prismora'))['inspector'].update(technical_error_observations={}))
  with self.assertRaises(AssertionError):m.check(self.root)
