const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
function verifyTerminal(events) {
  const nodes={};
  function node(id){
    return nodes[id]??=( {
      id,hidden:false,open:false,clientHeight:800,style:{},listeners:{},textContent:'',
      querySelector(){return node('summary')},addEventListener(type,fn){this.listeners[type]=fn},
      setAttribute(){},getBoundingClientRect(){return {height:Number.parseInt(this.style.height)||32}},
      scrollTop:0,scrollHeight:1000
    });
  }
  const pane=node('miniTerminal'),area=node('editorArea'),text=node('miniTerminalText');
  area.children=[node('editorViewport'),node('miniTerminalResize'),pane];pane.parentElement=area;
  let saved=JSON.stringify({mode:'closed',height:246,maximized:false});
  const window={MINI_REPLAY_DATA:{events},addEventListener(){}};
  const ctx={window,document:{getElementById:node,addEventListener(){}},localStorage:{getItem:()=>saved,setItem:(_,v)=>{saved=v}},ResizeObserver:class{observe(){}},requestAnimationFrame:fn=>fn()};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../assets/terminal.js'),'utf8'),ctx);
  function render(e){window.renderMiniTerminal(e)}
  function click(id){node(id).listeners.click({preventDefault(){},stopPropagation(){}})}
  const command=events.findIndex(e=>e.command);
  const nextCommand=events.findIndex((e,i)=>i>command&&e.command);
  const code=events.findIndex((e,i)=>i>nextCommand&&!e.command);
  const laterCommand=events.findIndex((e,i)=>i>code&&e.command);
  assert.ok([command,nextCommand,code,laterCommand].every(i=>i>=0));
  render(undefined);assert.equal(pane.hidden,false);assert.equal(pane.open,false);
  render(events[command]);assert.equal(pane.hidden,false);assert.equal(pane.open,true);assert.equal(text.style.height,'246px');
  click('terminalClose');assert.equal(pane.hidden,true);
  render(events[command]);assert.equal(pane.hidden,true,'same-step redraw respects manual close');
  render(events[nextCommand]);assert.equal(pane.hidden,false);assert.equal(pane.open,true,'next command reopens');
  render(events[code]);assert.equal(pane.hidden,false);assert.equal(pane.open,false,'code minimizes');
  assert.ok(text.textContent.includes(events[nextCommand].command));
  click('terminalToggle');assert.equal(pane.open,true);render(events[code]);assert.equal(pane.open,true,'manual open survives redraw');
  click('terminalMinimize');assert.equal(pane.open,false);
  render(events[laterCommand]);assert.equal(pane.open,true,'command reopens even after minimize');
  render(events[command]);assert.equal(pane.open,true);assert.ok(!text.textContent.includes('Step '+(laterCommand+1)+'\n'),'no future history');
  assert.equal(JSON.parse(saved).height,246);
}
module.exports=verifyTerminal;
