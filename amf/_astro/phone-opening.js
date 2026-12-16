import { phoneSize } from './phone-dimensions.js';

// Start at twelve o'clock, as the original circular construction did. Walking
// arc length keeps the reveal moving at the same speed around corners and sides.
function traceBody(ctx, w, h, radius, progress, sector) {
  const perimeter = 4 * (w + h - 2 * radius) + 2 * Math.PI * radius;
  let remaining = perimeter * Math.min(1, Math.max(0, progress));
  let x = 0, y = -h;
  if (sector) { ctx.moveTo(0, 0); ctx.lineTo(x, y); }
  else ctx.moveTo(x, y);
  function line(endX, endY) {
    const length = Math.hypot(endX - x, endY - y);
    if (remaining > 0 && length > 0) {
      const fraction = Math.min(1, remaining / length);
      ctx.lineTo(x + (endX - x) * fraction, y + (endY - y) * fraction);
      remaining -= length;
    }
    x = endX; y = endY;
  }
  function turn(cx, cy, angle) {
    const quarter = Math.PI / 2;
    if (remaining > 0 && radius > 0) {
      ctx.arc(cx, cy, radius, angle, angle + Math.min(quarter, remaining / radius));
      remaining -= quarter * radius;
    }
    x = cx + radius * Math.cos(angle + quarter);
    y = cy + radius * Math.sin(angle + quarter);
  }
  line(w - radius, -h); turn(w - radius, -h + radius, -Math.PI / 2);
  line(w, h - radius);   turn(w - radius, h - radius, 0);
  line(-w + radius, h);  turn(-w + radius, h - radius, Math.PI / 2);
  line(-w, -h + radius); turn(-w + radius, -h + radius, Math.PI);
  line(0, -h);
  if (sector || progress >= 1) ctx.closePath();
}

function handles(ctx, w, h, size) {
  const tangent = (Math.sqrt(2) - 1) * 4 / 3;
  for (let side = 0; side < 4; side++) {
    ctx.save();
    ctx.rotate(side * Math.PI / 2);
    const vertical = side % 2 === 0;
    const x = vertical ? w : h;
    const reach = (vertical ? h : w) * tangent;
    ctx.beginPath();
    ctx.moveTo(x, -reach); ctx.lineTo(x, reach); ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, -reach, size, 0, 2 * Math.PI);
    ctx.moveTo(x + size, reach); ctx.arc(x, reach, size, 0, 2 * Math.PI);
    ctx.rect(x - size, -size, size * 2, size * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawPhoneDraft(ctx, { width, height, centerOffset, outer, inner,
  alpha, sectorAlpha, progress, dashPhase, gridLight }) {
  if (outer <= 0 || alpha <= 0) return;
  const scale = 2 * outer / phoneSize.originalDiameter;
  const w = phoneSize.width * scale / 2;
  const h = phoneSize.length * scale / 2;
  const radius = phoneSize.radius * scale;
  const inset = phoneSize.screenInset * scale;
  const formation = Math.min(1, (inner / outer) / (466 / 536));
  const iw = (w - inset) * formation;
  const ih = (h - inset) * formation;
  const ir = (radius - inset) * formation;
  const dash = 2 * Math.PI * outer / 300;

  ctx.save();
  ctx.translate(width / 2, height / 2 + centerOffset);
  ctx.lineWidth = 2;
  ctx.setLineDash([dash, dash]);
  ctx.strokeStyle = '#ffedd7';
  ctx.globalAlpha = sectorAlpha;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  traceBody(ctx, w, h, radius, progress, true);
  traceBody(ctx, iw, ih, ir, progress, true);
  ctx.fill('evenodd');

  ctx.globalAlpha = alpha;
  ctx.beginPath();
  const extent = height / 2;
  for (const x of [-w, -iw, iw, w]) {
    ctx.moveTo(x, -extent); ctx.lineTo(x, extent);
  }
  for (const y of [-h, -ih, ih, h]) {
    ctx.moveTo(-extent, y); ctx.lineTo(extent, y);
  }
  ctx.stroke();
  ctx.globalCompositeOperation = 'source-in';
  ctx.drawImage(gridLight, -extent, -extent, height, height);
  ctx.globalCompositeOperation = 'source-over';
  ctx.lineDashOffset = -dashPhase * outer;
  ctx.beginPath(); traceBody(ctx, w, h, radius, 1, false); ctx.stroke();
  ctx.lineDashOffset = -dashPhase * inner;
  ctx.beginPath(); traceBody(ctx, iw, ih, ir, 1, false); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = ctx.fillStyle = '#ff8539';
  handles(ctx, w, h, 5 * height / 1080);
  handles(ctx, iw, ih, 3 * height / 1080);
  ctx.restore();
}
