// Keep long notes outside the animated cards; retract before replacing them.
(() => {
  const section = document.querySelector('.leather-notes');
  if (!section) return;
  const deck = section.querySelector('.aw-block-w');
  const reader = section.querySelector('.leather-reader');
  const mobile = matchMedia('(max-width: 767px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const entries = Array.from(section.querySelectorAll('.leather-more'), (details, i) => {
    const panel = details.querySelector('.leather-extension');
    panel.id = `project-note-${i + 1}`;
    details.querySelector('summary').setAttribute('aria-controls', panel.id);
    return {details, panel};
  });
  let shown, requested, animation, opening = false, running = false;
  function place() {
    if (shown && mobile.matches) shown.details.after(reader);
    else deck.after(reader);
  }
  async function slide(opening) {
    const expanded = {height: `${reader.firstElementChild.offsetHeight}px`, opacity: 1, marginTop: mobile.matches ? '18px' : '22px'};
    const closed = {height: '0px', opacity: 0, marginTop: '0px'};
    if (reducedMotion.matches) { Object.assign(reader.style, opening ? expanded : closed); return; }
    const current = {height: `${reader.getBoundingClientRect().height}px`, opacity: getComputedStyle(reader).opacity, marginTop: getComputedStyle(reader).marginTop};
    reader.style.overflow = 'hidden';
    animation = reader.animate([current, opening ? expanded : closed], {
      duration: opening ? 360 : 280,
      easing: opening ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.55,0,1,.45)',
      fill: 'both'
    });
    await animation.finished.catch(() => {});
    if (animation.playState === 'finished') animation.commitStyles();
    animation.cancel();
    animation = undefined;
  }
  async function sync() {
    if (running) return;
    running = true;
    reader.setAttribute('aria-busy', 'true');
    try {
      while (shown !== requested) {
        if (shown) {
          await slide(false);
          shown.details.open = false;
          shown.details.append(shown.panel);
          shown = undefined;
        }
        // Re-read after retraction so rapid clicks select only the latest notes.
        shown = requested;
        if (shown) {
          place();
          reader.replaceChildren(shown.panel);
          Object.assign(reader.style, {height: '0px', opacity: 0, marginTop: '0px'});
          shown.details.open = true;
          opening = true;
          await slide(true);
          opening = false;
          if (shown === requested) {
            reader.style.removeProperty('height');
            reader.style.removeProperty('overflow');
          }
        } else place();
        window.portfolioScroll?.resize();
      }
    } finally {
      running = false;
      reader.setAttribute('aria-busy', 'false');
      window.portfolioScroll?.resize();
    }
  }
  entries.forEach(entry => entry.details.querySelector('summary').addEventListener('click', event => {
    // Own the click before native details can expose the next panel early.
    event.preventDefault();
    requested = requested === entry ? undefined : entry;
    if (opening && shown !== requested && animation) {
      animation.commitStyles();
      animation.cancel();
    }
    sync();
  }));
  mobile.addEventListener('change', () => { place(); window.portfolioScroll?.resize(); });
  sync();
})();
