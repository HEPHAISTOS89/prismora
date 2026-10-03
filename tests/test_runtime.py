import contextlib, hashlib, io, json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'src'))
from prismora.cli import validate,safe,main,digest
class RuntimeTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.root=Path(self.tmp.name).resolve()
        (self.root/'page.html').write_text('source'); (self.root/'probe.json').write_text(json.dumps({'schema_version':1,'kind':'dom-probe','viewport':{'width':390,'height':844},'document':{'horizontalOverflow':False},'controls':[],'regions':[]})); (self.root/'shot.png').write_bytes(b'png')
    def tearDown(self): self.tmp.cleanup()
    def evidence(self):
        return {'schema_version':1,'kind':'journey','environment':{'boundary':'local-fixture','base_url':'http://localhost:8000'},'model_identity':{'status':'unknown'},'coverage':{'declared':['submit'],'excluded':['live auth']},'artifacts':[{'path':'probe.json','sha256':digest(self.root/'probe.json')}],'source_files':[{'path':'page.html','sha256':digest(self.root/'page.html')}],'steps':[{'id':'submit','executed':True,'status':'pass','claim':'interaction','method':'browser-interaction','action':'click','expected':'success','observation':'success appeared','artifact_paths':['probe.json']}]}
    def runcli(self,*args):
        with contextlib.redirect_stdout(io.StringIO()): return main(list(args))
    def test_valid_evidence(self): self.assertEqual(validate(self.evidence(),self.root),[])
    def test_screenshot_is_not_interaction_proof(self):
        d=self.evidence();d['artifacts']=[{'path':'shot.png','sha256':digest(self.root/'shot.png')}];d['steps'][0]['artifact_paths']=['shot.png']
        self.assertTrue(any('screenshot-only' in e for e in validate(d,self.root)))
    def test_stale_evidence(self):
        d=self.evidence();(self.root/'page.html').write_text('changed');self.assertTrue(any('stale' in e for e in validate(d,self.root)))
    def test_hash_mismatch(self):
        d=self.evidence();d['artifacts'][0]['sha256']='bad';self.assertTrue(any('hash' in e for e in validate(d,self.root)))
    def test_missing_coverage_environment_identity(self):
        d=self.evidence();d.pop('coverage');d.pop('model_identity');d.pop('environment');self.assertGreaterEqual(len(validate(d,self.root)),3)
    def test_unknown_model_allowed_not_false_known(self):
        d=self.evidence();d['model_identity']={'status':'known','model':'image 2.5'};self.assertTrue(any('authoritative' in e for e in validate(d,self.root)))
    def test_path_escape_symlink(self):
        with self.assertRaises(ValueError):safe(self.root,'../secret')
        (self.root/'link').symlink_to(self.root/'probe.json')
        with self.assertRaises(ValueError):safe(self.root,'link')
    def test_missing_target(self): self.assertEqual(self.runcli('init','--project',str(self.root/'missing')),1)
    def test_init_preserves_context_and_refuses_duplicate(self):
        for n in ['PRODUCT.md','DESIGN.md']:(self.root/n).write_text('preserve')
        self.assertEqual(self.runcli('init','--project',str(self.root)),0)
        self.assertEqual(self.runcli('init','--project',str(self.root)),1)
        self.assertEqual((self.root/'PRODUCT.md').read_text(),'preserve')
    def test_installer_conflict_is_non_destructive(self):
        repo=self.root/'repo';target=self.root/'target';repo.mkdir();target.mkdir();(repo/'skills').mkdir();(repo/'skills'/'one').mkdir();(repo/'skills'/'one'/'SKILL.md').write_text('skill');(target/'one').mkdir();(target/'one'/'keep').write_text('keep')
        self.assertEqual(self.runcli('--repo',str(repo),'install','--target',str(target)),1)
        self.assertFalse((target/'modes.json').exists());self.assertEqual((target/'one'/'keep').read_text(),'keep')
    def test_package_deterministic(self):
        repo=self.root/'repo';repo.mkdir();(repo/'modes.json').write_text('{}')
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'a.zip')),0)
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'b.zip')),0)
        self.assertEqual(digest(self.root/'a.zip'),digest(self.root/'b.zip'))
    def test_invalid_top_level(self):
        for data in ([],None,1,'x'): self.assertTrue(validate(data,self.root))
    def test_pass_requires_execution(self):
        d=self.evidence(); d['steps'][0].pop('executed'); self.assertTrue(any('executed:true' in e for e in validate(d,self.root)))
    def test_arbitrary_json_not_execution_proof(self):
        (self.root/'probe.json').write_text('{}'); d=self.evidence();self.assertTrue(any('structured' in e for e in validate(d,self.root)))
    def test_malformed_claim_is_invalid_not_crash(self):
        d=self.evidence();d['environment']=[];d['coverage']=[];d['steps'][0]['artifact_paths']=[{}];self.assertTrue(validate(d,self.root))
    def test_package_includes_plugin_examples_assets_and_refuses_secrets(self):
        import zipfile
        repo=self.root/'repo';repo.mkdir()
        for name in ('.codex-plugin/plugin.json','.agents/plugins/marketplace.json','examples/demo.html','assets/plate.png'):
            f=repo/name;f.parent.mkdir(parents=True,exist_ok=True);f.write_text('example')
        archive=self.root/'bundle.zip';self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(archive)),0)
        with zipfile.ZipFile(archive) as z:self.assertEqual(len(z.namelist()),4)
        (repo/'assets/private.key').write_text('do not ship');self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'unsafe.zip')),1);self.assertFalse((self.root/'unsafe.zip').exists())
    def test_package_rejects_symlink_directory_manifest_output(self):
        repo=self.root/'repo';repo.mkdir();(repo/'modes.json').write_text('{}')
        (repo/'assets').symlink_to(self.root,target_is_directory=True)
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'safe.zip')),1)
        (repo/'assets').unlink();(repo/'README.md').symlink_to(self.root/'probe.json')
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'safe.zip')),1)
        (repo/'README.md').unlink();(self.root/'out-link.zip').symlink_to(self.root/'missing.zip')
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'out-link.zip')),1)
        self.assertFalse((self.root/'missing.zip').exists())
    def test_package_rejects_embedded_key(self):
        repo=self.root/'repo';(repo/'examples').mkdir(parents=True);(repo/'examples'/'demo.html').write_text('key='+'sk-'+'x'*30)
        self.assertEqual(self.runcli('--repo',str(repo),'package','--out',str(self.root/'key.zip')),1)
    def test_duplicate_json_rejected(self):
        f=self.root/'bad.json';f.write_text('{"kind":"asset","kind":"journey"}')
        self.assertEqual(self.runcli('validate',str(f)),1)
if __name__=='__main__':unittest.main()
