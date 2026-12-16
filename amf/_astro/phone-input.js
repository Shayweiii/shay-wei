import { phoneSize } from './phone-dimensions.js';

const artWidth = 393, artHeight = 852;

export function fromCanvas(canvas, x, y, inside) {
  const r = canvas.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const u = (x - r.left) / r.width, v = (y - r.top) / r.height;
  if (inside && (u < 0 || u > 1 || v < 0 || v > 1)) return null;
  return { x: u * artWidth, y: v * artHeight };
}

// Undo the vertex shader's zoom and intersect the view ray with the OLED plane.
// The mat, camera rotation, responsive framing and screen inset all affect its hit area.
export function projectedPhonePoint(mesh, camera, uniforms, canvas, screenY) {
  const near = mesh.position.clone(), far = mesh.position.clone();
  const { width, length, screenInset, radius } = phoneSize;
  const halfW = width / 2 - screenInset, halfH = length / 2 - screenInset;
  const corner = radius - screenInset;
  return (x, y, inside) => {
    const r = canvas.getBoundingClientRect(), zoom = uniforms.u_zoom.value;
    if (!r.width || !r.height || zoom <= 0) return null;
    const center = uniforms.u_zoomCenter.value;
    const nx = center.x + ((x - r.left) / r.width * 2 - 1 - center.x) / zoom;
    const ny = center.y + (1 - (y - r.top) / r.height * 2 - center.y) / zoom;
    mesh.worldToLocal(near.set(nx, ny, -1).unproject(camera));
    mesh.worldToLocal(far.set(nx, ny, 1).unproject(camera));
    if (far.y >= near.y) return null;
    const t = (screenY - near.y) / (far.y - near.y);
    if (t < 0 || t > 1) return null;
    const lx = near.x + (far.x - near.x) * t;
    const lz = near.z + (far.z - near.z) * t;
    if (inside) {
      const cx = Math.max(0, Math.abs(lx) - halfW + corner);
      const cz = Math.max(0, Math.abs(lz) - halfH + corner);
      if (Math.hypot(cx, cz) > corner) return null;
      const islandR = length * .016;
      const islandX = Math.max(0, Math.abs(lx) - width * .237 / 2 + islandR);
      if (Math.hypot(islandX, lz + length * .443) < islandR) return null;
    }
    return { x: (.5 + lx / (halfW * 2)) * artWidth, y: (.5 + lz / (halfH * 2)) * artHeight };
  };
}

export function wirePhoneInput(surface, display, locate, enabled) {
  let down;
  function cancel() {
    down = null;
    window.removeEventListener('touchmove', protectDrag, true);
    window.removeEventListener('mousemove', protectDrag, true);
  }
  function protectDrag(event) {
    const pos = event.touches ? event.touches[0] : event;
    if (!down || !pos || !enabled()) return;
    if (event.touches) {
      if (event.touches.length !== 1) return cancel();
      // Decide in screen coordinates before the rotating phone changes its hit area.
      if (!down.horizontal) {
        const dx = pos.clientX - down.clientX, dy = pos.clientY - down.clientY;
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) return cancel();
        down.horizontal = true;
      }
    }
    const at = locate(pos.clientX, pos.clientY, false);
    if (!at || !display.canDrag(down.x, down.y, at.x - down.x, at.y - down.y)) return;
    // The WebGL case uses its own document-level drag scroller. Keep only an
    // authored prototype drag here; taps, page scrolls and navigation pass through.
    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
  }
  surface.addEventListener('pointerdown', event => {
    cancel();
    if (!event.isPrimary || event.button !== 0 || !enabled()) return;
    if (event.target.closest?.('a,button,input,select,textarea,dialog,#site-header-blocker')) return;
    const at = locate(event.clientX, event.clientY, true);
    if (!at) return;
    down = { ...at, id:event.pointerId, clientX:event.clientX, clientY:event.clientY };
    if (display.canDrag?.(at.x, at.y)) {
      window.addEventListener('touchmove', protectDrag, { capture:true, passive:false });
      window.addEventListener('mousemove', protectDrag, { capture:true, passive:false });
    }
  }, true);
  window.addEventListener('pointerup', event => {
    if (!down || event.pointerId !== down.id) return;
    const start = down;
    cancel();
    if (!enabled()) return;
    const drag = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY) >= 8;
    if (drag && event.pointerType === 'touch' && !start.horizontal) return;
    const at = locate(event.clientX, event.clientY, !drag);
    if (at) display.interact?.(start.x, start.y, drag ? 'drag' : 'tap', at.x - start.x, at.y - start.y);
  }, true);
  window.addEventListener('pointercancel', cancel);
  window.addEventListener('blur', cancel);
}
