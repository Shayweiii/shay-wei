const width = 393;
const height = 852;
const limit = t => Math.max(0, Math.min(1, t));
const ease = t => 1 - (1-limit(t)) ** 3;

// The native panel is baked into artboard 16. These are its author-space bounds.
const options = [
  [44,151,305,194,40], [44,369,305,74,37], [44,455,305,74,37],
  [44,541,305,74,37], [44,627,305,74,37], [44,715,306,74,37],
];
const mattes = new WeakMap();
const optionEntry = (index, time) => ease((time-index*.035)/.28);

function drawPiece(ctx, image, bounds, dx = 0, dy = 0, scale = 1, alpha = 1) {
  if (alpha <= 0) return;
  const [x,y,w,h,r] = bounds;
  const resolution = image.width / width;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x + w/2 + dx, y + h/2 + dy);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(-w/2, -h/2, w, h, r);
  ctx.clip();
  ctx.drawImage(image, x*resolution, y*resolution, w*resolution, h*resolution, -w/2, -h/2, w, h);
  ctx.restore();
}

function focusMatte(image) {
  if (mattes.has(image)) return mattes.get(image);
  const matte = document.createElement('canvas');
  matte.width = image.width;
  matte.height = image.height;
  const ctx = matte.getContext('2d');
  const ratio = image.width/width;
  ctx.scale(ratio,ratio);
  ctx.drawImage(image, 0, 0, width, height);
  // Sample the same soft wallpaper above and below each native control. Only the
  // narrow gaps uncovered while the individual controls move expose this plate.
  const strip = document.createElement('canvas');
  for (const [x,y,w,h,r] of options) {
    strip.width = Math.ceil((w+2)*ratio);
    strip.height = Math.ceil((h+2)*ratio);
    const edge = strip.getContext('2d');
    edge.drawImage(image,(x-1)*ratio,(y+h+3)*ratio,(w+2)*ratio,ratio,0,0,strip.width,strip.height);
    const fade = edge.createLinearGradient(0,0,0,strip.height);
    fade.addColorStop(0,'transparent');
    fade.addColorStop(1,'black');
    edge.globalCompositeOperation='destination-in';
    edge.fillStyle=fade;
    edge.fillRect(0,0,strip.width,strip.height);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x-1,y-1,w+2,h+2,r);
    ctx.clip();
    ctx.drawImage(image,(x-1)*ratio,(y-3)*ratio,(w+2)*ratio,ratio,x-1,y-1,w+2,h+2);
    ctx.drawImage(strip,x-1,y-1,w+2,h+2);
    ctx.restore();
  }
  mattes.set(image,matte);
  return matte;
}

export function paintFocusPage(ctx, boardId, image, elapsedSeconds = 0) {
  const t = Math.max(0, elapsedSeconds);
  if (boardId === 16 && t < .46) {
    ctx.drawImage(focusMatte(image),0,0,width,height);
    for (let i=0; i<options.length; i++) {
      const appear = optionEntry(i,t);
      drawPiece(ctx,image,options[i],0,(1-appear)*4,.975+.025*appear,.82+.18*appear);
    }
    return;
  }
  ctx.drawImage(image,0,0,width,height);
}

// The out-of-frame offsets are the source positions on artboard 19. The player,
// albums and voice orb are already in place beneath the arriving dashboard.
const dashboardWidgets = [
  [[16,74,249,92,18],-261], [[300,96,49,48,24],98], [[359,70,19,19,9],36],
  [[16,184,219,71,17],-231], [[245,188,64,64,32],87], [[317,188,64,64,32],70],
  [[16,261,64,64,32],-63], [[88,266,69,58,16],-153], [[163,266,218,58,16],224],
];

export function paintFocusTransition(ctx, fromId, toId, fromImage, toImage, progress, fromAge=Infinity) {
  const p = limit(progress);
  if (fromId === 15 && toId === 16) {
    // The Focus tap is a hard cut in the XD graph; list settling lives on page 16.
    paintFocusPage(ctx,16,toImage,Infinity);
    return;
  }
  if (p === 0 || p === 1) {
    if (p===0 && fromId===16) return paintFocusPage(ctx,16,fromImage,fromAge);
    ctx.drawImage(p ? toImage : fromImage,0,0,width,height);
    return;
  }
  // The XD player has already applied the link's easing to this fraction.
  const enter = p;
  if (fromId === 16 && toId === 19) {
    ctx.drawImage(toImage,0,0,width,height);
    ctx.save();
    ctx.globalAlpha *= 1-enter;
    ctx.drawImage(focusMatte(fromImage),0,0,width,height);
    ctx.restore();
    for (let i=0; i<options.length; i++) {
      const chosen = i === 5;
      const delay = chosen ? .10 : i*.012;
      const exit = limit((p-delay)/(1-delay));
      const entry = optionEntry(i,fromAge);
      drawPiece(ctx,fromImage,options[i],0,4*(1-entry)*(1-exit)+exit*(chosen ? -23 : -12),
        (.975+.025*entry)*(1-exit*(chosen ? .095 : .045)), (.82+.18*entry)*(1-exit));
    }
  } else if (fromId === 19 && toId === 13) {
    ctx.drawImage(fromImage,0,0,width,height);
    // Only a few clipped pixels of the off-screen cards appear at either edge.
    const ratio = fromImage.width/width;
    for (const [x,sample] of [[0,9],[385,382]]) {
      ctx.drawImage(fromImage,sample*ratio,55*ratio,ratio,275*ratio,x,55,8,275);
    }
    // The player and orb are already in place on 19. Bring their live contents
    // into those same bounds while the instruments approach, including the clock.
    ctx.save();
    ctx.globalAlpha *= p;
    for (const [top,h] of [[0,55],[330,height-330]]) {
      const density = toImage.width / width;
      ctx.drawImage(toImage,0,top*density,toImage.width,h*density,0,top,width,h);
    }
    ctx.restore();
    for (const [bounds,offset] of dashboardWidgets)
      drawPiece(ctx,toImage,bounds,offset*(1-enter),0);
  } else {
    ctx.drawImage(toImage,0,0,width,height);
  }
}
