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
