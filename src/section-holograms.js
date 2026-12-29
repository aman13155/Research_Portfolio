/* Small scene-specific Three.js perspective projections, rendered on Canvas 2D so
   every scene works even on browsers without a GPU/WebGL2. One shared 30fps loop. */
import { PerspectiveCamera, Vector3, Euler, Matrix4 } from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-width: 760px)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t;
const cam=new PerspectiveCamera(41,1,0.1,40);
cam.position.set(0,0,5.25);cam.updateMatrixWorld();
const matrix=new Matrix4(), euler=new Euler(), tmp=new Vector3(), aim=new Vector3(), normal=new Vector3(), edgeA=new Vector3(), edgeB=new Vector3(), lightDir=new Vector3(-.35,.7,.85).normalize();
const colors={dark:['#8df9ef','#8ea9ff','#ab9af9'],light:['#127b8d','#315ab0','#6946ab']};

function model(){
  const points=[], edges=[],faces=[];
  const add=(x,y,z,c=0,size=1)=>{points.push({v:new Vector3(x,y,z),c,size});return points.length-1};
  const edge=(a,b,c=0,w=1)=>edges.push([a,b,c,w]);
  const path=(f,n,c=0,close=false,size=.5)=>{
    const start=points.length;
    for(let i=0;i<n;i++){const p=f(i/(close?n:n-1),i);add(...p,c,size);if(i)edge(start+i-1,start+i,c,.9);}
    if(close)edge(start+n-1,start,c,.9);
    return Array.from({length:n},(_,i)=>start+i);
  };
  const ring=(r,plane=0,c=0,center=[0,0,0],n=44)=>path(t=>{
    const x=r*Math.cos(TAU*t),y=r*Math.sin(TAU*t);
    const p=plane===0?[x,y,0]:plane===1?[x,0,y]:[0,x,y];
    return p.map((x,i)=>x+center[i]);
  },n,c,true,.04);
  function box(x,y,z,w,h,d,c=0){
    const ids=[];for(let i=0;i<8;i++)ids.push(add(x+(i&1?1:-1)*w/2,y+(i&2?1:-1)*h/2,z+(i&4?1:-1)*d/2,c,.7));
    for(let i=0;i<8;i++)for(const bit of [1,2,4])if(!(i&bit))edge(ids[i],ids[i|bit],c,1.1);
    for(const q of [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])faces.push([q.map(i=>ids[i]),c]);
    return ids;
  }
  return {points,edges,faces,add,edge,path,ring,box};
}
const create={
  projects(){const m=model();m.box(0,0,0,1.12,1.12,1.12,0);m.box(-.95,.35,-.4,.49,.49,.49,1);m.box(.95,-.35,.4,.49,.49,.49,2);m.ring(1.34,1,1);m.ring(1.41,0,0);return m;},
  about(){const m=model();m.ring(1.15,0,0);m.ring(1.15,1,1);m.ring(1.15,2,2);m.box(0,0,0,.42,.42,.42,0);m.add(0,0,0,0,2.3);return m;},
  publications(){const m=model();const helix=(phase,c)=>m.path(t=>[Math.cos(t*TAU*1.65+phase)*.75,(t-.5)*2.6,Math.sin(t*TAU*1.65+phase)*.75],38,c,false,.4);const a=helix(0,0),b=helix(Math.PI,1);for(let i=0;i<a.length;i+=2){m.edge(a[i],b[i],2,1.35);m.points[a[i]].size=1.2;m.points[b[i]].size=1.2;}m.ring(1.12,1,0,[0,-1.41,0],50);m.ring(1.12,1,1,[0,1.41,0],50);return m;},
  casestudies(){const m=model();const nodes=[];for(let i=0;i<25;i++){const y=1-2*i/24,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996;nodes.push(m.add(Math.cos(a)*r*1.18,y*1.18,Math.sin(a)*r*1.18,i%3,1.25));}
    for(let i=0;i<nodes.length;i++){const v=m.points[i].v;const near=m.points.map((p,j)=>[j,p.v.distanceToSquared(v)]).filter(p=>p[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3);for(const [j] of near)if(i<j)m.edge(i,j,(i+j)%3,.65)}return m;},
  experience(){const m=model();[-.88,-.3,.3,.88].forEach((x,i)=>{const h=.65+i*.46;m.box(x,h/2-1.0,0,.34,h,.48,i%3)});m.path(t=>[(t-.5)*2.36,-.95+t*2.12,-.42],7,0,false,1.1);m.ring(1.37,1,1,[0,-1.02,0]);return m;},
  skills(){const m=model();const R=.94,r=.37,N=36,M=10;for(let u=0;u<N;u++)for(let v=0;v<M;v++){const a=TAU*u/N,b=TAU*v/M;m.add((R+r*Math.cos(b))*Math.cos(a),(R+r*Math.cos(b))*Math.sin(a),r*Math.sin(b),(u%10<5?0:1),.12);}for(let u=0;u<N;u++)for(let v=0;v<M;v++){const i=u*M+v;m.edge(i,((u+1)%N)*M+v,0,.58);if(u%2===0)m.edge(i,u*M+(v+1)%M,1,.9);if(u%3===0&&v%2===0)m.faces.push([[i,((u+1)%N)*M+v,((u+1)%N)*M+(v+1)%M,u*M+(v+1)%M],1]);}m.ring(1.37,1,2);return m;},
  education(){const m=model();[-.65,0,.65].forEach((y,i)=>{m.box(0,y,0,1.6,.15,.94,i%3);m.path(t=>[(t-.5)*1.25,y+.1,.48],5,0,false,.25);});m.ring(1.28,1,1,[0,-.97,0]);return m;},
  certs(){const m=model();m.ring(.95,0,0);m.ring(1.14,0,1);m.ring(1.14,0,2,[0,0,-.14]);const a=m.add(-.53,.02,0,0,1.3),b=m.add(-.12,-.36,0,0,1.5),c=m.add(.59,.43,0,0,1.3);m.edge(a,b,0,2.4);m.edge(b,c,0,2.4);for(let i=0;i<12;i++){const t=i*TAU/12,aa=m.add(Math.cos(t)*.98,Math.sin(t)*.98,0,1,.3),bb=m.add(Math.cos(t)*1.14,Math.sin(t)*1.14,0,1,.4);m.edge(aa,bb,1,1);}return m;},
  journey(){const m=model();m.path(t=>[Math.cos(TAU*t*1.35)*.75,(t-.5)*2.5,Math.sin(TAU*t*1.35)*.75],49,0,false,.3);for(let i=0;i<5;i++){const t=i/4,a=TAU*t*1.35;m.add(Math.cos(a)*.75,(t-.5)*2.5,Math.sin(a)*.75,1,2);m.ring(.92,1,2,[0,(t-.5)*2.5,0],28);}return m;},
  contact(){const m=model();for(let lat=-2;lat<=2;lat++){const v=lat*Math.PI/6;m.ring(1.07*Math.cos(v),1,0,[0,1.07*Math.sin(v),0],32);}for(let i=0;i<6;i++){const f=i*TAU/6;m.path(t=>[Math.sin(t*TAU)*Math.cos(f)*1.07,Math.cos(t*TAU)*1.07,Math.sin(t*TAU)*Math.sin(f)*1.07],32,1,true,.07);}m.ring(1.4,0,2);return m;}
};
const scenes=[];
function slotFor(id,section,canvas){
  if(id==='projects'){
    const heading=section.querySelector('.gallery-heading');
    const title=heading.querySelector('div');title.classList.add('chapter-title');
    heading.classList.add('chapter-gallery');heading.insertBefore(canvas,heading.querySelector('.secondary'));return title;
  }
  if(id==='about'){
    const title=section.querySelector('.sec'),wrap=document.createElement('div');wrap.className='chapter-about';
    title.before(wrap);wrap.append(title,canvas);title.classList.add('chapter-title');return title;
  }
  if(id==='contact'){
    const parent=section.querySelector('.foot-intro');const title=parent.querySelector('h3');
    title.classList.add('chapter-title');parent.append(canvas);return title;
  }
  const title=section.querySelector('.sec');
  const heading=document.createElement('div');heading.className='chapter-heading';title.before(heading);
  heading.append(title,canvas);title.classList.add('chapter-title');return title;
}
for(const [id,build] of Object.entries(create)){
  const section=document.getElementById(id);if(!section)continue;
  const panel=document.createElement('div');panel.className='chapter-visual';panel.setAttribute('aria-hidden','true');
  const canvas=document.createElement('canvas');canvas.className='chapter-canvas';panel.append(canvas);
  const title=slotFor(id,section,panel);const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx){panel.remove();continue;}
  const graph=build();
  scenes.push({id,panel,canvas,ctx,title,section,graph,visible:false,started:false,phase:0,x:0,y:0,w:1,h:1,dolly:0,pan:0,amount:{v:1},scroll:{entry:1,progress:0},tween:null});
  section.classList.add('chapter-section');
}
root.classList.add('chapter-fx');
root.dataset.chapterMotionEngine='threejs-gsap';
root.dataset.gsapVersion=gsap.version;
const hero=document.getElementById('intro');
const button=document.getElementById('particleMotion');
const paused=()=>reduced.matches||button?.dataset.playing==='false';
let pointerX=0,pointerY=0,raf=0,last=0;
let scrollTweens=[],scrollState=null,refreshTimer=0;
const depthCards=[...document.querySelectorAll(".fx-tilt:not(.portrait-area):not(.project-card),.about-copy,.cf")];
depthCards.forEach(el=>el.classList.add("chapter-depth-card"));
const pal=s=>{
  const h=Number(s.section.dataset.cinemaHue),secondary=Number(s.section.dataset.cinemaSecondary),dark=root.dataset.theme==='dark';
  if(!Number.isFinite(h)||!Number.isFinite(secondary))return colors[dark?'dark':'light'];
  const preset=window.PortfolioThemes?.get();
  return [`hsl(${h} 95% ${dark?76:35}%)`,`hsl(${secondary} 88% ${dark?74:37}%)`,preset?.reactor?(dark?preset.reactor:preset.reactorInk):`hsl(${(h+36)%360} 82% ${dark?80:36}%)`];
};
function resize(s){
  const b=s.panel.getBoundingClientRect();
  s.w=Math.max(1,b.width);s.h=Math.max(1,b.height);
  const ratio=Math.min(devicePixelRatio||1,1.6);
  s.canvas.width=Math.round(s.w*ratio);s.canvas.height=Math.round(s.h*ratio);s.ctx.setTransform(ratio,0,0,ratio,0,0);
  draw(s,0);
}
function draw(s,dt){
  const {ctx,w,h,graph}=s;if(w<=1||h<=1)return;
  const dark=root.dataset.theme==='dark',preset=window.PortfolioThemes?.get()||{speed:1,glow:1};
  const armor=preset.id?.startsWith('iron-armor'),c=armor?(dark?['#8df4ff','#ffd17d','#f65446']:['#087b91','#9d681a','#bf2835']):pal(s);
  const scrollAngle=s.scroll.progress*TAU*.68;
  if(!paused()){
    s.phase+=dt/1000*preset.speed;
    const box=s.panel.getBoundingClientRect(),scroll=clamp((box.top+h/2-innerHeight/2)/innerHeight,-.85,.85);
    const desired=1-clamp(Math.abs(scroll)*1.35),ease=1-Math.exp(-dt/230);
    s.dolly=lerp(s.dolly,desired,ease);s.pan=lerp(s.pan,scroll,ease);
    const p=fine.matches&&!compact.matches?1:0;
    s.x=lerp(s.x,pointerX*p*.25,Math.min(dt/160,1));s.y=lerp(s.y,pointerY*p*.18,Math.min(dt/160,1));
    euler.set(.27+s.y+scroll*.55+(.5-s.scroll.entry)*.35,s.phase*(s.id==='certs'?.32:.48)+s.x+.4+scrollAngle,.12+Math.sin(s.phase*.44)*.14);
  } else euler.set(.27+s.y,s.phase*(s.id==='certs'?.32:.48)+s.x+.4+scrollAngle,.12);
  matrix.makeRotationFromEuler(euler);
  const zoom=paused()?0:s.dolly,pan=paused()?0:s.pan;
  cam.position.set(s.x*.65,pan*.29+s.y*.3,5.85-.93*zoom);
  aim.set(-s.x*.08,-pan*.10,0);cam.lookAt(aim);cam.fov=43-3.6*zoom;cam.aspect=w/h;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  s.panel.dataset.cameraDolly=(5.85-.93*zoom).toFixed(2);
  const scale=(compact.matches?.98:1.22)*(.79+.21*s.amount.v)*(.86+.14*s.scroll.entry);
  const projected=graph.points.map(({v,c,size})=>{
    tmp.copy(v).multiplyScalar(scale).applyMatrix4(matrix);const depth=tmp.z; const world=tmp.clone();tmp.project(cam);
    return {x:(tmp.x*.5+.5)*w,y:(-.5*tmp.y+.5)*h+Math.sin(s.phase*.8)*h*.022,depth,c,size,world};
  });
  // Keep tall rotating models wholly inside their viewport at any angle or aspect ratio.
  const pad=compact.matches?7:10;
  let extentX=1,extentY=1;
  for(const p of projected){extentX=Math.max(extentX,Math.abs(p.x-w*.5));extentY=Math.max(extentY,Math.abs(p.y-h*.5));}
  const fit=Math.min(1,Math.max(.2,(w*.5-pad)/extentX),Math.max(.2,(h*.5-pad)/extentY))*(.84+.15*zoom);
  for(const p of projected){p.x=w*.5+(p.x-w*.5)*fit;p.y=h*.5+(p.y-h*.5)*fit;}
  ctx.clearRect(0,0,w,h);
  // Projector aperture and two separated optical guide rings: gold metal,
  // cyan scan plane and a red moving energy trace.
  if(armor){
    const cx=w*.5,cy=h*.83,rr=Math.min(w*.31,h*.43);
    ctx.save();ctx.translate(cx,cy);ctx.scale(1,.23);
    for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,rr*(.76+i*.19),0,TAU);ctx.strokeStyle=c[i%3];ctx.globalAlpha=dark?.42:.31;ctx.lineWidth=1.3;ctx.stroke();}
    ctx.beginPath();ctx.arc(0,0,rr*1.12,s.phase*.8,s.phase*.8+1.45);ctx.strokeStyle=c[0];ctx.globalAlpha=.92;ctx.lineWidth=2.0;ctx.stroke();
    ctx.restore();ctx.globalAlpha=1;
    const beam=ctx.createLinearGradient(0,h*.13,0,cy);beam.addColorStop(0,'transparent');beam.addColorStop(1,dark?'#57e5ff1d':'#1b8ba716');
    ctx.beginPath();ctx.moveTo(cx-rr*.83,cy);ctx.lineTo(cx-rr*.51,h*.1);ctx.lineTo(cx+rr*.51,h*.1);ctx.lineTo(cx+rr*.83,cy);ctx.closePath();ctx.fillStyle=beam;ctx.fill();
  }
  // A soft luminous platform, transparent geometric faces and pulsing energy nodes.
  const ground=ctx.createRadialGradient(w*.5,h*.82,0,w*.5,h*.82,w*.34);
  const base=window.PortfolioThemes?.effectColors(dark)[0]||'53,222,240';
  ground.addColorStop(0,'rgba('+base+','+(dark?.29:.15)*preset.glow+')');
  ground.addColorStop(1,'rgba(35,130,175,0)');
  ctx.save();ctx.translate(w*.5,h*.82);ctx.scale(1,.27);ctx.translate(-w*.5,-h*.82);
  ctx.fillStyle=ground;ctx.fillRect(0,0,w,h*2);ctx.restore();
  const faceFrames=graph.faces.map(([ids,col])=>({ids,col,z:ids.reduce((n,i)=>n+projected[i].depth,0)/ids.length})).sort((a,b)=>a.z-b.z);
  for(const {ids,col,z} of faceFrames){
    const p=projected[ids[0]];ctx.beginPath();ctx.moveTo(p.x,p.y);
    for(let j=1;j<ids.length;j++){const q=projected[ids[j]];ctx.lineTo(q.x,q.y);}
    ctx.closePath();
    // Light the translucent faces from the actual rotated surface normal.
    const v0=projected[ids[0]].world,v1=projected[ids[1]].world,v2=projected[ids[2]].world;
    edgeA.subVectors(v1,v0);edgeB.subVectors(v2,v0);normal.crossVectors(edgeA,edgeB).normalize();
    const diffuse=Math.abs(normal.dot(lightDir)),fresnel=Math.pow(1-Math.abs(normal.z),2);
    const shade=ctx.createLinearGradient(p.x,p.y,projected[ids[2]].x,projected[ids[2]].y);
    shade.addColorStop(0,c[col]);shade.addColorStop(1,dark?'#071427':'#b2c9dc');
    ctx.fillStyle=shade;ctx.globalAlpha=(dark?.055:.04)+diffuse*.16+fresnel*.11;ctx.fill();
  }
  // Separate distant and foreground strokes for readable depth rather than a flat icon.
  const edges=graph.edges.map(e=>[e,(projected[e[0]].depth+projected[e[1]].depth)/2]).sort((a,b)=>a[1]-b[1]);
  ctx.lineCap='round';ctx.lineJoin='round';
  const glow=(dark?1:.92)*preset.glow;
  for(const [[a,b,col,width],z] of edges){
    const p=projected[a],q=projected[b],depth=clamp((z+1.5)/3);
    ctx.strokeStyle=c[col];
    ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
    if(dark){
      ctx.globalAlpha=(.025+.05*depth)*s.amount.v*preset.glow;ctx.lineWidth=(7+depth*7)*width;ctx.stroke();
      ctx.globalAlpha=(.07+.12*depth)*s.amount.v*preset.glow;ctx.lineWidth=(2.8+depth*3.0)*width;ctx.stroke();
    }
    ctx.globalAlpha=(.35+.65*depth)*glow*s.amount.v;ctx.lineWidth=(.75+depth*1.65)*width;ctx.stroke();
    if(dark&&depth>.64){ctx.strokeStyle='#e3faff';ctx.globalAlpha=(depth-.60)*.69*s.amount.v;ctx.lineWidth=.55*width;ctx.stroke();}
  }
  // Luminous packets travel through the wireframe rather than remaining fixed on vertices.
  for(let i=0;i<graph.edges.length;i+=Math.max(4,Math.floor(graph.edges.length/12))){
    const [a,b,col]=graph.edges[i],p=projected[a],q=projected[b],t=(s.phase*.48+i*.137)%1;
    const x=lerp(p.x,q.x,t),y=lerp(p.y,q.y,t),r=compact.matches?1.3:2.1;
    ctx.fillStyle=c[col];ctx.globalAlpha=.17;ctx.beginPath();ctx.arc(x,y,r*3.5,0,TAU);ctx.fill();
    ctx.globalAlpha=.95;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
  }
  for(const p of [...projected].sort((a,b)=>a.depth-b.depth)){
    if(p.size<.15)continue;
    const depth=clamp((p.depth+1.5)/3);
    ctx.fillStyle=c[p.c];ctx.globalAlpha=(.32+.68*depth)*s.amount.v;
    const r=(.75+depth*1.04)*p.size;
    ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fill();
    if(dark&&p.size>=1.2){ctx.globalAlpha=.21*depth*s.amount.v;ctx.beginPath();ctx.arc(p.x,p.y,r*3.1,0,TAU);ctx.fill();}
  }
  ctx.globalAlpha=1;
  if(armor){
    const scan=h*.12+(h*.62)*(.5+.5*Math.sin(s.phase*1.5));
    ctx.beginPath();ctx.moveTo(w*.17,scan);ctx.lineTo(w*.83,scan);ctx.strokeStyle=c[0];ctx.globalAlpha=dark?.37:.24;ctx.lineWidth=.85;ctx.stroke();ctx.globalAlpha=1;
    for(let j=0;j<8;j++){
      const x=j%2? w-8:8, y=12+Math.floor(j/2)*(h-24)/3;
      ctx.strokeStyle=c[j%4===0?1:0];ctx.globalAlpha=.40;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(j%2?-6:6),y);ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
}
function schedule(){if(!raf&&!document.hidden&&!paused()&&scenes.some(s=>s.visible))raf=requestAnimationFrame(tick);}
function tick(t){
  raf=0;if(document.hidden||paused())return;
  const dt=last?t-last:33;
  if(dt>=30){last=t;for(const s of scenes)if(s.visible)draw(s,Math.min(dt,66));}
  schedule();
}
function restart(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;for(const s of scenes){
  if(paused()){if(s.tween){s.tween.kill();s.tween=null;}s.amount.v=1;}
  if(s.visible||reduced.matches)draw(s,0);
}schedule();configureScroll();}
function reveal(s){
  if(s.started||paused())return;s.started=true;s.amount.v=.45;
  try{s.tween=gsap.to(s.amount,{v:1,duration:1.05,ease:'power3.out',onComplete:()=>{s.tween=null;}});}catch{s.amount.v=1;}
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){const s=scenes.find(s=>s.panel===e.target);if(!s)continue;
      s.visible=e.isIntersecting;if(s.visible){reveal(s);draw(s,0);}
    }schedule();
  },{rootMargin:'100px',threshold:0});
  scenes.forEach(s=>observer.observe(s.panel));
}else scenes.forEach(s=>{s.visible=true;});
if('ResizeObserver' in window){
  const observer=new ResizeObserver(entries=>{for(const e of entries){const s=scenes.find(s=>s.panel===e.target);if(s)resize(s);}});
  scenes.forEach(s=>observer.observe(s.panel));
}else addEventListener('resize',()=>scenes.forEach(resize),{passive:true});
scenes.forEach(resize);
// GSAP ScrollTrigger scrubs native scroll positions: no scroll hijacking or pinned
// content. Each chapter drives the 3D view, heading depth and card choreography.
const projectCards=[...document.querySelectorAll('.project-card')];
const educationCards=[...document.querySelectorAll('#education .ecard')];
const own=(target,from,to,trigger,start,end,onUpdate)=>{
  const tween=gsap.fromTo(target,from,{...to,ease:'none',immediateRender:true,
    onUpdate,scrollTrigger:{trigger,start,end,scrub:compact.matches?.38:.72,
      invalidateOnRefresh:true}});
  scrollTweens.push(tween);return tween;
};
const setVars=(el,values)=>{for(const [k,v] of Object.entries(values))el.style.setProperty(k,v);};
function clearScroll(){
  for(const tween of scrollTweens){tween.scrollTrigger?.kill();tween.kill();}
  scrollTweens=[];
  for(const s of scenes){
    s.scroll.entry=1;s.scroll.progress=0;
    setVars(s.title,{'--chapter-rise':'0px','--chapter-depth':'0px','--chapter-tilt':'0deg','--chapter-alpha':'1'});
    s.section.style.setProperty('--chapter-progress','0');
  }
  for(const el of depthCards)setVars(el,{'--flow-x':'0px','--flow-y':'0px','--flow-rotate':'0deg','--flow-scale':'1'});
  for(const el of projectCards)setVars(el,{'--gsap-project-shift':'0px','--gsap-project-scale':'1','--gsap-cover-parallax':'0px','--lens-cover-y':'0px'});
  for(const el of educationCards)el.style.removeProperty('--lens-cover-y');
  if(hero)setVars(hero,{'--hero-float':'0px','--hero-sink':'0px','--hero-depth':'0deg'});
}
function configureScroll(force=false){
  const mode=paused()?'paused':compact.matches?'compact':'desktop';
  if(!force&&mode===scrollState)return;scrollState=mode;clearScroll();
  if(mode==='paused')return;
  const strength=compact.matches?.52:1;
  for(const s of scenes){
    own(s.scroll,{entry:0},{entry:1},s.section,'top 98%','top 38%',()=>{
      const k=1-s.scroll.entry;
      setVars(s.title,{'--chapter-rise':(k*64*strength).toFixed(2)+'px','--chapter-depth':(-k*100*strength).toFixed(2)+'px','--chapter-tilt':(k*15*strength).toFixed(2)+'deg','--chapter-alpha':(1-k*.20).toFixed(3)});
    });
    own(s.scroll,{progress:0},{progress:1},s.section,'top bottom','bottom top',()=>{
      s.section.style.setProperty('--chapter-progress',s.scroll.progress.toFixed(3));
    });
  }
  depthCards.forEach((el,i)=>{
    const v={p:1};const sign=i%2?1:-1;
    own(v,{p:0},{p:1},el,'top 104%','top 55%',()=>{
      const k=1-v.p;
      setVars(el,{'--flow-x':(sign*k*12*strength).toFixed(2)+'px','--flow-y':(k*60*strength).toFixed(2)+'px','--flow-rotate':(k*13*strength).toFixed(2)+'deg','--flow-scale':(1-k*.065*strength).toFixed(4)});
    });
  });
  projectCards.forEach(el=>{
    if(el.hidden)return;
    const v={p:1};
    own(v,{p:0},{p:1},el,'top 105%','top 53%',()=>{
      const k=1-v.p;
      setVars(el,{'--gsap-project-shift':(k*22*strength).toFixed(2)+'px','--gsap-project-scale':(1-k*.035*strength).toFixed(4),'--gsap-cover-parallax':(-k*11*strength).toFixed(2)+'px'});
    });
  });
  // The image layer continuously moves relative to the card chrome through the
  // whole viewport, rather than playing only an entrance. Keep overscan small.
  for(const el of [...projectCards.filter(el=>!el.hidden),...educationCards]){
    const v={p:0},amplitude=(el.classList.contains('ecard')?5:9)*strength;
    own(v,{p:0},{p:1},el,'top bottom','bottom top',()=>{
      el.style.setProperty('--lens-cover-y',((.5-v.p)*2*amplitude).toFixed(2)+'px');
    });
  }
  if(hero){
    const v={p:0};
    own(v,{p:0},{p:1},hero,'top top','bottom top',()=>{
      setVars(hero,{'--hero-float':(-v.p*52*strength).toFixed(2)+'px','--hero-sink':(v.p*38*strength).toFixed(2)+'px','--hero-depth':(v.p*5*strength).toFixed(2)+'deg'});
    });
  }
  ScrollTrigger.refresh();root.dataset.scrollEngine='gsap-scrolltrigger';
}
function refreshLater(recreate=false){clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>{if(recreate)configureScroll(true);else if(!paused())ScrollTrigger.refresh();},120);}
addEventListener('resize',()=>{configureScroll();refreshLater();},{passive:true});
document.addEventListener('change',e=>{if(e.target?.closest?.('.gallery-controls'))refreshLater(true);});
document.addEventListener('input',e=>{if(e.target?.closest?.('.gallery-controls'))refreshLater(true);});
document.addEventListener('toggle',()=>refreshLater(),true);
const galleryObserver=new MutationObserver(()=>refreshLater(true));
projectCards.forEach(el=>galleryObserver.observe(el,{attributes:true,attributeFilter:['hidden']}));
document.fonts?.ready.then(()=>refreshLater());
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;pointerX=(e.clientX/Math.max(innerWidth,1)-.5)*2;pointerY=(e.clientY/Math.max(innerHeight,1)-.5)*2;},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});
document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);
new MutationObserver(restart).observe(root,{attributes:true,attributeFilter:['data-theme']});
document.addEventListener('portfolio:theme-change',()=>queueMicrotask(()=>{for(const s of scenes)if(s.visible||paused())draw(s,0);schedule()}));
if(button)new MutationObserver(restart).observe(button,{attributes:true,attributeFilter:['data-playing']});
restart();
