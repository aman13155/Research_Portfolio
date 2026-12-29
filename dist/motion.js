(() => {
  'use strict';
  const root=document.documentElement;
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  const isResume=document.body.classList.contains('resume-page');
  const header=document.querySelector('.bar');
  if(!header) return;
  const progress=document.createElement('div');
  progress.className='scroll-progress';
  progress.setAttribute('aria-hidden','true');
  header.append(progress);
  let scrollFrame=0;
  const updateProgress=()=>{
    const h=Math.max(0,root.scrollHeight-window.innerHeight);
    const fraction=h?Math.max(0,Math.min(1,window.scrollY/h)):0;
    progress.style.setProperty('--read-progress',fraction.toFixed(4));
    scrollFrame=0;
  };
  function scheduleProgress(){
    if(!media.matches&&!scrollFrame)scrollFrame=requestAnimationFrame(updateProgress);
  }
  addEventListener('scroll',scheduleProgress,{passive:true});
  addEventListener('resize',scheduleProgress,{passive:true});
  // Gallery filters, collapsible research sections and images can change the document height.
  if('ResizeObserver' in window){
    const resizeObserver=new ResizeObserver(scheduleProgress);
    resizeObserver.observe(document.body);
  }
  const targets=isResume
    ? '.resume-maincol .resume-item,.resume-sidecol .resume-section,.resume-more-grid>div'
    : '.about-layout,.stats>div,.gallery-heading,.gallery-controls,.gh,.repo-directory,.card.main,.pubs .card,.cs details,.tl>div,.skills>div,.certs li,.jt li,.foot-intro,.cf';
  let observer;
  const animated=new WeakSet();
  let animeAnimate=null;
  const activeReveals=new Map();
  if(!isResume)import('./vendor/anime.esm.min.js').then(lib=>{
    if(typeof lib.animate==='function'){animeAnimate=lib.animate;root.dataset.sectionMotionEngine='animejs';}
  }).catch(()=>{});
  function finishAnimeReveal(element){
    const item=activeReveals.get(element);if(item){item.cancel();activeReveals.delete(element);}
    element.classList.remove('anime-entering');
    for(const key of ['--anime-lift','--anime-depth','--anime-tilt','--anime-yaw','--anime-slide','--anime-scale','--anime-alpha'])element.style.removeProperty(key);
  }
  function runAnimeReveal(element){
    if(!animeAnimate||media.matches||isResume)return;
    const value={progress:0};
    const side=element.matches('.stats>div,.pubs .card,.tl>div,.skills>div,.certs li,.jt li');
    const sign=element.matches(':nth-child(even)')?1:-1;
    const compact=matchMedia('(max-width:760px)').matches;
    element.classList.add('anime-revealed','anime-entering');
    const render=()=>{
      const t=1-Math.max(0,Math.min(1,value.progress));
      element.style.setProperty('--anime-lift',(t*(compact?18:38)).toFixed(2)+'px');
      element.style.setProperty('--anime-depth',(-t*(compact?18:48)).toFixed(2)+'px');
      element.style.setProperty('--anime-tilt',(t*(compact?4:9)).toFixed(2)+'deg');
      element.style.setProperty('--anime-yaw',(side?-sign*t*5:0).toFixed(2)+'deg');
      element.style.setProperty('--anime-slide',(side?sign*t*14:0).toFixed(2)+'px');
      element.style.setProperty('--anime-scale',(1-t*.025).toFixed(4));
      element.style.setProperty('--anime-alpha',(1-t*.24).toFixed(3));
    };
    render();
    try{
      const motion=animeAnimate(value,{progress:1,duration:compact?620:890,
        delay:Math.min(130,parseInt(element.style.getPropertyValue('--reveal-delay'),10)||0),
        ease:'out(4)',onRender:render,onComplete:()=>{activeReveals.delete(element);finishAnimeReveal(element);}});
      activeReveals.set(element,motion);
    }catch{element.classList.remove('anime-revealed');finishAnimeReveal(element);}
  }
  function reveal(element){
    if(animated.has(element))return;
    animated.add(element);
    if(!media.matches){element.classList.add('motion-revealed');runAnimeReveal(element);}
    if(observer)observer.unobserve(element);
  }
  function setupMotion(){
    if(media.matches){
      root.classList.remove('motion-enabled','hero-motion','resume-motion');
      for(const element of [...activeReveals.keys()])finishAnimeReveal(element);
      if(observer)observer.disconnect();
      document.querySelectorAll('.motion-revealed').forEach(e=>e.classList.remove('motion-revealed'));
      return;
    }
    root.classList.add('motion-enabled');
    updateProgress();
    if(!('IntersectionObserver' in window))return;
    if(observer)observer.disconnect();
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting||entry.target.hidden)continue;
        reveal(entry.target);
      }
    },{threshold:0.045,rootMargin:'0px 0px 72px 0px'});
    document.querySelectorAll(targets).forEach((element,index)=>{
      if(animated.has(element))return;
      // No entrance delay for content already above the fold, direct anchors, or keyboard focus.
      const rect=element.getBoundingClientRect();
      if(rect.height&&rect.top<window.innerHeight*.88){
        if(!element.hidden)animated.add(element);
        return;
      }
      element.style.setProperty('--reveal-delay',(index%3)*65+'ms');
      observer.observe(element);
    });
  }
  const atTop=!location.hash||location.hash==='#intro'||location.hash==='#main-content'||location.hash==='#resume-document';
  if(!media.matches&&atTop&&window.scrollY<60)root.classList.add(isResume?'resume-motion':'hero-motion');
  setupMotion();
  if(media.addEventListener)media.addEventListener('change',setupMotion);
  else if(media.addListener)media.addListener(setupMotion);

  // Preserve immediate access when tabbing to a link or navigating to a deep-linked section.
  document.addEventListener('focusin',event=>{
    const target=event.target.closest(targets);
    if(target){reveal(target);if(activeReveals.has(target))finishAnimeReveal(target);}
  });
  // Subtle, compositor-friendly portrait response rather than a heavy particle engine.
  const portrait=document.querySelector('.portrait-area');
  if(portrait&&!document.querySelector('script[src="advanced-motion.js"]')&&matchMedia('(hover: hover) and (pointer: fine)').matches){
    let frame=0,x=0,y=0;
    function updatePortrait(){
      portrait.style.setProperty('--portrait-x',(x*10).toFixed(2)+'px');
      portrait.style.setProperty('--portrait-y',(y*7).toFixed(2)+'px');
      portrait.style.setProperty('--grid-x',(-x*6).toFixed(2)+'px');
      portrait.style.setProperty('--grid-y',(-y*4).toFixed(2)+'px');
      frame=0;
    }
    function schedulePortrait(){
      if(!frame)frame=requestAnimationFrame(updatePortrait);
    }
    portrait.addEventListener('pointermove',event=>{
      if(media.matches||event.pointerType==='touch')return;
      const rect=portrait.getBoundingClientRect();
      x=(event.clientX-rect.left)/rect.width-.5;
      y=(event.clientY-rect.top)/rect.height-.5;
      schedulePortrait();
    },{passive:true});
    portrait.addEventListener('pointerleave',()=>{x=y=0;schedulePortrait()});
  }
})();
