// The opening and destination display the same registered image and light.
(() => {
  const initial = [-.68, -.63];
  const direction = (x, y) => {
    const length = Math.hypot(x, y, .72);
    return [x / length, y / length, .72 / length];
  };
  const reference = direction(...initial);

  const vertex = `
    attribute vec2 position;
    varying vec2 uv;
    void main() {
      uv = .5 + .5 * position * vec2(1., -1.);
      gl_Position = vec4(position, 0., 1.);
    }`;
  const fragment = `
    precision highp float;
    varying vec2 uv;
    uniform sampler2D photo, normalMap;
    uniform vec3 referenceLight, currentLight;
    void main() {
      vec3 encoded = texture2D(normalMap, uv).rgb;
      vec3 normal = vec3((255. * encoded.rg - 128.) / 124., encoded.b);
      float tone = dot(texture2D(photo, uv).rgb, vec3(.2126, .7152, .0722));
      float black = min(tone, 10. / 255.);
      float referenceDiffuse = .43 + .78 * max(0., dot(normal, referenceLight));
      float currentDiffuse = .43 + .78 * max(0., dot(normal, currentLight));
      float value = black + (tone - black) * currentDiffuse / referenceDiffuse;
      gl_FragColor = vec4(vec3(value), 1.);
    }`;

  async function loadTexture(url, photo) {
    if (window.createImageBitmap && location.protocol !== 'file:') {
      // Decode the encoded bytes off the scrolling thread. An <img> bitmap can decode synchronously.
      try {
        const response = await fetch(url, {cache: 'force-cache'});
        if (response.ok) return await createImageBitmap(await response.blob(), {
          premultiplyAlpha: 'none', colorSpaceConversion: photo ? 'default' : 'none'
        });
      } catch { /* Fall back to the browser's image decoder. */ }
    }
    const image = photo || new Image();
    if (!photo) image.src = url;
    await image.decode();
    return image;
  }

  function makeCanvas() {
    const canvas = document.createElement('canvas');
    canvas.className = 'portrait-light';
    canvas.setAttribute('aria-hidden', 'true');
    return canvas;
  }

  function gpu(canvas, photo, normal) {
    const gl = canvas.getContext('webgl', {
      alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power'
    });
    if (!gl) return null;
    const release = () => gl.getExtension('WEBGL_lose_context')?.loseContext();
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) ||
        Math.max(photo.naturalWidth ?? photo.width, photo.naturalHeight ?? photo.height) > gl.getParameter(gl.MAX_TEXTURE_SIZE)) {
      release();
      return null;
    }
    gl.useProgram(program);
    gl.disable(gl.DITHER);
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    for (const [slot, name, image] of [[0, 'photo', photo], [1, 'normalMap', normal]]) {
      gl.activeTexture(gl.TEXTURE0 + slot);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (slot === 1) gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform1i(gl.getUniformLocation(program, name), slot);
    }
    if (gl.getError() !== gl.NO_ERROR) {
      release();
      return null;
    }
    gl.uniform3fv(gl.getUniformLocation(program, 'referenceLight'), reference);
    const currentLight = gl.getUniformLocation(program, 'currentLight');
    const max = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
    return {
      release, max,
      paint(light) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform3fv(currentLight, light);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  // The preview's image-space diffuse lighting also works without WebGL.
  function cpu(canvas, photo, normal) {
    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) return null;
    let frame, slopes, albedo, floor;
    function prepare() {
      const scratch = document.createElement('canvas');
      scratch.width = canvas.width;
      scratch.height = canvas.height;
      const sample = scratch.getContext('2d', {willReadFrequently: true});
      const read = image => {
        sample.drawImage(image, 0, 0, scratch.width, scratch.height);
        return sample.getImageData(0, 0, scratch.width, scratch.height).data;
      };
      const pixels = read(photo);
      slopes = read(normal);
      const count = scratch.width * scratch.height;
      albedo = new Float32Array(count);
      floor = new Float32Array(count);
      frame = ctx.createImageData(scratch.width, scratch.height);
      frame.data.fill(255);
      for (let n = 0, i = 0; n < count; n++, i += 4) {
        const tone = pixels[i] * .2126 + pixels[i + 1] * .7152 + pixels[i + 2] * .0722;
        floor[n] = Math.min(10, tone);
        const diffuse = Math.max(0, (slopes[i] - 128) * reference[0] / 124 +
          (slopes[i + 1] - 128) * reference[1] / 124 + slopes[i + 2] * reference[2] / 255);
        albedo[n] = (tone - floor[n]) / (.43 + .78 * diffuse);
      }
    }
    return {
      max: [photo.naturalWidth ?? photo.width, photo.naturalHeight ?? photo.height],
      paint(light) {
        if (!frame || frame.width !== canvas.width || frame.height !== canvas.height) prepare();
        const x = light[0] / 124, y = light[1] / 124, z = light[2] / 255;
        const zero = 128 * (x + y);
        for (let n = 0, i = 0; n < albedo.length; n++, i += 4) {
          const diffuse = Math.max(0, slopes[i] * x + slopes[i + 1] * y + slopes[i + 2] * z - zero);
          const value = floor[n] + albedo[n] * (.43 + .78 * diffuse);
          frame.data[i] = frame.data[i + 1] = frame.data[i + 2] = value;
        }
        ctx.putImageData(frame, 0, 0);
      }
    };
  }

  const views = new Map();
  let surface, renderer, owner, textures, loading = false;
  let aim = initial, light = reference, lastLight, pointer, request = 0;

  function schedule() {
    if (!request && !document.hidden) request = requestAnimationFrame(draw);
  }
  function scheduleNear() {
    for (const view of views.values()) {
      if (view.near) { schedule(); break; }
    }
  }

  function updateLight(near) {
    if (!pointer?.pending) return;
    let {x, y} = pointer;
    if (pointer.inParent) {
      const box = window.frameElement?.getBoundingClientRect();
      if (!box || !box.width || !box.height) return;
      x = (x - box.left) * innerWidth / box.width;
      y = (y - box.top) * innerHeight / box.height;
    }
    if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return;
    // An outgoing opening can still intersect behind a pinned section. Front
    // sections own the input only inside their actual clipping containers.
    const frontFirst = near.slice().sort((a, b) =>
      a.host.compareDocumentPosition(b.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1);
    for (const {host, lane, section, photo} of frontFirst) {
      const box = host.getBoundingClientRect();
      const cropX = parseFloat(lane?.style.getPropertyValue('--portrait-crop-x')) || 0;
      const cropY = parseFloat(lane?.style.getPropertyValue('--portrait-crop-y')) || 0;
      if (box.width <= 2 * cropX || box.height <= 2 * cropY ||
          x < box.left + cropX || x > box.right - cropX ||
          y < box.top + cropY || y > box.bottom - cropY) continue;
      if (section) {
        const bounds = section.getBoundingClientRect();
        if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) continue;
      }
      const rect = photo.getBoundingClientRect();
      if (!rect.width || !rect.height || !photo.naturalWidth) continue;
      const clamp = n => Math.min(1.4, Math.max(-1.4, n));
      // The 3344px panorama extends the 1672px original symmetrically. Aim
      // across its original subjects at exactly the selected study's speed.
      const coreWidth = rect.width * 1672 / photo.naturalWidth;
      const lx = clamp((x - rect.left - rect.width / 2) / coreWidth * 2.8);
      const ly = clamp(((y - rect.top) / rect.height - .5) * 2.8);
      if (lx !== aim[0] || ly !== aim[1]) {
        aim = [lx, ly];
        light = direction(lx, ly);
      }
      // Once acquired, the light belongs to this gesture. Scrolling the text
      // or swapping the foreground surface must not move a stationary lamp.
      pointer.pending = false;
      break;
    }
  }

  function draw() {
    request = 0;
    if (!renderer || !views.size || document.hidden) return;
    const near = Array.from(views.values()).filter(view => view.near);
    if (!near.length && lastLight) return;
    updateLight(near);
    const primary = near.includes(owner) ? owner : near[0] || views.values().next().value;
    const moved = primary !== owner;
    if (moved) {
      owner?.host.removeAttribute('data-relit');
      primary.mirror?.remove();
      primary.host.append(surface);
      owner = primary;
    }
    // Size from the complete photograph; the animated aperture only clips it.
    const width = primary.photo.clientWidth, height = primary.photo.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio || 1, primary.photo.naturalWidth / width,
      primary.photo.naturalHeight / height, renderer.max[0] / width, renderer.max[1] / height);
    const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
    const resized = w !== surface.width || h !== surface.height;
    // These adjoining sections share a single fixed backdrop. Keep both
    // pieces on the same light even before their clipped edges intersect.
    const inSequence = near.some(view => view.section);
    const mirrors = Array.from(views.values()).filter(view => view !== owner &&
      (view.near || (inSequence && view.section)));
    const missing = mirrors.some(view => !view.mirror?.isConnected || view.mirrorLight !== light ||
      view.mirror.width !== w || view.mirror.height !== h);
    if (!moved && !missing && !resized && lastLight === light) return;
    if (resized) { surface.width = w; surface.height = h; }
    renderer.paint(light);
    owner.host.setAttribute('data-relit', '');
    lastLight = light;
    // Copy the exact draw before WebGL presents it. A settled light needs
    // no work on scroll, including when a cached piece becomes visible.
    for (const view of mirrors) {
      if (!view.mirror) {
        view.mirror = makeCanvas();
        view.copy = view.mirror.getContext('2d', {alpha: false});
      }
      if (!view.copy) continue;
      if (view.mirror.width !== w) view.mirror.width = w;
      if (view.mirror.height !== h) view.mirror.height = h;
      view.copy.drawImage(surface, 0, 0);
      view.mirrorLight = light;
      if (!view.mirror.isConnected) view.host.append(view.mirror);
      view.host.setAttribute('data-relit', '');
    }
  }

  function start(preferGpu = true) {
    if (renderer || !textures || !views.size) return;
    const [photo, normal] = textures;
    surface = makeCanvas();
    let accelerated;
    try { accelerated = preferGpu && gpu(surface, photo, normal); } catch { /* Local image origin. */ }
    if (accelerated) {
      renderer = accelerated;
      surface.addEventListener('webglcontextlost', () => {
        if (renderer !== accelerated) return;
        for (const {host, mirror} of views.values()) {
          host.removeAttribute('data-relit');
          mirror?.remove();
        }
        surface.remove();
        renderer = owner = lastLight = null;
        start(false);
      }, {once: true});
    } else {
      surface = makeCanvas();
      renderer = cpu(surface, photo, normal);
    }
    if (renderer) {
      // Browsers can throttle animation frames in an offscreen iframe. Finish
      // the first real draw in this preparation task rather than on pointer input.
      cancelAnimationFrame(request);
      draw();
    }
  }

  function warm(photo) {
    if (loading) return;
    loading = true;
    // Start all registered views together so the later panels use the same in-flight image.
    for (const view of views.values()) view.photo.loading = 'eager';
    // Decode and actually run the shader before the horizontal panel arrives.
    // A visible host can start immediately while an idle callback is pending.
    const photoUrl = photo.currentSrc || photo.src;
    const normalUrl = new URL(photoUrl);
    normalUrl.pathname = normalUrl.pathname.replace(/\.webp$/i, '-normal.png');
    Promise.all([photo.decode().then(() => loadTexture(photoUrl, photo)), loadTexture(normalUrl.href)]).then(images => {
      if (!views.size) {
        images.forEach(image => image.close?.());
        loading = false;
        return;
      }
      textures = images;
      if (Array.from(views.values()).some(view => view.near)) start();
      else if (window.requestIdleCallback) requestIdleCallback(() => start(), {timeout: 350});
      else setTimeout(() => start(), 0);
    }).catch(() => { loading = false; });
  }

  const approachTargets = new Map();
  const proximity = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const view = approachTargets.get(entry.target);
      if (!view) {
        if (entry.isIntersecting) {
          const photo = entry.target.querySelector('.portrait-photo');
          if (photo) warm(photo);
          proximity.unobserve(entry.target);
        }
        continue;
      }
      view.near = entry.isIntersecting;
      if (view.near && !textures) warm(view.photo);
    }
    if (Array.from(views.values()).some(view => view.near)) start();
    schedule();
  }, {rootMargin: '25% 25%'});
  const resize = new ResizeObserver(schedule);
  function mount() {
    for (const [host, view] of views) {
      if (host.isConnected && host.contains(view.photo)) continue;
      views.delete(host);
      proximity.unobserve(view.section || host);
      approachTargets.delete(view.section || host);
      resize.unobserve(view.photo);
      view.motion?.disconnect();
      view.mirror?.remove();
      host.removeAttribute('data-relit');
      if (owner === view) { surface?.remove(); owner = lastLight = null; }
    }
    for (const host of document.querySelectorAll('[data-portrait-stage]')) {
      const photo = host.querySelector('.portrait-photo');
      if (!photo || views.has(host)) continue;
      const lane = host.closest('.row_section.rs5');
      const section = host.closest('.edit-showcase-shell, .main.m4');
      const view = {host, photo, lane, section, near: false};
      views.set(host, view);
      if (lane || section) {
        // ScrollSmoother can finish translating after the native scroll event.
        view.motion = new MutationObserver(() => { if (pointer?.pending && view.near) schedule(); });
        view.motion.observe(lane || section, {attributes: true, attributeFilter: ['style']});
      }
      // A registered panorama is translated against its clipped shell. Its
      // own bounds only intersect after the first slice is already visible.
      // Watch the approaching section, so that slice already has the shared light.
      approachTargets.set(section || host, view);
      proximity.observe(section || host);
      resize.observe(photo);
      // The first poster gives the sculpture several panels of loading time.
      const gallery = lane?.closest('.main.m2');
      if (gallery && !loading) proximity.observe(gallery);
    }
    if (!views.size && renderer) {
      const retired = renderer;
      renderer = owner = lastLight = null;
      retired.release?.();
    }
    if (!views.size && textures) {
      textures.forEach(image => image.close?.());
      textures = null;
      loading = false;
    }
    if (views.size && textures) start();
    schedule();
  }
  new MutationObserver(records => {
    if (records.some(r => [...r.addedNodes, ...r.removedNodes].some(n => n.nodeType === 1 &&
        (n.matches('[data-portrait-stage],.portrait-photo') || n.querySelector('[data-portrait-stage]'))))) mount();
  }).observe(document.documentElement, {childList: true, subtree: true});
  mount();

  function remember(event, tap = false) {
    const x = event.clientX, y = event.clientY, inParent = event.currentTarget !== window;
    if (!tap && pointer) {
      const samePoint = pointer.inParent === inParent ? pointer.x === x && pointer.y === y :
        event.isTrusted && pointer.screenX === event.screenX && pointer.screenY === event.screenY;
      if (samePoint) return;
    }
    pointer = {x, y, inParent, screenX: event.screenX, screenY: event.screenY, pending: true};
    scheduleNear();
  }
  let touch;
  function input(event) {
    if (event.isPrimary === false) return;
    if (event.type === 'wheel') {
      if (!pointer) remember(event);
      return;
    }
    if (event.pointerType !== 'touch') {
      if (event.type === 'pointermove' || event.type === 'pointerdown') remember(event);
      return;
    }
    if (event.type === 'pointerdown') {
      touch = {id: event.pointerId, x: event.clientX, y: event.clientY};
      return;
    }
    if (touch?.id !== event.pointerId) return;
    if (event.type === 'pointercancel' || Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 8) {
      touch = null;
    } else if (event.type === 'pointerup') {
      touch = null;
      remember(event, true);
    }
  }
  function listen(target, signal) {
    for (const type of ['pointermove', 'pointerdown', 'pointerup', 'pointercancel', 'wheel']) {
      target.addEventListener(type, input, {capture: true, passive: true, signal});
    }
  }
  listen(window);
  // A cursor already resting on the portfolio can enter the embed by scrolling.
  // Keep its position even when a portfolio title or menu receives the event.
  if (window.frameElement) {
    const lifetime = new AbortController();
    listen(parent, lifetime.signal);
    window.addEventListener('pagehide', event => { if (!event.persisted) lifetime.abort(); });
  }
  window.addEventListener('scroll', () => { if (pointer?.pending) scheduleNear(); }, {passive: true});
  window.addEventListener('resize', schedule, {passive: true});
  document.addEventListener('visibilitychange', schedule);
})();
