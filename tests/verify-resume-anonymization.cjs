const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
global.window = globalThis;
const name = 'ai-d05-m02-resume-anonymization';
const root = path.join(__dirname, '..', name);
const runtime = path.join(root, 'project');
for (const f of ['data','project-data','mentor-data','source-01']) require(path.join(root,f+'.js'));
const p=MINI_PROJECT, d=MINI_REPLAY_DATA, m=MINI_MENTOR, src=MINI_SOURCE_PARTS;
assert.equal(p.projectId,name);
assert.equal(d.replayVersion,2);
assert.equal(p.intro.id,0);
assert.equal(p.intro.overview.flow.length,4);
assert.ok(p.intro.overview.metadata.some(x=>x[1]==='Python 3.12'));
assert.equal(d.events.length,84);
assert.equal(p.steps.length,82);
assert.equal(Object.keys(m).length,85);
assert.equal(new Set(Object.values(m).map(x=>x.interview.question)).size,85);
assert.ok(Object.values(m).every(x=>x.interview.question.endsWith('?')&&x.interview.answer.trim()&&x.interview.answer.split(/\s+/).length<=30));
const blocks=new Map(Object.values(d.manifest).flatMap(f=>f.blocks.map(b=>[b.id,b])));
assert.equal(blocks.size,60);
assert.equal(d.events.filter(e=>e.kind==='block').length,60);
assert.equal(d.events.filter(e=>e.kind==='file').length,7);
assert.equal(p.steps.filter(s=>s.command).length,22);
assert.deepEqual(new Set(d.phases.flatMap(x=>x.ids)),new Set(blocks.keys()));
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'privacy-replay-'));
const created=new Set(), snapshots={};
let cwd=scratch;
try {
  for (const [i,s] of p.steps.entries()) {
    const e=d.events[i], lesson=m[e.id];
    assert.equal(s.id,i+1);
    assert.equal(s.eventId,e.id);
    assert.equal(lesson.title,s.title);
    for(const k of ['path','snapshot','command','output']) assert.equal(s[k],e[k]);
    assert.ok(s.check.trim()&&s.links.every(x=>x>0&&x<s.id));
    assert.ok(lesson.overview.split(/\s+/).length>=18&&lesson.overview.split(/\s+/).length<=36,s.title);
    if(e.kind==='setup'||e.kind==='file'){
      assert.equal(e.blockId,null);
      assert.ok(s.command&&s.output);
      if(s.command.startsWith('mkdir -p ')) fs.mkdirSync(path.join(cwd,s.command.slice(9)),{recursive:true});
      if(s.command.startsWith('cd ')){cwd=path.join(cwd,s.command.slice(3));assert.ok(fs.statSync(cwd).isDirectory());}
      if(e.kind==='file'){
        assert.equal(s.command,'touch '+s.path);assert.ok(!created.has(s.path));
        fs.writeFileSync(path.join(cwd,s.path),'',{flag:'wx'});
        created.add(s.path);snapshots[s.path]='';assert.equal(s.snapshot,'');
      }
    }else{
      assert.equal(e.kind,'block');assert.ok(created.has(s.path)&&blocks.has(e.blockId));
      const before=snapshots[s.path];assert.ok(s.snapshot.startsWith(before),s.title);
      const added=s.snapshot.slice(before.length).split('\n').map(x=>x.trim()).filter(Boolean);
      const highlighted=s.highlight.flatMap(([a,b])=>s.snapshot.split('\n').slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
      assert.deepEqual(highlighted,added,s.title);
      snapshots[s.path]=s.snapshot;fs.writeFileSync(path.join(cwd,s.path),s.snapshot);
    }
    const lines=s.path&&snapshots[s.path]?snapshots[s.path].replace(/\n$/,'').split('\n'):[];
    for(const [a,b] of s.highlight)assert.ok(a>0&&a<=b&&b<=lines.length);
    const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>lines.slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
    assert.ok(expected.length>=1&&expected.length<=8,s.title);
    assert.deepEqual(lesson.lines.map(x=>x.code),expected,s.title);
    assert.ok(lesson.lines.every(x=>x.explanation.trim()&&x.explanation.split(/\s+/).length<=18));
  }
  assert.deepEqual([...created].sort(),p.files.slice().sort());
  for(const file of created){
    assert.equal(snapshots[file],src[file].text,file);
    assert.equal(src[file].text,fs.readFileSync(path.join(runtime,file),'utf8'));
    assert.equal(src[file].text,fs.readFileSync(path.join(cwd,file),'utf8'));
  }
}finally{fs.rmSync(scratch,{recursive:true,force:true});}
for(const e of d.edges)assert.ok(blocks.has(e.from)&&blocks.has(e.to)&&e.evidence.trim());
assert.equal(d.events.at(-2).kind,'result');assert.equal(d.events.at(-1).kind,'review');
assert.equal(p.result.id,83);assert.equal(p.review.id,84);
assert.equal(p.result.examples.length,3);assert.equal(p.result.tests.total,41);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('41 passed'));
assert.equal(p.review.items.length,13);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,13);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=82));

const run=(command,args,options={})=>spawnSync(command,args,{cwd:runtime,encoding:'utf8',...options});
const sync=run('uv',['sync','--locked','--python','3.12']);
assert.equal(sync.status,0,sync.stderr);
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'privacy-runtime-'));
const env={...process.env};delete env.PYTHONPATH;
env.PATH=path.join(runtime,'.venv/bin')+path.delimiter+env.PATH;
const cli=path.join(runtime,'.venv/bin/resume-privacy'), python=path.join(runtime,'.venv/bin/python');
try{
  for(const [i,format] of ['pdf','docx','blocked'].entries()){
    const example=p.result.examples[i], actual=run(cli,['demo',format],{cwd:outside,env});
    assert.equal(actual.status,format==='blocked'?1:0);
    assert.equal(example.body,actual.stdout.trim());
    assert.equal(example.status,'Exit '+actual.status);
    assert.equal(p.steps[example.step-1].command,example.url);
    assert.ok(actual.stderr.includes('Local preview status:'));
    const value=JSON.parse(actual.stdout);
    assert.equal(value.status,format==='blocked'?'blocked':'review_required');
    assert.deepEqual(Object.keys(value),['status','evidence']);
    assert.ok(!/Avery|555-0100|Fiction Lane|2019|\bshe\b/i.test(actual.stdout+actual.stderr));
  }
  const tests=run(python,['-m','pytest','-q',path.join(runtime,'tests')],{cwd:outside,env});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('41 passed'));
  console.log('Verified 41 pytest cases, installed CLI, actual D05-M01 dependency, 84-step exact replay.');
}finally{fs.rmSync(outside,{recursive:true,force:true});}
