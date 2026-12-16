import { pulseStep as step } from "./pulse-curve.js?v=flow-pulse-1";

const mix = (a, b, t) => a + (b - a) * t;

export function createFlowLens() {
  // Split the same SVG used by the pulse so the handoff is independent of font loading.
  const word = document.querySelector("#apple-flow-wordmark path").getAttribute("d").split(/ +(?=M)/);
  const left = new Path2D(word.slice(0, 9).join(" "));
  const right = new Path2D(word.slice(10).join(" "));
  const contours = dialContours(word[9]);
  const canvas = document.createElement("canvas");
  canvas.id = "flow-lens";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none";
  canvas.hidden = true;
  document.getElementById("canvas").after(canvas);
  const ctx = canvas.getContext("2d");
  let width, height, lastT, lastLight, lastScale, lastOffset;

  function letters(path, alpha, scale, x, y) {
    ctx.save();
    ctx.translate(width/2 + x, height/2 + y);
    ctx.scale(scale, scale);
    ctx.translate(-404.5, -87);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#ffedd7";
    ctx.fill(path, "evenodd");
    ctx.restore();
  }

  return (t, w, h, curve, mouse) => {
    if (t <= 0 || t >= .95) {
      if (!canvas.hidden) {
        canvas.hidden = true;
        canvas.width = canvas.height = 1;
      }
      return;
    }
    const light = t < .12 ? 0 : Math.round((mouse.x * .32 + mouse.y * .21) * 500) / 500;
    if (canvas.hidden || w !== width || h !== height) {
      const ratio = Math.min(devicePixelRatio, 2, 2560 / Math.max(w, h));
      width = w;
      height = h;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(canvas.width/w, 0, 0, canvas.height/h, 0, 0);
      canvas.hidden = false;
    } else if (lastT === t && lastLight === light && lastScale === curve.inkWidth && lastOffset === curve.inkOffsetY) return;
    lastT = t;
    lastLight = light;
    lastScale = curve.inkWidth;
    lastOffset = curve.inkOffsetY;
    ctx.clearRect(0, 0, w, h);
    lens(ctx, t, w, h, curve, light, contours, letters, left, right);
  };
}

// Resample the actual counter and outer outline, preserving their polar order.
function dialContours(d) {
  return d.split(/(?=M)/).map((shape,k)=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg','path');
    el.setAttribute('d',shape);
    const n=260, length=el.getTotalLength();
    return Array.from({length:n},(_,i)=>{
      const p=el.getPointAtLength(length*i/n),x=p.x-590.38,y=p.y-81.115;
      const angle=Math.atan2(y/(k?43:64),x/(k?5:37));
      return [x,y,Math.cos(angle),Math.sin(angle)];
    });
  });
}
function lens(c, t, w, h, curve, light, contours, letters, left, right) {
  const s=curve.inkWidth/809;
  const round=step(.016,.34,t),push=step(.003,.445,t),zoom=step(.372,1.03,t);
  const radius=Math.min(w*.341,h*.374);
  const cx=w/2+185.88*s*(1-push),cy=h/2+(curve.inkOffsetY-5.885*s)*(1-push);
  const mag=1+1.25*push;
  // Keep moving through the narrowest aperture, including on reverse scroll.
  const r=radius*(.83+.17*step(.12,.55,t))*Math.pow(1.12*Math.hypot(w,h)/radius,zoom);
  if(t<.333){
    const gap=Math.max(0,round*(1.026*r-37*s*mag))+step(.055,.333,t)*.065*w;
    const xx=cx-w/2-185.88*mag*s,yy=cy-h/2+5.885*mag*s;
    const ink=1-step(.094,.333,t);
    letters(left,ink,s*mag,xx-gap,yy);
    letters(right,ink,s*mag,xx+gap,yy);
  }
  c.save();c.translate(cx,cy);
  // The O is the bezel. Use its actual outline as the mask until both radii coincide.
  const patina=step(.12,.339,t),rim=step(.185,.376,t);
  let outer,ring;
  if(rim<1){
    outer=new Path2D();
    ring=new Path2D();
    for(const [i,pts] of contours.entries()){
      const path=i?ring:outer,edge=r*(i?mix(.781,.999,rim):1.0255);
      for(const [j,[x,y,dx,dy]] of pts.entries()){
        const a=mix(x*s*mag,dx*edge,round),b=mix(y*s*mag,dy*edge,round);
        if(j)path.lineTo(a,b);else path.moveTo(a,b);
      }
      path.closePath();
    }
    ring.addPath(outer);
  }
  if(patina>0){
    c.save();
    if(round<1)c.clip(outer);
    c.scale(r,r);
    drawDial(c,t,r,light);
    // Fade the finished lens once so overlapping blades don't darken the centre early.
    if(patina<1){
      c.globalCompositeOperation='destination-out';
      c.globalAlpha=1-patina;
      c.fillStyle='#000';
      c.fillRect(-1.04,-1.04,2.08,2.08);
    }
    c.restore();
  }
  if(ring){
    const sheen=c.createLinearGradient(-r,-r*.54,r,r*.54);
    const tint=(v,a,b,d)=>sheen.addColorStop(v,'rgb('+mix(255,a,patina)+','+mix(237,b,patina)+','+mix(215,d,patina)+')');
    tint(0,104,56,30);
    tint(.25,232,179,126);
    tint(.4,255,233,203);
    tint(.68,102,51,27);
    tint(1,230,150,78);
    c.globalAlpha=1-rim;c.fillStyle=sheen;c.fill(ring,'evenodd');
  }
  c.restore();
}
function drawDial(c,t,size,light) {
  const {PI,cos,sin}=Math,full=2*PI;
  const circle=(radius,fill,stroke,weight=.003)=>{
    c.beginPath();c.arc(0,0,radius,0,full);
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}
  };
  function gradient(gradient,stops) {
    stops.forEach((s,i)=>gradient.addColorStop(i/(stops.length-1),s));
    return gradient;
  }
  const metal=gradient(c.createConicGradient ? c.createConicGradient(t*2+light,0,0) : c.createLinearGradient(-1,-1,1,1),
    ['#5b3724','#c38a5a','#44291b','#191412','#60473a','#eecfb4','#57331b','#201613','#664232','#f4a960','#5b3724']);
  const open=step(.385,.872,t),hole=mix(.314,.124,step(.12,.467,t))+.64*open;
  const twist=step(.07,.87,t)*Math.PI;
  c.save();
  c.globalAlpha=step(.34,.49,t);
  c.save();
  c.rotate(-.2*twist);
  c.strokeStyle='#ffce8b38';c.lineWidth=.8/size;
  c.setLineDash([4/size,5/size]);
  for(let i=0;i<4;i++){
    c.beginPath();c.moveTo(1.083,-4);c.lineTo(1.083,4);c.stroke();c.rotate(PI/2);
  }
  c.setLineDash([]);
  for(let i=0;i<4;i++){
    c.fillStyle='#f79047';c.fillRect(1.073,-.01,.02,.02);c.rotate(PI/2);
  }
  c.restore();
  circle(1.065,null,'#dba67076',.9/size);
  c.restore();
  circle(1.018,'#120e0b',metal,.015);
  circle(.991,'#3c2b2270',metal,.0028);
  c.save();
  c.globalAlpha=step(.24,.41,t);
  c.save();
  c.rotate(.63*twist);
  for(let i=0;i<180;i++){
    const len=i%15===0?.072:i%5===0?.047:.019;
    c.fillStyle=i%15===0?'#ff8839':i%5===0?'#ffe9cf':'#a08a72';
    c.fillRect(-.0019,-.966,.0038,len);c.rotate(full/180);
  }
  c.restore();
  c.save();
  c.rotate(-twist*.31+.1);c.textAlign='center';
  const fStops=['1.4','2','2.8','4','5.6','8','11','16','22','32','45','64'];
  c.scale(.001,.001);c.font='600 45px monospace';
  for(const [i,v] of fStops.entries()){
    c.fillStyle=i===2?'#ff8839':'#e1c6ae';c.fillText(v,0,-854);c.rotate(PI/6);
  }
  c.restore();
  c.restore();
  circle(.819,'#120e0d',metal,.016);
  circle(.792,'#0d0909','#fab4758a',.003);
  circle(.781,null,'#5b473c',.002);
  // Nine blades rotate around a common aperture. The scene behind it stays in world space.
  c.save();c.rotate(.85*step(.08,.56,t)-.56*step(.435,.935,t));
  const seg=full/9;
  for(let i=0;i<9;i++){
    c.save();c.rotate(i*seg);
    const point=(r,a)=>[r*cos(a),r*sin(a)];
    const ang=.61-.51*open;
    const hi=.5+.5*sin(i*seg+1.8*twist+light);
    const tint=c.createLinearGradient(hole,0,...point(.79,ang+.33));
    tint.addColorStop(0,'#955033');
    tint.addColorStop(.045,'#4c2a1c');
    tint.addColorStop(.29,'rgb('+(33+hi*95)+','+(25+hi*35)+','+(20+hi*14)+')');
    tint.addColorStop(.76,'#241c19');tint.addColorStop(1,'#100c0a');
    c.fillStyle=tint;
    const mid=(hole+.77)/2;
    c.beginPath();c.moveTo(hole,0);
    c.quadraticCurveTo(...point(mid,ang*.77+.11),...point(.77,ang));
    c.arc(0,0,.77,ang,ang+seg);
    c.quadraticCurveTo(...point(mid,ang*.77+.11+seg),...point(hole,seg));
    c.closePath();c.fill();c.lineWidth=.005;c.strokeStyle='#150e0b';c.stroke();
    c.beginPath();c.moveTo(hole,0);
    c.quadraticCurveTo(...point(mid,ang*.77+.11),...point(.77,ang));
    c.strokeStyle='rgba(255,211,170,'+(.15+.53*hi)+')';c.lineWidth=.002;c.stroke();
    c.beginPath();c.moveTo(hole,0);c.lineTo(...point(hole,seg));
    c.strokeStyle='#ffaf68';c.lineWidth=.004;c.stroke();
    c.restore();
  }
  // Cut the opening through the dial, leaving the live WebGL title and its mouse response underneath.
  if(t>.48){
    c.globalCompositeOperation="destination-out";
    c.globalAlpha=step(.48,.635,t);
    c.fillStyle="#000";
    c.beginPath();
    for(let i=0;i<9;i++) c.lineTo(hole*.989*cos(i*seg),hole*.989*sin(i*seg));
    c.closePath();c.fill();
  }
  c.restore();
  const glass=gradient(c.createRadialGradient(0,0,hole*.6,0,0,.786),['#ff640e18','#ff65151b','#f3ba9410','#03020030','#130a0c7e']);
  c.globalAlpha*=1-step(.72,.93,t);
  circle(.771,glass);
}
