// Open case-study external links outside the portfolio.
document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[href]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:')) return;
  const destination = new URL(href, window.location.href);
  if (!['https:', 'http:'].includes(destination.protocol)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.open(destination.href, '_blank', 'noopener,noreferrer');
}, true);

// The return link lives in the portfolio shell, outside this scrolling frame.
(() => {
  const frame = window.frameElement;
  const back = frame?.parentElement.querySelector('[data-case-back]');
  const main = document.getElementById('main');
  if (!back || !main) return;

  // Match the sticky reading margin in portfolio-scroll.css.
  const clearStrip = matchMedia('(max-width: 600px), (max-height: 600px) and (pointer: coarse)');
  const nearby = new Set();
  const line = document.createRange();
  let observer, left, right, top, bottom;

  function overlaps(element) {
    if (getComputedStyle(element).visibility === 'hidden') return false;
    // Wide centered blocks can reach the link even when their text doesn't.
    for (const node of element.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE || !node.data.trim()) continue;
      line.selectNodeContents(node);
      for (const rect of line.getClientRects()) {
        if (rect.right > left && rect.left < right && rect.bottom > top && rect.top < bottom) return true;
      }
    }
    return false;
  }

  function update() {
    for (const element of nearby) {
      if (overlaps(element)) {
        back.toggleAttribute('data-paw-overlap', true);
        return;
      }
    }
    back.removeAttribute('data-paw-overlap');
  }

  function observeText() {
    observer?.disconnect();
    nearby.clear();
    if (clearStrip.matches) {
      back.removeAttribute('data-paw-overlap');
      return;
    }
    const button = back.getBoundingClientRect();
    const viewport = frame.getBoundingClientRect();
    left = button.left - viewport.left;
    right = button.right - viewport.left;
    top = button.top - viewport.top - 12;
    bottom = button.bottom - viewport.top + 12;
    // Keep line measurements local to the lower left, including a little scroll lead.
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) nearby.add(entry.target);
        else nearby.delete(entry.target);
      }
      update();
    }, { root: document, rootMargin: `${96 - top}px ${right - document.documentElement.clientWidth}px 96px 0px` });

    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (walker.currentNode.data.trim()) observer.observe(walker.currentNode.parentElement);
    }
  }

  back.setAttribute('data-paw-return', '');
  observeText();
  new MutationObserver(observeText).observe(main, { childList: true, subtree: true });
  addEventListener('resize', observeText);
  const onScroll = () => { if (nearby.size) update(); };
  addEventListener('portfolio-scroll', onScroll);
  addEventListener('scroll', onScroll, { passive: true });
})();
