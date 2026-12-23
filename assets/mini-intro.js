(() => {
  const p = globalThis.MINI_PROJECT;
  const element = (tag,text,cls) => { const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e };
  window.renderMiniIntroduction = editor => {
    const o=p.intro.overview, section=element('section',null,'mini-intro');
    section.append(element('h2','Your first backend: Hello REST API'),element('p',o.description));
    const flow=element('div',null,'mini-flow');
    o.flow.forEach((x,i)=>{if(i)flow.append(element('span','→','mini-arrow'));const cell=element('div',null,'mini-flow-cell');cell.append(element('strong',x.label),element('code',x.detail));flow.append(cell)});
    section.append(flow,element('h3','What will the API do?'));
    const examples=element('div',null,'mini-examples');
    o.examples.forEach(x=>{const cell=element('div');cell.append(element('code',x.request),element('span',x.status+' · '+x.body));examples.append(cell)});
    section.append(examples,element('p','No Spring Boot experience or cloud account needed. Learn each concept as it appears.'));
    const start=element('button','Start building →');start.onclick=()=>window.CODE_IDE.setStep(1);section.append(start,element('span','Or press the right arrow key.','mini-intro-hint'));
    editor.replaceChildren(section);editor.scrollTop=0;
  };
  let last=null;
  window.renderMiniTerminal = event => {
    const pane=document.getElementById('miniTerminal');
    pane.hidden=!event?.command;
    if(!event?.command){last=null;return}
    if(last!==event.id){document.getElementById('miniTerminalText').textContent='$ '+event.command+'\n\n'+event.output;pane.open=true;last=event.id}
  };
})();
