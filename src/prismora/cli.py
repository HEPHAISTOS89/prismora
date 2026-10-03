"""Local-only Prismora CLI (Python 3.11+)."""
from __future__ import annotations
import argparse, datetime as dt, hashlib, json, os, re, shutil, sys, tempfile, zipfile
from pathlib import Path

MODES = 'init explore create redesign audit repair polish assets animate typography layout responsive verify resume'.split()

def stamp(): return dt.datetime.now(dt.timezone.utc).isoformat()
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def emit(x): print(json.dumps(x, indent=2, ensure_ascii=False))
def read(p):
    if p.is_symlink(): raise ValueError('symlink JSON input rejected')
    def unique(pairs):
        d={}
        for k,v in pairs:
            if k in d: raise ValueError(f'duplicate JSON key: {k}')
            d[k]=v
        return d
    return json.loads(p.read_text(), object_pairs_hook=unique)
def safe(root, rel, exists=True):
    root=root.resolve()
    p=Path(rel)
    if p.is_absolute() or '..' in p.parts: raise ValueError(f'unsafe relative path: {rel}')
    cur=root
    for part in p.parts:
        cur=cur/part
        if cur.is_symlink(): raise ValueError(f'symlink rejected: {rel}')
    if not cur.resolve().is_relative_to(root): raise ValueError(f'path escape: {rel}')
    if exists and not cur.is_file(): raise ValueError(f'missing file: {rel}')
    return cur

def project(p):
    raw=Path(p).expanduser()
    if raw.is_symlink() or not raw.is_dir(): raise ValueError('project must be an existing non-symlink directory')
    return raw.resolve()
def sessiondir(p):
    d=p/'.prismora'
    if d.is_symlink(): raise ValueError('symlink session directory rejected')
    return d

def validate(data, root):
    errors=[]
    def req(ok,msg):
        if not ok: errors.append(msg)
    req(isinstance(data,dict),'document must be an object')
    if not isinstance(data,dict): return errors
    req(data.get('schema_version')==1,'schema_version must be 1')
    kind=data.get('kind')
    req(kind in ('evidence','journey','session','asset'),'kind must be evidence, journey, session or asset')
    if kind=='session':
        req(data.get('mode') in MODES,'invalid session mode')
        req(isinstance(data.get('project'),str),'project missing')
        req(isinstance(data.get('decisions'),list),'decisions must be a list')
        req(isinstance(data.get('pending'),list),'pending must be a list')
        req(data.get('status') in ('active','complete','blocked'),'invalid session status')
    else:
        req(isinstance(data.get('environment'),dict),'environment boundary missing')
        env=data.get('environment',{})
        if not isinstance(env,dict): env={}
        req(env.get('boundary') in ('local-fixture','local-mock','local-readonly','staging-readonly'),'explicit supported environment boundary required')
        req(isinstance(env.get('base_url'),str) and bool(env.get('base_url')),'environment base_url missing')
        req(isinstance(data.get('coverage'),dict),'coverage declaration missing')
        cov=data.get('coverage',{})
        if not isinstance(cov,dict): cov={}
        req(isinstance(cov.get('declared'),list) and bool(cov.get('declared')),'coverage.declared must be nonempty')
        req(isinstance(cov.get('excluded'),list),'coverage.excluded must be a list')
        artifact_root=root
        if data.get('artifact_root'):
            try:
                artifact_root=safe(root,data['artifact_root'],exists=False)
                if not artifact_root.is_dir(): raise ValueError('artifact_root missing directory')
            except (ValueError,TypeError) as e: errors.append(str(e))
        artifacts=data.get('artifacts',[])
        req(isinstance(artifacts,list) and bool(artifacts),'artifacts missing')
        if isinstance(artifacts,list):
            for a in artifacts:
                try:
                    if not isinstance(a,dict): raise ValueError('artifact must be an object')
                    p=safe(artifact_root,a.get('path',''))
                    req(a.get('sha256')==digest(p),f'artifact hash mismatch: {a.get("path")}')
                except (ValueError,TypeError) as e: errors.append(str(e))
        identity=data.get('model_identity')
        req(isinstance(identity,dict),'model_identity declaration missing')
        if isinstance(identity,dict):
            req(identity.get('status') in ('known','unknown','not-applicable'),'invalid model identity status')
            req(identity.get('status')!='known' or bool(identity.get('source')),'known model identity needs authoritative source')
        if kind in ('evidence','journey'):
            checks=data.get('checks',data.get('steps'))
            req(isinstance(checks,list) and bool(checks),'checks missing')
            if isinstance(checks,list):
                for c in checks:
                    if not isinstance(c,dict): errors.append('check must be an object'); continue
                    req(c.get('status') in ('pass','fail','unknown','blocked'),'invalid check status')
                    if c.get('executed') is True:
                        req(bool(c.get('action')) and bool(c.get('expected')) and bool(c.get('observation')),'executed step requires action, expected and observed outcome')
                    req(bool(c.get('id')) and bool(c.get('observation')),'check id and observation required')
                    refs=c.get('artifact_paths',[])
                    req(isinstance(refs,list) and bool(refs),'check must cite evidence artifacts')
                    paths={a.get('path') for a in artifacts if isinstance(a,dict)} if isinstance(artifacts,list) else set()
                    req(isinstance(refs,list) and all(isinstance(r,str) and r in paths for r in refs),'check cites undeclared artifact')
                    if c.get('claim')=='interaction' and c.get('status')=='pass':
                        req(c.get('executed') is True,'interaction pass requires executed:true')
                        req(c.get('method')=='browser-interaction','interaction pass requires browser-interaction method')
                        req(bool(c.get('action')) and bool(c.get('expected')),'interaction action and expected outcome required')
                        req(isinstance(refs,list) and any(isinstance(r,str) and r.endswith('.json') for r in refs),'screenshot-only interaction proof rejected')
                        structured=False
                        if isinstance(refs,list):
                            for ref in refs:
                                if not isinstance(ref,str) or not ref.endswith('.json'): continue
                                try:
                                    proof=read(safe(artifact_root,ref))
                                    if isinstance(proof,dict) and proof.get('schema_version')==1:
                                        if proof.get('kind')=='dom-probe' and isinstance(proof.get('viewport'),dict) and isinstance(proof.get('document'),dict) and isinstance(proof.get('controls'),list) and isinstance(proof.get('regions'),list): structured=True
                                        if proof.get('kind')=='browser-interaction-log' and isinstance(proof.get('steps'),list) and any(isinstance(step,dict) and step.get('id')==c.get('id') and step.get('executed') is True and step.get('status')=='pass' and step.get('observation') for step in proof['steps']): structured=True
                                except (ValueError,TypeError,OSError): pass
                        req(structured,'interaction pass needs a structured dom-probe or matching browser-interaction-log, not arbitrary JSON')
            if data.get('status')=='pass':
                req(isinstance(checks,list) and all(isinstance(c,dict) and c.get('status')=='pass' for c in checks),'top-level pass contradicts failed/unknown checks')
                req(not data.get('fatal') and not data.get('network') and not data.get('consoleErrors') and not data.get('httpErrors'),'top-level pass contradicts runtime failures')
            sources=data.get('source_files')
            req(isinstance(sources,list) and bool(sources),'source_files required for stale evidence detection')
            if isinstance(sources,list):
                for s in sources:
                    try:
                        p=safe(root,s.get('path',''))
                        req(s.get('sha256')==digest(p),f'stale source: {s.get("path")}')
                    except (ValueError,TypeError,AttributeError) as e: errors.append(str(e))
        elif kind=='asset':
            req(bool(data.get('role')),'asset role required')
            req(isinstance(data.get('rights'),dict) and bool(data['rights'].get('basis')),'asset rights basis required')
            req(isinstance(data.get('provider'),str) and bool(data['provider']),'asset provider declaration required')
            req('requested_model' in data and 'reported_model' in data,'requested_model and reported_model fields required; null means unknown')
            req(data.get('reported_model') is None or (isinstance(data.get('reported_model'),str) and bool(data['reported_model'])),'reported_model must be nonempty string or null')
            req(isinstance(data.get('crop'),dict),'asset crop plan required')
            req(isinstance(data.get('motion'),dict),'asset motion plan required')
            req(isinstance(data.get('production'),dict) and bool(data['production'].get('method')),'asset production method required')
    return errors

def inventory(root):
    buckets={'routes':[],'components':[],'assets':[],'manifests':[]}
    skip={'.git','node_modules','.next','dist','build','.prismora','coverage'}
    for base,dirs,files in os.walk(root,followlinks=False):
        dirs[:]=sorted(d for d in dirs if d not in skip and not (Path(base)/d).is_symlink())
        for name in sorted(files):
            p=Path(base)/name
            if p.is_symlink(): continue
            rel=p.relative_to(root).as_posix(); suffix=p.suffix.lower()
            if name in ('package.json','vite.config.ts','next.config.ts','index.html'): buckets['manifests'].append(rel)
            if suffix in ('.png','.jpg','.jpeg','.svg','.webp','.gif','.avif','.mp4','.woff','.woff2'): buckets['assets'].append(rel)
            if suffix in ('.tsx','.jsx','.vue','.svelte','.html'):
                if any(x in p.relative_to(root).parts for x in ('pages','app','routes')) or name=='index.html': buckets['routes'].append(rel)
                if 'components' in p.relative_to(root).parts: buckets['components'].append(rel)
    return {'schema_version':1,'project':str(root),'classification':'filename heuristics; not runtime route coverage',**buckets}

def atomic(p,data):
    with tempfile.NamedTemporaryFile(mode='w',dir=p.parent,delete=False) as f:
        json.dump(data,f,indent=2); f.write('\n'); name=f.name
    os.replace(name,p)

def main(argv=None):
    parser=argparse.ArgumentParser(description='Prismora local tooling. Routes instructions; never executes an AI model or pretends browser verification.')
    parser.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
    sub=parser.add_subparsers(dest='command',required=True)
    sub.add_parser('doctor',help='Report local capabilities without network or installation')
    r=sub.add_parser('route',help='Resolve skill and references only'); r.add_argument('mode',choices=MODES)
    for n in ('init','inventory','status'):
        s=sub.add_parser(n); s.add_argument('--project',required=True)
    s=sub.add_parser('checkpoint'); s.add_argument('--project',required=True); s.add_argument('--file',type=Path,required=True)
    s=sub.add_parser('validate'); s.add_argument('file',type=Path); s.add_argument('--project')
    s=sub.add_parser('install',help='Copy resources; refuse all existing destination conflicts'); s.add_argument('--target',type=Path,required=True)
    s=sub.add_parser('package',help='Create deterministic resource ZIP; exclude research, secrets and dependencies'); s.add_argument('--out',type=Path,required=True)
    args=parser.parse_args(argv); repo=args.repo.resolve()
    if sys.version_info<(3,11) and args.command!='doctor':
        emit({'error':'Python 3.11+ required; use python3.11 or newer'}); return 1
    try:
        if args.command=='doctor':
            emit({'python':sys.version.split()[0],'python_supported':sys.version_info>=(3,11),'node':shutil.which('node'),'chrome':Path('/Applications/Google Chrome.app').exists(),'image_generation':'host-tool capability; exact model unknown until authoritative runtime evidence','browser':'Node Playwright runner available only if dependencies installed','network_effects':False})
            return 0 if sys.version_info>=(3,11) else 1
        if args.command=='route':
            config=read(safe(repo,'modes.json')); modes=config.get('modes',{})
            if args.mode not in modes: raise ValueError('mode absent from modes.json')
            value=modes[args.mode]; skill=value['skill']; safe(repo,f'skills/{skill}/SKILL.md')
            for ref in value.get('references',[]): safe(repo,f'skills/{skill}/{ref}')
            emit({'mode':args.mode,**value,'execution':'instructions-only; no model/browser invoked'}); return 0
        if args.command in ('init','inventory','status','checkpoint'):
            root=project(args.project); sd=sessiondir(root)
            if args.command=='inventory': emit(inventory(root)); return 0
            if args.command=='init':
                sd.mkdir(exist_ok=True)
                sp=sd/'session.json'
                if sp.exists(): raise ValueError('session already exists; use resume/status; no files overwritten')
                data={'schema_version':1,'kind':'session','mode':'init','project':str(root),'status':'active','created_at':stamp(),'decisions':[],'pending':['Discover product and design context'],'model_identity':{'status':'unknown'}}
                atomic(sp,data); emit({'created':str(sp),'preserved':['PRODUCT.md','DESIGN.md']}); return 0
            sp=safe(root,'.prismora/session.json')
            if args.command=='status': emit(read(sp)); return 0
            data=read(args.file); errors=validate(data,root)
            if not isinstance(data,dict): emit({'valid':False,'errors':errors}); return 1
            if data.get('kind')!='session': errors.append('checkpoint must be a session')
            if data.get('project')!=str(root): errors.append('checkpoint project mismatch')
            if errors: emit({'valid':False,'errors':errors}); return 1
            data['updated_at']=stamp(); atomic(sp,data); emit({'saved':str(sp)}); return 0
        if args.command=='validate':
            root=project(args.project) if args.project else args.file.resolve().parent
            errors=validate(read(args.file),root); emit({'valid':not errors,'errors':errors}); return bool(errors)
        if args.command=='install':
            target=args.target.expanduser()
            if not target.is_dir() or target.is_symlink(): raise ValueError('target must already exist and not be a symlink')
            source=repo/'skills'
            if not source.is_dir() or source.is_symlink(): raise ValueError('missing non-symlink skills directory')
            entries=sorted(source.iterdir())
            if not entries: raise ValueError('no skills to install')
            for d in entries:
                if not d.is_dir() or d.is_symlink(): raise ValueError(f'invalid skill directory: {d.name}')
                if not (d/'SKILL.md').is_file(): raise ValueError(f'missing SKILL.md: {d.name}')
                for f in d.rglob('*'):
                    if f.is_symlink(): raise ValueError(f'symlink resource rejected: {f}')
            if any((target/e.name).exists() or (target/e.name).is_symlink() for e in entries): raise ValueError('install conflict; target skills already exist, nothing overwritten')
            copied=[]
            try:
                for e in entries:
                    dest=target/e.name
                    # Claim an absent destination atomically before copy; own only this directory.
                    dest.mkdir()
                    copied.append(dest)
                    shutil.copytree(e,dest,dirs_exist_ok=True)
            except Exception:
                for d in copied:
                    shutil.rmtree(d) if d.is_dir() else d.unlink()
                raise
            emit({'installed':[str(p) for p in copied],'activation':'resource copy only; Codex discovery depends on host integration'}); return 0
        if args.command=='package':
            out=args.out.expanduser()
            if out.exists() or out.is_symlink(): raise ValueError('archive already exists or is a symlink; refusing overwrite')
            for ancestor in [out,*out.absolute().parents]:
                if ancestor.is_symlink(): raise ValueError('symlink archive path rejected')
            files=[]
            for name in ('skills','references','src','scripts','docs','.codex-plugin','.agents/plugins','examples','assets','bin','runtime','schemas','templates','vendor','extension'):
                d=repo/name
                if d.is_symlink(): raise ValueError('symlink package directory rejected')
                if not d.is_dir(): continue
                for p in d.rglob('*'):
                    if any(v in {'node_modules','.next','.prismora','.git','dist','build','test-results','playwright-report','__pycache__'} for v in p.relative_to(d).parts): continue
                    if p.is_symlink(): raise ValueError('symlink in package rejected')
                    if p.is_file() and '__pycache__' not in p.parts and p.suffix!='.pyc':
                        files.append(p)
            for name in ('README.md','modes.json','package.json','package-lock.json','pyproject.toml','LICENSE','THIRD_PARTY_NOTICES.md'):
                p=repo/name
                if p.is_symlink(): raise ValueError('symlink package manifest rejected')
                if p.is_file(): files.append(p)
            if not files: raise ValueError('no package resources')
            for p in files:
                if p.name.startswith('.env') or p.suffix.lower() in ('.pem','.key','.p12','.pfx') or any(word in p.name.lower() for word in ('credentials','secret','token')): raise ValueError(f'potential secret; package refused: {p.relative_to(repo)}')
                if p.suffix.lower() in ('.md','.json','.yaml','.yml','.py','.js','.mjs','.ts','.tsx','.html'):
                    if re.search(r'-----BEGIN [A-Z ]*PRIVATE KEY-----|(?<![A-Za-z0-9_-])(?:sk-(?:proj-)?|gh[pousr]_)[A-Za-z0-9_-]{24,}',p.read_text(errors='replace')): raise ValueError(f'potential embedded secret; package refused: {p.relative_to(repo)}')
            out.parent.mkdir(parents=True,exist_ok=True)
            with zipfile.ZipFile(out,'x',compression=zipfile.ZIP_DEFLATED) as z:
                for p in sorted(files):
                    info=zipfile.ZipInfo(p.relative_to(repo).as_posix(),date_time=(1980,1,1,0,0,0)); info.compress_type=zipfile.ZIP_DEFLATED; info.external_attr=0o644<<16; z.writestr(info,p.read_bytes())
            emit({'archive':str(out.resolve()),'sha256':digest(out),'files':len(files)}); return 0
    except (ValueError,KeyError,OSError,TypeError,json.JSONDecodeError) as e:
        emit({'error':str(e)}); return 1
    return 0
if __name__=='__main__': raise SystemExit(main())
