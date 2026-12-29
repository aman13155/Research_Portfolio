/* Cinematic continuity: GSAP ScrollTrigger animates section bridges, hue and
   a persistent Three.js-projected morphing neural field. ScrollTo preserves
   normal wheel/touch scrolling while giving section navigation a smooth glide. */
import { PerspectiveCamera, Vector3, Euler, Matrix4 } from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-width: 760px)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
const control=document.getElementById('particleMotion');
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const hueMix=(a,b,t)=>a+(((b-a+540)%360)-180)*t;
const TAU=Math.PI*2;
const themeSystem=window.PortfolioThemes;
const theme=()=>themeSystem?.get()||{id:'cyber-ai',h:183,s:229,speed:1,glow:1,star:1,forms:0};
const palette=[
  {id:'intro',h:183,s:229,form:0},
  {id:'projects',h:211,s:267,form:1},
  {id:'about',h:164,s:203,form:2},
  {id:'publications',h:274,s:205,form:3},
  {id:'casestudies',h:318,s:259,form:2},
  {id:'experience',h:216,s:187,form:1},
  {id:'skills',h:158,s:200,form:4},
  {id:'education',h:39,s:204,form:0},
  {id:'certs',h:47,s:279,form:4},
  {id:'journey',h:293,s:207,form:3},
  {id:'contact',h:185,s:255,form:2}
].map(p=>({...p,baseH:p.h,baseS:p.s,baseForm:p.form,el:document.getElementById(p.id)})).filter(p=>p.el);
for(const p of palette){
  p.h=themeSystem?.mapHue(p.baseH,false)??p.baseH;p.s=themeSystem?.mapHue(p.baseS,true)??p.baseS;
  p.form=(p.baseForm+theme().forms)%5;
}
for(const p of palette){
  p.el.dataset.cinemaHue=String(p.h);p.el.dataset.cinemaSecondary=String(p.s);
  p.el.style.setProperty('--chapter-hue',p.h);p.el.style.setProperty('--chapter-secondary',p.s);
  if(p.id!=='intro'){
    p.el.classList.add('cinema-chapter');
    const header=p.el.querySelector('.chapter-heading,.chapter-gallery,.chapter-about,.foot-intro');
    if(header)header.classList.add('cinema-header');
  }
}
root.classList.add('cinematic-enabled');
root.dataset.cinematicEngine='gsap-scrolltrigger-three';
root.dataset.navigationEngine='gsap-scrollto';
root.dataset.cameraEngine='three-dolly-parallax';
const state={travel:0,h:theme().h,s:theme().s,previous:0,next:0,blend:0,warp:0};
let sections=[],lastColor='',frame=0,last=0,time=0,scrollTween=null,activeMode=null,navTween=null;
const headerProgress=new WeakMap();
let width=0,height=0,mouseX=0,mouseY=0,followX=0,followY=0;
const paused=()=>reduce.matches||control?.dataset.playing==='false';
const canvas=document.createElement('canvas');canvas.className='cinema-neural-field';canvas.setAttribute('aria-hidden','true');
const aura=document.createElement('div');aura.className='cinema-atmosphere';aura.setAttribute('aria-hidden','true');
document.body.prepend(aura,canvas);
const ctx=canvas.getContext('2d',{alpha:true});
const camera=new PerspectiveCamera(48,1,.1,50);camera.position.set(0,0,7.7);camera.updateMatrixWorld();
const rotation=new Matrix4(),euler=new Euler(),point=new Vector3(),v1=new Vector3(),v2=new Vector3(),look=new Vector3();
let localPhase=0,localScroll=0,cameraZ=7.7,cameraFov=48,camX=0,camY=0;
const lensSeed=(()=>{let n=29103;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}})();
const dust=Array.from({length:88},()=>({x:(lensSeed()-.5)*15,y:(lensSeed()-.5)*11,z:-6+lensSeed()*9,phase:lensSeed()*TAU,r:.35+lensSeed()*1.5}));
const dustVec=new Vector3();
const opticalCache=new Map();
function bloomSprite(hue,dark){
  const h=Math.round(hue/12)*12,key=h+':'+dark;if(opticalCache.has(key))return opticalCache.get(key);
  if(opticalCache.size>65)opticalCache.clear();
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  if(!g)return c;
  const grad=g.createRadialGradient(32,32,0,32,32,32);
  grad.addColorStop(0,'hsla('+h+',98%,88%,.92)');grad.addColorStop(.12,'hsla('+h+',98%,'+(dark?70:42)+'%,.58)');
  grad.addColorStop(.35,'hsla('+h+',91%,'+(dark?65:44)+'%,.22)');grad.addColorStop(.65,'hsla('+h+',88%,55%,.07)');grad.addColorStop(1,'hsla('+h+',88%,55%,0)');
  g.fillStyle=grad;g.fillRect(0,0,64,64);opticalCache.set(key,c);return c;
}
let actualProgress=0,lastLens='',paletteTween=null;
function themeChange(e){
  paletteTween?.kill();paletteTween=null;
  const next=theme(),start=palette.map(p=>({h:p.h,s:p.s,form:p.form}));
  const target=palette.map(p=>({h:themeSystem.mapHue(p.baseH,false,next),s:themeSystem.mapHue(p.baseS,true,next),form:(p.baseForm+next.forms)%5}));
  const v={p:0};
  function apply(q){
    for(let i=0;i<palette.length;i++){
      const p=palette[i];p.h=hueMix(start[i].h,target[i].h,q);p.s=hueMix(start[i].s,target[i].s,q);
      if(q>=.5)p.form=target[i].form;
      p.el.dataset.cinemaHue=p.h.toFixed(2);p.el.dataset.cinemaSecondary=p.s.toFixed(2);
      p.el.style.setProperty('--chapter-hue',p.h.toFixed(2));p.el.style.setProperty('--chapter-secondary',p.s.toFixed(2));
      if(sections[i])Object.assign(sections[i],{h:p.h,s:p.s,form:p.form});
    }
    lastColor='';updatePalette();draw(0);
  }
  if(e.detail?.motion&&!paused())paletteTween=gsap.to(v,{p:1,duration:.65,ease:'power2.inOut',onUpdate:()=>apply(v.p),onComplete:()=>{apply(1);paletteTween=null}});
  else apply(1);
}
function measure(){
  sections=palette.map(p=>{
    const r=p.el.getBoundingClientRect();
    return {...p,top:r.top+scrollY,height:p.el.offsetHeight,header:p.el.querySelector('.cinema-header')};
  });
}
function updatePalette(){
  if(!sections.length)return;
  const y=state.travel*Math.max(1,ScrollTrigger.maxScroll(window)),center=y+innerHeight*.47;
  let a=0,b=0,t=0;
  for(let i=1;i<sections.length;i++){
    const q=sections[i],span=Math.min(innerHeight*.54,Math.max(innerHeight*.32,q.height*.28));
    if(center>=q.top+span){a=i;b=i;continue;}
    if(center>q.top-span){a=i-1;b=i;t=smooth((center-(q.top-span))/(2*span));break;}
    b=a;break;
  }
  // Long contact sections still settle to their own final palette.
  const q=sections.at(-1);if(center>=q.top+innerHeight*.30){a=b=sections.length-1;t=0;}
  state.previous=a;state.next=b;state.blend=t;state.warp=a===b?0:Math.sin(Math.PI*t);
  state.h=hueMix(sections[a].h,sections[b].h,t);
  state.s=hueMix(sections[a].s,sections[b].s,t);
  const key=[Math.round(state.h*2)/2,Math.round(state.s*2)/2,Math.round(state.warp*50)/50].join(',');
  if(key!==lastColor){
    lastColor=key;
    root.style.setProperty('--cinema-hue',state.h.toFixed(2));
    root.style.setProperty('--cinema-secondary',state.s.toFixed(2));
    root.style.setProperty('--cinema-warp',state.warp.toFixed(3));
    root.dataset.cinematicChapter=sections[t>.5?b:a].id;
  }
  actualProgress=state.travel;
  // The GSAP timeline drives an actual lens dolly, and visual surfaces each have
  // their own parallax offset. Do not translate section layout boxes.
  const active=sections[t>.5?b:a],next=sections[sections.indexOf(active)+1];
  const reach=Math.max(innerHeight*.9, next?next.top-active.top:active.height);
  localPhase=clamp((center-active.top)/reach);
  localScroll=(center-active.top)/Math.max(innerHeight,1);
  const focus=paused()?0:Math.sin(Math.PI*localPhase);
  const lensKey=[Math.round(focus*100),Math.round(state.warp*100), Math.round(localScroll*50)].join(':');
  if(lensKey!==lastLens){lastLens=lensKey;
    root.style.setProperty('--lens-focus',focus.toFixed(3));
    root.style.setProperty('--lens-warp',paused()?'0':state.warp.toFixed(3));
    root.style.setProperty('--lens-pan',((paused()?0:Math.sin(localPhase*TAU))*22).toFixed(1)+'px');
  }
  for(const section of sections){
    const relative=clamp((section.top-y-innerHeight*.39)/Math.max(innerHeight,1),-1.5,1.5);
    const motion=paused()?0:relative*(compact.matches?.50:(theme().id==='studio-lilac-light'?1.3:1));
    const key=Math.round(motion*55);
    if(section.el.dataset.lensOffset!==String(key)){
      section.el.dataset.lensOffset=String(key);
      section.el.style.setProperty('--lens-panel-y',(motion*25).toFixed(1)+'px');
      section.el.style.setProperty('--lens-panel-x',(motion*-12).toFixed(1)+'px');
      section.el.style.setProperty('--lens-glow',String(Math.max(0,1-Math.abs(motion))));
    }
  }
  // Drive every header from the same scroll timeline. Independent triggers on
  // transformed headings can measure stale positions on a reverse navigation.
  // A header inside the upper half of the viewport is always fully readable.
  if(!paused()){
    const strength=compact.matches?.50:(theme().id==='studio-lilac-light'?1.23:1);
    for(const section of sections){
      const header=section.header;if(!header)continue;
      const progress=clamp((Math.max(y,scrollY)+innerHeight*.98-section.top)/(innerHeight*.62));
      const q=smooth(progress),e=1-q;
      const key=Math.round(q*1000);
      if(headerProgress.get(header)===key)continue;headerProgress.set(header,key);
      header.style.setProperty('--cinema-lift',(e*26*strength).toFixed(2)+'px');
      header.style.setProperty('--cinema-tilt',(e*19*strength).toFixed(2)+'deg');
      header.style.setProperty('--cinema-yaw',((palette.indexOf(palette.find(p=>p.id===section.id))%2?1:-1)*e*7*strength).toFixed(2)+'deg');
      header.style.setProperty('--cinema-scale',(1-e*.08*strength).toFixed(4));
      header.style.setProperty('--cinema-opacity',(1-e*.24).toFixed(3));
      header.style.setProperty('--cinema-sweep',(-100+q*200).toFixed(1)+'%');
      header.style.setProperty('--cinema-sweep-alpha',(Math.sin(q*Math.PI)*.48).toFixed(3));
    }
  }
}
function resize(){
  if(!ctx)return;
  width=document.documentElement.clientWidth||innerWidth;height=innerHeight;
  const ratio=Math.min(devicePixelRatio||1,compact.matches?1:1.35);
  canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
  ctx.setTransform(ratio,0,0,ratio,0,0);
  camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix();draw(0);
}
/* These are continuous three-dimensional curves, not a set of flat sprites.
   Vertex positions are blended as chapters meet, and projected by Three.js. */
function shape(form,t,lane,out){
  const a=TAU*t,p=lane*.35,dir=lane%2?-1:1;
  if(form===0){const r=1.98+.18*lane+.19*Math.sin(a*3+p);
    return out.set(r*Math.cos(a),r*.72*Math.sin(a),.7*Math.sin(a*2+p)+.12*lane);}
  if(form===1){return out.set((t-.5)*6.4,.92*Math.sin(a*1.55+p)+lane*.18,1.06*Math.cos(a*1.55+p));}
  if(form===2){const r=.45+1.95*t+.09*lane;const q=a*2.35+p;
    return out.set(r*Math.cos(q),r*.74*Math.sin(q),-1.45+3*t+lane*.12);}
  if(form===3){const q=a*2.0+p;return out.set(1.10*Math.cos(q)+.10*lane,(t-.5)*4.4,1.1*Math.sin(q)+lane*.12);}
  const r=1.62+.35*Math.cos(a*3+p);return out.set((r+.1*lane)*Math.cos(a),(r+.1*lane)*Math.sin(a)*.68,.72*Math.sin(a*3+p)*dir);
}
function draw(dt){
  if(!ctx||!width||!height)return;
  const preset=theme();
  if(!paused()){time+=dt*.001*preset.speed;followX=mix(followX,mouseX,1-Math.exp(-dt/220));followY=mix(followY,mouseY,1-Math.exp(-dt/220));}
  const dark=root.dataset.theme==='dark',small=compact.matches;
  const w=width,h=height;
  const from=sections[state.previous]||palette[0],to=sections[state.next]||from;
  if(!from||!to)return;
  ctx.clearRect(0,0,w,h);
  const idle=paused(),focus=idle?0:Math.sin(localPhase*Math.PI),warp=idle?0:state.warp;
  const strength=small?.65:(preset.id==='studio-lilac-light'?1.17:1),follow=1-Math.exp(-Math.max(dt,1)/180);
  const dolly=7.9-(1.12*focus+.85*warp)*strength;
  cameraZ=mix(cameraZ,idle?7.9:dolly,follow);
  cameraFov=mix(cameraFov,idle?48:48-5.2*focus*strength+2.1*warp,follow);
  camX=mix(camX,idle?0:(followX*.28+Math.sin(localPhase*TAU)*.36)*strength,follow);
  camY=mix(camY,idle?0:(-followY*.20+Math.cos(localPhase*TAU)*.24)*strength,follow);
  if(idle){cameraZ=7.9;cameraFov=48;camX=camY=0;}
  camera.position.set(camX,camY,cameraZ);look.set(-camX*.13,-camY*.13,0);camera.lookAt(look);
  camera.fov=cameraFov;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  if(!idle){{const z=cameraZ.toFixed(2);if(root.dataset.cameraZoom!==z)root.dataset.cameraZoom=z;}}
  else root.dataset.cameraZoom='7.90';
  euler.set(.23+followY*.21+Math.sin(time*.13)*.14,.18+actualProgress*1.85+time*.085+followX*.23,-.19+Math.sin(time*.17)*.10);
  rotation.makeRotationFromEuler(euler);
  const lanes=small?3:5,steps=small?60:100;
  const centerX=w*(small?.67:.67),centerY=h*(small?.50:.54),span=Math.min(w/2.1,h*.78);
  const scale=small?.79:1.0;
  const sprites=[bloomSprite(state.h,dark),bloomSprite(state.s,dark)];
  // Distant pinpoints and foreground lens bokeh move at different speeds
  // because they are located at real distances from the perspective camera.
  for(let i=0;i<(small?40:dust.length);i++){
    const d=dust[i],z=d.z;
    dustVec.set(d.x+.12*Math.sin(time*.15+d.phase),d.y+.13*Math.cos(time*.13+d.phase)-localScroll*.08,z).project(camera);
    const x=w*(dustVec.x+1)/2,y=h*(1-dustVec.y)/2;
    if(x<-35||x>w+35||y<-35||y>h+35)continue;
    const near=clamp((z+1)/4),defocus=Math.abs(z)*.55;
    const size=(4+d.r*4+defocus*2+near*13)*(1+warp*.28)*preset.star,pulse=.68+.32*Math.sin(d.phase+time*.45);
    ctx.globalAlpha=(dark?.26:.14)*pulse*(.7+near*.45);
    ctx.drawImage(sprites[i%2],x-size/2,y-size/2,size,size);
    if(z<-.7){ctx.fillStyle=dark?'#e0f9ff':'#497195';ctx.globalAlpha=.30*pulse;ctx.beginPath();ctx.arc(x,y,.5+d.r*.35,0,TAU);ctx.fill();}
  }
  const segments=[],pulses=[];
  for(let lane=0;lane<lanes;lane++){
    const path=[];
    for(let j=0;j<=steps;j++){
      const t=j/steps;shape(from.form,t,lane,v1);shape(to.form,t,lane,v2);
      point.copy(v1).lerp(v2,state.blend);point.y+=Math.sin(t*TAU*2+time*.52+lane*.55)*.14;
      point.multiplyScalar(scale*(1+warp*.12)).applyMatrix4(rotation);
      const depth=clamp((point.z+2.4)/4.8);point.project(camera);
      path.push({x:centerX+point.x*span,y:centerY-point.y*span,depth});
    }
    for(let i=1;i<path.length;i++)segments.push({a:path[i-1],b:path[i],depth:(path[i-1].depth+path[i].depth)*.5,lane});
    const count=small?4:7;
    for(let i=0;i<count;i++){
      const pos=((time*(.082+warp*.08)+i/count+lane*.17)%1)*steps;
      const j=Math.floor(pos),p=path[j],q=path[Math.min(steps,j+1)],t=pos-j;
      pulses.push({x:mix(p.x,q.x,t),y:mix(p.y,q.y,t),z:mix(p.depth,q.depth,t),lane});
    }
  }
  segments.sort((a,b)=>a.depth-b.depth);
  const gain=(dark?.84:.52)*(small?.68:1)*(1+warp*.35)*preset.glow;
  const tint=[state.h,state.s].map(h=>'hsl('+h+' 96% '+(dark?73:39)+'%)');
  ctx.lineCap='round';ctx.lineJoin='round';
  // Depth-ordered emissive tubes: large soft bloom + a saturated body +
  // an illuminated near-side core, with distant geometry naturally dimmer.
  for(const seg of segments){
    const {a,b,depth,lane}=seg;ctx.strokeStyle=tint[lane%2];
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
    const dim=.32+depth*.68;
    ctx.globalAlpha=(.024+.035*depth)*gain;ctx.lineWidth=8+depth*13;ctx.stroke();
    ctx.globalAlpha=.075*gain*dim;ctx.lineWidth=3.2+depth*4.4;ctx.stroke();
    ctx.globalAlpha=(.11+.35*depth)*gain;ctx.lineWidth=.75+depth*2.1;ctx.stroke();
  }
  for(const p of pulses.sort((a,b)=>a.z-b.z)){
    const radius=(1.2+2.1*p.z)*(1+warp*.4)*preset.star,size=radius*12;
    ctx.globalAlpha=.62*gain;ctx.drawImage(sprites[p.lane%2],p.x-size/2,p.y-size/2,size,size);
    ctx.fillStyle=dark?'#edfdff':tint[p.lane%2];ctx.globalAlpha=.65*gain;ctx.beginPath();ctx.arc(p.x,p.y,radius*.57,0,TAU);ctx.fill();
  }
  // An optical highlight with an anamorphic streak tied to camera position.
  if(dark&&!small){
    const x=w*.69+camX*80,y=h*.36+camY*65;
    ctx.globalAlpha=.16+warp*.13;ctx.drawImage(sprites[0],x-100,y-100,200,200);
    const streak=ctx.createLinearGradient(x-135,y,x+135,y);
    streak.addColorStop(0,'transparent');streak.addColorStop(.5,tint[0]);streak.addColorStop(1,'transparent');
    ctx.globalAlpha=.19+warp*.12;ctx.fillStyle=streak;ctx.fillRect(x-135,y,270,1.5);
  }
  ctx.globalAlpha=1;
}
function schedule(){if(!ctx||frame||paused()||document.hidden)return;frame=requestAnimationFrame(tick);}
function tick(now){frame=0;if(paused()||document.hidden)return;
  const dt=last?now-last:34;if(dt>=(compact.matches?43:31)){last=now;draw(Math.min(dt,70));}schedule();}
function resetTransitions(){
  if(scrollTween){scrollTween.scrollTrigger?.kill();scrollTween.kill();scrollTween=null;}
  for(const p of palette){const el=p.el.querySelector('.cinema-header');if(!el)continue;headerProgress.delete(el);
    for(const k of ['--cinema-lift','--cinema-tilt','--cinema-yaw','--cinema-scale','--cinema-opacity','--cinema-sweep','--cinema-sweep-alpha'])el.style.removeProperty(k);
  }
}
function configure(force=false){
  const mode=paused()?'static':compact.matches?'mobile':'desktop';
  if(mode===activeMode&&!force)return;activeMode=mode;resetTransitions();measure();
  state.travel=ScrollTrigger.maxScroll(window)?scrollY/ScrollTrigger.maxScroll(window):0;updatePalette();
  if(mode==='static'){draw(0);return;}
  scrollTween=gsap.fromTo(state,{travel:0},{travel:1,ease:'none',scrollTrigger:{start:0,end:()=>Math.max(1,ScrollTrigger.maxScroll(window)),scrub:.88,
    onRefresh:measure,invalidateOnRefresh:true},onUpdate:updatePalette});
  // Start the travel tween at page zero, including deep-link visits or restored scroll.
  scrollTween.progress(clamp(scrollY/Math.max(1,ScrollTrigger.maxScroll(window))));
  ScrollTrigger.refresh();schedule();
}
// Smooth navigation only: the user's usual wheel, trackpad and touch behavior
// remains native, and the tween auto-kills when they take control.
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||paused())return;
  const link=e.target instanceof Element?e.target.closest('a[href^="#"]'):null;
  if(!link||link.classList.contains('skip-link'))return;
  const hash=link.getAttribute('href');if(!hash||hash==='#'||hash==='#main-content')return;
  const dest=document.getElementById(hash.slice(1));if(!dest)return;
  e.preventDefault();navTween?.kill();
  const sticky=document.querySelector('.bar')?.offsetHeight||76;
  const distance=Math.abs(dest.getBoundingClientRect().top-sticky);
  const oldBehavior=root.style.scrollBehavior;root.style.scrollBehavior='auto';
  let finished=false;
  const restore=()=>{if(finished)return;finished=true;root.style.scrollBehavior=oldBehavior;navTween=null;};
  const end=()=>{
    restore();if(location.hash!==hash)history.pushState(null,'',hash);
    if(e.detail===0){if(!dest.hasAttribute('tabindex'))dest.setAttribute('tabindex','-1');dest.focus({preventScroll:true});}
  };
  navTween=gsap.to(window,{scrollTo:{y:dest,offsetY:sticky+16,autoKill:true,onAutoKill:restore},duration:clamp(.57+distance/3400,.60,1.35),ease:'power3.inOut',onComplete:end,onInterrupt:restore});
});
function restart(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;configure();draw(0);schedule();}
addEventListener('resize',()=>{resize();configure();measure();updatePalette();},{passive:true});
addEventListener('scroll',()=>{if(paused()){state.travel=scrollY/Math.max(1,ScrollTrigger.maxScroll(window));updatePalette();draw(0)}},{passive:true});
addEventListener('pointermove',e=>{if(!fine.matches||e.pointerType==='touch')return;mouseX=2*(e.clientX/Math.max(width,1)-.5);mouseY=2*(e.clientY/Math.max(height,1)-.5);},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{mouseX=mouseY=0;});
document.addEventListener('visibilitychange',restart);reduce.addEventListener('change',restart);
new MutationObserver(()=>{draw(0);}).observe(root,{attributes:true,attributeFilter:['data-theme']});
if(control)new MutationObserver(restart).observe(control,{attributes:true,attributeFilter:['data-playing']});
ScrollTrigger.addEventListener('refresh',()=>{measure();updatePalette();});
document.addEventListener('portfolio:theme-change',themeChange);
measure();resize();configure();schedule();
