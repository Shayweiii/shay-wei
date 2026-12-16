import { drawDialTime } from './dial-time.js';

// The 512-unit dial uses the same live workout clock and music artwork as the phone.
export function createWorkoutDial(CanvasTexture, LinearFilter, LinearMipmapLinearFilter, display) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext('2d',{alpha:false});
  ctx.scale(2,2);
  const texture = new CanvasTexture(canvas);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;

  const field = ctx.createLinearGradient(104,24,370,505);
  field.addColorStop(0,'#130f0e');
  field.addColorStop(.48,'#090809');
  field.addColorStop(.78,'#211819');
  field.addColorStop(1,'#332022');
  const amber = '#e8a452';
  const pink = '#ce5138';
  const violet = '#ad8bf5';

  function text(value,x,y,size,color,weight='normal',align='left') {
    ctx.font=weight+' '+size+'px "Segoe UI", "Yu Gothic", Meiryo, sans-serif';
    ctx.textAlign=align;
    ctx.fillStyle=color;
    ctx.fillText(value,x,y);
  }
  function line(x1,y1,x2,y2,color,weight) {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
    ctx.strokeStyle=color; ctx.lineWidth=weight; ctx.lineCap='round'; ctx.stroke();
  }
  function sprite(atlas,sx,sy,sw,sh,x,y,w,h) {
    const density=atlas.width/1024;
    ctx.drawImage(atlas,sx*density,sy*density,sw*density,sh*density,x,y,w,h);
  }
  function timerArc(second) {
    const start=1.17*Math.PI, span=.66*Math.PI;
    function stroke(fraction,color) {
      ctx.beginPath(); ctx.arc(256,254,222,start,start+span*fraction);
      ctx.lineWidth=5; ctx.lineCap='round'; ctx.strokeStyle=color; ctx.stroke();
    }
    stroke(1,'#402f22');
    stroke((second%60)/60,amber);
  }
  function music(art,ratio) {
    ctx.beginPath(); ctx.roundRect(60,332,392,84,30);
    ctx.fillStyle='#2a2325'; ctx.fill();
    // Use the current track's small cover, distinct from the featured album carousel.
    if (art?.widgets) sprite(art.widgets,870,424,132,132,75,340,68,68);
    else if (art?.still) {
      const q=art.still.width/393;
      ctx.drawImage(art.still,304*q,347*q,66*q,66*q,75,340,68,68);
    }
    text('Now Playing',154,353,17,'#beb4b3','600');
    text('いけないボーダーライン',153,382,23,'#fff4ec','600');
    text('Walküre',154,405,19,'#d6ccca');
    line(165,438,347,438,'#514a4b',5);
    line(165,438,165+182*ratio,438,'#f4e7de',5);
  }

  let lastSecond, lastSteps, lastArt;
  function update() {
    const state=display.readWorkout();
    if (lastSecond===state.second && lastSteps===state.steps && lastArt===state.art) return;
    lastSecond=state.second; lastSteps=state.steps; lastArt=state.art;
    const art=state.art;
    ctx.fillStyle=field; ctx.fillRect(0,0,512,512);
    timerArc(state.second);
    // The amber control and the large timer retain the XD dashboard's hierarchy.
    ctx.fillStyle=amber;
    ctx.beginPath();
    if (state.second===0) {
      ctx.moveTo(153,67); ctx.lineTo(171,78); ctx.lineTo(153,89); ctx.closePath();
    } else {
      ctx.roundRect(150,68,6,20,2); ctx.roundRect(161,68,6,20,2);
    }
    ctx.fill();
    text('Training time',182,87,25,'#e5c09a','600');
    drawDialTime(ctx, state.trainingTime);

    line(83,217,429,217,'#302827',2);
    line(252,239,252,300,'#302827',2);
    text('Heart Rate',72,251,23,pink,'600');
    text('Steps',278,251,23,violet,'600');
    text(String(state.bpm),72,301,52,'#faf5ee','600');
    const pulseWidth=ctx.measureText(String(state.bpm)).width;
    text('BPM',76+pulseWidth,299,21,pink,'700');
    text(String(state.steps),276,301,46,'#faf5ee','600');
    if (art?.widgets) {
      // The original scope plots were exported on black widget cards.
      ctx.save(); ctx.globalCompositeOperation='screen';
      sprite(art.widgets,80,286,83,68,189,255,48,40);
      sprite(art.widgets,270,424,160,70,361,226,59,25);
      ctx.restore();
    }
    music(art,state.trackRatio);
    canvas.dataset.trainingTime=state.trainingTime;
    canvas.dataset.bpm=String(state.bpm);
    canvas.dataset.steps=String(state.steps);
    texture.needsUpdate=true;
  }
  update();
  return {texture,update};
}
