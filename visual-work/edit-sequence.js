(() => {
  const clamp = value => Math.max(0, Math.min(1, value));
  function bind(scene) {
    const lane = scene.closest('.row_section.rs4');
    const cues = scene.querySelectorAll('[data-edit-cue]');
    if (!lane || !cues.length) return false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const vertical = matchMedia('(max-width: 900px)');
    const root = document.documentElement;

    let previousProgress = -1;
    let previousReduced;
    let previousHold = -1;
    let frame = 0;
    let near = false;

    function render() {
      frame = 0;
      const bounds = lane.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      // The original 3D canvas sits above this row. Let the opaque poster cover it
      // across just the on-screen part of its lane, including on a fast scroll.
      let clip = '';
      if (!vertical.matches && bounds.top < 1 && bounds.bottom >= innerHeight - 1 &&
          bounds.left < innerWidth && bounds.right > 0) {
        clip = bounds.left > 0
          ? 'inset(0 ' + Math.max(0, innerWidth - bounds.left).toFixed(1) + 'px 0 0)'
          : 'inset(0 0 0 ' + Math.min(innerWidth, bounds.right).toFixed(1) + 'px)';
      }
      if (root.style.getPropertyValue('--edit-poster-clip') !== clip) {
        root.style.setProperty('--edit-poster-clip', clip);
      }
      let hold = 0;
      let progress;
      if (vertical.matches) {
        const start = innerHeight - Math.min(bounds.height * 0.25, innerHeight * 0.25);
        const end = innerHeight * 0.17;
        progress = clamp((start - bounds.top) / (start - end));
      } else {
        // The track still moves while the artwork stays centered inside its wider lane.
        const room = Math.max(0, bounds.width - scene.offsetWidth);
        hold = Math.min(room, Math.max(0, -bounds.left));
        // Bring the title in as the poster enters. Keep the five photos for the full-width view.
        const lead = innerWidth * 0.68;
        const titleShare = 2 / cues.length;
        const entering = clamp((lead - bounds.left) / lead);
        const centered = room ? clamp(hold / (room * 0.85)) : entering;
        progress = entering * titleShare + centered * (1 - titleShare);
      }
      if (hold !== previousHold) {
        scene.style.setProperty('--hold-x', hold.toFixed(2) + 'px');
        previousHold = hold;
      }
      if (progress === previousProgress && previousReduced === reduced.matches) return;
      previousProgress = progress;
      previousReduced = reduced.matches;
      scene.style.setProperty('--progress', (progress * 100).toFixed(2) + '%');

      // Adjacent cuts briefly overlap; the last frame settles before the scene leaves.
      const overlap = 0.25;
      const position = progress * (cues.length + overlap);
      cues.forEach((cue, index) => {
        const t = clamp((position - index) / (1 + overlap));
        const eased = t * t * (3 - 2 * t);
        cue.style.setProperty('--cue', reduced.matches ? '1' : eased.toFixed(4));
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    // GSAP writes the desktop track's transform directly to each section. The
    // mobile smoother writes its transform to #smooth-content instead.
    const transforms = new MutationObserver(schedule);
    const content = scene.closest('#smooth-content');
    const nearViewport = new IntersectionObserver(entries => {
      const intersecting = entries[entries.length - 1].isIntersecting;
      if (near === intersecting) return;
      near = intersecting;
      if (near) {
        transforms.observe(lane, { attributes: true, attributeFilter: ['style'] });
        if (content) transforms.observe(content, { attributes: true, attributeFilter: ['style'] });
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
        reduced.addEventListener('change', schedule);
      } else {
        transforms.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        reduced.removeEventListener('change', schedule);
      }
      schedule();
    }, { rootMargin: '50%' });
    nearViewport.observe(lane);
    return true;
  }

  function mount() {
    const scene = document.querySelector('.edit-sequence');
    return scene && bind(scene);
  }
  if (!mount()) {
    const pending = new MutationObserver(() => {
      if (mount()) pending.disconnect();
    });
    pending.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
