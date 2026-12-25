const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d01-m22-python-typed-records';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 74, code: 42, commands: 30, files: 8, tests: 17 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'typed-records-replay-'));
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
assert.equal(p.result.examples.length,4);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('17 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'typed-records-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','source-catalog');
  const imported=run(exe,['-c','import source_catalog; print(source_catalog.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0');
  const hint=run(exe,['-c','from source_catalog.records import SourceRecord; print(type(SourceRecord(123,"Demo",(),None).id).__name__)'],{cwd:outside,env:cleanEnv});
  assert.equal(hint.status,0,hint.stderr);assert.equal(hint.stdout.trim(),'int');
  const valid=path.join(runtimeDir,'examples','catalog.json'),invalid=path.join(runtimeDir,'examples','invalid.json');
  const expected=[{id:'E1',title:'Intro',tags:['AI','Research'],url:null},{id:'E2',title:'Python',tags:['Python'],url:'https://example.org/python'}];
  const commands=[[valid],[valid,'--tag','AI'],[valid,'--id','E2'],[invalid]];
  for(const [i,example] of p.result.examples.entries()){
    const r=run(cli,commands[i],{cwd:outside,env:cleanEnv});
    assert.equal(p.steps[example.step-1].command,example.url);
    if(i===3){
      assert.equal(r.status,1);assert.equal(r.stdout,'');assert.equal(r.stderr.trim(),example.body);assert.equal(r.stderr.trim(),'Error: Record 2: Missing required fields: id.');
    }else{
      assert.equal(r.status,0,r.stderr);assert.equal(r.stderr,'');assert.equal(r.stdout.trim(),example.body);
      assert.deepEqual(JSON.parse(r.stdout),i===0?expected:i===1?expected.slice(0,1):expected.slice(1));
    }
  }
  fs.copyFileSync(valid,path.join(outside,'catalog.json'));
  const saved=run(cli,['catalog.json','--output','normalized.json'],{cwd:outside,env:cleanEnv});
  assert.equal(saved.status,0,saved.stderr);assert.deepEqual(JSON.parse(saved.stdout),expected);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(outside,'normalized.json'),'utf8')),expected);
  const roundtrip=run(cli,['normalized.json'],{cwd:outside,env:cleanEnv});
  assert.equal(roundtrip.status,0,roundtrip.stderr);assert.deepEqual(JSON.parse(roundtrip.stdout),expected);
  const protectedOutput=run(cli,['catalog.json','--output','normalized.json'],{cwd:outside,env:cleanEnv});
  assert.equal(protectedOutput.status,1);assert.equal(protectedOutput.stdout,'');assert.ok(protectedOutput.stderr.startsWith('Error: '));
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(outside,'normalized.json'),'utf8')),expected);
  const unknown=run(cli,['catalog.json','--id','E9'],{cwd:outside,env:cleanEnv});
  assert.equal(unknown.status,0,unknown.stderr);assert.deepEqual(JSON.parse(unknown.stdout),[]);
  fs.writeFileSync(path.join(outside,'malformed.json'),'[{');
  for(const file of ['missing.json','malformed.json']){
    const failure=run(cli,[file],{cwd:outside,env:cleanEnv});
    assert.equal(failure.status,1);assert.equal(failure.stdout,'');assert.ok(failure.stderr.startsWith('Error: '));assert.ok(!failure.stderr.includes('Traceback'));
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('17 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,14);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,14);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Python Typed Records and JSON Serialization'));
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
console.log('Verified 74 steps, 42 code changes, 30 terminal steps, 8 authored files, 17 pytest checks, real CLI outputs and round trip, mentor, replay and play controls.');
