(() => {
  'use strict';
  const root=document.documentElement;
  const gallery=document.getElementById('ring');
  if(!gallery)return;
  const cards=[...gallery.querySelectorAll('.project-card')];
  if(!cards.length)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover: hover) and (pointer:fine) and (min-width:761px)');
  const compact=matchMedia('(max-width:760px)');
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const smoothstep=t=>t*t*(3-2*t);
  const blend=(current,target,amount)=>current+(target-current)*amount;
  const neutral=()=>({x:0,y:0,z:0,rx:0,ry:0,glow:0,hotX:50,hotY:50,imgX:0,imgY:0});
  const states=cards.map((el,index)=>({el,index,box:null,column:0,columns:1,hover:neutral(),scroll:null,written:new Map()}));
  const stateMap=new Map(states.map(s=>[s.el,s]));
  let frame=0,last=0,layoutDirty=true,scrollDirty=true,scrollYNow=window.scrollY,scrollXNow=window.scrollX;
  let viewportH=innerHeight,viewportW=innerWidth,pointer=null,active=null,keyboard=false,animeAnimate=null;
  root.dataset.galleryMotionEngine='native';
  root.classList.add('gallery-fx-enabled');
  const prop=(s,key,value)=>{
    if(s.written.get(key)===value)return;
    s.written.set(key,value);s.el.style.setProperty(key,value);
  };
  const px=v=>v.toFixed(2)+'px',deg=v=>v.toFixed(2)+'deg';
  const keyboardFocused=s=>keyboard&&s.el.contains(document.activeElement);
  function measure(){
    viewportH=innerHeight;viewportW=innerWidth;
    const rows=[];
    for(const s of states){
      if(s.el.hidden||!s.el.offsetWidth){s.box=null;continue;}
      // Layout coordinates do not include CSS transforms.
      let x=0,y=0,node=s.el;
      while(node){x+=node.offsetLeft;y+=node.offsetTop;node=node.offsetParent;}
      s.box={x,y,w:s.el.offsetWidth,h:s.el.offsetHeight};
      let row=rows.find(r=>Math.abs(r.y-y)<=4);
      if(!row){row={y,cards:[]};rows.push(row);}
      row.cards.push(s);
    }
    for(const row of rows){
      row.cards.sort((a,b)=>a.box.x-b.box.x);
      row.cards.forEach((s,i)=>{s.column=i;s.columns=row.cards.length;});
    }
    layoutDirty=false;scrollDirty=true;
  }
  function scrollEffect(s){
    const b=s.box;
    const top=b.y-scrollYNow,bottom=top+b.h;
    const small=compact.matches;
    const spread=s.columns>1?s.column/(s.columns-1)-.5:0;
    const entrySpan=Math.min(small?185:360,viewportH*(small?.25:.35));
    const stagger=small?0:s.column*24;
    const arrival=smoothstep(clamp((viewportH-top-stagger)/Math.max(entrySpan,1)));
    const e=1-arrival;
    // Reverse traversal is continuous too; never hide content or rotate past readability.
    const depart=smoothstep(clamp((82-bottom)/Math.max(140,viewportH*.18)));
    const exit=bottom>0?depart*.38:0;
    const strength=small?.56:1;
    const center=clamp(((top+b.h*.5)-viewportH*.5)/Math.max(viewportH*.65,1),-1,1);
    return {
      x:spread*e*30*strength,y:(e*65-exit*15)*strength,z:-e*75*strength,
      rx:(e*16-exit*5)*strength,ry:-spread*e*20*strength,
      scale:1-e*.045*strength,opacity:1-e*.21,
      imgY:center*(small?4.2:7.5),visible:top<viewportH+125&&bottom>-100
    };
  }
  function writeScroll(s,r){
    prop(s,'--scroll-x',px(r.x));prop(s,'--scroll-y',px(r.y));prop(s,'--scroll-z',px(r.z));
    prop(s,'--scroll-rx',deg(r.rx));prop(s,'--scroll-ry',deg(r.ry));
    prop(s,'--scroll-scale',r.scale.toFixed(4));prop(s,'--scroll-opacity',r.opacity.toFixed(4));
  }
  function chooseActive(){
    if(!pointer||!fine.matches||reduced.matches)return null;
    const hit=pointer.hit;
    if(hit&&hit.box&&!keyboardFocused(hit)&&hit.scroll?.visible)return hit;
    // Only pull a card within a small perimeter; genuine links and controls are never intercepted.
    if(pointer.interactive)return null;
    let nearest=null,best=19;
    for(const s of states){
      if(!s.box||!s.scroll?.visible||keyboardFocused(s))continue;
      const b=s.box,x=b.x-scrollXNow,y=b.y-scrollYNow;
      const dx=Math.max(x-pointer.x,0,pointer.x-x-b.w),dy=Math.max(y-pointer.y,0,pointer.y-y-b.h);
      const distance=Math.hypot(dx,dy);
      if(distance<best){best=distance;nearest=s;}
    }
    return nearest;
  }
  function desired(s){
    if(s!==active||!pointer||!s.box)return neutral();
    const b=s.box,left=b.x-scrollXNow,top=b.y-scrollYNow;
    const x=clamp((pointer.x-left)/b.w,0,1),y=clamp((pointer.y-top)/b.h,0,1);
    const nx=(x-.5)*2,ny=(y-.5)*2;
    const strength=pointer.interactive?.56:1;
    return {
      x:nx*10*strength,y:ny*8*strength-6,z:12*strength,
      rx:-ny*8.3*strength,ry:nx*10.2*strength,glow:1,hotX:x*100,hotY:y*100,
      imgX:-nx*7.5*strength,imgY:-ny*6.5*strength
    };
  }
  function writeHover(s,h){
    const r=s.scroll;
    prop(s,'--mag-x',px(h.x));prop(s,'--mag-y',px(h.y));prop(s,'--mag-z',px(h.z));
    prop(s,'--mag-rx',deg(h.rx));prop(s,'--mag-ry',deg(h.ry));
    prop(s,'--mag-glow',h.glow.toFixed(3));prop(s,'--mag-hot-x',h.hotX.toFixed(1)+'%');
    prop(s,'--mag-hot-y',h.hotY.toFixed(1)+'%');prop(s,'--mag-sheen-angle',deg(115+(h.hotX-50)*.65));
    const parallax=r?.imgY||0;
    prop(s,'--cover-x',px(h.imgX));prop(s,'--cover-y',px(parallax+h.imgY));
    prop(s,'--cover-scale',(1+Math.abs(parallax)*.009+Math.hypot(h.imgX,h.imgY)*.005+h.glow*.05).toFixed(4));
    prop(s,'--cover-saturation',(1+h.glow*.12).toFixed(3));
    s.el.classList.toggle('is-magnetic',s===active||h.glow>.07);
  }
  // Anime.js owns the spring-like magnetic interpolation when available. The original
  // frame-time damping remains a standalone fallback.
  function animateHover(s,target){
    const signature=Object.values(target).map(v=>v.toFixed(2)).join(',');
    if(s.animeTarget===signature)return;
    s.animeTarget=signature;
    s.animeTween?.cancel();
    if(Object.keys(target).every(k=>Math.abs(s.hover[k]-target[k])<.025)){
      Object.assign(s.hover,target);writeHover(s,s.hover);return;
    }
    const onCard=s===active;
    s.animeTween=animeAnimate(s.hover,{
      ...target,duration:onCard?185:350,ease:'out(3)',
      onRender:()=>{if(!reduced.matches&&s.box)writeHover(s,s.hover);},
      onComplete:()=>{Object.assign(s.hover,target);if(!reduced.matches&&s.box)writeHover(s,s.hover);}
    });
  }
  import('./vendor/anime.esm.min.js').then(lib=>{
    if(typeof lib.animate!=='function')return;
    animeAnimate=lib.animate;
    root.dataset.galleryMotionEngine='animejs';root.dataset.animeVersion=lib.version||'5.1.0';
    scrollDirty=true;schedule();
  }).catch(()=>{});
  function update(time){
    frame=0;
    if(reduced.matches||document.hidden){last=0;return;}
    const dt=last?clamp(time-last,1,64):16;last=time;
    if(layoutDirty)measure();
    if(scrollDirty){
      scrollYNow=window.scrollY;scrollXNow=window.scrollX;
      for(const s of states){
        if(!s.box)continue;
        s.scroll=scrollEffect(s);
        writeScroll(s,s.scroll);
      }
    }
    active=chooseActive();
    let settling=false;
    const amount=1-Math.exp(-dt/82);
    for(const s of states){
      if(!s.box)continue;
      const target=desired(s),h=s.hover;
      if(animeAnimate){
        try{animateHover(s,target);if(scrollDirty||s===active)writeHover(s,h);continue;}
        catch{animeAnimate=null;root.dataset.galleryMotionEngine='native';}
      }
      let moving=false;
      for(const key of Object.keys(h)){
        const delta=Math.abs(h[key]-target[key]);
        if(delta>.025){h[key]=blend(h[key],target[key],amount);moving=true;}
        else h[key]=target[key];
      }
      if(moving||scrollDirty||s===active||s.el.classList.contains('is-magnetic'))writeHover(s,h);
      if(moving)settling=true;
    }
    scrollDirty=false;
    if(settling)frame=requestAnimationFrame(update);else last=0;
  }
  function schedule(){if(!frame&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(update);}
  function invalidate(){layoutDirty=true;scrollDirty=true;schedule();}
  function resetHover(){
    pointer=null;active=null;scrollDirty=true;schedule();
  }
  addEventListener('scroll',()=>{scrollDirty=true;pointer=null;schedule();},{passive:true});
  addEventListener('resize',invalidate,{passive:true});
  document.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches||e.pointerType==='touch')return;
    keyboard=false;
    const el=e.target instanceof Element?e.target:null;
    pointer={x:e.clientX,y:e.clientY,hit:stateMap.get(el?.closest('.project-card'))||null,
      interactive:!!el?.closest('a,button,input,select,textarea,summary')};
    schedule();
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)resetHover();},{passive:true});
  addEventListener('blur',resetHover);
  document.addEventListener('keydown',e=>{if(e.key==='Tab'){keyboard=true;resetHover();}});
  document.addEventListener('focusin',e=>{if(e.target instanceof Element&&e.target.matches(':focus-visible')){keyboard=true;resetHover();}});
  // Filtering preserves the original article nodes and links. Re-measure all visible cards
  // when hidden attributes, grid dimensions, fonts or breakpoints change.
  new MutationObserver(invalidate).observe(gallery,{subtree:true,attributes:true,attributeFilter:['hidden']});
  if('ResizeObserver' in window){const ro=new ResizeObserver(invalidate);ro.observe(gallery);for(const s of states)ro.observe(s.el);}
  if(document.fonts?.ready)document.fonts.ready.then(invalidate);
  function preference(){
    if(frame)cancelAnimationFrame(frame);frame=last=0;pointer=active=null;
    if(reduced.matches){
      for(const s of states){
        s.animeTween?.cancel();s.animeTarget=null;s.el.classList.remove('is-magnetic');s.hover=neutral();
        for(const key of s.written.keys())s.el.style.removeProperty(key);
        s.written.clear();
      }
    }else invalidate();
  }
  for(const m of [reduced,fine,compact]){
    if(m.addEventListener)m.addEventListener('change',preference);else if(m.addListener)m.addListener(preference);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=last=0;pointer=null;active=null;for(const s of states){s.animeTween?.cancel();s.animeTarget=null;s.hover=neutral();}}else invalidate();});
  invalidate();
})();
