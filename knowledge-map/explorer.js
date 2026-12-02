"use strict";
(async function(){
 if(new URLSearchParams(location.search).get("embed")==="1")document.body.classList.add("embedded");
 const $=id=>document.getElementById(id),html=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
 const button=(label,fn,cls)=>{const b=html("button",label,cls);b.type="button";b.onclick=fn;return b};
 const data=await fetch("expanded-network.json?edition=visual-inventory").then(r=>{if(!r.ok)throw Error("Network unavailable");return r.json()});
 const nodes=data.nodes,edges=data.edges,byId=new Map(nodes.map(n=>[n.id,n])),adj=new Map(nodes.map(n=>[n.id,[]]));
 for(const e of edges){adj.get(e.from).push(e);adj.get(e.to).push(e)}
 const concepts=nodes.filter(n=>n.type==="concept");
 let view="overview",trail=[],current="",profileTrail=[],lastFocus=null,layoutObserver=null; const expandedBranches=new Set();
 const marks=["∴","◇","⚖","◎","∑","⊙","⬡","⌁","✚","⚙","≋","⌘","✳","◉","Aa"];
 const other=(e,id)=>byId.get(e.from===id?e.to:e.from);
 const palette=n=>{const i=concepts.findIndex(c=>c.id===n.id);return i>=0?i:Math.max(0,concepts.findIndex(c=>adj.get(n.id).some(e=>other(e,n.id).id===c.id)))};
 const summary=n=>n.type==="concept"?adj.get(n.id).length+" connections":n.type==="person"?(n.era||"Foundational mind"):"Collective innovation";
 function highlight(){for(const b of $("map").querySelectorAll("[data-node]")){b.classList.toggle("selected",b.dataset.node===current);if(b.dataset.node===current)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")}}
 function card(n,edge){const wrap=html("article",undefined,"branch-card "+n.type);wrap.dataset.palette=String(palette(n)%5);wrap.dataset.node=n.id;const b=button("",()=>{lastFocus=b;if(n.type==="concept"&&!edge){navigate(n.id)}else{profileTrail=[];current="";select(n.id)}},"node "+n.type);b.dataset.node=n.id;b.setAttribute("aria-label",n.label+(n.type==="concept"&&!edge?", explore branch":", open profile"));const icon=html("span",n.type==="concept"?marks[palette(n)]:n.type==="collective"?"◇":n.label.split(/\s+/).slice(0,2).map(x=>x[0]).join(""),"node-mark");icon.setAttribute("aria-hidden","true");const copy=html("span",undefined,"node-copy");copy.append(html("strong",n.label),html("small",summary(n)));b.append(icon,copy,html("span","›","node-arrow"));wrap.append(b);if(edge){const link=button(edge.kind,()=>{lastFocus=link;edgeDetail(edge)},"relation");wrap.append(link)}return wrap}
 function edgeDetail(e){profileTrail=[];current="";highlight();const p=$("profile");p.replaceChildren(html("p","DOCUMENTED RELATIONSHIP","eyebrow"),html("h2",byId.get(e.from).label+" ↔ "+byId.get(e.to).label),html("p",e.kind,"small"),html("p",e.explanation));if(e.reference)reference(p,e.reference,"Supporting reference");for(const id of [e.from,e.to])p.append(button(byId.get(id).label,()=>select(id),"rel"));openDetail()}

 const colors=["#80d8ee","#e6b0f5","#f4c17e","#c0abff","#f6da87","#7dc6ff","#82e0bc","#b3df85","#f2a6bb","#f4b598","#90ced8","#8faaff","#c4a8f8","#78d8c3","#dfc6a1"];
 const svgNS="http://www.w3.org/2000/svg";
 function mindLayout(root){
  const layout=html("div",undefined,"branch-grid mind-layout"),left=html("div",undefined,"mind-side mind-left"),right=html("div",undefined,"mind-side mind-right"),wires=document.createElementNS(svgNS,"svg");
  wires.setAttribute("class","mind-wires");wires.setAttribute("aria-hidden","true");layout.append(wires,root,left,right);
  function draw(){
   if(!layout.isConnected)return;
   const rect=layout.getBoundingClientRect(),rr=root.getBoundingClientRect(),mobile=getComputedStyle(layout).gridTemplateColumns.split(" ").length===1;
   wires.setAttribute("viewBox","0 0 "+rect.width+" "+rect.height);wires.replaceChildren();
   const path=(a,b,color,vertical=mobile)=>{const p=document.createElementNS(svgNS,"path"),dx=b.x-a.x,dy=b.y-a.y;let d;if(vertical)d="M"+a.x+" "+a.y+" C"+a.x+" "+(a.y+dy*.62)+" "+(b.x-dx*.5)+" "+b.y+" "+b.x+" "+b.y;else d="M"+a.x+" "+a.y+" C"+(a.x+dx*.6)+" "+a.y+" "+(b.x-dx*.6)+" "+b.y+" "+b.x+" "+b.y;p.setAttribute("d",d);p.setAttribute("stroke",color);p.setAttribute("fill","none");p.setAttribute("stroke-width","2");p.setAttribute("stroke-linecap","round");wires.append(p)};
   for(const branch of layout.querySelectorAll(".mind-branch")){
    const head=branch.querySelector(".mind-head"),b=head.getBoundingClientRect(),isLeft=branch.parentElement===left,col=branch.style.getPropertyValue("--tone");
    const start=mobile?{x:rr.left-rect.left+14,y:rr.bottom-rect.top}:{x:(isLeft?rr.left:rr.right)-rect.left,y:rr.top+rr.height/2-rect.top};
    const end={x:(mobile?b.left:isLeft?b.right:b.left)-rect.left,y:b.top+b.height/2-rect.top};path(start,end,col);
    for(const child of branch.querySelectorAll(".mind-leaf")){
     const c=child.getBoundingClientRect(),stacked=mobile||c.top>=b.bottom;const a=stacked?{x:b.left-rect.left+12,y:b.bottom-rect.top}:{x:(isLeft?b.left:b.right)-rect.left,y:b.top+b.height/2-rect.top};
     path(a,{x:(stacked?c.left:isLeft?c.right:c.left)-rect.left,y:c.top+c.height/2-rect.top},col,stacked);
    }
   }
  }
  for(const [i,n] of concepts.entries()){
   const branch=html("section",undefined,"mind-branch");branch.style.setProperty("--tone",colors[i]);const head=html("div",undefined,"mind-head"),main=card(n);main.style.setProperty("--tone",colors[i]);
   const childList=html("div",undefined,"mind-children");childList.id="branch-children-"+n.id;
   const toggle=button("",()=>{if(expandedBranches.has(n.id))expandedBranches.delete(n.id);else expandedBranches.add(n.id);update();draw()},"mind-expand");
   toggle.setAttribute("aria-controls",childList.id);
   function update(){
    const open=expandedBranches.has(n.id);toggle.textContent=open?"−":"+";toggle.setAttribute("aria-label",(open?"Collapse ":"Expand ")+n.label);toggle.setAttribute("aria-expanded",String(open));childList.hidden=!open;childList.replaceChildren();
    if(open)for(const e of adj.get(n.id)){const otherNode=other(e,n.id),leaf=button(otherNode.label,()=>{lastFocus=leaf;profileTrail=[];current="";select(otherNode.id)},"mind-leaf");leaf.dataset.node=otherNode.id;leaf.setAttribute("aria-label",otherNode.label+", open profile from "+n.label);leaf.append(html("small",otherNode.type==="concept"?"Related idea":otherNode.type==="collective"?"Collective innovation":"Thinker"));childList.append(leaf)}
    branch.classList.toggle("is-expanded",open);highlight()
   }
   head.append(main,toggle);branch.append(head,childList);(i<8?left:right).append(branch);update();
  }
  layoutObserver=new ResizeObserver(draw);layoutObserver.observe(layout);requestAnimationFrame(draw);return layout;
 }
 function render(){const map=$("map");layoutObserver?.disconnect();layoutObserver=null;map.dataset.view=view;map.replaceChildren();$("back").disabled=!trail.length;$("overview").setAttribute("aria-pressed",String(view==="overview"));$("all-nodes").setAttribute("aria-pressed",String(view==="nodes"));$("all-links").setAttribute("aria-pressed",String(view==="links"));
 const focus=byId.get(view),title=html("h2",view==="overview"?"Human knowledge":view==="nodes"?"Complete node index":view==="links"?"Relationship index":focus.label,"map-title");title.tabIndex=-1;const root=html("div",undefined,"map-root");root.append(html("span",view==="overview"?"ORIGIN · ONE CONNECTED WORLD":focus?"FOCUSED CONNECTIONS":"COMPLETE NETWORK","eyebrow"),title,html("p",view==="overview"?"Choose any of the fifteen connected ideas. Explore the minds and documented relationships behind it.":view==="nodes"?"All people, shared ideas and collective innovations.":view==="links"?"Every recorded relationship, with its explanation available on selection.":focus.contribution));if(focus){const read=button("Read this profile",()=>{lastFocus=read;profileTrail=[];current="";select(focus.id)},"root-profile");root.append(read)}if(view==="overview"){map.append(mindLayout(root));$("hint").textContent=concepts.length+" branches · + reveals connected minds · select a topic for its full network";highlight();return}map.append(root);
 if(view==="links"){const list=html("div",undefined,"relationship-index");for(const e of edges){const b=button("",()=>{lastFocus=b;edgeDetail(e)},"edge");b.append(html("strong",byId.get(e.from).label+" ↔ "+byId.get(e.to).label),html("small",e.kind));list.append(b)}map.append(list)}
 else {const grid=html("div",undefined,"branch-grid"+(view==="nodes"?" index-grid":""));if(view==="overview"){for(const n of concepts)grid.append(card(n))}else if(view==="nodes"){for(const n of nodes)grid.append(card(n))}else{for(const e of adj.get(focus.id))grid.append(card(other(e,focus.id),e))}map.append(grid)}
 $("hint").textContent=view==="overview"?concepts.length+" branches · tap to explore":view==="nodes"?nodes.length+" nodes":view==="links"?edges.length+" relationships":adj.get(focus.id).length+" documented connections";highlight()
 }
 function navigate(next,record=true){if(next===view)return;if(record)trail.push(view);view=next;closeDetail(false);render();$("canvas").scrollTop=0;$("map").querySelector("h2").focus({preventScroll:true})}
 function closeDetail(restore=true){$("detail").hidden=true;current="";profileTrail=[];highlight();if(restore&&lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
  function reference(parent,url,label){try{if(new URL(url).protocol!=="https:")return;const a=html("a",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";const wrap=html("p");wrap.append(a);parent.append(wrap)}catch{}}
 function openDetail(){ $("detail").hidden=false;$("profile").scrollTop=0;$("close").focus({preventScroll:true})}
 function select(id){const n=byId.get(id);if(!n)return;if(current&&current!==id)profileTrail.push(current);current=id;highlight();const p=$("profile");p.replaceChildren(html("p",n.type==="person"?"FOUNDATIONAL MIND":n.type==="concept"?"CONNECTED IDEA":"COLLECTIVE INNOVATION","eyebrow"),html("h2",n.label),html("p",n.era||"","small"));const photo=n.visual||n.portrait||(n.profile?.portrait?{url:n.profile.portrait,source:n.profile.imageSource,credit:n.profile.credit,license:n.profile.license,kind:n.profile.portraitKind}:null);if(photo){const img=html("img");img.src=photo.url;img.alt=n.label+" — "+photo.kind;img.loading="lazy";img.referrerPolicy="no-referrer";img.onerror=()=>{img.replaceWith(html("div",n.label.split(/\s+/).slice(0,3).map(x=>x[0]).join(""),"atlas-name-emblem"))};p.append(img,html("p",photo.kind+" · "+photo.credit+" · "+photo.license,"portrait-credit"));if(photo.source)reference(p,photo.source,"Original image and license");if(photo.originalSource)reference(p,photo.originalSource,"Original source");if(photo.licenseUrl)reference(p,photo.licenseUrl,"License terms")}else if(n.type==="person"){p.append(html("div",n.label.split(/\s+/).slice(0,3).map(x=>x[0]).join(""),"atlas-name-emblem"),html("p","Name emblem · not a historical portrait.","small"))}
 p.append(html("p",n.contribution));const bio=n.biography||n.profile?.biography;if(bio){for(const s of bio.sections){p.append(html("h3",s.heading),html("p",s.text))}if(bio.references?.length){p.append(html("h3","Sources and further reading"));for(const ref of bio.references)reference(p,ref.url,ref.label)}}else if(n.type==="concept"){p.append(html("p","This is a shared conceptual connection, not a claim of historical influence.","small"))}for(const url of n.references||[])if(!bio?.references?.some(ref=>ref.url===url))reference(p,url,"Further reading");
 const actions=html("div",undefined,"profile-actions");const back=button("← Previous profile",()=>{const prev=profileTrail.pop();if(prev){current="";select(prev)}});back.disabled=!profileTrail.length;actions.append(back,button("Explore this node’s connections →",()=>{closeDetail(false);navigate(id)}));p.append(actions,html("h3","Explore connected ideas and minds"));for(const e of adj.get(id)){const other=byId.get(e.from===id?e.to:e.from),b=html("button",other.label,"rel");b.append(html("small",e.kind));b.onclick=()=>select(other.id);p.append(b);const info=html("p",e.explanation,"small");p.append(info);if(e.reference)reference(p,e.reference,"Relationship reference")}openDetail()}

 $("overview").onclick=()=>navigate("overview");$("all-nodes").onclick=()=>navigate("nodes");$("all-links").onclick=()=>navigate("links");$("back").onclick=()=>{if(trail.length)navigate(trail.pop(),false)};$("close").onclick=()=>closeDetail();
 $("search").oninput=e=>{const q=e.target.value.toLowerCase().trim(),m=$("matches");m.replaceChildren();if(!q)return;const results=nodes.filter(n=>(n.label+" "+(n.sourceName||"")+" "+n.contribution).toLowerCase().includes(q)).slice(0,30);if(!results.length)m.append(html("p","No matching nodes","small"));for(const n of results){const b=button(n.label,()=>{$("options").open=false;lastFocus=$("options").querySelector("summary");profileTrail=[];current="";select(n.id)});m.append(b)}};
 $("hide").onclick=()=>{$("options").open=false;$("options").querySelector("summary").focus()};
 let size=1;const resize=delta=>{size=Math.max(.9,Math.min(1.3,size+delta));$("map").style.setProperty("--map-size",String(size));$("size-status").textContent=Math.round(size*100)+"%"};$("zoom-in").onclick=()=>resize(.1);$("zoom-out").onclick=()=>resize(-.1);$("reset").onclick=()=>{size=1;resize(0);expandedBranches.clear();if(view!=="overview")navigate("overview");else{render();$("canvas").scrollTop=0}};
 $("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $("workspace").requestFullscreen()}catch{$("hint").textContent="Fullscreen unavailable; the standalone map can still be opened."}};
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("detail").hidden)closeDetail();else $("options").open=false}});
 $("count").textContent=data.counts.people+" minds · "+data.counts.edges+" connections";$("atlas-stats").textContent=data.counts.nodes+" nodes · "+data.counts.edges+" relationships";render();
 const requested=new URLSearchParams(location.search).get("mind");if(requested&&byId.has(requested)){if(byId.get(requested).type==="concept")navigate(requested);select(requested)}
})().catch(err=>{document.getElementById("count").textContent="The network could not load.";document.getElementById("hint").textContent=String(err.message)});
