import { xdBoards, xdStart } from './phone-xd-data.js?v=phone-xd-flow-2';
import { loadPhoneArt } from './phone-art.js';

// Each neighboring pair is a wire in the author's XD. Return visits to the
// dashboard connect branches; people can take over on any original hotspot.
const tour = [
  15,16,19,13,23,27,13,49,22,34,41,42,43,13,
  18,31,29,30,29,18,13,50,26,37,38,26,28,35,21,13,
  39,40,44,40,13,47,48,13,49,22,32,40,13,49,22,33,40,13,
  49,22,46,13,50,26,28,36,45,21,13,17,41,13,
];
const tourLoop = tour.indexOf(13);
// Only the automatic tour uses these pauses. Motion and timed links use XD seconds.
const holds = {15:.65,16:.85,13:2.15,23:2.5,27:3.85,22:3.05,34:2.7,41:2.25,42:1.9,43:2.4};
const clamp = t => Math.max(0, Math.min(1,t));
function ease(name,p) {
  if (name==='ease-out') return 1-(1-p)**3;
  if (name==='ease-in') return p**3;
  if (name==='ease-in-out') return p*p*(3-2*p);
  return p;
}

export function createPrototypePlayer(painter, invalidate, scale = 2) {
  const cache = new Map();
  const cacheLimit = scale === 3 ? 3 : 5;
  let board=xdStart, cursor=0, manual=false, reduced=false;
  let clock=0, entered=0, settledAt=0, previousTick, wasRunning=false;
  let pending=null, transition=null, extra=null, dirty=true, movingLastFrame=false;
  let sessionOrigin=null, matchedAt=Infinity;
  function load(id) {
    if (!cache.has(id)) {
      const record={image:null,failed:false};
      cache.set(id,record);
      const path=xdBoards[id].image.replace('./phone-screen-art/','');
      record.ready=loadPhoneArt(path,scale).then(image=>{
        record.image=image; dirty=true; invalidate();
        return image;
      },()=>{
        record.failed=true; dirty=true; invalidate();
        return null;
      });
    }
    return cache.get(id);
  }
  function nextIndex() { return cursor===tour.length-1 ? tourLoop+1 : cursor+1; }
  function nextLink() {
    const links=xdBoards[board].links;
    const timed=links.find(link=>link.trigger==='time');
    if (timed || manual || reduced) return timed;
    return links.filter(link=>link.to===tour[nextIndex()]).sort((a,b)=>b.z-a.z)[0];
  }
  function hit(x,y,trigger) {
    return xdBoards[board].links.filter(link=>{
      const [left,top,w,h]=link.bounds;
      return link.trigger===trigger && x>=left && y>=top && x<=left+w && y<=top+h;
    }).sort((a,b)=>b.z-a.z)[0];
  }
  function follow(link) {
    if (!link || pending || transition) return false;
    if (load(link.to).failed) return false;
    pending=link; dirty=true; invalidate();
    return true;
  }
  function enter(link) {
    const from=board;
    const fromAge=clock-entered;
    board=link.to; pending=null; entered=clock;
    if (!manual && tour[nextIndex()]===board) cursor=nextIndex();
    if (board===13 && sessionOrigin===null) sessionOrigin=clock;
    if (board===34 && !Number.isFinite(matchedAt)) matchedAt=clock-sessionOrigin;
    const duration=reduced || link.transition==='none' ? 0 : link.duration;
    settledAt=clock+duration;
    transition=duration ? {from,fromAge,link,start:clock,duration} : null;
    // Keep the current pair and the next automatic destination. A complete set
    // of decoded 2x phone canvases would take far more memory on a handset.
    if (cache.size>=cacheLimit) {
      for (const id of cache.keys()) {
        if (id!==from && id!==board) cache.delete(id);
        if (cache.size<cacheLimit) break;
      }
    }
    const next=nextLink();
    if (next) load(next.to);
  }
  const opening=load(xdStart);
  function readSession() {
    return {time:sessionOrigin===null ? 0 : clock-sessionOrigin, matchedAt};
  }
  return {
    ready: opening.ready,
    readSession,
    pause() { wasRunning=false; },
    setArtwork(images) { extra=images;dirty=true;invalidate(); },
    canDrag(x,y) {return !pending && !transition && !!hit(x,y,'drag');},
    interact(x,y,trigger) {
      const link=hit(x,y,trigger);
      if (!link || pending || transition) return false;
      manual=true;
      if (cache.get(link.to)?.failed) cache.delete(link.to);
      return follow(link);
    },
    draw(ctx, running, prefersReduced, paintVisible = true) {
      const now=performance.now()/1000;
      const delta=now-(previousTick ?? now);
      if (running && wasRunning && delta<2) clock+=Math.max(0,delta);
      wasRunning=running; previousTick=now;
      if (reduced!==prefersReduced) {reduced=prefersReduced;dirty=true;}
      if (reduced && transition) {transition=null; settledAt=clock;}
      if (pending && load(pending.to).failed) {pending=null;manual=true;}
      if (pending && load(pending.to).image) enter(pending);
      const current=load(board).image;
      if (!current) return false;
      const age=clock-entered;
      if (transition && clock-transition.start>=transition.duration) transition=null;
      const next=nextLink();
      const dwell=next?.trigger==='time' ? next.delay : (holds[board] || 1.85);
      const due=clock>=settledAt+dwell;
      const moving=!!transition || (running && painter.isAnimated?.(board,age)!==false);
      // Paint the first settled frame as well. Even on a static page the clock
      // and XD links must keep running so its next transition starts on time.
      const paint=paintVisible && (dirty || moving || movingLastFrame);
      if (paint) {
        const session=readSession();
        if (ctx.canvas.dataset.xdBoard!==String(board)) ctx.canvas.dataset.xdBoard=String(board);
        if (transition) {
          const elapsed=clock-transition.start;
          const p=ease(transition.link.easing,clamp(elapsed/transition.duration));
          painter.transition(ctx,transition.from,board,load(transition.from).image,current,p,session,extra,age,transition.fromAge+elapsed);
        } else {
          painter.page(ctx,board,current,reduced?10:age,session,extra);
        }
      }
      movingLastFrame=moving;
      // The tour and workout clock advance while the OLED is hidden. On its
      // next visible frame, paint the current board at its current playhead.
      dirty=!paintVisible;
      if (!transition && !pending && next && (running || manual && next.trigger==='time') && due)
        follow(next);
      else if (!manual && !reduced && running && next && !pending && !transition)
        load(next.to);
      return paint;
    }
  };
}
