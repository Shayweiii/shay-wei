let initialHelixChapter=location.hash;
function mountHelix(){
  const stage=document.querySelector(".helix");
  const design=document.querySelector('#design'), film=design.querySelector('#motion'), ux=design.querySelector('#uiux');
  const find=(q,el=design)=>el.querySelector(q);
  const showcase=find('.motion-showcase'), orbit=find('.uiux-infinite-menu'), dial=find('.case-dial'), legend=find('.uiux-infinite-menu__active');
  // Keep deep links lined up while upstream typography and scroll pins settle.
  let anchor=initialHelixChapter==='#motion'?film:initialHelixChapter==='#uiux'?ux:null;
  initialHelixChapter=null;
  const action=find('[data-uiux-menu-action]'), marquee=find('.uiux-browse-marquee');
  const scroller=window.portfolioScroll, reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ac=new AbortController(), listen=(el,type,fn,opts={})=>el.addEventListener(type,fn,{signal:ac.signal,...opts});
  let field=null, running=false, live=false, disposed=false, tick=0, then=0, refresh=0;
  let width,height,start,hold,radius,dx,dy,frameW,frameH,delta,p=0,lastP=-1;
  let t=0,turn=0,impulse=0,spin=0,px=0,py=0,tx=0,ty=0,flight=0;
  let player,gate,plates,copy,strip,meta,transport,screen,holder,playIcon;
  const level=(x,a=0,b=1)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
  const smooth=(x,a,b)=>{const u=level(x,a,b);return u*u*(3-2*u)};
  const fade=(el,a)=>{el.style.opacity=a;el.style.visibility=a<.002?'hidden':''};
  film.insertAdjacentHTML('afterbegin',`<div class="light-box" aria-hidden="true"><canvas></canvas></div>
    <div class="kit"><div class="kit-head">
      <div class="kit-name"><i>01A</i><span>Motion</span></div>
      <button class="kit-demo" type="button"><b aria-hidden="true"></b><span>Play transition</span></button></div>
      <button type="button" class="handoff"><b>↓</b><span>Scroll to UI / UX</span></button>
    </div>`);
  const box=find('.light-box'), kit=find('.kit'), demo=find('.kit-demo'), handoff=find('.handoff');
  const canvas=find('canvas',box), title=find('.kit-name');
  orbit.onOrbitFrame=(c,rest)=>{
    if(reduced.matches)return;
    spin=rest?0:Math.min(1,c.rotationVelocity*49);
    if(!rest) {
      turn+=c.rotationAxis[1]*c.rotationVelocity*3.5;
      impulse=Math.max(impulse,spin);wake();
    }
  };
  const panes=['0 0,29% 0,29% 29%,0 23%','29% 0,60% 0,53% 34%,29% 29%','60% 0,100% 0,100% 48%,54% 36%,53% 34%','0 23%,29% 29%,28% 76%,0 76%','29% 29%,53% 34%,35% 100%,28% 76%','53% 34%,54% 36%,57% 100%,35% 100%','54% 36%,100% 48%,100% 62%,73% 100%,57% 100%','0 76%,28% 76%,35% 100%,0 100%','100% 62%,100% 100%,73% 100%'];
  function capture(dir){
    let img=find('[data-motion-pick][aria-current] img'),v=find('video',player);
    if(reduced.matches)return;
    if(v?.readyState>=2){
      const frame=document.createElement('canvas');
      frame.width=Math.min(1280,v.videoWidth);frame.height=Math.round(frame.width*v.videoHeight/v.videoWidth);
      frame.getContext('2d').drawImage(v,0,0,frame.width,frame.height);img=frame;
    }else if(img)img=img.cloneNode();
    return {img,dir:Math.sign(dir)};
  }
  function project(prev){
    const article=find('.motion-feature');
    player=find('.motion-player');copy=find('.motion-feature__copy>div');strip=find('.motion-reel');
    meta=find('dl',article);transport=find('.motion-transport');
    holder=find('.motion-feature__stage');
    const media=find('video,.motion-player__youtube',player);
    player.insertAdjacentHTML('afterbegin','<div class="gate"><div class="plate"></div><div class="plate"></div><div class="plate"></div><div class="projection"></div></div>');
    gate=find('.gate');screen=find('.projection');plates=[...gate.querySelectorAll('.plate')];
    screen.append(media);
    if (media.hasAttribute('data-motion-youtube')){
      screen.insertAdjacentHTML('beforeend',`<button type="button" class="poster-play" aria-label="Play Google Doodle Design">${panes.map(coords=>`<i style="clip-path:polygon(${coords})"></i>`).join('')}<span></span></button>`);
      if(!reduced.matches){
        [...screen.querySelectorAll('i')].forEach((pane,i)=>{
          const x=(i%3-1)*38,y=(Math.floor(i/3)-1)*38;
          pane.animate([{transform:`translate(${x}%,${y}%) rotate(${x*.74}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:i*43,easing:'cubic-bezier(.19,1,.22,1)',fill:'backwards'});
        });
      }
    }
    playIcon=find('.poster-play span',player);
    if(!reduced.matches){
      const dir=prev?.dir||1;
      if(prev?.img){
        const old=prev.img;old.className='curtain';old.setAttribute('aria-hidden','true');screen.append(old);
        const mask=dir>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)';
        const reveal=()=>{if(!old.isConnected)return;
          old.animate([{clipPath:'inset(0)',transform:'translateX(0)'},{clipPath:mask,transform:`translateX(${-dir*16}%)`}],{duration:670,easing:'cubic-bezier(.72,0,.1,1)',fill:'both'}).onfinish=()=>old.remove();
        };
        if(media.tagName==='VIDEO'&&media.readyState<2){
          const timeout=setTimeout(reveal,620);
          media.addEventListener('loadeddata',()=>{clearTimeout(timeout);if(!old.getAnimations().length)reveal()},{once:true});
        }else reveal();
        impulse=1;turn+=dir*.5;
        gate.animate([{transform:'none'},{transform:`translateZ(-110px) rotateY(${dir*16}deg) rotateX(-6deg)`,offset:.37},{transform:'none'}],{duration:940,easing:'cubic-bezier(.27,.55,.21,1)'});
      }
      [...strip.children].forEach((tile,i)=>{
        const from=prev?dir*14:65;
        tile.animate([{opacity:.2,transform:`translate3d(${from}px,${prev?0:30}px,-42px) rotateY(${dir*24}deg)`},{opacity:1,transform:'none'}],{duration:prev?450:910,delay:i*42+(prev?0:160),easing:'cubic-bezier(.17,.84,.22,1)',fill:'backwards'});
      });
      if(!prev)gate.animate([{opacity:0,transform:'rotateY(-34deg) rotateX(-9deg) translateZ(-460px)'},{opacity:1,transform:'none'}],{duration:1350,easing:'cubic-bezier(.16,.96,.24,1)'});
    }
    if(width){measure();update()}
  }
  project();
  // A nine-leaf iris. The straight inner edges meet in a polygon, the outer tangents follow the cam.
  const shutter=document.createElement('div');
  shutter.className='shutter';
  shutter.setAttribute('aria-hidden','true');
  const around=(n,make)=>Array.from({length:n},(_,i)=>make(i,i*360/n)).join('');
  shutter.innerHTML=`<svg viewBox="-300 -300 600 600" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="leaf-glaze" gradientUnits="userSpaceOnUse" x1="12" y1="0" x2="3" y2="217">
        <stop stop-color="#080711"/><stop offset=".28" stop-color="#252431"/><stop offset=".64" stop-color="#12131a"/><stop offset="1" stop-color="#050509"/>
      </linearGradient>
      <radialGradient id="inside-light"><stop stop-color="var(--glint)" stop-opacity=".5"/><stop offset=".6" stop-color="var(--glint)" stop-opacity=".03"/><stop offset="1" stop-color="#050512" stop-opacity=".87"/></radialGradient>
      <clipPath id="glass"><circle r="216"/></clipPath>
      <path id="blade" fill="url(#leaf-glaze)" stroke="#807a79" stroke-width=".5"/>
      <path id="seam" stroke="var(--glint)" fill="none" stroke-width="1.1"/>
    </defs>
    <g clip-path="url(#glass)">
      <g class="leaves">${around(9,(_,d)=>`<use href="#blade" transform="rotate(${d})"/>`)}</g>
      <circle r="217" fill="url(#inside-light)" class="internal-light"/>
      <g class="joins">${around(9,(_,d)=>`<use href="#seam" transform="rotate(${d})"/>`)}</g>
    </g>
    <g fill="none">
      <circle r="219" stroke="#0a090e" stroke-width="13"/>
      <circle r="217" stroke="var(--glint)" stroke-width=".75"/>
      <circle r="245" stroke="#111117" stroke-width="42"/>
      <circle r="224" stroke="#fff6" stroke-width=".7"/>
      <circle r="265" stroke="#000" stroke-width="3"/>
      <circle r="280" stroke="#06060c" stroke-width="10"/>
      <circle r="286" stroke="var(--glint)" stroke-width=".75"/>
    </g>
    <g class="iris-scale">
      ${around(180,(i,d)=>`<path d="M0 -263v${i%15?i%5?4:8:13}" transform="rotate(${d})" stroke="${i%15?'#ffffff90':'var(--glint)'}" stroke-width="${i%15?.9:1.65}"/>`)}
      ${around(12,(i,d)=>`<text transform="rotate(${d})" y="-234" text-anchor="middle" fill="${i%3?'#f5eddd':'var(--glint)'}" font-size="11" font-family="PT Mono">${['1.4','2','2.8','4','5.6','8','11','16','22','32','45','64'][i]}</text>`)}
    </g>
    <g fill="none" stroke="#fff8" stroke-width=".8">
      ${around(5,i=>`<circle r="${268+i*1.7}"/>`)}
    </g>
    <path d="M-4 -292h8l-4 9z" fill="var(--glint)"/>
  </svg>`;
  film.append(shutter);
  const blade=find('#blade',shutter),seam=find('#seam',shutter),irisScale=find('.iris-scale',shutter);
  const petals=find('.leaves',shutter),joins=find('.joins',shutter),irisLight=find('.internal-light',shutter);
  function iris(a,shift){
    const alpha=smooth(a,.215,.38)*(1-smooth(a,.64,.83));
    fade(shutter,alpha);if(!alpha)return;
    const close=smooth(a,.271,.493)*(1-smooth(a,.51,.75));
    const r=234*(1-close), angle=2*Math.PI/9, roll=.07+close*.85;
    const pt=(s,theta)=>`${(s*Math.cos(theta)).toFixed(2)} ${(s*Math.sin(theta)).toFixed(2)}`;
    const control=125+(1-close)*110;
    const line=`M${r} 0L${pt(r,angle)}`;
    blade.setAttribute('d',line+` Q${pt(control,angle+roll*.23)} ${pt(246,angle+roll)} A246 246 0 0 0 ${pt(246,roll)} Q${pt(control,roll*.23)} ${r} 0Z`);
    seam.setAttribute('d',line);
    const swivel=`rotate(${a*117+close*34})`;
    petals.setAttribute('transform',swivel);joins.setAttribute('transform',swivel);
    irisScale.setAttribute('transform',`rotate(${(a-.5)*-155})`);
    irisLight.style.opacity=close;
    shutter.style.transform=`translate3d(-50%,calc(-50% + ${shift}px),0) scale(${.79+.21*alpha})`;
  }
  function measure(){
    width=film.clientWidth;height=film.clientHeight;
    if(!width||!height)return;
    hold=Math.max(0,stage.clientHeight-2*height);
    start=0;
    for(let node=film;node;node=node.offsetParent)start+=node.offsetTop;
    radius=(dial.offsetWidth||Math.min(width*.6,height*.52))/2;
    shutter.style.width=(radius*600/211)+'px';
    dx=holder.offsetLeft-width/2;dy=holder.offsetTop-height/2;
    frameW=player.offsetWidth;frameH=player.offsetHeight;
    delta=Math.min(height,innerHeight);lastP=-1;lastEdge=undefined;
    field?.fit(width,height);
  }
  // Only reframe an explicit case jump or a phone rotation at the open dial.
  // Ordinary scrolling still gets the entire hold after Motion.
  const shortPhone=matchMedia('(pointer: coarse) and (orientation: landscape) and (max-height: 600px)');
  let landscape=shortPhone.matches, atDial=false;
  function anchorOffset(target){
    if(target!==ux||!shortPhone.matches||height<=innerHeight)return 0;
    if(!action.offsetHeight)return 0;
    const label=find('.case-label',orbit), details=find('.uiux-infinite-menu__details',orbit);
    const titleTop=label.offsetTop-label.offsetHeight/2+find('h4',label).offsetTop;
    const linkBottom=action.offsetTop+action.offsetHeight/2;
    // Keep the title with the link when they fit. On shorter screens show the full caption.
    const end=linkBottom-titleTop<=innerHeight ? linkBottom+4 : details.offsetTop+details.offsetHeight/2+12;
    return hold+Math.max(0,Math.min(height,end)-innerHeight);
  }
  function resize(){
    if(disposed||refresh)return;
    refresh=requestAnimationFrame(()=>{
      refresh=0;
      if(landscape!==shortPhone.matches){
        if(!flight&&atDial)anchor=ux;
        landscape=shortPhone.matches;
      }
      measure();
      // The outgoing smooth-scroll transform may still be applied for one frame.
      if(anchor){
        const target=start+(anchor===ux?height+anchorOffset(ux):0);
        if(Math.abs(scroller.scroll-target)>1)scroller.scrollTo(target,{immediate:true});
      }
      update();
    });
  }
  const observer=new ResizeObserver(resize);
  observer.observe(film);
  let chapter=-1;
  function arrange(){
    const still=reduced.matches;
    const a=still?0:p;
    const shift=still?0:p*height;
    const mid=still?0:Math.sin(Math.PI*p);
    const gathered=smooth(a,.015,.363);
    
    const x=-dx*gathered, y=shift-dy*gathered;
    const size=1+(.998*radius*2/frameH-1)*gathered;
    const spinAngle=51;
    const spiral=smooth(a,.18,.69);
    const tilt=(6+mid*27)*(1-gathered);
    const arc=mid*width*.032*(1-gathered);
    // The gate and lens share a centre and projected diameter before the shutter recedes.
    holder.style.transform=`translate3d(${x+arc}px,${y}px,0)`;
    player.style.transform=`perspective(${Math.max(950,width*1.4)}px) rotateY(${-tilt}deg) rotateZ(${spiral*spinAngle}deg) scale(${size})`;
    player.style.transformStyle='preserve-3d';
    const close=smooth(a,.09,.36);
    screen.style.clipPath=close>0?`inset(0 ${(frameW-frameH)*.5*close}px round ${frameH*.5*close}px)`:'';
    plates.forEach((plate,i)=>{
      const n=(i+1)*(width<960?.66:1);
      plate.style.transform=`translate3d(${n*(9*(1-close)+mid*6)}px,${-n*(8+mid*4)}px,${-n*20}px) rotateZ(${n*(.95+mid*8)}deg)`;
      plate.style.borderRadius=`${close*50}%`;
      plate.style.opacity=(.65-i*.13)*(1-close);
    });
    iris(a,shift);
    fade(player,1-smooth(a,.489,.51));
    if(playIcon)fade(playIcon,1-smooth(a,.03,.2));
    fade(transport,1-smooth(a,0,.14));
    fade(copy,1-smooth(a,.01,.26));
    fade(meta,1-smooth(a,0,.16));
    fade(strip,1-smooth(a,.04,.31));
    copy.style.transform=`translate3d(${-a*width*.23}px,${shift*.32}px,0)`;
    strip.style.transform=`translate3d(${-a*width*.32}px,${shift*.24}px,0) rotateX(${a*94}deg)`;
    meta.style.transform=`translateY(${shift*.25}px)`;
    showcase.inert=!still&&p>.19;
    box.style.transform=`translateY(${shift}px)`;
    box.style.setProperty('--axis',(50+100*dx/width*(1-gathered))+'%');
    box.style.setProperty('--shade',1-smooth(a,0,.44));
    kit.style.transform=`translateY(${still&&p>=.5?height:shift}px)`;
    const back=still?0:1-smooth(a,.36,.78);
    const arrive=smooth(a,.474,.5);
    const scale=1-.13*back;
    const u=still?0:shift-height;
    orbit.style.transform=`translate3d(${arc}px,${u}px,0) rotateZ(${-back*spinAngle*.63}deg) scale(${scale})`;
    orbit.style.opacity=still?1:arrive;
    orbit.inert=!still&&p<.79;
    const read=still?1:smooth(p,.68,.96);
    legend.style.visibility=read<.002?'hidden':'';
    legend.style.filter=read>.001&&read<.999?`opacity(${read})`:'';
    legend.style.translate=`0 ${(1-read)*42}px`;
    action.style.visibility=read>.01?'':'hidden';
    action.style.scale=String(.45+.55*read);
    marquee.style.opacity=read;
    dial.style.opacity=still?1:1-back;
    // Turn the captions with the leaves, including when the scroll direction flips.
    const current=+(p>=.5);
    const ink=still?1:smooth(Math.abs(p-.5),0,.092);
    const rise=(current?1:-1)*8*(1-ink);
    fade(title,ink);
    fade(handoff,ink);
    title.style.transform=handoff.style.transform=`translateY(${rise}px)`;
    if(current!==chapter){
      chapter=current;
      find('.kit-name i').textContent=chapter?'01B':'01A';
      find('.kit-name span').textContent=chapter?'UI / UX':'Motion';
      find('b',handoff).textContent=chapter?'↑':'↓';
      find('span',handoff).textContent=chapter?'Return to Motion':'Scroll to UI / UX';
    }
    lastP=p;
  }
  function paint(now){
    tick=0;
    if(!live||disposed||document.hidden||!width)return;
    const d=Math.min(.05,(now-then)*.001);then=now;
    // Smoother can finish its refresh without a final event.
    borders(scroller.scroll-start);
    p=level((scroller.scroll-start-height+delta)/delta);
    if(lastP!==p)arrange();
    if(!running) {
      running=true;
      try{field=helixField(canvas);field?.fit(width,height)}catch(error){console.error(error)}
    }
    if(!field)return;
    if(reduced.matches){
      impulse=spin=turn=px=py=0;
      gate.style.transform=dial.style.transform='';
    }
    else{
      t+=d*(1+.5*impulse);impulse*=Math.exp(-d*3.6);
      px+=(tx-px)*(1-Math.exp(-d*6));py+=(ty-py)*(1-Math.exp(-d*6));
      const angle=px*2;
      if(p<.64){
        gate.style.transform=`rotateX(${py*2.4}deg) rotateY(${angle}deg)`;
      }
      if(p>.36){
        dial.style.transform=`rotateZ(${turn*49}deg) scale(${1+impulse*.075})`;
      }
    }
    const phase=reduced.matches?0:p;
    field.draw(width/height,-dy/height*(1-smooth(phase,0,.62)),radius/height,dx/height,t,phase,turn,impulse,px,py);
    if(!reduced.matches)wake();
  }
  function wake(){
    if(!tick&&live&&!disposed&&!document.hidden)tick=requestAnimationFrame(paint);
  }
  let lastEdge,lastLift,lastHold;
  function borders(from){
    // Let the last scroll input run out on the open lens. Keep both route anchors fixed.
    const offset=Math.min(hold,Math.max(0,from-height));
    if(offset!==lastHold){
      const drift=offset?`0 ${offset}px`:'';
      box.style.translate=kit.style.translate=orbit.style.translate=marquee.style.translate=drift;
      lastHold=offset;
    }
    // Keep controls pinned while a short viewport scrolls past the film metadata.
    const lift=reduced.matches?0:Math.max(0,Math.min(from,(height-delta)*(height-from)/delta));
    if(lift!==lastLift){
      kit.firstElementChild.style.transform=`translateY(${lift}px)`;
      lastLift=lift;
    }
    const edge=reduced.matches?0:smooth(Math.max(-from,from-2*height-hold+innerHeight)/innerHeight,.01,.94);
    const side=from<0?-edge:edge;
    if(lastEdge===side)return;
    lastEdge=side;
    kit.firstElementChild.style.scale=edge?String(1-edge*.093):'';
    handoff.style.translate=edge?(edge*4.5)+'vw 0':'';
    stage.style.clipPath=edge?'inset(0 '+(edge*4.5)+'% round '+(edge*Math.min(width*.071,104))+'px)':'none';
    showcase.style.scale=from<0&&edge?String(1-edge*.085):'';
    orbit.style.scale=from>0&&edge?String(1-edge*.105):'';
    box.style.opacity=String(1-edge*.55);
  }
  function update(){
    if(!height||disposed)return;
    const wasLive=live;
    const from=scroller.scroll-start;
    // The browser may re-anchor scrollY to the new layout before resize fires.
    if(landscape===shortPhone.matches)atDial=from>=height-1&&from<=2*height+hold-delta+1;
    live=from>=-innerHeight&&from<height*2+hold;
    p=level((from-height+delta)/delta);
    if(!live){
      cancelAnimationFrame(tick);tick=0;
      if(wasLive)resize();
      return;
    }
    borders(from);
    if(lastP!==p)arrange();
    wake();
  }
  let resumeTo;
  const abort=()=>{
    resumeTo=undefined;
    cancelAnimationFrame(flight);flight=0;
    find('span',demo).textContent='Play transition';
    demo.removeAttribute('aria-pressed');
  };
  let destination;
  function travel(e){
    anchor=null;
    if(flight&&e.currentTarget===demo){
      abort();resumeTo=destination;find('span',demo).textContent='Resume';return;
    }
    if(e.currentTarget===handoff)abort();
    const to=e.currentTarget===demo&&resumeTo!==undefined?resumeTo:p>=.5?start:start+height;
    destination=to;
    if(reduced.matches){scroller.scrollTo(to,{immediate:true});return}
    // Returning by button should start closing the lens immediately, even mid-hold.
    const top=scroller.scroll, rest=top-start-height;
    const initial=to===start&&rest>0&&rest<=hold?start+height:top, begin=performance.now();
    const duration=clampTime(Math.abs(to-initial)/height);
    function clampTime(r){return 550+Math.min(1,r)*2100}
    find('span',demo).textContent='Pause';demo.setAttribute('aria-pressed','true');
    function step(time){
      const f=level((time-begin)/duration);
      scroller.scrollTo(initial+(to-initial)*smooth(f,0,1),{immediate:true});
      if(f<1) flight=requestAnimationFrame(step);else abort();
    }
    flight=requestAnimationFrame(step);
  }
  listen(demo,'click',travel);listen(handoff,'click',travel);
  for(const name of ['wheel','touchstart','keydown','pointerdown'])listen(window,name,e=>{
    anchor=null;
    if((flight||resumeTo!==undefined)&&(name==='wheel'||!e.target.closest?.('.kit-demo,.handoff')))abort();
  },{passive:true,capture:true});
  if(anchor){
    listen(window,'load',resize,{once:true});
    document.fonts.ready.then(resize);
  }
  listen(design,'pointermove',e=>{
    if(e.pointerType!=='mouse'||!live||reduced.matches)return;
    tx=e.clientX/innerWidth*2-1; ty=1-e.clientY/innerHeight*2;
  });
  listen(design,'pointerleave',()=>tx=ty=0);
  listen(document,'visibilitychange',()=>{if(document.hidden)abort();else wake()});
  listen(window,'portfolio-scroll',update);
  listen(window,'scroll',update,{passive:true});
  listen(window,'resize',resize);
  listen(window,'hashchange',()=>{anchor=null;abort()});
  listen(reduced,'change',()=>{abort();resize()});
  listen(canvas,'webglcontextlost',e=>{e.preventDefault();field=null});
  listen(canvas,'webglcontextrestored',()=>{running=false;wake()});
  ScrollTrigger.addEventListener('refresh',resize);
  measure();update();
  return {project,capture,anchorOffset,dispose(){
    disposed=true;abort();ac.abort();observer.disconnect();
    ScrollTrigger.removeEventListener('refresh',resize);
    cancelAnimationFrame(tick);cancelAnimationFrame(refresh);
    field?.dispose();orbit.onOrbitFrame=null;
  }};
}

// A ruled surface made of lit filaments. Unroll the polar angle to go from a lens to a film gate.
function helixField(canvas) {
  const gl = canvas.getContext('webgl2',{alpha:true,antialias:true,depth:false,premultipliedAlpha:true});
  if (!gl) return null;
  const program=gl.createProgram();
  function attach(type,src){
    const sh=gl.createShader(type);
    gl.shaderSource(sh,src); gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program,sh);gl.deleteShader(sh);
  }
  attach(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  uniform vec4 lens; // canvas aspect, optical axis y, cover radius, screen centre x
  uniform vec4 motion; // phase, shutter, turn, impulse
  uniform vec2 pointer; // parallax
  uniform vec4 mesh;
  out vec3 energy;
  out float edge;
  const float tau=6.283185307;
  float bell(float x){return exp(-x*x);}
  void main(){
    float u=float(gl_VertexID/2)/mesh.x, q=(float(gl_InstanceID)+.5)/mesh.y;
    edge=float((gl_VertexID%2)*2-1);
    float f=q*2.-1., v=u-.5, a=tau*v, t=motion.x;
    float p=motion.y, impulse=motion.w;
    float turn=motion.z, wind=sin(.41*t+turn);
    float tunnel=sin(p*3.14159265);
    float stretch=smoothstep(.015,.95,p);
    float phase=a*1.07+.42*sin(t*.42+f*.3)+.36*turn+.08*pointer.x;
    float light=.5+.5*cos(phase*2. +t*.48+f*1.6+turn*2.);
    float shimmer=sin(21.*q+phase*3.-t*.75);
    float k=sin(phase*1.36+f*1.12+wind*.55+turn*.5);
    float y=.215*sin(phase-.29)+.082*cos(phase*2.8+f*.8)+.17*k*f-.052;
    float z=.27*cos(phase*1.8+f*1.2);
    float w=.38+light*.66;
    float bright=.13+.22*light+.37*pow(light,4.)+.64*bell(7.*k);
    float pulse=.16+.84*pow(.5+.5*cos(a*3.-t*1.2-1.2*f-turn),7.);
    vec3 color=mix(vec3(.19,.09,1.),vec3(1.,.14,.045),smoothstep(-.51,.49,sin(phase*1.53-q+t*.22)));
    color=mix(color,vec3(1.,.52,.13),smoothstep(.05,1.,f)*light);
    // Twisted pleats with two sides lit by different sources.
    y+=.07*sin(phase*2.3+q*2.+turn);
    float off=.042+.20*q+.043*sin(3.*a+f+turn+t*.46)*(.6+.4*f);
    w*=1.22;
    bright*=.61+1.1*pow(.5+.5*shimmer,2.);
    // Re-map the open ribbon onto the annulus; the seam rotates out of the gate.
    float theta=a-1.5708+turn-.12*t+.24*f+tunnel*(1.9+q*1.84+turn*.25);
    float R=lens.z;
    float radius=R*(1.+off+impulse*(.045+.085*q)+tunnel*(.67+f*.61));
    vec2 circ=vec2(cos(theta),sin(theta))*radius;
    circ+=vec2(.035*pointer.x,.028*pointer.y)*q*R;
    float sx=max(lens.x,.79);
    vec2 ribbon=vec2(v*(sx*1.5),y+pointer.y*.027);
    ribbon.x+=z*(.042+.16*pointer.x);
    ribbon.y+=z*(.02+.11*pointer.y)+.09*impulse*cos(phase+f);
    vec2 pos=mix(ribbon,circ,stretch);
    pos.x+=lens.w*4.*p*(1.-p)*.56;
    pos.y+=lens.y;
    float falloff=mix(1.,.85+.15*cos(theta*3.+turn),stretch);
    float projection=1./(1.-(z*.53*(1.-stretch)+.06*cos(theta*2.)*q*stretch+tunnel*f*.27));
    pos*=projection;
    vec2 normal=normalize(mix(vec2(-.44*cos(phase),1.),vec2(cos(theta),sin(theta)),stretch)+vec2(.00001,0.));
    pos+=normal*edge*(w*mesh.z+mesh.w)*(.86+.24*projection);
    gl_Position=vec4(pos*2./vec2(lens.x,1.),0.,1.);
    float detail=.7+.3*sin(2.1*float(gl_InstanceID));
    bright*=falloff*(.61+.44*detail)*(.74+.41*pulse+impulse*.67+.43*tunnel);
    bright*=mix(.9,.83,p);
    float glint=.6*pow(light,15.)+.28*pow(max(0.,1.-abs(f)),6.)+.39*pulse*impulse;
    color+=vec3(1.,.87,.74)*glint;
    float fade=mix(1.,smoothstep(0.,.033,min(u,1.-u)),tunnel);
    energy=color*bright*fade;
  }`);
  attach(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec3 energy;
  in float edge;
  uniform vec4 mesh;
  out vec4 fragColor;
  void main(){
    float k=1.-abs(edge);
    float alpha=mesh.w>0. ? (.041*k*k) : (.83*smoothstep(0.,.66,k));
    vec3 rgb=energy*alpha;
    fragColor=vec4(rgb,max(max(rgb.r,rgb.g),rgb.b));
  }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const [lens,motion,ptr,mesh]=['lens','motion','pointer','mesh'].map(k=>gl.getUniformLocation(program,k));
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
  const steps=320, rows=96;
  return {
    fit(w,h){
      const ratio=Math.min(devicePixelRatio,2,2160/w,1620/h);
      const width=Math.round(w*ratio),height=Math.round(h*ratio);
      if(canvas.width!==width)canvas.width=width;
      if(canvas.height!==height)canvas.height=height;
      gl.viewport(0,0,canvas.width,canvas.height);
    },
    draw(aspect,cy,radius,x,t,p,turn,impulse,px,py){
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(lens,aspect,cy,radius,x);
      gl.uniform4f(motion,t,p,turn,impulse);
      gl.uniform2f(ptr,px,py);
      for(const bloom of [1,0]){
        const n=bloom?24:rows;
        gl.uniform4f(mesh,steps,n,1.13/canvas.height,bloom?.014:0);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,steps*2+2,n);
      }
    },
    dispose(){gl.deleteProgram(program);gl.getExtension("WEBGL_lose_context")?.loseContext();}
  };
}
