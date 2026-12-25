const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d03-m03-adaptive-query-router';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 93, code: 58, commands: 33, files: 9, tests: 32 };
assert.equal(p.projectId, name);
assert.equal(d.replayVersion, 2);
assert.equal(p.intro.id, 0);
assert.ok(p.intro.overview.metadata.some(x => x[0] === 'Programming language' && x[1] === 'Python 3.12'));
assert.equal(p.intro.overview.flow.length, 4);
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'adaptive-router-replay-'));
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
assert.equal(p.result.examples.length,7);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('32 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};
for(const k of ['PYTHONPATH','MODEL_BACKEND','OPENAI_API_KEY','API_MODEL']) delete cleanEnv[k];
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'adaptive-router-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','adaptive-route');
  const imported=run(exe,['-c','import adaptive_router, switchable_llm, local_retrieval, structured_output; print(adaptive_router.__version__, switchable_llm.__version__, local_retrieval.__version__, structured_output.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0 0.1.0');
  const apiFixture={...cleanEnv,MODEL_BACKEND:'api',API_MODEL:'fixture-model',OPENAI_API_KEY:'fixture-only'};
  const corpus=path.join(root,'../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json');
  const labels=path.join(runtimeDir,'fixtures/routes.jsonl');
  const casesData=fs.readFileSync(labels,'utf8').trim().split('\n').map(JSON.parse);
  assert.equal(casesData.length,10);assert.equal(new Set(casesData.map(x=>x.id)).size,10);
  assert.deepEqual(casesData.reduce((a,x)=>(a[x.datasource]=(a[x.datasource]||0)+1,a),{}),{vectorstore:4,web:3,direct:3});
  const args=(q,...flags)=>['--corpus',corpus,'--fixture-labels',labels,...flags,q];
  const cases=[
    {args:args(casesData[0].question),env:cleanEnv,status:0,route:'vectorstore',action:'vectorstore',attempts:1,reason:'model'},
    {args:args(casesData[4].question),env:cleanEnv,status:0,route:'web',action:'await_web_permission',attempts:1,reason:'model'},
    {args:args(casesData[4].question,'--allow-web'),env:cleanEnv,status:0,route:'web',action:'web',attempts:1,reason:'model'},
    {args:args(casesData[7].question),env:cleanEnv,status:0,route:'direct',action:'direct',attempts:1,reason:'model'},
    {args:args('Unlabeled question?'),env:cleanEnv,status:0,route:'vectorstore',action:'vectorstore',attempts:2,reason:'invalid_output'},
    {args:args(casesData[0].question),env:apiFixture,status:0,route:'vectorstore',action:'vectorstore',attempts:1,reason:'model'},
    {args:['--corpus',corpus,'--live',casesData[0].question],env:apiFixture,status:1,output:'Error: invalid input, configuration or unauthorized live API.'},
  ];
  const replies=[];
  for(const [i,example] of p.result.examples.entries()){
    const c=cases[i], r=run(cli,c.args,{cwd:outside,env:c.env});
    assert.equal(p.steps[example.step-1].command,example.url);
    assert.equal(r.status,c.status,r.stderr);assert.equal(example.status,'Exit '+c.status);
    const actual=c.status===0?r.stdout.trim():r.stderr.trim();
    assert.equal(example.body,actual);
    if(c.status===0){
      const reply=JSON.parse(actual);assert.equal(reply.route.datasource,c.route);assert.equal(reply.next_action,c.action);
      assert.equal(reply.attempts,c.attempts);assert.equal(reply.reason,c.reason);assert.equal(reply.mode,'fixture');
      assert.match(reply.corpus_sha256,/^[a-f0-9]{64}$/);replies.push(reply);
    } else assert.equal(actual,c.output);
    assert.equal(c.status===0?r.stderr:r.stdout,'');assert.ok(!r.stderr.includes('Traceback'));
  }
  assert.equal(replies[0].backend,'local');assert.equal(replies[5].backend,'api');
  assert.equal(replies[1].web_allowed,false);assert.equal(replies[2].web_allowed,true);
  assert.deepEqual(replies[3].direct_task,{operation:'summarize',text:'The cache stores repeated query results in memory.'});
  assert.equal(new Set(replies.map(r=>r.corpus_sha256)).size,1);
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('32 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,14);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,14);
assert.deepEqual(new Set(d.sections.flatMap(x=>x[1])),new Set(Object.keys(d.palette)));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Adaptive Query Router'));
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
console.log('Verified 93 steps, 58 code changes, 33 terminal steps, 9 authored files, 32 pytest checks, seven real fixture/authorization CLI outcomes, actual SDK mock transport, mentor, replay and play controls.');
