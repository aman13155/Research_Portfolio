/* Minimal progressive enhancement: content stays visible without JS.
   A short one-time fade is triggered for below-the-fold elements only.
   No continuous render loop, pointer tracking, background canvas or parallax. */
(() => {
  'use strict';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || preference.matches) return;
  const seen = new WeakSet();
  const selector = '.gallery-heading,.project-card,.about-layout,.content section>.sec,.pubs .card,.tl>div,.stats>div,.expertise-card,.journey-card,.foot-intro';
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (seen.has(target) || preference.matches) continue;
      seen.add(target);
      // Do not add an entrance motion to a currently focused interactive item.
      if (!target.matches(':focus-within')) {
        target.classList.add('professional-arrival');
        target.addEventListener('animationend', () => target.classList.remove('professional-arrival'), {once:true});
      }
    }
  }, {threshold:.12, rootMargin:'0px 0px 10px 0px'});
  document.querySelectorAll(selector).forEach(el=>{
    if (el.getBoundingClientRect().top > innerHeight + 10) observer.observe(el);
  });
  preference.addEventListener('change',()=>{
    if (!preference.matches) return;
    observer.disconnect();
    document.querySelectorAll('.professional-arrival').forEach(el=>el.classList.remove('professional-arrival'));
  });
})();
