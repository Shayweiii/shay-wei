// Use the same scroll fraction for the unfolding dial, the pulse and the SVG reveal.
export function pulseStep(start, end, t) {
  const x = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

const count = 155;
const peak = (x, width) => Math.exp(-x * x / (width * width));

export function drawPulse(ctx, t, radius, width, phase, dotSize) {
  if (t <= .055 || t >= .94 || width <= 0) return;
  const spread = pulseStep(.16, .51, t);
  const height = width * 86 / 809;
  const scan = width * (phase - .5);
  const opacity = pulseStep(.055, .19, t) * (1 - pulseStep(.82, .94, t));
  ctx.save();
  ctx.setLineDash([]);
  ctx.lineWidth = Math.max(1, width / (count - 1) * .34);
  for (let i = 0; i < count; i++) {
    const f = i / (count - 1);
    const alpha = 1 - pulseStep(-.01, .026, phase - f);
    if (!alpha) continue;
    const angle = 2 * Math.PI * (f - .25);
    const endX = width * (f - .5);
    const crest = peak(endX - scan, width * .088);
    const amp = .35 + .27 * Math.cos(f * 21 + t * 24)
      + .17 * Math.sin(f * 50 - t * 36) + .18 * Math.cos(f * 116 + t * 22);
    const length = radius * (.04 + .08 * amp) * (1 - spread)
      + height * (.04 + .65 * Math.abs(amp) + crest * .61) * spread;
    const x = radius * .9 * Math.cos(angle) * (1 - spread) + endX * spread;
    const y = radius * .9 * Math.sin(angle) * (1 - spread);
    const rotation = (angle + Math.PI * .5) * (1 - spread);
    const dx = length * Math.sin(rotation), dy = length * Math.cos(rotation);
    ctx.globalAlpha = opacity * alpha;
    ctx.strokeStyle = crest > .53 ? '#ffe0b2' : '#ff8539';
    ctx.beginPath();
    ctx.moveTo(x + dx, y - dy);
    ctx.lineTo(x - dx, y + dy);
    ctx.stroke();
  }

  const beat = pulseStep(.16, .33, t) * (1 - pulseStep(.55, .77, t));
  if (beat > 0) {
    const edge = pulseStep(.16, .41, t) * width * .5;
    ctx.globalAlpha = beat;
    ctx.beginPath();
    ctx.rect(scan + 2, -height, width, 2 * height);
    ctx.clip();
    ctx.beginPath();
    const shift = .7 * Math.sin((t - .4) * 6);
    for (let i = 0; i <= 440; i++) {
      const x = (i / 220 - 1) * edge, f = x / (width * .15) - shift;
      const y = height * (.18 * peak(f + .18, .045) - .91 * peak(f + .06, .03)
        + .58 * peak(f, .04) - .2 * peak(f - .21, .07));
      ctx.lineTo(x, y);
    }
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#fff2dc';
    ctx.stroke();
    ctx.fillStyle = '#ff8539';
    for (const x of [-edge, edge]) {
      ctx.beginPath();
      ctx.arc(x, 0, dotSize, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  ctx.restore();
}
