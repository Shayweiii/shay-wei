(() => {
  let pending = false;
  const observed = new WeakSet();
  const resize = new ResizeObserver(schedule);
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const hero = document.querySelector('.framer-1of6yz6');
      if (!hero) return;
      for (const [selector, variable] of [['.framer-19r36p','--paw-title-height'],['.framer-14eeve3','--paw-description-height']]) {
        const box = Array.from(hero.querySelectorAll(selector)).find(el => el.offsetWidth);
        if (!box) continue;
        if (!observed.has(box)) { observed.add(box); resize.observe(box); }
        const height = box.offsetHeight + 'px';
        if (hero.style.getPropertyValue(variable) !== height) hero.style.setProperty(variable, height);
      }
    });
  }
  new MutationObserver(schedule).observe(document.getElementById('main') || document.body, {childList:true,subtree:true});
  document.fonts.ready.then(schedule);
  schedule();
})();
