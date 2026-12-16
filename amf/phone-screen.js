import { createPagePainter, loadWorkflowArt } from './phone-workflow.js?v=flow-motion-metal-2';
import { createPrototypePlayer } from './phone-xd-player.js?v=flow-fast-scroll-1';
import { loadPhoneArt } from './phone-art.js';

// Coordinates are from the 393 × 852 dashboard artboard in the final XD.
// Each widget's source box is expressed in the 2× atlas coordinate system.
const artboardWidth = 393;
const artboardHeight = 852;
export const endTime = 1.88;
const parts = [
  // name, atlas x/y/width/height, artboard x/y, start, duration, motion
  ['status', 0,0,786,92, 0,5, 0,.28,'appear'],
  ['timer', 204,94,498,184, 16,74, .02,.43,'rise'],
  ['timer-play', 788,0,84,86, 37,99, .21,.26,'play'],
  ['timer-time', 0,94,202,96, 156,92, .30,.32,'readout'],
  ['settings', 704,94,98,96, 300,96, .16,.43,'turn'],
  ['help', 804,94,38,38, 359,70, .36,.25,'pop'],
  ['heart', 230,280,438,142, 16,184, .22,.40,'rise'],
  ['heart-chart', 0,280,228,98, 110,195, .58,.55,'trace'],
  ['interval', 670,280,128,128, 245,188, .34,.46,'ring'],
  ['calories', 800,280,128,128, 317,188, .42,.48,'ring'],
  ['lift', 0,424,128,128, 16,261, .42,.40,'pop'],
  ['date', 130,424,138,116, 88,266, .48,.37,'readout'],
  ['steps', 432,424,436,116, 163,266, .48,.39,'rise'],
  ['step-chart', 270,424,160,70, 288,278, .76,.5,'trace'],
  ['player', 0,594,738,222, 12,333, .59,.43,'rise'],
  ['cover-thumb', 870,424,132,132, 304,347, .79,.34,'pop'],
  ['playhead', 0,558,554,34, 57,419, .94,.46,'trace'],
  ['album-left', 0,818,398,398, 21,475, .81,.55,'fan-left'],
  ['album-right', 400,818,398,418, 180,475, .86,.55,'fan-right'],
  ['album-front', 0,1238,454,474, 85,451, .87,.53,'cover'],
  ['workout', 456,1238,231,68, 140,675, 1.05,.36,'readout'],
  ['voice', 689,1238,328,262, 115,710, 1.19,.69,'breathe'],
];

const artByScale = new Map();
function dashboardArt(scale) {
  if (!artByScale.has(scale)) {
    artByScale.set(scale, Promise.all([
      loadPhoneArt('wallpaper.webp'), loadPhoneArt('widgets.webp',scale), loadPhoneArt('readouts.webp',scale)
    ]).then(([paper,widgets,digits]) => ({paper,widgets,digits,scale}))
      .catch(() => loadPhoneArt('dashboard.webp',scale).then(still => ({still,scale}))));
  }
  return artByScale.get(scale);
}

function paintWidget(ctx, atlas, part, time) {
  const [,sx,sy,sw,sh,x,y,start,duration,motion] = part;
  const t = Math.min(1, (time - start) / duration);
  if (t <= 0) return;
  const width = sw / 2;
  const height = sh / 2;
  const density = atlas.width / 1024;
  if (t === 1) {
    ctx.drawImage(atlas, sx*density,sy*density,sw*density,sh*density, x,y,width,height);
    return;
  }
  const lag = (1 - t) ** 3;
  let scale = 1;
  let angle = 0;
  let dx = 0;
  let dy = 0;
  ctx.save();
  ctx.globalAlpha = Math.min(1, t * 3);
  switch (motion) {
    case 'rise': dy = 14 * lag; break;
    case 'play': dx = -8 * lag; scale = 1 - .30 * lag; break;
    case 'readout': dy = 7 * lag; break;
    case 'turn': angle = -.8 * lag; scale = 1 - .24 * lag; break;
    case 'pop': scale = 1 - .25 * lag; break;
    case 'cover': dy = 23 * lag; scale = 1 - .13 * lag; break;
    case 'fan-left': dx = 48 * lag; angle = .07 * lag; break;
    case 'fan-right': dx = -48 * lag; angle = -.07 * lag; break;
    case 'breathe':
      scale = 1 - .30 * lag + .10 * Math.sin(t * Math.PI);
      break;
    case 'trace':
      // Reveal the source waveform without changing its sample heights or labels.
      ctx.beginPath();
      ctx.rect(x, y, width * (1 - (1 - t) ** 2), height);
      ctx.clip();
      break;
    case 'ring': {
      const cx = x + width / 2;
      const cy = y + height / 2;
      ctx.fillStyle = '#0b0806';
      ctx.beginPath();
      ctx.arc(cx,cy, width / 2,0,Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx,cy);
      ctx.arc(cx,cy, width / 2 + 1,-Math.PI / 2,(1 - lag) * Math.PI * 2 - Math.PI / 2);
      ctx.closePath();
      ctx.clip();
      break;
    }
  }
  ctx.translate(x + width/2 + dx, y + height/2 + dy);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.drawImage(atlas, sx*density,sy*density,sw*density,sh*density, -width/2,-height/2,width,height);
  ctx.restore();
}

const digitAdvances = [
  [26.97,20.47,25.47,26.47,27.47,26.47,26.97,23.97,27.47,26.97,13.97,19.47],
  [17.48,12.98,16.48,16.98,17.48,16.98,17.98,15.98,17.48,17.98,6.48,12.48],
  [6.18,4.68,6.18,6.18,6.68,6.18,6.18,5.68,6.68,6.18,3.18,4.68],
];

export function readout(ctx, digits, value, row, x, baseline, scale = 1, maxWidth = Infinity, align = 'left') {
  const indices = Array.from(String(value), char => '0123456789:-'.indexOf(char));
  const widths = digitAdvances[row];
  const width = indices.reduce((sum, index) => sum + widths[index], 0);
  const horizontal = Math.min(scale, maxWidth / width);
  const density = digits.width / 768;
  if (align === 'right') x -= width * horizontal;
  if (align === 'center') x -= width * horizontal / 2;
  for (const i of indices) {
    ctx.drawImage(digits, i*64*density,row*96*density,64*density,96*density, x,baseline-39*scale,32*horizontal,48*scale);
    x += widths[i] * horizontal;
  }
}

const voice = parts.find(part => part[0] === 'voice');
const play = parts.find(part => part[0] === 'timer-play');
const durationLabel = seconds => Math.floor(seconds/60) + ':' + String(seconds % 60).padStart(2,'0');
const stepHeights = [295,296.5,297.5,295.5,293,292.5,296,298.5,295,291,289.5,291.5,295,295.5,294.5,295.5,297.5,
  298.5,297.5,292,285,282.5,283.5,290,293.5,293,292.5,291.5,293.5,296,297.5,297.5,296,294.5];

// Original source pixels form the stationary plate behind the live instruments.
// Preparing this once also keeps the translucent player and its wallpaper in register.
function livePlate(art) {
  if (art.plate) return art.plate;
  const plate = document.createElement('canvas');
  plate.width = artboardWidth * art.scale;
  plate.height = artboardHeight * art.scale;
  const ctx = plate.getContext('2d');
  ctx.scale(art.scale,art.scale);
  ctx.drawImage(art.paper,0,0,artboardWidth,artboardHeight);
  for (const p of parts) {
    if (p !== voice && p !== play && p[0] !== 'playhead' && p[0] !== 'timer-time') paintWidget(ctx,art.widgets,p,endTime);
  }
  ctx.fillStyle = '#000';
  ctx.fillRect(26,211,38,29);
  ctx.fillRect(171,279,67,32);
  ctx.fillStyle = '#0b0806';
  ctx.fillRect(331,203,36,20);
  for (const [x,w] of [[20,35],[334,40]]) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x,418,w,15); ctx.clip();
    ctx.drawImage(art.paper,0,0,artboardWidth,artboardHeight);
    ctx.fillStyle='rgba(10,8,5,.631)'; ctx.fillRect(x,418,w,15);
    ctx.restore();
  }
  art.plate = plate;
  return plate;
}

function listeningOrb(ctx, atlas, time) {
  const listen = Math.min(1, time / .6, Math.max(0, (5.2 - time) / .6));
  const wave = .5 - .5 * Math.cos(time * Math.PI * 1.7);
  ctx.save();
  ctx.translate(200.5, 783.3);
  ctx.strokeStyle = 'rgba(152,199,248,' + .33 * listen * (1 - wave) + ')';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 44 + 14 * wave, 0, Math.PI * 2); ctx.stroke();
  const scale = 1 + (.035 + .065 * wave) * listen;
  ctx.scale(scale, scale);
  ctx.translate(-200.5, -783.3);
  paintWidget(ctx, atlas, voice, endTime);
  ctx.restore();
}

function workoutReadings(elapsed, intensity) {
  const second = Math.floor(elapsed);
  // Presentation playback starts at the artboard's sample values.
  const bpm = Math.round(90 + 18 * intensity + 3 * Math.sin(second * .16) + 2 * Math.sin(second * .41));
  const steps = 1087 + Math.floor(elapsed * 1.55 + .15 * Math.sin(elapsed * .7));
  const calories = 300 + Math.floor(elapsed / 13);
  const position = (37 + elapsed) % 194;
  const trackRatio = position < 37 ? position / 37 * .242 : .242 + (position-37)/157*.758;
  return {second,trainingTime:durationLabel(second),bpm,steps,calories,position,trackRatio};
}

function paintSession(ctx, art, elapsed, intensity = 0, extraBeats = 0) {
  const {trainingTime,bpm,steps,calories,position,trackRatio} = workoutReadings(elapsed,intensity);
  const cycles = elapsed * 1.5 + extraBeats + (1 - Math.cos(elapsed * .16)) / 3.2
    + (1 - Math.cos(elapsed * .41)) / 12.3;
  const phase = cycles % 1;
  // Quick upstroke and a longer release, continuous across beat boundaries.
  const pulse = phase < .14 ? phase / .14 : (1 - phase) / .86;
  const beat = (.5 - .5 * Math.cos(Math.PI * pulse)) ** 2;
  ctx.drawImage(livePlate(art),0,0,artboardWidth,artboardHeight);
  const running = Math.min(1,elapsed/.30);
  if (running < 1) {
    ctx.globalAlpha = 1 - running;
    paintWidget(ctx,art.widgets,play,endTime);
  }
  ctx.globalAlpha = running;
  ctx.fillStyle = '#ffb157';
  ctx.beginPath(); ctx.roundRect(45,107,7,26,2); ctx.roundRect(58,107,7,26,2); ctx.fill();
  ctx.globalAlpha = 1;
  readout(ctx,art.digits,trainingTime,0,257,134,1,138,'right');
  readout(ctx,art.digits,bpm,1,28,237,1,36);
  readout(ctx,art.digits,steps,1,175,305,1,63);
  readout(ctx,art.digits,calories,1,333,220,18/28,34);

  // The daily heart history stays intact; its newest sample follows the pulse.
  ctx.fillStyle = 'rgba(224,91,57,' + (.32 + .56*beat) + ')';
  const sampleHeight = 5 + (bpm - 90) * .4 + 3 * beat;
  ctx.fillRect(185.1,224-sampleHeight,1.6,sampleHeight);
  ctx.beginPath(); ctx.arc(185.9,224-sampleHeight,.9+beat*.35,0,2*Math.PI); ctx.fill();

  // Sweep the stopwatch hand inside its fixed face and extend the calorie ring.
  ctx.save();
  ctx.beginPath(); ctx.arc(277,220,13,0,Math.PI*2); ctx.clip();
  ctx.translate(277,220); ctx.rotate(elapsed*Math.PI/30);
  const density = art.widgets.width / 1024;
  ctx.drawImage(art.widgets,670*density,280*density,128*density,128*density,-32,-32,64,64);
  ctx.restore();
  const initialArc = Math.PI*.76;
  const calorieArc = Math.min(1.48*Math.PI,initialArc+elapsed/13/480*Math.PI*2);
  if (calorieArc > initialArc) {
    ctx.strokeStyle = '#dd4471'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(349,220,29.25,initialArc,calorieArc); ctx.stroke();
  }

  // Follow the purple history trace; its shape comes from the XD widget.
  const pos = (elapsed * .24 % 1) * (stepHeights.length - 1);
  const seg = Math.floor(pos);
  const y = stepHeights[seg] + (stepHeights[seg+1] - stepHeights[seg]) * (pos - seg);
  ctx.fillStyle = 'rgba(161,128,250,.88)';
  ctx.beginPath(); ctx.arc(296 + 2*pos,y,1.15,0,Math.PI*2); ctx.fill();

  const trackDuration = 194;
  const trackTime = Math.floor(position);
  ctx.lineCap='round'; ctx.lineWidth=4.5;
  ctx.strokeStyle='rgba(238,238,238,.36)';
  ctx.beginPath(); ctx.moveTo(60,425.5); ctx.lineTo(329,425.5); ctx.stroke();
  ctx.strokeStyle='#f2f2ef';
  ctx.beginPath(); ctx.moveTo(60,425.5); ctx.lineTo(60+269*trackRatio,425.5); ctx.stroke();
  ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(60+269*trackRatio,423); ctx.lineTo(60+269*trackRatio,428); ctx.stroke();
  readout(ctx,art.digits,durationLabel(trackTime),2,27,429,1,29);
  readout(ctx,art.digits,'-'+durationLabel(trackDuration-trackTime),2,341,429,1,33);

  const breathing = 1 + .035 * Math.sin(elapsed * Math.PI / 2.6);
  ctx.save();
  ctx.translate(200.5,783.3); ctx.scale(breathing,breathing); ctx.translate(-200.5,-783.3);
  paintWidget(ctx,art.widgets,voice,endTime);
  ctx.restore();
  return beat;
}

function preferredScale() {
  if (navigator.connection?.saveData || navigator.deviceMemory <= 4) return 2;
  return devicePixelRatio >= 2 || innerWidth * devicePixelRatio >= 1024 ? 3 : 2;
}

export function createPhoneDisplay({pixelRatio = preferredScale()} = {}) {
  const scale = pixelRatio >= 3 ? 3 : 2;
  const canvas = document.createElement('canvas');
  canvas.width = artboardWidth * scale;
  canvas.height = artboardHeight * scale;
  const ctx = canvas.getContext('2d', {alpha:false});
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let art, painter, extraRequested=false, fallbackPainted=false, onChange;
  const invalidate=()=>{
    if (onChange) queueMicrotask(onChange);
  };
  const player=createPrototypePlayer({
    page(...args){ painter.page(...args); },
    transition(...args){ painter.transition(...args); },
    isAnimated(id,age){ return painter.isAnimated?.(id,age) ?? true; },
  },invalidate,scale);
  const ready=Promise.all([dashboardArt(scale),player.ready]).then(([data])=>{
    art=data;
    painter=createPagePainter(art,(target,source,...state)=>{
      if (!source.still) return paintSession(target,source,...state);
      target.drawImage(source.still,0,0,artboardWidth,artboardHeight);
      return 0;
    },(target,atlas,t)=>{if(atlas)listeningOrb(target,atlas,t);});
  });
  if (ctx) {
    ctx.scale(scale,scale);
    ctx.fillStyle='#171515'; ctx.fillRect(0,0,artboardWidth,artboardHeight);
  }
  function requestArtwork() {
    if (extraRequested) return;
    extraRequested=true;
    loadWorkflowArt(scale).then(images=>{if(images)player.setArtwork(images);});
  }
  function update(elapsedSeconds = Infinity, paintVisible = true) {
    if (!ctx || !art || document.hidden) return false;
    const running=Number.isFinite(elapsedSeconds) && elapsedSeconds>.02 && !media.matches;
    if (running) requestArtwork();
    if (player.draw(ctx,running,media.matches,paintVisible)) return true;
    if (paintVisible && !canvas.dataset.xdBoard && !fallbackPainted) {
      fallbackPainted=true;
      if (art.still) ctx.drawImage(art.still,0,0,artboardWidth,artboardHeight);
      else ctx.drawImage(livePlate(art),0,0,artboardWidth,artboardHeight);
      return true;
    }
    return false;
  }
  return {canvas,ready,update,pause:player.pause,canDrag:player.canDrag,
    readWorkout() {
      const {time,matchedAt}=player.readSession();
      const intensity=Math.min(1,Math.max(0,(time-matchedAt)/5));
      return {...workoutReadings(time,intensity),art};
    },
    interact(...args) {
      const handled=player.interact(...args);
      if (handled) requestArtwork();
      return handled;
    },
    set onChange(fn){onChange=fn;}
  };
}

class AmfPhoneScreen extends HTMLElement {
  static observedAttributes = ['active'];
  constructor() {
    super();
    this.display = createPhoneDisplay();
    this.frame = 0;
    this.media = matchMedia('(prefers-reduced-motion: reduce)');
    this.onMotionChange = () => this.render();
    this.visible = true;
    this.started = null;
    this.artReady = false;
    this.display.onChange = () => this.render();
    this.observer = new IntersectionObserver(entries => {
      this.visible = entries[0].isIntersecting;
      this.render();
    });
    const shadow = this.attachShadow({mode:'open'});
    const style = document.createElement('style');
    style.textContent = ':host{display:block;width:100%;height:100%;overflow:hidden}canvas{display:block;width:100%;height:100%}';
    shadow.append(style, this.display.canvas);
  }
  connectedCallback() {
    this.setAttribute('role','img');
    this.setAttribute('aria-label','Apple F.L.O.W. workout demo: open Focus in Control Center, choose Workout Mode, and explore heart rate, voice and music controls.');
    this.media.addEventListener('change',this.onMotionChange);
    document.addEventListener('visibilitychange',this.onMotionChange);
    this.observer.observe(this);
    this.display.ready.then(() => { this.artReady = true; this.render(); }).catch(() => {});
  }
  disconnectedCallback() {
    this.display.pause();
    this.media.removeEventListener('change',this.onMotionChange);
    document.removeEventListener('visibilitychange',this.onMotionChange);
    this.observer.disconnect();
    cancelAnimationFrame(this.frame);
  }
  attributeChangedCallback() {
    this.started = null;
    this.render();
  }
  render() {
    cancelAnimationFrame(this.frame);
    if (!this.isConnected || !this.artReady || document.hidden || !this.visible) {
      this.display.pause();
      return;
    }
    if (!this.hasAttribute('active') || this.media.matches) {
      this.display.update(Infinity);
      return;
    }
    const now = performance.now();
    this.started ??= now;
    const tick = now => {
      const t = (now - this.started)/1000;
      this.display.update(t);
      this.frame = requestAnimationFrame(tick);
    };
    tick(now);
  }
}

if (!customElements.get('amf-phone-screen')) customElements.define('amf-phone-screen', AmfPhoneScreen);
