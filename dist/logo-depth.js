/* Pointer-local inertia and magnetic rotation, no continuous global rendering.
   Existing card transforms and pointer trail settings are not changed. */
(() => {
  'use strict';
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const allowed = () => fine.matches && !reduced.matches && !document.hidden &&
    document.getElementById('particleMotion')?.dataset.playing !== 'false';
  const keys = ['--logo-rx','--logo-ry','--logo-mx','--logo-my','--logo-px','--logo-py'];
  const clamp = n => Math.max(-1, Math.min(1, n));
  let object = null, host = null, raf = 0, last = 0;
  let x=0, y=0, tx=0, ty=0;
  function stop() {
    if(raf) cancelAnimationFrame(raf);
    raf=0;last=0;
    if(object) {
      object.classList.remove('logo-tracking');
      keys.forEach(k=>object.style.removeProperty(k));
    }
    object=null;host=null;x=y=tx=ty=0;
  }
  function tick(time) {
    raf=0;
    if(!object || !allowed()) {stop();return;}
    const dt=last?Math.min(50,time-last):16.67;
    last=time;
    const spring=1-Math.exp(-dt/72);
    x+=(tx-x)*spring;y+=(ty-y)*spring;
    object.style.setProperty('--logo-rx',(-y*28).toFixed(2)+'deg');
    object.style.setProperty('--logo-ry',(x*34).toFixed(2)+'deg');
    object.style.setProperty('--logo-mx',(x*4.5).toFixed(2)+'px');
    object.style.setProperty('--logo-my',(y*3.5-1.5).toFixed(2)+'px');
    object.style.setProperty('--logo-px',((x+1)*50).toFixed(1)+'%');
    object.style.setProperty('--logo-py',((y+1)*50).toFixed(1)+'%');
    if(Math.abs(tx-x)+Math.abs(ty-y)>.003)raf=requestAnimationFrame(tick);
    else last=0;
  }
  function track(event) {
    if(!allowed() || event.pointerType==='touch') {stop();return;}
    const h=event.currentTarget;
    if(h!==host) {
      stop();host=h;object=h.querySelector(':scope > .logo-object');
      if(!object){host=null;return;}
      object.classList.add('logo-tracking');
    }
    const rect=h.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    tx=clamp((event.clientX-rect.left)/rect.width*2-1);
    ty=clamp((event.clientY-rect.top)/rect.height*2-1);
    if(!raf)raf=requestAnimationFrame(tick);
  }
  for(const h of document.querySelectorAll('.logo-link,.project-platform,.project-tech-item,.expertise-card')){
    if(!h.querySelector(':scope > .logo-object'))continue;
    h.addEventListener('pointerenter',track,{passive:true});
    h.addEventListener('pointermove',track,{passive:true});
    h.addEventListener('pointerleave',()=>{if(host===h)stop()},{passive:true});
    h.addEventListener('pointercancel',()=>{if(host===h)stop()},{passive:true});
  }
  fine.addEventListener('change',stop);reduced.addEventListener('change',stop);
  document.addEventListener('visibilitychange',stop);
  document.addEventListener('portfolio:theme-change',stop);
  document.addEventListener('click',e=>{if(e.target.closest('#particleMotion'))queueMicrotask(stop)});
  addEventListener('scroll',stop,{passive:true});addEventListener('resize',stop,{passive:true});
})();
