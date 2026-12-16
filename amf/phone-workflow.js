import { xdBoards } from './phone-xd-data.js?v=phone-xd-flow-2';
import { paintFocusPage, paintFocusTransition } from './phone-focus.js?v=flow-motion-metal-2';
import { paintLibrary } from './phone-library.js?v=flow-motion-metal-2';
import { loadPhoneArt } from './phone-art.js';

const W = 393, H = 852;
const clamp = t => Math.max(0, Math.min(1, t));
const out = t => 1 - (1 - clamp(t)) ** 3;
const helpCards = {
  23: { card: [16,74,249,92], note: [73,175,192,69] },
  27: { card: [16,184,219,71], note: [43,263,266,69] },
};
const helpReadouts = [[34,97,49,49],[112,94,147,49],[25,210,40,30]];
const instruments = new Set([18,29,30,31,32,33,35,36,39,40,46]);
const libraryBounds = [20,346,361,473];
const librarySettle = {41:1.44,42:1.02,43:1.41};

async function libraryBackdrop() {
  const source = await loadPhoneArt('prototype/17.webp');
  const ratio = source.width/W;
  const plate = document.createElement('canvas');
  plate.width=libraryBounds[2]*ratio;
  plate.height=libraryBounds[3]*ratio;
  plate.getContext('2d').drawImage(source,...libraryBounds.map(v=>v*ratio),0,0,plate.width,plate.height);
  return plate;
}

const artByScale = new Map();
export function loadWorkflowArt(scale = 2) {
  if (!artByScale.has(scale)) {
    const keys = ['voice','matching','workout','qq','plus','sources','help-base'];
    artByScale.set(scale,Promise.all([
      ...keys.map(async key => [key, await loadPhoneArt('workflow/'+key+'.webp',key==='help-base' ? 2 : scale)]),
      libraryBackdrop().then(plate=>['library-base',plate],()=>['library-base',null])
    ]).then(Object.fromEntries).catch(() => null));
  }
  return artByScale.get(scale);
}

function crop(ctx, img, box, dest = box) {
  const scale = img.width / W;
  ctx.drawImage(img, ...box.map(v => v * scale), ...dest);
}
function tile(ctx, img, box, dest = box, radius = 0) {
  ctx.save();
  if (radius) {
    ctx.beginPath(); ctx.roundRect(...dest, radius); ctx.clip();
  }
  crop(ctx, img, box, dest);
  ctx.restore();
}
function voiceStrip(ctx, image, y, h, destY, destH = h) {
  const scale = image.width/369;
  ctx.drawImage(image, 0, y*scale, image.width, h*scale, 0, destY, 369, destH);
}
function voicePanel(ctx, images, age) {
  const open = out(age / .54);
  ctx.save();
  ctx.translate(12,33);
  ctx.beginPath(); ctx.roundRect(0,0,369,47 + 364*open,19); ctx.clip();
  voiceStrip(ctx, images.voice, 292, 12, 0, 411);
  voiceStrip(ctx, images.voice, 0, 47, 0);
  for (let i=0;i<6;i++) {
    const row = out((age-.08-i*.055)/.28), y=47+i*35;
    ctx.save(); ctx.globalAlpha *= row; ctx.translate(12*(1-row),0);
    voiceStrip(ctx,images.voice,y,35,y);
    ctx.restore();
  }
  ctx.restore();
}

function matchedLayers(from, to) {
  const prior = xdBoards[from].layers;
  return xdBoards[to].layers.flatMap(layer => {
    const src = prior.find(item => item.name === layer.name);
    if (!src || prior.filter(item=>item.name===layer.name).length !== 1) return [];
    const a=src.rawBounds || src.bounds, b=layer.rawBounds || layer.bounds;
    if (Math.max(...a.map((v,i)=>Math.abs(v-b[i]))) < 3 || b[2]*b[3]<170 || b[2]*b[3]>W*H*.76) return [];
    return [{a,b,box:layer.bounds}];
  });
}

// Both preferences in the original change together when voice control is switched.
function paintVoiceSwitches(ctx, before, after, to, progress) {
  ctx.drawImage(progress===0 ? before : after,0,0,W,H);
  if (progress===0 || progress===1) return;
  const on=to===37 ? progress : 1-progress;
  ctx.save();
  for (const y of [188,236]) {
    ctx.fillStyle='rgb(28,28,30)'; ctx.fillRect(316,y-1,42,25);
    ctx.fillStyle=`rgb(${57-8*on},${56+153*on},${61+29*on})`;
    ctx.beginPath(); ctx.roundRect(318,y,38,23,11.5); ctx.fill();
    ctx.fillStyle='white';
    ctx.beginPath(); ctx.arc(329.5+15*on,y+11.5,10.25,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
}

export function createPagePainter(assets, paintSession, paintOrb) {
  const live = document.createElement('canvas');
  const scale = assets.scale || 2;
  live.width=W*scale; live.height=H*scale;
  const liveCtx = live.getContext('2d',{alpha:false});
  liveCtx.scale(scale,scale);
  let liveStamp,beat=0;
  let voiceBase, voiceLead=0, dissolveCtx;
  const pairs = new Map();
  function dashboard(session) {
    if (liveStamp !== session.time) {
      const since = session.time - session.matchedAt;
      const intensity = Number.isFinite(since) ? clamp(since / 5) : 0;
      // Integrate the extra 18 BPM over the five-second ramp, then run at the new pace.
      const extraBeats = intensity ? .3*(Math.min(5,since)**2/10 + Math.max(0,since-5)) : 0;
      beat = paintSession(liveCtx, assets, session.time, intensity, extraBeats);
      liveStamp=session.time;
    }
    return live;
  }
  // The two source boards share a backdrop. Put the current session's light back
  // into the cleared readouts so the clock also advances when it is out of focus.
  const readouts = document.createElement('canvas');
  readouts.width=286; readouts.height=195;
  const readoutCtx = readouts.getContext('2d');
  const softReadouts = readouts.cloneNode();
  const softCtx = softReadouts.getContext('2d');
  let readoutStamp;
  function helpBackdrop(ctx,img,extra,session) {
    const base = extra?.['help-base'];
    ctx.drawImage(base || img,0,0,W,H);
    if (!base) return;
    const stamp = session.time < .3 ? session.time : Math.floor(session.time);
    if (readoutStamp !== stamp) {
      readoutCtx.clearRect(0,0,readouts.width,readouts.height);
      const plate=dashboard(session);
      for (const [x,y,w,h] of helpReadouts)
        crop(readoutCtx,plate,[x,y,w,h],[x,y-70,w,h]);
      softCtx.clearRect(0,0,readouts.width,readouts.height);
      softCtx.filter='blur(6.8px)';
      softCtx.drawImage(readouts,0,0);
      readoutStamp=stamp;
    }
    ctx.save(); ctx.globalAlpha*=.71; ctx.globalCompositeOperation='lighter';
    ctx.drawImage(softReadouts,0,70); ctx.restore();
  }

  function help(ctx,id,img,amount,focus,session) {
    if (focus<=0) return;
    const {card,note} = helpCards[id];
    const [x,y,w,h] = note;
    const p = clamp(amount);
    ctx.save(); ctx.globalAlpha*=focus;
    tile(ctx, dashboard(session), card, card, 17);
    if (p > 0) {
      // Keep the original caption at its authored type size while its material
      // opens down from the bottom edge of the focused instrument.
      const top=y-(y-card[1]-card[3])*(1-p);
      ctx.save();
      ctx.beginPath(); ctx.roundRect(x,top,w,h*p,Math.min(19,h*p/2)); ctx.clip();
      crop(ctx,img,note,[x,top,w,h]);
      ctx.restore();
    }
    ctx.restore();
  }

  function page(ctx, id, img, age, session, extra) {
    if (id===15 || id===16 || id===19) return paintFocusPage(ctx,id,img,age);
    if (id===13 || id===34) {
      ctx.drawImage(dashboard(session),0,0,W,H);
      if (id===34) {
        if (extra) ctx.drawImage(extra.matching,121,344,136,19);
        else crop(ctx,img,[121,344,136,19]);
        ctx.fillStyle='#f68c65';
        for(let i=0;i<5;i++){
          const h=2+(3+8*beat)*(.63+.37*Math.sin(session.time*5+i*1.8));
          ctx.fillRect(264+i*4,353-h/2,2.4,h);
        }
      }
      return;
    }
    if (helpCards[id]) {
      helpBackdrop(ctx,img,extra,session);
      help(ctx,id,img,1,1,session);
      return;
    }
    if (id===22) {
      ctx.drawImage(img,0,0,W,H);
      if (age>=.60) voiceBase=null;
      if (voiceBase && extra && age<.60) {
        crop(ctx,voiceBase,[10,30,373,417]);
        voicePanel(ctx,extra,age);
        const settle=clamp((age-.48)/.12);
        if (settle>0) {
          ctx.save(); ctx.globalAlpha*=settle;
          crop(ctx,img,[10,30,373,417]); ctx.restore();
        }
      }
      paintOrb(ctx,assets.widgets,age+voiceLead);
      return;
    }
    if (id>=41 && id<=43 && extra?.['library-base']) {
      const end=librarySettle[id];
      ctx.drawImage(img,0,0,W,H);
      if (age<end) {
        ctx.drawImage(extra['library-base'],...libraryBounds);
        const t=age+(id===41 ? 0 : id===42 ? 2.24 : 4.28);
        paintLibrary(ctx,extra,t);
        const settle=clamp((age-end+.16)/.16);
        if (settle>0) {
          ctx.save(); ctx.globalAlpha*=settle;
          crop(ctx,img,libraryBounds); ctx.restore();
        }
      }
      return;
    }
    ctx.drawImage(img,0,0,W,H);
    if (id===49) paintOrb(ctx,assets.widgets,age);
    if (instruments.has(id)) {
      const plate=dashboard(session);
      for(const rect of [[35,103,209,37],[331,202,40,23]]) crop(ctx,plate,rect);
      if (id!==35 && id!==36) crop(ctx,plate,[171,278,67,34]);
      if (![18,29,30,31].includes(id)) crop(ctx,plate,[24,208,41,33]);
    }
  }

  function isAnimated(id,age) {
    if (id===16) return age<.46;
    if (id===22 || id===49) return age<.60 || age+(id===22 ? voiceLead : 0)<5.2;
    if (librarySettle[id]) return age<librarySettle[id];
    return id===13 || id===34 || !!helpCards[id] || instruments.has(id);
  }
  function transition(ctx, from, to, before, after, progress, session, extra, age=0, fromAge=10) {
    if (from===49 && to===22) {
      voiceBase=before;
      voiceLead=Math.max(0,fromAge-age);
    }
    if ((from===37 && to===38) || (from===38 && to===37))
      return paintVoiceSwitches(ctx,before,after,to,progress);
    if (from===16 && to===19 || from===19 && to===13)
      return paintFocusTransition(ctx,from,to,before,to===13 ? dashboard(session) : after,progress,fromAge);
    const p=clamp(progress);
    if (helpCards[from] && helpCards[to]) {
      helpBackdrop(ctx,p<.5 ? before : after,extra,session);
      help(ctx,from,before,clamp(1-p/.66),1-p,session);
      help(ctx,to,after,clamp((p-.13)/.87),p,session);
      return;
    }
    if (helpCards[to] || (helpCards[from] && to===13)) {
      const opening=!!helpCards[to], open=opening ? p : 1-p;
      const id=opening ? to : from, img=opening ? after : before;
      page(ctx,opening ? from : to,opening ? before : after,opening ? fromAge : age,session,extra);
      if (open>0) {
        ctx.save(); ctx.globalAlpha*=open;
        helpBackdrop(ctx,img,extra,session);
        ctx.restore();
        help(ctx,id,img,clamp((open-.05)/.95),open,session);
      }
      return;
    }
    page(ctx,from,before,fromAge,session,extra);
    if (p===0) return;
    if (p===1) return page(ctx,to,after,age,session,extra);
    // Dissolve a completed page once. Applying opacity to every layer
    // individually lets a fully expanded native sheet show through its mask.
    if (!dissolveCtx) {
      const layer=live.cloneNode();
      dissolveCtx=layer.getContext('2d',{alpha:false});
      dissolveCtx.scale(scale,scale);
    }
    page(dissolveCtx,to,after,age,session,extra);
    ctx.save(); ctx.globalAlpha*=p;
    ctx.drawImage(dissolveCtx.canvas,0,0,W,H); ctx.restore();
    if ([22,41,42,43].includes(to)) return;
    const key=from+':'+to;
    if (!pairs.has(key)) pairs.set(key,matchedLayers(from,to));
    for(const {a,b,box} of pairs.get(key)) {
      // A partially off-screen source keeps its true XD position during interpolation.
      const r=a.map((v,i)=>v+(b[i]-v)*p);
      if (r[2]<1 || r[3]<1) continue;
      const dest=[r[0]+(box[0]-b[0])*r[2]/b[2],r[1]+(box[1]-b[1])*r[3]/b[3],
        box[2]*r[2]/b[2],box[3]*r[3]/b[3]];
      ctx.save();ctx.globalAlpha *= Math.sin(Math.PI*p);
      crop(ctx,after,box,dest); ctx.restore();
    }
  }
  return {page,transition,isAnimated};
}

