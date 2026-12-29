/* 3D tilt reacts only to the currently hovered tile; no global pointer trail or
   continuous animation loop. Respect touch, reduced motion and ambient pause. */
(()=>{
  const skills=document.getElementById('skills');
  if(!skills)return;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const canMove=()=>fine.matches&&!reduced.matches&&!document.hidden&&document.getElementById('particleMotion')?.dataset.playing!=='false';
  let active=null,rect=null,point=null,frame=0;
  const clamp=n=>Math.max(-1,Math.min(1,n));
  function stop(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;point=null;rect=null;
    if(active){
      active.classList.remove('skill-hover');
      for(const key of ['--sx','--sy','--rx','--ry'])active.style.removeProperty(key);
      active=null;
    }
  }
  function render(){
    frame=0;
    if(!active||!rect||!point)return;
    if(!canMove()){stop();return;}
    const x=clamp((point.x-rect.left)/rect.width*2-1);
    const y=clamp((point.y-rect.top)/rect.height*2-1);
    active.style.setProperty('--rx',(-y*13).toFixed(2)+'deg');
    active.style.setProperty('--ry',(x*15).toFixed(2)+'deg');
    active.style.setProperty('--sx',((x+1)*50).toFixed(1)+'%');
    active.style.setProperty('--sy',((y+1)*50).toFixed(1)+'%');
  }
  function move(e){
    if(!canMove()||e.pointerType==='touch'){stop();return;}
    const tile=e.currentTarget;
    if(tile!==active){stop();rect=tile.getBoundingClientRect();active=tile;tile.classList.add('skill-hover');}
    point={x:e.clientX,y:e.clientY};
    if(!frame)frame=requestAnimationFrame(render);
  }
  for(const tile of skills.querySelectorAll('.skill-tile')){
    tile.addEventListener('pointerenter',move,{passive:true});
    tile.addEventListener('pointermove',move,{passive:true});
    tile.addEventListener('pointerleave',()=>{if(active===tile)stop()},{passive:true});
    tile.addEventListener('pointercancel',stop,{passive:true});
  }
  fine.addEventListener('change',stop);reduced.addEventListener('change',stop);
  document.addEventListener('visibilitychange',stop);
  document.addEventListener('portfolio:theme-change',stop);
  document.addEventListener('click',e=>{if(e.target.closest('#particleMotion'))queueMicrotask(stop)});
  addEventListener('scroll',stop,{passive:true});addEventListener('resize',stop,{passive:true});
})();
