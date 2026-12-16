(() => {
  const stylesheet = new URL(document.currentScript.src);
  stylesheet.pathname = stylesheet.pathname.replace(/\.js$/, '.css');
  const selector = '[data-edit-showcase]';
  const mounted = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }
  function sheet() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = stylesheet.href;
    return link;
  }
  function artworkImage(className, src, loading = 'lazy') {
    const image = element('img', className);
    image.alt = '';
    image.decoding = 'async';
    image.loading = loading;
    image.src = src;
    return image;
  }

  function mount(host) {
    const works = window.editShowcaseWorks;
    if (!host || mounted.has(host) || !works?.length) return;
    const root = host.shadowRoot || host.attachShadow({mode:'open'});
    const styles = sheet();
    const strip = element('div', 'edit-strip');
    // The label shares the poster background's viewport offset and clipping boundary.
    const overlay = document.createElement('div');
    overlay.setAttribute('data-edit-showcase-label', '');
    overlay.hidden = true;
    const overlayRoot = overlay.attachShadow({mode:'open'});
    const label = element('div', 'edit-label');
    const nameWindow = element('div', 'edit-name-window');
    const outgoing = element('span', 'edit-name-out');
    outgoing.setAttribute('aria-hidden','true');
    const name = element('strong', 'edit-name');
    const current = element('span', 'edit-name-ink');
    name.append(current);
    nameWindow.append(outgoing, name);
    const controls = element('div', 'edit-controls');
    const date = element('span', 'edit-date');
    const play = element('button', 'edit-play');
    play.type = 'button';
    play.textContent = 'Watch film ↗';
    controls.append(date, play);
    label.append(nameWindow, controls);
    overlayRoot.append(sheet(), label);

    let activeIndex = -1;
    const titleAnimations = [];

    function stopTitleMotion() {
      for (const animation of titleAnimations) animation.cancel();
      titleAnimations.length = 0;
    }
    function changeTitle(title, direction) {
      if (current.textContent === title) return;
      const oldTitle = current.textContent;
      current.textContent = title;
      if (!oldTitle || reduced.matches || overlay.hidden) {
        stopTitleMotion();
        return;
      }
      // When a fast scroll interrupts a reveal, carry the more visible line forward.
      const inkStyle = getComputedStyle(current);
      const oldStyle = getComputedStyle(outgoing);
      const keepOutgoing = Number(oldStyle.opacity) > Number(inkStyle.opacity);
      const visibleStyle = keepOutgoing ? oldStyle : inkStyle;
      const opacity = Number(visibleStyle.opacity);
      const transform = visibleStyle.transform;
      if (!keepOutgoing) outgoing.textContent = oldTitle;
      stopTitleMotion();
      const timing = {duration:370, easing:'cubic-bezier(.22,.64,.28,1)'};
      if (keepOutgoing && outgoing.textContent === title) {
        titleAnimations.push(current.animate([{opacity, transform}, {opacity:1, transform:'none'}],timing));
        return;
      }
      titleAnimations.push(
        outgoing.animate([{opacity, transform}, {opacity:0, transform:'translateY('+(-direction*110)+'%)'}],timing),
        current.animate([{opacity:0, transform:'translateY('+(direction*110)+'%)'}, {opacity:1, transform:'none'}],timing)
      );
    }
    function setWork(index) {
      if (index === activeIndex) return;
      const direction = index < activeIndex ? -1 : 1;
      activeIndex = index;
      const work = works[index];
      host.dataset.currentWork = work.id;
      changeTitle(work.title, direction);
      date.textContent = work.date ? work.date.slice(0,7).replace('-', ' / ') : (work.year || '');
      play.setAttribute('aria-label', 'Watch ' + work.title);
    }
    function watch(work) {
      if (!work) return;
      if (parent !== window) {
        parent.postMessage({type:'visual', action:'play-edit', id:work.id}, location.origin);
      } else {
        location.assign(work.src || work.watchUrl);
      }
    }
    const textures = [];
    function setPoster(art, work, index) {
      const paper = element('span', 'edit-paper');
      const thumb = work.posterThumb && artworkImage('edit-thumb', work.posterThumb, 'eager');
      paper.setAttribute('data-pending','');
      art.replaceChildren(paper);

      // All eight initial prints arrive with the catalogue. Sharpen only after
      // the complete print (including the moving photo) is ready to paint.
      function show(images, onError) {
        let decoding = false;
        const stillCurrent = () => paper.parentElement === art && images[0].parentElement === paper;
        const failed = () => { if (stillCurrent()) onError?.(); };
        const decoded = () => {
          if (decoding || !images.every(image => image.complete && image.naturalWidth)) return;
          decoding = true;
          Promise.all(images.map(image => image.decode())).then(() => {
            if (stillCurrent()) paper.removeAttribute('data-pending');
          }, failed);
        };
        for (const image of images) {
          image.addEventListener('load', decoded, {once:true});
          image.addEventListener('error', failed, {once:true});
        }
        paper.replaceChildren(...images);
        if (thumb) paper.append(thumb);
        decoded();
      }
      function flatPoster() {
        textures[index] = null;
        show([artworkImage('edit-cover', work.poster || work.cover)]);
      }
      if (reduced.matches || !work.posterPlate || !work.posterTexture) return flatPoster();
      const texture = artworkImage('edit-texture', work.posterTexture);
      textures[index] = texture;
      show([texture, artworkImage('edit-cover', work.posterPlate)], flatPoster);
    }
    const cards = works.map((work, index) => {
      const card = element('button', 'edit-card');
      card.type = 'button';
      card.dataset.work = work.id;
      card.setAttribute('aria-label', 'Watch ' + work.title);
      const art = element('span', 'edit-art');
      setPoster(art, work, index);
      card.append(art);
      card.addEventListener('click', () => watch(work));
      return card;
    });
    play.addEventListener('click', () => watch(works[activeIndex]));
    strip.append(...cards);
    root.replaceChildren(styles, strip, overlay);
    setWork(0);

    function paint() {
      const bounds = host.getBoundingClientRect();
      const vh = innerHeight;
      const visible = !document.hidden && bounds.top < vh && bounds.bottom > 0;
      if (!visible) {
        host.removeAttribute('data-motion-active');
        overlay.hidden = overlay.inert = true;
        return;
      }
      // Use the positions being painted by the smooth scroller, including the final frame of a jump.
      const boxes = cards.map(card => card.getBoundingClientRect());
      host.toggleAttribute('data-motion-active', !reduced.matches);
      const phase = -bounds.top/vh*Math.PI;
      let nearest = 0;
      let distance = Infinity;
      let presence = 1;
      for (const [i, box] of boxes.entries()) {
        const delta = (vh - box.height) / 2 - box.top;
        const left = i%2 === 0;
        const travel = clamp(2*delta/(vh+box.height), -1, 1);
        const rail = (left ? 1 : -1) * Math.sin(phase);
        // Neighbours on one rail share the drift. The local offset spreads them apart.
        const depth = Math.min(box.height*.22, vh*.15) * (left ? 1 : .72);
        const y = reduced.matches ? 0 : rail*Math.min(box.height*.09, vh*.06) - travel*depth;
        // The name belongs to the film near the center, even when the next
        // section and the last edge of the rail are both in view.
        const reach = Math.max(1, Math.min(box.height*.48, vh*.30));
        if (i === 0) presence = Math.min(presence, 1 + (delta-y)/reach);
        if (i === boxes.length-1) presence = Math.min(presence, 1 - (delta-y)/reach);
        const visualDistance = Math.abs(delta-y);
        if (visualDistance < distance) {
          nearest = i;
          distance = visualDistance;
        }
        const near = box.bottom > -box.height*.4 && box.top < vh+box.height*.4;
        const card = cards[i];
        card.toggleAttribute('data-floating', near && !reduced.matches);
        if (near && !reduced.matches) {
          const side = left ? 1 : -1;
          const x = side*(.50 + .46*Math.cos(phase + (left ? 0 : 1.1)))*Math.min(box.width*.095, 32);
          const tilt = side*(1.05*travel + .45*rail);
          card.firstElementChild.style.transform = 'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+tilt.toFixed(2)+'deg)';
          const texture = textures[i];
          if (texture) {
            // Keep the original crop at center. Cover the exposed edge as the shot travels.
            const shift = travel * .028;
            texture.style.transform = 'translate3d(0,'+(shift*100).toFixed(3)+'%,0) scale('+(1+2*Math.abs(shift)).toFixed(5)+')';
          }
        }
      }
      // Keep the title at full strength across the central quarter of the range.
      const t = clamp(presence / .75, 0, 1);
      const opacity = reduced.matches ? Number(t > 0) : t*t*(3-2*t);
      if (overlay.hidden && opacity > 0) stopTitleMotion();
      overlay.hidden = opacity === 0;
      overlay.inert = opacity < .08;
      label.style.opacity = opacity.toFixed(3);
      setWork(nearest);
    }
    host.syncEditScroll = paint;
    const resize = new ResizeObserver(paint);
    resize.observe(strip);
    const listeners = new AbortController();
    const passive = {passive:true,signal:listeners.signal};
    reduced.addEventListener('change', () => {
      if (reduced.matches) {
        stopTitleMotion();
        for (const card of cards) card.firstElementChild.style.removeProperty('transform');
      }
      cards.forEach((card,index) => setPoster(card.firstElementChild, works[index], index));
      paint();
    }, passive);
    document.addEventListener('visibilitychange', paint, passive);
    mounted.set(host, () => {
      stopTitleMotion();
      overlay.remove();
      resize.disconnect();
      listeners.abort();
      delete host.syncEditScroll;
    });
  }

  window.mountEditShowcase = mount;
  const discover = () => document.querySelectorAll(selector).forEach(mount);
  new MutationObserver(records => {
    for(const [host,dispose] of mounted) if (!host.isConnected) { dispose(); mounted.delete(host); }
    if (records.some(record => Array.from(record.addedNodes).some(node => node.nodeType === 1 &&
      (node.matches(selector) || node.querySelector(selector))))) discover();
  }).observe(document.documentElement,{childList:true,subtree:true});
  discover();
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',discover,{once:true});
})();
