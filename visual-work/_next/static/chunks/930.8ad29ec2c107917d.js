"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[930],{930:function(e,t,i){i.r(t),i.d(t,{default:function(){return Canvas}});var n=i(7437),o=i(6375),a=i(2815),r=i(9123),s=i(4863),d=i(5339),l=i(1471),c=i(2265),m=i(9845),u=i(9914),p=i(4973),w=i(5883),g=i(7748);function Canvas(){
  const frontTravel = 0;
  const entranceTravel = Math.round(window.innerHeight * .6);
  const originalScroll = 3000;
  const vesselTravel = entranceTravel + originalScroll;
  let preparationStarted=false, programsReady=false;
  let titlesDirty=true, vesselHidden=false;
  const repaintTitles=()=>{titlesDirty=true};
  let e,t,i,u,h,_,y,x,P,f,b,R,S,z,Z,C,v,W,T,mainWarm=!1,lightsReady=!1;let[A,k]=(0,c.useState)(()=>new o.CP7({antialias:!0,powerPreference:"high-performance",alpha:!0})),[B,M]=(0,c.useState)(new o.xsS),[E,O]=(0,c.useState)(new o.xsS),[I,N]=(0,c.useState)(new o.cPb(30,window.innerWidth/window.innerHeight,10,1e3)),[X,H]=(0,c.useState)(new o.cPb(2*Math.atan(window.innerHeight/2/1300)*(180/Math.PI),window.innerWidth/window.innerHeight,100,1e4)),[J,L]=(0,c.useState)(new d._),[Y,D]=(0,c.useState)(new s.E),[j,F]=(0,w.FV)(g.introLoadComplete),G=[],K=(0,c.useRef)(0),Q={x:0},$=[];(0,c.useEffect)(()=>{if(window.matchMedia("(max-width: 900px)").matches)return;
  const building = document.querySelector(".main.m1 .building_section");
  building.style.height = vesselTravel + "px";
  building.dataset.frontTravel = frontTravel;
  return loadingPlus(),j||(y=a.ZP.from(".back_gra",1,{background:"#000",paused:!0,ease:r.EA.easeOut}),x=a.ZP.from("header>div,header nav",1,{y:-100,delay:1,paused:!0}),a.ZP.to(".page_block",0,{height:0,ease:r.Aq.easeOut})),z=a.ZP.to(".led_section .led_item div",.1,{paused:!0,opacity:1,repeat:12}),P=a.ZP.to(".main.m1 .intro_copy",1,{opacity:1,delay:1.5,paused:!0}),f=a.ZP.to(".intro_company_info",1,{opacity:1,delay:1.5,paused:!0}),b=a.ZP.to(".scroll_down_info",.1,{opacity:1,delay:2.5,repeat:2,paused:!0,onComplete:()=>{S.paused(!1),parent!==window&&parent.postMessage({type:"visual",ready:!0},location.origin)}}),R=a.ZP.to(".scroll_down_info .ar_items div",.3,{opacity:1,delay:2.4,stagger:.02,repeat:1,paused:!0}),window.scrollTo({top:0}),canvasInit(),(S=window.visualSmoother=p.x.create({smooth:1})).paused(!document.documentElement.classList.contains("portfolio-scroll-chain")),/* The host owns inertia; keep the original fixed wrapper and animation timelines. */parent!==window&&S.scrollTrigger.scrubDuration(0),window.addEventListener("resize",onResize),()=>{clearTimeout(T),A.domElement.removeEventListener("webglcontextrestored",repaintTitles),building.style.removeProperty("height"),a.ZP.ticker.remove(animate),window.removeEventListener("resize",onResize),m.ScrollTrigger.getAll().forEach(e=>e.kill()),a.ZP.globalTimeline.clear()}},[]);let loadingPlus=()=>{K.current++;let e=K.current/7*100;j||(a.ZP.to(".loading_section .loaded_bar",0,{width:e+"%"}),a.ZP.to(".loading_section .loading_percent",0,{text:Math.round(e)})),7!==K.current||j?7===K.current&&horizonScroll():a.ZP.to(".loading_section",1,{autoAlpha:0,onComplete:()=>{initLight(_),F(!0),horizonScroll()}})},canvasInit=async()=>{J.setDecoderPath("https://www.gstatic.com/draco/v1/decoders/"),J.setDecoderConfig({type:"js"}),Y.setDRACOLoader(J),e=document.getElementById("main_canvas"),A.setPixelRatio(Math.min(window.devicePixelRatio,2)),A.setSize(window.innerWidth,window.innerHeight),A.toneMapping=o.EoG,e.appendChild(A.domElement),A.domElement.addEventListener("webglcontextrestored",repaintTitles),X.position.z=1300,B.add(I),E.add(X),I.position.set(0,-1,26),new l.x().load("./three/envmap_3.hdr",function(e){e.mapping=o.dSO,_=e,parent!==window&&installLights(e),loadingPlus(),j&&initLight(e),window.visualVessel.loadBuilding(Y,function(e){loadingPlus(),(Z=e.scene).position.set(0,-200,-600),Z.scale.set(23,23,23),Z.traverse(e=>{e.isMesh&&(e.material.transparent=!0)});B.add(Z),window.visualVessel.mount({model:Z,scene:B,camera:I,renderer:A,three:o,env:_}),j&&a.ZP.to(".page_block",1,{height:0,ease:r.Aq.easeOut}),buildingAni(Z)})}),await Y.load("./three/model/initial_0.glb?v=20261213-mesh-1",function(e){loadingPlus(),h=e.scene.children[0],h.rotation.x+=90,h.rotation.z=-10,h.rotation.x=10,h.rotation.y=8,u=.23*window.innerWidth,h.position.set(0,0,0),h.scale.set(0,0,0),E.add(h),characterAni1(h)});let t=[1,2,4],i=-window.innerWidth/2,n=window.innerHeight/2;t.map(t=>{Y.load("./three/model/initial_"+(t===1?3:t)+".glb?v=20261213-mesh-1",function(e){loadingPlus();let o=e.scene.children[0];o.rotation.x+=90;let a=1===t||3===t?.24*window.innerWidth:.17*window.innerWidth,r=document.querySelector(".main.m2").getBoundingClientRect().top,s=document.querySelector(".main.m2 .main_title .tspan_"+(t+1)).getBoundingClientRect().left+(1===t||3===t?0:4===t?.5*a:.54*a),d=document.querySelector(".main.m2 .main_title .tspan_"+(t+1)).getBoundingClientRect().top+(1===t||3===t?-50:.18*a);o.rotation.z=.1,o.rotation.x-=.25,o.position.set(0,0,0),o.scale.set(0,0,0),E.add(o),G[t-1]={mesh:o,scale:a,x:i+s+.6*a,y:n-(d-r+.55*a),oriRotaion:o.rotation,exX:1===t||2===t?-(.2*window.innerWidth):.2*window.innerWidth,exY:1===t||2===t?-(.3*window.innerWidth):.3*window.innerWidth},3===G.filter(Boolean).length&&characterAni2()})}),a.ZP.ticker.add(animate),a.ZP.ticker.lagSmoothing()},buildingAni=model=>{
  // The front print fills the initial view through the original 30-degree lens.
  const frontDepth = I.position.z - model.position.z - 199.03;
  I.position.y = model.position.y + 210.976 - .6 * Math.tan(I.fov*Math.PI/360) * frontDepth;
  C = a.ZP.timeline({scrollTrigger:{trigger:".main.m1",start:"top top",end:"+="+vesselTravel,scrub:true}});

  // Map the original one-second entrance to the first part of the user's scroll.
  C.to(model.rotation,{duration:entranceTravel,y:-Math.PI/4,ease:"power1.out"},0);
  C.to(model.position,{duration:entranceTravel,x:30,y:-194,z:-500,ease:"power1.out"},0);
  C.to(I.position,{duration:entranceTravel,z:19,y:-5.5,ease:"power1.out"},0);

  // The source timeline is 1.3 units long and scrolls over exactly 3000 pixels.
  const unit = originalScroll / 1.3;
  C.to(".intro_company_info,.scroll_down_info",{duration:.2*unit,opacity:0},entranceTravel);
  C.to(model.position,{duration:unit,x:-8,z:-440,ease:"power1.out"},entranceTravel);
  C.to(model.rotation,{duration:unit,y:-Math.PI/2,ease:"power1.out"},entranceTravel);
  C.to(I.position,{duration:originalScroll,y:-370,z:3,ease:"power1.out"},entranceTravel);
  // Cull the transparent bottle after its fade, and show it again when scrolling back.
  C.set(model,{visible:false},entranceTravel+1.2*unit);
  model.traverse(mesh=>{
    if (!mesh.isMesh) return;
    mesh.material.transparent=true;
    C.to(mesh.material,{duration:.2*unit,opacity:0,ease:"power1.out"},entranceTravel+unit);
  });},characterAni1=e=>{u=.23*window.innerWidth,t=document.querySelector(".rs1").getBoundingClientRect().top,i={x:document.querySelector(".rs1 .main_title .tspan_w").getBoundingClientRect().left,y:document.querySelector(".rs1 .main_title .tspan_w").getBoundingClientRect().top},v=a.ZP.timeline({onUpdate:repaintTitles,scrollTrigger:{scrub:!0,start:".main.m1+="+(entranceTravel+1600),end:"+=1700",invalidateOnRefresh:!0}}),setTimeout(()=>{v.to(e.scale,1.5,{x:()=>u,y:()=>u,z:()=>u},0),v.to(e.rotation,2,{x:89.8,y:0,z:2.7},0),v.to(e.position,1.3,{x:()=>-.55*innerWidth,y:()=>.15*innerHeight,z:30},0),v.to(e.position,.7,{x:()=>-innerWidth/2+i.x+.5*u,y:()=>innerHeight/2-(i.y-t+.35*u),z:0},1)},1e3)},characterAni2=()=>{let e=-window.innerWidth/2,t=window.innerHeight/2,i=[{x:-(1.2*e),y:1.6*t},{x:1.2*e,y:-(1.4*t)},{x:1.3*e,y:1.9*t},{x:-(1.3*e),y:-(1.4*t)}];G.map((n,o)=>{let r=n.mesh;r.rotation.z=n.oriRotaion.z,r.rotation.x=n.oriRotaion.x,r.rotation.y=n.oriRotaion.y,r.position.set(0,0,0),r.scale.set(0,0,0);let s=0===o||2===o?.24*window.innerWidth:.17*window.innerWidth,d=document.querySelector(".main.m2").getBoundingClientRect().top,l=document.querySelector(".main.m2 .main_title .tspan_"+(o+2)).getBoundingClientRect().left+(0===o||2===o?0:4===o?.5*s:.54*s),c=document.querySelector(".main.m2 .main_title .tspan_"+(o+2)).getBoundingClientRect().top+(0===o||2===o?-50:.18*s);$[o]=a.ZP.timeline({onUpdate:repaintTitles,scrollTrigger:{scrub:1,trigger:".main.m1",start:"+="+(entranceTravel+1000),end:"+=1400",invalidateOnRefresh:!0}}),setTimeout(()=>{$[o].to(r.rotation,1,{x:"-=7",y:"+=6",z:"-=0",delay:.25*o},0),$[o].to(r.position,1,{x:()=>i[o].x*innerWidth/(-2*e),y:()=>i[o].y*innerHeight/(2*t),delay:.25*o},0),$[o].to(r.scale,.5,{x:()=>G[o].scale,y:()=>G[o].scale,z:()=>G[o].scale,delay:.25*o},0)},10),G[o]={mesh:r,scale:s,x:e+l+.6*s,y:t-(c-d+.55*s),oriRotaion:r.rotation,exX:0===o||1===o?-(.2*window.innerWidth):.2*window.innerWidth,exY:0===o||1===o?-(.3*window.innerWidth):.3*window.innerWidth}})},installLights=e=>{if(lightsReady)return;let t=new o.Ox3(16777215,1.8),i=new o.Ox3(16777215,.8),n=new o.Ox3(16777215,1.2),a=new o.cek(11184895,2e4,8e3);t.position.set(-15,5,50),n.position.set(7,13,20),a.position.set(-50,-10,-450),B.environment=e,E.environment=e,B.add(a),B.add(n),E.add(i),E.add(t),lightsReady=!0},initLight=e=>{installLights(e);j||(y.play(),x.play()),z.play(),P.play(),f.play(),b.play(),R.play()},
  // Keep the original scroll distances and timing. Only the projection and layout move.
  rowWidth=()=>document.querySelector(".row_container").clientWidth-innerWidth,
  rowTravel=0, rowScale=1, rowStart=0, offsetRows,
  placeLetters=()=>{
    if(!offsetRows)return;
    const offset=Q.x*rowTravel;
    offsetRows(-offset);
    h.position.x=-innerWidth/2+i.x+.5*u-offset;
    G.forEach(letter=>{
      letter.mesh.position.x=-innerWidth/2+letter.x+letter.exX*rowScale+2.1*letter.scale-offset;
      letter.mesh.position.y=letter.y+letter.exY*rowScale;
    });
  },
  resizeScene=()=>{
    if(innerWidth<=900||!innerHeight)return;
    A.setPixelRatio(Math.min(devicePixelRatio,2));
    A.setSize(innerWidth,innerHeight);
    repaintTitles();
    I.aspect=X.aspect=innerWidth/innerHeight;
    X.fov=2*Math.atan(innerHeight/2600)*180/Math.PI;
    I.updateProjectionMatrix();X.updateProjectionMatrix();
    if(!h)return;
    // Untranslate for one synchronous layout read, then restore the current gallery frame.
    offsetRows?.(0);
    const title=document.querySelector(".rs1 .main_title .tspan_w").getBoundingClientRect();
    u=.23*innerWidth;
    i.x=title.left;i.y=title.top;
    t=document.querySelector(".rs1").getBoundingClientRect().top;
    const top=document.querySelector(".main.m2").getBoundingClientRect().top;
    G.forEach((letter,index)=>{
      const bounds=document.querySelector(".main.m2 .main_title .tspan_"+(index+2)).getBoundingClientRect();
      const wide=index===0||index===2;
      const size=letter.scale=(wide?.24:.17)*innerWidth;
      letter.x=-innerWidth/2+bounds.left+(wide?0:.54*size)+.6*size;
      letter.y=innerHeight/2-(bounds.top+(wide?-50:.18*size)-top+.55*size);
    });
    if(rowStart)rowScale=innerWidth/rowStart;
    rowTravel=rowWidth();
    window.visualPortraitFlow.resize?.();
    m.ScrollTrigger.refresh();
    if(W?.progress()>0)placeLetters();
  },
  onResize=()=>{clearTimeout(T);T=setTimeout(resizeScene,120)},
  horizonScroll=()=>{
    rowStart=innerWidth;
    offsetRows=a.ZP.quickSetter(".main.m2 .row_section","x","px");
    rowTravel=rowWidth();
    let e=rowTravel,travel=(e+3000)*10/23.5,opening=Math.max(600,window.innerHeight*1.15);(W=a.ZP.timeline({onUpdate:repaintTitles,ease:r.bJ.easeNone,scrollTrigger:{trigger:".main.m2",end:"+="+(travel+opening),scrub:1,pin:!0}})),setTimeout(()=>{let e=[.6,1.2,3.4,3.9];G.map((t,i)=>{W.to(t.mesh.rotation,{duration:1,x:t.oriRotaion.x,y:t.oriRotaion.y,z:t.oriRotaion.z,ease:r.EA.easeOut},e[i]),W.to(t,{exX:0,exY:0},e[i])})},500),W.to(Q,10,{x:1,ease:r.bJ.easeNone,onUpdate:placeLetters},0);window.visualPortraitFlow.attach(a.ZP,W,10*opening/travel)},animate=()=>{
  if(document.hidden)return;
  const complete=K.current===7&&lightsReady;
  if(parent!==window&&!programsReady){
    if(!complete||preparationStarted)return;
    if(A.extensions.has('KHR_parallel_shader_compile')){
      preparationStarted=true;
      // tick sets the liquid and glass material flags used by the actual first draw.
      window.visualVessel.tick(a.ZP.ticker.time,S?.scrollTop()||0);
      window.visualVessel.preparePrograms(A,o,B,I,E,X).catch(error=>console.warn('Vessel shader preparation',error)).finally(()=>{programsReady=true});
      return;
    }
    programsReady=true;
  }
  if(window.visualActive===false&&(mainWarm||!complete||parent.location.hash!=='#poster'&&!window.visualCanWarm?.()))return;
  // Let GSAP finish its scrub after input stops. Once the vessel has faded,
  // the only remaining moving objects are the letters on the three timelines.
  const hidden=mainWarm&&Z?.visible===false;
  if(hidden&&vesselHidden&&!titlesDirty)return;
  if(!hidden||!vesselHidden)window.visualVessel.tick(a.ZP.ticker.time,S?.scrollTop()||0);
  vesselHidden=hidden;
  if(mainWarm&&document.documentElement.classList.contains('portrait-in-view'))return;
  A.render(B,I);A.autoClear=false;
  if(!mainWarm||h?.scale.x||G.some(letter=>letter.mesh.scale.x))A.render(E,X);
  titlesDirty=false;
  if(complete&&!mainWarm){
    mainWarm=true;
    window.visualVessel.firstFrameReady=true;
    dispatchEvent(new Event('vessel-first-frame'));
  }
};return(0,n.jsx)("div",{id:"main_canvas"})}a.ZP.registerPlugin(m.ScrollTrigger,u.TextPlugin,p.x),history.scrollRestoration="manual"}}]);
