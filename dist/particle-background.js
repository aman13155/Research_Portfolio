(() => {
  'use strict';
  const root=document.documentElement;
  const controls=document.querySelector('.navactions');
  if(!controls)return;
  const canvas=document.createElement('canvas');
  canvas.className='portfolio-particle-bg';
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  document.body.prepend(canvas);
  root.classList.add('particle-bg-enabled');

  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 760px)');
  let manualPause=false;
  try{manualPause=localStorage.getItem('aman-particle-bg')==='paused'}catch{}
  const toggle=document.createElement('button');
  toggle.type='button';toggle.className='particle-toggle theme';toggle.id='particleMotion';
  const icon=document.createElement('span');
  icon.className='particle-icon';icon.setAttribute('aria-hidden','true');toggle.append(icon);
  controls.insertBefore(toggle,controls.querySelector('.nav-resume'));
  let width=0,height=0,frame=0,lastTime=0,phase=0,points=[],edges=[],externalRenderer=false;
  root.dataset.particleRenderer='canvas2d';
  let aimX=0,aimY=0,followX=0,followY=0,mouseX=0,mouseY=0,pointerX=0,pointerY=0,pointerStrength=0,pointerActive=false,scrollAim=0,scrollFollow=0;
  const palettes={light:['92,64,218','28,139,188','145,79,213'],dark:['186,164,255','99,219,255','226,149,255']};
  const spriteCache=new Map();
  const pointCount=()=>compact.matches?112:245;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const lerp=(a,b,t)=>a+(b-a)*t;
  const playing=()=>!manualPause&&!reduce.matches;
  const rand=(()=>{
    let seed=0xA314263;
    return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  })();
  function populate(){
    const count=pointCount();
    points=[];
    // Stratification gives the entire viewport a consistent dust/constellation density.
    const cols=compact.matches?10:17,rows=Math.ceil(count/cols);
    for(let i=0;i<count;i++){
      const c=i%cols,r=Math.floor(i/cols),x=(c+rand())/cols*3.65-1.825,y=(r+rand())/rows*3.65-1.825,z=rand()*2.9-1.45;
      points.push({x,y,z,p:rand()*Math.PI*2,speed:.13+rand()*.14,size:.85+rand()*1.35,color:Math.floor(rand()*3),glow:rand(),sparkle:rand()>.64});
    }
    edges=[];
    const existing=new Set();
    for(let i=0;i<points.length;i++){
      const a=points[i];
      const nearest=points.map((b,j)=>[j,(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2])
        .filter(it=>it[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3);
      for(const [j,d] of nearest){
        if(d>.66)continue;
        const u=Math.min(i,j),v=Math.max(i,j),k=u+':'+v;
        if(!existing.has(k)){existing.add(k);edges.push([u,v])}
      }
    }
  }
  // Cache the soft luminous gradients and star shapes: no gradients are allocated per frame.
  function sprite(color,star,dark){
    const key=color+':'+star+':'+dark;
    if(spriteCache.has(key))return spriteCache.get(key);
    const image=document.createElement('canvas');image.width=image.height=64;
    const g=image.getContext('2d'),c=32;
    const halo=g.createRadialGradient(c,c,0,c,c,31);
    halo.addColorStop(0,'rgba('+color+',.85)');
    halo.addColorStop(.18,'rgba('+color+',.45)');
    halo.addColorStop(.42,'rgba('+color+',.14)');
    halo.addColorStop(1,'rgba('+color+',0)');
    g.fillStyle=halo;g.fillRect(0,0,64,64);
    g.fillStyle='rgba('+color+',1)';
    if(star){
      g.beginPath();g.moveTo(c,8);g.quadraticCurveTo(c+2,c-3,56,c);
      g.quadraticCurveTo(c+2,c+3,c,56);g.quadraticCurveTo(c-2,c+3,8,c);
      g.quadraticCurveTo(c-2,c-3,c,8);g.fill();
    }
    g.fillStyle=dark?'rgba(246,248,255,.97)':'rgba('+color+',.98)';
    g.beginPath();g.arc(c,c,star?3.8:6,0,Math.PI*2);g.fill();
    spriteCache.set(key,image);return image;
  }
  function render(delta=0){
    if(!width||!height||externalRenderer)return;
    phase+=delta/1000*(window.PortfolioThemes?.get().speed||1);
    const dark=root.dataset.theme==='dark';
    const colors=window.PortfolioThemes?.effectColors(dark)||palettes[dark?'dark':'light'];
    // Time-based damping keeps the parallax and local field equally smooth at any refresh rate.
    const smooth=1-Math.exp(-delta/130),localEase=1-Math.exp(-delta/75);
    followX=lerp(followX,aimX,smooth);followY=lerp(followY,aimY,smooth);
    scrollFollow=lerp(scrollFollow,scrollAim,1-Math.exp(-delta/240));
    pointerX=lerp(pointerX,mouseX,localEase);pointerY=lerp(pointerY,mouseY,localEase);
    pointerStrength=lerp(pointerStrength,pointerActive?1:0,1-Math.exp(-delta/120));
    const ay=.24*Math.sin(phase*.18)+followX*.32+scrollFollow*.26;
    const ax=.13*Math.cos(phase*.15)-followY*.23;
    const cosX=Math.cos(ax),sinX=Math.sin(ax),cosY=Math.cos(ay),sinY=Math.sin(ay);
    const reach=compact.matches?95:205;
    const projected=points.map(p=>{
      const drift=phase*p.speed+p.p;
      const px=p.x+.09*Math.sin(drift),py=p.y+.09*Math.cos(drift*.82),pz=p.z+.09*Math.sin(drift*.67);
      const v=py*cosX-pz*sinX,w=py*sinX+pz*cosX;
      let x=px*cosY+w*sinY,y=v,z=-px*sinY+w*cosY;
      const perspective=4.5/(4.5-z),depth=clamp((z+1.75)/3.5,0,1);
      x=width*.5+x*width*.295*perspective+followX*34*depth;
      y=height*.5+y*height*.295*perspective+followY*28*depth;
      const dx=x-pointerX,dy=y-pointerY,d=Math.hypot(dx,dy),energy=Math.max(0,1-d/reach)**2*pointerStrength;
      // Smooth deflection, a nearby glow response and parallax without chasing raw pointer events.
      if(d>1&&energy>0){
        const push=energy*(18+depth*36);
        x+=dx/d*push;y+=dy/d*push;
      }
      return {x,y,z,depth,scale:perspective,p,energy};
    });
    ctx.clearRect(0,0,width,height);
    const maxLine=compact.matches?100:175;
    for(const [i,j] of edges){
      const p=projected[i],q=projected[j],distance=Math.hypot(p.x-q.x,p.y-q.y);
      if(distance>maxLine||distance<3||Math.max(p.x,q.x)<0||Math.min(p.x,q.x)>width||Math.max(p.y,q.y)<0||Math.min(p.y,q.y)>height)continue;
      const depth=(p.depth+q.depth)/2,energy=(p.energy+q.energy)/2;
      const alpha=(1-distance/maxLine)*(.12+.31*depth+.25*energy)*(dark?1.12:.83);
      ctx.strokeStyle='rgba('+colors[0]+','+alpha.toFixed(3)+')';ctx.lineWidth=.65+.48*depth+.45*energy;
      ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();
    }
    projected.sort((a,b)=>a.z-b.z);
    for(const pt of projected){
      if(pt.x<-24||pt.x>width+24||pt.y<-24||pt.y>height+24)continue;
      const near=pt.depth,color=colors[pt.p.color],energy=pt.energy;
      const pulse=.72+.28*Math.sin(phase*(.85+pt.p.speed*3)+pt.p.p);
      const radius=clamp(pt.p.size*pt.scale*(.84+.48*near),.8,3.1);
      const alpha=clamp((.34+.48*near)*pulse+energy*.38,0,.99);
      // A mix of luminous little points and larger twinkling 4-point stars gives the field depth.
      if(pt.p.sparkle||pt.p.glow>.38||energy>.12){
        const star=pt.p.sparkle;
        const size=clamp(radius*(star?7.4:6.0)*(1+energy*.65),star?10:6,star?28:22);
        ctx.globalAlpha=clamp(alpha*(dark?1.05:.91),0,1);
        ctx.drawImage(sprite(color,star,dark),pt.x-size/2,pt.y-size/2,size,size);
        ctx.globalAlpha=1;
      }else{
        ctx.fillStyle='rgba('+color+','+Math.min(.86,alpha*(dark?1.1:.92)).toFixed(3)+')';
        ctx.beginPath();ctx.arc(pt.x,pt.y,radius*.75,0,Math.PI*2);ctx.fill();
      }
    }
  }
  function updateButton(){
    const on=playing();
    toggle.dataset.playing=String(on);
    toggle.disabled=reduce.matches;
    const label=reduce.matches?'Background motion disabled by reduced-motion preference':on?'Pause ambient motion':'Resume ambient motion';
    toggle.setAttribute('aria-label',label);toggle.title=label;
  }
  function resize(){
    width=document.documentElement.clientWidth||innerWidth;height=innerHeight;
    const ratio=Math.min(devicePixelRatio||1,compact.matches?1.15:1.35);
    canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const count=pointCount();
    if(points.length!==count)populate();
    render(0);
  }
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;}
  // Use the display refresh on desktop (up to 60fps), about 30fps on mobile.
  function tick(now){
    frame=0;
    if(!playing()||document.hidden||externalRenderer)return;
    const interval=compact.matches?31:15;
    const dt=lastTime?now-lastTime:interval;
    if(dt>=interval){render(Math.min(dt,80));lastTime=now;}
    frame=requestAnimationFrame(tick);
  }
  function start(){
    if(!frame&&playing()&&!document.hidden&&!externalRenderer){lastTime=0;frame=requestAnimationFrame(tick);}
  }
  toggle.addEventListener('click',()=>{
    manualPause=!manualPause;
    try{localStorage.setItem('aman-particle-bg',manualPause?'paused':'playing')}catch{}
    updateButton();
    if(playing())start();else{stop();pointerActive=false;pointerStrength=0;render(0)}
  });
  document.addEventListener('pointermove',e=>{
    if(!playing()||e.pointerType==='touch')return;
    if(!pointerActive&&pointerStrength<.01){pointerX=e.clientX;pointerY=e.clientY;}
    pointerActive=true;mouseX=e.clientX;mouseY=e.clientY;
    aimX=clamp(mouseX/Math.max(width,1)-.5,-.5,.5);
    aimY=clamp(mouseY/Math.max(height,1)-.5,-.5,.5);
  },{passive:true});
  document.addEventListener('pointerout',e=>{
    if(e.relatedTarget===null){pointerActive=false;aimX=aimY=0;}
  },{passive:true});
  addEventListener('scroll',()=>{
    scrollAim=clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight),0,1);
  },{passive:true});
  addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
  function motionPreference(){updateButton();if(playing())start();else{stop();pointerActive=false;pointerStrength=0;aimX=aimY=0;render(0)}}
  if(reduce.addEventListener)reduce.addEventListener('change',motionPreference);
  else if(reduce.addListener)reduce.addListener(motionPreference);
  new MutationObserver(()=>render(0)).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('portfolio:theme-change',()=>{spriteCache.clear();render(0)});
  document.addEventListener('portfolio:webgl-ready',()=>{externalRenderer=true;canvas.hidden=true;stop();});
  document.addEventListener('portfolio:webgl-fallback',()=>{externalRenderer=false;canvas.hidden=false;resize();start();});
  updateButton();resize();start();
})();
