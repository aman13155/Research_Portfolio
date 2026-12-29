/* A scroll-scrubbed career rail and perspective animations, with touch
   layout and the existing global pause/reduced-motion preferences respected. */
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const section=document.getElementById('journey');
if(section){
  const timeline=section.querySelector('.journey-timeline');
  const steps=[...timeline.querySelectorAll('.journey-step')];
  const motion=document.getElementById('particleMotion'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width:760px)'), fine=matchMedia('(hover:hover) and (pointer:fine)');
  const paused=()=>reduced.matches||motion?.dataset.playing==='false';
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  let triggers=[],positions=[],previous=-1,currentProgress=0,tick=0;
  function measure(){
    const top=timeline.getBoundingClientRect().top;
    positions=steps.map(step=>{const box=step.querySelector('.journey-node').getBoundingClientRect();return box.top+box.height/2-top});
    if(!positions.length)return;
    timeline.style.setProperty('--journey-track-top',positions[0]+'px');
    timeline.style.setProperty('--journey-track-bottom',Math.max(0,timeline.offsetHeight-positions.at(-1))+'px');
  }
  function paint(p){
    currentProgress=clamp(p,0,1);
    timeline.style.setProperty('--journey-progress',String(currentProgress));
    if(!positions.length)return;
    const y=positions[0]+currentProgress*(positions.at(-1)-positions[0]);
    let active=0;
    for(let i=1;i<positions.length;i++)if(Math.abs(y-positions[i])<Math.abs(y-positions[active]))active=i;
    if(active===previous)return;
    previous=active;section.dataset.journeyMilestone=String(active+1);
    steps.forEach((step,i)=>{step.classList.toggle('is-current',i===active);step.classList.toggle('is-passed',i<active)});
  }
  function resetCards(){
    for(const step of steps){for(const k of ['--j-depth','--j-slide','--j-turn','--j-hover-x','--j-hover-y','--j-lift'])step.style.removeProperty(k);}
  }
  function rebuild(){
    triggers.forEach(t=>{t.kill()});triggers=[];resetCards();measure();
    section.dataset.journeyPaused=String(paused());
    if(paused()){paint(1);return;}
    const rail=ScrollTrigger.create({trigger:timeline,start:()=> 'top+=' + (positions[0]||0) + ' 62%',end:()=> 'top+=' + (positions.at(-1)||0) + ' 62%',invalidateOnRefresh:true,onRefresh:self=>{measure();paint(self.progress)},onUpdate:self=>paint(self.progress)});
    triggers.push(rail);paint(rail.progress);
    steps.forEach((step,i)=>{
      const direction=i%2===0?1:-1;
      const strength=compact.matches?.4:1;
      const t=ScrollTrigger.create({trigger:step,start:'top 100%',end:'top 68%',onUpdate:self=>{
        const k=Math.pow(1-self.progress,2);
        step.style.setProperty('--j-slide',direction*k*34*strength+'px');
        step.style.setProperty('--j-depth',-k*72*strength+'px');
        step.style.setProperty('--j-turn',-direction*k*14*strength+'deg');
      }});
      triggers.push(t);
    });
  }
  const refresh=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;measure();if(!paused())ScrollTrigger.refresh();else paint(1)})};
  for(const step of steps){
    const card=step.querySelector('.journey-card');
    const hover={x:0,y:0,lift:0};
    const render=()=>{step.style.setProperty('--j-hover-x',hover.x+'deg');step.style.setProperty('--j-hover-y',hover.y+'deg');step.style.setProperty('--j-lift',hover.lift+'px')};
    const options={duration:.32,ease:'power3.out',onUpdate:render};
    const rx=gsap.quickTo(hover,'x',options),ry=gsap.quickTo(hover,'y',options),lift=gsap.quickTo(hover,'lift',options);
    const release=()=>{rx(0);ry(0);lift(0)};
    card.addEventListener('pointermove',e=>{
      if(paused()||!fine.matches||e.pointerType==='touch')return;
      const box=card.getBoundingClientRect(),x=clamp((e.clientX-box.left)/box.width,0,1),y=clamp((e.clientY-box.top)/box.height,0,1);
      rx((.5-y)*9);ry((x-.5)*12);lift(-4);
      card.style.setProperty('--j-hot-x',x*100+'%');card.style.setProperty('--j-hot-y',y*100+'%');
    },{passive:true});
    card.addEventListener('pointerleave',release,{passive:true});
    document.addEventListener('portfolio:theme-change',release);
  }
  if('ResizeObserver' in window){new ResizeObserver(refresh).observe(timeline);}
  reduced.addEventListener('change',rebuild);compact.addEventListener('change',rebuild);
  if(motion)new MutationObserver(rebuild).observe(motion,{attributes:true,attributeFilter:['data-playing']});
  document.addEventListener('portfolio:theme-change',refresh);
  document.fonts?.ready.then(refresh);
  rebuild();
  section.dataset.journeyEngine='gsap-scrolltrigger';
}
