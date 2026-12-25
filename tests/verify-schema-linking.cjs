const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d04-m04-schema-linking';
const root = path.join(__dirname, '..', name);
for (const f of ['data', 'project-data', 'mentor-data', 'source-01']) require(path.join(root, f + '.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = { total: 120, code: 85, commands: 33, files: 8, tests: 29 };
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
const scratch = fs.mkdtempSync(path.join(os.tmpdir(),'schema-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('29 passed'));
const runtimeDir=path.join(root,'project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtimeDir,encoding:'utf8',...options});
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'schema-runtime-'));
try {
  const synced=run('uv',['sync','--locked','--python','3.12']);
  assert.equal(synced.status,0,synced.stderr);
  const exe=path.join(runtimeDir,'.venv','bin','python'),cli=path.join(runtimeDir,'.venv','bin','schema-link'), prior=path.join(runtimeDir,'.venv','bin','chinook-gold');
  const imported=run(exe,['-c','import chinook_gold, store_sql, business_glossary, structured_output, schema_link, pydantic; print(chinook_gold.__version__, store_sql.__version__, business_glossary.__version__, structured_output.__version__, schema_link.__version__, pydantic.__version__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);assert.equal(imported.stdout.trim(),'0.1.0 0.1.0 0.1.0 0.1.0 0.1.0 2.12.5');
  const initialized=run(prior,['init','chinook.db'],{cwd:outside,env:cleanEnv});
  assert.equal(initialized.status,0,initialized.stderr);assert.deepEqual(JSON.parse(initialized.stdout),{created:true,tables:11});
  const initStep=p.steps.find(s=>s.command==='uv run --locked chinook-gold init chinook.db');
  assert.equal(initStep.output,`Verified stdout:\n${initialized.stdout.trim()}\nExit 0.`);
  const db=path.join(outside,'chinook.db'),dbBefore=fs.readFileSync(db);
  const allowed={Customer:['CustomerId','Country'],Genre:['GenreId','Name'],Invoice:['InvoiceId','CustomerId','InvoiceDate','BillingCountry'],InvoiceLine:['InvoiceLineId','InvoiceId','TrackId','UnitPrice','Quantity'],Track:['TrackId','GenreId','Milliseconds','UnitPrice']};
  const cases=[
    [['discover','chinook.db'],0,'discover',null,null],
    [['link','chinook.db','Revenue by genre'],0,'linked',['Genre','InvoiceLine','Track'],['Track']],
    [['link','chinook.db','Revenue by country'],0,'linked',['Customer','Invoice','InvoiceLine'],['Invoice']],
    [['link','chinook.db','Revenue by genre','--selection','{"tables":["Genre","InvoiceLine"]}'],0,'linked',['Genre','InvoiceLine','Track'],['Track']],
    [['link','chinook.db','Revenue by genre in 2025'],0,'linked',['Genre','Invoice','InvoiceLine','Track'],['Track']],
    [['link','chinook.db','Sales by country'],0,'clarify',[],[]],
    [['link','chinook.db','Profit by country'],0,'unknown',[],[]],
    [['link','chinook.db','Revenue by customer email'],0,'restricted',[],[]],
    [['link','chinook.db','Revenue by genre','--selection','{"tables":["Genre","InvoiceLine","Invented"]}'],1,null,null,null],
    [['link','chinook.db','Revenue by genre','--selection','{"tables":["Genre","InvoiceLine","Employee"]}'],1,null,null,null]
  ];
  const commands=p.steps.filter(s=>s.command?.startsWith('uv run --locked schema-link '));
  assert.equal(commands.length,cases.length);
  for(const [i,[args,status,expected,selected,bridges]] of cases.entries()){
    const r=run(cli,args,{cwd:outside,env:cleanEnv});assert.equal(r.status,status,r.stderr);
    const body=(status===0?r.stdout:r.stderr).trim();
    assert.equal((status===0?r.stderr:r.stdout),'');
    if(status===1)assert.equal(body,'Error: Selection contains a missing or unauthorized table.');
    else {
      const record=JSON.parse(body);assert.ok(Buffer.byteLength(body,'utf8')<=16000);
      assert.equal(record.latest_date,expected==='restricted'?null:'2025-12-22');
      if(expected==='discover'){
        assert.deepEqual(record.available_tables,Object.keys(allowed));
        assert.equal(record.joins.length,4);assert.ok(!('tables' in record));
      }else{
        assert.equal(record.status,expected);assert.deepEqual(record.selected_tables,selected);
        assert.deepEqual(record.added_bridges,bridges);
        assert.deepEqual(record.tables.map(t=>t.table),selected);
        if(expected==='linked'){
          assert.equal(record.selection_mode,i===3?'provided_json':'deterministic');
          assert.ok(record.glossary.some(t=>t.id==='revenue'));
          for(const table of record.tables){
            const cols=table.columns.map(c=>c.name);assert.deepEqual(cols,allowed[table.table]);
            assert.ok(table.create_table.startsWith('CREATE TABLE "'+table.table+'"'));
            assert.ok(table.sample_rows.length<=3&&table.sample_rows.every(row=>row.length===cols.length));
            for(const row of table.sample_rows)for(const [index,value] of row.entries()){
              if(table.columns[index].type.startsWith('NVARCHAR')&&value!==null)assert.equal(value,'<redacted>');
            }
          }
          for(const join of record.joins)assert.ok(selected.includes(join.table)&&selected.includes(join.target));
          if(i===1)assert.deepEqual(record.joins.map(j=>[j.table,j.column,j.target,j.target_column]),[['InvoiceLine','TrackId','Track','TrackId'],['Track','GenreId','Genre','GenreId']]);
        }else{assert.deepEqual(record.joins,[]);assert.deepEqual(record.glossary,[]);}
      }
      for(const restricted of ['FirstName','LastName','Email','Phone','BillingAddress','SupportRepId','Composer','Employee'])
        assert.ok(!body.includes(restricted),'restricted schema field '+restricted);
    }
    const quote=s=>/^[\w@%+=:,./-]+$/.test(s)?s:"'"+s.replaceAll("'","'\"'\"'")+"'";
    const command='uv run --locked schema-link '+args.map(quote).join(' ');
    assert.equal(commands[i].command,command);
    assert.equal(commands[i].output,`Verified ${status===0?'stdout':'stderr'}:\n${body}\nExit ${status}.`);
    const example=p.result.examples.find(e=>e.step===commands[i].id);
    if(example){assert.equal(example.url,command);assert.equal(example.body,body);assert.equal(example.status,'Exit '+status);}
    assert.deepEqual(fs.readFileSync(db),dbBefore,'linking changed database bytes');
  }
  const missing=run(cli,['discover','missing.db'],{cwd:outside,env:cleanEnv});
  assert.equal(missing.status,1);assert.equal(missing.stderr.trim(),'Error: Schema context unavailable.');
  assert.ok(!fs.existsSync(path.join(outside,'missing.db')));
  const blank=run(cli,['link','chinook.db','   '],{cwd:outside,env:cleanEnv});
  assert.equal(blank.status,1);assert.ok(blank.stderr.includes('Question must be nonempty'));
  assert.deepEqual(fs.readFileSync(db),dbBefore);
  const tests=run(exe,['-m','pytest','-q',path.join(runtimeDir,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('29 passed'));
} finally {fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(p.review.items.length,16);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,16);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.ok(m[d.events.at(-1).id].review);
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(markup,fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API','Schema Discovery and Safe Schema Linking'));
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
console.log('Verified 120 steps, 85 code changes, 33 terminal steps, 8 authored files, 29 real SQLite pytest checks, actual allowed schema and join bridges, sanitized selected-only sampling, strict candidate validation, installed CLI, read-only behavior, mentor, replay and play controls.');
