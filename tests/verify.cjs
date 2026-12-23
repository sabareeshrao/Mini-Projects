const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
require('../hello-rest-api/data.js');
const p=globalThis.MINI_PROJECT;
globalThis.window=globalThis;
require("../hello-rest-api/mentor-data.js");
const mentors=globalThis.MINI_MENTOR;
assert.ok(mentors.intro.intro);
assert.equal(p.steps.length,30);
assert.equal(p.intro.id,0);
assert.equal(p.intro.path,null);
assert.ok(p.intro.mentor.join(" ").split(/\s+/).length<=100);
assert.equal(p.intro.overview.examples.length,2);
assert.ok(p.intro.overview.metadata.some(([category,value])=>category==="Programming language"&&value==="Java 17"));
assert.ok(p.intro.overview.metadata.every(row=>row.length===3&&row.every(cell=>typeof cell==="string"&&cell.trim())));
assert.equal(p.intro.overview.flow.length,4);
assert.equal(p.intro.overview.roadmap.length,4);
const snapshots={};
for(const [i,s] of p.steps.entries()){
  assert.equal(s.id,i+1);
  assert.ok(s.mentor.length===2 && s.mentor.join(' ').split(/\s+/).length>=35 && s.mentor.join(' ').split(/\s+/).length<=65);
  assert.ok(s.check.trim());
  for(const link of s.links)assert.ok(link>0&&link<s.id);
  if(s.snapshot!==null)snapshots[s.path]=s.snapshot;
  assert.ok(Object.hasOwn(snapshots,s.path));
  const lineCount=snapshots[s.path].replace(/\n$/,'').split('\n').length;
  for(const [a,b] of s.highlight){assert.ok(a>0&&a<=b&&b<=lineCount);}
  if(s.command)assert.ok(s.output);
  const lesson=mentors["step:"+s.id];
  assert.equal(lesson.title,s.title);
  const expected=s.command?[s.command]:s.highlight.flatMap(([a,b])=>s.snapshot.split("\n").slice(a-1,b)).map(line=>line.trim()).filter(Boolean);
  assert.deepEqual(lesson.lines.map(item=>item.code),expected);
  for(const item of lesson.lines)assert.ok(item.explanation.trim().length>0&&item.explanation.trim().split(/\s+/).length<=18);
}
assert.deepEqual(Object.keys(snapshots).sort(),p.files.slice().sort());
for(const [file,source] of Object.entries(snapshots))assert.equal(source,fs.readFileSync(path.join(__dirname,'../hello-rest-api/project',file),'utf8'),file);
assert.equal(p.steps.filter(s=>s.command).length,4);
console.log('Verified all 30 steps, 5 final source snapshots, all mentor entries, relationships, and terminal demonstrations.');
