(() => {
  const asset = new URL('paw-animals-motion.svg?v=5', document.currentScript.src);
  const artwork = fetch(asset).then(response => {
    if (!response.ok) throw new Error(`PawLink artwork: ${response.status}`);
    return response.text();
  });
  const pending = new WeakSet();
  function fitCover() {
    const hero = document.querySelector('.framer-1of6yz6, .paw-hero');
    if (hero) hero.style.setProperty('--paw-hero-top', `${hero.getBoundingClientRect().top + scrollY}px`);
  }
  addEventListener('resize', fitCover);
  async function mount() {
    const hero = document.querySelector('.framer-1of6yz6, .paw-hero');
    const surface = hero?.querySelector('.framer-1aqh4cu-container, .dot-art');
    if (!surface || surface.querySelector('.paw-animal-scene') || pending.has(surface)) return;
    pending.add(surface);
    try {
      const markup = await artwork;
      if (!surface.isConnected) return;
      // Generated local artwork contains only our original animal image layers.
      surface.insertAdjacentHTML('beforeend', markup);
      const scene = surface.querySelector('svg');
      scene.classList.add('paw-animal-scene');
      scene.setAttribute('aria-hidden', 'true');
      hero.classList.remove('paw-entry-ready');
      await document.fonts.ready;
      requestAnimationFrame(() => {
        fitCover();
        const bounds = scene.getBoundingClientRect();
        const scale = Math.min(bounds.width / 1400, bounds.height / 840);
        const artworkTop = bounds.top + (bounds.height - 840 * scale) / 2;
        const bottom = innerHeight;
        const introScale = Math.max(1.8, Math.min(3.4, innerWidth / (3 * 260 * scale)));
        // Map the visible bottom into the SVG so only the enlarged head peeks out.
        const peek = (bottom - artworkTop) / scale - (685 - 350 * introScale);
        hero.style.setProperty('--paw-peek-scale', introScale);
        hero.style.setProperty('--paw-peek-y', `${peek}px`);
        hero.style.setProperty('--paw-start-y', `${peek + 350 * introScale}px`);
        requestAnimationFrame(() => hero.classList.add('paw-entry-ready'));
      });
      if (hero.querySelector('.paw-motion-toggle')) return;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'paw-motion-toggle';
      function paint(paused) {
        button.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
        button.setAttribute('aria-pressed', String(paused));
        button.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true">' + (paused ? '<path d="M4 2L14 8 4 14Z"/>' : '<path d="M3 2H6V14H3ZM10 2H13V14H10Z"/>') + '</svg>';
        // Keep the title readable when playback resumes partway through the entrance.
        if (paused) hero.classList.add("paw-copy-settled");
        paused ? scene.pauseAnimations() : scene.unpauseAnimations();
      }
      button.addEventListener('click', () => paint(hero.classList.toggle('paw-motion-paused')));
      paint(false); hero.append(button);
    } catch (error) {
      hero.classList.add('paw-entry-fallback', 'paw-entry-ready');
      console.error(error);
    } finally { pending.delete(surface); }
  }
  new MutationObserver(mount).observe(document.documentElement, {childList:true, subtree:true});
  mount();
})();
