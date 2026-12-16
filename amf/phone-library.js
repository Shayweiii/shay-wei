// Coordinates inside the 257 × 354 playlist from the original phone artboards.
const cardWidth = 257;
const cardHeight = 354;
const workoutRows = [65, 112, 158, 204, 250, 296, 340];
const qqRows = [58, 98, 137.5, 177, 216.5, 256, 295.5, 335, 354];
const sourceX = [35, 124, 208, 294];

const progress = (time, start, duration) => Math.max(0, Math.min(1, (time - start) / duration));
const easeOut = t => 1 - (1 - t) ** 3;
const press = t => Math.sin(Math.PI * t) ** 2;

function section(ctx, image, x, y, w, h, alpha, dx = 0, dy = 0, scale = 1) {
  if (alpha <= 0 || h <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const density=image.width/cardWidth;
  ctx.drawImage(image, x*density, y*density, w*density, h*density,
    x + dx + w*(1-scale)/2, y + dy + h*(1-scale)/2, w*scale, h*scale);
  ctx.restore();
}

function cardContents(ctx, image, rows, t, qq) {
  const start = qq ? 4.43 : .12;
  const fade = qq ? 1 : 1 - progress(t, 4.28, .15);
  const title = easeOut(progress(t, start, .43));
  const badge = qq ? easeOut(progress(t, start + .10, .46)) : 1;
  section(ctx, image, 16, 9, 176, 44, title * fade, qq ? 15*(1-title) : -12*(1-fade), 5*(1-title));
  section(ctx, image, 198, 6, 52, 51, badge * fade, 0, 0, .72 + .28*badge);

  for (let i = 0; i < rows.length - 1; i++) {
    const y = rows[i], h = rows[i+1] - y;
    const enter = easeOut(progress(t, start + .17 + i*.075, .38));
    const leave = qq ? 0 : easeOut(progress(t, 4.28 + i*.017, .25));
    // Clip to the list viewport so the last partial QQ row stays inside the card.
    const slideX = qq ? 16*(1-enter) : -16*leave;
    section(ctx, image, 5, y, 233, h, enter * (1-leave), slideX, qq ? 0 : 7*(1-enter));
  }
  const thumb = easeOut(progress(t, start + .29, .47));
  section(ctx, image, 244, 84, 6, 65*thumb, thumb * fade);
}

function drawCard(ctx, images, t) {
  const expand = easeOut(progress(t, 0, .64));
  ctx.save();
  // The collapsed sheet on board 17 is already anchored here. Extend its
  // lower edge while the title and the individual rows keep their native size.
  ctx.translate(52,458);
  if (expand<1) {
    ctx.beginPath();
    ctx.roundRect(0,0,cardWidth,54 + (cardHeight-54)*expand,20);
    ctx.clip();
  }

  if (t >= 1.28 && t < 4.28) {
    ctx.drawImage(images.workout, 0, 0, cardWidth, cardHeight);
  } else if (t >= 5.53) {
    ctx.drawImage(images.qq, 0, 0, cardWidth, cardHeight);
  } else {
    ctx.beginPath();
    ctx.roundRect(0, 0, cardWidth, cardHeight, 20);
    ctx.fillStyle = '#f0f5f8';
    ctx.fill();
    ctx.clip();
    if (t < 4.67) cardContents(ctx, images.workout, workoutRows, t, false);
    if (t >= 4.43) cardContents(ctx, images.qq, qqRows, t, true);
    // Resolve the sparse row crops into the native artwork over several
    // frames, including the reverse handoff before the music source changes.
    let art, opacity;
    if (t < 1.28) {
      art = images.workout;
      opacity = progress(t,1.10,.18);
    } else if (t < 4.43) {
      art = images.workout;
      opacity = 1-progress(t,4.28,.15);
    } else {
      art = images.qq;
      opacity = progress(t,5.33,.20);
    }
    if (opacity > 0) {
      ctx.save();
      ctx.globalAlpha *= opacity;
      ctx.drawImage(art,0,0,cardWidth,cardHeight);
      ctx.restore();
    }
  }

  const select = easeOut(progress(t, 7.14, .30));
  if (select > 0) {
    // The demo selects the fourth QQ playlist, the source shown on the player.
    const down = press(progress(t, 7.08, .34));
    ctx.fillStyle = 'rgba(0, 183, 107,' + (.085*select + .09*down) + ')';
    ctx.beginPath();
    ctx.roundRect(13, 178, 227*select, 37, 6);
    ctx.fill();
    ctx.fillStyle = '#00c47c';
    ctx.beginPath();
    ctx.roundRect(6, 196.5 - 13*select, 2, 26*select, 1);
    ctx.fill();
  }
  ctx.restore();
}

export function paintLibrary(ctx, images, t) {
  drawCard(ctx, images, t);
  const plus = easeOut(progress(t, .38, .44));
  ctx.save();
  ctx.globalAlpha *= plus;
  const size = 40 * (.68 + .32*plus) * (1 - .15*press(progress(t, 2.03, .35)));
  ctx.drawImage(images.plus, 352-size/2, 475-size/2, size, size);
  ctx.restore();

  for (let i = 0; i < sourceX.length; i++) {
    const show = progress(t, 2.25 + i*.10, .50);
    if (!show) continue;
    const travel = easeOut(show);
    // An overshoot on arrival and a separate press on the selected service.
    const scale = .65 + .35*travel + .11 * Math.sin(show*Math.PI);
    const tap = i === 1 ? press(progress(t, 4.08, .40)) : 0;
    const width = 64*scale*(1-.14*tap);
    ctx.save();
    ctx.globalAlpha *= travel;
    const cell=images.sources.width/sourceX.length;
    ctx.drawImage(images.sources, i*cell, 0, cell, cell,
      sourceX[i]+(64-width)/2, 360+(64-width)/2+21*(1-travel), width, width);
    ctx.restore();
  }
}
