import importlib.util,json,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('check',ROOT/'scripts/check.py');check=importlib.util.module_from_spec(spec);spec.loader.exec_module(check)
class WiringTests(unittest.TestCase):
 def test_actual_system_has_no_broken_links_or_routes(self):self.assertEqual(check.structure(ROOT),[])
 def test_empty_payload_cannot_pass(self):
  with tempfile.TemporaryDirectory() as d:self.assertTrue(check.structure(Path(d)))
