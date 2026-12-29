(() => {
  const menu=document.querySelector('.menu'),nav=document.getElementById('resume-nav');
  menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened))});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
  let previousOpen;
  window.addEventListener('beforeprint',()=>{const more=document.querySelector('.resume-more');previousOpen=more.open;more.open=true});
  window.addEventListener('afterprint',()=>{if(previousOpen!==undefined)document.querySelector('.resume-more').open=previousOpen});
  document.getElementById('printResume').addEventListener('click',()=>window.print());
})();
