import importlib.util,json,tempfile,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('check',ROOT/'scripts/check.py');check=importlib.util.module_from_spec(spec);spec.loader.exec_module(check)
class WiringTests(unittest.TestCase):
 def test_actual_system_has_no_broken_links_or_routes(self):self.assertEqual(check.structure(ROOT),[])
 def test_empty_payload_cannot_pass(self):
  with tempfile.TemporaryDirectory() as d:self.assertTrue(check.structure(Path(d)))

 def test_missing_combined_catalog_cannot_pass(self):
  import shutil
  with tempfile.TemporaryDirectory() as d:
   root=Path(d)
   for name in ('skills','.codex-plugin','.agents'):
    shutil.copytree(ROOT/name,root/name)
   shutil.copyfile(ROOT/'modes.json',root/'modes.json')
   (root/'skills/prismora-direction/references/anti-slop-rules.json').unlink()
   self.assertTrue(check.structure(root))
