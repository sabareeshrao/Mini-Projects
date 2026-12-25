const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m07-chunk-size-benchmark';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:79,code:51,commands:26,files:8,tests:17};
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
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'benchmark-replay-'));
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
const crypto=require('node:crypto');
const runtime=path.join(root,'project');
const corpus=path.resolve(runtime,'../../ai-d02-m01-document-corpus/project');
const model=path.resolve(runtime,'../../ai-d02-m04-local-text-embedding/project/model');
const file=path.join(runtime,'results/full-benchmark.json');
const labelFile=path.join(corpus,'evals/qa.jsonl'), manifestFile=path.join(corpus,'data/corpus.json');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const labels=fs.readFileSync(labelFile,'utf8').trim().split('\n').map(JSON.parse).filter(q=>q.kind==='single');
const docs=JSON.parse(fs.readFileSync(manifestFile,'utf8'));
const expected=JSON.parse(fs.readFileSync(file,'utf8'));
const limit=5, sizes=[256,512,1024];
const summaryKeys=['chunk_size','target_overlap','point_count','multi_window_chunks','hit_count','question_count','hit_rate_at_5'];
const summarize=r=>({configs:r.configs.map(c=>Object.fromEntries(summaryKeys.map(k=>[k,c[k]]))),winning_sizes:r.winning_sizes});
function verifyReport(report){
 assert.equal(report.schema,'d02-m07-v1');
 assert.deepEqual(report.fingerprint,{manifest_sha256:sha(manifestFile),labels_sha256:sha(labelFile)});
 assert.equal(report.page_count,docs.reduce((n,d)=>n+d.pages,0));assert.equal(report.page_count,366);
 assert.equal(labels.length,20);assert.deepEqual(report.query_ids,labels.map(q=>q.id));
 assert.equal(report.k,limit);assert.equal(report.dimensions,384);
 assert.equal(report.model_id,'BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1:nonoverlap-window480-unit-mean-v1');
 assert.deepEqual(report.configs.map(c=>c.chunk_size),sizes);
 for(const config of report.configs){
  assert.equal(config.target_overlap,config.chunk_size/8);
  assert.ok(Number.isInteger(config.point_count)&&config.point_count>0);
  assert.ok(Number.isInteger(config.multi_window_chunks)&&config.multi_window_chunks>=0&&config.multi_window_chunks<=config.point_count);
  assert.equal(config.question_count,20);assert.deepEqual(config.questions.map(q=>q.id),report.query_ids);
  let hits=0;
  for(const [i,row] of config.questions.entries()){
    const gold=labels[i].gold[0];assert.deepEqual(row.gold,{file:gold.file,page:gold.page});
    assert.equal(row.retrieved.length,limit);
    assert.equal(new Set(row.retrieved.map(h=>h.node_id)).size,limit);
    assert.deepEqual(row.retrieved.map(h=>h.rank),[1,2,3,4,5]);
    for(const [j,h] of row.retrieved.entries()){
      assert.ok(docs.some(d=>d.file===h.file&&Number.isInteger(h.page)&&h.page>=1&&h.page<=d.pages));
      assert.match(h.node_id,/^[0-9a-f]{64}$/);assert.ok(Number.isFinite(h.score)&&Math.abs(h.score)<=1.000001);
      if(j>0)assert.ok(row.retrieved[j-1].score>=h.score);
    }
    const independentlyHit=row.retrieved.some(h=>h.file===gold.file&&h.page===gold.page);
    assert.equal(row.hit,independentlyHit);hits+=Number(independentlyHit);
  }
  assert.equal(config.hit_count,hits);assert.equal(config.hit_rate_at_5,hits/20);
 }
 const max=Math.max(...report.configs.map(c=>c.hit_count));
 assert.deepEqual(report.winning_sizes,report.configs.filter(c=>c.hit_count===max).map(c=>c.chunk_size));
}
verifyReport(expected);
assert.deepEqual(summarize(expected),JSON.parse(p.result.examples[0].body));
const sample=JSON.parse(p.result.examples[1].body);
for(const config of expected.configs){const row=sample[String(config.chunk_size)];assert.deepEqual(row,config.questions.find(q=>q.id===row.id));}
const run=(command,args,options={})=>spawnSync(command,args,{cwd:runtime,encoding:'utf8',...options});
const sync=run('uv',['sync','--locked','--python','3.12','--link-mode','copy']);assert.equal(sync.status,0,sync.stdout+sync.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','chunk-benchmark');
const native=run(exe,['-m','pytest','-q']);assert.equal(native.status,0,native.stdout+native.stderr);assert.match(native.stdout,/17 passed/);
const rejected=run(cli,['--corpus-project',corpus,'--model-dir',model,'--output',file]);assert.equal(rejected.status,1);assert.equal(rejected.stderr.trim(),p.result.examples[2].body);
if(process.argv.includes('--full')){
 const folder=fs.mkdtempSync(path.join(os.tmpdir(),'chunk-benchmark-run-'));
 try{
  const output=path.join(folder,'actual.json');
  const repeat=run(cli,['--corpus-project',corpus,'--model-dir',model,'--output',output],{timeout:25*60*1000,maxBuffer:10*1024*1024});
  process.stdout.write(repeat.stdout||'');process.stderr.write(repeat.stderr||'');
  assert.equal(repeat.status,0,repeat.error?.message||'Full benchmark failed');
  const observed=JSON.parse(fs.readFileSync(output,'utf8'));verifyReport(observed);
  assert.deepEqual(summarize(observed),summarize(expected));
  for(let i=0;i<sizes.length;i++)assert.deepEqual(observed.configs[i].questions.map(q=>[q.id,q.hit]),expected.configs[i].questions.map(q=>[q.id,q.hit]));
 }finally{fs.rmSync(folder,{recursive:true,force:true});}
}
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
console.log('Verified 79 guided steps, 51 code changes, 26 commands, 8 source files, 17 native cases, all 60 recorded gold-page outcomes, input fingerprints and winner arithmetic, mentor, terminal and Play'+(process.argv.includes('--full')?', full BGE/Qdrant corpus rerun':'')+'.');
