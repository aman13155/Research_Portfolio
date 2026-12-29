/* Iron Man dark and Studio Lilac light: distinct optical and surface palettes. */
(()=>{
  'use strict';
  const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const defs=[
    {id:'iron-armor-dark',name:'Iron Man',mode:'dark',h:40,s:355,spread:.13,bg:'#100709',panel:'#210c10',panel2:'#351216',ink:'#fff4e4',muted:'#d9c2b5',line:'#63302b',accent:'#ffcd75',alt:'#e84a47',accentInk:'#271003',armor:'#b31c29',metal:'#e9b94d',reactor:'#73edff',reactorInk:'#73edff',rgb:['115,237,255','255,204,112','244,65,70'],low:['0,105,131','129,82,15','158,26,35'],speed:1.05,glow:1.16,star:1.06,forms:4},
    {id:'studio-lilac-light',name:'Studio Lilac',mode:'light',h:254,s:171,spread:.13,bg:'#edf9f6',panel:'#ffffff',panel2:'#e8f3f0',ink:'#20234c',muted:'#536178',line:'#c4d9d5',accent:'#5442aa',alt:'#287f79',accentInk:'#ffffff',armor:'#8c7ce5',metal:'#dcd6ff',reactor:'#cfc9ff',reactorInk:'#5145a3',rgb:['186,168,251','129,224,211','242,236,255'],low:['90,73,178','37,122,115','141,126,216'],speed:.95,glow:1.18,star:1.12,forms:2}
  ];
  const byId=new Map(defs.map(d=>[d.id,d]));
  const key='aman-armor-mode-v1';
  let active=defs[0],trigger=null;
  const norm=h=>((h%360)+360)%360,delta=(a,b)=>((a-b+540)%360)-180;
  function mapHue(h,secondary=false,preset=active){return norm((secondary?preset.s:preset.h)+delta(h,secondary?229:183)*preset.spread)}
  function effectColors(isDark=active.mode==='dark'){return isDark?active.rgb:active.low}
  function syncPortrait(){
    const portrait=document.getElementById('theme-portrait');
    if(!portrait)return;
    const dark=active.mode==='dark',src=dark?'assets/portrait-cinematic.webp':'assets/portrait.webp';
    portrait.className=dark?'portrait-noir':'portrait-original';
    if(portrait.getAttribute('src')!==src)portrait.setAttribute('src',src);
  }
  function updateTrigger(){
    if(!trigger)return;
    const nextMode=active.mode==='dark'?'Light mode':'Iron Man mode';
    trigger.setAttribute('aria-label','Switch to '+nextMode.toLowerCase());
    trigger.setAttribute('title','Switch to '+nextMode);
    trigger.querySelector('.theme-current').textContent=nextMode;
    trigger.querySelector('.theme-mode-symbol').textContent=active.mode==='dark'?'☼':'◐';
    trigger.dataset.currentMode=active.mode;
  }
  function select(id,{motion=true,origin=null,persist=true}={}){
    const next=byId.get(id)||(id==='light'?defs[1]:defs[0]),previous=active;
    active=next;root.dataset.spectrum=next.id;root.dataset.theme=next.mode;root.style.colorScheme=next.mode;
    const vars={bg:next.bg,panel:next.panel,panel2:next.panel2,ink:next.ink,muted:next.muted,line:next.line,accent:next.accent,alt:next.alt,'accent-ink':next.accentInk,armor:next.armor,metal:next.metal,reactor:next.reactor,'reactor-ink':next.reactorInk,h:next.h,s:next.s,glow:next.glow,speed:next.speed,star:next.star};
    for(const [k,v] of Object.entries(vars))root.style.setProperty('--preset-'+k,v);
    if(persist)try{localStorage.setItem(key,next.id);localStorage.setItem('aman-theme-v2',next.mode)}catch{}
    updateTrigger();syncPortrait();
    if(previous.id!==next.id){document.dispatchEvent(new CustomEvent('portfolio:theme-change',{detail:{previous,next,motion:motion&&!reduce.matches}}))}
    return next;
  }
  let initial=defs[0].id;
  try{const saved=localStorage.getItem(key);if(saved==='iron-armor-light'||saved==='sky-flight-light')initial=defs[1].id;else if(byId.has(saved))initial=saved}catch{}
  window.PortfolioThemes=Object.freeze({get:()=>active,all:()=>defs.map(d=>({...d})),select,mapHue,effectColors,syncPortrait});
  select(initial,{motion:false});
  function mount(){
    trigger=document.getElementById('theme');if(!trigger)return;
    trigger.type='button';trigger.classList.add('theme-trigger','armor-mode-toggle');
    const symbol=document.createElement('span');symbol.className='theme-mode-symbol';symbol.setAttribute('aria-hidden','true');
    const label=document.createElement('span');label.className='theme-current';
    trigger.replaceChildren(symbol,label);updateTrigger();
    trigger.addEventListener('click',()=>select(active.mode==='dark'?'light':'dark',{motion:false}));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  addEventListener('storage',e=>{if(e.key===key&&byId.has(e.newValue))select(e.newValue,{motion:false,persist:false})});
})();
