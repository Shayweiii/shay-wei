(() => {
  const mounts = new WeakMap();
  const ellipse = { u: .170875, v: .219099, ru: .045375, rv: .017236 };
  const mobileModule = new URL('mobile-vessel.js', document.currentScript.src);
  mobileModule.search = new URL(document.currentScript.src).search;
  // Fetch the module while the lazy embed hydrates. Start video on a mounted element.
  if (matchMedia('(max-width: 900px) and (prefers-reduced-motion: no-preference)').matches && !navigator.connection?.saveData) {
    import(mobileModule.href).catch(() => {});
  }
  let currentVessel = null;
  let detachMobile;
  window.bindMobileVideoVessel = function (element) {
    if (currentVessel === element) return;
    detachMobile?.();
    detachMobile = undefined;
    currentVessel = element;
    if (element) import(mobileModule.href).then(({ mountMobileVessel }) => {
      if (element === currentVessel) detachMobile = mountMobileVessel(element);
    }).catch(() => {}); // The printed front and its VIEW DATA button work on their own.
  };
  const earlyMount = document.querySelector('.video-mobile-vessel');
  if (earlyMount) window.bindMobileVideoVessel(earlyMount);

  window.mountVideoPerformanceEntry = function ({ model, print, camera, renderer, three: T }) {
    const canvas = renderer?.domElement;
    if (!canvas || !model || !print?.geometry || !camera || !T?.Pa4) {
      throw new TypeError('Video entry needs the original model, print, camera and renderer.');
    }
    mounts.get(canvas)?.();
    const events = new AbortController();
    const listen = (target, type, handler, options = {}) =>
      target.addEventListener(type, handler, { ...options, signal: events.signal });
    const Vector3 = T.Pa4, position = print.geometry.attributes.position;
    const uv = print.geometry.attributes.uv, indices = print.geometry.index;
    let face = null;
    // Captured Three omits Raycaster. Cache the original printed ellipse's UV plane once.
    for (let i = 0; i < (indices?.count || position.count); i += 3) {
      const a = indices ? indices.getX(i) : i, b = indices ? indices.getX(i + 1) : i + 1;
      const c = indices ? indices.getX(i + 2) : i + 2;
      const au = uv.getX(a), av = uv.getY(a), bu = uv.getX(b) - au, bv = uv.getY(b) - av;
      const cu = uv.getX(c) - au, cv = uv.getY(c) - av, determinant = bu * cv - cu * bv;
      if (Math.abs(determinant) < 1e-10) continue;
      const du = ellipse.u - au, dv = ellipse.v - av;
      const wb = (du * cv - cu * dv) / determinant, wc = (bu * dv - du * bv) / determinant;
      if (wb < -1e-6 || wc < -1e-6 || wb + wc > 1 + 1e-6) continue;
      const origin = new Vector3().fromBufferAttribute(position, a);
      const e1 = new Vector3().fromBufferAttribute(position, b).sub(origin);
      const e2 = new Vector3().fromBufferAttribute(position, c).sub(origin);
      const d11 = e1.dot(e1), d12 = e1.dot(e2), d22 = e2.dot(e2);
      const inverse = 1 / (d11 * d22 - d12 * d12);
      if (!Number.isFinite(inverse)) continue;
      face = { origin, e1, e2, au, av, bu, bv, cu, cv, d11, d12, d22, inverse,
        normal: new Vector3().crossVectors(e1, e2).normalize(),
        center: origin.clone().addScaledVector(e1, wb).addScaledVector(e2, wc) };
      break;
    }
    if (!face) throw new Error('The original VIEW DATA print UV region was not found.');

    const near = new Vector3(), far = new Vector3(), ray = new Vector3();
    const relative = new Vector3(), projected = new Vector3();
    let down = null, destroyed = false;
    function eligible() {
      if (destroyed || document.hidden || window.visualActive === false || print.material.opacity <= .5) return false;
      for (let node = print; node; node = node.parent) if (node.visible === false) return false;
      return true;
    }
    function updateMatrices() {
      print.updateWorldMatrix(true, false);
      camera.updateWorldMatrix(true, false);
    }
    function projectedCenter() {
      updateMatrices();
      const rect = canvas.getBoundingClientRect();
      projected.copy(face.center); print.localToWorld(projected); projected.project(camera);
      const x = rect.left + (projected.x + 1) * rect.width / 2, y = rect.top + (1 - projected.y) * rect.height / 2;
      const inView = Math.abs(projected.x) <= 1 && Math.abs(projected.y) <= 1 && Math.abs(projected.z) <= 1;
      return { x, y, visible: eligible() && inView && hit(x, y) };
    }
    function hit(clientX, clientY) {
      if (!eligible() || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return false;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height || clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return false;
      updateMatrices();
      const x = (clientX - rect.left) / rect.width * 2 - 1, y = 1 - (clientY - rect.top) / rect.height * 2;
      near.set(x, y, -1).unproject(camera); far.set(x, y, .5).unproject(camera);
      print.worldToLocal(near); print.worldToLocal(far); ray.copy(far).sub(near);
      const denominator = face.normal.dot(ray), side = print.material.side;
      if (Math.abs(denominator) < 1e-9 || (side === 0 && denominator >= 0) || (side === 1 && denominator <= 0)) return false;
      const distance = relative.copy(face.origin).sub(near).dot(face.normal) / denominator;
      if (distance < 0) return false;
      relative.copy(near).addScaledVector(ray, distance);
      projected.copy(relative); print.localToWorld(projected); projected.project(camera);
      if (Math.abs(projected.z) > 1) return false;
      relative.sub(face.origin);
      const d1 = relative.dot(face.e1), d2 = relative.dot(face.e2);
      const wb = (face.d22 * d1 - face.d12 * d2) * face.inverse;
      const wc = (face.d11 * d2 - face.d12 * d1) * face.inverse;
      const u = face.au + wb * face.bu + wc * face.cu, v = face.av + wb * face.bv + wc * face.cv;
      return ((u - ellipse.u) / ellipse.ru) ** 2 + ((v - ellipse.v) / ellipse.rv) ** 2 <= 1;
    }

    const style = document.createElement('style');
    style.textContent =
      '.video-vessel-keyboard-entry{position:fixed;left:24px;bottom:24px;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}' +
      '@media(min-width:900px){.video-vessel-keyboard-entry:focus-visible{left:24px;bottom:24px;z-index:100;width:auto;height:auto;margin:0;padding:12px 20px;overflow:visible;clip-path:none;border:1px solid #181b19;border-radius:999px;background:#fffaf0;color:#181b19;font:600 14px/1.2 sans-serif;outline:3px solid #181b19;outline-offset:3px}}' +
      '@media(max-width:899px){.video-vessel-keyboard-entry{display:none}}' +
      'html[data-video-vessel-hover],html[data-video-vessel-hover] *{cursor:pointer!important}';
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'video-vessel-keyboard-entry';
    button.textContent = 'View video performance'; button.setAttribute('aria-haspopup', 'dialog');
    document.head.append(style); document.body.append(button);
    const setHover = value => document.documentElement.toggleAttribute('data-video-vessel-hover', value);
    const syncAvailability = () => { button.disabled = !projectedCenter().visible; };
    const interactiveTarget = event => event.target?.closest?.('a,button,input,select,textarea,[role="button"],[contenteditable="true"]');
    function open() {
      if (!eligible()) return;
      // Keyboard activation already owns focus; a pointer hit on the print must not steal it.
      button.disabled = false;
      parent.postMessage({ type: 'visual', action: 'open-video-stats' }, location.origin);
    }
    // Original canvas has pointer-events:none. Do not capture or prevent the page's gestures.
    listen(window, 'pointerdown', event => {
      down = event.isPrimary !== false && event.button === 0 && !interactiveTarget(event) && hit(event.clientX, event.clientY)
        ? { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false } : null;
    }, { passive: true });
    listen(window, 'pointermove', event => {
      if (down && down.id === event.pointerId && Math.hypot(event.clientX - down.x, event.clientY - down.y) >= 8) down.moved = true;
      if (event.pointerType !== 'touch') setHover(!interactiveTarget(event) && hit(event.clientX, event.clientY));
    }, { passive: true });
    listen(window, 'pointerup', event => {
      const pressed = down; down = null;
      if (pressed && pressed.id === event.pointerId && !pressed.moved && event.button === 0 &&
          Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) < 8 && !interactiveTarget(event) && hit(event.clientX, event.clientY)) open();
    }, { passive: true });
    const cancel = () => { down = null; setHover(false); };
    listen(window, 'pointercancel', cancel, { passive: true });
    listen(document, 'pointerleave', cancel, { passive: true });
    listen(window, 'blur', cancel);
    listen(window, 'wheel', cancel, { passive: true });
    listen(window, 'scroll', () => { cancel(); syncAvailability(); }, { passive: true });
    listen(window, 'resize', () => { cancel(); syncAvailability(); }, { passive: true });
    listen(window, 'message', event => {
      if (event.source === parent && event.origin === location.origin && event.data?.type === 'portfolio-visual') {
        cancel(); syncAvailability();
      }
    });
    listen(window, 'keydown', event => { if (event.key === 'Tab') syncAvailability(); }, { capture: true });
    listen(button, 'keydown', event => { if (event.key === ' ' || event.key === 'Enter') event.stopPropagation(); });
    listen(button, 'click', open);
    syncAvailability();

    function cleanup() {
      if (destroyed) return;
      destroyed = true; events.abort(); cancel(); button.remove(); style.remove();
      if (mounts.get(canvas) === cleanup) mounts.delete(canvas);
    }
    cleanup.inspect = Object.freeze({ hit, projectedCenter });
    mounts.set(canvas, cleanup);
    return cleanup;
  };
})();


