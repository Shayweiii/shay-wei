/*
 * Glyph Background, adapted for the F.L.O.W. WebGL renderer.
 * https://animate-ui.com/docs/backgrounds/glyph
 *
 * MIT + Commons Clause License Condition
 * 
 * Copyright (c) 2025 Elliot Sutton
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * ## Commons Clause Restriction
 * 
 * You may use this Software, including for any commercial purpose, **so long as you do not sell or redistribute the components themselves in their original form—whether alone or in a bundle.**
 * 
 * ## No Warranty
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const trailLife = 0.7;
const waveLife = 4;
const maxWaves = 12;
const maxTrail = 12;

// One lighting calculation per glyph; only atlas sampling runs at screen resolution.
const cellFragment = `
uniform vec2 cell;
uniform float time;
uniform float activity;
uniform vec4 waves[24];
uniform vec4 trail[12];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float outline(float kind, float angle, float phase) {
  if (kind < 0.5) return 1.0;
  if (kind < 1.5) {
    float s = sin(angle);
    float c = cos(angle);
    return (2.0 - 2.0 * s + s * sqrt(abs(c)) / (s + 1.4)) * 0.42;
  }
  return 1.0 + 0.14 * sin(3.0 * angle + phase) + 0.08 * sin(5.0 * angle - phase * 1.3);
}

void main() {
  vec2 index = floor(gl_FragCoord.xy);
  vec2 point = (index + 0.5) * cell;
  float ring = 0.0;
  for (int i = 0; i < 12; i++) {
    vec4 a = waves[i * 2];
    vec4 b = waves[i * 2 + 1];
    if (a.w <= 0.0) continue;
    vec2 v = point - a.xy;
    float angle = atan(-v.y, v.x);
    float shape = mix(1.0, outline(b.x, angle, b.z), b.y);
    shape *= 1.0 + 0.07 * sin(3.0 * angle + b.z + b.w) + 0.05 * sin(5.0 * angle - b.z * 1.7 - b.w * 1.3) + 0.03 * sin(9.0 * angle + b.w * 2.1);
    float d = length(v) - a.z * shape;
    float k = d > 0.0 ? d / 10.0 : d / 30.0;
    ring = max(ring, exp(-k * k) * a.w);
  }

  float hover = 0.0;
  for (int i = 0; i < 12; i++) {
    vec4 t = trail[i];
    if (t.w <= 0.0) continue;
    vec2 v = point - t.xy;
    hover += t.w * exp(-dot(v, v) / (2.0 * t.z * t.z));
  }
  hover = min(hover, 1.0);

  mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
  vec2 q = turn * (point - vec2(-30.0, 12.0) * time);
  float blob = smoothNoise(vec2(q.x / 140.0, q.y / 80.0) + vec2(time * 0.04, 0.0)) * 0.62
    + smoothNoise(vec2(q.x / 62.0, q.y / 36.0) + vec2(3.7, time * 0.06)) * 0.38;
  float grain = smoothNoise(vec2(q.x / 30.0, q.y / 14.0) + vec2(time * 0.2, 7.3));
  float cloud = blob * (0.82 + 0.24 * grain);
  float mask = pow(smoothstep(0.47 - 0.2 * activity, 0.84, cloud), 2.6);

  float seed = hash(index);
  float epoch = floor(time * 0.08 * (0.4 + seed) + seed * 97.0);
  float character = floor(hash(index + epoch * 0.137) * 62.0);

  float glow = 0.1 * mask * (1.0 + 0.3 * activity) + 0.3 * hover * (0.6 + 0.4 * mask);
  gl_FragColor = vec4(sqrt(glow), ring, character / 255.0, 1.0);
}
`;

export const glyphSampling = `
uniform sampler2D u_heroGlyphGrid;
uniform sampler2D u_heroGlyphAtlas;
uniform vec2 u_heroGlyphCell;
uniform vec2 u_heroGlyphGridSize;

vec3 heroGlyphAt(vec2 pixel) {
  vec2 gridPoint = pixel / u_heroGlyphCell;
  vec4 state = texture2D(u_heroGlyphGrid, (floor(gridPoint) + 0.5) / u_heroGlyphGridSize);
  float character = floor(state.b * 255.0 + 0.5);
  vec2 local = fract(gridPoint);
  vec2 atlasUV = vec2((character + local.x) / 62.0, local.y);
  float ink = pow(texture2D(u_heroGlyphAtlas, atlasUV).a, 1.7);
  float glow = ink * state.r * state.r;
  float ring = ink * state.g * 0.72;
  return vec3(mix(18.0 / 255.0, 1.0, glow + ring - glow * ring));
}
`;

export function createHeroGlyph({ fboHelper, CanvasTexture, LinearFilter, Vector2 }) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const atlas = new CanvasTexture(canvas);
  atlas.flipY = false; // Local cell coordinates start at the top, like canvas text.
  atlas.minFilter = atlas.magFilter = LinearFilter;
  atlas.generateMipmaps = false;
  const grid = fboHelper.createRenderTarget(1, 1, true);
  const cell = new Vector2(6, 13);
  const gridSize = new Vector2(1, 1);
  const uniforms = {
    u_heroGlyphGrid: { value: grid.texture },
    u_heroGlyphAtlas: { value: atlas },
    u_heroGlyphCell: { value: cell },
    u_heroGlyphGridSize: { value: gridSize },
  };

  const waveData = new Float32Array(maxWaves * 8);
  const trailData = new Float32Array(maxTrail * 4);
  const lights = {
    cell: { value: cell },
    time: { value: 0 },
    activity: { value: 0 },
    waves: { value: waveData },
    trail: { value: trailData },
  };
  const material = fboHelper.createRawShaderMaterial({ uniforms: lights, fragmentShader: cellFragment });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const waves = [];
  const trail = [];
  let atlasDpr = 0;
  let needsDraw = true;
  let wasReduced = false;
  const hero = document.getElementById('hero');

  // The hero's background fills this iframe viewport, behind its HTML controls.
  window.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || document.hidden || reducedMotion.matches || hero?.style.visibility !== 'visible') return;
    const x = event.clientX;
    const y = event.clientY;
    const kind = 1 + Math.floor(Math.random() * 2);
    const phase = Math.random() * Math.PI * 2;
    const now = lights.time.value;
    if (waves.length + 2 > maxWaves) waves.splice(0, waves.length + 2 - maxWaves);
    waves.push({ x, y, kind, phase, start: now, strength: 1 },
      { x, y, kind, phase, start: now + 0.3, strength: 0.55 });
  }, { passive: true });

  function resize(width, height) {
    if (!(width > 0 && height > 0)) return;
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    if (atlasDpr !== dpr) {
      const font = `${10 * dpr}px Menlo, ui-monospace, SFMono-Regular, Consolas, monospace`;
      ctx.font = font;
      const cellWidth = Math.max(1, Math.round(ctx.measureText('0').width));
      const cellHeight = Math.round(12.5 * dpr);
      canvas.width = cellWidth * characters.length;
      canvas.height = cellHeight;
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      for (let i = 0; i < characters.length; i++) {
        ctx.fillText(characters[i], (i + 0.5) * cellWidth, cellHeight / 2);
      }
      cell.set(cellWidth / dpr, cellHeight / dpr);
      atlas.needsUpdate = true;
      atlasDpr = dpr;
      needsDraw = true;
    }
    const columns = Math.ceil(width / cell.x);
    const rows = Math.ceil(height / cell.y);
    if (gridSize.x !== columns || gridSize.y !== rows) {
      gridSize.set(columns, rows);
      grid.setSize(columns, rows);
      needsDraw = true;
    }
  }

  function update(deltaSeconds, input) {
    if (document.hidden || !atlasDpr) return;
    const reduced = reducedMotion.matches;
    if (reduced && wasReduced && !needsDraw) return;
    const dt = reduced ? 0 : Math.max(0, Math.min(deltaSeconds, 0.064));
    const now = lights.time.value += dt;

    if (reduced) {
      waves.length = trail.length = 0;
      lights.activity.value = 0;
    } else {
      lights.activity.value *= Math.exp(-dt / 0.9);
      while (trail.length && now - trail[0].time >= trailLife) trail.shift();
      while (waves.length && now - waves[0].start >= waveLife) waves.shift();
      if (input) {
        const { x, y } = input.mousePixelXY;
        if (input.deltaPixelXY.x || input.deltaPixelXY.y) {
          const last = trail[trail.length - 1];
          const distance = last ? Math.hypot(x - last.x, y - last.y) : 0;
          lights.activity.value = Math.min(1, lights.activity.value + distance / 600);
          if (!last || distance >= 18) {
            if (trail.length === maxTrail) trail.shift();
            trail.push({ x, y, time: now });
          }
        }
      }
    }

    trailData.fill(0);
    for (let i = 0; i < trail.length; i++) {
      const point = trail[i];
      const age = (now - point.time) / trailLife;
      const n = i * 4;
      trailData[n] = point.x;
      trailData[n + 1] = point.y;
      trailData[n + 2] = 40 + 25 * age;
      trailData[n + 3] = 0.3 * (1 - age) ** 2;
    }
    waveData.fill(0);
    for (let i = 0; i < waves.length; i++) {
      const wave = waves[i];
      const age = now - wave.start;
      if (age <= 0 || age >= waveLife) continue;
      const n = i * 8;
      waveData[n] = wave.x;
      waveData[n + 1] = wave.y;
      waveData[n + 2] = (560 * age) / (1 + 0.66 * age);
      waveData[n + 3] = wave.strength * Math.min(1, age / 0.05)
        * Math.exp(-Math.max(0, age - 0.4) / 1.3) * Math.min(1, (waveLife - age) / 0.5);
      waveData[n + 4] = wave.kind;
      waveData[n + 5] = 0.12 + 0.5 * Math.min(1, age / 2.2);
      waveData[n + 6] = wave.phase;
      waveData[n + 7] = age * 3;
    }
    fboHelper.render(material, grid);
    needsDraw = false;
    wasReduced = reduced;
  }

  resize(window.innerWidth, window.innerHeight);
  return { uniforms, resize, update };
}
