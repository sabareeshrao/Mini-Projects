const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
function verify(name,{total,code,commands,files,testCount,examples}){
  global.window=globalThis;
  for(const f of ['data','project-data','mentor-data','source-01'])require('../'+name+'/'+f+'.js');
  const p=MINI_PROJECT,d=MINI_REPLAY_DATA,m=MINI_MENTOR,src=MINI_SOURCE_PARTS;
  assert.equal(p.projectId,name);assert.equal(p.steps.length,total-2);assert.equal(d.events.length,total);assert.equal(Object.keys(m).length,total+1);
  assert.equal(p.intro.id,0);assert.ok(m.intro.intro);assert.ok(p.intro.overview.metadata.some(row=>row[0]==='Programming language'&&row[1]==='Java 17'));assert.ok(p.intro.overview.metadata.some(row=>row[0]==='Terminal'));assert.equal(p.intro.overview.flow.length,4);assert.ok(p.intro.overview.roadmap.length>=5);
  const questions=Object.values(m).map(l=>l.interview.question);assert.equal(new Set(questions).size,total+1);assert.ok(Object.values(m).every(l=>l.interview.question.endsWith('?')&&l.interview.answer.trim()&&l.interview.answer.split(/\s+/).length<=30));
  const snapshots={},blocks=new Map(Object.values(d.manifest).flatMap(f=>f.blocks.map(b=>[b.id,b]))),created=new Set(),temp=fs.mkdtempSync(path.join(os.tmpdir(),'mini-project-check-'));let cwd=temp;
  assert.equal(blocks.size,code);assert.equal(d.events.filter(e=>e.kind==='block').length,code);assert.equal(d.events.filter(e=>e.kind==='file').length,files);assert.equal(p.steps.filter(s=>s.command).length,commands);
  function shell(args){return execFileSync(args[0],args.slice(1),{cwd,encoding:'utf8'}).trimEnd()}
  try{
    for(const [i,s] of p.steps.entries()){
      const e=d.events[i],l=m[e.id];assert.equal(s.id,i+1);assert.equal(e.id,s.eventId);assert.ok(l);assert.equal(l.title,s.title);
      assert.ok(s.links.every(n=>n>0&&n<s.id));assert.ok(s.check.trim());assert.equal(e.snapshot,s.snapshot);assert.equal(e.path,s.path);
      assert.equal(e.command,s.command);assert.equal(e.output,s.output);assert.ok(l.overview.trim().split(/\s+/).length>=18&&l.overview.trim().split(/\s+/).length<=36,'overview '+s.id);
      if(e.kind==='setup'||e.kind==='file'){
        assert.equal(e.blockId,null);assert.ok(s.command);assert.ok(s.output.startsWith('Expected:')||s.output.startsWith('Expected file paths')); 
        const cmd=s.command,args=cmd.split(' ');
        if(cmd.startsWith('cd ')){cwd=path.join(cwd,args[1]);assert.ok(fs.statSync(cwd).isDirectory());}
        else if(cmd==='pwd'){assert.equal(shell(args),cwd);}
        else if(cmd.startsWith('mkdir ')){shell(args);assert.ok(fs.statSync(path.join(cwd,args.at(-1))).isDirectory());}
        else if(cmd.startsWith('touch ')){assert.equal(e.kind,'file');assert.equal(e.path,args[1]);assert.ok(!created.has(e.path));shell(args);assert.equal(fs.readFileSync(path.join(cwd,e.path),'utf8'),'');created.add(e.path);snapshots[e.path]='';}
        else if(cmd==='ls'){assert.equal(shell(args),'pom.xml');}
        else if(cmd==='cat pom.xml'){assert.equal(shell(args),snapshots['pom.xml'].trimEnd());}
        else if(cmd==='find src -type f'){assert.deepEqual(shell(args).split('\n').sort(),[...created].filter(x=>x.startsWith('src/')).sort());}
        else assert.ok(['java -version','mvn -version','code .'].includes(cmd),cmd);
      }else if(e.kind==='block'){
        assert.ok(created.has(s.path),'file must be created first: '+s.path);assert.ok(blocks.has(e.blockId));assert.ok(s.snapshot!==null);snapshots[s.path]=s.snapshot;fs.writeFileSync(path.join(cwd,s.path),s.snapshot);
      }else{assert.equal(e.kind,'command');assert.ok(s.command&&s.output);assert.ok(created.has(s.path));assert.ok(blocks.has(e.blockId));}
      const lineList=s.path&&Object.hasOwn(snapshots,s.path)?snapshots[s.path].replace(/\n$/,'').split('\n'):[];
      for(const [a,b] of s.highlight){assert.ok(a>0&&a<=b&&b<=lineList.length);}
      const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>lineList.slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
      assert.ok(expected.length>=1&&expected.length<=8,'chunk '+s.id);assert.deepEqual(l.lines.map(x=>x.code),expected,'chips '+s.id);
      for(const item of l.lines)assert.ok(item.explanation.trim()&&item.explanation.trim().split(/\s+/).length<=18);
    }
    assert.deepEqual([...created].sort(),p.files.slice().sort());assert.equal(created.size,files);
    for(const [file,source] of Object.entries(snapshots)){assert.equal(source,src[file].text);assert.equal(source,fs.readFileSync(path.join(__dirname,'../'+name+'/project',file),'utf8'),file);assert.equal(source,fs.readFileSync(path.join(cwd,file),'utf8'));}
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
  for(const edge of d.edges)assert.ok(blocks.has(edge.from)&&blocks.has(edge.to)&&edge.evidence.trim());
  assert.equal(d.replayVersion,2);assert.ok(d.legacyReplayEvents['1'].every(eid=>d.events.some(e=>e.id===eid)));
  assert.equal(d.events.at(-2).kind,'result');assert.equal(d.events.at(-1).kind,'review');assert.equal(p.result.id,total-1);assert.equal(p.review.id,total);assert.equal(p.result.examples.length,examples);
  for(const ex of p.result.examples){const s=p.steps[ex.step-1];assert.ok(s.command.includes(ex.url));assert.equal(s.output.split('\n')[0],ex.body);assert.ok(s.output.includes('HTTP '+ex.status.split(' ')[0]));}
  assert.equal(p.result.tests.total,testCount);const testStep=p.steps[p.result.tests.step-1];assert.equal(testStep.command,'mvn test');assert.ok(testStep.output.includes('Tests run: '+testCount+', Failures: 0, Errors: 0'));assert.ok(testStep.output.includes('BUILD SUCCESS'));
  const testFile=p.files.find(f=>f.endsWith('Test.java'));assert.equal((snapshots[testFile].match(/@Test\b/g)||[]).length,testCount);
  assert.equal(p.review.items.length,13);assert.equal(new Set(p.review.items.map(x=>x.id)).size,13);assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=total-2));assert.ok(m[d.events.at(-1).id].review);
  const markup=fs.readFileSync(path.join(__dirname,'../'+name+'/index.html'),'utf8');const explorer=markup.slice(markup.indexOf('<aside id="explorer"'),markup.indexOf('<div id="explorerSplitter"'));
  assert.ok(explorer.includes('id="fileList"')&&!explorer.includes('id="project-stages"'));assert.ok(markup.indexOf('id="mentorBtn"')<markup.indexOf('id="project-stages"')&&markup.indexOf('id="project-stages"')<markup.indexOf('id="coordinateExtension"'));
  const engine=fs.readFileSync(path.join(__dirname,'../assets/project-code-ide.js'),'utf8');assert.ok(!engine.includes('hello-rest-api'));assert.ok(engine.includes("raw.kind==='setup'||raw.kind==='file'"));
  const playback=engine.slice(engine.indexOf('const PLAY_INTERVAL_MS='),engine.indexOf('stepSlider.max=replay.length;'));
  let pending=null;const s={step:0,replay:Array(total),playTimer:null,playButton:{setAttribute(){},disabled:true},setInterval(fn,ms){assert.equal(ms,3000);pending=fn;return 1;},clearInterval(){pending=null;},setStep(n,fromPlayback){assert.equal(fromPlayback,true);s.step=n;if(n===s.replay.length)s.stopPlayback();else s.syncPlaybackButton();}};
  vm.createContext(s);vm.runInContext(playback,s);s.startPlayback();assert.equal(s.step,1);pending();assert.equal(s.step,2);s.stopPlayback();assert.equal(pending,null);s.step=total-1;s.startPlayback();assert.equal(s.step,total);assert.equal(s.playTimer,null);s.startPlayback();assert.equal(s.step,0);pending();assert.equal(s.step,1);s.stopPlayback();
  require('./verify-terminal.cjs')(d.events);
  require('./verify-mentor.cjs')();
  console.log('Verified '+name+': '+total+' steps, '+commands+' terminal steps, '+files+' actual empty file creations, all source snapshots, mentor lessons, output, checklist and play controls.');
}
module.exports=verify;
