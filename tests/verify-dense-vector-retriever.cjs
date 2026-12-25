const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m06-dense-vector-retriever';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:76,code:44,commands:30,files:6,tests:23};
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
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'dense-retrieval-replay-'));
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
const runtime=path.join(root,'project');
const run=(command,args,options={})=>spawnSync(command,args,{cwd:runtime,encoding:'utf8',...options});
const sync=run('uv',['sync','--locked','--python','3.12','--link-mode','copy']);assert.equal(sync.status,0,sync.stdout+sync.stderr);
const bin=name=>path.join(runtime,'.venv','bin',name);
const native=run(bin('python'),['-m','pytest','-q']);assert.equal(native.status,0,native.stdout+native.stderr);assert.match(native.stdout,/23 passed/);
const db=fs.mkdtempSync(path.join(os.tmpdir(),'dense-retrieval-db-'));
const call=(name,args)=>{const r=run(bin(name),args);assert.equal(r.status,0,r.stdout+r.stderr);return JSON.parse(r.stdout);};
const reject=(args,index)=>{const r=run(bin('dense-retrieve'),args);assert.equal(r.status,1,r.stdout+r.stderr);assert.equal(r.stderr.trim(),p.result.examples[index].body);};
const compare=(actual,index)=>{
  const expected=JSON.parse(p.result.examples[index].body);
  assert.equal(actual.hits.length,expected.hits.length);
  for(let i=0;i<actual.hits.length;i++){
    assert.ok(Math.abs(actual.hits[i].score-expected.hits[i].score)<0.002);
    delete actual.hits[i].score;delete expected.hits[i].score;
  }
  assert.deepEqual(actual,expected);
};
try{
 const fixture=['--path',db,'--fixture'];
 assert.equal(call('qdrant-index',['seed',...fixture]).point_count,3);
 const question='fast database lookups';
 compare(call('dense-retrieve',[question,...fixture,'--k','2']),0);
 const full=call('dense-retrieve',[question,...fixture,'--k','50']);assert.deepEqual(full.hits.map(x=>x.page),[1,2,3]);
 reject([question,...fixture,'--k','0'],4);
 const empty=run(bin('python'),['-c','from qdrant_client import QdrantClient; from qdrant_document_index.index import Contract,DocumentIndex; from local_text_embedding.fixture import FIXTURE_ID; import sys; c=QdrantClient(path=sys.argv[1]); DocumentIndex(c,"empty",Contract(FIXTURE_ID,3),create=True); c.close()',db]);assert.equal(empty.status,0,empty.stdout+empty.stderr);
 compare(call('dense-retrieve',[question,...fixture,'--collection','empty','--k','3']),3);
 if(process.argv.includes('--model')){
  const model=path.resolve(runtime,'../../ai-d02-m04-local-text-embedding/project/model');
  const real=['--path',db,'--collection','documents_bge','--model-dir',model];
  const seeded=call('qdrant-index',['seed',...real]);assert.equal(seeded.point_count,3);assert.equal(seeded.dimensions,384);
  for(const i of [1,2]){
    const expected=JSON.parse(p.result.examples[i].body);
    const actual=call('dense-retrieve',[expected.question,...real,'--k','2']);
    assert.equal(actual.hits[0].file,'demo.pdf');assert.equal(actual.hits[0].page,1);assert.equal(actual.hits[0].rank,1);
    compare(actual,i);
  }
  reject([question,...fixture,'--collection','documents_bge','--k','2'],5);
  assert.equal(call('qdrant-index',['inspect',...real]).point_count,3);
 }
}finally{fs.rmSync(db,{recursive:true,force:true});}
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
console.log('Verified 76 guided steps, 44 code changes, 30 commands, 6 source files, 23 actual regression cases, ranked fixture, empty/limit guards, mentor, terminal and Play'+(process.argv.includes('--model')?', actual BGE exact-wording/paraphrase gold page and model mismatch':'')+'.');
