import './section-holograms.js';
import './cinematic-motion.js';
import './portrait-scene.js';
import './studio-orbit.js';
import './journey-motion.js';
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, BufferGeometry, Float32BufferAttribute,
  ShaderMaterial, Points, LineSegments, Vector2, Vector3, Color, NormalBlending, REVISION
} from 'three';

// A GPU-rendered 3D particle field. The original Canvas renderer is left intact until
// the first successful WebGL frame, and can recover the scene if WebGL is unavailable.
const root=document.documentElement;
const toggle=document.getElementById('particleMotion');
if(toggle) {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width:760px)');
  let canvas=document.createElement('canvas');
  canvas.className='portfolio-particle-bg portfolio-webgl-bg';
  canvas.setAttribute('aria-hidden','true');
  let backend='webgl',canvasCtx=null,halfW=0,halfH=0;
  const spriteCache=new Map();
  let renderer,world,geometry,edgeGeometry,pointMaterial,edgeMaterial,ready=false,failed=false,frame=0,last=0,time=0;
  let scene,camera,points,network,ratio=1,width=0,height=0,count=0;
  const mouse=new Vector2(0,0),follow=new Vector2(0,0);
  let mouseOn=false,pointerMix=0,scrollAim=0,scrollCurrent=0;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const paletteUniforms={
    uTime:{value:0}, uPointer:{value:follow}, uPointerMix:{value:0},
    uAspect:{value:1},uDpr:{value:1},uLight:{value:1},uGlow:{value:1},uStarScale:{value:1},
    uColorA:{value:new Color()},uColorB:{value:new Color()},uColorC:{value:new Color()}
  };
  const vertexCommon=`
    uniform float uTime; uniform vec2 uPointer; uniform float uPointerMix;
    uniform float uAspect; uniform float uDpr; uniform float uLight; uniform float uStarScale;
    attribute float aPhase; attribute float aSize; attribute float aStar; attribute float aPalette;
    varying float vDepth; varying float vEnergy; varying float vPulse; varying float vStar; varying float vPalette;
    vec4 locatePoint(){
      vec3 p=position;
      float f=uTime*(.19+.16*sin(aPhase))+aPhase;
      p.x+=.20*sin(f); p.y+=.17*cos(f*.83)-.05*sin(uTime*.6+aPhase); p.z+=.29*sin(f*.67);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*mv;
      vec2 ndc=clip.xy/clip.w;
      vec2 diff=(ndc-uPointer)*vec2(uAspect,1.);
      float d=length(diff);
      float power=pow(max(0.,1.-d/.43),2.)*uPointerMix;
      vec2 displacement=diff/max(d,.015)*power*.075;
      clip.xy+=vec2(displacement.x/uAspect,displacement.y)*clip.w;
      vDepth=clamp((11.-(-mv.z))/5.5,0.,1.);
      vEnergy=power; vStar=aStar; vPalette=aPalette;
      vPulse=.78+.22*sin(uTime*(1.05+.4*sin(aPhase))+aPhase*2.4);
      return clip;
    }
  `;
  const pointVertex=vertexCommon+`
    void main(){
      gl_Position=locatePoint();
      gl_PointSize=clamp(aSize*(.73+.72*vDepth)*(1.+.45*vEnergy)*uDpr*uStarScale,2.,44.);
    }
  `;
  const pointFragment=`
    uniform float uLight; uniform float uGlow; uniform vec3 uColorA; uniform vec3 uColorB; uniform vec3 uColorC;
    varying float vDepth; varying float vEnergy; varying float vPulse; varying float vStar; varying float vPalette;
    void main(){
      vec2 p=(gl_PointCoord-.5)*2.;
      float r=length(p);
      if(r>1.) discard;
      float halo=exp(-r*r*6.)*.70;
      float dotCore=exp(-r*r*75.)*.94;
      float ray=pow(max(0.,1.-abs(p.x)*10.-abs(p.y)*1.12),2.0)
              +pow(max(0.,1.-abs(p.y)*10.-abs(p.x)*1.12),2.0);
      float crossStar=clamp(ray,0.,1.);
      float shape=halo+mix(dotCore,crossStar*.91+dotCore*.48,vStar);
      float brightness=clamp((.46+.48*vDepth)*vPulse+.45*vEnergy,0.,1.);
      float alpha=clamp(shape*brightness*(1.-uLight*.12)*uGlow,0.,.95);
      vec3 tint=vPalette<.5?uColorA:(vPalette<1.5?uColorB:uColorC);
      vec3 color=mix(tint,vec3(1.),dotCore*(1.-uLight)*.55);
      gl_FragColor=vec4(color,alpha);
    }
  `;
  const lineVertex=vertexCommon+`void main(){gl_Position=locatePoint();}`;
  const lineFragment=`
    uniform float uLight; uniform float uGlow; uniform vec3 uColorA;
    varying float vDepth; varying float vEnergy; varying float vPulse;
    void main(){float alpha=(.10+.19*vDepth+.21*vEnergy)*vPulse*(1.-.20*uLight)*uGlow;gl_FragColor=vec4(uColorA,alpha);}
  `;
  let paletteKey='',displayPalette=['191,166,255','99,219,255','235,150,255'];
  const rgb=(h,s,l)=>{
    h=((h%360)+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l-c/2;
    const v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return v.map(n=>n+m);
  };
  function setTheme(){
    const dark=root.dataset.theme==='dark',preset=window.PortfolioThemes?.get()||{id:'cyber-ai',glow:1,star:1,h:183,s:246};
    paletteUniforms.uLight.value=dark?0:1;paletteUniforms.uGlow.value=preset.glow;paletteUniforms.uStarScale.value=preset.star;
    const h=Number.parseFloat(root.style.getPropertyValue('--cinema-hue')),s=Number.parseFloat(root.style.getPropertyValue('--cinema-secondary'));
    const a=Number.isFinite(h)?Math.round(h/6)*6:preset.h,b=Number.isFinite(s)?Math.round(s/6)*6:preset.s;
    const key=[dark,a,b,preset.id].join(':');if(key===paletteKey)return;paletteKey=key;
    const reactor=preset.reactor?(dark?preset.reactor:preset.reactorInk):null;
    const colorNum=reactor?parseInt(reactor.slice(1),16):0;
    const third=reactor?[(colorNum>>16)&255,(colorNum>>8)&255,colorNum&255].map(v=>v/255):rgb(a+((b-a+540)%360-180)*.45,.83,dark?.80:.45);
    const colors=preset.id.startsWith('iron-armor')?(dark?[[1,.74,.30],[1,.24,.22],third]:[[.68,.39,.045],[.77,.13,.16],third]):[rgb(a,.92,dark?.75:.43),rgb(b,.88,dark?.74:.46),third];
    displayPalette=colors.map(v=>v.map(n=>Math.round(n*255)).join(','));
    if(spriteCache.size>130)spriteCache.clear();
    [paletteUniforms.uColorA,paletteUniforms.uColorB,paletteUniforms.uColorC].forEach((u,i)=>u.value.setRGB(...colors[i]));
  }
  const rand=(()=>{let s=0xA9F0123;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};})();
  let particles=[],edgePairs=[];
  function populate(n){
    particles=[];edgePairs=[];
    const columns=compact.matches?11:20,rows=Math.ceil(n/columns);
    for(let i=0;i<n;i++){
      const x=((i%columns+rand())/columns*2-1)*1.18;
      const y=((Math.floor(i/columns)+rand())/rows*2-1)*1.18;
      const z=(rand()-.5)*4.7,star=rand()>.58?1:0;
      particles.push({x,y,z,phase:rand()*Math.PI*2,size:star?12+rand()*13:4+rand()*7,palette:(()=>{const k=rand();return k<.46?0:k<.94?1:2})(),star,vec:new Vector3()});
    }
    const seen=new Set();
    for(let i=0;i<n;i++){
      const p=particles[i],nearest=particles.map((q,j)=>[j,(p.x-q.x)**2+(p.y-q.y)**2+((p.z-q.z)*.39)**2])
        .filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]).slice(0,2);
      for(const [j,d] of nearest){
        if(d>.125)continue;
        const first=Math.min(i,j),second=Math.max(i,j),key=first+':'+second;
        if(!seen.has(key)){seen.add(key);edgePairs.push(first,second);}
      }
    }
  }
  function makeGeometry(indices,halfW,halfH){
    const positions=[],phase=[],size=[],star=[],palette=[];
    for(const i of indices){
      const p=particles[i];positions.push(p.x*halfW,p.y*halfH,p.z);
      phase.push(p.phase);size.push(p.size);star.push(p.star);palette.push(p.palette);
    }
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(positions,3));
    g.setAttribute('aPhase',new Float32BufferAttribute(phase,1));
    g.setAttribute('aSize',new Float32BufferAttribute(size,1));
    g.setAttribute('aStar',new Float32BufferAttribute(star,1));
    g.setAttribute('aPalette',new Float32BufferAttribute(palette,1));
    return g;
  }
  function resize(){
    if(!camera||failed)return;
    width=document.documentElement.clientWidth||innerWidth;height=innerHeight;
    if(!width||!height)return;
    ratio=Math.min(devicePixelRatio||1,compact.matches?1.1:1.35);
    if(backend==='webgl'&&renderer){renderer.setPixelRatio(ratio);renderer.setSize(width,height,false);}
    else if(canvasCtx){canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);canvasCtx.setTransform(ratio,0,0,ratio,0,0);}
    camera.aspect=width/height;camera.updateProjectionMatrix();
    paletteUniforms.uAspect.value=camera.aspect;paletteUniforms.uDpr.value=ratio;
    const n=compact.matches?132:310;
    if(count!==n){count=n;populate(n);}
    halfH=Math.tan(52*Math.PI/360)*8.7;
    halfW=halfH*camera.aspect;
    if(backend!=='webgl'){draw(0);return;}
    if(geometry)geometry.dispose();if(edgeGeometry)edgeGeometry.dispose();
    geometry=makeGeometry(particles.map((_,i)=>i),halfW,halfH);
    edgeGeometry=makeGeometry(edgePairs,halfW,halfH);
    if(!points){
      points=new Points(geometry,pointMaterial);points.frustumCulled=false;points.renderOrder=2;
      network=new LineSegments(edgeGeometry,edgeMaterial);network.frustumCulled=false;network.renderOrder=1;
      world.add(network,points);
    }else{points.geometry=geometry;network.geometry=edgeGeometry;}
    draw(0);
  }
  function makeSprite(rgb,star,dark){
    const key=rgb+':'+star+':'+dark;
    if(spriteCache.has(key))return spriteCache.get(key);
    const image=document.createElement('canvas');image.width=image.height=64;
    const g=image.getContext('2d'),c=32,r=g.createRadialGradient(c,c,0,c,c,32);
    r.addColorStop(0,'rgba('+rgb+',.9)');r.addColorStop(.2,'rgba('+rgb+',.54)');
    r.addColorStop(.48,'rgba('+rgb+',.18)');r.addColorStop(1,'rgba('+rgb+',0)');
    g.fillStyle=r;g.fillRect(0,0,64,64);g.fillStyle='rgb('+rgb+')';
    if(star){
      g.beginPath();g.moveTo(c,7);g.quadraticCurveTo(c+2,c-3,57,c);
      g.quadraticCurveTo(c+2,c+3,c,57);g.quadraticCurveTo(c-2,c+3,7,c);
      g.quadraticCurveTo(c-2,c-3,c,7);g.fill();
    }
    g.fillStyle=dark?'rgba(248,248,255,.95)':'rgba('+rgb+',.98)';
    g.beginPath();g.arc(c,c,star?3.8:6,0,Math.PI*2);g.fill();
    spriteCache.set(key,image);return image;
  }
  // Three.js still supplies the perspective camera, world matrices and vector projection
  // when the device cannot create a WebGL2 context. Only rasterisation changes to Canvas 2D.
  function drawProjected(){
    if(!canvasCtx||!width||!height)return;
    world.updateMatrixWorld(true);camera.updateMatrixWorld(true);
    const ctx=canvasCtx,dark=root.dataset.theme==='dark',preset=window.PortfolioThemes?.get()||{star:1,glow:1};
    const colors=displayPalette;
    const aspect=camera.aspect;
    const projected=particles.map(p=>{
      const f=time*(.19+.16*Math.sin(p.phase))+p.phase;
      const v=p.vec.set(p.x*halfW+.20*Math.sin(f),p.y*halfH+.17*Math.cos(f*.83)-.05*Math.sin(time*.6+p.phase),p.z+.29*Math.sin(f*.67)).applyMatrix4(world.matrixWorld);
      const depth=clamp((11-(camera.position.z-v.z))/5.5,0,1);
      v.project(camera);
      let x=v.x,y=v.y;
      const dx=(x-follow.x)*aspect,dy=y-follow.y,d=Math.hypot(dx,dy);
      const energy=Math.max(0,1-d/.43)**2*pointerMix;
      if(d>.015){x+=dx/d*energy*.075/aspect;y+=dy/d*energy*.075;}
      return {x:(x+1)*width/2,y:(1-y)*height/2,depth,energy,p,pulse:.78+.22*Math.sin(time*(1.05+.4*Math.sin(p.phase))+p.phase*2.4)};
    });
    ctx.clearRect(0,0,width,height);
    const maxLine=compact.matches?105:190;
    for(let k=0;k<edgePairs.length;k+=2){
      const a=projected[edgePairs[k]],b=projected[edgePairs[k+1]],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d>maxLine||d<3||Math.max(a.x,b.x)<0||Math.min(a.x,b.x)>width||Math.max(a.y,b.y)<0||Math.min(a.y,b.y)>height)continue;
      const depth=(a.depth+b.depth)/2,energy=(a.energy+b.energy)/2;
      ctx.globalAlpha=(1-d/maxLine)*(.13+.28*depth+.27*energy)*(dark?1.15:.85)*preset.glow;
      ctx.strokeStyle='rgb('+colors[0]+')';ctx.lineWidth=.7+.45*depth;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    projected.sort((a,b)=>a.depth-b.depth);
    for(const a of projected){
      if(a.x<-30||a.x>width+30||a.y<-30||a.y>height+30)continue;
      const p=a.p,size=p.size*(.73+.72*a.depth)*(1+.45*a.energy)*preset.star;
      ctx.globalAlpha=clamp((.44+.48*a.depth)*a.pulse+.38*a.energy,0,.98)*(dark?1:.90)*Math.min(1.15,preset.glow);
      ctx.drawImage(makeSprite(colors[p.palette],p.star,dark),a.x-size/2,a.y-size/2,size,size);
    }
    ctx.globalAlpha=1;
  }
  function playing(){return !reduced.matches&&toggle.dataset.playing==='true'&&!document.hidden;}
  function draw(dt){
    if(!camera||failed)return;
    time+=dt/1000*(window.PortfolioThemes?.get().speed||1);setTheme();
    const ease=1-Math.exp(-dt/110);
    follow.lerp(mouse,1-Math.exp(-dt/85));
    pointerMix+=(Number(mouseOn)-pointerMix)*ease;
    scrollCurrent+=(scrollAim-scrollCurrent)*(1-Math.exp(-dt/250));
    paletteUniforms.uTime.value=time;paletteUniforms.uPointerMix.value=pointerMix;
    const lens=Number(root.style.getPropertyValue('--lens-focus'))||0,warp=Number(root.style.getPropertyValue('--lens-warp'))||0;
    const motion=playing()?1:0;
    camera.position.x=motion*(follow.x*.085+Math.sin(scrollCurrent*Math.PI*4)*.18);
    camera.position.y=motion*(follow.y*.075+Math.cos(scrollCurrent*Math.PI*4)*.15);
    camera.position.z=8.7-motion*(.45*lens+.30*warp);
    camera.lookAt(0,0,0);camera.updateMatrixWorld(true);
    world.rotation.x=.085*Math.cos(time*.17)-follow.y*.085*pointerMix;
    world.rotation.y=.135*Math.sin(time*.19)+follow.x*.125*pointerMix+scrollCurrent*.20;
    if(backend==='webgl'&&renderer)renderer.render(scene,camera);
    else drawProjected();
  }
  function stop(){if(frame)cancelAnimationFrame(frame);frame=last=0;}
  function tick(now){
    frame=0;if(failed||!playing())return;
    const interval=compact.matches?30:14.5,dt=last?now-last:interval;
    if(dt>=interval){draw(Math.min(dt,75));last=now;}
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    if(!ready||failed)return;
    if(playing()){if(!frame){last=0;frame=requestAnimationFrame(tick);}}
    else{stop();mouseOn=false;pointerMix=0;paletteUniforms.uPointerMix.value=0;draw(0);}
  }
  function announce(){
    ready=true;
    root.dataset.particleRenderer=backend==='webgl'?'three-webgl':'three-canvas';
    root.dataset.threeVersion=REVISION;
    document.dispatchEvent(new Event('portfolio:webgl-ready'));
    sync();
  }
  function fallback(reason='WebGL unavailable'){
    if(failed)return;stop();ready=false;
    if(backend==='canvas'){
      failed=true;canvas.remove();root.dataset.particleRenderer='canvas2d';delete root.dataset.threeVersion;
      document.dispatchEvent(new Event('portfolio:webgl-fallback'));return;
    }
    root.dataset.webglStatus=String(reason).slice(0,100);
    canvas.remove();geometry?.dispose();edgeGeometry?.dispose();pointMaterial?.dispose();edgeMaterial?.dispose();
    try{renderer?.dispose();}catch{}
    renderer=null;geometry=edgeGeometry=pointMaterial=edgeMaterial=undefined;
    try{
      backend='canvas';canvas=document.createElement('canvas');canvas.className='portfolio-particle-bg portfolio-three-canvas';
      canvas.setAttribute('aria-hidden','true');canvasCtx=canvas.getContext('2d',{alpha:true});
      if(!canvasCtx)throw new Error('Canvas unavailable');
      document.body.prepend(canvas);resize();announce();
    }catch{fallback('Canvas unavailable');}
  }
  scene=new Scene();camera=new PerspectiveCamera(52,1,.1,45);camera.position.z=8.7;
  world=new Group();scene.add(world);setTheme();
  try{
    const context=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power',depth:false,stencil:false,preserveDrawingBuffer:false});
    if(!context)throw new Error('No WebGL2 context');
    renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:false,powerPreference:'low-power'});
    renderer.setClearColor(0x000000,0);
    const common={uniforms:paletteUniforms,transparent:true,depthTest:false,depthWrite:false,blending:NormalBlending};
    pointMaterial=new ShaderMaterial({...common,vertexShader:pointVertex,fragmentShader:pointFragment});
    edgeMaterial=new ShaderMaterial({...common,vertexShader:lineVertex,fragmentShader:lineFragment});
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback('WebGL context lost');},{once:true});
    document.body.prepend(canvas);resize();
    if(renderer.getContext().isContextLost())throw new Error('WebGL context lost');
    if(renderer.info.render.calls<2)throw new Error('WebGL draw did not complete');
    if(renderer.getContext().getError()!==renderer.getContext().NO_ERROR)throw new Error('WebGL draw error');
    root.dataset.webglStatus='active';announce();
  }catch(error){fallback(error?.message||'WebGL unavailable');}
  if(!failed){
    new MutationObserver(sync).observe(toggle,{attributes:true,attributeFilter:['data-playing']});
    new MutationObserver(()=>{setTheme();draw(0);}).observe(root,{attributes:true,attributeFilter:['data-theme']});
    document.addEventListener('portfolio:theme-change',()=>queueMicrotask(()=>{setTheme();draw(0)}));
    addEventListener('resize',resize,{passive:true});
    addEventListener('scroll',()=>{scrollAim=clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight),0,1);},{passive:true});
    document.addEventListener('pointermove',e=>{
      if(!playing()||e.pointerType==='touch')return;
      mouse.set(e.clientX/Math.max(width,1)*2-1,1-e.clientY/Math.max(height,1)*2);mouseOn=true;
    },{passive:true});
    document.addEventListener('pointerout',e=>{if(!e.relatedTarget){mouseOn=false;mouse.set(0,0);}},{passive:true});
    document.addEventListener('visibilitychange',sync);
  }
}
