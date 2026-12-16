// Three hinged ink studies. Paths are traced in the prints' 480-unit design space.
(() => {
  const section = document.getElementById('workout-visual-direction');
  if (!section || !window.gsap || !window.Path2D) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.min(1, Math.max(0, n));

  // A layer keeps the source resolution. At rest we reveal the unaltered print.
  function cut(img, outline) {
    const plate = document.createElement('canvas');
    plate.width = img.naturalWidth;
    plate.height = img.naturalHeight;
    const ctx = plate.getContext('2d');
    const scale = plate.width / 480;
    ctx.scale(scale, scale);
    ctx.save();
    ctx.clip(new Path2D(outline));
    ctx.drawImage(img, 0, 0, 480, plate.height / scale);
    ctx.restore();
    return plate;
  }

  function joint(g, layer, x, y, angle, sx = 1, sy = 1, dx = 0, dy = 0) {
    g.save();
    g.translate(x + dx, y + dy);
    g.rotate(angle);
    g.scale(sx, sy);
    g.drawImage(layer, -x, -y, 480, layer.height * 480 / layer.width);
    g.restore();
  }

  // Continue the paper's diagonal bands behind each moving limb.
  function paper(img, outline, from, bands, samples) {
    const p = document.createElement('canvas');
    p.width = img.naturalWidth;
    p.height = img.naturalHeight;
    const g = p.getContext('2d');
    g.save();
    g.scale(p.width / 480, p.width / 480);
    g.drawImage(img, 0, 0, 480, p.height * 480 / p.width);
    g.clip(new Path2D(outline));
    function grain(x, y) {
      const swatch = document.createElement('canvas');
      swatch.width = swatch.height = 84;
      const s = img.naturalWidth / 480;
      swatch.getContext('2d').drawImage(img, x*s, y*s, 42*s, 42*s, 0, 0, 84, 84);
      g.fillStyle = g.createPattern(swatch, 'repeat');
    }
    grain(...from);
    g.fillRect(0, 0, 480, 720);
    grain(...samples);
    g.fill(new Path2D(bands));
    g.restore();
    return p;
  }

  function burst(g, x, y, angle, power) {
    if (power <= .08) return;
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(power, power);
    for (const i of [-1, 0, 1]) {
      g.save();
      g.rotate(i * .45);
      g.fillStyle = i ? '#211e17' : '#b62713';
      g.strokeStyle = '#f8db9b';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(0,-8);
      g.lineTo(-6,i ? -36 : -52);
      g.lineTo(6,i ? -33 : -49);
      g.closePath();
      g.stroke();g.fill();
      g.restore();
    }
    g.restore();
  }

  function curl(img) {
    const arm = 'M20 484Q15 425 7 395Q2 350 8 313L37 152Q37 138 47 126L76 65L112 33L138 20L155 8Q166 5 183 20L225 65L217 86Q235 80 239 111Q235 122 218 128L186 150L149 163L136 163Q116 243 149 302Q178 350 183 405L163 422Q131 468 103 480L60 496Z';
    const forearm = cut(img, arm);
    const background = paper(img,
      'M6 406Q-7 316 21 210L28 129L81 32L154 0H210L254 109L204 172L148 176L150 262L185 363L189 394L102 443L16 443Z', [5,13],
      'M0 294L406 0H480V96L0 442ZM0 532L480 182V322L0 675Z', [383,44]);
    const muscle = cut(img,'M122 457Q139 411 186 397Q258 366 324 408L371 491L359 537Q279 514 210 509Q161 481 122 457Z');
    return (g, f) => {
      g.drawImage(background,0,0,480,720);
      joint(g,forearm,78,455,.31*f,1,1,3*f,0);
      joint(g,muscle,226,511,-.035*f,1+.045*f,1+.22*f);
      burst(g,241+102*f,142,1.2,f);
    };
  }

  function chest(img) {
    const outline = 'M184 0H277V22L337 52Q410 51 424 136Q459 167 470 224L478 248Q470 302 417 363L405 385H66L10 287L0 245Q10 177 48 141Q47 73 128 54L185 24Z M69 247L105 193L132 239L141 270L134 337L101 345Z M332 267L368 185L411 244L382 343L342 335Z';
    // Lift the rib cage, with the force tapering to zero at the waistband.
    const body = cut(img, outline);
    const back = paper(img, outline, [5,8],
      'M0 140L295 0H410L0 236ZM0 279L480 52V146L0 375ZM0 419L480 192V288L0 518Z', [434,83]);
    return (g, f, side) => {
      g.drawImage(back,0,0,480,480);
      const lean = f*side;
      function influence(y) {
        const t = clamp((y-134)/199);
        return 1 - t*t*(3-2*t);
      }
      // Shoulders move together, then the waist absorbs the motion.
      const s = body.width/480;
      for (let y = 0; y < 334; ) {
        const next = y === 0 ? 134 : y+4;
        const k = influence(y);
        const dy = y-18*f*k;
        const end = next-18*f*influence(next);
        const stretch = 10*f*k;
        g.drawImage(body,0,y*s,body.width,(next-y)*s,9*lean*k-stretch,dy,480+stretch*2,end-dy+.42);
        y = next;
      }
      g.drawImage(img,0,333*s,body.width,body.height-333*s,0,333,480,147);
      burst(g,58+8*lean,85-14*f,-.79,f);
      burst(g,408+8*lean,70-9*f,.8,f);
    };
  }

  function rise(img) {
    const leg = 'M184 0H278Q280 16 288 29C316 66 315 103 298 139L291 193Q291 226 305 244L281 267L233 278L229 263L237 222Q226 147 220 135Q200 98 210 54Z';
    const shoe = 'M228 262L241 264Q252 260 273 240Q286 231 302 235L327 273Q338 286 325 298L286 330Q278 357 265 360L208 364Q188 364 190 354Q190 345 213 338L226 287Z';
    const shin = cut(img, leg), boot = cut(img, shoe);
    const back = paper(img,
      'M174 0H288L324 78L300 192L316 233L341 289L316 330L287 362L188 364L188 339L214 319L231 219L209 120L198 55Z', [17,24],
      'M0 182L344 0H480V32L0 280ZM0 345L480 98V199L160 363H0Z',[78,171]);
    return (g, f) => {
      g.drawImage(back,0,0,480,384);
      joint(g,shin,238,0,.143*f,1+.1*f,1,0,-13*f);
      joint(g,boot,204,361,-.26*f);
      burst(g,318-14*f,309-26*f,1.76,f);
    };
  }

  function mount(img, name, title, hint, prepare) {
    const panel = img.parentElement;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'print-action';
    button.dataset.pose = name;
    button.setAttribute('aria-label',title);
    const canvas = document.createElement('canvas');
    const g = canvas.getContext('2d');
    if (!g) return;
    canvas.hidden = true;
    const label = document.createElement('span');
    label.textContent = hint;
    button.append(canvas, label);
    panel.append(button);
    let draw, anim, held = false, hover = false, visible = false, pulsing = false;
    const pose = {f:0,side:0};

    function paint() {
      if (pose.f < .002) {
        canvas.hidden = true;
        return;
      }
      if (!draw) {
        draw = prepare(img);
        canvas.width = Math.min(img.naturalWidth, Math.max(480, Math.ceil(panel.clientWidth*devicePixelRatio*1.35)));
        canvas.height = Math.round(canvas.width*img.naturalHeight/img.naturalWidth);
        g.scale(canvas.width/480, canvas.width/480);
      }
      g.clearRect(0,0,480,720);
      draw(g,pose.f,pose.side);
      canvas.hidden = false;
    }
    function animate(level, angle = 0, duration = .38) {
      if (reduced.matches || document.hidden) return;
      anim?.kill();
      pulsing = false;
      button.toggleAttribute('data-active',level>0);
      anim = gsap.timeline({onUpdate:paint})
        .to(pose,{f:level,side:angle,duration,ease:level?'power2.out':'sine.inOut'});
    }
    function release() {
      held = false;
      animate(0, 0, .54);
    }
    function pulse(delay = 0, f = 1) {
      if (reduced.matches || held || document.hidden) return;
      anim?.kill();
      pulsing = true;
      anim = gsap.timeline({delay,onUpdate:paint})
        .call(()=>button.toggleAttribute('data-active',true))
        .to(pose,{f,side:0,duration:.39,ease:'power2.inOut'})
        .to(pose,{f:f*.9,duration:.19,ease:'sine.out'})
        .to(pose,{f:0,duration:.59,ease:'sine.inOut'},'+=.16')
        .call(()=>{pulsing=false;button.removeAttribute('data-active')});
    }
    function stop() {
      anim?.kill();
      held = hover = pulsing = false;
      button.removeAttribute('data-active');
      pose.f = pose.side = 0;
      canvas.hidden = true;
    }
    function point(e) {
      const rect = button.getBoundingClientRect();
      const x = clamp((e.clientX-rect.left)/rect.width);
      const y = clamp((e.clientY-rect.top)/rect.height);
      animate(held ? 1 : .32+.48*(1-y), 2*x-1, .31);
    }
    button.addEventListener('pointerenter',e=>{
      if (e.pointerType !== 'touch') {hover=true;point(e)}
    });
    button.addEventListener('pointermove',e=>{
      if (hover || held) point(e);
    });
    button.addEventListener('pointerleave',()=>{
      hover = false;
      if (!held && !pulsing) release();
    });
    button.addEventListener('pointerdown',e=>{
      if (!e.isPrimary || e.button!==0) return;
      held = true;
      button.setPointerCapture(e.pointerId);
      point(e);
    });
    button.addEventListener('pointerup',e=>{
      if (!held || !e.isPrimary) return;
      held = false;
      if (pose.f < .83) pulse(); else release();
    });
    button.addEventListener('lostpointercapture',()=>{if(held) release()});
    button.addEventListener('click',e=>{if(!e.detail)pulse()});
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) {
        visible = false;
        stop();
        draw = null;
        canvas.width = canvas.height = 0;
      } else if (!visible && entry.intersectionRatio >= .27) {
        visible = true;
        if (!hover) pulse(name==='chest' && matchMedia('(min-width:768px)').matches ? .13 : .03,.8);
      }
    },{threshold:[0,.27]});
    observer.observe(panel);
    reduced.addEventListener('change',stop);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  }

  for (const [selector, name, label, hint, draw] of [
    ['.hat','curl','Curl the arm','Curl',curl],
    ['.star','chest','Hold to flex the chest and shoulders','Hold to flex',chest],
    ['.award','rise','Raise the heel','Lift',rise]
  ]) {
    const img = section.querySelector('img'+selector);
    if (!img) continue;
    const init = () => {if (img.naturalWidth) mount(img,name,label,hint,draw)};
    if (img.complete) init();
    else img.addEventListener('load',init,{once:true});
  }

  if (!window.ScrollTrigger) return;
  // Keep the survey, prints and reflection on the existing scroll axis.
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    for (const row of section.querySelectorAll(':scope > .h-row')) {
      const prints = row.querySelectorAll('.h-inner, .h-block.sub');
      const words = row.querySelectorAll('.m-head:not(.reflection-title), .h-description');
      const enter = gsap.timeline({scrollTrigger:{
        trigger:row, start:'top bottom', end:'top 55%', scrub:.25
      }});
      enter.from(prints,{y:()=>Math.min(innerHeight*.06,48), ease:'power2.out',duration:1})
           .from(words,{y:()=>Math.min(innerHeight*.028,24),ease:'sine.out',duration:.85},0);
    }
  });
})();
