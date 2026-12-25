const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m02-page-aware-pdf-ingestion';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:86,code:57,commands:27,files:9,tests:17};
assert.equal(p.projectId,name);
assert.equal(d.replayVersion,2);
assert.equal(p.intro.id,0);
assert.ok(p.intro.overview.metadata.some(x=>x[0]==='Programming language'&&x[1]==='Python 3.12'));
assert.ok(m.intro.intro);
assert.equal(d.events.length,counts.total);
assert.equal(p.steps.length,counts.total-2);
assert.equal(Object.keys(m).length,counts.total+1);
assert.equal(new Set(Object.values(m).map(x=>x.interview.question)).size,counts.total+1);
assert.ok(Object.values(m).every(x=>x.interview.question.endsWith('?')&&x.interview.answer.trim()&&x.interview.answer.split(/\s+/).length<=30));
const blocks = new Map(Object.values(d.manifest).flatMap(f=>f.blocks.map(b=>[b.id,b])));
assert.equal(blocks.size,counts.code);
assert.equal(d.events.filter(e=>e.kind==='block').length,counts.code);
assert.equal(d.events.filter(e=>e.kind==='file').length,counts.files);
assert.equal(p.steps.filter(s=>s.command).length,counts.commands);
assert.deepEqual(new Set(d.phases.flatMap(x=>x.ids)),new Set(blocks.keys()));
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'ingestion-replay-'));
const created=new Set(), snapshots={};
let cwd=scratch;
try{
  for(const [i,s] of p.steps.entries()){
    const e=d.events[i], lesson=m[e.id];
    assert.equal(s.id,i+1);assert.equal(s.eventId,e.id);assert.equal(lesson.title,s.title);
    for(const k of ['path','snapshot','command','output'])assert.equal(s[k],e[k]);
    assert.ok(s.check.trim());
    assert.ok(lesson.overview.split(/\s+/).length>=18&&lesson.overview.split(/\s+/).length<=36,s.title);
    if(e.kind==='setup'||e.kind==='file'){
      assert.equal(e.blockId,null);assert.ok(s.command&&s.output);
      if(s.command.startsWith('mkdir -p '))fs.mkdirSync(path.join(cwd,s.command.slice(9)),{recursive:true});
      if(s.command.startsWith('cd ')){cwd=path.join(cwd,s.command.slice(3));assert.ok(fs.statSync(cwd).isDirectory());}
      if(e.kind==='file'){
        assert.equal(s.command,'touch '+s.path);assert.ok(!created.has(s.path));
        fs.writeFileSync(path.join(cwd,s.path),'',{flag:'wx'});created.add(s.path);snapshots[s.path]='';assert.equal(s.snapshot,'');
      }
    }else{
      assert.equal(e.kind,'block');assert.ok(created.has(s.path)&&blocks.has(e.blockId));
      const before=snapshots[s.path];assert.ok(s.snapshot.startsWith(before),'append build '+s.id);
      const added=s.snapshot.slice(before.length).split('\n').map(x=>x.trim()).filter(Boolean);
      const highlighted=s.highlight.flatMap(([a,b])=>s.snapshot.split('\n').slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
      assert.deepEqual(highlighted,added,'highlighted changes '+s.id);
      snapshots[s.path]=s.snapshot;fs.writeFileSync(path.join(cwd,s.path),s.snapshot);
    }
    const lines=s.path&&snapshots[s.path]?snapshots[s.path].replace(/\n$/,'').split('\n'):[];
    for(const [a,b] of s.highlight)assert.ok(a>0&&a<=b&&b<=lines.length);
    const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>lines.slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
    assert.ok(expected.length>=1&&expected.length<=8,s.title);
    assert.deepEqual(lesson.lines.map(x=>x.code),expected,'mentor chips '+s.title);
    assert.ok(lesson.lines.every(x=>x.explanation.trim()&&x.explanation.split(/\s+/).length<=18));
  }
  assert.deepEqual([...created].sort(),p.files.slice().sort());
  for(const f of created){
    assert.equal(snapshots[f],src[f].text,f);
    assert.equal(src[f].text,fs.readFileSync(path.join(root,'project',f),'utf8'));
    assert.equal(src[f].text,fs.readFileSync(path.join(cwd,f),'utf8'));
  }
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
for(const e of d.edges)assert.ok(blocks.has(e.from)&&blocks.has(e.to)&&e.evidence.trim());
assert.equal(d.events.at(-2).kind,'result');assert.equal(d.events.at(-1).kind,'review');
assert.equal(p.result.id,counts.total-1);assert.equal(p.review.id,counts.total);
assert.equal(p.result.tests.total,counts.tests);assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('17 passed'));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.equal(new Set(p.review.items.map(x=>x.id)).size,p.review.items.length);
assert.ok(m[d.events.at(-1).id].review);
const runtime=path.join(root,'project');
const upstream=path.join(__dirname,'..','ai-d02-m01-document-corpus','project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtime,encoding:'utf8',...options});
const synced=run('uv',['sync','--locked','--python','3.12']);assert.equal(synced.status,0,synced.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','pdf-ingest');
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'ingestion-runtime-'));
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
try{
  const imported=run(exe,['-c','import corpus_benchmark.validate as module; print(module.__file__)'],{cwd:outside,env:cleanEnv});
  assert.equal(imported.status,0,imported.stderr);
  assert.equal(fs.realpathSync(imported.stdout.trim()),fs.realpathSync(path.join(upstream,'src','corpus_benchmark','validate.py')));
  const fixture=run(cli,['--fixture',path.join(runtime,'fixtures'),'--output','fixture-records.jsonl','--preview'],{cwd:outside,env:cleanEnv});
  assert.equal(fixture.status,0,fixture.stderr);
  assert.equal(fixture.stdout.trim(),p.result.examples[0].body);
  const readRows=f=>fs.readFileSync(path.join(outside,f),'utf8').trim().split('\n').map(JSON.parse);
  const fixtureRows=readRows('fixture-records.jsonl');
  assert.deepEqual(fixtureRows.map(r=>[r.page,r.page_label,r.status]),[[1,'i','text'],[2,'ii','text'],[3,'App-1','no_text'],[4,'App-2','image_only']]);
  assert.equal(fixtureRows.reduce((n,r)=>n+r.removed_edges.length,0),4);
  assert.ok(fixtureRows[1].cleaned_text.includes('DEMO HANDBOOK'));
  const tests=run(exe,['-m','pytest','-q',path.join(runtime,'tests')],{cwd:outside,env:cleanEnv});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('17 passed'));
  const fail=run(cli,['--fixture',path.join(runtime,'fixtures'),'--output','fixture-records.jsonl'],{cwd:outside,env:cleanEnv});
  assert.equal(fail.status,1);assert.ok(fail.stderr.startsWith('Error: '));
  assert.deepEqual(readRows('fixture-records.jsonl'),fixtureRows);
  if(process.argv.includes('--full')){
    const full=run(cli,['--corpus-project',upstream,'--output','records.jsonl'],{cwd:outside,env:cleanEnv});
    assert.equal(full.status,0,full.stderr);assert.equal(full.stdout.trim(),p.result.examples[1].body);
    const rows=readRows('records.jsonl');
    assert.equal(rows.length,366);assert.equal(new Set(rows.map(r=>r.file+':'+r.page)).size,366);
    assert.equal(rows.filter(r=>r.status==='text').length,366);
    assert.equal(rows.reduce((n,r)=>n+r.removed_edges.length,0),362);
    const index=new Map(rows.map(r=>[r.file+':'+r.page,r]));
    const normalize=t=>(t||'').toLowerCase().trim().split(/\s+/).join(' ');
    const labels=fs.readFileSync(path.join(upstream,'evals','qa.jsonl'),'utf8').trim().split('\n').map(JSON.parse);
    let gold=0;
    for(const label of labels)for(const evidence of label.gold){
      const row=index.get(evidence.file+':'+evidence.page);
      assert.ok(row&&normalize(row.raw_text).includes(normalize(evidence.anchor)));
      assert.ok(normalize(row.cleaned_text).includes(normalize(evidence.anchor)));
      gold++;
    }
    assert.equal(gold,30);
  }
}finally{fs.rmSync(outside,{recursive:true,force:true});}
assert.equal(fs.readFileSync(path.join(root,'index.html'),'utf8'),fs.readFileSync(path.join(__dirname,'../task-manager-api/index.html'),'utf8').replaceAll('Task Manager REST API',p.title));
const engine=fs.readFileSync(path.join(__dirname,'../assets/project-code-ide.js'),'utf8');
const playback=engine.slice(engine.indexOf('const PLAY_INTERVAL_MS='),engine.indexOf('stepSlider.max=replay.length;'));
let pending=null;
const context={step:0,replay:Array(counts.total),playTimer:null,playButton:{setAttribute(){},disabled:true},setInterval(fn,ms){assert.equal(ms,3000);pending=fn;return 1;},clearInterval(){pending=null;},setStep(n,fromPlayback){assert.equal(fromPlayback,true);context.step=n;if(n===context.replay.length)context.stopPlayback();else context.syncPlaybackButton();}};
vm.createContext(context);vm.runInContext(playback,context);
context.startPlayback();assert.equal(context.step,1);pending();assert.equal(context.step,2);context.stopPlayback();assert.equal(pending,null);
context.step=counts.total-1;context.startPlayback();assert.equal(context.step,counts.total);assert.equal(context.playTimer,null);
context.startPlayback();assert.equal(context.step,0);pending();assert.equal(context.step,1);context.stopPlayback();
require('./verify-terminal.cjs')(d.events);require('./verify-mentor.cjs')();
console.log('Verified 86 steps, 57 code/data changes, 27 commands, 9 source files, 17 pytest cases, real prior package reuse, fixture CLI'+(process.argv.includes('--full')?', full ingestion of 366 pages, 362 edge removals and 30 preserved gold references':'')+', mentor, terminal and Play.');
