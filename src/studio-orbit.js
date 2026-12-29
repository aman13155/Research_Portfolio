/* Light-only orbital sculpture. The same Three.js scene graph and perspective
   camera drive the GPU renderer and the projected 2D fallback. The portrait
   is a separate transparent foreground layer, never processed by the scene. */
import {
  WebGLRenderer, Scene, Group, PerspectiveCamera, Vector3, Color,
  TorusGeometry, SphereGeometry, IcosahedronGeometry, Mesh,
  MeshStandardMaterial, AmbientLight, DirectionalLight, PointLight,
  SRGBColorSpace, ACESFilmicToneMapping
} from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const root=document.documentElement, hero=document.getElementById('intro'), host=hero?.querySelector('.studio-orbit');
if(host) mount();
function mount(){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:760px)'), fine=matchMedia('(pointer:fine)');
  const control=document.getElementById('particleMotion'),TAU=Math.PI*2;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
  const light=()=>root.dataset.spectrum==='studio-lilac-light';
  const playing=()=>light()&&!reduced.matches&&control?.dataset.playing!=='false'&&!document.hidden;
  let backend=null,renderer=null,ctx=null,canvas=null,w=0,h=0,dpr=1,raf=0,last=0,t=0,visible=true,initialized=false;
  let aimX=0,aimY=0,px=0,py=0,zoom=0;
  const scroll={progress:0};
  let scrollTween=null;
  const scene=new Scene(),cam=new PerspectiveCamera(42,1,.1,50),rig=new Group(),rings=[],nodes=[];
  scene.add(rig);
  const makeMat=(color,metalness=.18,roughness=.29)=>new MeshStandardMaterial({color,metalness,roughness});
  const colors={lilac:'#a291ef',violet:'#7562ce',pearl:'#f6f4ff',mint:'#9fd9cf',teal:'#65b5ac'};
  const mats={lilac:makeMat(colors.lilac,.32,.25),violet:makeMat(colors.violet,.35,.23),pearl:makeMat(colors.pearl,.16,.22),mint:makeMat(colors.mint,.25,.25),teal:makeMat(colors.teal,.22,.26)};
  const amb=new AmbientLight('#ffffff',2.2),key=new DirectionalLight('#ffffff',4.0),fill=new DirectionalLight('#c9beff',2.0),rim=new PointLight('#b8f7ea',12,10,1);
  key.position.set(-4,5,7);fill.position.set(4,-1,3);rim.position.set(1,-3,4);scene.add(amb,key,fill,rim);
  function ring(radius,thickness,color,tilt,arc=TAU,phase=0,velocity=.13){
    const g=new Group();g.rotation.set(...tilt);rig.add(g);
    const geom=new TorusGeometry(radius,thickness,10,Math.round(64*arc/TAU)+12,arc);
    const mesh=new Mesh(geom,mats[color]);mesh.rotation.z=phase;g.add(mesh);
    const steps=Math.ceil(92*arc/TAU)+1;const poly=Array.from({length:steps+1},(_,i)=>new Vector3(radius*Math.cos(arc*i/steps),radius*Math.sin(arc*i/steps),0));
    const entry={g,mesh,poly,radius,thickness,color,phase,velocity,base:tilt};
    rings.push(entry);return entry;
  }
  const r1=ring(2.53,.025,'violet',[.14,.26,-.19],TAU,0,.17);
  const r2=ring(2.33,.040,'lilac',[.35,-.38,.23],TAU,0,-.19);
  ring(2.66,.012,'mint',[-.55,.32,.24],TAU,0,.12);
  ring(2.57,.062,'lilac',[.14,.26,-.19],1.07,1.25,.22);
  ring(2.37,.044,'pearl',[.35,-.38,.23],1.24,3.15,-.27);
  ring(2.66,.045,'teal',[-.55,.32,.24],.62,4.21,.14);
  // A handful of larger polished gems, surrounded by a real 3D orbital dust field.
  const sphere=new SphereGeometry(1,16,12),gem=new IcosahedronGeometry(1,0);
  function node(index,large=false){
    const g=large?(index%2?r2.g:r1.g):rig;
    const color=large?['pearl','violet','mint','lilac','pearl','teal'][index%6]:['lilac','violet','mint','pearl'][index%4];
    const size=large?[.115,.09,.14,.078,.105,.085][index%6]:.012+(index%5)*.0045;
    const m=new Mesh(large&&index%3===1?gem:sphere,mats[color]);m.scale.setScalar(size);g.add(m);
    const a=index*2.399963+.42;
    nodes.push({m,color,size,large,a,orbit:large?(index%2?2.34:2.55):2.04+(index%11)*.074,z:large?.06:Math.sin(a*1.9)*.5,velocity:(large?.18:.10)*(index%2?-1:1),phase:a*1.3});
  }
  for(let i=0;i<6;i++)node(i,true);
  for(let i=0;i<44;i++)node(i+6);
  const tmp=new Vector3(),p3=new Vector3();
  function project(v,obj){
    tmp.copy(v).applyMatrix4(obj.matrixWorld);const depth=tmp.z;
    p3.copy(tmp).project(cam);return {x:(p3.x*.5+.5)*w,y:(.5-p3.y*.5)*h,z:depth};
  }
  function lightColor(hex){
    const n=parseInt(hex.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255];
  }
  const rgba=(c,a)=>'rgba('+c.join(',')+','+a+')';
  function projected(){
    ctx.clearRect(0,0,w,h);
    const elements=[];
    rings.forEach((r)=>{
      const c=lightColor(colors[r.color]),pp=r.poly.map(v=>project(v,r.mesh));
      for(let i=1;i<pp.length;i++){
        const a=pp[i-1],b=pp[i],z=(a.z+b.z)*.5;
        elements.push({z,draw:()=>{
          const depth=clamp((z+1.8)/3.6,0,1),width=Math.max(.75,r.thickness*h*.135)*(0.85+depth*.3);
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
          ctx.strokeStyle=rgba(c,.44+depth*.47);ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
          if(r.thickness>.035){ctx.strokeStyle='rgba(255,255,255,.68)';ctx.lineWidth=Math.max(.65,width*.22);ctx.stroke()}
        }});
      }
    });
    nodes.forEach(n=>{
      const p=project(new Vector3(),n.m),depth=clamp((p.z+2)/4,0,1),radius=Math.max(1,n.size*h*.16*(.82+depth*.36));
      const c=lightColor(colors[n.color]);
      elements.push({z:p.z,draw:()=>{
        if(n.large){const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius*2.3);glow.addColorStop(0,rgba(c,.24));glow.addColorStop(1,rgba(c,0));ctx.fillStyle=glow;ctx.fillRect(p.x-radius*2.3,p.y-radius*2.3,radius*4.6,radius*4.6);}
        const g=ctx.createRadialGradient(p.x-radius*.34,p.y-radius*.42,0,p.x,p.y,radius);
        g.addColorStop(0,'#ffffff');g.addColorStop(.23,rgba(c,.94));g.addColorStop(1,rgba(c,.75));
        ctx.beginPath();ctx.arc(p.x,p.y,radius,0,TAU);ctx.fillStyle=g;ctx.fill();
        if(n.large){ctx.strokeStyle=rgba(c,.65);ctx.lineWidth=.7;ctx.stroke()}
      }});
    });
    elements.sort((a,b)=>a.z-b.z).forEach(o=>o.draw());
  }
  function makeCanvas(){
    const c=document.createElement('canvas');c.className='studio-3d-canvas';c.setAttribute('aria-hidden','true');host.append(c);return c;
  }
  function useFallback(){
    if(renderer){try{renderer.dispose()}catch{}renderer=null}
    if(canvas)canvas.remove();canvas=makeCanvas();ctx=canvas.getContext('2d',{alpha:true});backend='three-projection';
    if(ctx)host.dataset.studioRenderer=backend;
  }
  function setup(){
    if(initialized)return;initialized=true;canvas=makeCanvas();
    try{
      renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
      renderer.setClearColor(0,0);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;
      backend='three-webgl';host.dataset.studioRenderer=backend;
      canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();useFallback();resize();render(0);schedule()},{once:true});
    }catch{useFallback()}
    scrollTween=gsap.to(scroll,{progress:1,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.7}});
    resize();
  }
  function resize(){
    if(!initialized||!light())return;
    const r=host.getBoundingClientRect();w=Math.max(1,Math.round(r.width));h=Math.max(1,Math.round(r.height));
    if(w<10||h<10)return;
    dpr=Math.min(devicePixelRatio||1,compact.matches?1.15:1.55);
    if(renderer){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)}
    else if(ctx){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
    cam.aspect=w/h;cam.updateProjectionMatrix();render(0);
  }
  function render(dt){
    if(!light()||!initialized||w<10||h<10)return;
    const motion=playing(),ease=1-Math.exp(-Math.max(dt,1)/150);
    if(motion){t+=Math.min(dt,50)*.001;px=mix(px,aimX,ease);py=mix(py,aimY,ease);zoom=mix(zoom,scroll.progress,ease)}
    else {px=0;py=0;zoom=0}
    const p=motion?t:0, z=motion?zoom:0;
    rig.rotation.set(.11+py*.19+Math.sin(p*.42)*.12,.08+px*.28+Math.sin(p*.31)*.15,-.035+z*.32);
    rig.position.set(px*-.055,py*-.055-z*.12,0);
    rings.forEach((r,i)=>{
      r.g.rotation.set(r.base[0]+Math.sin(p*.4+i)*.07,r.base[1]+Math.cos(p*.34+i)*.08,r.base[2]+z*.10);
      r.mesh.rotation.z=r.phase+p*r.velocity+z*.25;
    });
    nodes.forEach(n=>{
      const a=n.a+p*n.velocity+z*.37;
      n.m.position.set(n.orbit*Math.cos(a),n.orbit*Math.sin(a),n.z+(n.large?.07:.15)*Math.sin(p*.73+n.phase));
      n.m.rotation.set(p*.3+n.a,p*.45+n.phase,p*.16);
      n.m.scale.setScalar(n.size*(1+.09*Math.sin(p*.9+n.phase)));
    });
    const dist=8.0/Math.min(cam.aspect,1);
    cam.position.set(px*.44,-py*.29,dist-z*.6);cam.lookAt(0,0,0);
    cam.updateMatrixWorld(true);scene.updateMatrixWorld(true);
    if(renderer){
      try{renderer.render(scene,cam)}catch{useFallback();resize()}
    }else if(ctx)projected();
    host.dataset.orbitCamera=cam.position.z.toFixed(2);
    host.dataset.orbitPhase=p.toFixed(2);
  }
  function tick(now){raf=0;if(!playing()||!visible){last=0;return}render(last?now-last:16);last=now;raf=requestAnimationFrame(tick)}
  function schedule(){if(playing()&&visible&&!raf)raf=requestAnimationFrame(tick)}
  function sync(){
    if(light()){
      setup();resize();
      if(playing())schedule();else {cancelAnimationFrame(raf);raf=last=0;render(0)}
    }else{cancelAnimationFrame(raf);raf=last=0;aimX=aimY=px=py=0;}
  }
  hero.addEventListener('pointermove',e=>{if(!playing()||!fine.matches||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();aimX=clamp(2*(e.clientX-r.left)/r.width-1,-1,1);aimY=clamp(2*(e.clientY-r.top)/r.height-1,-1,1)},{passive:true});
  hero.addEventListener('pointerleave',()=>{aimX=aimY=0},{passive:true});
  addEventListener('blur',()=>{aimX=aimY=0});
  new ResizeObserver(()=>{if(light()&&initialized)resize()}).observe(host);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)sync();else{cancelAnimationFrame(raf);raf=last=0}},{rootMargin:'50px'}).observe(hero);
  if(control)new MutationObserver(sync).observe(control,{attributes:true,attributeFilter:['data-playing']});
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  document.addEventListener('portfolio:theme-change',()=>requestAnimationFrame(sync));
  sync();
}
