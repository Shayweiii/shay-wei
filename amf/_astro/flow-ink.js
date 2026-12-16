// A silent texture for the original letter geometry. Keep the GL outline,
// pointer paint and iris on their original clock, independent of media readiness.
export function createRhythmInk(Texture, LinearFilter, uniforms) {
  const poster = new Image();
  const video = document.createElement("video");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, requested = false, lastTime = -1;
  const still = new Texture(poster);
  const moving = new Texture(video);
  moving.isVideoTexture = true;
  moving.generateMipmaps = false;
  moving.minFilter = LinearFilter;
  moving.update = () => {
    if (video.readyState >= 2 && video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      moving.needsUpdate = true;
    }
  };
  const ink = uniforms.u_rhythmInk = {value:null};
  const ready = uniforms.u_inkReady = {value:0};
  function select() {
    const playing = requested && video.readyState >= 2 && !video.paused;
    ink.value = playing ? moving : poster.naturalWidth ? still : null;
    ready.value = ink.value ? 1 : 0;
  }
  poster.onload = () => { still.needsUpdate = true; select(); };
  poster.src = new URL("../assets/rhythm-ink.webp",import.meta.url).href;
  video.muted = video.defaultMuted = video.playsInline = video.loop = true;
  video.disablePictureInPicture = true;
  video.addEventListener("playing",select);
  video.addEventListener("pause",select);
  video.addEventListener("error",select);
  function sync() {
    requested = visible && !document.hidden && !motion.matches && !navigator.connection?.saveData;
    if (requested) {
      if (!video.src) video.src = new URL("../assets/rhythm-ink.mp4",import.meta.url).href;
      video.play().catch(select);
    } else video.pause();
    select();
  }
  document.addEventListener("visibilitychange",sync);
  motion.addEventListener("change",sync);
  return next => {
    if (next === visible) return;
    visible = next;
    sync();
  };
}
