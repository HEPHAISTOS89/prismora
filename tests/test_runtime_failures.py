import importlib.util,json,tempfile,unittest
from pathlib import Path
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('runtime',ROOT/'src/prismora/cli.py');runtime=importlib.util.module_from_spec(spec);spec.loader.exec_module(runtime)
class FailClosedTests(unittest.TestCase):
 def test_nonobject_checkpoint_returns_invalid_not_traceback(self):
  with tempfile.TemporaryDirectory() as d:
   root=Path(d);runtime.main(['init','--project',d]);bad=root/'bad.json';bad.write_text('[]')
   self.assertEqual(runtime.main(['checkpoint','--project',d,'--file',str(bad)]),1)
   self.assertEqual(json.loads((root/'.prismora/session.json').read_text())['status'],'active')
 def test_failed_copy_removes_only_created_partial_destination(self):
  with tempfile.TemporaryDirectory() as d:
   root=Path(d);repo=root/'repo';target=root/'target';target.mkdir();skill=repo/'skills/prismora';skill.mkdir(parents=True);(skill/'SKILL.md').write_text('own skill')
   keep=target/'unrelated';keep.mkdir();(keep/'do-not-touch').write_text('user file')
   def fail(source,dest,**kwargs):(Path(dest)/'partial').write_text('partial');raise OSError('injected copy failure')
   with patch.object(runtime.shutil,'copytree',side_effect=fail):self.assertEqual(runtime.main(['--repo',str(repo),'install','--target',str(target)]),1)
   self.assertFalse((target/'prismora').exists());self.assertEqual((keep/'do-not-touch').read_text(),'user file')
 def test_resource_zip_excludes_generated_dependencies_and_includes_licensed_engine(self):
  import zipfile
  with tempfile.TemporaryDirectory() as d:
   root=Path(d).resolve();repo=root/'repo';(repo/'examples/lab/node_modules').mkdir(parents=True);(repo/'examples/lab/.next').mkdir();(repo/'examples/lab/node_modules/secret.js').write_text('generated');(repo/'examples/lab/.next/generated.js').write_text('generated');(repo/'examples/lab/page.jsx').write_text('authored');(repo/'vendor/impeccable').mkdir(parents=True);(repo/'vendor/impeccable/LICENSE').write_text('Apache2 license fixture');(repo/'extension').mkdir();(repo/'extension/manifest.json').write_text('{}');out=root/'resources.zip'
   self.assertEqual(runtime.main(['--repo',str(repo),'package','--out',str(out)]),0)
   with zipfile.ZipFile(out) as z:
    self.assertIn('vendor/impeccable/LICENSE',z.namelist());self.assertIn('extension/manifest.json',z.namelist());self.assertIn('examples/lab/page.jsx',z.namelist());self.assertFalse(any('node_modules' in p or '.next' in p for p in z.namelist()))
