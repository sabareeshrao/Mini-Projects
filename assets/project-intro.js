(() => {
  const p = globalThis.MINI_PROJECT;
  const element = (tag,text,cls) => { const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e };
  window.renderMiniIntroduction = editor => {
    const o=p.intro.overview, section=element('section',null,'mini-intro');
    section.append(element('h2',p.title),element('p',o.description));
    if(o.metadata?.length){
      section.append(element('h3','Project information'));
      const table=element('table',null,'mini-metadata'), head=element('thead'), header=element('tr'), body=element('tbody');
      for(const label of ['Category','Technology / level','Purpose']){const cell=element('th',label);cell.scope='col';header.append(cell)}
      head.append(header);table.append(head,body);
      for(const [category,value,purpose] of o.metadata){const row=element('tr'),label=element('th',category);label.scope='row';row.append(label,element('td',value),element('td',purpose));body.append(row)}
      section.append(table);
    }
    const flow=element('div',null,'mini-flow');
    o.flow.forEach((x,i)=>{if(i)flow.append(element('span','→','mini-arrow'));const cell=element('div',null,'mini-flow-cell');cell.append(element('strong',x.label),element('code',x.detail));flow.append(cell)});
    section.append(flow,element('h3','What will the API do?'));
    const examples=element('div',null,'mini-examples');
    o.examples.forEach(x=>{const cell=element('div');cell.append(element('code',x.request),element('span',x.status+' · '+x.body));examples.append(cell)});
    section.append(examples,element('p',o.prerequisites));
    const start=element('button','Start building →');start.onclick=()=>window.CODE_IDE.setStep(1);section.append(start,element('span','Or press the right arrow key.','mini-intro-hint'));
    editor.replaceChildren(section);editor.scrollTop=0;
  };
  window.renderMiniResult = editor => {
    const result=p.result, section=element('section',null,'mini-intro mini-result');
    section.append(element('h2',result.title),element('p',result.description));
    const grid=element('div',null,'mini-result-grid');
    for(const example of result.examples){
      const card=element('article',null,'mini-response-card');
      const heading=element('div',null,'mini-response-heading');
      heading.append(element('strong',example.title),element('span',example.status,example.status.startsWith('2')?'mini-success':'mini-response-method'));
      const address=element('div',null,'mini-response-address');
      address.append(element('span',example.method,'mini-response-method'),element('code',example.url));
      const response=element('div',null,'mini-response-body');
      response.append(element('span',example.bodyLabel||'Response body','mini-response-label'),element('pre',example.body));
      card.append(heading,address,response);grid.append(card);
    }
    section.append(grid);
    const tests=element('div',null,'mini-result-tests');
    const testHeader=element('div',null,'mini-test-header');
    testHeader.append(element('strong','Automated tests'),element('code',result.tests.command),element('span',result.tests.result,'mini-success'));
    const report=element('div',null,'mini-test-report');
    for(const [value,label] of [[result.tests.total,'Tests run'],[result.tests.failures,'Failures'],[result.tests.errors,'Errors']]){
      const cell=element('div');cell.append(element('strong',String(value)),element('span',label));report.append(cell);
    }
    tests.append(testHeader,report);section.append(tests,element('p',result.note,'mini-result-note'));
    const next=element('button','Next: confidence checklist →');
    next.onclick=()=>window.CODE_IDE.setStep(p.review.id);
    section.append(next);editor.replaceChildren(section);editor.scrollTop=0;
  };
  // Self-assessed confidence, not automatic completion or measured mastery.
  const reviewKey=p.projectId+'.confidence-checklist.v1';
  let confident=new Set();
  try { const saved=JSON.parse(localStorage.getItem(reviewKey)||'[]');if(Array.isArray(saved))confident=new Set(saved.filter(id=>p.review?.items.some(item=>item.id===id))); } catch {}
  function syncReview(){
    document.querySelectorAll('[data-mini-confidence]').forEach(input=>{input.checked=confident.has(input.dataset.miniConfidence)});
    document.querySelectorAll('[data-mini-confidence-count]').forEach(out=>{out.textContent=confident.size+' / '+p.review.items.length+' skills self-checked'});
    document.querySelectorAll('[data-mini-confidence-progress]').forEach(bar=>{bar.value=confident.size});
  }
  window.createMiniChecklist = () => {
    const section=element('section',null,'mini-confidence-list'),summary=element('div',null,'mini-confidence-summary');
    const count=element('strong');count.dataset.miniConfidenceCount='';count.setAttribute('aria-live','polite');count.textContent=confident.size+' / '+p.review.items.length+' skills self-checked';
    const progress=element('progress');progress.max=p.review.items.length;progress.value=confident.size;progress.dataset.miniConfidenceProgress='';progress.setAttribute('aria-label','Self-assessed confidence progress');
    summary.append(count,progress);section.append(summary);
    for(const item of p.review.items){
      const row=element('div',null,'mini-confidence-row'), label=element('label'), input=element('input');input.type='checkbox';input.dataset.miniConfidence=item.id;input.checked=confident.has(item.id);
      input.addEventListener('change',()=>{if(input.checked)confident.add(item.id);else confident.delete(item.id);try{localStorage.setItem(reviewKey,JSON.stringify([...confident]))}catch{}syncReview()});
      label.append(input,element('span',item.label));const link=element('button',item.step===0?'Review intro':'Review step '+item.step,'mini-confidence-link');link.type='button';link.onclick=()=>window.CODE_IDE.setStep(item.step);row.append(label,link);section.append(row);
    }
    section.append(element('p','Your checks reflect your own confidence, not a measured assessment.','mini-confidence-note'));
    return section;
  };
  window.renderMiniReview = editor => {
    const section=element('section',null,'mini-intro mini-review');
    section.append(element('h2',p.review.title),element('p',p.review.description),window.createMiniChecklist());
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
