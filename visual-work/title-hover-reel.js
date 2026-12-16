/* Interaction notices: see interaction-notices.txt. */
(() => {
  const source = document.currentScript.src;
  const projects = [
    { heading: 'Poster', title: 'Beware of Pickpockets', file: 'beware-of-pickpockets', style: 'Bold graphic design', description: 'A bright yellow field and oversized black lettering give this safety poster a direct, graphic character. An angled phone cuts across the headline, while fine diagonal lines guide the eye through the composition. Repeated outline typography adds texture without competing with the message, and smaller notices sit around the edges.' },
    { heading: 'Versatility', title: 'Camaro 1LT', file: 'camaro-1lt', style: 'Cinematic automotive collage', description: 'Deep blacks and warm yellow accents create a cinematic automotive mood. Three staggered photo panels reveal the car\u2019s lights, bodywork and mirror, while a larger vehicle image anchors the composition below. Heavy display lettering gives the model name weight; fine rules and a three-column specification row organize the supporting information.' },
    { heading: 'Diversity', title: 'Plan Smart', file: 'plan-smart', style: 'Expressive editorial collage', description: 'Electric blue and golden yellow stand against a neutral grey background in this expressive collage. A cut-out portrait overlaps solid blocks and repeated outline lettering, creating depth through layered elements. Condensed italic headlines contrast with black brush lettering, while a vertical slogan and painted text bands break up the reading direction.' },
    { heading: 'Quality', title: 'Buff Logo Redesign', file: 'buff', style: 'Monochrome identity study', description: 'A restrained black-and-white presentation puts the logo\u2019s construction first. The redesign combines a heavy letterform, angular cuts and small circular details, with a bold wordmark beneath. The original mark, revised lockup and reversed app-icon treatment sit side by side, using generous white space to make their differences easy to compare.' }
  ];
  const selector = '.main.m2 .portfolio-word';

  function setup() {
    if (document.querySelector('.title-hover-reel')) return;
    const available = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const layer = document.createElement('div');
    layer.className = 'title-hover-reel';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `<div class="title-hover-reel__frame"><div class="title-hover-reel__strip">${projects.map((project, i) => `<div class="title-hover-reel__shot"><div class="title-hover-reel__image"><img src="${new URL(`../assets/posters/optimized/${project.file}.webp`, source).href}" alt="" decoding="async" loading="eager"></div><div class="title-hover-reel__caption"><span>${project.title}<small>${project.style}</small></span><span>VIEW LARGE ↗<small>0${i + 1} / 04</small></span></div></div>`).join('')}</div></div>`;
    document.body.append(layer);
    const strip = layer.querySelector('.title-hover-reel__strip');
    let active = -1;
    let activeTitle = null;
    let isOpen = false;
    let placed = false;
    let frame = 0;
    let closing = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let lastTick = 0;
    const subscriptions = [];
    const listen = (target, event, callback, options) => {
      target.addEventListener(event, callback, options);
      subscriptions.push(() => target.removeEventListener(event, callback, options));
    };
    // Host-level dialog avoids the embedded scene's transforms and wheel bridge.
    const host = parent !== window ? parent : window;
    const hostDocument = host.document;
    if (!hostDocument.querySelector('[data-title-reel-style]')) {
      const style = hostDocument.createElement('link');
      style.rel = 'stylesheet';
      style.href = new URL('title-hover-reel.css' + new URL(source).search, source).href;
      style.dataset.titleReelStyle = '';
      hostDocument.head.append(style);
    }
    let viewer, savedScroll, opener, selected = 0, zoomed = false;
    const imageUrl = index => new URL(`../assets/posters/${projects[index].file === 'buff' ? 'optimized/buff.webp' : projects[index].file + '.png'}`, source).href;
    const finishClose = () => {
      if (!savedScroll) return;
      const saved = savedScroll; savedScroll = null;
      hostDocument.documentElement.classList.remove('title-artwork-open');
      hostDocument.body.classList.remove('title-artwork-open');
      if (saved.scroll && saved.scroll === host.portfolioScroll) {
        saved.scroll.scrollTo(saved.y, { immediate: true, force: true });
        if (!saved.stopped) saved.scroll.start();
      } else host.scrollTo({ top: saved.y, behavior: 'instant' });
      opener?.isConnected && opener.focus({ preventScroll: true });
      opener = null;
    };
    const closeViewer = () => { viewer?.close(); finishClose(); };
    const setZoom = value => {
      zoomed = value;
      viewer.toggleAttribute('data-zoomed', zoomed);
      const button = viewer.querySelector('[data-artwork-zoom]');
      button.textContent = zoomed ? 'Fit to screen' : 'Zoom in +';
      button.setAttribute('aria-pressed', String(zoomed));
      viewer.querySelector('.title-artwork__stage').scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    const selectArtwork = index => {
      selected = (index + projects.length) % projects.length;
      const project = projects[selected];
      const img = viewer.querySelector('img');
      viewer.dataset.project = project.heading;
      viewer.querySelector('#title-artwork-name').textContent = project.title;
      viewer.querySelector('[data-artwork-style]').textContent = project.style;
      viewer.querySelector('[data-artwork-description]').textContent = project.description;
      viewer.querySelector('[data-artwork-count]').textContent = `0${selected + 1} / 04`;
      viewer.querySelector('[data-artwork-status]').textContent = 'Loading artwork…';
      img.alt = `${project.title} — ${project.style}`;
      img.src = imageUrl(selected);
      setZoom(false);
    };
    const buildViewer = () => {
      if (viewer) return;
      viewer = hostDocument.createElement('dialog');
      viewer.className = 'title-artwork';
      viewer.id = 'title-artwork-viewer';
      viewer.setAttribute('aria-labelledby', 'title-artwork-name');
      viewer.innerHTML = `<div class="title-artwork__shell"><header class="title-artwork__toolbar"><span>SELECTED WORK <span data-artwork-count></span></span><button type="button" data-artwork-close aria-label="Close artwork viewer">Close ×</button></header><div class="title-artwork__body"><div class="title-artwork__stage" tabindex="0" aria-label="Artwork image. Scroll to explore when zoomed."><img decoding="async" alt=""></div><aside class="title-artwork__details"><p data-artwork-style></p><h2 id="title-artwork-name"></h2><p data-artwork-description></p><p data-artwork-status role="status"></p></aside></div><footer class="title-artwork__controls"><button type="button" data-artwork-prev aria-label="Previous artwork">← Previous</button><button type="button" data-artwork-zoom aria-pressed="false">Zoom in +</button><button type="button" data-artwork-next aria-label="Next artwork">Next →</button></footer></div>`;
      hostDocument.body.append(viewer);
      listen(viewer.querySelector('[data-artwork-close]'), 'click', closeViewer);
      listen(viewer.querySelector('[data-artwork-prev]'), 'click', () => selectArtwork(selected - 1));
      listen(viewer.querySelector('[data-artwork-next]'), 'click', () => selectArtwork(selected + 1));
      listen(viewer.querySelector('[data-artwork-zoom]'), 'click', () => setZoom(!zoomed));
      listen(viewer.querySelector('img'), 'load', () => { viewer.querySelector('[data-artwork-status]').textContent = ''; });
      listen(viewer.querySelector('img'), 'error', () => { viewer.querySelector('[data-artwork-status]').textContent = 'This image could not be loaded. Close and reopen to try again.'; });
      listen(viewer, 'cancel', event => { event.preventDefault(); closeViewer(); });
      listen(viewer, 'close', finishClose);
      let backdropDown = false;
      listen(viewer, 'pointerdown', event => { backdropDown = event.target === viewer; });
      listen(viewer, 'click', event => { if (backdropDown && event.target === viewer) closeViewer(); backdropDown = false; });
      listen(viewer, 'keydown', event => {
        event.stopPropagation();
        if (event.key === 'Tab') {
          const controls = [...viewer.querySelectorAll('button:not(:disabled), [tabindex="0"]')];
          const first = controls[0], last = controls[controls.length - 1];
          if (event.shiftKey && hostDocument.activeElement === first) {
            event.preventDefault(); last.focus({ preventScroll: true });
          } else if (!event.shiftKey && hostDocument.activeElement === last) {
            event.preventDefault(); first.focus({ preventScroll: true });
          }
        }
        if (zoomed && event.target.classList.contains('title-artwork__stage')) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); selectArtwork(selected + (event.key === 'ArrowRight' ? 1 : -1));
        }
      });
      listen(viewer, 'wheel', event => event.stopPropagation(), { passive: true });
      listen(viewer, 'touchmove', event => event.stopPropagation(), { passive: true });
    };
    function openArtwork(index, trigger) {
      if (index < 0 || window.visualActive === false || viewer?.open) return;
      hide();
      buildViewer();
      opener = trigger;
      const scroll = host.portfolioScroll;
      savedScroll = { scroll, y: scroll?.scroll ?? host.scrollY, stopped: scroll?.isStopped };
      scroll?.stop();
      hostDocument.documentElement.classList.add('title-artwork-open');
      hostDocument.body.classList.add('title-artwork-open');
      selectArtwork(index);
      viewer.showModal();
      viewer.querySelector('[data-artwork-close]').focus({ preventScroll: true });
    }
    const projectIndex = title => projects.findIndex(project => project.heading === title?.getAttribute('aria-label'));
    const write = () => { layer.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`; };
    const tick = now => {
      frame = 0;
      if (!isOpen) return;
      if (window.visualActive === false || !activeTitle?.isConnected) { hide(); return; }
      const elapsed = lastTick ? Math.min(50, now - lastTick) : 16.67;
      const ease = reduced.matches ? 1 : 1 - Math.pow(.84, elapsed / 16.67);
      lastTick = now;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      write();
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > .3) frame = requestAnimationFrame(tick);
      else lastTick = 0;
    };
    function aim(clientX, clientY, immediate = false) {
      const inset = 16;
      // A body-level fixed layer stays in iframe viewport coordinates, outside GSAP's track.
      targetX = Math.max(inset, Math.min(innerWidth - layer.offsetWidth - inset, clientX - layer.offsetWidth / 2));
      targetY = Math.max(76, Math.min(innerHeight - layer.offsetHeight - inset, clientY - layer.offsetHeight / 2));
      if (!placed || immediate || reduced.matches) {
        x = targetX; y = targetY; placed = true; write();
      }
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function show(title, clientX, clientY, immediate = false) {
      const index = projectIndex(title);
      if (!available.matches || viewer?.open || index < 0 || window.visualActive === false || !title.getClientRects().length) return;
      clearTimeout(closing);
      layer.removeAttribute('data-closing');
      activeTitle = title;
      if (active !== index) {
        // On first entry, start on the requested image; subsequent titles roll within the same frame.
        if (active < 0) strip.style.transition = 'none';
        strip.style.translate = `0 ${-100 * index}%`;
        if (active < 0) { strip.getBoundingClientRect(); strip.style.removeProperty('transition'); }
        active = index;
        layer.dataset.activeTitle = projects[index].heading;
      }
      isOpen = true;
      layer.toggleAttribute('data-reduced', reduced.matches);
      aim(clientX, clientY, immediate);
      layer.setAttribute('data-open', '');
      document.documentElement.setAttribute('data-reel-hovering', '');
    }
    function hide() {
      if (!isOpen) return;
      isOpen = false;
      activeTitle = null;
      placed = false;
      lastTick = 0;
      cancelAnimationFrame(frame); frame = 0;
      layer.removeAttribute('data-open');
      document.documentElement.removeAttribute('data-reel-hovering');
      layer.setAttribute('data-closing', '');
      clearTimeout(closing);
      closing = setTimeout(() => layer.removeAttribute('data-closing'), reduced.matches ? 0 : 200);
    }
    function bindTitles() {
      document.querySelectorAll(selector).forEach(title => {
        const index = projectIndex(title);
        if (index < 0) return;
        title.dataset.reelTitle = projects[index].heading;
        title.setAttribute('tabindex', available.matches ? '0' : '-1');
        title.setAttribute('aria-haspopup', 'dialog');
        title.setAttribute('aria-description', `Preview ${projects[index].title}. Click or press Enter to view the large image.`);
      });
    }
    const hitAtPoint = (event, targetSelector) => [...document.querySelectorAll(targetSelector)].find(element => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= Math.max(76, rect.top) && event.clientY <= rect.bottom;
    });
    const titleAtPoint = event => {
      if (event.target.closest?.('header, a, button, input, select, textarea, [role="dialog"], .thinking-comparison')) return null;
      const direct = event.target.closest?.(selector);
      if (direct) return direct;
      // The existing invisible pr_section covers the scene. Hit-test the unchanged
      // title bounds instead of altering that layer or its original interaction.
      return hitAtPoint(event, selector);
    };
    const onPointer = event => {
      if (event.pointerType !== 'mouse') return;
      const title = titleAtPoint(event);
      if (title) show(title, event.clientX, event.clientY);
      else hide();
    };
    listen(document, 'pointerover', onPointer, { passive: true });
    listen(document, 'pointermove', onPointer, { passive: true });
    listen(document, 'pointerout', event => { if (!event.relatedTarget) hide(); }, { passive: true });
    listen(document, 'click', event => {
      if (event.target.closest?.('header, [role="dialog"], .thinking-comparison')) return;
      const button = event.target.closest?.('[data-artwork-open]') || hitAtPoint(event, '[data-artwork-open]');
      const title = button ? null : titleAtPoint(event);
      const index = button ? Number(button.dataset.artworkOpen) : projectIndex(title);
      if (index < 0) return;
      event.preventDefault(); event.stopImmediatePropagation();
      openArtwork(index, button || title);
    }, true);
    listen(document, 'focusin', event => {
      const title = event.target.closest?.(selector);
      if (!title || !title.matches(':focus-visible')) return;
      const rect = title.getBoundingClientRect();
      show(title, Math.min(innerWidth - layer.offsetWidth / 2 - 24, rect.right - layer.offsetWidth / 2), rect.top + rect.height / 2, true);
    });
    listen(document, 'focusout', event => { if (!event.relatedTarget?.closest?.(selector)) hide(); });
    listen(document, 'keydown', event => {
      if (event.key === 'Escape') hide();
      const title = event.target.closest?.(selector);
      if (title && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault(); event.stopImmediatePropagation(); openArtwork(projectIndex(title), title);
      }
    }, true);
    listen(window, 'wheel', hide, { passive: true, capture: true });
    listen(window, 'scroll', hide, { passive: true });
    listen(window, 'resize', hide, { passive: true });
    listen(window, 'blur', hide);
    listen(document, 'visibilitychange', () => { if (document.hidden) hide(); });
    if (parent !== window) {
      // Portfolio scrolling is applied directly to this iframe, not only through message events.
      let previousScroll = parent.portfolioScroll?.scroll ?? parent.scrollY;
      listen(parent, 'portfolio-scroll', () => {
        const nextScroll = parent.portfolioScroll?.scroll ?? parent.scrollY;
        if (Math.abs(nextScroll - previousScroll) <= .5) return;
        previousScroll = nextScroll;
        hide();
      }, { passive: true });
      // Focusing this iframe blurs its parent window; that is not a pointer exit.
    }
    listen(available, 'change', () => { hide(); bindTitles(); });
    listen(reduced, 'change', () => { hide(); });
    const observer = new MutationObserver(bindTitles);
    observer.observe(document.querySelector('#smooth-wrapper') || document.body, { childList: true, subtree: true });
    bindTitles();
    listen(window, 'pagehide', event => {
      hide();
      if (event.persisted) return;
      observer.disconnect();
      subscriptions.forEach(unsubscribe => unsubscribe());
      clearTimeout(closing);
      closeViewer(); viewer?.remove();
      layer.remove();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, { once: true });
  else setup();
})();
