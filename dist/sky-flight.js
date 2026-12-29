/* Subtle depth motion of the sky only; no running animation when paused or in the dark palette. */
(()=>{
  const root=document.documentElement,hero=document.getElementById('intro');
  if(!hero)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let tx=0,ty=0,x=0,y=0,s=0,ts=0,raf=0;
  const allowed=()=>root.dataset.spectrum==='sky-flight-light'&&!reduced.matches&&document.getElementById('particleMotion')?.dataset.playing!=='false'&&!document.hidden;
  const paint=()=>{root.style.setProperty('--sky-x',x.toFixed(2)+'px');root.style.setProperty('--sky-y',y.toFixed(2)+'px');root.style.setProperty('--sky-scroll',s.toFixed(2)+'px')};
  const reset=()=>{cancelAnimationFrame(raf);raf=0;tx=ty=x=y=s=ts=0;paint()};
  function frame(){raf=0;if(!allowed()){reset();return}x+=(tx-x)*.085;y+=(ty-y)*.085;s+=(ts-s)*.075;paint();if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(ts-s)>.05)raf=requestAnimationFrame(frame)}
  function schedule(){if(allowed()&&!raf)raf=requestAnimationFrame(frame)}
  hero.addEventListener('pointermove',e=>{if(!allowed()||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();tx=(e.clientX-r.left-r.width/2)*-.034;ty=(e.clientY-r.top-r.height/2)*-.03;schedule()},{passive:true});
  hero.addEventListener('pointerleave',()=>{tx=ty=0;schedule()},{passive:true});
  addEventListener('scroll',()=>{ts=Math.min(90,Math.max(0,scrollY*.15));schedule()},{passive:true});
  document.addEventListener('portfolio:theme-change',()=>{reset();if(allowed()){ts=Math.min(90,scrollY*.15);schedule()}});
  reduced.addEventListener('change',()=>{if(!allowed())reset()});
  document.addEventListener('visibilitychange',()=>{if(!allowed())reset()});
  document.addEventListener('click',e=>{if(e.target.closest('#particleMotion'))queueMicrotask(()=>{if(!allowed())reset();else schedule()})});
})();
