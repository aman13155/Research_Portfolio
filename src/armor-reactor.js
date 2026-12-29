/* Optical energy core and JARVIS projection. Procedural, original geometry.
   The core is rendered as a machined assembly; the assistant's visualization
   uses genuine perspective projection without needing a second WebGL context. */
import { PerspectiveCamera, Vector3, Euler, Matrix4 } from 'three';
const core=document.querySelector('.reactor-core'), holo=document.getElementById('jarvisHologram');
const panel=document.getElementById('assistant'),toggle=document.getElementById('particleMotion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const T=Math.PI*2;
if(core&&holo){
  const surfaces=[core,holo].map(canvas=>({canvas,ctx:canvas.getContext('2d'),w:0,h:0,visible:false}));
  let phase=0,last=0,raf=0,replyAt=-10000;
  const motion=()=>!reduced.matches&&toggle?.dataset.playing!=='false'&&!document.hidden;
  const dark=()=>document.documentElement.dataset.theme==='dark';
  const col=(rgb,a)=>'rgba('+rgb+','+a+')';
  const cyan='89,226,255',gold='250,190,85';
  const R=100;
  function ring(g,r,stroke,width,start=0,end=T){g.beginPath();g.arc(0,0,r,start,end);g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
  function disc(g,r,fill){g.beginPath();g.arc(0,0,r,0,T);g.fillStyle=fill;g.fill()}
  function linear(g,x,y,a,stops){const v=g.createLinearGradient(-x,-y,x,y);stops.forEach(([p,c])=>v.addColorStop(p,c));return v;}
  function radial(g,r,stops){const v=g.createRadialGradient(-r*.18,-r*.26,r*.08,0,0,r);stops.forEach(([p,c])=>v.addColorStop(p,c));return v;}
  function drawCore(s){
    const {ctx:g,w,h}=s;if(!g||!w||!h)return;
    g.clearRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(Math.min(w,h)/210,Math.min(w,h)/210);
    const p=.80+.20*Math.sin(phase*2.2),light=dark()?1:.72;
    if(!dark()){
      disc(g,91,radial(g,91,[[0,'#f5efff'],[.45,'#d9ccff'],[.76,'#937add'],[1,'#eee8ff']]));
      disc(g,77,'#3e337f');ring(g,77,'#cec2ff',3);
      for(let i=0;i<8;i++){const a=i*T/8+phase*.24;ring(g,64,'#d9d0ff',5,a+.07,a+.53)}
      ring(g,53,'#a69ae5',2);ring(g,42,'#f5f2ff',2,phase*.4,phase*.4+4.7);
      disc(g,29,radial(g,29,[[0,'#fff'],[.45,'#e9e2ff'],[.85,'#c0aff8'],[1,'#7862ce']]));
      g.restore();return;
    }
    disc(g,100,radial(g,100,[[0,col(cyan,.20)],[.55,col(cyan,.11)],[.76,col(cyan,.12)],[1,col(cyan,0)]]));
    // Deep steel casing, stepped bevel with a specular track, faceted enamel.
    disc(g,88,radial(g,88,[[0,'#32151a'],[.66,'#1f161d'],[.88,'#080910'],[.92,'#c3a58a'],[.95,'#6e3023'],[1,'#1a0d12']]));
    ring(g,84,linear(g,65,70,0,[[0,'#ffdb9a'],[.24,'#704221'],[.45,'#1d1414'],[.62,'#f5c275'],[.81,'#8a491e'],[1,'#30201c']]),5);
    ring(g,77,'#4c3328',7);ring(g,72,'#ac7649',1);
    for(let i=0;i<12;i++){
      const a=i*T/12;g.save();g.rotate(a);
      const enamel=linear(g,6,8,0,[[0,'#482020'],[.33,'#d34b38'],[.62,'#8f191b'],[1,'#300e15']]);
      g.beginPath();g.moveTo(70,-10);g.lineTo(82,-12);g.lineTo(82,12);g.lineTo(70,10);g.closePath();g.fillStyle=enamel;g.fill();g.strokeStyle='#f2c189';g.lineWidth=.5;g.stroke();
      const brass=linear(g,8,8,0,[[0,'#fff0bc'],[.22,'#c5914d'],[.47,'#63401c'],[.74,'#e8ad64'],[1,'#4b291d']]);
      g.beginPath();g.moveTo(54,-13);g.lineTo(69,-15);g.lineTo(72,-9);g.lineTo(72,9);g.lineTo(69,15);g.lineTo(54,13);g.closePath();g.fillStyle=brass;g.fill();
      for(let j=0;j<7;j++){g.fillStyle=j%2?'#572d1b':'#f4c37a';g.fillRect(54,-12+j*3.7,17,.8)}
      g.beginPath();g.arc(79,0,2.6,0,T);g.fillStyle='#2b1921';g.fill();g.strokeStyle='#f1bf78';g.lineWidth=.75;g.stroke();
      g.restore();
    }
    disc(g,53,radial(g,53,[[0,'#061a24'],[.66,'#112c3a'],[.88,'#0a121b'],[.93,'#668696'],[1,'#29212a']]));
    g.save();g.shadowColor=col(cyan,light);g.shadowBlur=12*p;
    for(let i=0;i<10;i++){
      const a=i*T/10+phase*.36;ring(g,49,col(cyan,.94),7,a+.04,a+.48);ring(g,49,'#eaffff',2.1,a+.06,a+.46);
    }
    g.restore();ring(g,42,'#94b6ca',1.5);ring(g,39,'#243b45',5);
    for(let i=0;i<8;i++){
      const a=i*T/8-phase*.20;ring(g,35,col(cyan,.48+.4*Math.sin(phase*1.8+i)**2),3,a+.035,a+.49);
    }
    // Octagonal metal collar, transparent magnetic chamber and white-hot core.
    g.save();g.rotate(-phase*.14);
    g.beginPath();for(let i=0;i<8;i++){const a=i*T/8,x=Math.cos(a)*28,y=Math.sin(a)*28;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fillStyle=radial(g,29,[[0,'#07151d'],[.74,'#103d51'],[.83,'#90b2b6'],[.94,'#43586c'],[1,'#071219']]);g.fill();g.strokeStyle='#89dceb';g.lineWidth=1;g.stroke();g.restore();
    g.save();g.shadowColor=col(cyan,1);g.shadowBlur=22*p;disc(g,17,radial(g,17,[[0,'#f4ffff'],[.45,'#bfffff'],[.73,'#76f4ff'],[1,'#12a4df']]));ring(g,18.5,'#eaffff',2);g.restore();
    ring(g,22,col(cyan,.55),1);g.restore();
  }
  const camera=new PerspectiveCamera(37,1,.1,20);camera.position.set(0,0,5.7);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const matrix=new Matrix4(),rotation=new Euler(),tmp=new Vector3();
  const nodes=Array.from({length:96},(_,i)=>{const y=1-2*(i+.5)/96,r=Math.sqrt(1-y*y),a=i*2.399963;return new Vector3(Math.cos(a)*r,y,Math.sin(a)*r)});
  const pairs=[];nodes.forEach((v,i)=>nodes.map((p,j)=>[j,p.distanceToSquared(v)]).filter(x=>x[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(([j])=>{if(j>i)pairs.push([i,j])}));
  function drawHolo(s){
    const {ctx:g,w,h}=s;if(!g||!w||!h||panel.hidden)return;
    g.clearRect(0,0,w,h);const cx=w*.5,cy=h*.46,k=Math.min(h,w*.46);
    const scan=phase*.55,responding=performance.now()-replyAt<2200;
    const tint=dark()?cyan:'91,72,172',warm=dark()?gold:'48,132,121';
    const glow=g.createRadialGradient(cx,h*.83,0,cx,h*.83,k*.65);glow.addColorStop(0,col(tint,.28));glow.addColorStop(1,col(tint,0));g.fillStyle=glow;g.fillRect(0,0,w,h);
    g.save();g.translate(cx,h*.83);g.scale(1,.24);
    ring(g,k*.52,col(tint,.6),1.3);ring(g,k*.42,col(tint,.28),1);ring(g,k*.6,col(warm,.48),1,scan,scan+1.95);g.restore();
    camera.aspect=w/h;camera.updateProjectionMatrix();rotation.set(.25+Math.sin(phase*.4)*.2,phase*.49,.18);matrix.makeRotationFromEuler(rotation);
    const q=nodes.map(v=>{tmp.copy(v).multiplyScalar(1.14+(responding?.06*Math.sin(phase*8):0)).applyMatrix4(matrix);const z=tmp.z;tmp.project(camera);return {x:cx+tmp.x*w*.5,y:cy-tmp.y*h*.5,z};});
    pairs.sort((a,b)=>q[a[0]].z+q[a[1]].z-q[b[0]].z-q[b[1]].z);
    g.lineCap='round';
    for(const [a,b] of pairs){const p=q[a],r=q[b],d=(p.z+r.z+2.4)/4.8;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(r.x,r.y);g.strokeStyle=col(tint,.12+.57*d);g.lineWidth=dark()?1.2:.9;g.stroke();}
    for(const p of q){g.fillStyle=col(tint,.42+.53*(p.z+1.2)/2.4);g.beginPath();g.arc(p.x,p.y,p.z>.4?1.7:1,0,T);g.fill();}
    // HUD calibration scale and thin, response-sensitive optical waveform.
    g.strokeStyle=col(tint,.28);g.lineWidth=1;
    for(let i=0;i<16;i++){const y=10+i*(h-20)/15;g.beginPath();g.moveTo(9,y);g.lineTo(i%5===0?21:15,y);g.moveTo(w-9,y);g.lineTo(w-(i%5===0?21:15),y);g.stroke();}
    for(const sign of [-1,1]){
      g.beginPath();for(let i=0;i<=38;i++){const t=i/38,x=cx+sign*(k*.51+t*(w*.36-k*.51)),envelope=Math.sin(Math.PI*t),y=cy+Math.sin(i*.78-phase*(responding?8:2.4))*envelope*(responding?15:4);i?g.lineTo(x,y):g.moveTo(x,y)}
      g.strokeStyle=col(responding?tint:warm,.74);g.lineWidth=1.2;g.stroke();
    }
    const y=cy+Math.sin(scan)*k*.37;g.beginPath();g.moveTo(cx-k*.30,y);g.lineTo(cx+k*.30,y);g.strokeStyle=col(tint,.47);g.stroke();
  }
  function resize(s){const b=s.canvas.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);s.w=b.width;s.h=b.height;s.canvas.width=Math.round(s.w*ratio);s.canvas.height=Math.round(s.h*ratio);s.ctx?.setTransform(ratio,0,0,ratio,0,0);draw(s)}
  function draw(s){s.canvas===core?drawCore(s):drawHolo(s)}
  function schedule(){if(!raf&&motion()&&surfaces.some(s=>s.visible))raf=requestAnimationFrame(tick)}
  function tick(now){raf=0;if(!motion())return;const dt=last?now-last:33;if(dt>30){last=now;phase+=Math.min(dt,66)/1000;surfaces.forEach(s=>{if(s.visible)draw(s)})}schedule()}
  function sync(){if(raf)cancelAnimationFrame(raf);raf=last=0;surfaces.forEach(resize);schedule()}
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{const s=surfaces.find(s=>s.canvas===e.target);if(s){s.visible=e.isIntersecting;resize(s)}});schedule()});surfaces.forEach(s=>io.observe(s.canvas))}
  else surfaces.forEach(s=>s.visible=true);
  if('ResizeObserver' in window){const ro=new ResizeObserver(es=>es.forEach(e=>{const s=surfaces.find(s=>s.canvas===e.target);if(s)resize(s)}));surfaces.forEach(s=>ro.observe(s.canvas))}else addEventListener('resize',sync);
  new MutationObserver(()=>{surfaces[1].visible=!panel.hidden;resize(surfaces[1]);schedule()}).observe(panel,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(es=>{if(es.some(e=>[...e.addedNodes].some(n=>n.nodeType===1&&n.classList.contains('bot')))){replyAt=performance.now();drawHolo(surfaces[1]);schedule()}}).observe(document.getElementById('chatLog'),{childList:true});
  if(toggle)new MutationObserver(sync).observe(toggle,{attributes:true,attributeFilter:['data-playing']});
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);document.addEventListener('portfolio:theme-change',sync);
  document.documentElement.dataset.reactorEngine='three-projected-hud';sync();
}
