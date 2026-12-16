(() => {
  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 900px)');

  function prepare() {
    const lane = document.querySelector('.row_section.rs5');
    const destination = document.querySelector('.main.m4');
    const title = lane?.querySelector('.section_title');
    const caption = lane?.querySelector('.pr_title');
    const opening = lane?.querySelector('.portrait-stage--opening');
    const photo = opening?.querySelector('.portrait-photo');
    const arriving = destination?.querySelector('.portrait-stage--destination');
    if (!arriving || !photo || !title || !caption) return;

    // Measure the original centered labels before applying their scroll offsets.
    lane.style.setProperty('--portrait-frame-width', arriving.clientWidth + 'px');
    const width = opening.clientWidth;
    const height = opening.clientHeight;
    const gutter = Math.min(40, width * .045);
    const titleTravel = gutter - title.offsetLeft;
    const captionTravel = lane.clientWidth - gutter - caption.offsetLeft - caption.offsetWidth;
    const centerX = lane.clientWidth - width / 2;
    const titleRight = title.offsetLeft + title.offsetWidth;
    const captionLeft = caption.offsetLeft;
    const labelHeight = Math.max(title.offsetHeight, caption.offsetHeight);
    const side = Math.min(width, height);
    // Measure the central original, which occupies half of the extended plate.
    // Read its actual displayed size so the hand crop also respects viewport gutters.
    const image = getComputedStyle(photo);
    const coreWidth = parseFloat(image.width) / 2;
    const handWidth = coreWidth * .26661;
    const handHeight = parseFloat(image.height) * .35418;
    const detailScale = Math.min(1, side / Math.max(handWidth, handHeight, 1));
    const detailWidth = handWidth * detailScale;
    const detailHeight = handHeight * detailScale;
    const diameter = Math.max(detailWidth, detailHeight, Math.min(width * (mobile.matches ? .71 : .40), height * .81));

    function draw(progress) {
      // Open onto the hands, hold that composition, then open the same
      // full-resolution picture through the original square and full stage.
      const makeRoom = ease(progress / .035);
      const showHands = ease((progress - .035) / .085);
      const square = ease((progress - .24) / .16);
      const expand = ease((progress - .47) / .53);
      const separate = ease(progress / .42);
      const squareWidth = detailWidth + (diameter - detailWidth) * square;
      const squareHeight = detailHeight + (diameter - detailHeight) * square;
      const apertureWidth = showHands * (squareWidth + (side - diameter) * expand)
        * (1 + (width / side - 1) * expand);
      const apertureHeight = showHands * (squareHeight + (side - diameter) * expand)
        * (1 + (height / side - 1) * expand);
      const clearance = (mobile.matches ? 12 : 18) * makeRoom;
      let titleX = titleTravel * separate;
      let captionX = captionTravel * separate;
      if (!mobile.matches && !reduced.matches) {
        // Keep each label outside the visible opening while it travels to its gutter.
        const halfOpening = apertureWidth / 2 + clearance;
        const roomLeft = (centerX - titleRight) * makeRoom - halfOpening;
        const roomRight = (centerX - captionLeft) * makeRoom + halfOpening;
        titleX = Math.max(titleTravel, Math.min(titleX, roomLeft));
        captionX = Math.min(captionTravel, Math.max(captionX, roomRight));
      }
      const labels = reduced.matches ? 1 - ease(progress / .22) : 1 - ease((progress - .49) / .26);
      lane.style.setProperty('--portrait-crop-x', (reduced.matches ? 0 : (width - apertureWidth) / 2).toFixed(2) + 'px');
      lane.style.setProperty('--portrait-crop-y', (reduced.matches ? 0 : (height - apertureHeight) / 2).toFixed(2) + 'px');
      lane.style.setProperty('--tableau-focus-amount', (reduced.matches ? 0 : 1 - expand).toFixed(5));
      lane.style.setProperty('--portrait-reveal', ease(progress / .40).toFixed(3));
      lane.style.setProperty('--portrait-label-opacity', labels.toFixed(3));
      lane.style.setProperty('--portrait-title-x', titleX.toFixed(2) + 'px');
      lane.style.setProperty('--portrait-caption-x', captionX.toFixed(2) + 'px');
      if (mobile.matches) {
        const travel = diameter / 2 + 24;
        const room = reduced.matches ? 0 : apertureHeight / 2 + labelHeight / 2 * makeRoom + clearance;
        const lift = Math.min(travel, Math.max(travel * separate, room));
        lane.style.setProperty('--portrait-title-y', -lift + 'px');
        lane.style.setProperty('--portrait-caption-y', lift + 'px');
      }
    }
    return { lane, destination, height, draw };
  }

  window.visualPortraitFlow = {
    attach(gsap, gallery, duration) {
      const stage = prepare();
      if (!stage) return;
      const { lane, destination } = stage;
      let { height, draw } = stage;
      const state = { value: 0 };
      draw(0);
      gallery.to(state, {duration, value: 1, ease: 'none', onUpdate: () => draw(state.value)}, 10);
      const coveringHeader = new Set();
      const checkHeader = entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) coveringHeader.add(entry.target);
          else coveringHeader.delete(entry.target);
        }
        document.documentElement.classList.toggle('portrait-light-header', coveringHeader.size > 0);
      };
      let headerBand;
      function observeHeader(){
        headerBand?.disconnect();
        coveringHeader.clear();
        headerBand = new IntersectionObserver(checkHeader, {rootMargin:'0px 0px -' + Math.max(0,height - 12) + 'px 0px'});
        for (const host of document.querySelectorAll('[data-portrait-stage]')) headerBand.observe(host);
      }
      observeHeader();
      // Keep the fixed 3D title canvas behind the portrait, films and closing footer.
      const portraitSections = new Set();
      const centerBand = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) portraitSections.add(entry.target);
          else portraitSections.delete(entry.target);
        }
        document.documentElement.classList.toggle('portrait-in-view', portraitSections.size > 0);
      }, {rootMargin: '0px -45%'});
      centerBand.observe(lane);
      centerBand.observe(destination);
      for (const section of document.querySelectorAll('.edit-showcase-shell, .contents_wrap footer')) {
        centerBand.observe(section);
      }

      // During the vertical handoff the two identically framed portraits meet at
      // the section boundary and stay registered to the viewport on both sides.
      const track = lane.parentElement;
      const tail = Math.max(0, track.getBoundingClientRect().bottom - lane.getBoundingClientRect().bottom);
      const handoff = gsap.timeline({scrollTrigger: {
        trigger: destination, start: 'top bottom+=' + tail, end: 'top top', scrub: true, invalidateOnRefresh:true
      }});
      handoff.fromTo(lane, {'--portrait-follow': '0px'}, {'--portrait-follow': () => (height + tail) + 'px', duration: height + tail, ease: 'none'}, 0);
      handoff.fromTo(destination, {'--portrait-arrival': () => -height + 'px'}, {'--portrait-arrival': '0px', duration: height, ease: 'none'}, tail);
      this.resize = () => {
        const next = prepare();
        if (!next) return;
        if (height !== next.height) {
          height = next.height;
          observeHeader();
        }
        draw = next.draw;
        draw(state.value);
      };
    }
  };

  function startMobile() {
    if (!mobile.matches) return;
    const lane = document.querySelector('.row_section.rs5');
    if (!lane) return;
    let stage;
    let frame = 0;
    function update() {
      frame = 0;
      stage ||= prepare();
      if (!stage) return;
      const { lane, destination, draw, height } = stage;
      const bounds = lane.getBoundingClientRect();
      const next = destination.getBoundingClientRect();
      const hold = Math.max(1, bounds.height - height);
      const followed = Math.min(bounds.height, Math.max(0, -bounds.top));
      const arrival = Math.min(height, Math.max(0, next.top));
      lane.style.setProperty('--portrait-follow', followed + 'px');
      destination.style.setProperty('--portrait-arrival', -arrival + 'px');
      draw(clamp((height * .12 - bounds.top) / (hold + height * .12)));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function resize() { stage = null; schedule(); }
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        stage = null;
        window.addEventListener('scroll', schedule, {passive: true});
        window.addEventListener('resize', resize, {passive: true});
        reduced.addEventListener('change', schedule);
      } else {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', resize);
        reduced.removeEventListener('change', schedule);
        if (!stage) return;
      }
      schedule();
    }, {rootMargin: '120% 0px'}).observe(lane);
  }
  function connectShowcase() {
    const chapter = document.querySelector('.edit-chapter');
    if (!chapter) return;
    const copy = chapter.querySelector('.edit-copy-frame');
    const shell = chapter.querySelector('.edit-showcase-shell');
    const works = shell.querySelector('[data-edit-showcase]');
    const outgoing = chapter.querySelector('.main.m4');
    const footer = chapter.nextElementSibling;
    // Both crops use viewport coordinates as the edge between the sections passes.
    function align() {
      // Measure both layers before the cards and copy update their transforms.
      const height = innerHeight;
      const bounds = chapter.getBoundingClientRect();
      const top = shell.getBoundingClientRect().top;
      const exit = Math.min(height, Math.max(0, -outgoing.getBoundingClientRect().top));
      works.syncEditScroll?.();
      copy.style.transform = 'translate3d(0,' + Math.max(0, -bounds.top) + 'px,0)';
      shell.style.setProperty('--showcase-offset', -top + 'px');
      outgoing.style.setProperty('--showcase-exit', exit + 'px');

      // Once the last poster clears the center, clip the registered image and copy
      // together. The tall slit closes in viewport space without scaling the art.
      const progress = reduced.matches ? 0 : clamp(1.88 - bounds.bottom / height);
      chapter.toggleAttribute('data-closing', progress > 0);
      // The footer starts at the chapter's lower edge. Hold its real canvas in
      // view behind the closing aperture until normal flow reaches that position.
      if (footer?.matches('footer')) {
        footer.style.transform = progress > 0 && bounds.bottom > 0
          ? 'translateY(' + (-bounds.bottom).toFixed(2) + 'px)' : '';
      }
      if (progress > 0 && progress < 1) {
        const closed = ease(progress);
        const insetY = height * .14 * closed;
        // Both layers end at the chapter's bottom. Leave the chapter itself
        // unclipped so its observer can wake the shutter on a reverse scroll.
        const distanceFromBottom = bounds.bottom - insetY;
        const bottomInset = Math.max(0, bounds.bottom - height + insetY);
        chapter.style.setProperty('--edit-shutter', 'inset(calc(100% - ' + distanceFromBottom.toFixed(2) + 'px) ' +
          (50 * closed).toFixed(3) + '% ' + bottomInset.toFixed(2) + 'px)');
      } else if (progress === 1) {
        chapter.style.setProperty('--edit-shutter', 'inset(0 50%)');
      }
    }
    const content = shell.closest('#smooth-content');
    const motion = new MutationObserver(align);
    reduced.addEventListener('change', align);
    new IntersectionObserver(([entry]) => {
      motion.disconnect();
      removeEventListener('scroll', align);
      removeEventListener('resize', align);
      if (entry.isIntersecting) {
        if (content) motion.observe(content, { attributes: true, attributeFilter: ['style'] });
        addEventListener('scroll', align, { passive: true });
        addEventListener('resize', align);
      }
      align();
    }, { rootMargin: '100% 0px' }).observe(chapter);
  }
  function start() {
    startMobile();
    connectShowcase();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
