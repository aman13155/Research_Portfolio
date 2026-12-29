/* Light mode's depth-separated editorial backdrop. Respect ambient pause,
   page visibility, and reduced motion; the dark mode does not run this effect. */
(()=>{
  const root=document.documentElement,hero=document.getElementById('intro');
  if(!hero)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function active(){return root.dataset.spectrum==='studio-lilac-light'&&!reduced.matches&&!document.hidden&&document.getElementById('particleMotion')?.dataset.playing!=='false'}
  function set(x=0,y=0){
    root.style.setProperty('--studio-shift-x',(-x*14).toFixed(2)+'px');
    root.style.setProperty('--studio-shift-y',(-y*10).toFixed(2)+'px');
    root.style.setProperty('--studio-tilt-x',(y*6).toFixed(2)+'deg');
    root.style.setProperty('--studio-tilt-y',(x*-8).toFixed(2)+'deg');
  }
  hero.addEventListener('pointermove',e=>{if(!active()||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)},{passive:true});
  hero.addEventListener('pointerleave',()=>set(),{passive:true});
  document.addEventListener('portfolio:theme-change',()=>set());
  reduced.addEventListener('change',()=>set());
  document.addEventListener('visibilitychange',()=>{if(!active())set()});
  document.addEventListener('click',e=>{if(e.target.closest('#particleMotion'))queueMicrotask(()=>{if(!active())set()})});
})();
