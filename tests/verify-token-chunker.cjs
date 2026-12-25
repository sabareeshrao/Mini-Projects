const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m03-token-based-document-chunker';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:79,code:54,commands:23,files:7,tests:20};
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
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'chunker-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('20 passed'));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.equal(new Set(p.review.items.map(x=>x.id)).size,p.review.items.length);
assert.ok(m[d.events.at(-1).id].review);
const runtime=path.join(root,'project');
const upstream=path.join(__dirname,'..','ai-d02-m01-document-corpus','project');
const ingestion=path.join(__dirname,'..','ai-d02-m02-page-aware-pdf-ingestion','project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtime,encoding:'utf8',...options});
const synced=run('uv',['sync','--locked','--python','3.12','--link-mode','copy','--reinstall']);assert.equal(synced.status,0,synced.stdout+synced.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','document-chunker'),pdf=path.join(runtime,'.venv','bin','pdf-ingest');
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'chunker-runtime-'));
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
try{
  const opts={cwd:outside,env:cleanEnv};
  const imported=run(exe,['-c','import page_ingest.records as module; print(module.__file__)'],opts);
  assert.equal(imported.status,0,imported.stderr);
  assert.equal(fs.realpathSync(imported.stdout.trim()),fs.realpathSync(path.join(ingestion,'src','page_ingest','records.py')));
  const readRows=f=>fs.readFileSync(path.join(outside,f),'utf8').trim().split('\n').map(JSON.parse);
  for(const [i,size,n,max] of [[0,256,7,228],[1,512,4,468],[2,1024,2,935]]){
    const f='fixture-'+size+'.jsonl';
    const res=run(cli,['--fixture','--size',String(size),'--output',f],opts);
    assert.equal(res.status,0,res.stdout+res.stderr);
    assert.equal(res.stdout.trim(),p.result.examples[i].body);
    const rows=readRows(f);
    assert.equal(rows.length,n);assert.equal(Math.max(...rows.map(x=>x.tokens)),max);
    assert.ok(rows.every(x=>x.file==='demo.pdf'&&x.page===1&&x.page_label==='i'&&x.target_overlap===size/8&&x.size===size));
    assert.equal(new Set(rows.map(x=>x.node_id)).size,n);
    if(size===256)assert.ok(rows[0].text.includes('The emergency recovery key is stored in the blue cabinet.')&&rows[1].text.includes('The emergency recovery key is stored in the blue cabinet.'));
  }
  const tests=run(exe,['-m','pytest','-q',path.join(runtime,'tests')],opts);
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('20 passed'));
  const extracted=run(pdf,['--fixture',path.join(ingestion,'fixtures'),'--output','pages.jsonl'],opts);
  assert.equal(extracted.status,0,extracted.stdout+extracted.stderr);
  const split=run(cli,['--pages','pages.jsonl','--size','256','--output','handbook-chunks.jsonl'],opts);
  assert.equal(split.status,0,split.stdout+split.stderr);
  assert.deepEqual(readRows('handbook-chunks.jsonl').map(x=>[x.file,x.page,x.page_label]),[['handbook.pdf',1,'i'],['handbook.pdf',2,'ii']]);
  const saved=fs.readFileSync(path.join(outside,'fixture-256.jsonl'),'utf8');
  const fail=run(cli,['--fixture','--size','256','--output','fixture-256.jsonl'],opts);
  assert.equal(fail.status,1);assert.ok(fail.stderr.startsWith('Error: '));
  assert.equal(fs.readFileSync(path.join(outside,'fixture-256.jsonl'),'utf8'),saved);
  if(process.argv.includes('--full')){
    const audit=run(exe,['-m','document_chunker.audit',upstream],opts);
    assert.equal(audit.status,0,audit.stdout+audit.stderr);
    assert.equal(audit.stdout.trim(),p.result.examples[3].body);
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
console.log('Verified 79 guided steps, 54 code changes, 23 commands, 7 source files, 20 pytest cases, 3 real token settings and D02-M02 integration'+(process.argv.includes('--full')?', full 366-page corpus audit with 30/30 intact gold references at all three settings':'')+', mentor, terminal and Play.');
