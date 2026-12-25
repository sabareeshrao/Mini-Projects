const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict'), vm = require('node:vm');
const { spawnSync } = require('node:child_process');
global.window = globalThis;
const name = 'ai-d02-m04-local-text-embedding';
const root = path.join(__dirname, '..', name);
for (const file of ['data','project-data','mentor-data','source-01']) require(path.join(root,file+'.js'));
const p = MINI_PROJECT, d = MINI_REPLAY_DATA, m = MINI_MENTOR, src = MINI_SOURCE_PARTS;
const counts = {total:97,code:65,commands:30,files:11,tests:22};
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
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'embedding-replay-'));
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
assert.ok(p.steps[p.result.tests.step-1].output.includes('22 passed'));
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=counts.total-2));
assert.equal(new Set(p.review.items.map(x=>x.id)).size,p.review.items.length);
assert.ok(m[d.events.at(-1).id].review);
const runtime=path.join(root,'project');
const upstream=path.join(__dirname,'..','ai-d02-m03-token-based-document-chunker','project');
const run=(cmd,args,options={})=>spawnSync(cmd,args,{cwd:runtime,encoding:'utf8',...options});
const synced=run('uv',['sync','--locked','--python','3.12','--link-mode','copy','--reinstall']);assert.equal(synced.status,0,synced.stdout+synced.stderr);
const exe=path.join(runtime,'.venv','bin','python'),cli=path.join(runtime,'.venv','bin','text-embedding'),chunker=path.join(runtime,'.venv','bin','document-chunker');
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'embedding-runtime-'));
const cleanEnv={...process.env};delete cleanEnv.PYTHONPATH;
try{
  const opts={cwd:outside,env:cleanEnv};
  const imported=run(exe,['-c','import document_chunker.chunk as module; print(module.__file__)'],opts);
  assert.equal(imported.status,0,imported.stdout+imported.stderr);
  assert.equal(fs.realpathSync(imported.stdout.trim()),fs.realpathSync(path.join(upstream,'src','document_chunker','chunk.py')));
  const fixture=run(cli,['--fixture'],opts);
  assert.equal(fixture.status,0,fixture.stdout+fixture.stderr);
  assert.equal(fixture.stdout.trim(),p.result.examples[0].body);
  const unknown=run(cli,['--fixture','--query','unknown'],opts);
  assert.equal(unknown.status,1);assert.equal(unknown.stderr.trim(),'Error: Fixture supports only the known sample inputs.');
  const tests=run(exe,['-m','pytest','-q',path.join(runtime,'tests','test_embedding.py')],opts);
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('18 passed'));
  const chunks=run(chunker,['--fixture','--size','256','--output','chunks.jsonl'],opts);
  assert.equal(chunks.status,0,chunks.stdout+chunks.stderr);
  const rows=fs.readFileSync(path.join(outside,'chunks.jsonl'),'utf8').trim().split('\n').map(JSON.parse);
  assert.equal(rows.length,7);
  if(process.argv.includes('--full')){
    const model=path.join(runtime,'model');
    const real=run(cli,['--model-dir',model],opts);
    assert.equal(real.status,0,real.stdout+real.stderr);
    const expected=p.result.examples[1].body.split('\n'),actual=real.stdout.trim().split('\n');
    assert.deepEqual(actual.slice(0,3),expected.slice(0,3));
    assert.equal(actual.length,6);
    for(let i=3;i<6;i++){
      const a=actual[i].match(/^(\d+)\. ([-\d.]+) (.*)$/),e=expected[i].match(/^(\d+)\. ([-\d.]+) (.*)$/);
      assert.ok(a&&e);assert.equal(a[1],e[1]);assert.equal(a[3],e[3]);
      assert.ok(Math.abs(Number(a[2])-Number(e[2]))<0.002,'real score differs beyond tolerance');
    }
    const custom=run(cli,['--model-dir',model,'--chunks','chunks.jsonl','--query','where is the emergency recovery key stored'],opts);
    assert.equal(custom.status,0,custom.stdout+custom.stderr);
    const lines=custom.stdout.trim().split('\n');assert.equal(lines.length,10);
    assert.equal(lines[1],'Dimensions: 384');
    assert.ok(lines[3].includes('demo.pdf p.1')&&lines[3].includes('The emergency recovery key is stored in the blue cabinet.'));
    assert.ok(rows.some(c=>lines[3].endsWith(c.text)));
    const live=run(exe,['-m','pytest','-q',path.join(runtime,'tests','test_embedding.py'),path.join(runtime,'tests','live_model.py')],{...opts,env:{...cleanEnv,BGE_MODEL_DIR:model}});
    assert.equal(live.status,0,live.stdout+live.stderr);assert.ok(live.stdout.includes('22 passed'));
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
console.log('Verified 97 guided steps, 65 code changes, 30 commands, 11 source files, 18 deterministic pytest cases, real D02-M03 chunker, exact geometry fixture'+(process.argv.includes('--full')?', 4 actual BGE model tests, 384 dimensions, semantic rank and prior JSONL integration':'')+', mentor, terminal and Play.');
