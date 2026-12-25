const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m15-pandas-dataframe-and-chart-fundamentals';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 98, code: 65, commands: 31, files: 12, tests: 26 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'dataframe-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('26 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'dataframe-runtime-'));
const png=(file)=>{
  const actual=fs.readFileSync(file);
  assert.equal(actual.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.deepEqual([actual.readUInt32BE(16),actual.readUInt32BE(20)],[864,528]);
  return actual;
};
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'), cli=path.join(runtimeDir,'.venv','bin','frame-explorer'), init=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','from importlib.metadata import version; print(*(version(n) for n in ("pandas","matplotlib","frame-explorer","sql-executor","chinook-gold")))'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);
  assert.equal(imported.stdout.trim(),'2.3.3 3.10.8 0.1.0 0.1.0 0.1.0');
  fs.cpSync(path.join(runtimeDir,'fixtures'),path.join(outside,'fixtures'),{recursive:true});
  const initialized=run(init,['init','chinook.db'],{cwd:outside,env:cleanEnv});
  assert.equal(initialized.status,0,initialized.stdout+initialized.stderr);
  const initStep=p.steps.find(s=>s.command==='uv run --locked chinook-gold init chinook.db');
  assert.equal(initStep.output,'Verified stdout:\n'+initialized.stdout.trim()+'\nExit 0.');
  const db=path.join(outside,'chinook.db'), before=fs.readFileSync(db);
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked frame-explorer '));
  assert.equal(commands.length,4);
  const cases=[
    [['--csv','fixtures/sales.csv','--lookup','fixtures/categories.csv','--minimum','10','--chart','category-totals.png'],0],
    [['--db','chinook.db','--lookup','fixtures/categories.csv','--chart','country-customers.png'],0],
    [['--csv','fixtures/empty.csv','--lookup','fixtures/categories.csv','--chart','empty.png'],0],
    [['--csv','fixtures/categories.csv','--lookup','fixtures/categories.csv'],1]
  ];
  for (const [i,[args,exit]] of cases.entries()){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,exit,r.stdout+r.stderr);assert.equal(r.stderr,'');
    const actual=JSON.parse(r.stdout),example=p.result.examples[i],cmd='uv run --locked frame-explorer '+args.join(' ');
    assert.deepEqual(actual,JSON.parse(example.body));
    assert.equal(commands[i].command,cmd);assert.equal(example.url,cmd);assert.equal(example.step,commands[i].id);
    assert.equal(example.status,'Exit '+exit);
    assert.equal(commands[i].output,'Verified stdout:\n'+example.body+'\nExit '+exit+'.');
    if(i===0){
      assert.equal(actual.status,'ok');assert.deepEqual(actual.before.dtypes,{category:'string',amount:'Int64'});
      assert.deepEqual(actual.before.rows.map(x=>x.amount),[10,20,5,null]);
      assert.equal(actual.missing_amount_rows,1);
      assert.deepEqual(actual.filtered_sorted.rows.map(x=>x.amount),[20,10]);
      assert.deepEqual(actual.groups.rows,[{category:'Books',total:30,rows:2,known:2,missing_rows:0},{category:'Music',total:5,rows:2,known:1,missing_rows:1}]);
      assert.deepEqual(actual.joined.rows.map(x=>x.department),['Print','Audio']);
      assert.deepEqual(actual.chart,{file:'category-totals.png',labels:['Books','Music'],values:[30,5],unit:'units'});
      png(path.join(outside,actual.chart.file));
      const {sha256,width,height,alt,...metadata}=p.result.chart;
      assert.deepEqual(metadata,actual.chart);
      assert.equal(require('node:crypto').createHash('sha256').update(png(path.join(root,actual.chart.file))).digest('hex'),sha256);
      assert.deepEqual([width,height],[864,528]);assert.ok(alt.includes('Books 30 units')&&alt.includes('Music 5 units'));
    }else if(i===1){
      assert.equal(actual.unit,'customers');assert.equal(actual.before.rows.length,13);
      assert.deepEqual(actual.chart,{file:'country-customers.png',labels:['Brazil','Canada'],values:[5,8],unit:'customers'});
      assert.deepEqual(actual.groups.rows.map(x=>x.total),[5,8]);png(path.join(outside,actual.chart.file));
    }else if(i===2){
      assert.equal(actual.status,'ok');assert.deepEqual(actual.before.rows,[]);
      assert.deepEqual(actual.groups.rows,[]);assert.deepEqual(actual.joined.rows,[]);
      assert.equal(actual.chart,null);assert.ok(!fs.existsSync(path.join(outside,'empty.png')));
    }else assert.deepEqual(actual,{status:'error',code:'missing_column'});
    assert.deepEqual(fs.readFileSync(db),before);
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('26 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,15);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,15);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Pandas DataFrame and Chart Fundamentals').replace('<script src="../assets/terminal.js?v=adaptive2">','<script src="chart-preview.js"></script>\n<script src="../assets/terminal.js?v=adaptive2">'));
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
console.log('Verified 98 steps, 65 code edits, 31 commands, 12 authored files, 26 actual pytest tests, installed CSV and guarded SQL reports, actual PNG, exact CLI transcripts, mentor, playback and replay.');
