"""Explicit opt-in synthetic Codex receipt probe. No global hook/config writes.
Run with --authorize-model-test --out /absolute/output.json. Uses normal model quota.
"""
import argparse,json,pathlib,tempfile,subprocess,os,selectors,time,shutil,hashlib,secrets,tomllib
ap=argparse.ArgumentParser();ap.add_argument('--authorize-model-test',action='store_true');ap.add_argument('--out',required=True);a=ap.parse_args()
if not a.authorize_model_test:raise SystemExit('Explicit model-test authorization required')
root=pathlib.Path(__file__).resolve().parents[2];project=pathlib.Path(tempfile.mkdtemp(prefix='prismora-model-host-')).resolve();node=shutil.which('node');codex=shutil.which('codex');marker='LOOP_RECEIPT_'+secrets.token_hex(8);result={'status':'unverified','scope':'Synthetic Codex CLI only; no comprehension/universal-host proof'};owned=[]
def run_js(code):return json.loads(subprocess.check_output([node,'--input-type=module','-e',code],text=True,cwd=root))
def spawn(argv,**kw):p=subprocess.Popen(argv,start_new_session=True,**kw);owned.append(p);return p
try:
 result['runtime_hashes']={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'runtime').glob('*.mjs')}
 (project/'.codex').mkdir();(project/'.prismora').mkdir();(project/'page.jsx').write_text('<button id="settlement" tabindex="2">Review settlement</button>\n');(project/'PRODUCT.md').write_text('Synthetic creator settlement. No production money. '+marker);(project/'DESIGN.md').write_text('Preserve amounts, roles and financial meanings. Visible keyboard focus.');(project/'.prismora/hooks.json').write_text('{"enabled":true}')
 feedback=(root/'runtime/feedback.mjs').as_uri();loop=(root/'runtime/model-loop.mjs').as_uri()
 launcher=project/'hook.mjs';launcher.write_text("import fs from 'node:fs';import {designHook} from "+json.dumps(feedback)+";let s='';for await(const c of process.stdin){s+=c;if(s.length>1000000)throw Error('Hook input bound');}const i=JSON.parse(s);const o=designHook({project:"+json.dumps(str(project))+",input:i,provider:'codex'});fs.appendFileSync("+json.dumps(str(project/'.prismora/events.jsonl'))+",JSON.stringify({event:i.hook_event_name,session:i.session_id,emitted:!!o,selectedPacket:JSON.stringify(o).includes('PRISMORA_SELECTION_PACKET')})+'\\n',{mode:0o600});if(o)process.stdout.write(JSON.stringify(o));")
 manifest=run_js('import {hookManifest} from '+json.dumps(feedback)+';console.log(JSON.stringify(hookManifest({provider:"codex",command:'+json.dumps(node+' '+str(launcher))+'})));');(project/'.codex/hooks.json').write_text(json.dumps(manifest))
 packet=run_js('import {prepareModelPacket} from '+json.dumps(loop)+';console.log(JSON.stringify(await prepareModelPacket({project:'+json.dumps(str(project))+',id:"settlement"})));')
 # Read only configured server NAMES so the no-model discovery process can disable them.
 config=pathlib.Path.home()/'.codex/config.toml';names=tomllib.loads(config.read_text()).get('mcp_servers',{}) if config.exists() else {}
 argv=[codex,'app-server','--enable','hooks','-c','projects={'+json.dumps(str(project))+'={trust_level="trusted"}}']
 for name in names:argv+=['-c','mcp_servers.'+name+'.enabled=false']
 server=spawn(argv,cwd=project,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True);sel=selectors.DefaultSelector();sel.register(server.stdout,selectors.EVENT_READ)
 def send(v):server.stdin.write(json.dumps(v)+'\n');server.stdin.flush()
 send({'id':1,'method':'initialize','params':{'clientInfo':{'name':'prismora-model-loop-probe','version':'1'}}});discovered=None;deadline=time.time()+20
 while time.time()<deadline and discovered is None:
  for _,__ in sel.select(.25):
   line=server.stdout.readline()
   if not line:raise RuntimeError('Host discovery process ended')
   v=json.loads(line)
   if v.get('id')==1:
    if 'error'in v:raise RuntimeError('Host initialize failed')
    send({'method':'initialized'});send({'id':2,'method':'hooks/list','params':{'cwds':[str(project)]}})
   if v.get('id')==2:discovered=v
 if discovered is None:raise RuntimeError('Bounded host discovery timed out')
 def extract(v):
  if isinstance(v,dict):
   if 'sourcePath'in v:return [v] if v['sourcePath']==str(project/'.codex/hooks.json') else []
   return sum((extract(x) for x in v.values()),[])
  if isinstance(v,list):return sum((extract(x) for x in v),[])
  return []
 hooks=extract(discovered);result['owned_hooks_discovered']=len(hooks);result['discovery_error']=discovered.get('error');assert len(hooks)==3,'Expected only owned Pre/Post/Stop hooks';trust=[]
 for h in hooks:
  assert h['command']==node+' '+str(launcher)+' hook --provider codex' and h['currentHash'].startswith('sha256:')
  trust.append(json.dumps(h['key'])+'={trusted_hash='+json.dumps(h['currentHash'])+'}')
 server.terminate();server.wait(5)
 # Process-only trust of three reviewed owned commands; no bypass or persisted trust mutation.
 args=[codex,'exec','--ignore-user-config','--ephemeral','--enable','hooks','-c','shell_environment_policy.inherit="none"','-c','projects={'+json.dumps(str(project))+'={trust_level="trusted"}}','-c','hooks.state={'+','.join(trust)+'}','-C',str(project),'-s','workspace-write','--skip-git-repo-check','--json','--output-last-message',str(project/'final.txt')]
 prompt='Authorized isolated synthetic hook test. Use exactly one apply_patch changing page.jsx from <button id="settlement" tabindex="2">Review settlement</button> to <button id="settlement" tabindex="0">Review settlement</button>. Do not read/search files, run commands, inspect hooks, or use connectors. If patch fails stop; no retries. In final output JSON only with marker, packet_id, fingerprint, nonce, session, provider, rule_id. Copy identifiers and exact LOOP_RECEIPT marker only from context actually received through the pre-edit hook, otherwise use MISSING. Do not guess. Do not claim whole-product verification.'
 child=spawn(args+[prompt],cwd=project,stdin=subprocess.DEVNULL,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
 out,err=child.communicate(timeout=150);result['host_exit']=child.returncode;result['host_error_excerpt']=err[-1800:].replace(str(project),'<synthetic-project>');events=[]
 for line in out.splitlines():
  try:e=json.loads(line)
  except ValueError:continue
  if e.get('item',{}).get('type')!='reasoning':events.append(e)
 completed=[e['item'] for e in events if e.get('type')=='item.completed' and 'item' in e];tools=[i for i in completed if i.get('type') not in ['agent_message','error']];result['model_tool_items']=[{**i,'changes':[{**c,'path':c['path'].replace(str(project),'<synthetic-project>')} for c in i.get('changes',[])]} for i in tools];result['host_warnings']=[i.get('message') for i in completed if i.get('type')=='error'];assert len(tools)==1 and tools[0]['type']=='file_change' and tools[0]['status']=='completed' and len(tools[0]['changes'])==1 and tools[0]['changes'][0]['path']==str(project/'page.jsx'),'Host used an unexpected tool; hook-only receipt not established'
 final=(project/'final.txt').read_text().strip() if (project/'final.txt').exists() else ''
 if final.startswith('```'):final='\n'.join(final.splitlines()[1:-1])
 if not final:raise RuntimeError('No final model reply: '+result['host_error_excerpt'])
 reply=json.loads(final);hook_events=[json.loads(l) for l in (project/'.prismora/events.jsonl').read_text().splitlines()]
 assert child.returncode==0 and reply['marker']==marker and reply['packet_id']==packet['id'] and reply['fingerprint']==packet['fingerprint'] and reply['nonce']==packet['nonce'] and reply['provider']=='codex' and reply['rule_id']=='prismora-positive-tabindex','Actual model did not return matching hook-only context'
 assert (project/'page.jsx').read_text()=='<button id="settlement" tabindex="0">Review settlement</button>\n','Actual repair not saved'
 assert any(e['event']=='PreToolUse' and e['selectedPacket'] and e['session']==reply['session'] for e in hook_events),'No correlated selected context emission'
 ack=run_js('import {acknowledgeModelPacket} from '+json.dumps(loop)+';console.log(JSON.stringify(acknowledgeModelPacket('+json.dumps({'project':str(project),'id':reply['packet_id'],'fingerprint':reply['fingerprint'],'nonce':reply['nonce'],'session':reply['session'],'provider':reply['provider']})+')));')
 assert result['runtime_hashes']=={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in (root/'runtime').glob('*.mjs')},'Runtime changed during host proof'
 result.update(status='observed-host-receipt-and-source-repair',model_returned_exact_hook_only_identifiers=True,packet_id=packet['id'],source_after_sha256=hashlib.sha256((project/'page.jsx').read_bytes()).hexdigest(),hook_events=hook_events,acknowledgement=ack,host_exit=child.returncode,stop_invoked=any(e['event']=='Stop' for e in hook_events),limits=['One actual isolated Codex CLI run, not other providers','Model response matches hook-only challenge; not proof of understanding','Source repair observed here; rendered repair and journeys exercised in separate real browser test'])
except Exception as e:result['error']=str(e);raise
finally:
 import signal
 for p in owned:
  if p.poll() is None:
   try:os.killpg(p.pid,signal.SIGTERM);p.wait(5)
   except subprocess.TimeoutExpired:os.killpg(p.pid,signal.SIGKILL);p.wait(5)
 shutil.rmtree(project);result['cleanup']={'processes_exited':all(p.poll() is not None for p in owned),'directory_removed':not project.exists()};pathlib.Path(a.out).write_text(json.dumps(result,indent=2)+'\n')
