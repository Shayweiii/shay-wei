// Local case-study navigation; preserve the page's smooth scrolling.
(() => {
  const nav = document.querySelector('.workout-nav');
  // The animation runtime loads before this nav markup; seed its opacity origin.
  nav.style.opacity = getComputedStyle(nav).opacity;
  // Webflow only plays the opening sequence at its main breakpoint.
  const intro = matchMedia('(min-width: 992px) and (prefers-reduced-motion: no-preference)');
  const root = document.documentElement;
  let timer;
  function releaseIntro() {
    if (!root.classList.contains('no-scroll')) return;
    clearTimeout(timer);
    intro.removeEventListener('change', releaseIntro);
    root.classList.remove('no-scroll');
    nav.style.removeProperty('transform');
    const scroll = window.portfolioScroll;
    if (scroll?.isStopped) scroll.start();
    scroll?.resize();
  }
  window.scrollTo(0, 0);
  if (intro.matches) {
    root.classList.add('no-scroll');
    intro.addEventListener('change', releaseIntro);
    timer = setTimeout(releaseIntro, 5000);
    document.addEventListener('DOMContentLoaded', () => {
      if (root.classList.contains('no-scroll')) window.portfolioScroll?.stop();
    });
  }
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    let target = document.querySelector(link.getAttribute('href'));
    // The research banner is hidden on phones; land on the visible interview section.
    if (link.hash === '#research' && target && !target.getClientRects().length) target = document.querySelector('#workout-interviews');
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    releaseIntro();
    if (link.hash === '#prototype') { target.click(); return; }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = -nav.getBoundingClientRect().height - 20;
    if (window.portfolioScroll) window.portfolioScroll.scrollTo(target, {offset, immediate: reduce});
    else window.scrollTo({top:target.getBoundingClientRect().top + window.scrollY + offset, behavior:reduce ? 'instant' : 'smooth'});
    nav.querySelectorAll('[aria-current]').forEach(a => a.removeAttribute('aria-current'));
    link.setAttribute('aria-current','location');
  });
})();
