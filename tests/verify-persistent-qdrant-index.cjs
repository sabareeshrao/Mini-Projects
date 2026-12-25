const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m05-persistent-qdrant-index';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:111,code:77,commands:32,files:7,tests:17};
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
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'qdrant-replay-'));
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
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtime,encoding:'utf8',...options});
const synced=run('uv',['sync','--locked','--python','3.12','--link-mode','copy','--reinstall']);assert.equal(synced.status,0,synced.stdout+synced.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','qdrant-index');
const native=run(exe,['-m','pytest','-q']);assert.equal(native.status,0,native.stdout+native.stderr);assert.match(native.stdout,/17 passed/);
const syntax=run('bash',['-n','scripts/service-cycle.sh']);assert.equal(syntax.status,0,syntax.stderr);
const scratchDb=fs.mkdtempSync(path.join(os.tmpdir(),'qdrant-index-check-'));
const model=path.resolve(runtime,'../../ai-d02-m04-local-text-embedding/project/model');
try{
 const args=['--path',scratchDb,'--fixture'];
 const seed=run(cli,['seed',...args]);assert.equal(seed.status,0,seed.stdout+seed.stderr);
 const actual=JSON.parse(seed.stdout);assert.deepEqual(actual,JSON.parse(p.result.examples[0].body));
 const read=run(cli,['inspect',...args]);assert.equal(read.status,0,read.stdout+read.stderr);
 const stored=JSON.parse(read.stdout);assert.equal(stored.point_count,3);assert.equal(stored.sample.node_id,actual.sample.node_id);
 const lookup=run(cli,['lookup',...args]);assert.equal(lookup.status,0,lookup.stdout+lookup.stderr);
 const found=JSON.parse(lookup.stdout);assert.equal(found.node_id,actual.sample.node_id);assert.equal(found.page,1);assert.ok(Math.abs(found.score-1)<1e-6);
 const repeat=run(cli,['seed',...args]);assert.equal(repeat.status,0,repeat.stdout+repeat.stderr);assert.equal(JSON.parse(repeat.stdout).point_count,3);
 const reject=run(cli,['inspect','--path',scratchDb,'--model-dir',model]);assert.equal(reject.status,1,reject.stdout+reject.stderr);assert.equal(reject.stderr.trim(),p.result.examples[3].body);
 if(process.argv.includes('--model')||process.argv.includes('--docker')){
   const realArgs=['--path',scratchDb,'--collection','documents_bge','--model-dir',model];
   const real=run(cli,['seed',...realArgs]);assert.equal(real.status,0,real.stdout+real.stderr);
   const observed=JSON.parse(real.stdout);assert.deepEqual(observed,JSON.parse(p.result.examples[1].body));
   const hit=run(cli,['lookup',...realArgs]);assert.equal(hit.status,0,hit.stdout+hit.stderr);
   const a=JSON.parse(hit.stdout),b=JSON.parse(p.result.examples[2].body);
   assert.ok(Math.abs(a.score-b.score)<0.002);delete a.score;delete b.score;assert.deepEqual(a,b);
   const refusal=run(cli,['seed','--path',scratchDb,'--collection','documents_bge','--fixture']);assert.equal(refusal.status,1);assert.equal(refusal.stderr.trim(),p.result.examples[3].body);
   const retained=run(cli,['inspect',...realArgs]);assert.equal(retained.status,0,retained.stdout+retained.stderr);assert.equal(JSON.parse(retained.stdout).point_count,3);
 }
}finally{fs.rmSync(scratchDb,{recursive:true,force:true});}
if(process.argv.includes('--docker')){
 const live=run('bash',['scripts/service-cycle.sh'],{timeout:420000,maxBuffer:10*1024*1024,env:{...process.env,MODEL_DIR:model}});process.stdout.write(live.stdout||'');process.stderr.write(live.stderr||'');
 assert.equal(live.status,0,live.error?.message||'Qdrant service cycle failed');
 for(let i=1;i<=7;i++)assert.match(live.stdout,new RegExp('^PASS '+i+':','m'));
 assert.match(live.stdout,/7 real Qdrant service lifecycle checkpoints passed/);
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
console.log('Verified 111 guided steps, 77 code changes, 32 commands, 7 source files, 17 actual Qdrant disk-mode tests, CLI process reopen and model refusal, mentor, terminal and Play'+(process.argv.includes('--docker')?', real BGE and 7 real Docker Qdrant checks':process.argv.includes('--model')?', actual local BGE CPU seed and lookup':'')+'.');
