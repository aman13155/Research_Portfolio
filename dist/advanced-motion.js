(() => {
  'use strict';
  const root=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  const portrait=document.querySelector('.portrait-area');
  if(!portrait)return;
  root.classList.add('fx-enabled');
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const dpr=()=>Math.min(devicePixelRatio||1,1.65);
  // Pointer-responsive perspective and light: one active card at a time.
  const tiltCards=[...document.querySelectorAll('.stats>div,.skills>div,.ecard,.pubs .card,.card.main,.cs details,.tl>div,.certs li,.jt li,.gh,.repo-directory')];
  const tiltSelector='.fx-tilt';
  tiltCards.forEach(el=>el.classList.add('fx-tilt'));
  let tiltActive=null,tiltFrame=0,tx=0,ty=0;
  function clearTilt(element){
    if(!element)return;
    element.classList.remove('is-tilting');
    for(const key of ['--tilt-x','--tilt-y','--hot-x','--hot-y','--image-x','--image-y','--portrait-x','--portrait-y','--grid-x','--grid-y','--portrait-scale']){
      element.style.removeProperty(key);
    }
  }
  function resetTilt(){
    clearTilt(tiltActive);tiltActive=null;
    if(tiltFrame)cancelAnimationFrame(tiltFrame);
    tiltFrame=0;
  }
  function updateTilt(){
    tiltFrame=0;
    if(!tiltActive||reduced.matches||!fine.matches)return;
    const element=tiltActive,isPortrait=element===portrait;
    const amp=isPortrait?9:10;
    element.style.setProperty('--tilt-x',(-ty*amp).toFixed(2)+'deg');
    element.style.setProperty('--tilt-y',(tx*amp).toFixed(2)+'deg');
    element.style.setProperty('--hot-x',((tx+.5)*100).toFixed(1)+'%');
    element.style.setProperty('--hot-y',((ty+.5)*100).toFixed(1)+'%');
    element.style.setProperty('--image-x',(-tx*9).toFixed(2)+'px');
    element.style.setProperty('--image-y',(-ty*7).toFixed(2)+'px');
    if(isPortrait){
      element.style.setProperty('--portrait-x',(tx*16).toFixed(2)+'px');
      element.style.setProperty('--portrait-y',(ty*11).toFixed(2)+'px');
      element.style.setProperty('--grid-x',(-tx*9).toFixed(2)+'px');
      element.style.setProperty('--grid-y',(-ty*7).toFixed(2)+'px');
      element.style.setProperty('--portrait-scale','1.015');
    }
  }
  document.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch')return;
    let hit=e.target instanceof Element?e.target.closest(tiltSelector):null;
    if(hit&&(hit.matches(':focus-within,.anime-entering')||hit.offsetHeight>Math.min(650,innerHeight*.9)))hit=null;
    if(hit!==tiltActive){
      clearTilt(tiltActive);tiltActive=hit;
      if(hit)hit.classList.add('is-tilting');
    }
    if(!hit)return;
    const rect=hit.getBoundingClientRect();
    tx=clamp((e.clientX-rect.left)/Math.max(1,rect.width)-.5,-.5,.5);
    ty=clamp((e.clientY-rect.top)/Math.max(1,rect.height)-.5,-.5,.5);
    if(!tiltFrame)tiltFrame=requestAnimationFrame(updateTilt);
  },{passive:true});
  // Don't tilt a focused element out from under a keyboard user.
  document.addEventListener('focusin',e=>{if(e.target instanceof Element&&e.target.matches(':focus-visible'))resetTilt()});
  addEventListener('scroll',()=>{if(tiltActive)resetTilt()},{passive:true});
  document.documentElement.addEventListener('pointerleave',resetTilt,{passive:true});
  const hcopy=document.querySelector('.hero .hcopy');
  if(hcopy){
    hcopy.addEventListener('pointermove',e=>{
      if(!fine.matches||reduced.matches||e.pointerType==='touch')return;
      const r=hcopy.getBoundingClientRect();hcopy.classList.add('is-lit');
      hcopy.style.setProperty('--hero-x',((e.clientX-r.left)/Math.max(r.width,1)*100).toFixed(1)+'%');
      hcopy.style.setProperty('--hero-y',((e.clientY-r.top)/Math.max(r.height,1)*100).toFixed(1)+'%');
    },{passive:true});
    hcopy.addEventListener('pointerleave',()=>hcopy.classList.remove('is-lit'));
  }

  // One transparent canvas for the responsive cursor halo and click ripples.
  const cursor=document.createElement('canvas');
  cursor.className='fx-cursor';cursor.setAttribute('aria-hidden','true');
  document.body.append(cursor);
  const cc=cursor.getContext('2d',{alpha:true});
  const ripples=[];
  let cw=0,ch=0,targetX=0,targetY=0,px=0,py=0,visible=false,hovered=false,
    initialized=false,cursorFrame=0,lastCursorTime=0,radius=11,overDarkSurface=false;
  function resizeCursor(){
    if(!cc)return;
    cw=innerWidth;ch=innerHeight;const resolution=dpr();
    cursor.width=Math.max(1,Math.round(cw*resolution));cursor.height=Math.max(1,Math.round(ch*resolution));
    cc.setTransform(resolution,0,0,resolution,0,0);
    if(visible)scheduleCursor();
  }
  function cursorTick(time){
    cursorFrame=0;
    if(!cc||reduced.matches||!fine.matches||document.hidden){cc&&cc.clearRect(0,0,cw,ch);return;}
    const delta=clamp(lastCursorTime?time-lastCursorTime:16,0,32);lastCursorTime=time;
    const dark=root.dataset.theme==='dark';
    const onDark=dark||overDarkSurface, colors=window.PortfolioThemes?.effectColors(onDark)||['181,174,255','135,231,255','187,175,255'],accent=colors[0],secondary=colors[1];
    cc.clearRect(0,0,cw,ch);
    const ease=1-Math.pow(.72,delta/16);
    px=lerp(px,targetX,ease);py=lerp(py,targetY,ease);
    radius=lerp(radius,hovered?20:11,ease);
    for(let i=ripples.length-1;i>=0;i--){
      const r=ripples[i];r.age+=delta;if(r.age>=r.life){ripples.splice(i,1);continue;}
      const t=r.age/r.life, alpha=(1-t)**1.8*(dark?.62:.47);
      cc.lineWidth=1.2;cc.strokeStyle='rgba('+accent+','+alpha.toFixed(3)+')';
      cc.beginPath();cc.arc(r.x,r.y,9+36*(1-(1-t)**2),0,Math.PI*2);cc.stroke();
    }
    if(visible){
      cc.fillStyle='rgba('+accent+','+(hovered?.075:.025)+')';cc.beginPath();cc.arc(px,py,radius+4,0,Math.PI*2);cc.fill();
      cc.save();cc.strokeStyle='rgba('+accent+','+(hovered?.88:.77)+')';cc.lineWidth=hovered?1.7:1.4;
      cc.shadowColor='rgba('+accent+',.5)';cc.shadowBlur=onDark?9:5;
      cc.beginPath();cc.arc(px,py,radius,0,Math.PI*2);cc.stroke();cc.restore();
      if(hovered){
        cc.strokeStyle='rgba('+secondary+',.34)';cc.lineWidth=.9;
        cc.beginPath();cc.arc(px,py,radius+5,-Math.PI*.65,Math.PI*.2);cc.stroke();
      }
    }
    if(ripples.length||(visible&&(Math.abs(px-targetX)+Math.abs(py-targetY)>.2||Math.abs(radius-(hovered?20:11))>.15)))scheduleCursor();
    else lastCursorTime=0;
  }
  function scheduleCursor(){
    if(cc&&!cursorFrame&&!document.hidden&&fine.matches&&!reduced.matches)cursorFrame=requestAnimationFrame(cursorTick);
  }
  function wipeCursor(){
    visible=initialized=false;ripples.length=0;
    if(cursorFrame)cancelAnimationFrame(cursorFrame);cursorFrame=lastCursorTime=0;
    if(cc)cc.clearRect(0,0,cw,ch);
  }
  // No default pointer suppression, no event capture and no prevention of native actions.
  document.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch'||!cc)return;
    const x=e.clientX,y=e.clientY;
    if(!initialized){px=targetX=x;py=targetY=y;initialized=true;}
    overDarkSurface=e.target instanceof Element&&!!e.target.closest('.portrait-area,.project-cover');
    targetX=x;targetY=y;visible=true;
    hovered=e.target instanceof Element&&!!e.target.closest('a,button,summary,input,select,textarea,[role="button"]');
    scheduleCursor();
  },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch'||e.button!==0||!cc)return;
    if(ripples.length>=5)ripples.shift();
    ripples.push({x:e.clientX,y:e.clientY,age:0,life:640});
    scheduleCursor();
  },{passive:true});
  document.addEventListener('pointerout',e=>{
    if(e.relatedTarget===null){visible=false;initialized=false;resetTilt();scheduleCursor()}
  },{passive:true});
  addEventListener('blur',()=>{resetTilt();wipeCursor()});
  addEventListener('resize',resizeCursor,{passive:true});
  resizeCursor();
  new MutationObserver(scheduleCursor).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('portfolio:theme-change',scheduleCursor);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){resetTilt();wipeCursor()}
  });
  function preferenceChange(){
    resetTilt();wipeCursor();
  }
  [reduced,fine].forEach(m=>{
    if(m.addEventListener)m.addEventListener('change',preferenceChange);
    else if(m.addListener)m.addListener(preferenceChange);
  });
})();
