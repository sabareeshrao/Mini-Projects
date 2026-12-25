const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d03-m07-grounded-draft-hallucination-grader';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 116, code: 76, commands: 38, files: 11, tests: 32 };
assert.equal(p.projectId, name);
assert.equal(d.replayVersion, 2);
assert.equal(p.intro.id, 0);
assert.ok(p.intro.overview.metadata.some(x => x[0] === 'Programming language' && x[1] === 'Python 3.12'));
assert.equal(p.intro.overview.flow.length, 5);
assert.ok(p.intro.overview.roadmap.length >= 5);
assert.ok(m.intro.intro);
assert.equal(d.events.length, counts.total);
assert.equal(p.steps.length, counts.total - 2);
assert.equal(Object.keys(m).length, counts.total + 1);
assert.equal(new Set(Object.values(m).map(x => x.interview.question)).size, counts.total + 1);
assert.ok(Object.values(m).every(x => x.interview.question.endsWith('?') && x.interview.answer.trim() && x.interview.answer.split(/\s+/).length <= 30));
const blocks = new Map(Object.values(d.manifest).flatMap(f => f.blocks.map(b => [b.id,b])));
assert.equal(blocks.size, counts.code);
assert.equal(d.events.filter(e => e.kind === 'block').length, counts.code);
assert.equal(d.events.filter(e => e.kind === 'file').length, counts.files);
assert.equal(p.steps.filter(s => s.command).length, counts.commands);
assert.deepEqual(new Set(d.phases.flatMap(x => x.ids)), new Set(blocks.keys()));
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'grounded-draft-replay-'));
const created = new Set(), snapshots = {};
let cwd = scratch;
try {
  for (const [i,s] of p.steps.entries()) {
    const e=d.events[i], lesson=m[e.id];
    assert.equal(s.id,i+1);
    assert.equal(s.eventId,e.id);
    assert.equal(lesson.title,s.title);
    for (const k of ['path','snapshot','command','output']) assert.equal(s[k],e[k]);
    assert.ok(s.check.trim());
    assert.ok(s.links.every(x=>x>0&&x<s.id));
    assert.ok(lesson.overview.split(/\s+/).length>=18&&lesson.overview.split(/\s+/).length<=36, s.title);
    if(e.kind==='setup'||e.kind==='file'){
      assert.equal(e.blockId,null);
      assert.ok(s.command && s.output);
      if(s.command.startsWith('mkdir -p ')) fs.mkdirSync(path.join(cwd,s.command.slice(9)),{recursive:true});
      if(s.command.startsWith('cd ')){cwd=path.join(cwd,s.command.slice(3));assert.ok(fs.statSync(cwd).isDirectory());}
      if(e.kind==='file'){
        assert.equal(s.command,'touch '+s.path);
        assert.ok(!created.has(s.path));
        fs.writeFileSync(path.join(cwd,s.path),'',{flag:'wx'});
        created.add(s.path);snapshots[s.path]='';
        assert.equal(s.snapshot,'');
      }
    } else if(e.kind==='block'){
      assert.ok(created.has(s.path));assert.ok(blocks.has(e.blockId));
      const before=snapshots[s.path];
      assert.ok(s.snapshot.startsWith(before),'append build '+s.id);
      const added=s.snapshot.slice(before.length).split('\n').map(x=>x.trim()).filter(Boolean);
      const highlighted=s.highlight.flatMap(([a,b])=>s.snapshot.split('\n').slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
      assert.deepEqual(highlighted,added,'highlighted changes '+s.id);
      snapshots[s.path]=s.snapshot;fs.writeFileSync(path.join(cwd,s.path),s.snapshot);
    } else {
      assert.equal(e.kind,'command');assert.ok(s.command && s.output && created.has(s.path) && blocks.has(e.blockId));
    }
    const lines=s.path&&snapshots[s.path]?snapshots[s.path].replace(/\n$/,'').split('\n'):[];
    for(const [a,b] of s.highlight) assert.ok(a>0&&a<=b&&b<=lines.length);
    const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>lines.slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
    assert.ok(expected.length>=1&&expected.length<=8,s.title);
    assert.deepEqual(lesson.lines.map(x=>x.code),expected,'mentor chips '+s.title);
    assert.ok(lesson.lines.every(x=>x.explanation.trim()&&x.explanation.split(/\s+/).length<=18));
  }
  assert.deepEqual([...created].sort(),p.files.slice().sort());
  for(const file of created){
    assert.equal(snapshots[file],src[file].text,file);
    assert.equal(src[file].text,fs.readFileSync(path.join(root,'project',file),'utf8'));
    assert.equal(src[file].text,fs.readFileSync(path.join(cwd,file),'utf8'));
  }
} finally {fs.rmSync(scratch,{recursive:true,force:true});}
for(const e of d.edges) assert.ok(blocks.has(e.from)&&blocks.has(e.to)&&e.evidence.trim());
assert.equal(d.events.at(-2).kind,'result');
assert.equal(d.events.at(-1).kind,'review');
assert.equal(p.result.id,counts.total-1);
assert.equal(p.review.id,counts.total);
assert.equal(p.result.examples.length,12);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('32 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};
for(const k of ['PYTHONPATH','MODEL_BACKEND','OPENAI_API_KEY','API_MODEL','ALLOW_WEB','TAVILY_API_KEY']) delete cleanEnv[k];
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'grounded-draft-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','grounded-draft');
  const imported=run(exe,['-c','import grounded_draft, web_fallback, adaptive_router, corrective_retrieval, web_search_tool, http_json_client; print(grounded_draft.__version__, web_fallback.__version__, adaptive_router.__version__, corrective_retrieval.__version__, web_search_tool.__version__, http_json_client.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 0.1.0');
  const allowed={...cleanEnv,ALLOW_WEB:'true'}, denied={...cleanEnv,ALLOW_WEB:'false'};
  const corpus=path.join(root,'../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json');
  const corrections=path.join(root,'../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl');
  const labels=path.join(runtimeDir,'fixtures/routes.jsonl');
  const scenarios=path.join(runtimeDir,'fixtures/cases.jsonl');
  const casesData=fs.readFileSync(scenarios,'utf8').trim().split('\n').map(JSON.parse);
  assert.equal(casesData.length,12);
  const expected=[
    ['grounded','grounded_by_judge',2],['invalid','unknown_citation',1],
    ['invalid','unsupported_claims',2],['invalid','invalid_grounding_verdict',2],
    ['insufficient_evidence','no_permitted_evidence',0],['direct_valid','direct_exact',1],
    ['direct_invalid','direct_exact_mismatch',1],['grounded','grounded_by_judge',2],
    ['direct_valid','direct_semantic',2],['direct_invalid','direct_rejected',2],
    ['direct_valid','direct_exact',1],['insufficient_evidence','draft_abstained',1]
  ];
  const args=(c)=>['--corpus',corpus,'--fixtures',scenarios,'--route-labels',labels,'--correction-cases',corrections,'--case',c.id,c.question];
  const replies=[];
  for(const [i,example] of p.result.examples.entries()){
    const c=casesData[i], r=run(cli,args(c),{cwd:outside,env:c.id==='G08'?allowed:cleanEnv});
    assert.equal(p.steps[example.step-1].command,example.url);
    assert.equal(r.status,0,r.stderr);assert.equal(example.status,'Exit 0');
    assert.equal(example.body,r.stdout.trim());
    const reply=JSON.parse(r.stdout);
    assert.deepEqual([reply.status,reply.reason,reply.model_calls],expected[i]);
    assert.equal(reply.question,c.question);
    assert.equal(Boolean(reply.answer),['grounded','direct_valid'].includes(reply.status));
    if(reply.status.startsWith('direct_'))assert.deepEqual(reply.citations,[]);
    assert.equal(r.stderr,'');replies.push(reply);
  }
  assert.deepEqual(replies[0].citations.map(e=>e.id),['E2','E8']);
  assert.equal(replies[0].answer,'Index maps keys to fast lookup. [E2]\nIndex lookup narrows the query to relevant records. [E8]');
  assert.equal(replies[1].verdict,null);
  assert.deepEqual(replies[2].unsupported_texts,['Index lookup encrypts all stored records.']);
  assert.equal(replies[5].answer,'LOCAL RETRIEVAL');
  assert.deepEqual(replies[7].citations.map(e=>[e.id,e.url]),[['W1','https://docs.example/vector-index']]);
  assert.deepEqual(replies[9].unsupported_texts,['for exactly 24 hours']);
  assert.equal(replies[10].answer,'vector index');
  const deniedWeb=run(cli,args(casesData[7]),{cwd:outside,env:denied});
  assert.equal(deniedWeb.status,0,deniedWeb.stderr);
  const deniedReply=JSON.parse(deniedWeb.stdout);
  assert.deepEqual([deniedReply.status,deniedReply.model_calls,deniedReply.answer],['insufficient_evidence',0,null]);
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('32 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.deepEqual(new Set(d.sections.flatMap(x=>x[1])),new Set(Object.keys(d.palette)));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Grounded Draft and Hallucination Grader'));
const engine=fs.readFileSync(path.join(__dirname,'../assets/project-code-ide.js'),'utf8');
const playback=engine.slice(engine.indexOf('const PLAY_INTERVAL_MS='),engine.indexOf('stepSlider.max=replay.length;'));
let pending=null;
const context={step:0,replay:Array(counts.total),playTimer:null,playButton:{setAttribute(){},disabled:true},setInterval(fn,ms){assert.equal(ms,3000);pending=fn;return 1;},clearInterval(){pending=null;},setStep(n,fromPlayback){assert.equal(fromPlayback,true);context.step=n;if(n===context.replay.length)context.stopPlayback();else context.syncPlaybackButton();}};
vm.createContext(context);vm.runInContext(playback,context);
context.startPlayback();assert.equal(context.step,1);pending();assert.equal(context.step,2);context.stopPlayback();assert.equal(pending,null);
context.step=counts.total-1;context.startPlayback();assert.equal(context.step,counts.total);assert.equal(context.playTimer,null);
context.startPlayback();assert.equal(context.step,0);pending();assert.equal(context.step,1);context.stopPlayback();
require('./verify-terminal.cjs')(d.events);
require('./verify-mentor.cjs')();
console.log('Verified 116 guided steps, 76 code changes, 38 terminal steps, 11 authored files, 12 observed CLI cases, 32 pytest checks, grounding/direct validators, SDK wire, mentor and playback.');
