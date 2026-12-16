(() => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
  window.createPortfolioScroll = target => {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new Set();
    let smoother, wrapper, content, stopped = false;
    let lastPosition = scrollY, lastMovement = performance.now();
    const emit = () => {
      if (api.scroll !== lastPosition) {
        lastPosition = api.scroll;
        lastMovement = performance.now();
      }
      listeners.forEach(listener => listener(api));
      dispatchEvent(new Event('portfolio-scroll'));
    };
    const api = {
      get scroll() { return smoother?.smooth() ? smoother.scrollTop() : scrollY; },
      get targetScroll() { return scrollY; },
      get isIdle() {
        // ScrollTrigger.refresh can restore the position without a final onUpdate.
        if (lastPosition !== api.scroll) { lastPosition = api.scroll; lastMovement = performance.now(); }
        return performance.now() - lastMovement > 300 && Math.abs(api.scroll - scrollY) < .5;
      },
      get isStopped() { return stopped; },
      get transformed() { return !!smoother?.smooth(); },
      get engine() { return smoother; },
      on(type, listener) { if (type === 'scroll') listeners.add(listener); return () => listeners.delete(listener); },
      off(type, listener) { listeners.delete(listener); },
      scrollTo(target, {offset = 0, immediate = false, force = false} = {}) {
        if (stopped && !force) return;
        const node = typeof target === 'string' ? document.querySelector(target) : target;
        const top = typeof node === 'number' ? node : node?.getBoundingClientRect().top + api.scroll;
        if (!Number.isFinite(top)) return;
        const destination = Math.max(0, Math.min(top + offset, ScrollTrigger.maxScroll(window)));
        const scrub = smoother?.scrollTrigger.getTween();
        if (Math.abs(destination - api.scroll) < .5 && Math.abs(destination - scrollY) < .5 && !(scrub && scrub.isActive())) return;
        if (smoother) {
          smoother.scrollTo(destination, !immediate && !reduced.matches);
          if (immediate) {
            smoother.scrollTrigger.update();
            if (scrub) {
              // The next wheel event reuses this tween. Start it at the new anchor.
              const progress = smoother.scrollTrigger.progress;
              scrub.resetTo('totalProgress', progress, progress).progress(1).pause();
            }
          }
        }
        else window.scrollTo({top:destination, behavior:'instant'});
        emit();
      },
      start() {
        stopped = false;
        if (!smoother && element?.isConnected) {
          if (!wrapper) {
            wrapper = document.createElement('div');
            content = document.createElement('div');
            wrapper.className = 'portfolio-scroll-viewport';
            content.className = 'portfolio-scroll-content';
            element.before(wrapper);
            wrapper.append(content);
            content.append(element);
          }
          // A separate shell preserves the original entrance animation's transform.
          // A quintic over 720 ms keeps the original initial slope (~6.94/s) and settles with zero velocity.
          smoother = ScrollSmoother.create({wrapper, content, smooth: reduced.matches ? 0 : .72, smoothTouch: 0, ease: 'power4.out', onUpdate: emit});
          // Prepare the moving page layer before the first wheel event.
          content.style.willChange = smoother.smooth() ? 'transform' : '';
          // Native hash navigation must not scroll a second, hidden scroll container.
          if (smoother.smooth()) wrapper.style.overflow = 'clip';
        }
        smoother?.paused(false);
        emit();
      },
      stop() { stopped = true; smoother?.paused(true); },
      resize() { if (smoother) ScrollTrigger.refresh(); },
      unmount() {
        smoother?.kill();
        smoother = null;
        if (wrapper?.isConnected) wrapper.replaceWith(element);
        wrapper = content = null;
      },
      destroy() { api.unmount(); listeners.clear(); reduced.removeEventListener('change', changeMotion); }
    };
    api.dimensions = {resize:api.resize};
    const changeMotion = () => {
      if (!smoother) return;
      const position = api.scroll, paused = stopped;
      // Keep the scroller element so existing animation triggers can rebind.
      smoother.kill(); smoother = null;
      api.start(); api.scrollTo(position, {immediate:true});
      if (paused) api.stop();
    };
    reduced.addEventListener('change', changeMotion);
    return api;
  };
})();
