const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m01-sql-query-fundamentals';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 82, code: 46, commands: 34, files: 8, tests: 16 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'sqlite-replay-'));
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
assert.equal(p.result.examples.length,6);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('16 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'sqlite-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'),cli=path.join(runtimeDir,'.venv','bin','store-query');
  const imported=run(exe,['-c','import store_sql; print(store_sql.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0');
  const cases=[
    [['init','store.db'],0,'Created synthetic store database.'],
    [['query','store.db','customers'],0,{columns:['id','name','city'],rows:[[1,'Ada','Austin'],[2,'Ben',null],[3,'Cy','Austin']]}],
    [['query','store.db','city','Austin'],0,{columns:['id','name'],rows:[[1,'Ada'],[3,'Cy']]}],
    [['query','store.db','recent'],0,{columns:['id','ordered_on'],rows:[[12,'2025-02-10'],[11,'2025-02-01']]}],
    [['query','store.db','unknown-city'],0,{columns:['id','name','city'],rows:[[2,'Ben',null]]}],
    [['query','store.db','orders'],0,{columns:['name','order_id','ordered_on'],rows:[['Ada',10,'2025-01-15'],['Ada',11,'2025-02-01'],['Ben',12,'2025-02-10']]}],
    [['query','store.db','left-join'],0,{columns:['name','order_id'],rows:[['Ada',10],['Ada',11],['Ben',12],['Cy',null]]}],
    [['query','store.db','counts'],0,{columns:['name','order_count'],rows:[['Ada',2],['Ben',1],['Cy',0]]}],
    [['query','store.db','revenue'],0,{columns:['name','revenue_cents'],rows:[['Ada',3800],['Ben',900],['Cy',0]]}],
    [['query','store.db','high-revenue'],0,{columns:['name','revenue_cents'],rows:[['Ada',3800]]}],
    [['query','store.db','date-revenue','2025-02-01','2025-03-01'],0,{columns:['name','revenue_cents'],rows:[['Ada',2500],['Ben',900]]}],
    [['query','store.db','city',"Austin' OR 1=1 --"],0,{columns:['id','name'],rows:[]}],
    [['query','store.db','city'],1,'Error: Incorrect number of bindings supplied. The current statement uses 1, and there are 0 supplied.']
  ];
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked store-query '));
  assert.equal(commands.length,cases.length);
  let dbBefore;
  for(const [i,[args,status,expected]] of cases.entries()){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,status,r.stderr);
    const body=(status===0?r.stdout:r.stderr).trim();
    assert.equal((status===0?r.stderr:r.stdout),'');
    if(typeof expected==='object')assert.deepEqual(JSON.parse(body),expected);
    else assert.equal(body,expected);
    const quote=s=>/^[\w.\/-]+$/.test(s)?s:"'"+s.replaceAll("'","'\"'\"'")+"'";
    const command='uv run --locked store-query '+args.map(quote).join(' ');
    assert.equal(commands[i].command,command);
    assert.equal(commands[i].output,`Verified ${status===0?'stdout':'stderr'}:\n${body}\nExit ${status}.`);
    const example=p.result.examples.find(e=>e.step===commands[i].id);
    if(example){assert.equal(example.url,command);assert.equal(example.body,body);assert.equal(example.status,'Exit '+status);}
    const db=fs.readFileSync(path.join(outside,'store.db'));
    if(i===0)dbBefore=db;
    else assert.deepEqual(db,dbBefore,'query changed database');
  }
  const overwrite=run(cli,['init','store.db'],{cwd:outside,env:cleanEnv});
  assert.equal(overwrite.status,1);assert.ok(overwrite.stderr.startsWith('Error: '));assert.deepEqual(fs.readFileSync(path.join(outside,'store.db')),dbBefore);
  const missing=run(cli,['query','missing.db','customers'],{cwd:outside,env:cleanEnv});
  assert.equal(missing.status,1);assert.ok(!fs.existsSync(path.join(outside,'missing.db')));
  const invalid=run(cli,['query','store.db','invented'],{cwd:outside,env:cleanEnv});assert.equal(invalid.status,2);
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('16 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','SQL Query Fundamentals with SQLite'));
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
console.log('Verified 82 steps, 46 code changes, 34 terminal steps, 8 authored files, 16 real SQLite pytest checks, installed CLI, read-only behavior, mentor, replay and play controls.');
