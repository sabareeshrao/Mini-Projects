const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m08-bm25-keyword-retriever';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:80,code:50,commands:28,files:7,tests:23};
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('23 passed'));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.equal(new Set(p.review.items.map(x=>x.id)).size,p.review.items.length);
assert.ok(m[d.events.at(-1).id].review);
const crypto=require('node:crypto');
const runtime=path.join(root,'project');
const corpus=path.resolve(runtime,'../../ai-d02-m01-document-corpus/project');
const model=path.resolve(runtime,'../../ai-d02-m04-local-text-embedding/project/model');
const baseline=path.resolve(runtime,'../../ai-d02-m07-chunk-size-benchmark/project/results/full-benchmark.json');
const labelFile=path.join(corpus,'evals/qa.jsonl'), manifestFile=path.join(corpus,'data/corpus.json');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const labels=fs.readFileSync(labelFile,'utf8').trim().split('\n').map(JSON.parse).filter(q=>q.kind==='single');
const docs=JSON.parse(fs.readFileSync(manifestFile,'utf8'));
const dense=JSON.parse(fs.readFileSync(baseline,'utf8'));
const previous=dense.configs.find(c=>c.chunk_size===256);
const reportPath=path.join(runtime,'results/full-corpus.json');
const report=JSON.parse(fs.readFileSync(reportPath,'utf8'));
const fixture=JSON.parse(fs.readFileSync(path.join(runtime,'results/fixture-comparison.json'),'utf8'));
const summary=r=>Object.fromEntries(Object.entries(r).filter(([k])=>k!=='questions'));
function verifyReport(r){
 assert.equal(r.schema,'d02-m08-v1');
 assert.equal(r.policy,'en-stopwords-lower-no-stem-compound-v1');
 assert.equal(r.baseline_sha256,sha(baseline));
 assert.deepEqual(r.fingerprint,{manifest_sha256:sha(manifestFile),labels_sha256:sha(labelFile)});
 assert.equal(r.model_id,dense.model_id);
 assert.equal(r.page_count,docs.reduce((s,d)=>s+d.pages,0));
 assert.equal(r.chunk_size,256);assert.equal(r.target_overlap,32);
 assert.equal(r.point_count,previous.point_count);assert.equal(r.point_count,1146);
 assert.equal(r.query_count,labels.length);assert.equal(r.k,5);
 assert.match(r.ids_sha256,/^[0-9a-f]{64}$/);
 assert.equal(r.questions.length,20);
 let sparseHits=0,denseHits=0;
 for(const [i,row] of r.questions.entries()){
   const gold=labels[i].gold[0]; assert.equal(row.id,labels[i].id);
   assert.deepEqual(row.gold,{file:gold.file,page:gold.page});
   assert.deepEqual(row.dense,previous.questions[i].retrieved);
   for(const type of ['lexical','dense']){
     const hits=row[type]; assert.ok(hits.length<=5);
     assert.equal(new Set(hits.map(h=>h.node_id)).size,hits.length);
     for(const [j,h] of hits.entries()){
       assert.equal(h.rank,j+1);assert.match(h.node_id,/^[0-9a-f]{64}$/);
       assert.ok(docs.some(d=>d.file===h.file&&h.page>=1&&h.page<=d.pages));
       assert.ok(Number.isFinite(h.score));
       if(type==='lexical'){
         assert.ok(h.score>0);assert.match(h.point_id,/^[0-9a-f-]{36}$/);
       }
       if(j>0){
         assert.ok(hits[j-1].score>=h.score);
         if(type==='lexical'&&hits[j-1].score===h.score)assert.ok(hits[j-1].point_id<h.point_id);
       }
     }
     assert.equal(row[type+'_hit'],hits.some(h=>h.file===gold.file&&h.page===gold.page));
   }
   sparseHits+=Number(row.lexical_hit);denseHits+=Number(row.dense_hit);
 }
 assert.deepEqual(r.hit_rate_at_5,{lexical:sparseHits/20,dense:denseHits/20});
 assert.equal(r.hit_rate_at_5.dense,previous.hit_rate_at_5);
}
function verifyFixture(f){
 assert.equal(f.model_id,dense.model_id);
 assert.equal(new Set(f.point_ids).size,4);
 assert.deepEqual(f.queries.map(q=>q.question),['ERR-42','Northstar','TLS','speedy lookups']);
 for(const q of f.queries){
   for(const type of ['lexical','dense']){
     assert.ok(q[type].length<=3);
     for(const [i,h] of q[type].entries()){
       assert.equal(h.rank,i+1);assert.ok(f.point_ids.includes(h.point_id));
       assert.equal(h.file,'demo.pdf');assert.ok(Number.isFinite(h.score));
       assert.ok(h.page>=1&&h.page<=4);
     }
   }
 }
 assert.deepEqual(f.queries[0].lexical.map(h=>h.page),[1]);
 assert.deepEqual(f.queries[1].lexical.map(h=>h.page).sort(),[1,2]);
 assert.deepEqual(f.queries[2].lexical.map(h=>h.page),[1]);
 assert.deepEqual(f.queries[3].lexical,[]);
 assert.equal(f.queries[3].dense[0].page,3);
}
verifyReport(report);verifyFixture(fixture);
assert.deepEqual(summary(report),JSON.parse(p.result.examples[3].body));
const compact=f=>f.queries.map(q=>({question:q.question,lexical:q.lexical.map(({page,score})=>({page,score})),dense:q.dense.map(({page,score})=>({page,score}))}));
assert.deepEqual(compact(fixture),JSON.parse(p.result.examples[1].body));
const run=(c,a,options={})=>spawnSync(c,a,{cwd:runtime,encoding:'utf8',...options});
const sync=run('uv',['sync','--locked','--python','3.12','--link-mode','copy']);assert.equal(sync.status,0,sync.stdout+sync.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','keyword-search');
const native=run(exe,['-m','pytest','-q']);assert.equal(native.status,0,native.stdout+native.stderr);assert.match(native.stdout,/23 passed/);
const exact=run(cli,['fixture','ERR-42','--k','3']);assert.equal(exact.status,0,exact.stderr);
const found=JSON.parse(exact.stdout);const recorded=JSON.parse(p.result.examples[0].body);
assert.equal(found.hits[0].page,1);assert.equal(found.hits[0].point_id,recorded.hits[0].point_id);
assert.equal(found.hits[0].node_id,recorded.hits[0].node_id);assert.ok(Math.abs(found.hits[0].score-recorded.hits[0].score)<1e-5);
const missing=run(cli,['fixture','speedy lookups']);assert.equal(missing.status,0,missing.stderr);assert.deepEqual(JSON.parse(missing.stdout),JSON.parse(p.result.examples[2].body));
const bad=run(cli,['fixture','TLS','--k','0']);assert.equal(bad.status,1);assert.equal(bad.stderr.trim(),p.result.examples[4].body);
const rejected=run(cli,['compare-corpus','--corpus-project',corpus,'--dense-report',baseline,'--output',reportPath]);assert.equal(rejected.status,1);assert.match(rejected.stderr,/Output already exists/);
if(process.argv.includes('--full')){
  const actual=run(cli,['compare-fixture','--model-dir',model],{timeout:180000});
  assert.equal(actual.status,0,actual.stderr);const f=JSON.parse(actual.stdout);verifyFixture(f);
  assert.deepEqual(f.point_ids,fixture.point_ids);
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'keyword-search-'));
  try{
   const output=path.join(tmp,'report.json');
   const rerun=run(cli,['compare-corpus','--corpus-project',corpus,'--dense-report',baseline,'--output',output],{timeout:300000});
   assert.equal(rerun.status,0,rerun.error?.message||rerun.stderr);
   const observed=JSON.parse(fs.readFileSync(output,'utf8'));verifyReport(observed);
   assert.deepEqual(summary(observed),summary(report));
   assert.deepEqual(observed.questions.map(r=>[r.id,r.lexical_hit]),report.questions.map(r=>[r.id,r.lexical_hit]));
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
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
console.log('Verified 80 guided steps, 50 code blocks, 28 commands, 7 source files, 23 tests, actual fixture, all 40 paired gold outcomes, terminal, mentor and Play'+(process.argv.includes('--full')?', full actual comparison rerun':'')+'.');
