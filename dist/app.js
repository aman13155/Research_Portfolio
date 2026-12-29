(() => {
  const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  $('.menu').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('.menu').setAttribute('aria-expanded',open)});
  $$('#nav a').forEach(a=>a.addEventListener('click',()=>{$('#nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}));
  const navlinks=$$('#nav a');
  let navFrame=0;
  function updateNav(){
    let active=null;
    for(const link of navlinks){const section=$(link.getAttribute('href'));if(section&&section.getBoundingClientRect().top<=Math.max(110,innerHeight*.24))active=link;}
    if($('#contact').getBoundingClientRect().top<=Math.max(110,innerHeight*.24))active=null;
    navlinks.forEach(link=>{const on=link===active;link.classList.toggle('active',on);if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
    navFrame=0;
  }
  function scheduleNav(){if(!navFrame)navFrame=requestAnimationFrame(updateNav)}
  window.addEventListener('scroll',scheduleNav,{passive:true});window.addEventListener('resize',scheduleNav);updateNav();
  $('#contact-form').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const name=f.elements.name.value.trim(),email=f.elements.email.value.trim(),msg=f.elements.message.value.trim();const url='mailto:Amantarikere1@gmail.com?subject='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(msg+'\n\n'+name+' ('+email+')');$('.cfs').textContent='Your email draft is ready. If your email app did not open, email Amantarikere1@gmail.com directly.';window.location.href=url;});
})();
