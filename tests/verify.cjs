const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
require('../hello-rest-api/data.js');
const p=globalThis.MINI_PROJECT;
assert.equal(p.steps.length,15);
const snapshots={};
for(const [i,s] of p.steps.entries()){
  assert.equal(s.id,i+1);
  assert.ok(s.mentor.length>=3 && s.mentor.join(' ').split(/\s+/).length>=150);
  assert.ok(s.check.trim());
  for(const link of s.links)assert.ok(link>0&&link<s.id);
  if(s.snapshot!==null)snapshots[s.path]=s.snapshot;
  assert.ok(Object.hasOwn(snapshots,s.path));
  const lineCount=snapshots[s.path].replace(/\n$/,'').split('\n').length;
  for(const [a,b] of s.highlight){assert.ok(a>0&&a<=b&&b<=lineCount);}
  if(s.command)assert.ok(s.output);
}
assert.deepEqual(Object.keys(snapshots).sort(),p.files.slice().sort());
for(const [file,source] of Object.entries(snapshots))assert.equal(source,fs.readFileSync(path.join(__dirname,'../hello-rest-api/project',file),'utf8'),file);
assert.equal(p.steps.filter(s=>s.command).length,4);
console.log('Verified all 15 steps, 5 final source snapshots, all mentor entries, relationships, and terminal demonstrations.');
