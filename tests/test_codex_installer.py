import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('installer', Path(__file__).resolve().parents[1] / 'scripts/install_codex.py')
installer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(installer)


class InstallerTests(unittest.TestCase):
    def test_payload_mismatch_and_symlink_refused(self):
        with tempfile.TemporaryDirectory() as d:
            a, b = Path(d)/'a', Path(d)/'b'
            a.mkdir(); b.mkdir()
            (a/'file').write_text('original'); (b/'file').write_text('original')
            self.assertEqual(installer.verify_payload(a,b),1)
            (b/'file').write_text('edited')
            with self.assertRaises(RuntimeError): installer.verify_payload(a,b)
            (b/'file').unlink(); (b/'file').symlink_to(a/'file')
            with self.assertRaises(RuntimeError): installer.verify_payload(a,b)

    def test_dependency_origin_and_integrity(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'package-lock.json'
            for entry in ({'resolved':'https://evil.example/x','integrity':'sha512-x'}, {'resolved':'https://registry.npmjs.org/x'}):
                p.write_text(json.dumps({'packages':{'node_modules/x':entry}}))
                with self.assertRaises(RuntimeError): installer.check_lock(Path(d))
            p.write_text(json.dumps({'packages':{'node_modules/x':{'resolved':'https://registry.npmjs.org/x','integrity':'sha512-x'}}}))
            installer.check_lock(Path(d))
