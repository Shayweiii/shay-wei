(() => {
  // The portfolio shell owns the entrance when a project opens inside it.
  const isShell = document.currentScript.hasAttribute('data-portfolio-shell');
  if ((!isShell && window.self !== window.top) || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;

  const cover = document.createElement('div');
  cover.setAttribute('data-portfolio-entry', '');
  cover.setAttribute('aria-hidden', 'true');
  // Each standalone case has its own reset and type scale.
  const shadow = cover.attachShadow({ mode: 'open' });
  shadow.innerHTML = `
    <style>
      :host {
        all: initial;
        position: fixed;
        inset: 0;
        width: 100vw;
        z-index: 2147483647;
        color: #faf9f6;
        pointer-events: none;
      }
      .curtain {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        background: #090909;
        opacity: 1;
      }
      :host([data-reveal]) .curtain { animation: channel-cut var(--signal-time) steps(1, end) both; }
      @keyframes channel-cut {
        0% { visibility: visible; }
        20%, 100% { visibility: hidden; }
      }
      .tape { display: none; position: absolute; inset: 0; overflow: hidden; }
      :host([data-reveal]) .tape {
        display: block;
        background:
          radial-gradient(ellipse at center, transparent 46%, rgb(10 8 20 / .52) 100%),
          repeating-linear-gradient(to bottom, rgb(20 13 30 / .27) 0 1px, transparent 1px 3px);
        animation: tracking-level var(--signal-time) linear both;
      }
      .tape::after {
        content: ''; position: absolute; inset: -12px;
        background-image: var(--grain);
        animation: grain-step 95ms steps(1, end) infinite;
      }
      @keyframes grain-step {
        0% { transform: translate(0, 0); }
        33% { transform: translate(-9px, 5px); }
        67% { transform: translate(8px, -7px); }
      }
      @keyframes tracking-level {
        0% { opacity: .38; } 13% { opacity: .82; } 20% { opacity: .97; }
        34% { opacity: .62; } 46% { opacity: .88; } 62% { opacity: .52; }
        76% { opacity: .43; } 89% { opacity: .19; } 100% { opacity: 0; }
      }
      .meter { width: min(670px, 78vw); transform: translateY(-24px); text-align: center; }
      .readout {
        margin: 0 0 28px;
        font: 400 clamp(13px, 1.2vw, 17px)/1.2 ui-monospace, Consolas, monospace;
        letter-spacing: .035em;
        font-variant-numeric: tabular-nums;
      }
      .rail {
        contain: layout style;
        height: 18px;
        border: 1px solid currentColor;
        border-radius: 20px;
      }
      .fill {
        position: relative;
        width: 0;
        height: 100%;
        border-radius: inherit;
        background: currentColor;
        box-shadow: 0 0 17px #fff9;
      }
      .fill::after {
        content: '';
        position: absolute;
        inset: 50% 2px auto;
        height: 1px;
        background: repeating-linear-gradient(90deg, #242424 0 4px, transparent 4px 7px);
      }
      .signature {
        position: absolute;
        inset: auto 20px max(22px, env(safe-area-inset-bottom));
        margin: 0;
        text-align: center;
        font: 500 clamp(11px, 1.1vw, 16px)/1.35 Arial, sans-serif;
        letter-spacing: .055em;
        text-transform: uppercase;
      }
      @media (max-width: 650px) {
        .meter { width: 78vw; transform: translateY(-12px); }
        .readout { margin-bottom: 20px; }
        .rail { height: 12px; }
      }
      @media (prefers-reduced-motion: reduce) { :host { display: none; } }
    </style>
    <div class="curtain"><div class="meter">
      <p class="readout">OPENING PORTFOLIO <span>0%</span></p>
      <div class="rail"><div class="fill"></div></div>
    </div>
    <p class="signature">Shay Wei &nbsp;·&nbsp; Interaction, motion and visual design</p></div>
    <div class="tape"></div>
  `;
  document.body.prepend(cover);

  const number = shadow.querySelector('.readout span');
  const fill = shadow.querySelector('.fill');
  const listeners = new AbortController();
  const progressDurationMs = 900;
  let frame = 0;
  let holdTimer = 0;
  let firstPaint;
  let ready = false;
  let shown = -1;
  let tracking;
  let filters;

  function makeTexture(width, height, paint) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) return '';
    const pixels = context.createImageData(width, height);
    paint(pixels.data);
    context.putImageData(pixels, 0, 0);
    return canvas.toDataURL();
  }

  // One-column maps stretch across the picture, so pixels on a scanline
  // lose horizontal sync together. The green channel holds its vertical position.
  function trackingMap(phase) {
    return makeTexture(1, 512, pixels => {
      for (let row = 0; row < 512; row++) {
        const y = row / 512;
        const band = Math.sin(y * 25 + phase);
        const burst = Math.pow(Math.abs(band), 13);
        const shift = .16 * Math.sin(row * .52 + phase) +
          burst * (.57 * Math.sign(band) + .24 * Math.sin(row * 1.7 + phase));
        pixels.set([Math.round(128 + 125 * shift), 128, 128, 255], row * 4);
      }
    });
  }

  function prepareSignal() {
    const grain = makeTexture(128, 96, pixels => {
      for (let i = 0; i < pixels.length; i += 4) {
        const light = Math.random() < .5 ? 255 : 0;
        pixels.set([light, light, light, Math.floor(Math.random() * 38)], i);
      }
    });
    cover.style.setProperty('--grain', `url("${grain}")`);
    const root = document.documentElement;
    const width = root.clientWidth;
    const bounds = `x="${scrollX}" y="${scrollY}" width="${width}" height="${innerHeight}"`;
    filters = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    filters.setAttribute('aria-hidden', 'true');
    filters.style.cssText = 'position:fixed;width:0;height:0;pointer-events:none';
    const strength = [0.22, 0.57, 1, 0.41, 0.78, 0.32, 0.13];
    filters.innerHTML = '<defs>' + strength.map((level, i) => {
      const scale = Math.min(width * .055, 74) * level;
      return `<filter id="portfolio-tracking-${i}" ${bounds} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feImage ${bounds} href="${trackingMap(i * 1.86)}" preserveAspectRatio="none" result="timing"/>
        <feDisplacementMap in="SourceGraphic" in2="timing" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="tracked"/>
        <feComposite in="tracked" in2="SourceGraphic" operator="over"/>
        <feGaussianBlur stdDeviation="${(.18 + level * .9).toFixed(2)} 0"/>
      </filter>`;
    }).join('') + '</defs>';
    document.body.append(filters);
    window.addEventListener('resize', remove, { once: true, signal: listeners.signal });
  }

  function switchChannel() {
    const duration = 540;
    const beats = [[0,0], [.08,1], [.15,4], [.20,2], [.29,3], [.38,1], [.45,4],
      [.53,3], [.61,5], [.69,1], [.76,5], [.84,6], [.92,0]];
    const frames = beats.map(([offset, index]) => ({
      offset, filter: `url("#portfolio-tracking-${index}")`, easing: 'steps(1, end)'
    }));
    frames.push({ offset: .97, filter: 'none' }, { offset: 1, filter: 'none' });
    cover.style.setProperty('--signal-time', duration + 'ms');
    cover.setAttribute('data-reveal', '');
    tracking = document.documentElement.animate(frames, { duration, fill: 'both' });
    tracking.finished.then(remove, remove);
  }

  function paintProgress(now) {
    // Start the readable interval on a rendered frame, even on a warm reload.
    firstPaint ??= now;
    const percent = Math.floor(100 * (now - firstPaint) / progressDurationMs);
    const value = Math.min(ready ? 100 : 88, percent);
    if (value !== shown) {
      number.textContent = `${value}%`;
      fill.style.width = `${value}%`;
      shown = value;
    }
    if (value < 100) {
      frame = requestAnimationFrame(paintProgress);
    } else {
      holdTimer = setTimeout(switchChannel, 200);
      prepareSignal();
    }
  }

  function remove() {
    if (listeners.signal.aborted) return;
    cancelAnimationFrame(frame);
    clearTimeout(holdTimer);
    clearTimeout(revealDeadline);
    clearTimeout(cleanupDeadline);
    listeners.abort();
    tracking?.cancel();
    filters?.remove();
    cover.remove();
  }
  // A slow embed, suspended tab or missed transition must never trap the visitor.
  const revealDeadline = setTimeout(() => { ready = true; }, 1750);
  const cleanupDeadline = setTimeout(remove, 3000);
  window.addEventListener('pagehide', remove, { once: true, signal: listeners.signal });
  for (const event of ['pointerdown', 'wheel', 'keydown']) {
    window.addEventListener(event, remove, { passive: true, capture: true, signal: listeners.signal });
  }
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', remove, { once: true, signal: listeners.signal });

  function onReady() {
    const markReady = () => { ready = true; };
    (document.fonts?.ready ?? Promise.resolve()).then(markReady, markReady);
  }
  frame = requestAnimationFrame(paintProgress);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true, signal: listeners.signal });
  } else onReady();
})();
