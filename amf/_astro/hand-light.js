// The receiving hand sits just below the animated dial. Track the light in
// camera space so it stays within reach as the composition changes size.
export function createHandLight(direction) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const passive = {passive:true, signal:events.signal};
  let x = 0, y = 0, tracking = false, touchUntil = 0, orbit = 0;
  function follow(event) {
    if (event.isPrimary === false) return;
    x = event.clientX;
    y = event.clientY;
    tracking = true;
    touchUntil = 0;
  }
  function release() { tracking = false; touchUntil = 0; }
  window.addEventListener('pointermove', follow, passive);
  window.addEventListener('pointerdown', follow, passive);
  window.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') touchUntil = performance.now() + 850;
  }, passive);
  window.addEventListener('pointercancel', release, passive);
  window.addEventListener('pointerout', event => {
    if (!event.relatedTarget && !touchUntil) release();
  }, passive);
  window.addEventListener('blur', release, passive);
  window.addEventListener('pagehide', event => {
    release();
    if (!event.persisted) events.abort();
  }, passive);

  direction.set(-.56,.67,0);
  return function update(dt, dialCenter) {
    if (reduced.matches) { direction.set(-.56,.67,0); return; }
    if (touchUntil && performance.now() >= touchUntil) release();
    const step = Math.min(Math.max(dt,0),.1);
    const radius = Math.min(innerWidth,innerHeight) * .27;
    const cx = (.5 + dialCenter.x * .5) * innerWidth;
    const cy = (.5 - dialCenter.y * .5) * innerHeight + radius * .70;
    const dx = (x-cx)/radius, dy = (cy-y)/radius;
    // At the edge of the display the light eases back to the studio sweep.
    // A pointer parked over navigation does not pin the hand in grazing light.
    const reach = tracking ? Math.min(1,Math.max(0,(1.95-Math.hypot(dx,dy))/.55)) : 0;
    if (reach < 1) {
      orbit = (orbit + step * 2*Math.PI/10) % (2*Math.PI);
    }
    const mix = reach*reach*(3-2*reach);
    const aimX = -.56*Math.cos(orbit)*(1-mix) + Math.tanh(dx)*mix;
    const aimY = (.67+.25*Math.sin(orbit))*(1-mix) + Math.tanh(dy)*mix;
    const smoothing = 1-Math.exp(-step*8);
    direction.x += (aimX-direction.x) * smoothing;
    direction.y += (aimY-direction.y) * smoothing;
    direction.z += (1-direction.z) * smoothing;
  };
}
