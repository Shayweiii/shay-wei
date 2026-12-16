import { phoneSize } from './phone-dimensions.js';
import { createWorkoutDial } from './round-workout.js?v=flow-dial-clarity-1';
import { projectedPhonePoint, wirePhoneInput } from './phone-input.js?v=20261216-read';
import { createPhoneDisplay } from '../phone-screen.js?v=flow-fast-scroll-1';

// Local +Y is the display normal. Local -Z points toward the top speaker.
const { width, length, radius, screenInset, frontY } = phoneSize;
const displayY = frontY + .000035;
const dialRadius = phoneSize.originalDiameter / 2;
const dialBezelScale = 3.2;
const dialScreenRadius = dialRadius - screenInset * dialBezelScale;
// Depth identifies the visible OLED even when a lens, another phone or a prop crosses it.
export const phoneScreenMask = `
uniform int u_screenCount;
uniform mat4 u_clipToHandset[3];
uniform float u_phoneZoom;
uniform float u_roundMorph;
uniform vec2 u_phoneZoomCenter;
uniform vec2 u_sceneTexelSize;
bool onPhoneScreen(vec2 uv, float depth) {
  if (u_screenCount == 0 || depth >= 1. || u_phoneZoom <= 0.) return false;
  vec2 pixel = (floor(uv / u_sceneTexelSize) + .5) * u_sceneTexelSize;
  vec2 xy = u_phoneZoomCenter + (pixel * 2. - 1. - u_phoneZoomCenter) / u_phoneZoom;
  vec4 clip = vec4(xy, depth * 2. - 1., 1.);
  for (int i = 0; i < 3; ++i) {
    if (i >= u_screenCount) break;
    vec4 pos = u_clipToHandset[i] * clip;
    vec3 p = pos.xyz / pos.w;
    if (abs(p.y - ${displayY.toFixed(6)}) > .000012) continue;
    vec2 centers = vec2(${(width/2-radius).toFixed(6)}, ${(length/2-radius).toFixed(6)}) * (1. - u_roundMorph);
    float r = mix(${(radius-screenInset).toFixed(6)}, ${dialScreenRadius.toFixed(6)}, u_roundMorph);
    if (length(max(abs(p.xz) - centers, 0.)) <= r) return true;
  }
  return false;
}`;
const backY = frontY - width * .112;
const lensY = backY - .00352;
const cameras = [[.278, .405], [.278, .272], [.04, .338]];
const material = { alloy:0, display:1, lens:2, back:3, glass:4, polymer:5, cut:6, flash:7, chrome:8, rail:9 };
const finish = {
  orange: [.80,.408,.211], cut: [.78,.477,.303], graphite: [.124,.138,.147],
  seal: [.026,.025,.024], glass: [.013,.018,.022], lens: [.026,.037,.052],
  flash: [.85,.81,.71],
};

function roundedOutline(w, h, r, x = 0, y = 0, steps = 12) {
  const points = [];
  for (let corner = 0; corner < 4; corner++) {
    const cx = x + (corner === 0 || corner === 3 ? 1 : -1) * (w / 2 - r);
    const cy = y + (corner < 2 ? 1 : -1) * (h / 2 - r);
    for (let i = 0; i <= steps; i++) {
      // A capsule has no straight segment between the two end arcs.
      if (h === 2 * r && corner % 2 && i === steps) continue;
      const angle = (corner + i / steps) * Math.PI / 2;
      const nx = Math.cos(angle), ny = Math.sin(angle);
      points.push([cx + r * nx, cy + r * ny, nx, ny]);
    }
  }
  return points;
}

function circle(x, y, r, steps = 48) {
  return Array.from({ length: steps }, (_, i) => {
    const angle = i * Math.PI * 2 / steps;
    const nx = Math.cos(angle), ny = Math.sin(angle);
    return [x + r * nx, y + r * ny, nx, ny];
  });
}

function buildGeometry(BufferGeometry, Float32BufferAttribute) {
  const positions = [], roundTargets = [], normals = [], colors = [], parts = [], uvs = [];
  const up = [0, 1, 0], down = [0, -1, 0];
  const indices = [];
  // Share within a strip. Adjacent strips can have different normals, UVs or finishes.
  function vertex(p, normal, color, part, rect) {
    const [x, y, z, roundX, roundZ] = p;
    positions.push(x,y,z);
    if (roundX === undefined) roundTargets.push(x*.56,(frontY+backY)/2,z*.56,0);
    else roundTargets.push(roundX,y,roundZ,1);
    normals.push(...normal);
    colors.push(...color);
    parts.push(part);
    uvs.push(rect ? .5 + (x - rect.x) / rect.w : .5,
      rect ? .5 + (-z - rect.y) / rect.h : .5);
    return parts.length - 1;
  }
  function strip(first, count) {
    for (let i = 0; i < count; i++) {
      const a = first + 2*i, b = first + 2*((i+1)%count);
      indices.push(a, b, b+1, a, b+1, a+1);
    }
  }
  const point = (p, elevation) => p.length === 6
    ? [p[0], elevation, -p[1], p[4], -p[5]] : [p[0], elevation, -p[1]];
  function surface(outline, elevation, color, part, back = false) {
    const xs = outline.map(p => p[0]), ys = outline.map(p => p[1]);
    const xMin = Math.min(...xs), yMin = Math.min(...ys);
    const w = Math.max(...xs) - xMin, h = Math.max(...ys) - yMin;
    const rect = { x: xMin + w / 2, y: yMin + h / 2, w, h };
    const center = [rect.x, elevation, -rect.y], n = back ? down : up;
    if (outline[0].length === 6) center.push(0,0);
    const c = vertex(center,n,color,part,rect);
    for (const p of outline) vertex(point(p,elevation),n,color,part,rect);
    for (let i = 0; i < outline.length; i++) {
      const a = c+1+i, b = c+1+(i+1)%outline.length;
      indices.push(c, back ? b : a, back ? a : b);
    }
  }
  // A contour carries the analytic outward normal at each corner. A separate
  // crown angle at each end of a band makes its highlight follow the rolled rail.
  function band(lo, yl, al, hi, yh, ah, color, part = material.alloy) {
    const ringNormal = (p, angle) => [p[2] * Math.cos(angle), Math.sin(angle), -p[3] * Math.cos(angle)];
    const first = parts.length;
    for (let i = 0; i < lo.length; i++) {
      vertex(point(lo[i],yl),ringNormal(lo[i],al),color,part);
      vertex(point(hi[i],yh),ringNormal(hi[i],ah),color,part);
    }
    strip(first, lo.length);
  }
  function outline(inset) {
    const ring = roundedOutline(width - 2 * inset, length - 2 * inset, radius - inset);
    const r = dialRadius - inset*dialBezelScale;
    for (const p of ring) p.push(p[2]*r,p[3]*r);
    return ring;
  }
  const halfPi = Math.PI / 2;
  const lowerRadius = .00075, upperRadius = .00064, crownY = frontY - .00012;
  const rail = outline(0);
  const round = (r, angle) => outline(r * (1 - Math.cos(angle)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6 - 1) * halfPi, b = ((i + 1) / 6 - 1) * halfPi;
    band(round(lowerRadius, a), backY + lowerRadius * (1 + Math.sin(a)), a,
      round(lowerRadius, b), backY + lowerRadius * (1 + Math.sin(b)), b, finish.orange, material.rail);
  }
  band(rail, backY + lowerRadius, 0, rail, crownY - upperRadius, 0, finish.orange, material.rail);
  for (let i = 0; i < 6; i++) {
    const a = i * halfPi / 6, b = (i + 1) * halfPi / 6;
    band(round(upperRadius, a), crownY - upperRadius * (1 - Math.sin(a)), a,
      round(upperRadius, b), crownY - upperRadius * (1 - Math.sin(b)), b,
      i < 2 ? finish.orange : finish.graphite, i < 2 ? material.rail : material.chrome);
  }
  const lip = outline(upperRadius), seal = outline(.00082), glass = outline(.00097);
  band(lip, crownY, halfPi, seal, crownY + .00001, halfPi, finish.seal, material.polymer);
  band(seal, crownY + .00001, .64, glass, frontY, halfPi, finish.glass, material.glass);
  surface(glass, frontY, finish.glass, material.glass);
  surface(outline(screenInset), displayY, finish.glass, material.display);
  surface(outline(lowerRadius), backY, finish.orange, material.back, true);

  const islandY = length * .443;
  surface(roundedOutline(width * .237, length * .032, length * .016, 0, islandY, 7),
    frontY + .00009, finish.seal, material.glass);
  surface(circle(width * .080, islandY, width * .0115, 16), frontY + .00013, finish.lens, material.lens);

  const plateauY = length * .338;
  const plateau = inset => roundedOutline(width * .953 - 2 * inset, length * .303 - 2 * inset, radius * .81 - inset, 0, plateauY, 10);
  const plateauBase = backY - .0013;
  // The aluminium runs up onto the camera plateau in a shallow S-shaped shoulder.
  const shoulders = [[.0015,plateauBase,-halfPi],[.00112,plateauBase+.00012,-.98],
    [.00069,plateauBase+.00069,-.57],[.00046,backY-.00021,-.81],[0,backY,-halfPi]];
  for (let i = 0; i < shoulders.length - 1; i++) {
    const [pa,ya,aa] = shoulders[i], [pb,yb,ab] = shoulders[i + 1];
    band(plateau(pa),ya,aa,plateau(pb),yb,ab,finish.orange);
  }
  surface(plateau(.0015), plateauBase, finish.orange, material.alloy, true);
  for (const [x, y] of cameras) {
    const cx = width * x, cy = length * y, r = width * .118;
    const contour = k => circle(cx, cy, r * k, 36);
    band(contour(.99), plateauBase - .00027, -.29, contour(1.025), plateauBase, -.85, finish.seal, material.polymer);
    band(contour(.975), plateauBase - .00172, -.10, contour(.99), plateauBase - .00027, 0, finish.orange);
    band(contour(.935), plateauBase - .00202, -.94, contour(.975), plateauBase - .00172, -.12, finish.cut, material.cut);
    band(contour(.82), lensY, -halfPi, contour(.935), plateauBase - .00202, -1.02, finish.graphite, material.cut);
    surface(contour(.82), lensY, finish.lens, material.lens, true);
  }
  surface(circle(-width * .32, length * .410, width * .044, 28), plateauBase - .00008, finish.flash, material.flash, true);
  surface(circle(-width * .32, length * .260, width * .045, 28), plateauBase - .00008, finish.seal, material.glass, true);
  surface(circle(-width * .412, length * .337, width * .012, 16), plateauBase - .00008, finish.graphite, material.polymer, true);

  // Keys and openings are mounted *in* the vertical rail. Their end-on height is
  // independent of their length along the side of the phone.
  function panel(outline, anchor, u, v, n, color, part) {
    const transform = p => anchor.map((base, i) => base + u[i] * p[0] + v[i] * p[1]);
    // These planar, convex panels have constant normals and no screen UVs.
    const first = parts.length;
    for (const p of outline) vertex(transform(p),n,color,part);
    for (let i = 2; i < outline.length; i++) indices.push(first, first+i-1, first+i);
  }
  function button(side, position, size, control = false) {
    const mid = (frontY + backY) / 2, keyH = control ? .00182 : .00148;
    const anchor = d => [side * (width / 2 + d), mid, -position];
    const depth = control ? .000075 : .00023;
    const u = [0, 0, -side], v = [0, 1, 0], n = [side, 0, 0];
    const rim = roundedOutline(size + .00045, keyH + .00035, (keyH + .00035) / 2, 0, 0, 4);
    const root = roundedOutline(size, keyH, keyH / 2, 0, 0, 4);
    const face = roundedOutline(size - .00019, keyH - .0002, (keyH - .0002) / 2, 0, 0, 4);
    panel(rim, anchor(.000018), u, v, n, finish.seal, material.polymer);
    const at = (p, d) => [side * (width / 2 + d), mid + p[1], -position - side * p[0]];
    const slope = p => [side * .56, p[3] * .8285, -side * p[2] * .8285];
    const first = parts.length;
    for (let i = 0; i < root.length; i++) {
      vertex(at(root[i], .000025),slope(root[i]),finish.orange,material.alloy);
      vertex(at(face[i], depth),n,finish.orange,material.alloy);
    }
    strip(first, root.length);
    panel(face, anchor(depth), u, v, n, control ? finish.graphite : finish.orange, control ? material.glass : material.alloy);
  }
  button(-1, length * .308, .0042);
  button(-1, length * .198, .0080);
  button(-1, length * .098, .0080);
  button(1, length * .153, .0117);
  button(1, -length * .233, .0104, true);

  // Port, speaker and microphone faces on the bottom rail.
  const baseY = (frontY + backY) / 2;
  const bottom = (outline, x, offset, color, part) => panel(outline, [x, baseY, length / 2 + offset], [1,0,0], [0,1,0], [0,0,1], color, part);
  bottom(roundedOutline(.00710,.00203,.00086, 0, 0, 4), 0,.00002, finish.cut,material.cut);
  bottom(roundedOutline(.00671,.00166,.00071, 0, 0, 4), 0,.00004, finish.seal,material.polymer);
  bottom(roundedOutline(.0049,.00031,.00015, 0, 0, 4), 0,.000055, finish.graphite,material.cut);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    bottom(circle(0,0,.00043, 12), side * (.013 + i * .0015), .000035, finish.seal,material.polymer);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('roundTarget', new Float32BufferAttribute(roundTargets, 4));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('finishColor', new Float32BufferAttribute(colors, 3));
  geometry.setAttribute('part', new Float32BufferAttribute(parts, 1));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

// The tabletop asset's cutting mat sits at this authored world elevation.
// Preserve the flip's airborne arc; settle the thinner body only near either rest pose.
export function seatPhoneOnDesk(outer, inner, blend) {
  const matY = -.00391;
  let m = inner.matrixWorld.elements;
  const upright = m[5] / Math.hypot(m[4], m[5], m[6]);
  const nearFlat = Math.min(1, Math.max(0, (Math.abs(upright) - .88) / .11));
  const weight = blend * nearFlat * nearFlat * (3 - 2 * nearFlat);
  if (!weight) return;
  const radial = Math.hypot(m[1], m[9]);
  const oldLow = Math.min(m[5] * -.0002915 - .03912 * radial, m[5] * .0175 - .04493 * radial);
  const lift = Math.max(0, m[13] + oldLow - matY);
  if (upright > 0) {
    const nearLensZ = -length * .272 + width * .118 * .82;
    const pitch = Math.atan2(backY - lensY, length / 2 - .0003 - nearLensZ);
    inner.rotateX(weight * pitch);
    inner.updateMatrixWorld(true);
    m = inner.matrixWorld.elements;
  }
  const horizontal = Math.hypot(m[1], m[9]);
  const lowerFace = m[5] > 0 ? backY : frontY + .000035;
  const inset = m[5] > 0 ? .0003 : screenInset;
  let lowest = m[5] * lowerFace - Math.abs(m[1]) * (width / 2 - radius)
    - Math.abs(m[9]) * (length / 2 - radius) - (radius - inset) * horizontal;
  for (const [x, y] of cameras) {
    const lens = m[5] * lensY + m[1] * width * x - m[9] * length * y - width * .118 * .82 * horizontal;
    lowest = Math.min(lowest, lens);
  }
  outer.position.y += weight * (matY + lift - m[13] - lowest);
  outer.updateMatrixWorld(true);
}

function makeBackMark(CanvasTexture, LinearFilter) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 192;
  const ctx = canvas.getContext('2d');
  ctx.scale(8, 8);
  ctx.fillStyle = 'white';
  ctx.fill(new Path2D('M15.2 4.4C14.4 5.4 13.2 6.1 12 6c-.2-1.3.5-2.7 1.3-3.5.9-1 2.2-1.6 3.3-1.6.1 1.2-.5 2.5-1.4 3.5ZM18.8 12.5c0-2 1.1-3.6 2.8-4.5-1.1-1.4-2.7-2.2-4.4-2.2-2.1 0-3.1 1-4.6 1-1.3 0-2.4-1-4.3-1-3.2.1-5.8 2.9-5.8 6.9 0 4.2 2.8 10 5.8 10 1.5 0 2.4-1 4.3-1s2.6 1 4.2 1c2.2 0 4.5-3.5 5.3-5.9-2-.8-3.3-2.4-3.3-4.3Z'));
  const texture = new CanvasTexture(canvas);
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.generateMipmaps = false;
  return texture;
}

// The same fine surface relief follows the shell through the flip. Mip levels
// average it away at hero distance so the finish doesn't sparkle on a small screen.
function makeFinishGrain(DataTexture, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter) {
  const size = 128, pixels = new Uint8Array(size * size * 4);
  let seed = 7021;
  for (let i = 0; i < pixels.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    pixels[i] = seed >>> 24;
    pixels[i + 1] = (seed >>> 12) & 255;
    pixels[i + 3] = 255;
  }
  const texture = new DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

const vertexShader = `
attribute vec3 finishColor;
attribute vec4 roundTarget;
uniform float u_roundMorph;
attribute float part;
varying vec2 vUv;
varying vec3 vColor, vNormal, vEye, vOffset, vLocal;
varying float vPart;
uniform float u_zoom;
uniform vec2 u_zoomCenter;
#include <taaJitteringVert>
void main() {
  vUv = uv;
  vColor = finishColor;
  vPart = part;
  vNormal = normalMatrix * normal;
  float travel = roundTarget.w > .5 ? u_roundMorph : smoothstep(0., .38, u_roundMorph);
  vLocal = mix(position, roundTarget.xyz, travel);
  vEye = -(modelViewMatrix * vec4(vLocal, 1.)).xyz;
  vOffset = mat3(modelViewMatrix) * (vLocal - vec3(0.,.0143,0.));
  getTAAPositions(vLocal, gl_Position, v_currentFramePosition, v_previousFramePosition);
  gl_Position.xy = (gl_Position.xy - u_zoomCenter * gl_Position.w) * u_zoom + u_zoomCenter * gl_Position.w;
}`;

const fragmentShader = `
varying vec2 vUv;
varying vec3 vColor, vNormal, vEye, vOffset, vLocal;
varying float vPart;
uniform sampler2D u_display;
uniform sampler2D u_roundDisplay;
uniform float u_roundMorph;
uniform sampler2D u_envTexture;
uniform sampler2D u_finishGrain;
uniform sampler2D u_backMark;
uniform sampler2D u_textMap;
uniform float u_textOpacity;
uniform float u_opacity;
#include <taaJitteringFragPars>

// Intersect the reflected sightline with a finite rectangular card. Its extent
// and distance break up the long straight rails as the handset turns.
float cardAt(vec3 origin, vec3 ray, vec3 center, vec3 axis, vec2 halfSize, float feather) {
  vec3 face = normalize(center);
  float facing = dot(ray, face);
  vec3 hit = origin + ray * (dot(center - origin, face) / max(facing,.001)) - center;
  vec3 right = normalize(cross(axis, face));
  vec2 p = abs(vec2(dot(hit,right), dot(hit,cross(face,right)))) - halfSize;
  float dist = length(max(p,0.)) + min(max(p.x,p.y),0.);
  return smoothstep(.04,.2,facing) * (1. - smoothstep(-feather,feather,dist));
}
float softbox(vec3 ray, vec3 center, vec3 axis, vec2 halfSize, float feather) {
  return cardAt(vOffset,ray,center,axis,halfSize,feather);
}
float rectDistance(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q,0.)) + min(max(q.x,q.y),0.) - radius;
}
float railAntenna() {
  float seam = abs(abs(vLocal.z) - (vLocal.z < 0. ? .04366 : .04248));
  float aa = max(.000025, fwidth(seam) * .57);
  return (1.-smoothstep(.00021-aa,.00021+aa,seam)) * smoothstep(.02725,.02755,abs(vLocal.x));
}
// The probe axes stay fixed in the room even during a camera orbit. In the
// opening pose its x/y plane faces the glass, with +y towards the speaker.
vec3 studioVector(vec3 cameraVector) {
  vec3 world = cameraVector * mat3(viewMatrix);
  return vec3(world.x,-world.z,world.y);
}
vec3 railFinish(vec3 reflected, float grazing, bool chrome) {
  vec3 origin = studioVector(vOffset), ray = studioVector(reflected);
  float blur = chrome ? .012 : .033;
  float key = cardAt(origin,ray,vec3(-.082,.030,.052),vec3(.32,1.,.18),vec2(.035,.060),blur);
  float kicker = cardAt(origin,ray,vec3(.082,-.026,.036),vec3(-.35,1.,.23),vec2(.022,.048),blur);
  float canopy = cardAt(origin,ray,vec3(.012,.082,.074),vec3(.87,.33,.12),vec2(.034,.075),blur+.018);
  float sky = .5+.5*dot(ray,normalize(vec3(-.24,.45,.86)));
  vec3 lamps = key*vec3(.82,.90,1.) + kicker*vec3(.92,.75,.55) + canopy*vec3(.40,.43,.46);
  if (chrome) return vec3(.105,.115,.13) + .16*sky + lamps*(.84+.16*grazing);
  // The straight side reflects below the display plane at a three-quarter view.
  float sideCard = cardAt(origin,ray,vec3(.085,-.009,-.040),vec3(-.37,1.,.15),vec2(.018,.047),.023);
  lamps += vec3(.69,.74,.79)*sideCard;
  float grain = texture2D(u_finishGrain,(vLocal.xz+vLocal.y*vec2(.61,.83))*57.).r-.5;
  vec3 dye = vColor*(.47+.34*sky);
  return (dye + lamps*mix(vColor,vec3(.94,.91,.85),.37+.31*grazing)*.67)*(1.+.038*grain);
}
void main() {
  if (u_opacity < 1. && fract(dot(floor(gl_FragCoord.xy), vec2(.75487766,.5698403))) > u_opacity) discard;
  vec3 n = normalize(vNormal), eye = normalize(vEye), r = reflect(-eye,n);
  float edge = pow(1. - clamp(dot(n,eye),0.,1.),4.);
  vec2 envUv = vec2(.5 + atan(r.z,r.x) / 6.283185, .5 - asin(clamp(r.y,-1.,1.)) / 3.141593);
  vec3 env = texture2D(u_envTexture,envUv).rgb;
  float ambient = dot(env / (1. + env),vec3(.2126,.7152,.0722));
  vec3 keyVector = vec3(-.070,.080,.091)-vOffset;
  float keyDistance = dot(keyVector,keyVector);
  float light = max(0.,dot(n,normalize(keyVector))) * clamp(.017 / (.009+keyDistance),.46,1.06);
  float fill = max(0.,dot(n,normalize(vec3(.085,-.032,.043)-vOffset)));
  float card = softbox(r,vec3(-.052,.053,.085),vec3(.16,1.,0.),vec2(.026,.079),.019);
  float strip = softbox(r,vec3(.081,-.023,.044),vec3(-.14,1.,0.),vec2(.009,.054),.010);
  float reflection = .75*card + .46*strip + .15*ambient;
  float broad = pow(max(0.,dot(r,normalize(vec3(-.20,.61,.77)))),6.);
  vec3 color = vColor;
  bool isCut = vPart > 5.5 && vPart < 6.5;
  bool isRear = vPart > 2.5 && vPart < 3.5;
  float canopy=0., negativeFill=0., grain=0.;
  if (vPart < .5 || isCut || isRear) {
    // Broad fabric diffusion, a black card and a narrow kicker read as distinct
    // reflected shapes on metal. The dye colours the reflection itself.
    vec2 finishUv = vLocal.xz + vLocal.y * vec2(.61,.83);
    vec2 grit = texture2D(u_finishGrain,finishUv*57.).rg - .5;
    grain = grit.x + .35*grit.y;
    canopy = softbox(r,vec3(-.022,.044,.102),vec3(-.47,1.,0.),vec2(.061,.118),.047);
    negativeFill = softbox(r,vec3(.055,-.013,.089),vec3(-.49,1.,0.),vec2(.027,.130),.031);
    float sky = .5+.5*dot(r,normalize(vec3(-.48,.74,.53)));
    vec3 metal = vColor*(.29+.20*light+.10*fill+.27*sky+.18*ambient);
    vec3 reflectedKey = mix(vColor,vec3(1.,.90,.78),.39+.40*edge);
    metal += reflectedKey*(.34*canopy+.23*card+.08*broad);
    metal *= 1.-.50*negativeFill;
    metal += mix(vColor,vec3(.78,.86,.99),.62)*strip*(isCut ? .50 : .28);
    color = metal*(1.+grain*(isCut ? .035 : .084));
    if (vPart < .5 && vLocal.y < ${(backY-.00125).toFixed(6)}) {
      vec2 position = vec2(vLocal.x,-vLocal.z);
      float seatDistance = ${cameras.map(([x,y]) => `distance(position,vec2(${(x*width).toFixed(6)},${(y*length).toFixed(6)}))`).reduce((a,b)=>`min(${a},${b})`)};
      color *= mix(.71,1.,smoothstep(.00672,.00794,seatDistance));
    }
  }
  // Rail antennas are flush inlays cut through the entire rolled edge.
  if (vPart < .5 || (vPart > 5.5 && vPart < 6.5)) {
    // A black studio flag opposite the key takes light out of the front bevel.
    // Its reflection stays in camera space as the body rotates underneath it.
    float flag = softbox(r,vec3(.037,-.058,.080),vec3(.8,1.,0.),vec2(.054,.075),.029);
    color *= 1. - .54*flag*smoothstep(.0159,.01725,vLocal.y);
    color = mix(color,vec3(.184,.123,.089) * (.66+.28*light+.21*ambient),railAntenna()*.93);
  }
  if (vPart > .5 && vPart < 1.5) {
    // Filter to the projected pixel footprint, then restore local stroke contrast.
    vec2 dx=dFdx(vUv), dy=dFdy(vUv);
    vec3 panel = texture2D(u_display,vUv,-.50).rgb;
    vec3 around = .25*(texture2D(u_display,vUv+dx,-.50).rgb + texture2D(u_display,vUv-dx,-.50).rgb
                     + texture2D(u_display,vUv+dy,-.50).rgb + texture2D(u_display,vUv-dy,-.50).rgb);
    panel = clamp(panel+clamp(.58*(panel-around),vec3(-.10),vec3(.12)),0.,1.);
    color = panel;
    if (u_roundMorph > 0.) {
      // The original handset turns through half a revolution as the hand catches it.
      // Sample the dial in physical coordinates so the numerals stay undistorted.
      vec2 face = vec2(-vLocal.x,vLocal.z);
      vec3 dial = texture2D(u_roundDisplay,.5 + face / ${(2*dialScreenRadius).toFixed(7)},-.25).rgb;
      float halfHeight = mix(${(length/2-screenInset).toFixed(6)}, ${dialScreenRadius.toFixed(6)}, u_roundMorph);
      float scan = mix(-1.22,1.22,smoothstep(.07,.73,u_roundMorph)) - face.y / halfHeight;
      color = mix(panel,dial,smoothstep(-.15,.15,scan));
      vec2 centers = vec2(${(width/2-radius).toFixed(6)}, ${(length/2-radius).toFixed(6)}) * (1. - u_roundMorph);
      float rFace = mix(${(radius-screenInset).toFixed(6)}, ${dialScreenRadius.toFixed(6)}, u_roundMorph);
      float inset = rFace - length(max(abs(face) - centers,0.));
      float track = 1. - smoothstep(.00012,.00032+fwidth(inset),abs(inset-.00069));
      float sweep = .5 + .5*cos(2.*atan(face.y,face.x)-u_roundMorph*9.);
      color += vec3(.94,.63,.40)*track*pow(sweep,3.)*sin(u_roundMorph*3.141593);
    }
  } else if (vPart > 1.5 && vPart < 2.5) {
    vec2 p = 2.*vUv-1.;
    float radius = length(p);
    // Look through the flat cover into the curved optical element beneath it.
    // The emitter is shared; each module's offset from it changes the glint.
    vec2 axis = normalize(vec2(.18,.85) + r.xy*.38);
    vec2 offset = p - r.xy*.14 - vLocal.xz*1.5;
    float inner = length(offset);
    float arc = dot(offset/max(inner,.001),axis);
    float rim = exp(-abs(radius-.91)*84.);
    float iris = exp(-abs(inner-.38)*12.);
    float glint = exp(-abs(inner-.32)*42.)*smoothstep(.70,.97,arc);
    vec2 spot = offset - axis*.20 + vec2(-.065,.018);
    float lamp = exp(-dot(spot,spot*vec2(55.,140.)));
    color = vec3(.028,.030,.039)*(.80+.32*radius)
      + vec3(.048,.050,.069)*iris + vec3(.105,.110,.13)*rim
      + vec3(.68,.79,.90)*glint*.72 + vec3(.46,.51,.65)*lamp*.70
      + vec3(.070,.078,.11)*iris*smoothstep(.15,.85,-arc) + vec3(.016)*reflection;
  } else if (vPart > 2.5 && vPart < 3.5) {
    // Matt ceramic insert below the camera shoulder blends into the aluminium housing.
    float d = rectDistance((vUv-vec2(.5,.365))*vec2(1.,2.081),vec2(.436,.645),.094);
    float aa = max(.0008,fwidth(d));
    float panel = 1.-smoothstep(-aa,aa,d);
    // A softly etched insert picks up the same studio as the unibody, with
    // softer contrast and a paler orange ground. Leave the milled perimeter visible.
    vec3 ceramic = vec3(.81,.427,.226)*(.77+.15*light+.095*ambient+.055*broad);
    float silk = softbox(r,vec3(-.053,.024,.101),vec3(-.58,1.,0.),vec2(.027,.16),.062);
    ceramic += vec3(.118,.091,.067)*silk + vec3(.044,.043,.045)*canopy;
    ceramic *= (1.-.19*negativeFill)*(1.+.034*grain);
    color = mix(color,ceramic,panel);
    color *= 1.-.15*(1.-smoothstep(0.,.0026+aa,abs(d)));
    vec2 mark = (vec2(1. - vUv.x,vUv.y) - vec2(.5,.45)) * vec2(5.7,11.85) + .5;
    if (all(greaterThan(mark,vec2(0.))) && all(lessThan(mark,vec2(1.)))) {
      vec3 polished = vec3(.32,.20,.14)*(.64+.30*light+.17*ambient)
        + vec3(.75,.57,.44)*(.54*card+.42*strip+.18*canopy);
      color = mix(color,mix(color*.84,polished,.30),texture2D(u_backMark, mark).a);
    }
    vec2 inscription = (vec2(1. - vUv.x,vUv.y) - vec2(.5,.23)) * vec2(1.3,5.7) + .5;
    if (all(greaterThan(inscription,vec2(0.))) && all(lessThan(inscription,vec2(1.)))) {
      color *= 1. - .62 * u_textOpacity * texture2D(u_textMap, inscription).b;
    }
  } else if (vPart > 3.5 && vPart < 4.5) {
    color = vColor*(.69+.20*light) + vec3(.045+.16*edge)*reflection;
  } else if (vPart > 4.5 && vPart < 5.5) {
    color = vColor*(.69+.27*light) + .007*ambient;
  } else if (vPart > 5.5 && vPart < 6.5) {
    color += mix(vColor,vec3(.87,.83,.77),.62)*(.10*broad+.16*card+.085*strip);
  } else if (vPart > 7.5) {
    color = railFinish(r,edge,vPart<8.5);
    color = mix(color,vec3(.12,.105,.094)*(.74+.26*light),railAntenna()*.93);
  } else if (vPart > 6.5) {
    vec2 p = 2.*vUv-1.;
    float radial = length(p);
    float dish = smoothstep(.42,.83,radial)*(1.-smoothstep(.82,.99,radial));
    color = vColor*(.82+.13*light-.18*radial+.10*dish)
      + vec3(.13,.15,.18)*dish*(.5+.5*dot(p,vec2(.38,.92))) + .035*card;
  }
  if (u_roundMorph > 0. && (vPart > 7.5 || isRear)) {
    vec3 titanium = railFinish(r,edge,true)*vec3(.60,.575,.565);
    if (isRear) titanium = vec3(.155,.145,.143)*(.74+.27*light+.22*ambient+.20*canopy)*(1.+.046*grain);
    color = mix(color,titanium,smoothstep(.12,.88,u_roundMorph));
  }
  gl_FragColor = vec4(color,0.);
  #include <taaJitteringFrag>
}`;

// In the settled, face-on hero the browser can composite the live OLED at device
// resolution. The scene still draws the real gasket, glass lip and sensor island.
function nativeHeroPanel(surface, mesh, camera, uniforms, host) {
  const w = width - 2*screenInset, h = length - 2*screenInset;
  const cssW = 393, cssH = 852;
  const rx = (radius-screenInset)*cssW/w, ry = (radius-screenInset)*cssH/h;
  const islandW = width*.237*cssW/w + 1.4, islandH = length*.032*cssH/h + 1.4;
  const islandY = (.5 - length*.443/h)*cssH - islandH/2;
  function roundedPath(x,y,bw,bh,a,b) {
    return `M${x+a} ${y}h${bw-2*a}a${a} ${b} 0 0 1 ${a} ${b}v${bh-2*b}a${a} ${b} 0 0 1 ${-a} ${b}h${2*a-bw}a${a} ${b} 0 0 1 ${-a} ${-b}v${2*b-bh}a${a} ${b} 0 0 1 ${a} ${-b}Z`;
  }
  const border = roundedPath(.5,.5,cssW-1,cssH-1,rx-.5,ry-.5);
  const island = roundedPath((cssW-islandW)/2,islandY,islandW,islandH,length*.016*cssW/w+.7,islandH/2);
  const mask = `path(evenodd,"${border} ${island}")`;
  if (!CSS.supports('clip-path',mask)) return;
  const style = surface.style;
  style.cssText = `display:none;position:fixed;top:0;left:0;width:${cssW}px;height:${cssH}px;transform-origin:0 0;pointer-events:none;clip-path:${mask}`;
  surface.setAttribute('aria-hidden','true');
  surface.hidden = true;
  host.after(surface);
  const corners = Array.from({length:4},()=>mesh.position.clone());
  const hide = () => {
    if (!surface.hidden) { style.display='none'; surface.hidden=true; }
  };
  let suspended=false, lastTransform;
  const resume = () => { suspended=false; };
  window.addEventListener('pageshow',resume);
  window.addEventListener('pagehide',event=>{
    suspended=true;
    hide();
    if (!event.persisted) {
      window.removeEventListener('pageshow',resume);
      surface.remove();
    }
  });
  return function place(enabled) {
    if (!enabled || suspended || window.scrollY>1) return hide();
    const zoom=uniforms.u_zoom.value, center=uniforms.u_zoomCenter.value;
    mesh.updateWorldMatrix(true,false);
    const halfWidth=host.clientWidth/2, halfHeight=host.clientHeight/2;
    for (let i=0;i<4;i++) {
      const p=corners[i].set((i%2-.5)*w,displayY,(Math.floor(i/2)-.5)*h);
      p.applyMatrix4(mesh.matrixWorld).project(camera);
      p.x=(1+center.x+(p.x-center.x)*zoom)*halfWidth;
      p.y=(1-center.y-(p.y-center.y)*zoom)*halfHeight;
    }
    const [tl,tr,bl,br]=corners, ax=tr.x-tl.x, ay=tr.y-tl.y, bx=bl.x-tl.x, by=bl.y-tl.y;
    const flatness=Math.hypot(tr.x+bl.x-tl.x-br.x,tr.y+bl.y-tl.y-br.y);
    const aspect=Math.hypot(ax,ay)/Math.hypot(bx,by)/(w/h);
    if (ax*by-ay*bx<=0 || tl.z<=-1 || tl.z>=1 || flatness>.24 || Math.abs(aspect-1)>.015) return hide();
    const transform=`matrix(${ax/cssW},${ay/cssW},${bx/cssH},${by/cssH},${tl.x},${tl.y})`;
    if (transform!==lastTransform) { style.transform=transform; lastTransform=transform; }
    if (surface.hidden) { style.display='block'; surface.hidden=false; }
    return true;
  };
}

export function createPhoneModel({ BufferGeometry, Float32BufferAttribute, CanvasTexture, LinearFilter,
  DataTexture, RepeatWrapping, LinearMipmapLinearFilter,
  ShaderMaterial, TAAMesh, sharedUniforms, textMap, camera, canvas, acceptsInput, onTextureHandoff }) {
  const geometry = buildGeometry(BufferGeometry, Float32BufferAttribute);
  const display = createPhoneDisplay();
  const dial = createWorkoutDial(CanvasTexture,LinearFilter,LinearMipmapLinearFilter,display);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) display.pause();
  });
  let artReady = false;
  display.ready.then(() => { artReady = true; }).catch(() => {});
  const screen = new CanvasTexture(display.canvas);
  screen.minFilter = LinearMipmapLinearFilter;
  screen.magFilter = LinearFilter;
  screen.generateMipmaps = true;
  const uniforms = {
    u_roundDisplay: { value: dial.texture },
    u_roundMorph: sharedUniforms.u_roundMorph,
    u_finishGrain: { value: makeFinishGrain(DataTexture, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter) },
    u_display: { value: screen }, u_backMark: { value: makeBackMark(CanvasTexture, LinearFilter) },
    u_envTexture: sharedUniforms.u_envTexture, u_zoom: sharedUniforms.u_zoom,
    u_zoomCenter: sharedUniforms.u_zoomCenter, u_textMap: textMap, u_textOpacity: { value: 0 },
  };
  function handset() {
    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...uniforms, u_opacity: { value: 1 } } });
    return new TAAMesh(geometry, material);
  }
  const main = handset();
  const stableDialMVP = main.matrixWorld.clone();
  const eye = main.position.clone(), center = eye.clone(), normal = eye.clone();
  const clipMatrix = main.matrixWorld.clone();
  function lcdVisible(phone) {
    if (!phone.visible || phone.material.uniforms.u_opacity.value <= 0) return false;
    if (!camera) return true;
    phone.updateWorldMatrix(true,false);
    center.set(0,displayY,0).applyMatrix4(phone.matrixWorld);
    normal.set(0,1,0).transformDirection(phone.matrixWorld);
    eye.setFromMatrixPosition(camera.matrixWorld).sub(center);
    if (eye.dot(normal) < -.025*eye.length()) return false;
    // Test the four display corners in the same zoomed clip space as the
    // vertex shader. A shared outside plane culls the whole display. The
    // small margin keeps edge pixels live during jitter and edge-on flips.
    clipMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(phone.matrixWorld);
    const m=clipMatrix.elements, zoom=uniforms.u_zoom.value, focus=uniforms.u_zoomCenter.value;
    const morph=uniforms.u_roundMorph.value;
    const halfW=width/2+(dialRadius-width/2)*morph, halfH=length/2+(dialRadius-length/2)*morph;
    let outside=63;
    for (let i=0; i<4; i++) {
      const x=i&1 ? halfW : -halfW, z=i&2 ? halfH : -halfH;
      const w=m[3]*x+m[7]*displayY+m[11]*z+m[15], pad=1.03*w;
      const px=zoom*(m[0]*x+m[4]*displayY+m[8]*z+m[12])+(1-zoom)*focus.x*w;
      const py=zoom*(m[1]*x+m[5]*displayY+m[9]*z+m[13])+(1-zoom)*focus.y*w;
      const pz=m[2]*x+m[6]*displayY+m[10]*z+m[14];
      outside &= (px < -pad ? 1 : 0) | (px > pad ? 2 : 0) |
                 (py < -pad ? 4 : 0) | (py > pad ? 8 : 0) |
                 (pz < -pad ? 16 : 0) | (pz > pad ? 32 : 0);
    }
    return outside===0;
  }
  let textureDirty=false, wasNative=false;
  const placePanel = camera && canvas && acceptsInput && nativeHeroPanel(display.canvas,main,camera,uniforms,canvas);
  if (camera && canvas && acceptsInput) {
    const project = projectedPhonePoint(main, camera, uniforms, canvas, displayY);
    wirePhoneInput(document, display, project, () => artReady && acceptsInput());
  }
  return {
    main, dialTexture: dial.texture,
    // Invert the homography of the display plane using the unjittered camera. The
    // depth buffer determines visibility only; it never sets the sample coordinates.
    projectDial(clipToDialUV) {
      stableDialMVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
        .multiply(main.matrixWorld);
      const m = stableDialMVP.elements, r = dialScreenRadius;
      // UV (0,0) is local (+radius, displayY, -radius); clip W is the third row.
      clipToDialUV.set(
        -2*r*m[0], 2*r*m[8],  r*(m[0]-m[8])  + displayY*m[4] + m[12],
        -2*r*m[1], 2*r*m[9],  r*(m[1]-m[9])  + displayY*m[5] + m[13],
        -2*r*m[3], 2*r*m[11], r*(m[3]-m[11]) + displayY*m[7] + m[15]
      ).invert();
    },
    hidePanel() { placePanel?.(false); },
    // Use the same jittered projection that wrote the depth attachment this frame.
    screenMatrices(matrices, projection) {
      if (!main.visible) return 0;
      matrices[0].multiplyMatrices(projection, camera.matrixWorldInverse)
        .multiply(main.matrixWorld).invert();
      return 1;
    },
    update(time, engraved) {
      uniforms.u_textOpacity.value = engraved ? 1 : 0;
      // Keep the XD tour in sync without repainting its hidden high-resolution display.
      const covered=canvas?.hasAttribute('data-flow-covered');
      if (!covered) camera?.updateWorldMatrix(true,false);
      const nativeVisible=placePanel?.(!covered && artReady && time>=2.15 && acceptsInput());
      // By .76 the scan in the fragment shader has replaced every LCD pixel.
      const morph=uniforms.u_roundMorph.value;
      const needsLcd=!covered && morph<.76 && !nativeVisible && lcdVisible(main);
      if (artReady && display.update(time >= 1 ? time : 0, nativeVisible || needsLcd)) textureDirty=true;
      if (!covered && morph>0.) dial.update();
      if (textureDirty && needsLcd) {
        screen.needsUpdate=true;
        textureDirty=false;
      }
      if (wasNative && !nativeVisible) onTextureHandoff?.();
      wasNative=!!nativeVisible;
    },
  };
}
