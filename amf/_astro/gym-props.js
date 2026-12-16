// The authored positions use the same frontal photograph and table plane as gym-set.js.
const floorY = -.00391;
const focal = 2720, eyeZ = 1.15, horizon = 388;
const eyeY = floorY + 379 / focal;
const tau = Math.PI * 2;

function fromPhoto(u, v, y = floorY) {
  const depth = (eyeY - y) * focal / (v - horizon);
  return [(u - 832) * depth / focal, y, eyeZ - depth];
}

function meshData(name, color) {
  return {name, color, points:[], indices:[]};
}

function surface(mesh, rings, closeLength = false) {
  const offset = mesh.points.length / 3;
  const width = rings[0].length;
  for (const ring of rings) for (const point of ring) mesh.points.push(...point);
  for (let row = 0; row < rings.length - (closeLength ? 0 : 1); row++) {
    const nextRow = (row + 1) % rings.length;
    for (let col = 0; col < width; col++) {
      const next = (col + 1) % width;
      const a = offset + row * width + col, b = offset + nextRow * width + col;
      const c = offset + nextRow * width + next, d = offset + row * width + next;
      mesh.indices.push(a,b,c, a,c,d);
    }
  }
}

function cap(mesh, ring, reverse) {
  const first = mesh.points.length / 3;
  for (const p of ring) mesh.points.push(...p);
  for (let i = 1; i < ring.length - 1; i++) {
    if (reverse) mesh.indices.push(first, first+i+1, first+i);
    else mesh.indices.push(first, first+i, first+i+1);
  }
}

function quad(mesh, a, b, c, d) {
  const first = mesh.points.length / 3;
  mesh.points.push(...a,...b,...c,...d);
  mesh.indices.push(first,first+1,first+2, first,first+2,first+3);
}

function addDumbbell(parts) {
  const heads = meshData('dumbbell – rubber heads',0x59493b);
  heads.finish='RUBBER_HEAD';
  const handle = meshData('dumbbell – brushed nickel',0xbab2a8);
  handle.finish='KNURLED_HANDLE';
  const detail = meshData('dumbbell – inset collar rings',0x62574d);
  const end = meshData('dumbbell – 10 KG face',0x4c3d30);
  end.finish='WEIGHT_FACE';
  end.surfaceUV=[];
  const apothem = .0275;
  const left = fromPhoto(244,690,floorY+apothem), right = fromPhoto(484,671,floorY+apothem);
  const length = Math.hypot(right[0]-left[0],right[2]-left[2]);
  const ax = (right[0]-left[0])/length, az = (right[2]-left[2])/length;
  const at = (t, across, up) => [left[0]+t*ax-across*az,left[1]+up,left[2]+t*az+across*ax];
  // Chamfer both the corners of the hexagon and the perimeter of each end face.
  const vertices = Array.from({length:6},(_,i) => {
    const t = i*tau/6, r = apothem/Math.sin(Math.PI/3);
    return [r*Math.cos(t), r*Math.sin(t)];
  });
  const cross = [];
  for (let i=0; i<6; i++) {
    const a=vertices[(i+5)%6], b=vertices[i], c=vertices[(i+1)%6];
    for (const s of [0,.35,.65,1]) {
      cross.push(b.map((v,k)=>v+.09*((1-s)**2*(a[k]-v)+s**2*(c[k]-v))));
    }
  }
  const half = .0195;
  for (const center of [0,length]) {
    const section=[[-half,.86],[-half+.0011,.90],[-half+.0048,.993],[-half+.0056,1],
      [half-.0056,1],[half-.0048,.993],[half-.0011,.90],[half,.86]];
    const rings=section.map(([s,r])=>cross.map(([across,up])=>at(center+s,r*across,r*up)));
    surface(heads,rings);
    if(center===0) {
      cap(end,rings[0],false);
      for(const [x,y,z] of rings[0]){
        const across=(x-left[0])*(-az)+(z-left[2])*ax;
        end.surfaceUV.push((209+38*across/(apothem/Math.sin(Math.PI/3)))/1672,
          1-(690-62*(y-left[1])/apothem)/941);
      }
    } else cap(heads,rings[0],false);
    cap(heads,rings.at(-1),true);
  }
  const radial = (s,r,segments,phase=0,knurl=false) => Array.from({length:segments},(_,j)=>{
    const angle=j*tau/segments + phase;
    const rr=r+(knurl && j%2===1 ? .00032 : 0);
    return at(s,rr*Math.cos(angle),rr*Math.sin(angle));
  });
  const core = [
    [half-.001,.0093],[half+.002,.0105],[half+.006,.0105],[half+.007,.0096],[half+.011,.0088],
    [length-half-.011,.0088],[length-half-.007,.0096],[length-half-.006,.0105],[length-half-.002,.0105],[length-half+.001,.0093]
  ];
  surface(handle, core.map(([s,r])=>radial(s,r,40)));
  const grip=[];
  for(let n=0;n<=34;n++){
    const s=half+.010+(length-2*(half+.010))*n/34;
    grip.push(radial(s,.00925+.0005*Math.sin(n*Math.PI/34),48,(n%2)*Math.PI/48,true));
  }
  surface(handle,grip);
  for(const s of [half+.003,length-half-.003]) {
    surface(detail,[radial(s-.00045,.01055,40),radial(s+.00045,.01055,40)]);
  }
  handle.surfaceUV=[];
  for(let j=0;j<handle.points.length;j+=3){
    const x=handle.points[j]-left[0], y=handle.points[j+1]-left[1], z=handle.points[j+2]-left[2];
    const along=x*ax+z*az, across=x*(-az)+z*ax;
    handle.surfaceUV.push((along-half)/(length-2*half),Math.atan2(y,across));
  }
  parts.push(heads,end,handle,detail);
}

// Knots trace the bottoms of the two independent closed loops. Each knot has its own
// wall height so the near and far rims do not flatten into identical ellipses.
const bandPaths=[
  {name:'terracotta loop',color:0xc07443,mark:[1348,677],knots:[
    [1045,702,.0131],[1056,689,.0130],[1100,679,.0134],[1160,687,.0142],
    [1225,702,.0138],[1292,694,.0133],[1366,686,.0126],[1408,687,.0122],
    [1415,698,.0126],[1374,706,.0132],[1308,708,.0120],[1250,706,.0108],
    [1204,710,.0121],[1155,715,.0119],[1091,715,.0137],[1052,709,.0138]]},
  {name:'olive loop',color:0x8b8755,mark:[1431,733],knots:[
    [1138,746,.0149],[1148,737,.0144],[1219,726,.0132],[1287,730,.0124],
    [1340,739,.0130],[1410,724,.0121],[1491,717,.0121],[1538,721,.0118],
    [1545,738,.0145],[1534,747,.0150],[1465,751,.0140],[1392,750,.0141],
    [1333,749,.0147],[1266,756,.0146],[1191,758,.0144],[1145,753,.0148]]}
];

function addBand(parts, spec) {
  const body=meshData(spec.name,spec.color);
  body.finish='ELASTIC';
  const stripe=meshData(spec.name+' – printed stripes',0xdfbd8c);
  const path=spec.knots.map(([u,v,h])=>{const [x,,z]=fromPhoto(u,v);return [x,z,h]});
  const count=path.length;
  const sample=t=>{
    const whole=Math.floor(t), j=((whole%count)+count)%count, f=t-whole;
    const a=path[(j+count-1)%count], b=path[j], c=path[(j+1)%count], d=path[(j+2)%count];
    return b.map((value,k)=>value+.5*f*((c[k]-a[k])+f*((2*a[k]-5*value+4*c[k]-d[k])+
      f*(3*value-a[k]-3*c[k]+d[k]))));
  };
  const frame=t=>{
    const [x,z,h]=sample(t), prev=sample(t-.002), next=sample(t+.002);
    const dx=next[0]-prev[0], dz=next[1]-prev[1], ds=Math.hypot(dx,dz);
    return {x,z,h,nx:dz/ds,nz:-dx/ds,speed:ds/.004};
  };
  const point=(t,s,y,ink=0)=>{
    const {x,z,h,nx,nz}=frame(t);
    const lean=.0012*Math.sin(t*tau/count*2+.5)*y;
    const normal=s*.00105+lean+ink;
    return [x+normal*nx,floorY+y*h,z+normal*nz];
  };
  const profile=[[-1,.055],[-1,.945],[-.77,1],[.77,1],[1,.945],[1,.055],[.77,0],[-.77,0]];
  const rings=[];
  let score=Infinity, labelT=0;
  for(let n=0;n<count*8;n++){
    const t=n/8;
    rings.push(profile.map(([s,y])=>point(t,s,y)));
    const [x,y,z]=point(t,1,.5), dist=eyeZ-z;
    const u=832+x*focal/dist, v=horizon+(eyeY-y)*focal/dist;
    const error=(u-spec.mark[0])**2+(v-spec.mark[1])**2;
    if(error<score && frame(t).nz>0){score=error;labelT=t;}
  }
  surface(body,rings,true);
  // Three screen-printed slashes on the near face, flush with its curvature.
  const speed=frame(labelT).speed;
  const inkPoint=(mm,y)=>point(labelT-mm*.001/speed,1,y,.00006);
  for(const mm of [-3.4,0,3.4]){
    quad(stripe,inkPoint(mm-1.85,.29),inkPoint(mm-.1,.29),inkPoint(mm+2.5,.76),inkPoint(mm+.75,.76));
  }
  parts.push(body,stripe);
}

const boardZ=eyeZ-379/(644-horizon), rollRadius=(eyeZ-boardZ)*65/focal;
const rollZ=boardZ+rollRadius+.006, rollDepth=eyeZ-rollZ;
export const yogaRoll={
  boardZ, radius:rollRadius, centerZ:rollZ, centerY:eyeY-(507-horizon)*rollDepth/focal,
  left:(1093-832)*rollDepth/focal, right:(1626-832)*rollDepth/focal
};

function addYogaRoll(parts) {
  const {radius,centerZ,centerY,left,right}=yogaRoll;
  const body=meshData('Rolled yoga mat',0x77764a);
  const capMaterial=meshData('Rolled yoga mat – cut ends',0x655e3e);
  const ring=(x,factor)=>Array.from({length:80},(_,i)=>{
    const a=tau*i/80;
    return [x,centerY+Math.sin(a)*radius*factor,centerZ+Math.cos(a)*radius*factor];
  });
  const sections=[ring(left,.93),ring(left+.0019,1),ring(right-.0019,1),ring(right,.93)];
  surface(body,sections);
  cap(capMaterial,sections[0],true);
  cap(capMaterial,sections.at(-1),false);
  // The source strip carries the weave, the printed label and both straps.
  // Its coordinates live on the roll so a dolly can never stretch the board into it.
  body.rollUV=[];
  for(let j=0;j<body.points.length;j+=3){
    const x=body.points[j], y=body.points[j+1];
    body.rollUV.push((1101+512*(x-left)/(right-left))/1672,
      1-(507-60*(y-centerY)/radius)/941);
  }
  capMaterial.capUV=[];
  for(let j=0;j<capMaterial.points.length;j+=3){
    capMaterial.capUV.push((capMaterial.points[j+2]-centerZ)/radius,(capMaterial.points[j+1]-centerY)/radius);
  }
  // A pair of bent flat-steel cradles connect the underside to the pegboard.
  // The front lips sit directly under the original two webbing straps.
  const brackets=meshData('Yoga mat – pegboard cradles',0x524737);
  for(const fraction of [.205,.805]){
    const x=left+fraction*(right-left), halfWidth=.0042, thickness=.0012;
    const heelY=centerY-radius-.008, plateHalf=.0055;
    const plateFront=boardZ+.0017;
    const plate=z=>[
      [x-plateHalf+.0015,heelY-.003,z],[x+plateHalf-.0015,heelY-.003,z],
      [x+plateHalf,heelY-.0015,z],[x+plateHalf,centerY+.004,z],
      [x-plateHalf,centerY+.004,z],[x-plateHalf,heelY-.0015,z]
    ];
    const plateRings=[plate(boardZ),plate(plateFront)];
    surface(brackets,plateRings);
    cap(brackets,plateRings[1],false);
    const hoop=(y,z,dy,dz)=>[
      [x-halfWidth,y,z],[x+halfWidth,y,z],
      [x+halfWidth,y+dy*thickness,z+dz*thickness],[x-halfWidth,y+dy*thickness,z+dz*thickness]
    ];
    const steps=[hoop(centerY+radius*.16,boardZ,0,1),hoop(centerY+radius*.16,centerZ-radius,-1,0)];
    for(let i=0;i<=14;i++){
      const angle=Math.PI+(Math.PI*.64)*i/14, dy=Math.sin(angle),dz=Math.cos(angle);
      steps.push(hoop(centerY+radius*dy,centerZ+radius*dz,dy,dz));
    }
    surface(brackets,steps);
    cap(brackets,steps.at(-1),false);
    // A diagonal return stiffens the long hook; its heel is visible below the roll.
    surface(brackets,[hoop(heelY,plateFront,1,0),
      hoop(centerY-radius-.0006,centerZ-.002,1,0)]);
  }
  parts.push(body,capMaterial,brackets);
}

export function createGymProps(E) {
  const parts=[];
  addDumbbell(parts);
  for(const spec of bandPaths) addBand(parts,spec);
  addYogaRoll(parts);
  return parts.map(({name,color,points,indices,rollUV,capUV,finish,surfaceUV})=>{
    const geometry=new E.BufferGeometry();
    geometry.setAttribute('position',new E.BufferAttribute(new Float32Array(points),3));
    const uv=rollUV || capUV || surfaceUV;
    if(uv) geometry.setAttribute('uv',new E.BufferAttribute(new Float32Array(uv),2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return {name,color,geometry,defines:finish?{[finish]:1}:rollUV?{ROLL_FABRIC:1}:capUV?{ROLL_END:1}:{}};
  });
}
