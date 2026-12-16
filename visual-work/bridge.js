(() => {
  if (parent !== window) window.visualActive = false;
  // The video and WebGL chapters mount different renderers on either side of this breakpoint.
  matchMedia('(max-width: 900px)').addEventListener('change', () => location.reload());
  const base = new URL('./', document.currentScript.src);
  const local = path => new URL(path, base).href;
  window.visualAsset = source => {
    const url = new URL(source, document.baseURI);
    if (url.origin !== location.origin) return source;
    if (url.pathname.endsWith('/_next/image') && url.searchParams.has('url')) {
      return window.visualAsset(url.searchParams.get('url'));
    }
    if (/^\/(?:img|fonts|three|_next)\//.test(url.pathname)) {
      return local(url.pathname.slice(1) + url.search + url.hash);
    }
    return url.href;
  };
  const notify = data => { if (parent !== window) parent.postMessage({type:'visual', ...data}, location.origin); };
  // Warm offscreen scenes after the visible gallery's first frame and entrance finish.
  window.visualCanWarm = () => {
    if (parent === window) return true;
    if (!parent.portfolioScroll?.isIdle) return false;
    const gallery = parent.document.querySelector('[data-uiux-infinite-menu]');
    if (!gallery) return true;
    if (gallery.dataset.uiuxMenuState === 'loading' || gallery.classList.contains('is-moving')) return false;
    return !gallery.closest('#uiux').getAnimations({subtree:true}).some(animation =>
      animation.playState === 'running' && Number.isFinite(animation.effect?.getTiming().iterations));
  };
  // The source resets scroll after its 3D intro loads; the portfolio owns the position.
  let expectedScroll = 0, syncHeader;
  // Measure the text, not the full-width heading. Scroll updates only affect labels in its path.
  function guardIntro(copy, row) {
    const text = document.createRange();
    text.selectNodeContents(copy);
    const measure = () => {
      const bounds = text.getBoundingClientRect();
      const origin = copy.closest('#smooth-content').getBoundingClientRect().top;
      const start = bounds.top - origin - row.offsetTop - row.offsetHeight;
      const end = bounds.bottom - origin - row.offsetTop;
      const labels = [...row.querySelectorAll('.company_info')].filter(label => {
        label.style.opacity = '';
        const box = label.getBoundingClientRect();
        return box.left < bounds.right + 8 && box.right > bounds.left - 8;
      });
      let last;
      syncHeader = scroll => {
        const gap = Math.max(start - scroll, scroll - end);
        const opacity = gap >= 12 ? '' : String(Math.max(0, (gap - 2) / 10));
        if (opacity === last) return;
        last = opacity;
        for (const label of labels) label.style.opacity = opacity;
      };
      syncHeader(expectedScroll);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    observer.observe(row);
    // The intro's vh padding can move it without resizing either text box.
    addEventListener('resize', measure);
    document.fonts.ready.then(measure);
  }
  addEventListener('scroll', () => { if (Math.abs(scrollY - expectedScroll) > 1) notify({scroll:scrollY}); }, {passive:true});
  let lastHeight = 0, lastVesselFront;
  const reportHeight = () => {
    const content = document.querySelector('#smooth-content');
    const stage = content?.querySelector('.main.m1 .building_section');
    if (!stage) return;
    let vesselFront;
    if (innerWidth > 900) {
      // Wait for the gallery pin before measuring the embedded page height.
      if (!content.querySelector('.main.m2')?.parentElement.classList.contains('pin-spacer')) return;
      if (window.visualVessel?.firstFrameReady) vesselFront = Number(stage.dataset.frontTravel);
    } else {
      const mask = stage.querySelector('.bs_mask');
      if (!mask) return;
      const stickyTop = parseFloat(getComputedStyle(mask).top);
      // At this position the front is fully revealed and the first turn frame is still at rest.
      const top = Number.isFinite(stickyTop) ? stickyTop : (innerHeight - mask.offsetHeight) / 2;
      if (stage.querySelector('.video-mobile-vessel img')?.complete) {
        vesselFront = Math.max(0, Math.round(scrollY + stage.getBoundingClientRect().top - top));
      }
    }
    const height = Math.max(content.clientHeight, innerHeight);
    if (height !== lastHeight || vesselFront !== lastVesselFront) {
      lastHeight = height;
      lastVesselFront = vesselFront;
      notify({height, vesselFront});
    }
  };
  window.applyPortfolioScroll = data => {
    // The captured renderer checks this flag before drawing its two 3D scenes.
    // Reset fluid input only when the embedded scene returns to view.
    if (typeof data.active === 'boolean') {
      const resumed = data.active && window.visualActive === false;
      window.visualActive = data.active;
      if (resumed && Number.isFinite(data.scroll)) window.visualVessel?.sync?.(data.scroll);
    }
    if (typeof data.lightInk === 'boolean') document.documentElement.classList.toggle('portfolio-light-ink', data.lightInk);
    if (Number.isFinite(data.scroll)) {
      expectedScroll = data.scroll;
      syncHeader?.(expectedScroll);
      if (window.visualSmoother) window.visualSmoother.scrollTop(data.scroll);
      else window.scrollTo({top:data.scroll,behavior:'instant'});
    }
  };
  addEventListener('message', event => {
    if (event.source !== parent || event.origin !== location.origin || event.data?.type !== 'portfolio-visual') return;
    window.applyPortfolioScroll(event.data);
  });
  if (parent !== window) {
    if (CSS.supports('overflow', 'clip') && CSS.supports('overscroll-behavior', 'auto')) {
      // The host owns scrolling. Native chaining preserves wheel scaling and touch momentum.
      document.documentElement.classList.add('portfolio-scroll-chain');
    } else {
      addEventListener('wheel', event => {
        if (event.ctrlKey || event.shiftKey) return;
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
        event.preventDefault();
        notify({delta: event.deltaY * unit, input: 'wheel'});
      }, {passive:false, capture:true});
      let touchY = null;
      addEventListener('touchstart', event => {
        touchY = event.touches.length === 1 ? event.touches[0].clientY : null;
      }, {passive:true});
      addEventListener('touchmove', event => {
        if (touchY === null || event.touches.length !== 1) return;
        const y = event.touches[0].clientY;
        event.preventDefault();
        notify({delta: touchY - y, input: 'touch'});
        touchY = y;
      }, {passive:false});
      const endTouch = () => { touchY = null; };
      addEventListener('touchend', endTouch);
      addEventListener('touchcancel', endTouch);
    }
  }
  addEventListener('keydown',event=>{
    if(parent===window || event.composedPath().some(node => node.matches?.('input,textarea,select,button,a,[role=button],[contenteditable=true]')))return;
    const delta={ArrowDown:60,ArrowUp:-60,PageDown:innerHeight*.85,PageUp:-innerHeight*.85,' ':innerHeight*.85}[event.key];
    if(delta){event.preventDefault();notify({delta:event.shiftKey&&event.key===' '?-delta:delta,input:'key'});}
  });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-video-performance]')) { event.preventDefault(); notify({action:'open-video-stats'}); return; }
    const link=event.target.closest('a'), project=event.target.closest('.dice_item,.project_item,.pr_item');
    if(!link&&!project)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(link?.classList.contains('m1'))notify({jump:0});
    else if(link?.classList.contains('m2'))notify({jump:innerWidth<900?Math.max(0,lastHeight-innerHeight*2):innerHeight*6.5});
    else if(link?.classList.contains('m3'))notify({contact:true});
  }, true);
  addEventListener('DOMContentLoaded',()=>{
    const intro = document.querySelector('.main.m1');
    const copy = intro?.querySelector('.intro_copy');
    const row = document.querySelector('header.portfolio-header .company_info_items');
    if (parent !== window && innerWidth > 900 && copy && row) guardIntro(copy, row);
    // A delayed entrance tween can finish after the user has left the bottle.
    const cue = document.querySelector('.scroll_down_info');
    if (intro && cue) new IntersectionObserver(([entry]) => {
      cue.style.visibility = entry.isIntersecting ? '' : 'hidden';
    }, {rootMargin: '-1px 0px 0px'}).observe(intro);
    const onFrontImage = event => {
      if (event.target.matches?.('.video-mobile-vessel img:first-of-type')) reportHeight();
    };
    document.addEventListener('load', onFrontImage, true);
    document.addEventListener('error', onFrontImage, true);
    new ResizeObserver(reportHeight).observe(document.body);
    addEventListener('resize', reportHeight);
    addEventListener('vessel-first-frame', reportHeight, {once:true});
    reportHeight();
    notify({ready:true});
  });
})();
