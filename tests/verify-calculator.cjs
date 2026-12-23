const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
global.window=globalThis;
for(const name of ['data','project-data','source-01','mentor-data'])require('../calculator-api/'+name+'.js');
const p=MINI_PROJECT,d=MINI_REPLAY_DATA,m=MINI_MENTOR,src=MINI_SOURCE_PARTS;
assert.equal(p.projectId,'calculator-api');assert.equal(p.steps.length,52);assert.equal(d.events.length,54);assert.equal(Object.keys(m).length,55);
assert.equal(p.intro.id,0);assert.ok(m.intro.intro);
assert.ok(p.intro.overview.metadata.some(row=>row[0]==='Programming language'&&row[1]==='Java 17'));
assert.equal(p.intro.overview.flow.length,4);assert.equal(p.intro.overview.roadmap.length,4);
const questions=Object.values(m).map(l=>l.interview.question);assert.equal(new Set(questions).size,55);
assert.ok(Object.values(m).every(l=>l.interview.question.endsWith('?')&&l.interview.answer.trim()&&l.interview.answer.split(/\s+/).length<=30));
const snapshots={},blocks=new Set(Object.values(d.manifest).flatMap(f=>f.blocks.map(b=>b.id)));
assert.equal(blocks.size,45);
for(const [i,s] of p.steps.entries()){
  const event=d.events[i],lesson=m['step:'+s.id];assert.equal(s.id,i+1);assert.equal(event.id,'step:'+s.id);assert.equal(lesson.title,s.title);
  assert.ok(s.links.every(n=>n>0&&n<s.id));assert.ok(s.check.trim());
  assert.equal(event.snapshot,s.snapshot);assert.equal(event.path,s.path);
  if(s.snapshot!==null)snapshots[s.path]=s.snapshot;
  assert.ok(Object.hasOwn(snapshots,s.path));
  const source=snapshots[s.path].replace(/\n$/,'').split('\n');
  for(const [a,b] of s.highlight)assert.ok(a>0&&a<=b&&b<=source.length);
  assert.ok(lesson.overview.trim().split(/\s+/).length>=18&&lesson.overview.trim().split(/\s+/).length<=36,'overview '+s.id);
  const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>source.slice(a-1,b)).map(x=>x.trim()).filter(Boolean);
  assert.ok(expected.length>=1&&expected.length<=8,'chunk '+s.id);
  assert.deepEqual(lesson.lines.map(x=>x.code),expected,'chips '+s.id);
  for(const item of lesson.lines)assert.ok(item.explanation.trim()&&item.explanation.trim().split(/\s+/).length<=18);
  if(s.command){assert.ok(s.output);assert.equal(event.command,s.command);assert.equal(event.output,s.output);}
  else assert.ok(blocks.has(event.blockId));
}
assert.equal(p.steps.filter(s=>s.command).length,7);
assert.equal(new Set(p.steps.map(s=>m['step:'+s.id].overview)).size,52);
assert.deepEqual(Object.keys(snapshots).sort(),p.files.slice().sort());
for(const [file,source] of Object.entries(snapshots)){
  assert.equal(source,src[file].text);
  assert.equal(source,fs.readFileSync(path.join(__dirname,'../calculator-api/project',file),'utf8'),file);
}
for(const edge of d.edges)assert.ok(blocks.has(edge.from)&&blocks.has(edge.to)&&edge.evidence.trim());
assert.equal(d.events.at(-2).kind,'result');assert.equal(d.events.at(-1).kind,'review');
assert.equal(p.result.id,53);assert.equal(p.review.id,54);
assert.equal(p.result.examples.length,5);
for(const example of p.result.examples){const step=p.steps[example.step-1];assert.ok(step.command.includes(example.url));assert.equal(step.output.split('\n')[0],example.body);assert.ok(step.output.includes('HTTP '+example.status.split(' ')[0]));}
assert.equal(p.result.tests.total,10);assert.ok(p.steps[51].output.includes('Tests run: 10, Failures: 0, Errors: 0'));assert.ok(p.steps[51].output.includes('BUILD SUCCESS'));
const testFile=p.files.find(f=>f.endsWith('ControllerTest.java'));assert.equal((snapshots[testFile].match(/@Test\b/g)||[]).length,10);
assert.equal(p.review.items.length,12);assert.equal(new Set(p.review.items.map(x=>x.id)).size,12);
assert.ok(p.review.items.every(x=>x.label.startsWith('I can ')&&x.step>=0&&x.step<=52));assert.ok(m['step:54'].review);
const markup=fs.readFileSync(path.join(__dirname,'../calculator-api/index.html'),'utf8');
const explorer=markup.slice(markup.indexOf('<aside id="explorer"'),markup.indexOf('<div id="explorerSplitter"'));
assert.ok(explorer.includes('id="fileList"')&&!explorer.includes('id="project-stages"'));
assert.ok(markup.indexOf('id="mentorBtn"')<markup.indexOf('id="project-stages"')&&markup.indexOf('id="project-stages"')<markup.indexOf('id="coordinateExtension"'));
const engine=fs.readFileSync(path.join(__dirname,'../assets/project-code-ide.js'),'utf8');
assert.ok(!engine.includes('hello-rest-api'));const playback=engine.slice(engine.indexOf('const PLAY_INTERVAL_MS='),engine.indexOf('stepSlider.max=replay.length;'));
let pending=null;const s={step:0,replay:Array(54),playTimer:null,playButton:{setAttribute(){},disabled:true},setInterval(fn,ms){assert.equal(ms,3000);pending=fn;return 1;},clearInterval(){pending=null;},setStep(n,fromPlayback){assert.equal(fromPlayback,true);s.step=n;if(n===s.replay.length)s.stopPlayback();else s.syncPlaybackButton();}};
vm.createContext(s);vm.runInContext(playback,s);s.startPlayback();assert.equal(s.step,1);pending();assert.equal(s.step,2);s.stopPlayback();assert.equal(pending,null);s.step=53;s.startPlayback();assert.equal(s.step,54);assert.equal(s.playTimer,null);s.startPlayback();assert.equal(s.step,0);pending();assert.equal(s.step,1);s.stopPlayback();
console.log('Verified 54 steps, 55 mentor lessons and interview questions, 5 matching source files, output and checklist, layout and play controls.');
