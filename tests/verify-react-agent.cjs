const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d01-m05-framework-free-react-agent';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 82, code: 52, commands: 28, files: 6, tests: 25 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'react-agent-replay-'));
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
assert.equal(p.result.examples.length,9);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('25 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;delete cleanEnv.TAVILY_API_KEY;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'react-agent-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','react-agent');
  const imported=run(exe,['-c','import react_agent, tool_calling, web_search_tool, prompt_controls, http_json_client, source_catalog; print(react_agent.__version__, tool_calling.__version__, web_search_tool.__version__, prompt_controls.__version__, http_json_client.__version__, source_catalog.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 0.1.0');
  const cases=[['--case','two-searches'],['--case','never'],['--case','never','--max-steps','2'],['--case','plain'],['--case','duplicate-id'],['--case','service-error'],['--case','unknown'],['--case','invalid'],['--case','model-error']];
  const modelSteps=[3,6,2,1,2,2,1,1,2], toolCounts=[2,6,2,0,1,1,0,0,1];
  const statuses=['answered','budget_exhausted','budget_exhausted','answered','rejected','answered','rejected','rejected','rejected'];
  const errors=[null,'step_budget','step_budget',null,'duplicate_call_id',null,'unknown_tool','invalid_arguments','model_error'];
  for(const [i,example] of p.result.examples.entries()){
    const args=cases[i], r=run(cli,args,{cwd:outside,env:cleanEnv});
    assert.equal(p.steps[example.step-1].command,example.url);
    assert.equal(example.url,'uv run --locked react-agent '+args.join(' '));
    const good=statuses[i]==='answered';
    assert.equal(r.status,good?0:1,r.stderr);assert.equal(example.status,'Exit '+r.status);
    assert.equal(r.stderr,'');
    const rows=r.stdout.trim().split('\n').map(JSON.parse), captured=example.body.split('\n').map(JSON.parse);
    assert.deepEqual(rows,captured);
    const report=rows.pop().summary;
    assert.equal(report.mode,'FIXTURE (not an LLM)');
    assert.equal(report.steps,modelSteps[i]);assert.equal(report.tool_calls,toolCounts[i]);
    assert.equal(report.max_steps,i===2?2:6);
    assert.equal(report.status,statuses[i]);
    assert.equal(rows.length,modelSteps[i]);
    assert.deepEqual(rows.map(row=>row.step),Array.from({length:modelSteps[i]},(_,j)=>j+1));
    if(good){assert.ok(report.answer.startsWith('Fixture:'));assert.equal(rows.at(-1).event,'answer');}
    else {assert.equal(report.error,errors[i]);assert.ok(!('answer' in report));}
    const actions=rows.filter(row=>row.event==='tool');
    assert.equal(actions.length,toolCounts[i]);
    assert.equal(new Set(actions.map(row=>row.tool_request.call_id)).size,toolCounts[i]);
    for(const row of actions){
      assert.equal(row.tool_request.type,'function_call');
      assert.equal(row.tool_request.name,'web_search');
      assert.equal(row.tool_result.type,'function_call_output');
      assert.equal(row.tool_result.call_id,row.tool_request.call_id);
      const result=JSON.parse(row.tool_result.output);
      if(i===5)assert.deepEqual(result,{ok:false,error:'transient_http'});
      else {
        assert.equal(result.ok,true);
        assert.equal(result.results.length,i===0&&row.step===1?0:2);
        for (const hit of result.results)assert.ok(hit.url.includes('.example/'));
      }
    }
    if(i===0)assert.deepEqual(actions.map(x=>JSON.parse(x.tool_request.arguments).query),['nearest neighbors','vector index']);
    if(statuses[i]==='rejected')assert.equal(rows.at(-1).event,'rejected');
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('25 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,14);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,14);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Framework-Free ReAct Agent'));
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
console.log('Verified 82 steps, 52 code changes, 28 terminal steps, 6 authored files, 25 pytest cases, actual prerequisite packages, ordered trace, six-step stop, CLI, mentor, replay and playback.');
