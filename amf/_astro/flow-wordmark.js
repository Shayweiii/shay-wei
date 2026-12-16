// The scene supplies the reveal cue so the title runs on the same clock as the header.
export function createFlowWordmark(mark) {
  const poster = mark.querySelector("img");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let finished = false;
  let visible = false;
  let ready = false;
  let requested = false;
  let compact = false;
  let startTimeout;
  let stillTimeout;
  let video;
  let image;
  let cycle;
  let cyclePreload;
  const cycleURL = new URL("../assets/flow-title-cycle.webp", import.meta.url).href;

  function preloadCycle() {
    if (cyclePreload || finished || compact || document.hidden || reduced.matches || navigator.connection?.saveData) return;
    cyclePreload = document.createElement("link");
    cyclePreload.rel = "preload";
    cyclePreload.as = "image";
    cyclePreload.href = cycleURL;
    document.head.append(cyclePreload);
  }

  function syncCycle() {
    if (!visible || document.hidden || reduced.matches || navigator.connection?.saveData) {
      mark.classList.remove("is-looping");
      cycle?.remove();
      cycle = null;
      return;
    }
    if (!finished) {
      preloadCycle();
      return;
    }
    if (cycle) return;
    const next = new Image();
    cycle = next;
    next.alt = "";
    next.className = "flow-cycle";
    next.setAttribute("aria-hidden", "true");
    next.addEventListener("load", () => {
      if (cycle === next) mark.classList.add("is-looping");
    }, { once: true });
    next.addEventListener("error", () => next.remove(), { once: true });
    mark.append(next);
    next.src = cycleURL;
  }

  function showPoster() {
    mark.classList.toggle("has-poster", poster.complete && poster.naturalWidth > 0);
  }
  showPoster();
  poster.addEventListener("load", showPoster, { once: true });

  function finish() {
    finished = true;
    clearTimeout(startTimeout);
    clearTimeout(stillTimeout);
    mark.classList.remove("is-playing", "is-waiting");
    if (video) video.pause();
    if (image) image.remove();
    syncCycle();
  }

  function showMotion() {
    if (finished) return;
    clearTimeout(startTimeout);
    mark.classList.remove("is-waiting");
    mark.classList.add("is-playing");
  }

  function playWhenVisible() {
    syncCycle();
    if (finished || !visible || !ready || document.hidden || requested) return;
    requested = true;
    if (image) image.src = new URL("../assets/flow-title-motion.webp", import.meta.url).href;
    else video.play().catch(() => { if (requested) useImage(); });
  }

  function useImage() {
    if (finished || image) return;
    video.pause();
    video.remove();
    image = new Image();
    image.alt = "";
    image.className = "flow-motion";
    image.addEventListener("load", () => {
      if (finished) return;
      showMotion();
      stillTimeout = setTimeout(finish, 4750);
    }, { once: true });
    image.addEventListener("error", finish, { once: true });
    mark.append(image);
    ready = true;
    requested = false;
    playWhenVisible();
  }

  function prepareVideo() {
    video = document.createElement("video");
    mark.classList.add("is-waiting");
    if (!video.canPlayType('video/webm; codecs="vp9"')) {
      useImage();
      return;
    }
    video.className = "flow-motion";
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.tabIndex = -1;
    video.setAttribute("aria-hidden", "true");
    video.addEventListener("loadeddata", () => {
      // Some decoders accept VP9 but discard transparency and would show a black rectangle.
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return useImage();
      try {
        ctx.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1);
        if (ctx.getImageData(0, 0, 1, 1).data[3] > 8) return useImage();
      } catch {
        return useImage();
      }
      ready = true;
      playWhenVisible();
    }, { once: true });
    // Use the time before the scene reveal without competing with the opening film.
    video.addEventListener("progress", () => {
      if (!image && video.buffered.length === 1 && video.buffered.end(0) >= video.duration) preloadCycle();
    });
    video.addEventListener("playing", showMotion);
    video.addEventListener("ended", finish, { once: true });
    video.addEventListener("error", useImage, { once: true });
    mark.append(video);
    video.src = new URL("../assets/flow-title-motion.webm", import.meta.url).href;
    video.preload = "auto";
    video.load();
  }

  if (reduced.matches || navigator.connection?.saveData) finish();
  else prepareVideo();
  reduced.addEventListener("change", event => {
    if (event.matches) finish();
    else playWhenVisible();
  });
  document.addEventListener("visibilitychange", () => {
    syncCycle();
    if (document.hidden && requested && !finished) {
      if (image) return finish();
      requested = false;
      video.pause();
    } else playWhenVisible();
  });

  return function update(inHero, revealed) {
    if (compact !== !inHero) {
      compact = !inHero;
      mark.classList.toggle("is-compact", compact);
    }
    const nextVisible = inHero && revealed;
    if (nextVisible === visible) return;
    const wasVisible = visible;
    visible = nextVisible;
    if (wasVisible && !visible && !finished) finish();
    if (visible && !finished && !requested) {
      // Keep a legible title even if the film takes longer than the scene to load.
      startTimeout = setTimeout(() => mark.classList.remove("is-waiting"), 1600);
    }
    playWhenVisible();
  };
}

const fallback = document.querySelector("h1.flow-wordmark");
if (fallback) {
  const update = createFlowWordmark(fallback);
  const observer = new IntersectionObserver(entries => {
    update(true, entries[0].isIntersecting);
  });
  observer.observe(fallback);
}
