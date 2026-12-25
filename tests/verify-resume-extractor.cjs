const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
global.window = globalThis;
const name = 'ai-d05-m01-resume-dataset-extractor';
const root = path.join(__dirname, '..', name);
const runtime = path.join(root, 'project');
for (const f of ['data','project-data','mentor-data','source-01']) require(path.join(root,f+'.js'));
const p=MINI_PROJECT, d=MINI_REPLAY_DATA, m=MINI_MENTOR, src=MINI_SOURCE_PARTS;
assert.equal(p.projectId,name);
assert.equal(d.replayVersion,2);
assert.equal(p.intro.id,0);
assert.equal(p.intro.overview.flow.length,4);
assert.ok(p.intro.overview.metadata.some(x=>x[1]==='Python 3.12'));
assert.equal(d.events.length,108);
assert.equal(p.steps.length,106);
assert.equal(Object.keys(m).length,109);
assert.equal(new Set(Object.values(m).map(x=>x.interview.question)).size,109);
assert.ok(Object.values(m).every(x=>x.interview.question.endsWith('?')&&x.interview.answer.trim()&&x.interview.answer.split(/\s+/).length<=30));
const blocks=new Map(Object.values(d.manifest).flatMap(f=>f.blocks.map(b=>[b.id,b])));
assert.equal(blocks.size,73);
assert.equal(d.events.filter(e=>e.kind==='block').length,73);
assert.equal(d.events.filter(e=>e.kind==='file').length,11);
assert.equal(p.steps.filter(s=>s.command).length,33);
assert.deepEqual(new Set(d.phases.flatMap(x=>x.ids)),new Set(blocks.keys()));
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'resume-replay-'));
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
assert.equal(p.result.id,107);assert.equal(p.review.id,108);
assert.equal(p.result.examples.length,4);assert.equal(p.result.tests.total,18);
assert.equal(p.steps[p.result.tests.step-1].command,p.result.tests.command);
assert.ok(p.steps[p.result.tests.step-1].output.includes('18 passed'));
assert.equal(p.review.items.length,13);
assert.equal(new Set(p.review.items.map(x=>x.id)).size,13);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=106));

const run=(command,args,options={})=>spawnSync(command,args,{cwd:runtime,encoding:'utf8',...options});
const sync=run('uv',['sync','--locked','--python','3.12']);
assert.equal(sync.status,0,sync.stderr);
const outside=fs.mkdtempSync(path.join(os.tmpdir(),'resume-runtime-'));
const env={...process.env};delete env.PYTHONPATH;
const cli=path.join(runtime,'.venv/bin/resume-extract'), python=path.join(runtime,'.venv/bin/python');
const generated=path.join(outside,'resumes'), committed=path.join(runtime,'data/resumes');
const runCli=(args)=>run(cli,args,{cwd:outside,env});
try{
  const gen=runCli(['generate',path.join(runtime,'data/profiles.tsv'),generated]);
  assert.equal(gen.status,0,gen.stderr);
  assert.equal(gen.stdout.trim(),'Generated 20 synthetic resumes and 5 edge cases.');
  const files=fs.readdirSync(generated).sort();
  assert.equal(files.length,25);assert.deepEqual(files,fs.readdirSync(committed).sort());
  const results={};
  for(const file of files){
    const fresh=runCli(['inspect',path.join(generated,file)]);
    const saved=runCli(['inspect',path.join(committed,file)]);
    assert.equal(fresh.status,saved.status,file);assert.equal(fresh.stdout,saved.stdout,file);
    const value=JSON.parse(fresh.stdout);
    assert.equal(value.file,file);assert.equal(fresh.status,value.status==='invalid'?1:0);
    results[file]=fresh;
  }
  const byStatus=Object.groupBy(Object.values(results).map(x=>JSON.parse(x.stdout)),x=>x.status);
  assert.equal(byStatus.invalid.length,5);assert.equal(byStatus.ok.length+byStatus.review.length,20);
  for(const [i,file] of ['R01.pdf','R05.pdf','R02.docx','scanned.pdf'].entries()){
    const example=p.result.examples[i], verified=results[file];
    assert.equal(example.body,verified.stdout.trim());
    assert.equal(example.status,'Exit '+verified.status);
    assert.equal(p.steps[example.step-1].command,example.url);
  }
  const rerun=runCli(['generate',path.join(runtime,'data/profiles.tsv'),generated]);
  assert.equal(rerun.status,1);assert.ok(rerun.stderr.includes('Cannot generate local fixtures.'));
  const tests=run(python,['-m','pytest','-q',path.join(runtime,'tests')],{cwd:outside,env});
  assert.equal(tests.status,0,tests.stdout+tests.stderr);assert.ok(tests.stdout.includes('18 passed'));
  console.log('Verified 25 committed and freshly generated PDF/DOCX files, 18 pytest cases, installed CLI and exact replay.');
}finally{fs.rmSync(outside,{recursive:true,force:true});}
