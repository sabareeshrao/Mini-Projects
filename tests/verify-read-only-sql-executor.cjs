const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m08-read-only-sql-executor-with-timeout';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 121, code: 89, commands: 30, files: 9, tests: 58 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'sql-executor-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('58 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'sql-executor-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','sql-executor'), init=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','from importlib.metadata import version; print(*(version(n) for n in ("sql-validator", "sql-executor", "chinook-gold")))'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);
  assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0');
  const initialized=run(init,['init','chinook.db'],{cwd:outside,env:cleanEnv});
  assert.equal(initialized.status,0,initialized.stdout+initialized.stderr);
  assert.equal(initialized.stderr,'');
  const initStep=p.steps.find(s=>s.command==='uv run --locked chinook-gold init chinook.db');
  assert.equal(initStep.output,'Verified stdout:\n'+initialized.stdout.trim()+'\nExit 0.');
  const db=path.join(outside,'chinook.db'), before=fs.readFileSync(db);
  const cases=[
    [['chinook.db','SELECT COUNT(*) AS customers FROM Customer','--table','Customer'],0,'ok','OK',['customers'],[[59]]],
    [['chinook.db','SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'],0,'ok','OK',['CustomerId','Country'],[[1,'Brazil'],[2,'Germany'],[3,'Canada']]],
    [['chinook.db','SELECT CustomerId FROM Customer WHERE CustomerId=-1'],0,'ok','OK',['CustomerId'],[]],
    [['chinook.db','WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x'],0,'ok','OK',['n'],[[59]]],
    [['chinook.db','SELECT c.Email FROM Customer AS c'],1,'denied','COLUMN',[],[]],
    [['missing.db','SELECT COUNT(*) AS customers FROM Customer'],1,'error','DATABASE',[],[]],
    [['chinook.db','SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId','--table','Track','--timeout-seconds','0.1'],1,'timeout','TIMEOUT',[],[]],
  ];
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked sql-executor '));
  assert.equal(commands.length,cases.length);
  const quote=s=>/^[\w@%+=:,./-]+$/.test(s)?s:"'"+s.replaceAll("'","'\"'\"'")+"'";
  for(const [i,[args,exit,status,code,cols,rows]] of cases.entries()){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,exit,r.stdout+r.stderr);assert.equal(r.stderr,'');
    const actual=JSON.parse(r.stdout);
    assert.deepEqual(Object.keys(actual).sort(),['code','columns','elapsed_ms','message','row_count','rows','status']);
    assert.equal(actual.status,status);assert.equal(actual.code,code);assert.deepEqual(actual.columns,cols);assert.deepEqual(actual.rows,rows);assert.equal(actual.row_count,rows.length);
    assert.ok(Number.isFinite(actual.elapsed_ms)&&actual.elapsed_ms>=0);
    if(status==='timeout')assert.ok(actual.elapsed_ms>=95&&actual.elapsed_ms<10000);
    const command='uv run --locked sql-executor '+args.map(quote).join(' ');
    const example=p.result.examples.find(e=>e.step===commands[i].id);
    assert.equal(commands[i].command,command);
    assert.equal(example.url,command);assert.equal(example.status,'Exit '+exit);
    assert.equal(commands[i].output,'Verified stdout (timing varies):\n'+example.body+'\nExit '+exit+'.');
    const expected=JSON.parse(example.body);
    assert.ok(Number.isFinite(expected.elapsed_ms)&&expected.elapsed_ms>=0);
    if(status==='timeout')assert.ok(expected.elapsed_ms>=95&&expected.elapsed_ms<10000);
    delete actual.elapsed_ms;delete expected.elapsed_ms;assert.deepEqual(actual,expected);
    assert.deepEqual(fs.readFileSync(db),before);
    assert.ok(!fs.existsSync(path.join(outside,'missing.db')));
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('58 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Read-Only SQL Executor with Timeout'));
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
console.log('Verified 121 steps, 89 code edits, 30 commands, 9 authored files, 58 actual pytest checks, real SQLite permissions, row and byte bounds, default timeout, in-flight cancellation, unchanged fixture, real earlier 20 drafts, CLI transcripts, mentor and replay.');
