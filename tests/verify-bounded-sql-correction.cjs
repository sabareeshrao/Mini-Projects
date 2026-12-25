const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m09-bounded-sql-self-correction-graph';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 121, code: 87, commands: 32, files: 10, tests: 53 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'sql-correction-replay-'));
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
assert.equal(p.result.examples.length,8);
assert.equal(p.result.tests.total,counts.tests);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('53 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'sql-correction-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','sql-correction'), init=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','from importlib.metadata import version; print(*(version(n) for n in ("langgraph","sql-correction","sql-validator","sql-executor","chinook-gold")))'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);
  assert.equal(imported.stdout.trim(),'0.6.11 0.1.0 0.1.0 0.1.0 0.1.0');
  const initialized=run(init,['init','chinook.db'],{cwd:outside,env:cleanEnv});
  assert.equal(initialized.status,0,initialized.stdout+initialized.stderr);
  assert.equal(initialized.stderr,'');
  const initStep=p.steps.find(s=>s.command==='uv run --locked chinook-gold init chinook.db');
  assert.equal(initStep.output,'Verified stdout:\n'+initialized.stdout.trim()+'\nExit 0.');
  const db=path.join(outside,'chinook.db'), before=fs.readFileSync(db);
  const q='How many registered customers?', best='Who are our best customers?';
  const cases=[
    [q,'clean',[],0,'ok','executed',1,['OK'],['OK'],['Customer'],[[59]],null,1],
    [q,'column_repair',[],0,'ok','executed',2,['COLUMN','OK'],['OK'],['Customer'],[[59]],null,2],
    [q,'database_repair',[],0,'ok','executed',2,['OK','OK'],['DATABASE','OK'],['Customer'],[[59]],null,2],
    [q,'last_allowed',[],0,'ok','executed',3,['COLUMN','OK','OK'],['DATABASE','OK'],['Customer'],[[59]],null,3],
    [q,'exhaust',[],1,'failed','attempts_exhausted',3,['COLUMN','COLUMN','COLUMN'],[],['Customer'],null,'COLUMN',null],
    [q,'database_exhaust',[],1,'failed','attempts_exhausted',3,['OK','OK','OK'],['DATABASE','DATABASE','DATABASE'],['Customer'],null,'DATABASE',3],
    [best,'resolved',[],2,'clarification','choice_required',0,[],[],[],null,null,null],
    [best,'resolved',['--choice','top_invoices'],0,'ok','executed',1,['OK'],['OK'],['Invoice'],[[1,7],[2,7],[3,7],[4,7],[5,7]],null,1],
  ];
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked sql-correction '));
  assert.equal(commands.length,cases.length);
  const quote=s=>/^[\w@%+=:,./-]+$/.test(s)?s:"'"+s.replaceAll("'","'\"'\"'")+"'";
  for(const [i,[question,caseName,opts,exit,status,reason,attempts,validations,execs,tables,rows,feedback,safeAttempt]] of cases.entries()){
    const args=['chinook.db',question,'--case',caseName,...opts];
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,exit,r.stdout+r.stderr);
    assert.ok(r.stderr===''||(r.stderr.includes('LangChainPendingDeprecationWarning')&&r.stderr.trim().split('\n').length===2),r.stderr);
    const actual=JSON.parse(r.stdout);
    assert.deepEqual(Object.keys(actual).sort(),['attempts','clarification','last_feedback','last_safe_attempt','last_safe_sql','mode','reason','result','selected_tables','status','trace']);
    assert.equal(actual.mode,'SCRIPTED_FIXTURE');assert.equal(actual.status,status);assert.equal(actual.reason,reason);assert.equal(actual.attempts,attempts);
    assert.deepEqual(actual.selected_tables,tables);assert.equal(actual.last_feedback,feedback);assert.equal(actual.last_safe_attempt,safeAttempt);
    assert.deepEqual(actual.trace.filter(t=>t.node==='validate').map(t=>t.outcome),validations);
    assert.deepEqual(actual.trace.filter(t=>t.node==='execute').map(t=>t.outcome),execs);
    assert.equal(actual.trace.filter(t=>t.node==='generate').length,attempts);
    for(const [j,event] of actual.trace.entries()){
      assert.ok(event.attempts<=3&&event.attempts>=0);
      if(event.node==='execute')assert.deepEqual([actual.trace[j-1].node,actual.trace[j-1].outcome],['validate','OK']);
    }
    assert.equal(actual.trace.at(-1).node,'finish');assert.equal(actual.trace.at(-1).outcome,status);
    if(rows!==null){
      assert.equal(actual.result.status,'ok');assert.deepEqual(actual.result.rows,rows);assert.equal(actual.result.row_count,rows.length);
      assert.ok(Number.isFinite(actual.result.elapsed_ms)&&actual.result.elapsed_ms>=0);
    }else assert.equal(actual.result,null);
    if(safeAttempt===null)assert.equal(actual.last_safe_sql,null);
    else assert.ok(actual.last_safe_sql.includes('LIMIT ?')&&!actual.last_safe_sql.includes('private_alias'));
    if(status==='clarification')assert.deepEqual(actual.clarification.options.map(x=>x.id),['top_revenue','top_invoices']);
    else assert.equal(actual.clarification,null);
    assert.ok(!r.stdout.includes('InventedColumn')&&!r.stdout.includes('private_alias')&&!r.stdout.includes('misuse of aggregate'));
    const command='uv run --locked sql-correction '+args.map(quote).join(' ');
    const example=p.result.examples.find(e=>e.step===commands[i].id);
    assert.equal(commands[i].command,command);assert.equal(example.url,command);assert.equal(example.status,'Exit '+exit);
    assert.equal(commands[i].output,'Verified stdout (timing varies):\n'+example.body+'\nExit '+exit+'.');
    const expected=JSON.parse(example.body);
    if(actual.result){assert.ok(Number.isFinite(expected.result.elapsed_ms)&&expected.result.elapsed_ms>=0);delete actual.result.elapsed_ms;delete expected.result.elapsed_ms;}
    assert.deepEqual(actual,expected);
    assert.deepEqual(fs.readFileSync(db),before);
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('53 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Bounded SQL Self-Correction Graph'));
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
console.log('Verified 121 steps, 87 code edits, 32 commands, 10 authored files, 53 actual pytest checks, real LangGraph transitions, all 20 earlier fixtures, actual SQL repair and timeout, pending clarification, bounded attempts, sanitized previews, CLI transcripts, mentor and replay.');
