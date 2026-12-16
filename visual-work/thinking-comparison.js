/* Interaction notices: see interaction-notices.txt. */
(() => {
  function setup() {
    const comparison = document.querySelector('.thinking-comparison');
    if (!comparison || comparison.dataset.bound) return;
    comparison.dataset.bound = 'true';
    const panel = comparison.querySelector('.thinking-comparison__panel');
    const handle = comparison.querySelector('[role="slider"]');
    const host = parent !== window ? parent : window;
    let value = 50, pointer = null, scrollLock = null;
    const setValue = next => {
      value = Math.max(0, Math.min(100, Math.round(next)));
      comparison.style.setProperty('--compare-position', `${value}%`);
      handle.setAttribute('aria-valuenow', String(value));
      handle.setAttribute('aria-valuetext', `${value}% thinking, ${100 - value}% design`);
    };
    const updatePointer = event => {
      const rect = panel.getBoundingClientRect();
      if (rect.width) setValue((event.clientX - rect.left) / rect.width * 100);
    };
    const endDrag = () => {
      if (pointer === null) return;
      const id = pointer; pointer = null;
      comparison.removeAttribute('data-dragging');
      if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
      if (scrollLock) {
        const { scroll, y, stopped } = scrollLock; scrollLock = null;
        if (scroll === host.portfolioScroll) {
          scroll.scrollTo(y, { immediate: true, force: true });
          if (!stopped) scroll.start();
        }
      }
    };
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || pointer !== null) return;
      event.preventDefault(); event.stopPropagation();
      handle.focus({ preventScroll: true });
      pointer = event.pointerId;
      handle.setPointerCapture(pointer);
      comparison.setAttribute('data-dragging', '');
      const scroll = host.portfolioScroll;
      if (scroll) { scrollLock = { scroll, y: scroll.scroll, stopped: scroll.isStopped }; scroll.stop(); }
      updatePointer(event);
    });
    handle.addEventListener('pointermove', event => { if (event.pointerId === pointer) updatePointer(event); });
    handle.addEventListener('pointerup', event => { if (event.pointerId === pointer) endDrag(); });
    handle.addEventListener('pointercancel', event => { if (event.pointerId === pointer) endDrag(); });
    handle.addEventListener('lostpointercapture', endDrag);
    // Keep only gestures started on the drag handle out of the iframe scroll bridge.
    for (const name of ['touchstart', 'touchmove', 'touchend']) handle.addEventListener(name, event => event.stopPropagation(), { passive: true });
    handle.addEventListener('keydown', event => {
      const step = event.shiftKey ? 10 : 2;
      let next;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = value - step;
      else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = value + step;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = 100;
      else return;
      event.preventDefault(); event.stopPropagation(); setValue(next);
    });
    addEventListener('blur', endDrag);
    addEventListener('pagehide', endDrag);
    document.addEventListener('visibilitychange', () => { if (document.hidden) endDrag(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, { once: true });
  else setup();
})();
