import '../phone-screen.js?v=flow-xd-workout-face-1';
import { drawPhoneDraft } from './phone-opening.js';
import { phoneSize } from './phone-dimensions.js';
import { fromCanvas, wirePhoneInput } from './phone-input.js?v=20261216-read';

const stage = document.querySelector('.phone-stage');
const handset = stage.querySelector('.handset');
const canvas = stage.querySelector('canvas[data-outline]');
const context = canvas.getContext('2d');
const screen = document.createElement('amf-phone-screen');
const glass = stage.querySelector('.screen');
screen.display.ready.then(() => {
  glass.querySelector('img').replaceWith(screen);
  const surface = screen.display.canvas;
  wirePhoneInput(surface, screen.display,
    (x, y, inside) => fromCanvas(surface, x, y, inside),
    () => screen.hasAttribute('active') && !document.hidden);
}).catch(() => { /* Keep the exported artboard visible if decoding fails. */ });
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const lamp = document.createElement('canvas');
lamp.width = lamp.height = 255;
const lampContext = lamp.getContext('2d');
const glow = lampContext.createRadialGradient(127.5, 127.5, 0, 127.5, 127.5, 128);
glow.addColorStop(0, 'rgb(255 255 255 / .18)');
glow.addColorStop(1, 'transparent');
lampContext.fillStyle = glow;
lampContext.fillRect(0, 0, 255, 255);

const clamp = value => Math.max(0, Math.min(1, value));
const grow = fraction => {
  const t = clamp(fraction) - 1;
  return 1 + 2.70158 * t ** 3 + 1.70158 * t ** 2;
};

let start, frame;
function settle() {
  cancelAnimationFrame(frame);
  canvas.hidden = true;
  handset.style.removeProperty('opacity');
  if (!screen.hasAttribute('active')) screen.setAttribute('active', '');
}

function draw(now) {
  start ??= now;
  const time = (now - start) / 1000;
  const reveal = clamp(time - 1.1);
  const width = stage.clientWidth, height = stage.clientHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(width * dpr), h = Math.round(height * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h;
  }
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);
  const outer = handset.offsetHeight / 2 * phoneSize.originalDiameter / phoneSize.length *
    (.2 + .8 * grow((time - .2) / .5));
  const innerRatio = 239 / 520 + (466 / 536 - 239 / 520) * Math.sin(clamp(reveal / .3) * Math.PI / 2);
  const inner = outer * innerRatio * (.2 + .8 * grow((time - .2) / .7));
  const centerOffset = handset.offsetTop + handset.offsetHeight / 2 - height / 2;
  drawPhoneDraft(context, {width, height, centerOffset, outer, inner, alpha: 1 - reveal,
    sectorAlpha: (1 - reveal) * clamp((time - .5) * 2), progress: clamp(time / 1.1),
    dashPhase: time * 100 / Math.max(1, outer * 2 * Math.PI), gridLight: lamp});
  handset.style.opacity = String(clamp(reveal * 2));
  if (reveal >= 1) settle();
  else frame = requestAnimationFrame(draw);
}

if (reducedMotion.matches || !context) settle();
else {
  handset.style.opacity = '0';
  frame = requestAnimationFrame(draw);
  reducedMotion.addEventListener('change', settle, {once: true});
  window.addEventListener('pagehide', settle, {once: true});
}
