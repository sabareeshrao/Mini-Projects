const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
function verifyMentor(){
 const storage=new Map(),script=fs.readFileSync(path.join(__dirname,'../assets/project-mentor.js'),'utf8');
 function boot(){
  const nodes=new Map(),observers=[];let focused=null,timer=0;
  function node(id){if(nodes.has(id))return nodes.get(id);const n={id,hidden:id==='mentorPanel',style:{setProperty(){}},listeners:{},attrs:{},children:[],disabled:false,append(...xs){this.children.push(...xs)},replaceChildren(){this.children=[]},setAttribute(k,v){this.attrs[k]=v},addEventListener(type,fn){this.listeners[type]=fn},focus(){focused=id},getClientRects(){return [{}]}};nodes.set(id,n);return n}
  const ide={state:{step:0},replay:[{id:'step1',path:'pom.xml'}],setStep(n){this.state.step=n;observers.forEach(fn=>fn())}};
  const window={MINI_PROJECT:{projectId:'mentor-test'},MINI_MENTOR:{intro:{title:'Start',lines:[]},step1:{title:'First step',lines:[]}},CODE_IDE:ide,innerHeight:900,addEventListener(){}};
  const context={window,document:{getElementById:node,documentElement:{clientWidth:1920},createElement:tag=>node(tag+'-'+nodes.size),createTextNode:t=>({textContent:t}),addEventListener(){}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},MutationObserver:class{constructor(fn){observers.push(fn)}observe(){}},setTimeout:()=>++timer,clearTimeout(){}};
  vm.runInNewContext(script,context);
  return {ide,node,click:id=>node(id).listeners.click(),focused:()=>focused,panel:node('mentorPanel')};
 }
 let app=boot();assert.equal(app.panel.hidden,false,'mentor open by default');assert.equal(app.panel.style.width,"576px");assert.equal(app.panel.style.height,"549px");assert.equal(app.focused(),null,'automatic opening must not steal focus');assert.equal(app.node('mentorBtn').attrs['aria-expanded'],'true');app.click('mentorClose');assert.equal(app.panel.hidden,true);app.ide.setStep(1);assert.equal(app.panel.hidden,true,'closed stays closed through step changes');app=boot();assert.equal(app.panel.hidden,true,'reload preserves close');app.click('mentorBtn');assert.equal(app.panel.hidden,false);app=boot();assert.equal(app.panel.hidden,false,'reload preserves reopen');
 assert.ok(JSON.parse(storage.values().next().value).geometry);
}
module.exports=verifyMentor;
