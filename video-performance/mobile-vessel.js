const version = new URL(import.meta.url).search;
function media(name) {
  const url = new URL('./media/' + name, import.meta.url);
  url.search = version;
  return url.href;
}

function fillLabelReader(reader) {
  const still = document.createElement('img');
  still.src = media('vessel-sides.webp');
  still.loading = 'lazy';
  still.width = 900;
  still.height = 1024;
  still.alt = 'The bottle turned to show the video categories and editing philosophy.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Read label';
  details.append(summary);
  const copy = window.videoVesselSideCopy;
  const heading = text => {
    const h = document.createElement('h3');
    h.textContent = text;
    details.append(h);
  };
  const paragraph = text => {
    const p = document.createElement('p');
    p.textContent = text;
    details.append(p);
  };
  for (const category of copy.categories) {
    heading(category.title);
    paragraph(category.lines.join(' '));
  }
  heading(copy.author[0]);
  paragraph(copy.author.slice(1).join(' / '));
  paragraph(copy.paragraph.join(' '));
  heading(copy.philosophyTitle);
  paragraph(copy.philosophy.join(' '));
  reader.append(still, details);
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const saveData = navigator.connection?.saveData;
// The first lossless frame is small enough to warm while the embed hydrates.
// WebKit needs the movie itself to be mounted before assigning its source.
let opening;
if (!reduced.matches && !saveData) {
  opening = new Image();
  opening.fetchPriority = 'high';
  opening.src = media('turn/1.webp');
}

export function mountMobileVessel(artwork) {
  const stage = artwork.closest('.building_section');
  const mask = artwork.parentElement;
  const button = artwork.querySelector('.video-mobile-entry');
  const reader = stage.closest('.main.m1').nextElementSibling;
  fillLabelReader(reader);
  const events = new AbortController();
  const options = { signal: events.signal };
  const video = document.createElement('video');
  video.defaultMuted = video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.className = 'video-mobile-turn';
  video.setAttribute('aria-hidden', 'true');
  let canSeek = false;
  let requested = false;
  let nearby = false;
  let scheduled = 0;
  let anchors;
  let activeFrame = -1;
  let target = 0;
  let stallTimer = 0;
  let waiting = false;
  let restTimer = 0;
  let speed = 0;
  let lastTravel = 0;
  let movedAt = 0;
  const buffered = new Map();
  let decoding = 0;
  let unavailable = false;
  let fallbackStill;
  function clearStallTimer() {
    clearTimeout(stallTimer);
    stallTimer = 0;
    waiting = false;
  }
  function showFront() {
    clearStallTimer();
    target = 0;
    if (!unavailable && !video.seeking && anchors && video.readyState >= video.HAVE_METADATA &&
        video.currentTime * anchors.fps >= 1) video.currentTime = 0;
    if (activeFrame < 0) return;
    video.classList.remove('has-frame');
    if (fallbackStill) fallbackStill.hidden = true;
    activeFrame = -1;
    button.style.removeProperty('left');
    button.style.removeProperty('top');
    button.style.removeProperty('width');
    button.style.removeProperty('height');
    button.hidden = false;
  }
  function placeButton(index) {
    activeFrame = index;
    const point = anchors.frames[index];
    button.style.left = (point.x * 100) + '%';
    button.style.top = (point.y * 100) + '%';
    if (Number.isFinite(point.width)) button.style.width = 'max(44px, ' + (point.width * 100) + '%)';
    if (Number.isFinite(point.height)) button.style.height = 'max(44px, ' + (point.height * 100) + '%)';
    button.hidden = !point.visible;
  }
  // Decode a bounded window in parallel. A late frame never controls the playhead.
  function requestImage(index) {
    if (index < 1 || index >= anchors.frames.length || decoding >= 6) return;
    const prior = buffered.get(index);
    if (prior && (prior.pending || prior.ready || prior.retried || index !== target)) return;
    const image = index === 1 && opening ? opening : new Image();
    if (image === opening) opening = null;
    image.className = 'video-mobile-turn-still';
    image.alt = '';
    const item = { image, ready: false, pending: true, retried: !!prior };
    buffered.set(index, item);
    decoding++;
    if (!speed && index === target) image.fetchPriority = 'high';
    if (!image.src) image.src = media('turn/' + index + '.webp');
    image.decode().then(() => { item.ready = true; }, () => {
      item.ready = image.complete && image.naturalWidth > 0;
    }).finally(() => {
      item.pending = false;
      decoding--;
      schedule();
    });
  }
  function showStill(ahead, needFrames) {
    if (target === activeFrame) return;
    const direction = Math.sign(target - activeFrame);
    let best = activeFrame;
    for (const [index, item] of buffered) {
      if (item.ready && (index - best) * (target - index) >= 0) best = index;
    }
    if (best > 0 && best !== activeFrame && (best === target || direction * speed >= 0)) {
      const { image } = buffered.get(best);
      video.classList.remove('has-frame');
      if (fallbackStill) fallbackStill.replaceWith(image);
      else artwork.insertBefore(image, button);
      fallbackStill = image;
      image.hidden = false;
      placeButton(best);
    }

    if (!needFrames) return;
    // Keep speculative requests out of the movie's way. When motion stops,
    // the exact frame can use the last free slot even during a direction change.
    if (!speed || saveData) requestImage(target);
    else if (decoding < (unavailable ? 5 : 2)) {
      requestImage(ahead);
      if (unavailable || !video.buffered.length) requestImage(target);
      if (unavailable && Math.abs(ahead - target) <= 3) {
        for (let i = 1; i <= 3; i++) requestImage(target + direction * i);
      }
    }
    for (const [key, item] of buffered) {
      if (buffered.size <= 10) break;
      if (key !== target && key !== activeFrame && !item.pending) buffered.delete(key);
    }
  }
  function frameAt(travel, distance) {
    const last = anchors.frames.length - 1;
    const intro = anchors.introEndFrame;
    const introTravel = Math.max(1, distance - 3000);
    if (!Number.isInteger(intro) || intro <= 0 || intro >= last) return Math.round(last * travel / distance);
    return Math.round(travel <= introTravel
      ? intro * travel / introTravel
      : intro + (last - intro) * (travel - introTravel) / 3000);
  }
  function update() {
    scheduled = 0;
    if (reduced.matches || !nearby || !anchors) return;
    const stop = parseFloat(getComputedStyle(mask).top);
    if (!Number.isFinite(stop)) return;
    const distance = Math.max(1, stage.offsetHeight - mask.offsetHeight);
    const travel = Math.min(distance, Math.max(0, stop - stage.getBoundingClientRect().top));
    const now = performance.now();
    const elapsed = now - movedAt;
    if (elapsed > 60) speed = 0;
    if (travel !== lastTravel) {
      speed = elapsed > 0 && elapsed < 100 ? (travel - lastTravel) / elapsed : 0;
      clearTimeout(restTimer);
      restTimer = 0;
      lastTravel = travel;
      movedAt = now;
    }
    target = frameAt(travel, distance);
    if (!target) return showFront();
    let behind = false;
    if (!unavailable) {
      const frame = Math.min(anchors.frames.length - 1, Math.floor(video.currentTime * anchors.fps));
      if (!video.seeking && video.readyState >= video.HAVE_CURRENT_DATA) {
        if (frame > 0 && (frame === target || (frame - activeFrame) * (target - frame) > 0)) {
          if (fallbackStill) fallbackStill.hidden = true;
          video.classList.add('has-frame');
          if (frame !== activeFrame) placeButton(frame);
          clearStallTimer();
          if (frame === target) {
            if (canSeek && video.readyState === video.HAVE_ENOUGH_DATA && buffered.size) {
              buffered.clear();
              fallbackStill?.remove();
              fallbackStill = null;
            }
            return;
          }
        }
      }
      if (!waiting && !stallTimer) {
        stallTimer = setTimeout(() => { waiting = true; schedule(); }, 100);
      }
      if (!video.seeking && video.readyState >= video.HAVE_METADATA) {
        let next = target;
        const ranges = video.buffered;
        // Keep the download sequential on a fast flick. WebKit can have
        // playable data but report an empty TimeRanges even after canplay.
        if (video.networkState === video.NETWORK_LOADING) {
          if (ranges.length === 1 && ranges.start(0) === 0 && ranges.end(0) < video.duration - .001) {
            const end = Math.floor(ranges.end(0) * anchors.fps);
            const margin = Math.min(5, Math.max(1, Math.ceil(end * .08)));
            next = Math.min(target, Math.max(0, end - margin));
          } else if (!canSeek && !ranges.length && video.readyState > video.HAVE_METADATA) {
            next = 0;
          }
        }
        behind = next < target;
        if (next && next !== frame && (next === target || (next > frame && next > activeFrame))) {
          video.currentTime = (next + .25) / anchors.fps;
        }
      }
    }
    const cold = !canSeek && !video.buffered.length;
    const needFrames = unavailable || waiting || (!saveData && (cold || (behind && !speed)));
    if (speed && !restTimer && (needFrames || behind || video.seeking)) {
      restTimer = setTimeout(() => {
        if (!nearby || reduced.matches || activeFrame === target || !target) return;
        speed = 0;
        if (!saveData) requestImage(target);
        schedule();
      }, 65);
    }
    if (needFrames || (buffered.size && activeFrame !== target)) {
      const ahead = Math.max(0, Math.min(distance, travel + speed * 165));
      showStill(frameAt(ahead, distance), needFrames);
    }
  }
  function schedule() {
    if (nearby && !scheduled && !reduced.matches) scheduled = requestAnimationFrame(update);
  }
  function releaseMedia() {
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }
  function warmImages() {
    if (!anchors || target || reduced.matches || saveData || !nearby) return;
    if (unavailable) [1, 4, 9, 16, 23, 30].forEach(requestImage);
    else if (opening) requestImage(1);
  }
  function prepare() {
    if (requested || reduced.matches || (!nearby && saveData)) return;
    requested = true;
    artwork.insertBefore(video, button);
    video.src = media('vessel-turn.mp4');
    fetch(media('vessel-anchors.json'), options).then(response => {
      if (!response.ok) throw new Error('Missing vessel projection');
      return response.json();
    }).then(data => { anchors = data; warmImages(); schedule(); }).catch(() => {
      if (events.signal.aborted) return;
      releaseMedia();
      reader.classList.add('is-static');
    });
  }
  function fallback() {
    if (events.signal.aborted || unavailable) return;
    unavailable = true;
    clearStallTimer();
    releaseMedia();
    if (video.classList.contains('has-frame')) showFront();
    canSeek = false;
    warmImages();
    schedule();
  }
  function sync() {
    if (scheduled) cancelAnimationFrame(scheduled);
    update();
  }
  video.addEventListener('loadedmetadata', schedule, options);
  video.addEventListener('canplaythrough', () => { canSeek = true; schedule(); }, options);
  video.addEventListener('progress', schedule, options);
  video.addEventListener('suspend', schedule, options);
  video.addEventListener('loadeddata', schedule, options);
  video.addEventListener('seeked', () => { canSeek = true; sync(); }, options);
  video.addEventListener('error', fallback, options);
  addEventListener('scroll', sync, { ...options, passive: true });
  addEventListener('resize', schedule, options);
  reduced.addEventListener('change', () => {
    reader.classList.toggle('is-static', reduced.matches);
    if (reduced.matches) showFront();
    else { prepare(); schedule(); }
  }, options);
  reader.classList.toggle('is-static', reduced.matches);
  prepare();
  const proximity = new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    if (nearby) { prepare(); warmImages(); schedule(); }
    else {
      clearStallTimer();
      clearTimeout(restTimer);
      speed = 0;
    }
  }, { rootMargin: '140px 0px' });
  proximity.observe(stage);
  const resize = new ResizeObserver(schedule);
  resize.observe(artwork);
  return () => {
    events.abort();
    clearTimeout(restTimer);
    nearby = false;
    buffered.clear();
    proximity.disconnect();
    resize.disconnect();
    cancelAnimationFrame(scheduled);
    releaseMedia();
    video.remove();
    fallbackStill?.remove();
    reader.replaceChildren();
    reader.classList.remove('is-static');
    showFront();
  };
}
