(() => {
  "use strict";
  const p=globalThis.MINI_PROJECT, steps=p.steps, n=steps.length, key="mini-projects:"+p.projectId+":v1";
  const $=id=>document.getElementById(id);
  const h=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
  const svg=(tag,attrs={})=>{const node=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);return node};
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  let stored=1;try{stored=Number(localStorage.getItem(key))||1}catch{}
  const hashStep=()=>Number(new URLSearchParams(location.hash.slice(1)).get("step"))||0;
  let current=clamp(hashStep()||stored,1,n), selected=null, files={}, collapsed=new Set(), timer=null, terminalOpen=false, fontSize=15, explorerOpen=true;
  const basename=x=>x.split("/").at(-1);
  function getSnapshot(i){const snap={};for(const s of steps.slice(0,i)){if(s.snapshot!==null)snap[s.path]=s.snapshot}return snap}
  function lineIsActive(num){const s=steps[current-1];return selected===s.path&&s.highlight.some(([a,b])=>num>=a&&num<=b)}
  function colorCode(line,path){
    const fragment=document.createDocumentFragment();
    const isXml=path.endsWith(".xml");
    const re=isXml?/(<!--[\s\S]*?-->|<\/?[\w:.-]+|\/?>|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)*\b)/g:/(\/\/.*$|"(?:[^"\\]|\\.)*"|@[A-Za-z_]\w*|\b(?:package|import|public|private|protected|static|void|class|return|throws|new|final|extends|implements|int|boolean|true|false|null)\b|\b\d+(?:\.\d+)*\b|\b[A-Za-z_]\w*(?=\s*\())/g;
    let at=0;
    for(const m of line.matchAll(re)){
      fragment.append(document.createTextNode(line.slice(at,m.index)));
      const t=m[0];const cls=t.startsWith("//")||t.startsWith("<!--")?"comment":t.startsWith('"')?"str":t.startsWith("@")?"ann":/^\d/.test(t)?"num":isXml?"tag":/^(package|import|public|private|protected|static|void|class|return|throws|new|final|extends|implements|int|boolean|true|false|null)$/.test(t)?"kw":"fn";
      fragment.append(h("span",cls,t));at=m.index+t.length;
    }
    fragment.append(document.createTextNode(line.slice(at)));return fragment;
  }
  function renderEditor(scroll=true){
    const fp=selected||steps[current-1].path;
    $("tab").textContent=basename(fp);$("breadcrumb").textContent=fp.split("/").join("  ›  ");
    const content=files[fp]||"";
    const fragment=document.createDocumentFragment();const lines=content.replace(/\n$/,"").split("\n");
    lines.forEach((line,i)=>{const row=h("div","line"+(lineIsActive(i+1)?" active":""));row.dataset.line=i+1;row.append(h("span","ln",i+1));const src=h("span","src");src.append(colorCode(line,fp));row.append(src);fragment.append(row)});
    $("editor").replaceChildren(fragment);$("copyBlock").disabled=fp!==steps[current-1].path;
    if(scroll){const active=$("editor").querySelector(".active");if(active){$("editor").scrollTop=Math.max(0,active.offsetTop-$("editor").offsetTop-60)}else $("editor").scrollTop=0}
  }
  function renderTree(){
    const root={name:p.projectId,path:"",children:new Map()};
    for(const path of Object.keys(files).sort()){
      let node=root;const parts=path.split("/");
      parts.forEach((name,i)=>{const full=parts.slice(0,i+1).join("/");if(!node.children.has(name))node.children.set(name,{name,path:full,children:new Map(),file:i===parts.length-1});node=node.children.get(name)})
    }
    function branch(node){
      const li=h("li","tree-node"),row=h("button","tree-row"+(node.file&&node.path===selected?" selected":""));row.type="button";row.title=node.path||p.projectId;
      if(node.file){row.append(h("span","chev",""),h("span",node.name.endsWith(".java")?"java":node.name.endsWith(".xml")?"xml":"prop",node.name.endsWith(".java")?"J":node.name.endsWith(".xml")?"◇":"≡"),h("span","",node.name));row.setAttribute("aria-current",node.path===selected?"true":"false");row.onclick=()=>{selected=node.path;renderTree();renderEditor()}}
      else{const open=!collapsed.has(node.path);row.append(h("span","chev",open?"▾":"▸"),h("span","folder","▰"),h("span","",node.name));row.setAttribute("aria-expanded",String(open));row.onclick=()=>{if(open)collapsed.add(node.path);else collapsed.delete(node.path);renderTree()}}
      li.append(row);
      if(!node.file&&!collapsed.has(node.path)){const ul=h("ul","tree-children");const nodes=[...node.children.values()].sort((a,b)=>Number(!!a.file)-Number(!!b.file)||a.name.localeCompare(b.name));for(const child of nodes)ul.append(branch(child));li.append(ul)}
      return li;
    }
    const list=h("ul","tree-node");list.append(branch(root));$("tree").replaceChildren(list);$("fileCount").textContent=Object.keys(files).length+" / "+p.files.length;
  }
  function renderTerminal(){
    const s=steps[current-1];$("terminalBody").hidden=!terminalOpen;$("terminalToggle").setAttribute("aria-expanded",String(terminalOpen));$("terminalToggle").textContent=(terminalOpen?"⌄":"›")+" Terminal";
    $("copyCommand").hidden=!s.command;$("terminalLabel").textContent=s.command?"Expected demonstration · not live": "Command demonstrations";
    $("commandLabel").textContent=s.command?"Command · run in actual project directory":"No terminal operation at this step";
    $("command").textContent=s.command?"$ "+s.command:"This step changes source code. Terminal commands appear when we run or test the application.";
    $("outputLabel").textContent=s.output?"Expected output · illustrative": "";
    $("output").textContent=s.output||"";
  }
  function renderMentor(){
    const s=steps[current-1];$("mentorStep").textContent="Step "+current+" / "+n+" · "+basename(s.path);const wrap=document.createDocumentFragment();wrap.append(h("h3","",s.title));for(const text of s.mentor)wrap.append(h("p","",text));const check=h("div","mentor-check");check.append(h("strong","","Think it through"),h("div","",s.check));wrap.append(check);$("mentorBody").replaceChildren(wrap);$("mentorBody").scrollTop=0;
  }
  function renderSteps(){
    const f=document.createDocumentFragment();for(const s of steps){const b=h("button","step-button"+(s.id===current?" current":s.id<current?" done":""));b.append(h("span","step-number",String(s.id).padStart(2,"0")),h("span","",s.title));b.type="button";b.setAttribute("aria-current",s.id===current?"step":"false");b.onclick=()=>setStep(s.id);f.append(b)}$("stepList").replaceChildren(f);
  }
  function renderMap(){
    const map=$("map");map.replaceChildren();let y=14,phase="",positions={},sections=[];
    for(const s of steps){if(s.phase!==phase){phase=s.phase;sections.push({title:phase,y});y+=24}positions[s.id]={x:49,y};y+=44}
    map.setAttribute("viewBox","0 0 336 "+(y+10));
    for(const sec of sections){const t=svg("text",{x:13,y:sec.y+11,"font-size":10,fill:"#a5a5a5","font-weight":"600","letter-spacing":".4"});t.textContent=sec.title.toUpperCase();map.append(t)}
    for(const s of steps)for(const link of s.links){const a=positions[link],b=positions[s.id],x=13+(link%4)*7;const path=svg("path",{d:"M"+a.x+" "+(a.y+17)+" H"+x+" V"+(b.y+17)+" H"+b.x,fill:"none",stroke:s.id===current?"#ef974b":s.id<current?"#51817b":"#343434","stroke-width":s.id===current?1.6:1,"stroke-dasharray":s.id>current?"4 4":""});map.append(path)}
    for(const s of steps){
      const a=positions[s.id],active=s.id===current,built=s.id<current,color=active?"#ff963d":built?"#75b9ac":"#5d5d5d",node=svg("g",{class:"map-node",tabindex:0,role:"button","aria-label":"Step "+s.id+": "+s.title,"aria-current":active?"step":"false"});node.append(svg("rect",{x:a.x,y:a.y,width:276,height:34,rx:5,fill:active?"#292929":"#080808",stroke:color,"stroke-width":active?1.6:1}));const idx=svg("text",{x:a.x+9,y:a.y+15,fill:color,"font-size":10,"font-family":"monospace"});idx.textContent=String(s.id).padStart(2,"0");const label=svg("text",{x:a.x+30,y:a.y+14,fill:active?"#fff":built?"#d6d6d6":"#868686","font-size":10,"font-weight":active?"600":"400"});label.textContent=s.title;const small=svg("text",{x:a.x+30,y:a.y+26,fill:"#888","font-size":8});small.textContent=s.command?"TERMINAL · "+basename(s.path):basename(s.path);node.append(idx,label,small);node.addEventListener("click",()=>setStep(s.id));node.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setStep(s.id)}});map.append(node);
    }
    if(!$("coordinatePanel").hidden){const pos=positions[current];const scroll=$("mapScroll");const scale=map.getBoundingClientRect().width/336||1;scroll.scrollTop=Math.max(0,pos.y*scale-scroll.clientHeight/3)}
  }
  function setStep(v,updateHash=true){
    const parsed=Number(v);current=clamp(Number.isFinite(parsed)?Math.trunc(parsed):current,1,n);const s=steps[current-1];files=getSnapshot(current);selected=s.path;
    let parent="";for(const segment of s.path.split("/").slice(0,-1)){parent=parent?parent+"/"+segment:segment;collapsed.delete(parent)}collapsed.delete("");
    $("slider").value=current;$("jump").value=current;$("count").textContent=current+" / "+n;$("topStep").textContent="Step "+current+" / "+n;$("detailStep").textContent=current+" / "+n;
    $("phase").textContent=s.phase;$("block").textContent=s.title;$("goal").textContent=s.goal;
    $("percent").textContent=Math.round(current/n*100)+"%";$("progressText").textContent=current+" of "+n+" steps";$("progressBar").style.width=current/n*100+"%";
    $("prev").disabled=current===1;$("next").disabled=current===n;
    terminalOpen=!!s.command;renderTree();renderEditor();renderTerminal();renderSteps();renderMap();renderMentor();
    try{localStorage.setItem(key,String(current))}catch{}
    if(updateHash)history.replaceState(null,"","#step="+current);
    if(current===n)stopPlay();
  }
  let toastTimer;
  function toast(msg){$("toast").textContent=msg;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,1800)}
  async function copy(text){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const a=h("textarea","","");a.value=text;a.style.position="fixed";a.style.opacity="0";document.body.append(a);a.select();const ok=document.execCommand("copy");a.remove();if(!ok)throw Error("copy failed")}toast("Copied to clipboard")}catch{toast("Copy unavailable in this browser")}}
  const stopPlay=()=>{if(timer){clearInterval(timer);timer=null}$("play").textContent="▶";$("play").setAttribute("aria-label","Play steps")};
  $("play").onclick=()=>{if(timer){stopPlay();return}if(current===n)setStep(1);$("play").textContent="Ⅱ";$("play").setAttribute("aria-label","Pause steps");timer=setInterval(()=>setStep(current+1),2200)};
  $("next").onclick=()=>{stopPlay();setStep(current+1)};$("prev").onclick=()=>{stopPlay();setStep(current-1)};$("slider").oninput=e=>{stopPlay();setStep(e.target.value)};$("jump").onchange=e=>{stopPlay();setStep(e.target.value)};$("restart").onclick=()=>{stopPlay();setStep(1)};
  $("copyFile").onclick=()=>copy(files[selected]);$("copyBlock").onclick=()=>copy(files[selected].replace(/\n$/,"").split("\n").filter((_,i)=>lineIsActive(i+1)).join("\n"));$("copyCommand").onclick=()=>copy(steps[current-1].command||"");
  $("terminalToggle").onclick=()=>{terminalOpen=!terminalOpen;renderTerminal()};
  $("toggleExplorer").onclick=()=>{explorerOpen=!explorerOpen;$("workbench").classList.toggle("no-explorer",!explorerOpen);$("toggleExplorer").setAttribute("aria-expanded",String(explorerOpen))};
  function coordinates(open){$("coordinatePanel").hidden=!open;$("workbench").classList.toggle("coordinates-open",open);$("coordinatesBtn").setAttribute("aria-expanded",String(open));if(open)renderMap()}
  $("coordinatesBtn").onclick=()=>coordinates($("coordinatePanel").hidden);$("coordClose").onclick=()=>coordinates(false);
  function mentor(open){$("mentorPanel").hidden=!open;$("mentorBtn").setAttribute("aria-expanded",String(open));$("mobileMentor").setAttribute("aria-expanded",String(open));if(open){stopPlay();renderMentor();fitMentor()}}
  $("mentorBtn").onclick=()=>mentor($("mentorPanel").hidden);$("mobileMentor").onclick=()=>mentor($("mentorPanel").hidden);$("mentorClose").onclick=()=>mentor(false);
  function changeFont(delta){fontSize=clamp(fontSize+delta,12,24);$("mentorPanel").style.setProperty("--mentor-size",fontSize+"px")}
  $("fontDown").onclick=()=>changeFont(-1);$("fontUp").onclick=()=>changeFont(1);
  function fitMentor(){const m=$("mentorPanel"),r=m.getBoundingClientRect();m.style.left=clamp(r.left,6,Math.max(6,innerWidth-r.width-6))+"px";m.style.top=clamp(r.top,6,Math.max(6,innerHeight-r.height-6))+"px"}
  $("mentorReset").onclick=()=>{const m=$("mentorPanel");for(const x of ["left","top","width","height"])m.style.removeProperty(x);fontSize=15;changeFont(0);fitMentor()};
  const drag=$("mentorDrag"),resize=$("mentorResize"),m=$("mentorPanel");
  function motion(handle,isResize){
    handle.addEventListener("pointerdown",e=>{if(!isResize&&e.target.closest("button"))return;if(e.button!==0)return;e.preventDefault();handle.setPointerCapture(e.pointerId);const start=m.getBoundingClientRect(),x=e.clientX,y=e.clientY;
      const move=e=>{if(isResize){m.style.width=clamp(start.width+e.clientX-x,270,innerWidth-start.left-6)+"px";m.style.height=clamp(start.height+e.clientY-y,210,innerHeight-start.top-6)+"px"}else{m.style.left=clamp(start.left+e.clientX-x,6,innerWidth-start.width-6)+"px";m.style.top=clamp(start.top+e.clientY-y,6,innerHeight-start.height-6)+"px"}};
      const end=()=>{handle.removeEventListener("pointermove",move);handle.removeEventListener("pointerup",end);handle.removeEventListener("pointercancel",end)};
      handle.addEventListener("pointermove",move);handle.addEventListener("pointerup",end);handle.addEventListener("pointercancel",end);
    });
    handle.addEventListener("keydown",e=>{if(e.target!==handle||!e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();e.stopPropagation();const r=m.getBoundingClientRect(),dx=e.key==="ArrowRight"?16:e.key==="ArrowLeft"?-16:0,dy=e.key==="ArrowDown"?16:e.key==="ArrowUp"?-16:0;if(isResize){m.style.width=clamp(r.width+dx,270,innerWidth-r.left-6)+"px";m.style.height=clamp(r.height+dy,210,innerHeight-r.top-6)+"px"}else{m.style.left=(r.left+dx)+"px";m.style.top=(r.top+dy)+"px";fitMentor()}});
  }
  motion(drag,false);motion(resize,true);window.addEventListener("resize",()=>{if(!m.hidden)fitMentor()});
  window.addEventListener("hashchange",()=>{const i=hashStep();if(i)setStep(i,false)});
  // Replay arrows work regardless of focus (editor, buttons, explorer, terminal or mentor).
  // Shift+arrows on the focused mentor handles are reserved for moving/resizing.
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){if(!m.hidden)mentor(false);else coordinates(false);return}
    if(e.defaultPrevented||e.isComposing||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
    // Preserve text editing in any future editable controls; the current step number
    // and range inputs are replay controls and intentionally share the navigation shortcut.
    const target=e.target;
    if(target instanceof Element&&(target.isContentEditable||target.closest("textarea,select,input:not([type=number]):not([type=range]):not([type=button]):not([type=submit])")))return;
    e.preventDefault();
    stopPlay();
    const nextStep=clamp(current+(e.key==="ArrowRight"?1:-1),1,n);
    if(nextStep!==current)setStep(nextStep);
  });
  setStep(current);
})();
