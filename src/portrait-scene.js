/* Portrait Observatory — a real lit toroidal assembly, with a CPU-projected
   version for browsers lacking WebGL. All photo pixels remain untouched. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, TorusGeometry, CylinderGeometry,
  BoxGeometry, SphereGeometry, Shape, ExtrudeGeometry, Mesh, MeshStandardMaterial, MeshBasicMaterial,
  AmbientLight, DirectionalLight, PointLight, Color, Vector3, Matrix3,
  SRGBColorSpace, ACESFilmicToneMapping
} from 'three';

const stage=document.querySelector('#intro .portrait-area');
const hero=document.getElementById('intro');
if(stage&&hero){
  if(stage.classList.contains('portrait-black'))initPlainPortrait();
  else initHero();
}
function initPlainPortrait(){
  // Clean portrait: no geometry, scene, texture or ambient light behind the photo.
  // Keep a small mouse-driven photo parallax independent of the global effects.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const toggle=document.getElementById('particleMotion');
  const active=()=>!reduced.matches&&fine.matches&&toggle?.dataset.playing!=='false'&&!document.hidden;
  function reset(){
    stage.style.setProperty('--plain-photo-x','0px');stage.style.setProperty('--plain-photo-y','0px');
    stage.style.setProperty('--plain-photo-scale','1');
  }
  hero.addEventListener('pointermove',e=>{
    if(!active()||e.pointerType==='touch')return;
    const r=hero.getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));
    stage.style.setProperty('--plain-photo-x',(x*8).toFixed(2)+'px');stage.style.setProperty('--plain-photo-y',(y*5).toFixed(2)+'px');stage.style.setProperty('--plain-photo-scale','1.008');
  },{passive:true});
  hero.addEventListener('pointerleave',reset,{passive:true});
  addEventListener('blur',reset);reduced.addEventListener('change',reset);fine.addEventListener('change',reset);
  document.addEventListener('visibilitychange',reset);
  if(toggle)new MutationObserver(()=>{if(!active())reset()}).observe(toggle,{attributes:true,attributeFilter:['data-playing']});
  stage.dataset.heroRenderer='plain-portrait';reset();
}
function initHero(){
  const TAU=Math.PI*2, root=document.documentElement;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover:hover) and (pointer:fine)');
  const toggle=document.getElementById('particleMotion');
  const photo=stage.querySelector('.photo');
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const blend=(a,b,t)=>a+(b-a)*t;
  const palette=()=>window.PortfolioThemes?.get()||{id:'cyber-ai',accent:'#70f4eb',alt:'#a99bff',bg:'#050915',speed:1,glow:1,mode:'dark'};
  const playing=()=>!reduce.matches&&toggle?.dataset.playing!=='false'&&!document.hidden;
  let preset=palette(), time=0, spin=.18, counter=.6, last=0, raf=0, visible=true, w=0,h=0,dpr=1;
  let aimX=0,aimY=0,px=0,py=0,scrollAim=0,scrollCurrent=0,backend='webgl',renderer=null,ctx=null,canvas;
  const accent=new Color(preset.metal||preset.accent),alt=new Color(preset.armor||preset.alt),ground=new Color(preset.bg),reactor=new Color(preset.reactor||preset.accent),accentTo=accent.clone(),altTo=alt.clone(),groundTo=ground.clone(),reactorTo=reactor.clone();
  let glow=preset.glow,speed=preset.speed;
  const white=new Color(0xffffff),darkMetal=new Color('#14202a');
  const scene=new Scene();
  const camera=new PerspectiveCamera(43,1,.1,40);
  const rig=new Group(), wheel=new Group(), outer=new Group(), energy=new Group();
  scene.add(rig);rig.add(wheel,outer,energy);
  // Rim material has real surface normals, light-dependent highlights and depth.
  const metal=new MeshStandardMaterial({color:accent.clone().lerp(darkMetal,.42),metalness:.63,roughness:.24});
  const plate=new MeshStandardMaterial({color:alt.clone(),metalness:.22,roughness:.37,emissive:alt.clone(),emissiveIntensity:.17});
  const dark=new MeshStandardMaterial({color:darkMetal.clone(),metalness:.55,roughness:.34});
  const luminous=new MeshStandardMaterial({color:reactor.clone(),emissive:reactor.clone(),emissiveIntensity:1.4,metalness:.2,roughness:.25});
  const copper=new MeshStandardMaterial({color:new Color('#b56b32'),metalness:.78,roughness:.28});
  const groove=new MeshStandardMaterial({color:new Color('#24151b'),metalness:.6,roughness:.36});
  const secondary=new MeshStandardMaterial({color:alt.clone(),emissive:alt.clone(),emissiveIntensity:.85,metalness:.35,roughness:.25});
  const spark=new MeshBasicMaterial({color:white.clone().lerp(accent,.3)});
  const add=(geometry,material,parent=wheel)=>{const m=new Mesh(geometry,material);parent.add(m);return m};
  const torus=(r,t,material,parent=wheel,arc=TAU)=>add(new TorusGeometry(r,t,14,96,arc),material,parent);
  // Open equipment halo: separate armor shoes and illuminated rails, no solid disk.
  // The gaps deliberately show the photographic chamber through the moving hardware.
  function shoeShape(r0,r1,a,b){
    const shape=new Shape();shape.moveTo(r0*Math.cos(a),r0*Math.sin(a));
    shape.lineTo(r1*Math.cos(a),r1*Math.sin(a));
    for(let j=1;j<=16;j++){const q=a+(b-a)*j/16;shape.lineTo(r1*Math.cos(q),r1*Math.sin(q))}
    shape.lineTo(r0*Math.cos(b),r0*Math.sin(b));
    for(let j=15;j>=0;j--){const q=a+(b-a)*j/16;shape.lineTo(r0*Math.cos(q),r0*Math.sin(q))}
    shape.closePath();return shape;
  }
  for(let i=0;i<6;i++){
    const a=i*TAU/6+.065,b=a+.78;
    const block=add(new ExtrudeGeometry(shoeShape(2.01,2.43,a,b),{depth:.18,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.035,bevelThickness:.035}),plate,outer);
    block.position.z=-.20;
    const goldRim=torus(2.38,.045,metal,outer,b-a);goldRim.rotation.z=a;goldRim.position.z=.025;
    const innerRim=torus(2.035,.043,metal,outer,b-a);innerRim.rotation.z=a;innerRim.position.z=.026;
    const inset=torus(2.205,.060,groove,outer,b-a-.10);inset.rotation.z=a+.05;inset.position.z=.033;
    const channel=torus(2.205,.025,luminous,outer,b-a-.14);channel.rotation.z=a+.07;channel.position.z=.075;
    for(let j=0;j<2;j++){
      const q=j?b-.06:a+.06,bolt=add(new CylinderGeometry(.045,.045,.05,8),copper,outer);
      bolt.rotation.x=Math.PI/2;bolt.position.set(2.28*Math.cos(q),2.28*Math.sin(q),.08);
    }
  }
  for(let i=0;i<12;i++){
    const a=i*TAU/12+.045,seg=torus(1.87,.094,metal,wheel,.40);seg.rotation.z=a;seg.position.z=-.01;
    const rail=torus(1.78,.026,luminous,energy,.34);rail.rotation.z=a+.035;rail.position.z=.09;
    const rib=add(new BoxGeometry(.13,.06,.11),copper,wheel);rib.position.set(1.91*Math.cos(a+.2),1.91*Math.sin(a+.2),.11);rib.rotation.z=a+.2;
    for(let j=0;j<4;j++){
      const t=a+.065+j*.078,bit=add(new BoxGeometry(.13,.018,.04),dark,wheel);
      bit.position.set(1.87*Math.cos(t),1.87*Math.sin(t),.10);bit.rotation.z=t;
    }
  }
  // A detached, fine counter-rotating optical guide outside the equipment shoes.
  torus(2.61,.009,secondary,energy);
  for(let i=0;i<48;i++){
    const q=i*TAU/48,bit=add(new BoxGeometry(i%4===0?.078:.029,.015,.018),i%4===0?luminous:metal,energy);
    bit.position.set(2.61*Math.cos(q),2.61*Math.sin(q),-.07);bit.rotation.z=q;
  }
  const ambient=new AmbientLight(0xffffff,1.38);
  const key=new DirectionalLight(0xfff5e7,3.2);key.position.set(-3,4,5);
  const rim=new DirectionalLight(alt.clone(),2.15);rim.position.set(4,1,2);
  const fill=new PointLight(accent.clone(),9,10,1.1);fill.position.set(-2,-3,3.2);
  scene.add(ambient,key,rim,fill);
  const base=new Vector3(),projected=new Vector3(),normalMat=new Matrix3(),worldN=new Vector3(),lightN=new Vector3(-.48,.62,.62).normalize(),halfN=new Vector3(-.23,.3,.92).normalize();
  const p2=(parent,x,y,z=0)=>{
    base.set(x,y,z).applyMatrix4(parent.matrixWorld);projected.copy(base).project(camera);
    return {x:(projected.x*.5+.5)*w,y:(-.5*projected.y+.5)*h,z:projected.z};
  };
  const rgb=(c)=>{const n=c.getHex();return [(n>>16)&255,(n>>8)&255,n&255]};
  const shade=(col,level,spec=0)=>'rgb('+col.map(c=>Math.round(clamp(c*level+spec*(255-c),0,255))).join(',')+')';
  const rgba=(col,a)=>'rgba('+col.join(',')+','+a+')';
  // Parametric tube: project genuine 3D vertices, shade transformed normals,
  // then paint back-to-front. Lower resolution avoids excessive CPU overhead.
  const tubes=[];
  function makeTube(r,t,parent,kind,major=24,minor=7,start=0,end=TAU,zOffset=0){
    const verts=[],faces=[];
    for(let i=0;i<=major;i++){
      const u=start+(end-start)*i/major,cu=Math.cos(u),su=Math.sin(u);
      for(let j=0;j<minor;j++){
        const v=j*TAU/minor,cv=Math.cos(v),sv=Math.sin(v);
        verts.push([(r+t*cv)*cu,(r+t*cv)*su,t*sv+zOffset]);
        if(i===major)continue;
        const u2=u+(end-start)/(2*major),v2=v+Math.PI/minor;
        faces.push({indices:[i*minor+j,(i+1)*minor+j,(i+1)*minor+(j+1)%minor,i*minor+(j+1)%minor],n:new Vector3(Math.cos(v2)*Math.cos(u2),Math.cos(v2)*Math.sin(u2),Math.sin(v2)),kind,z:0,xy:null});
      }
    }
    tubes.push({verts,faces,parent,kind});
  }
  for(let i=0;i<12;i++)makeTube(1.87,.094,wheel,'metal',10,7,i*TAU/12+.045,i*TAU/12+.445,-.01);
  const renderFaces=[];
  function arc(parent,r,start=0,end=TAU,z=0,steps=96){
    ctx.beginPath();
    for(let i=0;i<=steps;i++){const a=blend(start,end,i/steps),p=p2(parent,r*Math.cos(a),r*Math.sin(a),z);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}
    if(end-start>=TAU-.001)ctx.closePath();
  }
  function strokeArc(parent,r,color,thick,z=0,start=0,end=TAU,steps=96){
    arc(parent,r,start,end,z,steps);ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke();
  }
  function drawProjected(){
    if(!ctx||!w||!h)return;
    ctx.clearRect(0,0,w,h);
    const a=rgb(accent),b=rgb(alt),c=rgb(reactor),bg=rgb(ground),light=preset.mode==='light';
    // Draw the laminar depth of the open armor shoes as projected annular wedges.
    function wedge(parent,r0,r1,start,end,z,fill,edge){
      ctx.beginPath();for(let j=0;j<=22;j++){const q=blend(start,end,j/22),p=p2(parent,r1*Math.cos(q),r1*Math.sin(q),z);j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}
      for(let j=22;j>=0;j--){const q=blend(start,end,j/22),p=p2(parent,r0*Math.cos(q),r0*Math.sin(q),z);ctx.lineTo(p.x,p.y)}
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(edge){ctx.lineWidth=1;ctx.strokeStyle=edge;ctx.stroke()}
    }
    for(let i=0;i<6;i++){
      const t=i*TAU/6+.065,end=t+.78;
      wedge(outer,1.99,2.46,t,end,-.23,'#1b151a','#552c2b');
      wedge(outer,2.01,2.43,t,end,-.10,'#47191e','#8b4936');
      const u=p2(outer,2.43*Math.cos(t),2.43*Math.sin(t),.01),v=p2(outer,2.43*Math.cos(end),2.43*Math.sin(end),.01);
      const shine=ctx.createLinearGradient(u.x,u.y,v.x,v.y);shine.addColorStop(0,'#3c1720');shine.addColorStop(.27,shade(b,.76,.1));shine.addColorStop(.48,'#a63d33');shine.addColorStop(.7,'#65301e');shine.addColorStop(1,'#2b151b');
      wedge(outer,2.01,2.43,t,end,.025,shine,'#cb9b61');
      strokeArc(outer,2.38,'#513719',6.6,.035,t,end,28);
      strokeArc(outer,2.38,'#d2a565',3.8,.075,t,end,28);
      strokeArc(outer,2.38,'#ffe6ae',.9,.09,t+.018,end-.018,28);
      strokeArc(outer,2.035,'#d5a76a',4.2,.037,t,end,28);
      strokeArc(outer,2.205,'#0b1520',10,.055,t+.05,end-.05,24);
      ctx.save();ctx.shadowColor=rgba(c,.9);ctx.shadowBlur=light?4:15;
      strokeArc(outer,2.205,rgba(c,.84),3.1,.095,t+.07,end-.07,24);
      strokeArc(outer,2.205,'#e9ffff',.95,.105,t+.08,end-.08,24);ctx.restore();
      for(const q of [t+.06,end-.06]){
        const p=p2(outer,2.28*Math.cos(q),2.28*Math.sin(q),.09);ctx.beginPath();ctx.arc(p.x,p.y,2.8,0,TAU);ctx.fillStyle='#301c1a';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#edb971';ctx.stroke();
      }
    }
    // Real 3D annular mesh with transformed surface normals and specular response.
    renderFaces.length=0;
    for(const tube of tubes){
      normalMat.getNormalMatrix(tube.parent.matrixWorld);
      const pts=tube.verts.map(v=>p2(tube.parent,...v));
      for(const f of tube.faces){
        const xy=f.indices.map(i=>pts[i]);f.xy=xy;f.z=(xy[0].z+xy[1].z+xy[2].z+xy[3].z)/4;
        worldN.copy(f.n).applyMatrix3(normalMat).normalize();
        const diffuse=Math.max(0,worldN.dot(lightN)),spec=Math.pow(Math.max(0,worldN.dot(halfN)),19);
        const v=f.kind==='metal'?a:b;
        f.color=shade(v,.24+.64*diffuse+.12*Math.max(0,worldN.z),spec*.88+.09);
        renderFaces.push(f);
      }
    }
    renderFaces.sort((a,b)=>b.z-a.z);
    for(const f of renderFaces){
      const p=f.xy;ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);for(let j=1;j<4;j++)ctx.lineTo(p[j].x,p[j].y);ctx.closePath();
      ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=.6;ctx.stroke();
    }
    // Discrete inner energy channels and moving gold ticks. Empty center preserves the portrait.
    for(let i=0;i<12;i++){
      const t=i*TAU/12+.045;
      for(let j=0;j<4;j++){
        const q=t+.065+j*.078,p=p2(wheel,1.80*Math.cos(q),1.80*Math.sin(q),.10),v=p2(wheel,1.94*Math.cos(q),1.94*Math.sin(q),.10);
        ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(v.x,v.y);ctx.strokeStyle='#422318';ctx.lineWidth=1.8;ctx.stroke();
      }
      ctx.save();ctx.shadowColor=rgba(c,.8);ctx.shadowBlur=light?3:12;
      const pulse=.72+.24*Math.sin(time*2-i*.68);
      strokeArc(energy,1.78,rgba(c,pulse),3,.09,t+.035,t+.375,18);
      strokeArc(energy,1.78,'#e8ffff',.8,.11,t+.045,t+.365,18);ctx.restore();
    }
    strokeArc(energy,2.61,rgba(a,.32),.85,-.07);
    for(let i=0;i<48;i++){
      const t=i*TAU/48,r=i%4===0?2.55:2.585,p=p2(energy,r*Math.cos(t),r*Math.sin(t),-.05),v=p2(energy,2.65*Math.cos(t),2.65*Math.sin(t),-.05);
      ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(v.x,v.y);ctx.lineWidth=i%4===0?2:1;ctx.strokeStyle=i%4===0?rgba(c,.9):rgba(a,.48);ctx.stroke();
    }
  }
  function theme(next,immediate=false){
    preset=next;accentTo.set(next.metal||next.accent);altTo.set(next.armor||next.alt);groundTo.set(next.bg);reactorTo.set(next.reactor||next.accent);
    if(immediate){accent.copy(accentTo);alt.copy(altTo);ground.copy(groundTo);reactor.copy(reactorTo);speed=preset.speed;glow=preset.glow}
    stage.dataset.heroTheme=next.id;
  }
  function updateMaterials(){
    metal.color.copy(accent).lerp(darkMetal,.39);plate.color.copy(alt);plate.emissive.copy(alt);plate.emissiveIntensity=.065;
    luminous.color.copy(reactor);luminous.emissive.copy(reactor);luminous.emissiveIntensity=(1.32+.23*Math.sin(time*2.3))*glow;
    secondary.color.copy(alt);secondary.emissive.copy(alt);secondary.emissiveIntensity=.86*glow;
    spark.color.copy(white).lerp(reactor,.35);rim.color.copy(reactor);fill.color.copy(accent);
  }
  function step(dt){
    const active=playing(),ease=dt?1-Math.exp(-dt/140):1,colorEase=dt?1-Math.exp(-dt/150):1;
    if(active){time+=dt*.001;spin+=dt*.00019*speed;counter-=dt*.000115*speed}
    px=blend(px,active?aimX:0,ease);py=blend(py,active?aimY:0,ease);
    scrollCurrent=blend(scrollCurrent,active?scrollAim:0,ease);
    accent.lerp(accentTo,colorEase);alt.lerp(altTo,colorEase);ground.lerp(groundTo,colorEase);reactor.lerp(reactorTo,colorEase);
    speed=blend(speed,preset.speed,colorEase);glow=blend(glow,preset.glow,colorEase);
    const yaw=-.15+Math.sin(time*.34)*.18+px*.22;
    const pitch=.13+Math.cos(time*.28)*.06-py*.16;
    rig.rotation.set(pitch,yaw,.035*Math.sin(time*.3));
    rig.position.set(-px*.10,.24+py*.085,0);
    wheel.rotation.z=spin;energy.rotation.z=-counter*.8;outer.rotation.set(.08*Math.sin(time*.48),-.08*Math.cos(time*.52),counter);
    // Smooth camera dolly, independent depth of photograph vs. 3D rig.
    const scale=Math.min(w,h)*.449/2.65;
    const distance=(h/2)/(Math.max(scale,1)*Math.tan(camera.fov*Math.PI/360));
    camera.position.set(px*.15,-py*.12,distance*(1-scrollCurrent*.045));
    camera.lookAt(0,0,0);camera.updateMatrixWorld();scene.updateMatrixWorld(true);
    stage.style.setProperty('--hero-photo-x',(px*15).toFixed(2)+'px');
    stage.style.setProperty('--hero-photo-y',(py*10).toFixed(2)+'px');
    stage.style.setProperty('--hero-photo-scale',(1+Math.abs(px)*.012+Math.abs(py)*.008).toFixed(4));
    stage.style.setProperty('--hero-halo-x',(-px*10).toFixed(2)+'px');
    stage.style.setProperty('--hero-halo-y',(-py*7).toFixed(2)+'px');
    stage.style.setProperty('--chamber-parallax-x',(-px*6).toFixed(2)+'px');
    stage.style.setProperty('--chamber-parallax-y',(-py*5).toFixed(2)+'px');
    stage.dataset.heroParallax=[px.toFixed(2),py.toFixed(2)].join(',');
    stage.dataset.heroRotation=spin.toFixed(3);
    if(renderer){updateMaterials();renderer.render(scene,camera)}else drawProjected();
  }
  function newCanvas(){
    const c=document.createElement('canvas');c.className='hero-3d-canvas';c.setAttribute('aria-hidden','true');stage.insertBefore(c,photo);return c;
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;if(!w||!h)return;
    dpr=Math.min(devicePixelRatio||1,innerWidth<760?1.25:1.5);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    if(renderer){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)}
    else{canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr));ctx?.setTransform(dpr,0,0,dpr,0,0)}
    step(0);
  }
  function fallback(){
    try{renderer?.dispose()}catch{}renderer=null;
    if(canvas)canvas.remove();backend='canvas';canvas=newCanvas();ctx=canvas.getContext('2d',{alpha:true});
    if(!ctx){canvas.remove();stage.dataset.heroRenderer='css';return}
    stage.dataset.heroRenderer='three-projected-canvas';resize();
  }
  canvas=newCanvas();
  try{
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power',depth:true,stencil:false});
    if(!context)throw Error('WebGL2 unavailable');
    renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setClearColor(0,0);renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
    resize();
    if(context.isContextLost()||renderer.info.render.calls<1||context.getError()!==context.NO_ERROR)throw Error('Hero WebGL draw unavailable');
    stage.dataset.heroRenderer='three-webgl';
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();sync()},{once:true});
  }catch{fallback()}
  if(!renderer&&!ctx)return;
  theme(preset,true);stage.classList.add('hero-3d-ready');resize();
  function stop(){if(raf)cancelAnimationFrame(raf);raf=last=0}
  function tick(now){
    raf=0;if(!visible||!playing())return;
    const interval=backend==='canvas'?28:15,dt=last?now-last:interval;
    if(dt>=interval){last=now;step(Math.min(dt,60))}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    if(playing()&&visible){if(!raf){last=0;raf=requestAnimationFrame(tick)}}
    else{stop();aimX=aimY=px=py=scrollAim=scrollCurrent=0;step(0)}
  }
  hero.addEventListener('pointermove',e=>{
    if(!playing()||!fine.matches||e.pointerType==='touch')return;
    const bounds=hero.getBoundingClientRect();
    aimX=clamp((e.clientX-bounds.left)/Math.max(1,bounds.width)*2-1,-1,1);
    aimY=clamp((e.clientY-bounds.top)/Math.max(1,bounds.height)*2-1,-1,1);
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{aimX=aimY=0},{passive:true});
  addEventListener('blur',()=>{aimX=aimY=0});
  addEventListener('scroll',()=>{scrollAim=clamp(-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight),0,1)},{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(stage);else addEventListener('resize',resize,{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync()},{threshold:.015}).observe(stage);
  if(toggle)new MutationObserver(sync).observe(toggle,{attributes:true,attributeFilter:['data-playing']});
  reduce.addEventListener('change',sync);fine.addEventListener('change',()=>{aimX=aimY=0});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('portfolio:theme-change',e=>{theme(e.detail?.next||palette(),!playing());if(!playing())step(0);else sync()});
  sync();
}
