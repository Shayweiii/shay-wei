window.setupPosterVideoSection = function (preloadOnApproach) {
  const section = document.querySelector('.visual-section');
  if (!section) return () => {};
  const iframe = section.querySelector('[data-visual-frame]');
  const viewport = iframe.parentElement;
  const preview = section.querySelector('[data-vessel-preview]');
  const previewArt = preview.querySelector('.visual-entry__art');
  const previewImage = preview.querySelector('img');
  const previewSource = preview.querySelector('source');
  const previewButton = preview.querySelector('button');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const videoPerformance = window.setupVideoPerformance(iframe);
  const position = () => window.portfolioScroll?.scroll ?? scrollY;
  let scheduled = 0, ready = false, boundsDirty = true;
  let vesselFront, designJumpPending = false;
  let previewFront = 0, previewTravel = NaN, handoff = 0;
  let sectionTop = 0, sectionHeight = 0, lastScroll = NaN, lastActive, lastLightInk;
  const sync = () => {
    scheduled = 0;
    if (!ready && !iframe.hasAttribute('src')) return;
    if (boundsDirty) {
      const previousTop = sectionTop;
      // Measure layout, even while the smooth scroller is replacing its transform.
      sectionTop = 0;
      for (let node = section; node; node = node.offsetParent) {
        sectionTop += node.offsetTop + (node.offsetParent?.clientTop ?? 0);
      }
      sectionHeight = section.offsetHeight;
      if (!section.hasAttribute('data-vessel-live')) {
        const compact = viewport.clientWidth <= 900;
        section.toggleAttribute('data-vessel-compact', compact);
        previewSource.media = compact ? 'all' : 'not all';
        const center = compact ? (viewport.clientHeight - previewArt.getBoundingClientRect().height) / 2 : 0;
        previewFront = compact ? Math.max(0, Math.round(previewArt.offsetTop - center)) : 0;
      }
      boundsDirty = false;
      // The sections above can reflow on resize. Keep a stationary poster at its
      // local playhead without pulling the visitor back during a scroll or jump.
      const scroll = window.portfolioScroll;
      if (lastActive && sectionTop !== previousTop && viewport.clientWidth > 900 &&
          lastScroll < sectionHeight - innerHeight &&
          Math.abs(scroll?.targetScroll - previousTop - lastScroll) < 1) {
        scroll.scrollTo(sectionTop + lastScroll, {immediate:true});
      }
    }
    const y = position();
    // ScrollSmoother can briefly render zero while rebuilding its pinned sections.
    // The browser still holds the current destination. Sample again after layout.
    const target = window.portfolioScroll?.targetScroll ?? y;
    if (!document.hidden && lastActive && y === 0 && target > 1 && target + innerHeight > sectionTop + 1 && target < sectionTop + sectionHeight) {
      schedule();
      return;
    }
    const localScroll = Math.max(0, Math.min(y - sectionTop, sectionHeight - innerHeight));
    const active = !document.hidden && y + innerHeight > sectionTop + 1 && y < sectionTop + sectionHeight - 1;
    const transformed = window.portfolioScroll?.transformed;
    viewport.style.position = transformed ? 'relative' : 'sticky';
    viewport.style.transform = transformed ? `translate3d(0,${localScroll}px,0)` : '';
    if (!section.hasAttribute('data-vessel-live')) {
      const outside = !active || localScroll >= previewFront + innerHeight;
      section.toggleAttribute('data-preview-outside', outside);
      preview.inert = outside;
      if (!outside && previewTravel !== localScroll) {
        previewTravel = localScroll;
        preview.style.transform = localScroll ? `translate3d(0,${-localScroll}px,0)` : '';
      }
    }
    if (!ready) return;
    const lightInk = section.dataset.exitTone === 'light';
    if (localScroll === lastScroll && active === lastActive && lightInk === lastLightInk) return;
    lastScroll = localScroll;
    lastActive = active;
    lastLightInk = lightInk;
    // Same-origin visual position is applied in this frame, without a message/RAF round trip.
    iframe.contentWindow.applyPortfolioScroll?.({scroll:localScroll,active,lightInk});
  };
  const schedule = () => { if (!scheduled) scheduled = requestAnimationFrame(sync); };
  const resize = () => { boundsDirty = true; schedule(); };
  const enterVisualDesign = () => {
    if (!designJumpPending || (!Number.isFinite(vesselFront) && !(previewImage.complete && previewImage.naturalWidth))) return;
    designJumpPending = false;
    if (location.hash !== '#poster') return;
    sync();
    const top = sectionTop + (Number.isFinite(vesselFront) ? vesselFront : previewFront);
    if (window.portfolioScroll) window.portfolioScroll.scrollTo(top, {immediate:true, force:true});
    else window.scrollTo({top, behavior:'instant'});
    sync();
  };
  const receive = event => {
    const data = event.data;
    if (event.source !== iframe.contentWindow || event.origin !== location.origin || data?.type !== 'visual') return;
    if (data.action === 'play-edit') {
      const work = iframe.contentWindow.editShowcaseWorks?.find(item => item.id === data.id);
      if (work) openGallery(work.id, 0, work);
      return;
    }
    if (data.action === 'open-video-stats') { videoPerformance.open(); return; }
    if (Number.isFinite(data.height) && data.height >= innerHeight && data.height < 100000 && section.style.height !== data.height + 'px') {
      const previousHeight = section.offsetHeight;
      const previousTarget = window.portfolioScroll?.targetScroll ?? scrollY;
      const sectionEnd = section.getBoundingClientRect().bottom + position();
      const followingContentInView = previousTarget + innerHeight > sectionEnd;
      section.style.height = `${data.height}px`;
      window.portfolioScroll?.dimensions.resize();
      // Preserve the visible start of AI Works even when the viewport straddles the boundary.
      if (followingContentInView) {
        const top = previousTarget + data.height - previousHeight;
        if (window.portfolioScroll) window.portfolioScroll.scrollTo(top, {immediate:true,force:true});
        else window.scrollTo({top,behavior:'instant'});
      }
      boundsDirty = true;
    }
    if (data.ready) { ready = true; lastScroll = NaN; section.setAttribute('data-embed-document', ''); }
    if (Number.isFinite(data.vesselFront)) {
      vesselFront = data.vesselFront;
      if (!section.hasAttribute('data-vessel-live') && !handoff) {
        // Apply the current scroll to the real scene before revealing its first painted frame.
        handoff = requestAnimationFrame(() => {
          sync();
          handoff = requestAnimationFrame(() => {
            handoff = 0;
            preview.inert = true;
            section.setAttribute('data-vessel-live', '');
          });
        });
      }
    }
    enterVisualDesign();
    // Correct source intro resets, without echoing every acknowledged scroll back.
    if (Number.isFinite(data.scroll) && Math.abs(data.scroll - lastScroll) > 1) lastScroll = NaN;
    if (Number.isFinite(data.delta)) {
      const scroll = window.portfolioScroll;
      if (scroll) scroll.scrollTo((data.input === 'wheel' ? scroll.targetScroll : position()) + data.delta, {immediate:data.input !== 'wheel'});
      else window.scrollBy({top:data.delta,behavior:'instant'});
    }
    if (Number.isFinite(data.jump)) {
      const top = section.getBoundingClientRect().top + position() + data.jump;
      if (window.portfolioScroll) window.portfolioScroll.scrollTo(top, {immediate:true});
      else window.scrollTo({top,behavior:'instant'});
    }
    if (data.contact) {
      if (window.portfolioScroll) window.portfolioScroll.scrollTo('#contact');
      else document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'});
    }
    schedule();
  };
  let warmTimer = 0;
  const gallery = document.querySelector('[data-uiux-infinite-menu]');
  const load = () => {
    if (!iframe.getAttribute('src')) {
      previewSource.srcset = previewSource.dataset.srcset;
      previewImage.src = previewImage.dataset.src;
      iframe.src = iframe.dataset.src;
      resize();
      cancelPreload();
      galleryApproach.disconnect();
      clearTimeout(warmTimer);
    }
  };
  const requestVisualDesign = () => {
    designJumpPending = true;
    load();
    enterVisualDesign();
  };
  const cancelPreload = preloadOnApproach(section, '1200px 0px', load);
  // Warm the next scene during a pause in Motion, once the gallery has finished loading.
  const warmWhileReading = () => {
    if (window.portfolioScroll?.isIdle && !window.portfolioScroll.isStopped && !document.hidden &&
        ['ready','fallback'].includes(gallery.dataset.uiuxMenuState) && !gallery.classList.contains('is-moving')) load();
    else warmTimer = setTimeout(warmWhileReading, 450);
  };
  const galleryApproach = new IntersectionObserver(([entry]) => {
    clearTimeout(warmTimer);
    if (entry.isIntersecting) warmTimer = setTimeout(warmWhileReading, 450);
  });
  if (gallery && !navigator.connection?.saveData) galleryApproach.observe(document.getElementById('motion') || gallery);
  // Warm the embed on approach or navigation intent, even if the visitor jumps from the hero.
  const menuLink = document.querySelector('[data-work-index] a[href="#poster"]');
  menuLink?.addEventListener('pointerenter', load, {once:true});
  menuLink?.addEventListener('focus', load, {once:true});
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(section.parentElement);
  previewImage.addEventListener('load', enterVisualDesign);
  previewButton.addEventListener('click', videoPerformance.open);
  section.addEventListener('open-visual-design', requestVisualDesign);
  section.addEventListener('close-video-stats', videoPerformance.close);
  addEventListener('message', receive);
  addEventListener('portfolio-scroll', sync);
  // A refresh can restore the outer scroll position without a final scroll event.
  window.ScrollTrigger?.addEventListener('refresh', resize);
  addEventListener('resize', resize);
  motionPreference.addEventListener('change', resize);
  document.addEventListener('visibilitychange', sync);
  return () => {
    videoPerformance.destroy();
    previewImage.removeEventListener('load', enterVisualDesign);
    previewButton.removeEventListener('click', videoPerformance.open);
    cancelAnimationFrame(handoff);
    menuLink?.removeEventListener('pointerenter', load);
    menuLink?.removeEventListener('focus', load);
    galleryApproach.disconnect(); clearTimeout(warmTimer);
    cancelPreload(); resizeObserver.disconnect(); cancelAnimationFrame(scheduled);
    removeEventListener('message', receive); removeEventListener('portfolio-scroll', sync); removeEventListener('resize', resize);
    window.ScrollTrigger?.removeEventListener('refresh', resize);
    document.removeEventListener('visibilitychange', sync);
    section.removeEventListener('open-visual-design', requestVisualDesign);
    section.removeEventListener('close-video-stats', videoPerformance.close);
    motionPreference.removeEventListener('change', resize);
  };
};
