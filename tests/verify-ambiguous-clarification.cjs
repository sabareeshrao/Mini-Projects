const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m06-ambiguous-question-clarification';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 117, code: 83, commands: 32, files: 8, tests: 43 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'sql-draft-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('43 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'sql-draft-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'),cli=path.join(runtimeDir,'.venv','bin','sql-clarify'), prior=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','import chinook_gold, store_sql, business_glossary, structured_output, schema_link, sql_draft, sql_clarify, prompt_controls, pydantic; print(chinook_gold.__version__, store_sql.__version__, business_glossary.__version__, structured_output.__version__, schema_link.__version__, sql_draft.__version__, sql_clarify.__version__, prompt_controls.__version__, pydantic.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 2.12.5');
  const initialized=run(prior,['init','chinook.db'],{cwd:outside,env:cleanEnv});
  assert.equal(initialized.status,0,initialized.stderr);assert.deepEqual(JSON.parse(initialized.stdout),{created:true,tables:11});
  const initStep=p.steps.find(s=>s.command==='uv run --locked chinook-gold init chinook.db');
  assert.equal(initStep.output,`Verified stdout:\n${initialized.stdout.trim()}\nExit 0.`);
  const db=path.join(outside,'chinook.db'),dbBefore=fs.readFileSync(db);


  const cases = [
    ['a01','Who are our best customers?','top_revenue',['Invoice','InvoiceLine']],
    ['a02','What are our most popular genres?','genre_units',['Genre','InvoiceLine','Track']],
    ['a03','How are recent sales doing?','revenue_30',['Invoice','InvoiceLine']]
  ];
  function compareStep(command, body, output, example=true) {
    const step=p.steps.find(s=>s.command===command);
    assert.ok(step,command);assert.equal(step.output,output);
    if(example){
      const e=p.result.examples.find(e=>e.step===step.id);
      assert.equal(e.url,command);assert.equal(e.body,body);assert.equal(e.status,'Exit 0');
    }
  }
  for (const [name,question,answer,tables] of cases) {
    const r=run(cli,['start','chinook.db',question],{cwd:outside,env:cleanEnv});
    assert.equal(r.status,0,r.stderr);assert.equal(r.stderr,'');
    const pending=JSON.parse(r.stdout), file=name+'.json', full=path.join(outside,file);
    fs.writeFileSync(full,r.stdout);
    compareStep("uv run --locked sql-clarify start chinook.db '"+question+"' > "+file,'',"Verified: "+file+" written; stdout redirected. Exit 0.",false);
    compareStep('cat '+file,r.stdout.trim(),'Verified file:\n'+r.stdout.trim());
    assert.equal(pending.status,'pending'); assert.equal(pending.generation,null);
    assert.equal(pending.model_calls,0);assert.equal(pending.original_question,question);
    assert.deepEqual(pending.history,[]);assert.ok(pending.clarification.options.some(o=>o.id===answer));
    const args=['resume','chinook.db',file,'--choice',answer];
    const resumed=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(resumed.status,0,resumed.stderr);assert.equal(resumed.stderr,'');
    compareStep('uv run --locked sql-clarify '+args.join(' '),resumed.stdout.trim(),'Verified stdout:\n'+resumed.stdout.trim()+'\nExit 0.');
    const state=JSON.parse(resumed.stdout);
    assert.equal(state.status,'draft');assert.equal(state.model_calls,1);assert.equal(state.clarification,null);
    assert.equal(state.original_question,question);assert.equal(state.history.length,1);
    assert.equal(state.history[0].answer,answer);assert.equal(state.effective_question,state.history[0].resolved_question);
    assert.equal(state.generation.mode,'SCRIPTED_CLARIFICATION');assert.deepEqual(state.generation.selected_tables,tables);
    assert.ok(state.generation.draft.sql.startsWith('SELECT '));assert.equal(fs.readFileSync(full,'utf8'),r.stdout);
    assert.deepEqual(fs.readFileSync(db),dbBefore,'clarification changed database bytes');
  }
  const args=['resume','chinook.db','a01.json','--choice','genre_units'];
  const invalid=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(invalid.status,1);assert.equal(invalid.stdout,'');
  compareStep('uv run --locked sql-clarify '+args.join(' '),'','Verified stderr:\n'+invalid.stderr.trim()+'\nExit 1.',false);
  assert.deepEqual(fs.readFileSync(db),dbBefore);
  const missing=run(cli,['start','missing.db','Best customers?'],{cwd:outside,env:cleanEnv});
  assert.equal(missing.status,0,missing.stderr);assert.equal(JSON.parse(missing.stdout).status,'pending');assert.ok(!fs.existsSync(path.join(outside,'missing.db')));
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('43 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Ambiguous Question Clarification'));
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
console.log('Verified 117 steps, 83 code edits, 32 commands, 8 authored files, 43 real pytest checks; three benchmark clarification/resume sessions, 10 explicit resolutions, zero generated SQL executions, CLI transcripts, mentor and replay.');
