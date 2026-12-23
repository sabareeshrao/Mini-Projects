(() => {
  'use strict';
  const pane=document.getElementById('miniTerminal'), handle=document.getElementById('miniTerminalResize'),
    text=document.getElementById('miniTerminalText'), summary=pane.querySelector('summary'),
    toggle=document.getElementById('terminalToggle'), minimize=document.getElementById('terminalMinimize'),
    expand=document.getElementById('terminalExpand'), close=document.getElementById('terminalClose'),
    area=pane.parentElement, editor=document.getElementById('editorViewport');
  if(!pane||!handle||!text||!toggle)return;
  const storageKey='mini-projects.terminal-layout.v1', events=window.MINI_REPLAY_DATA.events;
  let mode='minimized',height=180,maximized=false,lastCount=-1,lastCursor=null,drag=null;
  try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null');if(Number.isFinite(saved?.height)&&saved.height>=64)height=saved.height;maximized=saved?.maximized===true;}catch{}
  function save(){try{localStorage.setItem(storageKey,JSON.stringify({height,maximized}));}catch{}}
  function maximum(){
    const others=[...area.children].filter(el=>el!==pane&&el!==handle&&el!==editor&&!el.hidden);
    const used=others.reduce((sum,el)=>sum+el.getBoundingClientRect().height,0);
    return Math.max(64,Math.floor(area.clientHeight-used-summary.getBoundingClientRect().height-5-84));
  }
  function layout(){
    const open=mode==='open';pane.hidden=mode==='closed';pane.open=open;handle.hidden=!open;
    toggle.setAttribute('aria-pressed',String(!pane.hidden));toggle.title=pane.hidden?'Open terminal (Ctrl+`)':'Hide terminal (Ctrl+`)';
    minimize.disabled=!open;expand.textContent=maximized?'▣':'□';expand.title=maximized?'Restore terminal height':'Maximize terminal';expand.setAttribute('aria-label',expand.title);
    if(open){const max=maximum();const effective=maximized?max:Math.max(64,Math.min(height,max));text.style.height=effective+'px';handle.setAttribute('aria-valuemin','64');handle.setAttribute('aria-valuemax',String(max));handle.setAttribute('aria-valuenow',String(effective));}
  }
  function scrollLatest(){requestAnimationFrame(()=>{text.scrollTop=text.scrollHeight;});}
  function setMode(next){mode=next;layout();save();if(next==='open')scrollLatest();}
  function action(button,fn){button.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fn();});}
  action(minimize,()=>setMode('minimized'));
  action(expand,()=>{maximized=!maximized;setMode('open');});
  action(close,()=>setMode('closed'));
  toggle.addEventListener('click',()=>setMode(mode==='open'?'closed':'open'));
  summary.addEventListener('click',e=>{if(e.target.closest('button'))return;e.preventDefault();setMode(mode==='open'?'minimized':'open');});
  handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();drag={id:e.pointerId,y:e.clientY,h:text.getBoundingClientRect().height};handle.setPointerCapture(e.pointerId);});
  handle.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;maximized=false;height=Math.max(64,Math.min(maximum(),drag.h+drag.y-e.clientY));layout();});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,()=>{if(drag){drag=null;save();}});
  handle.addEventListener('dblclick',()=>{maximized=!maximized;layout();save();});
  handle.addEventListener('keydown',e=>{if(!e.shiftKey||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();e.stopPropagation();height=Math.max(64,Math.min(maximum(),text.getBoundingClientRect().height+(e.key==='ArrowUp'?24:-24)));maximized=false;layout();save();});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='`'&&!e.altKey){e.preventDefault();e.stopPropagation();setMode(mode==='open'?'closed':'open');}},true);
  window.addEventListener('resize',layout);new ResizeObserver(layout).observe(area);
  window.renderMiniTerminal=event=>{
    const cursor=event?events.findIndex(e=>e.id===event.id):-1;
    const history=events.slice(0,cursor+1).map((e,i)=>({e,n:i+1})).filter(x=>x.e.command);
    const key=history.map(x=>x.e.id).join('|');
    if(lastCount!==key){
      lastCount=key;text.textContent=history.length?history.map(({e,n})=>'Step '+n+'\n$ '+e.command+'\n'+e.output).join('\n\n'):'No commands yet. Start the replay to follow terminal demonstrations.';
      scrollLatest();
    }
    // A manual panel action applies only to the current step. Navigation
    // (including play, back, slider and URL restoration) sets the mode anew.
    const changed=lastCursor!==cursor;
    if(changed){
      lastCursor=cursor;
      mode=event?.command?'open':'minimized';
    }
    layout();
    if(changed&&mode==='open')scrollLatest();
  };
  layout();
})();
