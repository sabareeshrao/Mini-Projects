(()=>{"use strict";
const lessons=window.MINI_MENTOR||{},ide=window.CODE_IDE;
if(!ide)return;
const $=id=>document.getElementById(id),panel=$("mentorPanel"),body=$("mentorBody"),header=$("mentorDrag"),resizeHandle=$("mentorResize"),launchers=[$("mentorBtn"),$("mobileMentorBtn")],fontDown=$("mentorFontDown"),fontUp=$("mentorFontUp"),storageKey=window.MINI_PROJECT.projectId+".orange-workbench.mentor.window.v1";
const eventId=e=>e?.id||"intro";
const explainedSteps=ide.replay.map((e,i)=>Object.hasOwn(lessons,eventId(e))?i+1:0).filter(Boolean);
const firstStep=explainedSteps[0]||0,lastStep=explainedSteps.at(-1)||0;
let fontSize=15,geometry=null,relativeGeometry=null,drag=null,renderedStep=null,opener=null,saveTimer=null,initialOpen=true;
try{const saved=JSON.parse(localStorage.getItem(storageKey)||"null");if(typeof saved?.open==="boolean")initialOpen=saved.open;if(Number.isFinite(saved?.fontSize))fontSize=Math.min(24,Math.max(12,saved.fontSize));if(saved?.geometry&&["x","y","w","h"].every(k=>Number.isFinite(saved.geometry[k])))geometry=saved.geometry;if(saved?.relativeGeometry&&["x","y","w","h"].every(k=>Number.isFinite(saved.relativeGeometry[k])))relativeGeometry=saved.relativeGeometry}catch{}
const clamp=(v,min,max)=>Math.min(Math.max(min,max),Math.max(min,v));
function viewport(){return{w:document.documentElement.clientWidth,h:window.innerHeight}}
function constrain(r){const {w:vw,h:vh}=viewport(),margin=8,top=Math.min(51,Math.max(margin,vh-160));const w=clamp(r.w,Math.min(310,vw-2*margin),Math.max(1,vw-2*margin));const h=clamp(r.h,Math.min(230,vh-top-margin),Math.max(1,vh-top-margin));return{x:clamp(r.x,margin,vw-w-margin),y:clamp(r.y,top,vh-h-margin),w,h}}
function defaultGeometry(){const {w:vw,h:vh}=viewport();const w=Math.min(Math.max(310,vw*.30),vw-16),h=Math.min(Math.max(230,vh*.61),vh-59);return constrain({x:vw-w-Math.max(12,vw*.012),y:vh-h-Math.max(20,vh*.07),w,h})}
function proportionalGeometry(){if(!relativeGeometry)return geometry||defaultGeometry();const {w:vw,h:vh}=viewport();return{x:relativeGeometry.x*vw,y:relativeGeometry.y*vh,w:relativeGeometry.w*vw,h:relativeGeometry.h*vh}}
function layout(r,keepRatio=false){geometry=constrain(r);if(!keepRatio||!relativeGeometry){const {w:vw,h:vh}=viewport();relativeGeometry={x:geometry.x/vw,y:geometry.y/vh,w:geometry.w/vw,h:geometry.h/vh}}Object.assign(panel.style,{left:geometry.x+"px",top:geometry.y+"px",width:geometry.w+"px",height:geometry.h+"px",right:"auto",bottom:"auto"})}
function saveNow(){clearTimeout(saveTimer);saveTimer=null;try{localStorage.setItem(storageKey,JSON.stringify({fontSize,geometry,relativeGeometry,open:!panel.hidden}))}catch{}}
function persist(){clearTimeout(saveTimer);saveTimer=setTimeout(saveNow,150)}
function setFont(n){fontSize=clamp(n,12,24);panel.style.setProperty("--mentor-font",fontSize+"px");fontDown.disabled=fontSize===12;fontUp.disabled=fontSize===24;persist()}
function inline(parent,text){for(const [i,part] of String(text).split("`").entries()){if(i%2){const c=document.createElement("code");c.textContent=part;parent.append(c)}else parent.append(document.createTextNode(part))}}
function addText(parent,tag,text){const el=document.createElement(tag);inline(el,text);parent.append(el);return el}
function render(force=false){const step=ide.state.step;if(!force&&step===renderedStep)return;renderedStep=step;const event=ide.replay[step-1],lesson=lessons[eventId(event)];$("mentorStep").textContent="Step "+step+" / "+ide.replay.length;$("mentorCoverage").textContent=explainedSteps.length+" / "+ide.replay.length+" explained";
$("mentorSource").textContent=event?.kind==="review"?"Learning review":event?.kind==="result"?"Final project output":event?.kind==="setup"?"Terminal · "+(event.folder||"Project workspace"):event?(event.path+(event.block?" · L"+event.block.start+"–"+event.block.end:" · File creation")):"Before writing code";
$("mentorSource").title=$("mentorSource").textContent;body.replaceChildren();
if(lesson){addText(body,"h3",lesson.title);
if(Array.isArray(lesson.lines)){
 if(lesson.overview){const overview=addText(body,"p",lesson.overview);overview.className="mentor-step-overview"}
 const stack=document.createElement("div");stack.className="mentor-line-list";
 for(const item of lesson.lines){const entry=document.createElement("div");entry.className="mentor-line-entry";const chip=document.createElement("code");chip.className="mentor-code-chip";chip.textContent=item.code;const explanation=document.createElement("p");explanation.textContent=item.explanation;entry.append(chip,explanation);stack.append(entry)}
 if(lesson.lines.length)body.append(stack);
}else{addText(body,"p",lesson.intro);for(const section of lesson.sections){addText(body,"h4",section.title);if(section.text)addText(body,"p",section.text);if(section.items){const ul=document.createElement("ul");for(const item of section.items)addText(ul,"li",item);body.append(ul)}}}}
else{addText(body,"h3",step===0?"Ready to start?":"Explanation not added yet");addText(body,"p",step===0?"The first "+explainedSteps.length+" replay steps have mentor explanations. Start the build to learn the reason behind each change.":"Mentor narration currently covers steps "+firstStep+"–"+lastStep+". This step has not been written yet.");if(firstStep){const b=document.createElement("button");b.type="button";b.className="mentor-empty-action";b.textContent="Go to step "+firstStep;b.onclick=()=>{if($("playReplay").getAttribute("aria-pressed")==="true")$("playReplay").click();ide.setStep(firstStep);render(true)};body.append(b)}}
if(lesson?.interview){
 const interview=document.createElement("section");interview.className="mentor-interview";
 addText(interview,"h4","Interview question");
 const question=addText(interview,"p",lesson.interview.question);question.className="mentor-interview-question";
 const answer=addText(interview,"p",lesson.interview.answer);answer.className="mentor-interview-answer";
 body.append(interview);
}
if(lesson?.review){const title=addText(body,"h4","What I can confidently do");title.className="mentor-review-title";body.append(window.createMiniChecklist())}
body.scrollTop=0}
function setOpen(open,from=null,focus=true){if(from)opener=from;panel.hidden=!open;for(const b of launchers)b.setAttribute("aria-expanded",String(open));if(open){layout(proportionalGeometry(),true);render(true);if(focus)$("mentorClose").focus({preventScroll:true})}else if(focus&&opener&&opener.getClientRects().length)opener.focus({preventScroll:true});saveNow()}
for(const b of launchers)b.addEventListener("click",()=>setOpen(panel.hidden,b));
$("mentorClose").addEventListener("click",()=>setOpen(false));
fontDown.addEventListener("click",()=>setFont(fontSize-1));fontUp.addEventListener("click",()=>setFont(fontSize+1));
$("mentorReset").addEventListener("click",()=>{layout(defaultGeometry());setFont(15);persist()});
function startDrag(e,kind,handle){if(e.button!==0||(kind==="move"&&e.target.closest("button")))return;e.preventDefault();drag={kind,id:e.pointerId,x:e.clientX,y:e.clientY,rect:{...geometry},handle};handle.setPointerCapture(e.pointerId)}
function moveDrag(e){if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,r=drag.rect; if(drag.kind==="move")layout({...r,x:r.x+dx,y:r.y+dy});else{const {w:vw,h:vh}=viewport();layout({...r,w:Math.min(r.w+dx,vw-r.x-8),h:Math.min(r.h+dy,vh-r.y-8)})}}
function endDrag(e){if(!drag||drag.id!==e.pointerId)return;drag=null;persist()}
for(const [handle,kind] of [[header,"move"],[resizeHandle,"resize"]]){handle.addEventListener("pointerdown",e=>startDrag(e,kind,handle));handle.addEventListener("pointermove",moveDrag);for(const t of ["pointerup","pointercancel","lostpointercapture"])handle.addEventListener(t,endDrag);handle.addEventListener("keydown",e=>{if(!e.shiftKey||e.target!==handle||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();e.stopPropagation();const x=e.key==="ArrowLeft"?-12:e.key==="ArrowRight"?12:0,y=e.key==="ArrowUp"?-12:e.key==="ArrowDown"?12:0;if(kind==="move")layout({...geometry,x:geometry.x+x,y:geometry.y+y});else{const {w:vw,h:vh}=viewport();layout({...geometry,w:Math.min(geometry.w+x,vw-geometry.x-8),h:Math.min(geometry.h+y,vh-geometry.y-8)})}persist()})}
panel.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key))e.stopPropagation()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();setOpen(false)}},true);
window.addEventListener("resize",()=>{if(!panel.hidden)layout(proportionalGeometry(),true);persist()});
new MutationObserver(()=>{if(!panel.hidden)render()}).observe($("detailStep"),{childList:true,characterData:true,subtree:true});
setFont(fontSize);
setOpen(initialOpen,null,false);
window.addEventListener("pagehide",saveNow);
})();
