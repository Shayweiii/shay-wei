// Each sample holds the position and direction of a short stroke in CSS pixels.
const sampleCount = 6;

export function createGrassBrush(E) {
  const positions = new Float32Array(sampleCount * 4);
  const strokes = new Float32Array(positions.length);
  const times = new Float64Array(sampleCount).fill(-Infinity);
  const viewport = new Float32Array(2);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const uniforms = {
    uGrassStroke: {value: strokes},
    uGrassViewport: {value: viewport},
    uGrassResolution: E.resolution,
    uGrassRadius: {value: 48},
    uGrassBounds: {value: new E.Vector4()},
    uGrassMoving: {value: 0},
  };
  let active = false, newest = -1;
  let lastX = 0, lastY = 0, lastTime = -Infinity;
  function endStroke() { lastTime = -Infinity; }
  function seed(x, y, now) { lastX = x; lastY = y; lastTime = now; }
  function move(x, y) {
    const now = performance.now();
    const elapsed = now - lastTime;
    const dx = x - lastX, dy = lastY - y; // Positive y on the GPU points up.
    const distance = Math.hypot(dx, dy);
    if (elapsed > 160 || distance > uniforms.uGrassRadius.value * 3) {
      seed(x, y, now);
      return;
    }
    if (distance < .5) return;
    const spacing = uniforms.uGrassRadius.value * .36;
    const steps = Math.ceil(distance / spacing);
    const speed = distance / Math.max(8, elapsed);
    const push = Math.min(15, 1.8 + 8 * speed);
    for (let i = 1; i <= steps; i++) {
      const px = lastX + dx * i / steps;
      const py = viewport[1] - lastY + dy * i / steps;
      let k = newest * 4;
      if (newest < 0 || now - times[newest] > 130 || Math.hypot(px - positions[k], py - positions[k+1]) >= spacing) {
        newest = (newest + 1) % sampleCount;
        k = newest * 4;
        positions[k] = px;
        positions[k+1] = py;
        positions[k+2] = positions[k+3] = 0;
      }
      positions[k+2] += .68 * (push * dx / distance - positions[k+2]);
      positions[k+3] += .68 * (push * dy / distance - positions[k+3]);
      times[newest] = now - elapsed * (1 - i / steps);
    }
    seed(x, y, now);
  }
  function pointer(event) {
    if (event.pointerType !== 'touch' && event.isPrimary !== false) move(event.clientX, event.clientY);
  }
  function leave(event) { if (!event.relatedTarget) endStroke(); }
  function touch(event) {
    if (event.touches.length !== 1) { endStroke(); return; }
    const finger = event.touches[0];
    if (event.type === 'touchstart') seed(finger.clientX, finger.clientY, performance.now());
    else move(finger.clientX, finger.clientY);
  }
  const listeners = [
    ['pointermove', pointer], ['pointerout', leave], ['pointercancel', endStroke], ['blur', endStroke],
    ['touchstart', touch], ['touchmove', touch], ['touchend', endStroke], ['touchcancel', endStroke],
  ];
  const passive = {passive: true, capture: true};
  function update(visible) {
    const listen = Boolean(visible && !reduceMotion.matches && !document.hidden);
    if (listen !== active) {
      active = listen;
      for (const [name, callback] of listeners) {
        if (active) window.addEventListener(name, callback, passive);
        else window.removeEventListener(name, callback, passive);
      }
      endStroke(); newest = -1;
      times.fill(-Infinity);
      uniforms.uGrassMoving.value = 0;
    }
    if (!active) return;
    viewport[0] = window.innerWidth;
    viewport[1] = window.innerHeight;
    uniforms.uGrassRadius.value = Math.max(38, Math.min(70, Math.min(...viewport) * .095));
    if (newest < 0) return;
    const now = performance.now();
    let moving = false;
    let left = Infinity, bottom = Infinity, right = -Infinity, top = -Infinity;
    for (let i = 0; i < sampleCount; i++) {
      const k = 4*i, age = (now - times[i]) * .001;
      // Damped return with one small overshoot as the leaf springs upright.
      const spring = age < 1.25 ? Math.exp(-5.2*age) * Math.cos(6*age) : 0;
      strokes[k] = positions[k]; strokes[k+1] = positions[k+1];
      strokes[k+2] = positions[k+2] * spring; strokes[k+3] = positions[k+3] * spring;
      if (Math.abs(strokes[k+2]) + Math.abs(strokes[k+3]) > .06) {
        moving = true;
        left = Math.min(left, strokes[k]);
        bottom = Math.min(bottom, strokes[k+1]);
        right = Math.max(right, strokes[k]);
        top = Math.max(top, strokes[k+1]);
      }
    }
    if (moving) {
      const radius = uniforms.uGrassRadius.value;
      uniforms.uGrassBounds.value.set(left - radius, bottom - radius, right + radius, top + radius);
    } else if (now - times[newest] >= 1250) {
      newest = -1;
    }
    uniforms.uGrassMoving.value = Number(moving);
  }
  return {uniforms, update};
}

export const grassBrushGLSL = `
uniform vec4 uGrassBounds;
uniform vec4 uGrassStroke[${sampleCount}];
uniform vec2 uGrassViewport, uGrassResolution;
uniform float uGrassRadius, uGrassMoving;
// Screen-space force is shared by the photo and every overlapping patch.
vec2 grassForce() {
  if (uGrassMoving < .5) return vec2(0.);
  vec2 pixelRatio = uGrassResolution/uGrassViewport;
  vec2 at = gl_FragCoord.xy/pixelRatio;
  // All six stroke weights are zero outside this envelope, regardless of leaf UV.
  if (any(lessThan(at,uGrassBounds.xy)) || any(greaterThan(at,uGrassBounds.zw))) return vec2(0.);
  vec2 bend = vec2(0.);
  float weights = 0.;
  for (int i=0; i<${sampleCount}; ++i) {
    vec4 brush = uGrassStroke[i];
    float speed = length(brush.zw);
    if (speed < .06) continue;
    vec2 normal = vec2(-brush.w,brush.z)/speed;
    vec2 local = (at - brush.xy)/uGrassRadius;
    float side = dot(local,normal);
    float weight = 1.-smoothstep(0.,1.,dot(local,local)+.28*side*side);
    bend += weight*(brush.zw + normal*side*speed*.65);
    weights += weight;
  }
  return bend * pixelRatio / max(1.,weights);
}
vec2 grassBend(vec2 uv, vec3 originalGrassRgb, float lawnMask, vec2 force) {
  if (uGrassMoving < .5) return vec2(0.);
  vec2 uvPerPixelX = dFdx(uv), uvPerPixelY = dFdy(uv);
  // The sunlit blade tips flex most. Darker roots anchor the photograph.
  float light = dot(originalGrassRgb,vec3(.24,.68,.08));
  float flex = mix(.13,1.,smoothstep(.015,.26,light));
  vec2 bend = force * flex * lawnMask;
  return -bend.x*uvPerPixelX - bend.y*uvPerPixelY;
}
`;
