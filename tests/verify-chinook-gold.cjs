const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m02-chinook-gold-dataset';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 124, code: 87, commands: 35, files: 7, tests: 18 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'chinook-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('18 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'chinook-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'),cli=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','import store_sql, chinook_gold; print(store_sql.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0');
  fs.mkdirSync(path.join(outside,'evals'));
  const cases=[
    [['init','chinook.db'],0,{created:true,tables:11}],
    [['explore','chinook.db'],0,{tables:['Album','Artist','Customer','Employee','Genre','Invoice','InvoiceLine','MediaType','Playlist','PlaylistTrack','Track'],latest_date:'2025-12-22'}],
    [['schema','chinook.db','InvoiceLine'],0,{columns:['name','type','pk'],rows:[['InvoiceLineId','INTEGER',1],['InvoiceId','INTEGER',0],['TrackId','INTEGER',0],['UnitPrice','NUMERIC(10,2)',0],['Quantity','INTEGER',0]]}],
    [['case','chinook.db','S01'],0,[[3503]]],
    [['case','chinook.db','J06'],0,[['USA',52306],['Canada',30396],['France',19510],['Brazil',19010],['Germany',15648]]],
    [['case','chinook.db','J10'],0,[]],
    [['case','chinook.db','T02'],0,[['2024',47753],['2025',45058]]],
    [['case','chinook.db','A01'],0,null],
    [['build-gold','chinook.db','evals/local_gold.jsonl'],0,{total:30,answerable:27,categories:{single_table:10,join_aggregation:12,time_comparison:5,ambiguous:3},latest_date:'2025-12-22'}],
    [['case','chinook.db','invented'],1,'Error: Unknown case ID.']
  ];
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked chinook-gold '));
  assert.equal(commands.length,cases.length);
  let dbBefore;
  for(const [i,[args,status,expected]] of cases.entries()){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,status,r.stderr);
    const body=(status===0?r.stdout:r.stderr).trim();
    assert.equal((status===0?r.stderr:r.stdout),'');
    if(status===1)assert.equal(body,expected);
    else if(args[0]==='case') {
      const record=JSON.parse(body);assert.equal(record.id,args[2]);
      assert.deepEqual(record.expected_rows,expected);
      if(expected===null){assert.equal(record.gold_sql,null);assert.ok(record.expected_clarification);assert.ok(!('resolved_expected_rows' in record));}
    } else assert.deepEqual(JSON.parse(body),expected);
    const command='uv run --locked chinook-gold '+args.join(' ');
    assert.equal(commands[i].command,command);
    assert.equal(commands[i].output,`Verified ${status===0?'stdout':'stderr'}:\n${body}\nExit ${status}.`);
    const example=p.result.examples.find(e=>e.step===commands[i].id);
    if(example){assert.equal(example.url,command);assert.equal(example.body,body);assert.equal(example.status,'Exit '+status);}
    const db=fs.readFileSync(path.join(outside,'chinook.db'));
    if(i===0)dbBefore=db;
    else assert.deepEqual(db,dbBefore,'read-only operation changed database');
  }
  const saved=fs.readFileSync(path.join(runtimeDir,'evals/sql_eval.jsonl'),'utf8');
  const regenerated=fs.readFileSync(path.join(outside,'evals/local_gold.jsonl'),'utf8');
  assert.equal(regenerated,saved);
  const records=saved.trim().split('\n').map(line=>JSON.parse(line));
  assert.equal(records.length,30);assert.equal(new Set(records.map(r=>r.id)).size,30);assert.equal(new Set(records.map(r=>r.question)).size,30);
  assert.deepEqual(Object.fromEntries(['single_table','join_aggregation','time_comparison','ambiguous'].map(category=>[category,records.filter(r=>r.type===category).length])),{single_table:10,join_aggregation:12,time_comparison:5,ambiguous:3});
  for(const r of records){
    assert.equal(r.latest_date,'2025-12-22');assert.equal(r.dataset_version,'Chinook v1.4.5');
    if(r.type==='ambiguous'){
      assert.equal(r.gold_sql,null);assert.equal(r.params,null);assert.equal(r.expected_columns,null);assert.equal(r.expected_rows,null);
      assert.ok(r.expected_clarification&&r.clarified_question&&r.resolved_gold_sql&&Array.isArray(r.resolved_expected_columns)&&Array.isArray(r.resolved_expected_rows));
    }else{assert.ok(r.gold_sql&&Array.isArray(r.expected_columns)&&Array.isArray(r.expected_rows));}
  }
  for(const args of [['init','chinook.db'],['build-gold','chinook.db','evals/local_gold.jsonl'],['explore','missing.db'],['schema','chinook.db','invented']]){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,1,r.stdout);assert.ok(r.stderr.startsWith('Error: '));
  }
  assert.ok(!fs.existsSync(path.join(outside,'missing.db')));
  assert.deepEqual(fs.readFileSync(path.join(outside,'chinook.db')),dbBefore);
  assert.equal(fs.readFileSync(path.join(outside,'evals/local_gold.jsonl'),'utf8'),saved);
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('18 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,16);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,16);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Read-Only Chinook Explorer and Gold SQL Dataset'));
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
console.log('Verified 124 steps, 87 code changes, 35 terminal steps, 7 authored files, 18 real SQLite pytest checks, 30 gold cases, installed CLI, read-only behavior, mentor, replay and play controls.');
