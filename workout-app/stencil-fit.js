// Fit stencil lettering to the measured heading width.
(async () => {
  await document.fonts.ready;
  try { await document.fonts.load('16px WorkoutStencil'); } catch { return; }
  if (!document.fonts.check('16px WorkoutStencil')) return;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const entries = [];
  document.querySelectorAll('h1,h2,h3,.item-title,.head-title,.f-li,.m-title,.cta-text,.new,.new-2,.aw-name,.f-title,.marquee-text,.button-text,.new-3').forEach(el => {
    if (!getComputedStyle(el).fontFamily.includes('Canopee') || el.querySelector('.stencil-frame')) return;
    const frame = document.createElement('span'); frame.className = 'stencil-frame';
    const source = document.createElement('span'); source.className = 'stencil-source';
    while (el.firstChild) source.append(el.firstChild);
    const display = document.createElement('span'); display.className = 'stencil-display';
    display.setAttribute('aria-hidden', 'true'); display.textContent = source.textContent;
    if (source.querySelector(".workout-emphasis")) display.replaceChildren(...Array.from(source.childNodes, node => node.cloneNode(true)));
    frame.append(source, display); el.append(frame);
    entries.push({el, frame, source, display});
  });
  function fit() {
    entries.forEach(({el, frame, source, display}) => {
      const style = getComputedStyle(el);
      const size = parseFloat(style.fontSize);
      context.font = `${size}px Canopee`;
      const originalCap = context.measureText('H').actualBoundingBoxAscent;
      context.font = `${size}px WorkoutStencil`;
      const stencilCap = context.measureText('H').actualBoundingBoxAscent;
      const adjusted = size * originalCap / stencilCap;
      display.style.fontSize = `${adjusted}px`;
      display.style.lineHeight = style.lineHeight;
      display.style.transform = 'none';
      const range = document.createRange(); range.selectNodeContents(source);
      // Measure the accessible text before scaling its visual overlay.
      const width = el.matches(".head.h, .workout-question .h-head, .research-title-line, .interview-pains .h-head, .workout-interviews .head-title, .visual-fit") ? el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) : range.getBoundingClientRect().width;
      const natural = el.matches(".head.h, .workout-question .h-head, .research-title-line, .interview-pains .h-head, .workout-interviews .head-title, .visual-fit") ? display.offsetWidth : display.getBoundingClientRect().width;
      if (width && natural) display.style.transform = `scaleX(${width / natural})`;
    });
  }
  fit();
  let pending;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(pending); pending = requestAnimationFrame(fit);
  }, {passive:true});
})();
