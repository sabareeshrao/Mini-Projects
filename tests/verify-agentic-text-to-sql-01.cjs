const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const { execFileSync } = require('node:child_process');
global.window = globalThis;
const name='agentic-text-to-sql-01-database-setup', root=path.resolve(__dirname,'..',name);
for(const f of ['data','project-data','mentor-data','source-01','lab-data']) require(path.join(root,f+'.js'));
const p=MINI_PROJECT,d=MINI_REPLAY_DATA,m=MINI_MENTOR,s=MINI_SOURCE_PARTS,lab=SQL_LAB_DATA;
assert.equal(p.projectId,name);
assert.equal(d.replayVersion,2);
assert.equal(d.events.length,40);assert.equal(p.steps.length,38);assert.equal(Object.keys(m).length,41);
assert.ok(m.intro.intro);assert.equal(p.intro.overview.flow.length,4);
const blocks=new Map(Object.values(d.manifest).flatMap(x=>x.blocks.map(b=>[b.id,b])));
assert.equal(blocks.size,22);assert.deepEqual(new Set(d.phases.flatMap(x=>x.ids)),new Set(blocks.keys()));
const created=new Set(), last=new Map();
for(const [i,step] of p.steps.entries()){
  const e=d.events[i],lesson=m[e.id];
  assert.equal(step.id,i+1);assert.equal(step.eventId,e.id);assert.equal(step.title,lesson.title);
  for(const key of ['snapshot','path','command','output'])assert.equal(step[key],e[key]);
  assert.ok(lesson.overview.split(/\s+/).length>=18&&lesson.overview.split(/\s+/).length<=36);
  assert.ok(lesson.interview.question.endsWith('?')&&lesson.interview.answer.trim());
  if(e.kind==='file'){assert.equal(e.snapshot,'');assert.equal(e.command,'touch '+e.path);assert.ok(!created.has(e.path));created.add(e.path);last.set(e.path,'');}
  if(e.kind==='block'){
    assert.ok(created.has(e.path)&&blocks.has(e.blockId));const b=blocks.get(e.blockId);
    assert.ok(e.snapshot.startsWith(last.get(e.path)));last.set(e.path,e.snapshot);
    const chips=step.highlight.flatMap(([start,end])=>e.snapshot.split('\n').slice(start-1,end)).map(x=>x.trim()).filter(Boolean);
    assert.deepEqual(lesson.lines.map(x=>x.code),chips);assert.ok(chips.length<=8&&chips.length>0);
    assert.equal(b.start,step.highlight[0][0]);assert.equal(b.end,step.highlight[0][1]);
  } else if(e.command){assert.deepEqual(lesson.lines.map(x=>x.code),[e.command]);assert.ok(e.output);}
}
assert.equal(new Set(Object.values(m).map(x=>x.interview.question)).size,41);
assert.equal(created.size,4);assert.equal(p.steps.filter(x=>x.command).length,16);
for(const filename of created){assert.equal(last.get(filename),s[filename].text);assert.equal(s[filename].text,fs.readFileSync(path.join(root,'project',filename),'utf8'));}
for(const e of d.edges){assert.ok(blocks.has(e.from)&&blocks.has(e.to)&&e.evidence);}
assert.deepEqual(d.events.slice(-2).map(e=>e.kind),['result','review']);
assert.equal(p.result.id,39);assert.equal(p.review.id,40);assert.equal(lab.resultStep,39);assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>0&&x.step<39));
assert.equal(p.result.tests.total,6);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'sqlite-mini-'));
try{
  const db=path.join(temp,'sample.db'), cwd=path.join(root,'project');
  const run=(...args)=>execFileSync('python',['database.py',...args],{cwd,encoding:'utf8'}).trim();
  assert.equal(run('init',db),'Database initialized.');
  for(const [name,q] of Object.entries(lab.queries)){
    assert.deepEqual(JSON.parse(run('query',db,name)),q.result);
    assert.ok(p.steps[q.step-1].output.includes(q.stdout));
    assert.equal(p.result.examples.find(e=>e.step===q.step).body,q.stdout);
  }
  const dump=execFileSync('python',['-c',`import sqlite3,json,sys
c=sqlite3.connect(sys.argv[1])
out={}
for t in ('departments','employees'):
 r=c.execute(f'SELECT * FROM {t} ORDER BY id')
 out[t]={'columns':[x[0] for x in r.description],'rows':r.fetchall()}
print(json.dumps(out))`,db],{encoding:'utf8'});
  const parsed=JSON.parse(dump);
  for(const [t,x] of Object.entries(parsed)){assert.deepEqual(x.columns,lab.tables[t].columns);assert.deepEqual(x.rows,lab.tables[t].rows);}
}finally{fs.rmSync(temp,{recursive:true,force:true});}
const markup=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const id of ['sqlLab','labTables','labSQL','labResults','labRun','mentorBtn','miniTerminal','coordinateExtension'])assert.ok(markup.includes('id="'+id+'"'));
assert.ok(markup.includes('not a live database connection'));
require('./verify-terminal.cjs')(d.events);
require('./verify-mentor.cjs')();
console.log('Verified '+name+': 40 steps, 22 code changes, 16 terminal steps, 4 exact source files, captured SQL/table results, mentor lessons, review and shared terminal/mentor behavior.');
