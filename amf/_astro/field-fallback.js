(() => {
  const field = document.querySelector(".field-overview");
  const section = field.closest(".training-settings");
  const stage = section.querySelector(".training-scene");
  const bridge = section.querySelector(".scene-bridge");
  const dial = bridge.querySelector(".bridge-dial");
  const floorShadow = bridge.querySelector(".bridge-floor-shadow");
  const contact = dial.querySelector(".dial-contact canvas");
  const contactCtx = contact.getContext("2d");
  const contactCrop = {x:.25,y:.62,width:.35,height:.27};
  let contactVisible = false;
  const lawnPhoto = bridge.querySelector(".bridge-lawn");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let fieldProgress = 0, drawing = 0, turn = 0, fieldWidth = 0;
  let frame = 0, lastProgress = NaN, sceneDirty = false, needsPaint = false, windActive = false;
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  const between = (a,b,value) => smooth(clamp((value-a)/(b-a)));
  // Preserve the distance to the close-up, then allow a full 1.8 screens for the camera move.
  const approachScreens=(5.28-3.5)*.6, riseScreens=1.8, finishScreens=.82;
  const scrollScreens=approachScreens+riseScreens+finishScreens;
  function syncScene() {
    const stageHeight=stage.offsetHeight;
    const progress = clamp(-section.getBoundingClientRect().top / Math.max(1, section.offsetHeight - stageHeight));
    if (progress===lastProgress) return;
    lastProgress=progress;
    const previousTurn=turn, wasRevealing=revealing;
    const w=bridge.clientWidth,h=bridge.clientHeight;
    fieldWidth=w;
    const travel=progress*scrollScreens;
    const phase=travel<approachScreens ? 3.5+travel/.6
      : travel<approachScreens+riseScreens ? 5.28+.63*(travel-approachScreens)/riseScreens
      : 5.91+.25*(travel-approachScreens-riseScreens)/finishScreens;
    const still=reduced.matches;
    const pose=still ? Number(phase>=4.75) : between(4.16,4.48,phase);
    const lift=still ? 0 : between(4.03,4.22,phase);
    const settle=still ? pose : between(4.25,4.48,phase);
    const height=lift*(1-settle);
    fieldProgress=still ? pose : clamp((phase-4.50)/.50);
    turn=still ? Number(phase>=5.91) : between(5.28,5.91,phase);
    drawing=still ? turn : between(5.58,5.97,phase);
    const angle=pose*(1-turn), radius=Math.max(1,172*w/1672);
    const finalDiameter=Math.min(stageHeight*.20,w*.22);
    const frontScale=1+(finalDiameter/(2*radius)-1)*turn;
    // Crossfade the two registered rings over the display once the camera is overhead.
    const guides=still ? Number(phase>=5.91) : between(5.91,6.045,phase);
    const solid=still ? Number(phase<6.03) : 1-between(5.98,6.105,phase);
    stage.style.setProperty("--drawing",drawing);
    stage.style.setProperty("--solid",solid);
    stage.style.setProperty("--guides",guides);
    stage.style.setProperty("--sketches",still ? 1-solid : between(6.015,6.07,phase));
    bridge.style.setProperty("--lawn",fieldProgress);
    bridge.style.setProperty("--wall-depth",(1.8+4.3*angle-1.15*turn)+"%");
    bridge.style.setProperty("--softbox-x",(87-19*fieldProgress-16*turn)+"%");
    // The room, support and equipment are stationary. Lift to clear the cradle,
    // then bring the housing forward and lower its bottom bevel onto the mat.
    dial.style.left=(654-215*pose+221.2*turn)/1672*100+"%";
    const seat=between(.25,.94,fieldProgress)*(1-turn);
    dial.style.top=(338-94*height-4*settle-35.7*turn+7*seat)/941*100+"%";
    dial.style.transform=`matrix3d(${frontScale+.58*angle},${.0823*angle},0,0,${-.246*angle},${frontScale+.284*angle},0,${-.0849*angle/radius},0,0,1,0,0,0,0,1)`;
    floorShadow.style.left=(829.8-260*pose)/1672*100+"%";
    floorShadow.style.top=(716+52*pose)/941*100+"%";
    floorShadow.style.opacity=String(.24*height+.92*settle);
    // Register the close-up photo and its coverage to the same resting dial.
    // The small overscan keeps the translated photo over all four corners.
    const startX=614.8/1672,startY=506.2/941;
    const shiftX=100*(startX+(.5-startX)*turn-.435);
    const shiftY=100*(startY+(.5-startY)*turn-.585);
    // This homography reprojects a ground plane from its close camera into the
    // raised camera. Ground objects and wind stay attached to the dial's focal point.
    const initialPitch=31*Math.PI/180,pitch=initialPitch+turn*48*Math.PI/180;
    const zoom=(frontScale+.58*angle)/(1+.58*pose);
    const scaleX=1.14*zoom,scaleY=scaleX*Math.sin(pitch)/Math.sin(initialPitch);
    const perspective=1.14*(Math.cos(initialPitch)-zoom*Math.cos(pitch))/
      (1.05*w*Math.sin(initialPitch));
    field.style.transform=`translate(${shiftX}%,${shiftY}%) matrix3d(${scaleX},0,0,0,0,${scaleY},0,${perspective},0,0,1,0,0,0,0,1)`;
    const contactAmount=between(.51,.93,fieldProgress)*(1-between(.24,.72,turn))*(1-drawing);
    bridge.style.setProperty("--contact",contactAmount);
    contactVisible=contactAmount>0 && !!contactCtx && !!photo.naturalWidth;
    if(contactVisible){
      // Put the very same patch of moving meadow over the strip at the lower lip.
      // Invert the dial transform so the photographed blades line up on either side.
      const dw=w*.210526,dh=dw*394/352;
      const ox=dw*.499432,oy=dh*.437056,fx=.435*w,fy=.585*h;
      const dialToBridge=new DOMMatrix().translate(w*parseFloat(dial.style.left)/100+ox,h*parseFloat(dial.style.top)/100+oy)
            .multiply(new DOMMatrix(dial.style.transform)).translate(-ox,-oy);
      const fieldToBridge=new DOMMatrix().translate(fx+w*shiftX/100,fy+h*shiftY/100)
            .multiply(new DOMMatrix([scaleX,0,0,0,0,scaleY,0,perspective,0,0,1,0,0,0,0,1])).translate(-fx,-fy);
      contact.style.width=w*contactCrop.width+"px";
      contact.style.height=h*contactCrop.height+"px";
      contact.style.transform=dialToBridge.inverse().multiply(fieldToBridge).translate(w*contactCrop.x,h*contactCrop.y).toString();
    }
    const rising=turn>0 && drawing<1 && !still;
    if (rising) {
      prepareMargin();
      field.style.setProperty("--fringe",(2+13*turn)+"%");
    }
    field.classList.toggle("is-rising",rising);
    margin.hidden=!rising;
    refreshCoverage();
    field.style.setProperty("--field-visibility",fieldProgress>0 ? "visible" : "hidden");
    bridge.setAttribute("aria-label",fieldProgress<.5 ? "A round HIIT display on a gym bench." :
      drawing<.5 ? "A round HIIT display resting among sunlit grass blades." :
      solid>0 ? "The front of the workout display centered on a drawing board." : "An engineering drawing of the bezel and the edge of its glass.");
    updateWind();
    needsPaint ||= revealing || wasRevealing || turn!==previousTurn;
    if (!windActive) paintContact();
  }
  function scheduleFrame() {
    if (!frame) frame=requestAnimationFrame(paint);
  }
  function scheduleSync() {
    sceneDirty=true;
    scheduleFrame();
  }
  function invalidateScene() {
    lastProgress=NaN;
    scheduleSync();
  }
  section.classList.add("has-scene-scroll");
  section.style.height=(100*(1+scrollScreens))+"svh";
  window.addEventListener("scroll", scheduleSync, { passive: true });
  window.addEventListener("resize", invalidateScene);
  window.addEventListener("pageshow", invalidateScene);
  reduced.addEventListener("change", invalidateScene);
  lawnPhoto.addEventListener("load",invalidateScene);

  const photo = lawnPhoto;
  const margin = field.querySelector(".meadow-margin");
  let marginSource="";
  function prepareMargin() {
    if (!photo.naturalWidth || marginSource===photo.currentSrc) return;
    const surface=margin.getContext("2d");
    if (!surface) return;
    margin.width=1512;
    margin.height=730;
    const w=margin.width/4.2,h=margin.height/3.6;
    const pw=photo.naturalWidth,ph=photo.naturalHeight;
    // Mirrored clean turf extends the same ground outside the close photograph.
    // Avoid sampling its shoe, leaves and bright horizon into that extension.
    const tile=document.createElement("canvas");
    const tw=Math.ceil(w*.45),th=Math.ceil(h*.49);
    tile.width=tw*2;
    tile.height=th*2;
    const brush=tile.getContext("2d");
    for(const sx of [1,-1]) for(const sy of [1,-1]) {
      brush.setTransform(sx,0,0,sy,sx>0?0:tile.width,sy>0?0:tile.height);
      brush.drawImage(photo,pw*.22,ph*.48,pw*.45,ph*.49,0,0,tw,th);
    }
    surface.fillStyle=surface.createPattern(tile,"repeat");
    surface.fillRect(0,0,margin.width,margin.height);
    // Scatter overlapping, feathered samples at the same grass-blade scale.
    // Break the mirrored grid without stretching a border pixel or copying equipment.
    const sw=tw*1.2,sh=th*1.2;
    const patch=document.createElement("canvas");
    patch.width=Math.ceil(sw);patch.height=Math.ceil(sh);
    const turf=patch.getContext("2d");
    const blend=turf.createRadialGradient(sw*.5,sh*.5,sw*.15,sw*.5,sh*.5,sw*.52);
    blend.addColorStop(0,"#000");blend.addColorStop(1,"transparent");
    let seed=5327;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    for (let y=-sh/4;y<margin.height;y+=sh*.47) for (let x=-sw/3;x<margin.width;x+=sw*.56) {
      const px=(.16+.20*random())*pw,py=(.32+.15*random())*ph;
      turf.clearRect(0,0,sw,sh);
      turf.drawImage(photo,px,py,.55*pw,.48*ph,0,0,sw,sh);
      turf.globalCompositeOperation="destination-in";
      turf.fillStyle=blend;turf.fillRect(0,0,sw,sh);
      turf.globalCompositeOperation="source-over";
      surface.drawImage(patch,x+sw*(random()-.5)*.27,y+sh*(random()-.5)*.35);
    }
    marginSource=photo.currentSrc;
  }
  const canvas = field.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const patch = document.createElement("canvas");
  patch.width = patch.height = 128;
  const blade = patch.getContext("2d");
  const edge = blade?.createRadialGradient(64,64,8,64,64,64);
  edge?.addColorStop(0,"#000");
  edge?.addColorStop(1,"transparent");

  // Cache the original shader's continuous arrival time in photo space.
  // Only alpha changes with scroll. Both the grass photo and wind use this mask.
  const coverage=document.createElement("canvas");
  coverage.width=256;
  coverage.height=144;
  const coverageCtx=coverage.getContext("2d");
  const pixels=coverageCtx?.createImageData(coverage.width,coverage.height);
  let spread, lastCoverage=-1, revealing=false;
  function cellSeed(x,y) {
    const fract=n=>n-Math.floor(n), f=Math.fround;
    const a=fract(f(x*f(.1031))), b=fract(f(y*f(.1030))), c=fract(f(x*f(.0973)));
    const k=f(f(f(a*f(b+33.33))+f(b*f(c+33.33)))+f(c*f(a+33.33)));
    return fract(f(f(f(a+k)+f(b+k))*f(c+k)));
  }
  function makeSpread() {
    const table=new Float32Array(coverage.width*coverage.height);
    const seeds=Array.from({length:5},(_,y)=>Array.from({length:7},(_,x)=>cellSeed(x,y)));
    const mix=(a,b,t)=>a+(b-a)*t;
    for (let i=0;i<table.length;i++) {
      const x=(i%coverage.width+.5)/coverage.width;
      const y=(1-(Math.floor(i/coverage.width)+.5)/coverage.height)*941/1672;
      const gx=5.8*x,gy=5.8*y, ix=Math.floor(gx),iy=Math.floor(gy);
      const fx=smooth(gx-ix),fy=smooth(gy-iy);
      const density=mix(mix(seeds[iy][ix],seeds[iy][ix+1],fx),mix(seeds[iy+1][ix],seeds[iy+1][ix+1],fx),fy);
      const dist=Math.min(Math.hypot(.84*(x-.37),1.48*(y-.125)),Math.hypot(.84*(x-.60),1.48*(y-.116)));
      table[i]=.015+.46*between(.012,.46,dist)+.125*between(.16,.47,y)+.057*density;
    }
    return table;
  }
  function refreshCoverage() {
    revealing=!!(ctx && blade && pixels && photo.naturalWidth && fieldProgress>0 && fieldProgress<1);
    field.classList.toggle("is-revealing",revealing);
    field.style.opacity=ctx && blade && pixels ? "1" : fieldProgress;
    if (!revealing || fieldProgress===lastCoverage) return;
    if (!spread) spread=makeSpread();
    for (let i=0;i<spread.length;i++) {
      pixels.data[i*4+3]=255*between(spread[i]+.095,spread[i]+.33,fieldProgress);
    }
    coverageCtx.putImageData(pixels,0,0);
    lastCoverage=fieldProgress;
  }

  // Sample small tufts from the photo. Cross-fading the displaced rows keeps
  // their roots continuous with the original lawn, including in file previews.
  const tufts = [[.10,.35,.18],[.18,.69,.19],[.28,.92,.19],[.58,.93,.20],
    [.75,.72,.23],[.89,.50,.16],[.94,.86,.19],[.59,.24,.16]];
  let painted = -Infinity, pointer = null, stroke = null;
  // Keep the eight feathered patches between wind ticks; the camera and
  // reveal mask can still update at the display refresh rate.
  const windTiles=tufts.map(()=>patch.cloneNode(false));
  function drawTuft(cx,cy,size,dx,dy,tile=patch,refresh=true) {
    const w = photo.naturalWidth, h = photo.naturalHeight;
    const box = size * w, left = cx*w-box/2, top = cy*h-box/2;
    if(refresh){
      const source = tile===patch ? blade : tile.getContext("2d");
      source.clearRect(0,0,128,128);
      for (let row=0;row<128;row+=4) {
        const bend = Math.sin(Math.PI*(row+2)/128);
        const sx=left-dx*bend*w, sy=top+row/128*box-dy*bend*w;
        source.drawImage(photo,sx,sy,box,box/32,0,row,128,4);
      }
      source.globalCompositeOperation = "destination-in";
      source.fillStyle = edge;
      source.fillRect(0,0,128,128);
      source.globalCompositeOperation = "source-over";
    }
    const at = canvas.width/w;
    ctx.drawImage(tile,left*at,top*at,box*at,box*at);
  }
  function paintContact() {
    if (!contactVisible) return;
    // Limit the sampled surface to the lower meadow. Its ridge contrast supplies
    // the natural blade silhouettes through the contact mask.
    const w=Math.min(photo.naturalWidth,Math.ceil(fieldWidth*devicePixelRatio),1450);
    const cw=Math.ceil(w*contactCrop.width),ch=Math.ceil(w*photo.naturalHeight/photo.naturalWidth*contactCrop.height);
    if(contact.width!==cw || contact.height!==ch){contact.width=cw;contact.height=ch;}
    const copy=(source,width,height)=>contactCtx.drawImage(source,contactCrop.x*width,contactCrop.y*height,contactCrop.width*width,contactCrop.height*height,0,0,cw,ch);
    copy(photo,photo.naturalWidth,photo.naturalHeight);
    if(!canvas.hidden) copy(canvas,canvas.width,canvas.height);
  }
  function paint(now) {
    frame=0;
    if(sceneDirty){
      sceneDirty=false;
      syncScene();
    }
    if(!windActive) return;
    if(needsPaint || now-painted>=40) draw(now);
    needsPaint=false;
    scheduleFrame();
  }
  function draw(now) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const t = now*.001;
    const refresh = now-painted>=40 || now<painted;
    if(refresh) painted=now;
    for (let i=0;i<tufts.length;i++) {
      const [x,y,size]=tufts[i];
      const gust = Math.sin(1.8*t-6*x+1.5*y) + .35*Math.sin(3*t-9*x);
      drawTuft(x,y,size,.0028*gust,.0009*gust,windTiles[i],refresh);
    }
    if(stroke) {
      const age = (now-stroke.time)*.001;
      if(age>1.2) stroke = null;
      else {
        const spring = Math.exp(-4.8*age)*Math.cos(5.2*age);
        drawTuft(stroke.x,stroke.y,.19,stroke.dx*spring,stroke.dy*spring);
      }
    }
    // Keep the shoe at the edge of the meadow still underneath the moving blades.
    ctx.save();
    ctx.scale(canvas.width,canvas.width);
    const aspect = canvas.height/canvas.width;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.ellipse(.992,.246*aspect,.13,.087,.14,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
    if (turn>0 && turn<1) {
      // The shoe and near blades sit above the ground and shift farther as the eye rises.
      drawTuft(.99,.23,.37,.012*turn,.031*turn);
      drawTuft(.10,.83,.40,-.007*turn,.018*turn);
    }
    if (revealing) {
      ctx.globalCompositeOperation="destination-over";
      ctx.drawImage(photo,0,0,canvas.width,canvas.height);
      ctx.globalCompositeOperation="destination-in";
      ctx.drawImage(coverage,0,0,canvas.width,canvas.height);
      ctx.globalCompositeOperation="source-over";
    }
    paintContact();
  }
  function updateWind() {
    const play = ctx && blade && photo.naturalWidth && fieldProgress>0 && drawing<1 && !document.hidden && !reduced.matches;
    if (!play) {
      windActive=false;
      painted=-Infinity;
      pointer = stroke = null;
      canvas.hidden = true;
      return;
    }
    const width = Math.max(1,Math.min(1100,fieldWidth));
    if (canvas.width!==width) {
      canvas.width=width;
      canvas.height=Math.round(width*photo.naturalHeight/photo.naturalWidth);
      needsPaint=true;
    }
    canvas.hidden = false;
    if (!windActive) needsPaint=true;
    windActive=true;
    scheduleFrame();
  }
  function brush(event) {
    if (!windActive || !event.isPrimary) return;
    const rect=field.parentElement.getBoundingClientRect();
    const originX=.435*rect.width, originY=.585*rect.height;
    const transform=getComputedStyle(field).transform;
    const inverse=transform==="none" ? new DOMMatrix() : new DOMMatrix(transform).inverse();
    const local=inverse.transformPoint(new DOMPoint(event.clientX-rect.left-originX,event.clientY-rect.top-originY));
    const x=(local.x/local.w+originX)/rect.width, y=(local.y/local.w+originY)/rect.height;
    const previous=event.type==="pointerdown" ? null : pointer;
    pointer={x,y};
    if (!previous) return;
    const dx=x-previous.x, dy=(y-previous.y)*rect.height/rect.width;
    const distance=Math.hypot(dx,dy);
    if (!distance || distance>.2) return;
    const strength=Math.min(1,.015/distance);
    stroke={x,y,dx:dx*strength,dy:dy*strength,time:performance.now()};
  }
  field.addEventListener("pointerdown",brush,{passive:true});
  field.addEventListener("pointermove",brush,{passive:true});
  for (const type of ["pointerleave","pointercancel","pointerup"]) {
    field.addEventListener(type,()=>{pointer=null}, {passive:true});
  }
  document.addEventListener("visibilitychange",invalidateScene);
  syncScene();
})();
