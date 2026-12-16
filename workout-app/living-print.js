// A jointed engraving. Coordinates refer to the original 2172 × 724 print.
(() => {
  const img = document.querySelector('.fitness-feature-image');
  if (!img || !window.gsap) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = document.createElement('button');
  key.type = 'button';
  key.className = 'press-rep';
  key.setAttribute('aria-label','Lift the dumbbell');
  const digit = '<span class="rep-slot"><b class="up">0</b><b class="down"><span>0</span></b><b class="up">0</b><b class="down"><span>0</span></b></span>';
  key.innerHTML = '<canvas aria-hidden="true"></canvas><span class="rep-lockup" aria-hidden="true"><span class="rep-invite"></span><span class="rep-tab">'+digit+digit+'</span></span>';
  const status = document.createElement('span');
  status.setAttribute('role','status');
  status.style.cssText='position:absolute;clip-path:inset(100%);width:1px;height:1px;overflow:hidden';
  img.replaceWith(key);
  key.prepend(img);key.after(status);
  const screen = key.querySelector('canvas'), ctx = screen.getContext('2d',{alpha:false});
  if (!ctx) {key.replaceWith(img);status.remove();return}
  const slots = [...key.querySelectorAll('.rep-slot')];
  let count = 0, milestone;
  function flip(){
    const prev=String(count).padStart(2,'0');
    count=(count+1)%100;
    const next=String(count).padStart(2,'0');
    status.textContent=count+' rep'+(count===1?'':'s');
    key.setAttribute('data-done','');
    clearTimeout(milestone);
    key.toggleAttribute('data-mile', count%5===0);
    milestone=setTimeout(()=>key.removeAttribute('data-mile'),1250);
    slots.forEach((slot,i)=>{
      if(prev[i]===next[i])return;
      const [upper,lower,front,back]=slot.children;
      upper.textContent=next[i];lower.firstChild.textContent=next[i];
      front.textContent=prev[i];back.firstChild.textContent=next[i];
      for(const part of [front,back])part.getAnimations().forEach(a=>a.cancel());
      if(motion.matches){front.textContent=next[i];return}
      const first=front.animate([{transform:'rotateX(0)'},{transform:'rotateX(-90deg)'}],{duration:120,fill:'forwards',easing:'ease-in'});
      const last=back.animate([{transform:'rotateX(90deg)'},{transform:'rotateX(-10deg)',offset:.67},{transform:'rotateX(0)'}],{delay:120,duration:195,fill:'both',easing:'ease-out'});
      last.onfinish=()=>{front.textContent=next[i];first.cancel();last.cancel()};
    });
    key.dispatchEvent(new CustomEvent('workout-rep',{bubbles:true,detail:count}));
  }
  const arm = new Path2D('M1123 262 Q1127 178 1170 135 Q1194 110 1218 113 Q1244 83 1285 101 L1320 118 Q1345 133 1337 182 Q1379 181 1400 223 Q1428 180 1450 182 Q1530 201 1531 260 Q1520 344 1482 385 Q1451 436 1345 406 Q1347 455 1380 487 C1402 509 1420 556 1406 605 Q1394 647 1330 665 Q1245 606 1256 455 L1264 333 Q1232 362 1160 323 Q1147 315 1145 298 Q1124 296 1123 262Z');
  const head = new Path2D('M1530 -1 H1837 Q1860 39 1872 160 L1842 188 L1800 176 Q1731 203 1712 274 Q1620 323 1623 255 L1603 240 L1604 221 L1578 217 L1589 161 Q1572 140 1573 93 Q1515 85 1530 -1Z');
  // The paper and its three diagonals continue beneath the movable cutouts.
  const base=document.createElement('canvas');
  base.width=2172;base.height=724;
  const b=base.getContext('2d',{alpha:false});
  function build(){
    function grain(x,y,w,h){
      const tile=document.createElement('canvas');tile.width=w;tile.height=h;
      tile.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);
      return b.createPattern(tile,'repeat');
    }
    const yellow=grain(970,136,78,64), red=grain(12,141,86,60);
    function fill(path,color){b.fillStyle=color;b.fill(new Path2D(path))}
    b.drawImage(img,0,0);
    b.save();
    const mask = new Path2D(arm); mask.addPath(head);
    b.clip(mask);b.fillStyle=yellow;b.fillRect(1000,0,990,724);
    fill('M850 -120L1180 0L1585 248L1750 342L1587 337L1100 130Z',red);
    fill('M1190 -130L1347 0L1565 206L1180 -60Z',red);
    fill('M1070 390L1540 578L1500 658L1070 470Z',red);
    fill('M1100 552L1422 681L1420 724L1300 724L1100 642Z',red);
    fill('M1259 557Q1274 647 1297 680 Q1335 714 1410 668L1437 543 Q1418 512 1376 515L1339 544Z','#201f17');
    fill('M1650 328L1711 299L1704 201L1860 106L1900 187L1823 326Z','#201f16');
    b.restore();
  }
  const state={turn:0,look:0,loaded:0,force:0,ink:0};
  let ready=false,visible=false,active=false,armed=false,dragging=false;
  let down=null,peak=false,repeat=false,exercise,quiet,queued=false;
  const limit=(x,min,max)=>Math.min(max,Math.max(min,x));
  const paint=()=>{
    queued=false;
    if(!visible||!ready)return;
    key.classList.add('is-cut');
    const scale=screen.width/1810;
    ctx.setTransform(scale,0,0,scale,-181*scale,0);
    if(motion.matches){ctx.drawImage(img,0,0);return}
    const f=state.force;
    const angle=state.turn;
    const a=angle*Math.PI/180;
    const x=1345+344*Math.sin(a),y=577-344*Math.cos(a);
    ctx.drawImage(base,0,0);
    // A little tension in the biceps and neck, with the elbow fixed to the upper arm.
    ctx.save();ctx.translate(1506,521);ctx.scale(1+f*.086,1+f*.126);ctx.translate(-1506,-521);
    ctx.beginPath();ctx.moveTo(1394,516);ctx.bezierCurveTo(1404,469,1440,435,1494,435);
    ctx.bezierCurveTo(1556,428,1602,484,1591,547);ctx.lineTo(1453,592);ctx.closePath();ctx.clip();
    ctx.drawImage(img,1370,420,240,188,1370,420,240,188);ctx.restore();
    ctx.save();ctx.translate(1779,204);ctx.rotate((state.look-4.5*f)*Math.PI/180);ctx.translate(-1779,-204);
    ctx.fillStyle='#1b1a14';ctx.fill(new Path2D('M1553 37Q1584 -38 1696 -41Q1814 -45 1832 0 L1835 23Q1635 -8 1553 37Z'));
    ctx.clip(head);ctx.drawImage(img,1525,0,360,326,1525,0,360,326);
    if(state.loaded>.05){
      ctx.globalAlpha=state.loaded;
      ctx.fillStyle='#f9dd99';ctx.fill(new Path2D('M1588 146L1616 140L1607 150L1593 152Z'));
      ctx.fillStyle='#191812';ctx.beginPath();ctx.arc(1595+state.look*.45,148,4.5,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
    ctx.save();ctx.translate(1345,577);ctx.rotate(a);ctx.translate(-1345,-577);
    ctx.strokeStyle='#f5d18a';ctx.lineWidth=5;ctx.stroke(arm);
    ctx.clip(arm);ctx.drawImage(img,1100,80,450,618,1100,80,450,618);ctx.restore();
    if(state.ink>0){
      ctx.save();ctx.translate(x,y);const life=state.ink;
      ctx.fillStyle='#1e1d15';ctx.strokeStyle='#f6d698';ctx.lineWidth=3;
      for(let i=0;i<8;i++){
        ctx.rotate(.165);const r=222+(1-life)*127,len=Math.sin(Math.PI*life)*(86+(i%3)*34);
        ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(-r-len,-9*life);ctx.lineTo(-r-len*.87,10*life);ctx.closePath();ctx.stroke();ctx.fill();
      }
      ctx.restore();
    }
  };
  function update(){if(visible&&!queued){queued=true;requestAnimationFrame(paint)}}
  function resize(){
    const target=limit(Math.round(key.clientWidth*devicePixelRatio*1.28),440,1810);
    if(screen.width!==target){screen.width=target;screen.height=Math.round(target*.4);update()}
  }
  function lean(look,loaded){
    if(motion.matches)return;
    gsap.to(state,{look,loaded,duration:.36,ease:'sine.out',overwrite:'auto',onUpdate:update});
  }
  function rest(){
    clearTimeout(quiet);
    if(!visible||active||motion.matches||key.matches(':hover'))return;
    quiet=setTimeout(()=>{
      if(!visible||active||down||motion.matches)return;
      gsap.timeline({onUpdate:update,onComplete:rest})
        .to(state,{turn:-20,look:-4,duration:1.16,ease:'sine.inOut',overwrite:'auto'})
        .to(state,{turn:-5,look:0,duration:1.28,ease:'power1.inOut',overwrite:'auto'});
    },4900);
  }
  function reset(){
    clearTimeout(quiet);clearTimeout(down?.timer);exercise?.kill();gsap.killTweensOf(state);
    active=dragging=armed=repeat=peak=false;down=null;
    key.removeAttribute('data-hold');
    Object.assign(state,{turn:0,force:0,ink:0,look:0,loaded:0});update();
  }
  function drop(){
    key.removeAttribute('data-hold');peak=false;
    exercise=gsap.timeline({onUpdate:update,onComplete:()=>{
      active=false;
      if(repeat){repeat=false;lift()}else rest();
    }}).to(state,{turn:-26,force:0,duration:.54,ease:'sine.inOut'})
       .to(state,{turn:-6,duration:.46,ease:'power1.inOut'});
  }
  function lift(){
    if(!ready)return;
    if(motion.matches){flip();return}
    if(active){repeat=true;return}
    active=true;clearTimeout(quiet);gsap.killTweensOf(state,'turn,force');
    const reach=state.turn>-32;
    exercise=gsap.timeline({onUpdate:update})
      .to(state,{turn:-50,force:0,duration:reach?.39:.12,ease:'power2.inOut'})
      .to(state,{turn:3,force:1,duration:.46,ease:'power2.inOut'})
      .call(()=>{
        flip();peak=true;
        gsap.fromTo(state,{ink:1},{ink:0,duration:.42,onUpdate:update,ease:'sine.out'});
        if(down)key.setAttribute('data-hold','');
      })
      .to(state,{turn:-2,duration:.18,ease:'sine.out'})
      .call(()=>{if(!down)drop()});
  }
  const armTo=turn=>gsap.to(state,{turn,duration:.28,ease:'power2.out',overwrite:'auto',onUpdate:update});
  function attend(e){
    const box=key.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
    lean(limit((.43-y)*18+(x-.6)*3,-8,8),1);
    if(!active&&!down&&!motion.matches){
      armTo(limit((x-.64)*72-(y-.36)*28,-52,3));clearTimeout(quiet);
    }
  }
  key.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')attend(e)});
  key.addEventListener('pointermove',e=>{
    if(!down){if(e.pointerType!=='touch')attend(e);return}
    if(down.id!==e.pointerId||active||motion.matches)return;
    const delta=(e.clientX-down.x-(e.clientY-down.y)*.85)/key.clientWidth;
    if(!dragging&&Math.abs(delta)>.02){dragging=true;clearTimeout(down.timer)}
    if(!dragging)return;
    const angle=limit(down.turn+delta*170,-58,4);
    armTo(angle);
    if(angle<-28)armed=true;
    if(armed&&angle>-6){
      armed=false;active=peak=true;flip();
      gsap.fromTo(state,{ink:1},{ink:0,duration:.42,onUpdate:update});
      gsap.to(state,{force:1,duration:.16,onUpdate:update});
      key.setAttribute('data-hold','');
    }
  });
  key.addEventListener('pointerleave',()=>{
    if(down)return;
    lean(0,0);
    if(!active&&!motion.matches){armTo(-4);rest()}
  });
  key.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||down)return;
    clearTimeout(quiet);
    down={x:e.clientX,y:e.clientY,turn:state.turn,id:e.pointerId,blocked:active};
    key.setPointerCapture(e.pointerId);
    if(!active&&!motion.matches){
      armed=state.turn<-28;
      gsap.killTweensOf(state,'turn,force');
      down.timer=setTimeout(lift,190);
    }
  });
  function release(e){
    if(!down||down.id!==e.pointerId)return;
    const queuedTap=down.blocked&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10;
    clearTimeout(down.timer);down=null;
    if(queuedTap&&e.type==='pointerup'&&active)repeat=true;
    if(e.type==='pointercancel'&&!peak&&active){reset();rest();return}
    if(peak){
      if(dragging||!exercise?.isActive())drop();
    }else if(!active){
      if(!dragging&&e.type==='pointerup')lift();
      else if(!motion.matches){armTo(-5);rest()}
    }
    dragging=armed=false;
    if(!key.matches(':hover')||e.pointerType==='touch')lean(0,0);
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])key.addEventListener(name,release);
  key.addEventListener('click',e=>{if(e.detail===0)lift()});
  key.addEventListener('focus',()=>lean(4,1));
  key.addEventListener('blur',()=>lean(0,0));
  motion.addEventListener('change',()=>{reset();rest()});
  let inView=false;
  function watch(){
    visible=inView&&!document.hidden;
    if(visible){resize();update();rest()}else reset();
  }
  document.addEventListener('visibilitychange',watch);
  img.decode().then(()=>{
    build();ready=true;resize();paint();
    new ResizeObserver(resize).observe(key);
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;watch()},{rootMargin:'70px'}).observe(key);
  }).catch(()=>{key.replaceWith(img);status.remove()});
})();

// A miniature sprinter runs through the actual F.A.S. masthead.
// All articulation and lane positions derive from a single reversible distance.
(() => {
  const head = document.querySelector('#workout-masthead');
  if(!head||!window.ScrollTrigger||!window.gsap)return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ink='#1b1b16', ivory='#f5d999', red='#c43719', dark='#942712';
  const TAU=2*Math.PI, clamp=x=>Math.min(1,Math.max(0,x));
  const track=document.createElement('div'),play=document.createElement('button');
  track.className='lap-track';track.setAttribute('aria-hidden','true');
  play.type='button';play.className='lap-start';play.setAttribute('aria-label','Run the F.A.S. track');
  play.innerHTML='<span class="lap-body"><canvas width="420" height="420" aria-hidden="true"></canvas></span>';
  // The same profile drives the lane markings and the foot contact line.
  const line=u=>.635+.157*Math.cos(TAU*(u-.057))+.035*Math.sin(TAU*2*u);
  const path=(offset)=>Array.from({length:171},(_,i)=>{
    const u=(i-15)/100;
    return (i?'L':'M')+(u*1000).toFixed(1)+' '+((line(u)+offset)*320).toFixed(2);
  }).join(' ');
  track.innerHTML=`<svg viewBox="0 0 1400 320" preserveAspectRatio="none" fill="none">
    <path d="${path(.023)}" stroke="#ba341a" stroke-width="116"/>
    ${[-.12,-.05,.02,.09,.16].map(d=>`<path d="${path(d)}" stroke="#f4ce88" stroke-width="1.2"/>`).join('')}
    <path d="${path(.09)}" stroke="#ffe2a2" stroke-width="6" stroke-dasharray="1.5 16"/>
    <path d="${path(.2)}" stroke="#c4361c" stroke-width="4"/>
  </svg>`;
  head.append(track,play);
  const road=track.firstChild,body=play.firstChild,canvas=body.firstChild;
  const g=canvas.getContext('2d');
  let current=0,lap=null, blend=null, bib=1, width,height,active=false;
  const paths=new Map();
  function shape(d,color,border=ink,s=1.4){
    if(!paths.has(d))paths.set(d,new Path2D(d));
    const obj=paths.get(d);
    if(border){g.lineWidth=s;g.strokeStyle=border;g.stroke(obj)}
    g.fillStyle=color;g.fill(obj);
  }
  function joint(x,y,degrees,draw){
    g.save();g.translate(x,y);g.rotate(degrees*Math.PI/180);draw();g.restore();
  }
  function athlete(cycle){
    const phi=TAU*cycle,drive=Math.sin(phi),bounce=Math.cos(phi*2);
    const back='#2c2118', skin='#f7dca2';
    // One hip swing powers the opposing shoulder. The heel folds on the return.
    function leg(p,far){
      const angle=-12+57*Math.sin(p);
      const bend=14+104*Math.pow((1-Math.cos(p-.38))*.5,1.32);
      joint(far?4:-3,0,angle,()=>{
        shape('M-9 9L9 11 Q10 18 5 36 Q5 41 0 42 Q-6 42-6 32 Q-11 26-9 9Z',far?back:skin,ink,2.5);
        shape('M-6 9L7 11L3 22L1 17L-1 30L-5 22Z',ink,null);
        joint(0,38,bend,()=>{
          shape('M-4 -3Q-8 10-4 20L-2 36L3 36Q3 23 6 14Q9 5 4 -3Z',far?back:skin,ink,2.6);
          shape('M-4 0Q-6 8-3 17L1 25L-1 13L4 17L2 5Z',ink,null);
          joint(0,35,Math.max(-48,-angle-bend+23-32*Math.cos(p)),()=>{
            shape('M-4 -4L4 -4L10 0L18 3L18 6Q12 9 -5 6Z',red,ink,3);
            shape('M-5 4Q11 6 19 3L18 7L-5 7Z',ivory,ink);
          });
        });
        shape('M-10 -4Q-6 -13 8 -7Q13 0 10 15L-10 16L-12 6Z',ink,ink);
        if(!far)shape('M-8 -1L-7 14L-5 14L-5 1Z',ivory,null);
      });
    }
    function arm(p,far){
      const angle=23-62*Math.sin(p);
      joint(far?20:10,-40,angle,()=>{
        shape('M-6 -2 Q-9 6-5 15L-4 28 Q0 34 5 28 L7 10 Q9 -1 2 -6Z',far?back:skin,ink,2.7);
        shape('M-6 -1L-5 13L-2 9L-1 18L2 16L1 25L-3 30L6 28L5 4Z',ink,null);
        joint(0,28,-93-19*Math.cos(p),()=>{
          shape('M-4 0 Q-6 9-3 15L-2 25L-5 30L0 37L4 36L6 31L3 25L5 9Q7 3 2 -3Z',far?back:skin,ink,2.3);
          shape('M-4 5L1 8L-1 17L2 24L4 18L4 7L1 1Z',ink,null);
        });
      });
    }
    g.setTransform(canvas.width/218,0,0,canvas.width/218,canvas.width/2,canvas.height/2);
    g.clearRect(-109,-109,218,218);
    g.lineCap='round';g.lineJoin='round';
    g.save();g.translate(0,6+bounce*5.4);
    leg(phi+Math.PI,true);arm(phi+Math.PI,true);
    shape('M1 -9Q4 -33 13 -45L18 -55L29 -52L26 -40Q38 -32 20 -17L10 0L-4 -1Z',skin,ink,3);
    joint(22,-52,drive*4,()=>{
      shape('M-8 -12 Q-3 -24 9 -14 L12 -6L15 -2L12 -1 Q12 8 8 8 L3 7L-4 11L-5 1Z',skin,ink,2.6);
      shape('M-6 2Q-14 -3-12 -13L-16 -16L-9 -17Q1 -26 14 -17L12 -11L3 -12L-1 -6L-3 -10L-5 -7L-2 -3Z',ink,ink);
      shape('M4 -6L12 -8L9 -4Z M0 4L7 7L-2 11Z',ink,null);
    });
    shape('M-9 1Q2 -15 2 -35 Q2 -46 14 -49L17 -50Q22 -42 29 -40 Q35 -32 25 -21L11 0Z',red,ink,3);
    shape('M4 -36L1 -12L15 -18L4 -8L12 -9L7 -2L-7 -1Z',dark,null);
    shape('M1 -5L14 -8L11 -3L0 -1Z',ivory,null);
    leg(phi,false);
    joint(19,-27,23,()=>{
      g.fillStyle=ivory;g.fillRect(-8,-6,16,12);
      g.fillStyle=ink;g.textAlign='center';g.font='bold 10px Arial';g.fillText(String(bib).padStart(2,'0'),0,3.5);
    });
    arm(phi,false);
    g.restore();
    // One narrow keyline around the print keeps legs legible as they cross dark ink.
    g.globalCompositeOperation='destination-over';
    g.shadowBlur=0;g.shadowColor=ivory;
    for(const [a,b] of [[-1,0],[1,0],[0,1],[0,-1]]){
      g.shadowOffsetX=a*canvas.width/173;g.shadowOffsetY=b*canvas.height/173;
      g.drawImage(canvas,-109,-109,218,218);
    }
    g.shadowColor='transparent';g.globalCompositeOperation='source-over';
  }
  function size(){
    width=head.clientWidth;height=head.clientHeight;
    const pixels=Math.min(720,Math.max(260,Math.round(height*.63*devicePixelRatio*1.28)));
    if(canvas.width!==pixels)canvas.width=canvas.height=pixels;
    draw(current);
  }
  function draw(progress){
    current=progress;
    const t=reduce.matches?0:progress;
    const on=t>.001&&t<.999;
    if(!on){
      active=false;track.style.visibility=play.firstChild.style.visibility='hidden';
      return;
    }
    if(!active){active=true;track.style.visibility=play.firstChild.style.visibility='visible'}
    const x=t*1.29-.145, u=x+.4*t;
    const y=line(u);
    const a=clamp(Math.min(t,1-t)*4.6),rise=1-a*a*(3-2*a);
    const slope=(line(u+.002)-line(u-.002))/.004*height/width;
    const advance=(.4*t)*width;
    road.style.transform=`translate3d(${-advance}px,${rise*height*1.025}px,0)`;
    body.style.transform=`translate3d(${x*width-height*.315}px,${(y+rise-.49)*height}px,0) rotate(${Math.atan(slope)*.75}rad)`;
    athlete(t*1.69*width/(height*1.05));
  }
  size();
  const ticker=ScrollTrigger.create({
    trigger:head,start:0,end:()=>'+='+Math.max(280,head.getBoundingClientRect().top+(window.portfolioScroll?.scroll||scrollY)+head.clientHeight*.5-65),
    invalidateOnRefresh:true,
    onUpdate(self){
      if(lap){
        lap.kill();lap=null;
        const distance=current-self.progress;
        const delta={value:distance-Math.round(distance)};
        const join=()=>draw((self.progress+delta.value+1)%1);
        blend=gsap.to(delta,{value:0,duration:.58,ease:'power2.out',onUpdate:join,onComplete:()=>{blend=null;draw(self.progress)}});
      }
      if(!blend)draw(self.progress);
    }
  });
  function run(n){
    bib=n??bib;
    if(reduce.matches||lap)return;
    blend?.kill();blend=null;
    const start=current;
    const ref={p:start};
    lap=gsap.timeline({onUpdate:()=>draw(ref.p),onComplete:()=>{lap=null;draw(ticker.progress)}});
    lap.to(ref,{p:1,duration:2.35*(1-start),ease:'none'});
    if(ticker.progress>0)lap.fromTo(ref,{p:0},{p:ticker.progress,duration:2.35*ticker.progress,ease:'none',immediateRender:false});
  }
  play.addEventListener('click',()=>run());
  document.addEventListener('workout-rep',e=>run(e.detail));
  function sync(){blend?.kill();blend=null;lap?.kill();lap=null;draw(ticker.progress)}
  reduce.addEventListener('change',sync);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)sync()});
  new ResizeObserver(size).observe(head);
})();

// Joint positions and ink outlines in the original woodcut's 1544 x 1019 print coordinates.
(() => {
  const poster = document.querySelector('.workout-poster');
  const print = poster?.querySelector('img');
  if (!print || !window.Path2D) return;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const hit = document.createElement('button');
  hit.type = 'button';
  hit.className = 'flex-pose';
  hit.setAttribute('aria-label', 'Flex both arms, or use the left and right arrow keys to flex one arm');
  const canvas = document.createElement('canvas');
  canvas.hidden = true;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const arms = [
    {
      elbow:[128,433], shoulder:[473,490], dir:1,
      fore:new Path2D('M42 404Q75 293 139 239L230 164Q260 112 305 108L406 95Q419 94 423 108Q436 109 439 131L451 176Q451 190 428 197Q443 219 417 229Q406 230 381 217Q348 219 318 197L305 196Q251 255 250 311Q251 357 232 393Q216 420 157 435L119 465Q70 471 42 404Z'),
      upper:new Path2D('M27 447Q30 428 49 395L59 374L222 369L218 395Q252 339 337 362L365 393Q385 405 421 450L445 515L457 541L449 563L421 556L369 590L361 602Q254 627 130 543L61 500Q26 476 27 447Z'),
      gap:new Path2D('M22 425C56 273 131 219 222 161L258 101L432 74L479 217L418 252L306 208Q259 264 256 328L241 371L287 395L356 545L361 607Q235 636 122 542L42 501L17 466Z'),
      rays:new Path2D('M310 0L595 278L595 163L478 0Z'),
      marks:new Path2D('M249 84L294 118L237 97ZM288 59L313 115L305 57ZM359 68L331 118L344 62Z')
    },
    {
      elbow:[1407,478], shoulder:[1057,520], dir:-1,
      fore:new Path2D('M1488 469C1476 371 1438 315 1367 223C1342 193 1334 157 1302 145Q1280 136 1248 128L1189 118Q1173 117 1172 129Q1155 128 1131 187Q1124 208 1146 217Q1136 241 1153 249Q1168 254 1196 239Q1229 243 1260 225L1265 225Q1309 277 1299 348L1297 391C1298 463 1413 498 1488 469Z'),
      upper:new Path2D('M1499 501Q1498 485 1484 463L1472 421L1320 404L1304 413Q1243 361 1166 416L1103 470L1076 531L1053 564L1063 583L1089 578L1132 626Q1244 663 1371 599L1467 547Q1497 527 1499 501Z'),
      gap:new Path2D('M1503 438Q1488 344 1390 221L1315 107L1161 87L1094 215L1148 280L1258 233Q1303 292 1290 401L1224 424L1134 567L1134 631Q1253 669 1380 597L1476 549L1507 516Z'),
      rays:new Path2D('M1230 0L1040 271L1040 339L1348 0ZM1544 99L1100 401L1100 431L1544 238Z'),
      marks:new Path2D('M1143 91L1185 141L1128 105ZM1192 70L1205 137L1211 70ZM1260 87L1223 139L1245 77Z')
    }
  ];

  // Continue the two original ink colours only where a moving arm uncovers paper.
  function grain(x,y,w,h) {
    const tile = document.createElement('canvas');
    tile.width=w; tile.height=h;
    tile.getContext('2d').drawImage(print,x,y,w,h,0,0,w,h);
    return ctx.createPattern(tile,'repeat');
  }
  let red, buff;
  function pin([x,y],r) {
    ctx.translate(x,y); ctx.rotate(r); ctx.translate(-x,-y);
  }
  function plate(path) {
    ctx.save(); ctx.clip(path); ctx.drawImage(print,0,0); ctx.restore();
  }
  function render(arm,v) {
    if (!v) return;
    ctx.save();
    ctx.clip(arm.gap);
    ctx.fillStyle=red; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle=buff; ctx.fill(arm.rays);
    ctx.restore();
    ctx.save();
    pin(arm.shoulder,arm.dir*.102*v);
    plate(arm.upper);
    pin(arm.elbow,arm.dir*.31*v);
    plate(arm.fore);
    ctx.restore();
    if(v>.55) {
      ctx.globalAlpha=Math.min(1,(v-.55)*3);
      ctx.fillStyle='#191814'; ctx.fill(arm.marks); ctx.globalAlpha=1;
    }
  }

  let visible=false, previewed=false, frame=0, last=0;
  const step=(t)=>{
    frame=0;
    const dt=Math.min(.045,(t-last)/1000); last=t;
    let moving=false;
    for(const arm of arms) {
      const age=t-arm.start;
      const pulse=age<0?0:age<420?1:Math.max(0,1-(age-420)/400);
      const target=Math.max(arm.hover,arm.power*pulse);
      const k=target>arm.pos?15:9;
      // Exact damped spring for each joint. Release more slowly than the contraction.
      const x=arm.pos-target, b=arm.speed+k*x, e=Math.exp(-k*dt);
      arm.pos=target+(x+b*dt)*e;
      arm.speed=(arm.speed-k*b*dt)*e;
      if(Math.abs(arm.pos-target)<.001 && Math.abs(arm.speed)<.01){
        arm.pos=target;arm.speed=0;
      } else moving=true;
      if(age<820) moving=true;
    }
    canvas.hidden=!arms.some(arm=>arm.pos);
    if(!canvas.hidden){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      for(const arm of arms) render(arm,arm.pos);
    }
    if(moving) frame=requestAnimationFrame(step);
  };
  function wake(){
    if(frame||!visible||reduced.matches||document.hidden||!red)return;
    last=performance.now(); frame=requestAnimationFrame(step);
  }
  const ratio=e=>{
    const r=hit.getBoundingClientRect();
    return (e.clientX-r.left)/r.width;
  };
  function flex(x,power=1){
    const t=performance.now();
    arms.forEach((a,i)=>{
      if(i?x>.38:x<.62){a.start=t+i*55;a.power=power}
    });
    wake();
  }
  function rest(){
    cancelAnimationFrame(frame);frame=0;
    canvas.hidden=true;
    arms.forEach(a=>Object.assign(a,{pos:0,hover:0,power:0,speed:0,start:-1000}));
  }
  rest();
  hit.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const x=ratio(e);
    arms.forEach((a,i)=>{a.hover=.71*Math.min(1,Math.max(0,((i?x:1-x)-.34)/.25))});
    wake();
  });
  hit.addEventListener('pointerleave',()=>{arms.forEach(a=>a.hover=0);wake()});
  hit.addEventListener('click',e=>flex(e.detail?ratio(e):.5));
  hit.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();flex(e.key==='ArrowLeft'?0:1);
  });
  reduced.addEventListener('change',rest);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)rest()});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!visible) rest();
    else if(!previewed&&entry.intersectionRatio>=.45&&!reduced.matches){
      previewed=true;flex(.5,.42);
    }
  },{threshold:[0,.45]}).observe(poster);
  const load=()=>{
    canvas.width=print.naturalWidth; canvas.height=print.naturalHeight;
    red=grain(16,14,199,127); buff=grain(414,42,80,43);
    hit.append(canvas); poster.append(hit); wake();
  };
  if(print.complete&&print.naturalWidth)load();
  else print.addEventListener('load',load,{once:true});
})();

// The original print stays visible. Only a moving object and the gaze get a second pass.
(() => {
  const print = document.querySelector('.fitness-mind');
  if (!print) return;
  const still = print.querySelector('img');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  // Centre, hit ellipse, throw, rotation and outline in print coordinates.
  const thoughts = [
    [98,242,57,43,-6,-13,-10,'M49 247Q48 201 98 206L108 219Q137 212 148 248Q152 271 117 269Q80 298 65 265Q49 261 49 247Z'],
    [83,154,68,55,-7,-12,-9,'M19 145Q23 101 67 101Q96 101 101 138Q135 121 151 164Q154 203 120 194L104 207L76 196L65 174Q20 171 19 145Z'],
    [151,107,58,53,-6,-12,13,'M88 95Q96 60 124 49L140 53Q158 59 148 86L171 103Q189 84 205 103Q225 128 202 155Q177 178 155 153Q146 145 154 127L130 109Q109 129 90 109Z'],
    [284,53,119,47,0,5,-3,'M165 64L165 47L176 44L186 18L222 5Q235 8 238 43L333 42Q337 4 355 5L380 10L386 24L401 39L407 68L396 74L382 93Q336 116 331 57L240 57Q249 107 200 98L181 87Z'],
    [442,83,49,54,7,-12,11,'M398 101Q397 81 419 65Q413 28 445 31Q505 39 478 79L468 90Q480 123 443 134Q394 124 398 101Z'],
    [516,129,59,49,6,-14,13,'M456 154Q456 145 466 142Q539 138 553 97L548 76L563 72L567 95Q585 111 573 138Q552 182 502 181L484 174Q465 171 456 154Z'],
    [514,224,52,43,11,-9,6,'M466 210Q512 165 568 208Q564 244 543 253Q542 268 512 265L496 259L494 255Q468 245 466 210Z'],
    [447,256,57,36,7,12,-9,'M391 237Q425 195 487 256L504 287Q506 304 440 282L411 265Q393 257 391 237Z'],
    [393,163,38,47,-8,-6,-10,'M357 168L364 148L359 138L368 132L375 134Q363 116 386 112Q407 115 395 132Q431 136 428 175Q421 208 386 209Q356 205 357 168Z']
  ];
  function init() {
    if (!still.naturalWidth) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mind-play';
    button.setAttribute('aria-label', 'Make the athlete look around his training poster');
    // Use a shared print source so nine animated cutouts reuse one decoded image.
    button.innerHTML = `<svg viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <image id="mind-source" width="600" height="600"/>
        ${thoughts.map((t,i)=>`<clipPath id="mind-mask-${i}"><path id="mind-shape-${i}" d="${t[7]}"/></clipPath>`).join('')}
        <clipPath id="mind-sockets">
          <path d="M254 402Q308 321 367 351L412 381Q343 408 298 410ZM581 352Q639 259 701 352L687 368Q635 370 581 352Z"/>
        </clipPath>
      </defs>
      <g class="mind-eyes" transform="translate(239.234 153.11) scale(.119617)" fill="#181812">
        <g clip-path="url(#mind-sockets)">
          <rect x="250" y="283" width="470" height="130" fill="#f8e1af"/>
          <g class="mind-iris">
            <ellipse cx="325" cy="362" rx="34" ry="32"/><ellipse cx="642" cy="328" rx="30" ry="30"/>
            <path fill="#fff5d6" d="M316 358l13 -3 4 8 -11 4ZM637 323l11 -4 4 8 -9 3Z"/>
          </g>
          <g class="mind-lid">
            <rect x="252" y="275" width="475" height="163" fill="#e5c58c"/>
            <path d="M245 368Q310 416 426 366Q320 438 245 389ZM559 319Q647 366 725 334Q649 389 559 338Z"/>
          </g>
        </g>
      </g>
      ${thoughts.map(([x,y],i)=>`<g class="mind-cut">
        <use href="#mind-shape-${i}" fill="#f5d9a0" stroke="#f5d9a0" stroke-width="4"/>
        <g class="mind-pop" style="transform-origin:${x}px ${y}px">
          <use href="#mind-shape-${i}" transform="translate(2 3)" fill="#bd3c1a"/>
          <g clip-path="url(#mind-mask-${i})"><use href="#mind-source"/></g>
        </g>
      </g>`).join('')}
    </svg>`;
    button.querySelector('#mind-source').setAttribute('href', still.currentSrc || still.src);
    print.append(button);
    const eyes = button.querySelector('.mind-eyes');
    const iris = button.querySelector('.mind-iris');
    const lid = button.querySelector('.mind-lid');
    const pops = [...button.querySelectorAll('.mind-pop')];
    const animations = new Map();
    let active = -1, visible = false, greeted = false, release, wave;
    const available = () => visible && !document.hidden && !reduce.matches;
    const look = (x,y) => {
      eyes.classList.add('look');
      const dx = x-296, dy = y-191, dist = Math.max(105, Math.hypot(dx,dy));
      iris.style.transform = `translate(${31*dx/dist}px,${19*dy/dist}px)`;
    };
    function animate(node, frames, duration) {
      animations.get(node)?.cancel();
      const motion = node.animate(frames,{duration,easing:'ease-in-out'});
      animations.set(node, motion);
      motion.onfinish = () => {
        if (animations.get(node)!==motion) return;
        animations.delete(node);
        if (node!==lid) node.parentNode.style.opacity = 0;
      };
    }
    function blink() {
      animate(lid,[{opacity:0},{opacity:1,offset:.42},{opacity:1,offset:.6},{opacity:0}],165);
    }
    function leap(i) {
      const [,,,,dx,dy,angle] = thoughts[i];
      const at = p => `translate(${dx*p}px,${dy*p}px) rotate(${angle*p}deg) scale(${1+.12*p})`;
      pops[i].parentNode.style.opacity = 1;
      animate(pops[i], [
        {transform:at(0)},
        {transform:at(1),offset:.39},
        {transform:at(.09),offset:.72},
        {transform:at(.22),offset:.86},
        {transform:at(0)}
      ], 760);
    }
    function stop() {
      clearTimeout(release);
      clearTimeout(wave);
      animations.forEach(a=>a.cancel());
      animations.clear();
      pops.forEach(pop=>pop.parentNode.style.opacity = 0);
      eyes.classList.remove('look');
      active = -1;
    }
    const relax = () => {
      active = -1;
      clearTimeout(release);
      release = setTimeout(()=>eyes.classList.remove('look'),900);
    };
    // A tap on the portrait sends a ripple around the objects from left to right.
    function ripple(i=0) {
      if (!available()) return;
      const [x,y] = thoughts[i];
      look(x,y);
      leap(i);
      if (i<thoughts.length-1) wave = setTimeout(()=>ripple(i+1),126);
      else { blink(); relax(); }
    }
    function follow(e, tap) {
      if (!available()) return;
      clearTimeout(wave);
      clearTimeout(release);
      const box = button.getBoundingClientRect();
      const x = (e.clientX-box.left)*600/box.width, y = (e.clientY-box.top)*600/box.height;
      const index = thoughts.findIndex(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<=1);
      if (tap && (e.detail===0 || index===-1)) {ripple();return}
      look(x,y);
      if (index!==-1 && (tap || index!==active)) leap(index);
      if (tap) { blink(); relax(); }
      else active = index;
    }
    button.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')follow(e,false)});
    button.addEventListener('pointerleave',relax);
    button.addEventListener('click',e=>follow(e,true));
    reduce.addEventListener('change',stop);
    document.addEventListener('visibilitychange',stop);
    new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      if (!visible) stop();
      else if (available() && !greeted && entry.intersectionRatio>.2) {
        greeted = true;
        look(390,168);
        blink();
        leap(8);
        relax();
      }
    },{threshold:[0,.21]}).observe(print);
  }
  if (still.complete) init();
  else still.addEventListener('load',init,{once:true});
})();
