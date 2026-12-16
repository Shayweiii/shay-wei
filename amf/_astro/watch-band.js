import { phoneSize } from './phone-dimensions.js';

const radius = phoneSize.originalDiameter / 2;
const mix = (a, b, t) => a + (b-a)*t;
function phase(value, first, last) {
  const t = Math.min(1,Math.max(0,(value-first)/(last-first)));
  return t*t*(3-2*t);
}

export const bandOutlineComplete = 1.17;
export const wearablePulseStart = 1.55;
// Allow the title's radial light to reach the visible lettering around the case.
export const bandSeated = wearablePulseStart + .07;

// The geometry and its construction lines share this surface. Dimensions are in
// handset-local meters, with +Y toward the viewer and +Z at twelve o'clock.
export function createWatchBands({BufferGeometry,Float32BufferAttribute,Matrix4,Object3D,ShaderMaterial,TAAMesh}, handset, uniforms) {
  const point={x:0,y:0,z:0,set(x,y,z){ this.x=x; this.y=y; this.z=z; return this; }};

  function getBandPoint(side, along, across, out) {
    const tip=phase(along,.88,1);
    const tipRadius=.0048;
    const strapWidth=mix(.0185,.0154,phase(along,0,.37));
    const tipInset=tip*tipRadius*(1-Math.sqrt(Math.max(0,1-across*across)));
    const x=across*strapWidth;
    const dock=Math.sqrt(radius*radius-x*x)-.0015;
    const end=side===1?.097:.105;
    const z=mix(dock,end-tipInset,along);
    const shoulder=.0144-.0033*Math.pow(along,1.4)-.012*along*along;
    const crown=.00125*(1-across*across);
    return out.set(x,shoulder+crown,side*z);
  }

  function getBandLatchPoint(side, along, across, out) {
    const x=across*.0164;
    const dock=Math.sqrt(radius*radius-x*x);
    return out.set(x,.0148 + .00075*(1-across*across)+.0005*Math.sin(Math.PI*along),
      side*(dock-.0026 + along*.0068));
  }

  function addPatch(buffers,side,kind,columns,rows) {
    const {vertices,uvs,kinds,sides,indices}=buffers;
    const start=vertices.length/3, layerSize=(columns+1)*(rows+1);
    const surface=kind===1?getBandLatchPoint:getBandPoint;
    const thickness=kind===1?.00165:.00285;
    for(let layer=0;layer<2;layer++) {
      for(let row=0;row<=rows;row++) for(let col=0;col<=columns;col++) {
        surface(side,row/rows,2*col/columns-1,point);
        if(layer) vertices.push(point.x*.996,point.y-thickness,point.z);
        else vertices.push(point.x,point.y,point.z);
        uvs.push(col/columns,row/rows);
        kinds.push(kind);
        sides.push(side);
      }
    }
    const quad=(a,b,c,d)=>indices.push(a,b,d,b,c,d);
    for(let row=0;row<rows;row++) for(let col=0;col<columns;col++) {
      const a=start+row*(columns+1)+col, b=a+1, d=a+columns+1, c=d+1;
      if(side===1) {
        quad(a,d,c,b); quad(a+layerSize,b+layerSize,c+layerSize,d+layerSize);
      } else {
        quad(a,b,c,d); quad(a+layerSize,d+layerSize,c+layerSize,b+layerSize);
      }
      const wall=(p,q)=>side===1?quad(p,q,q+layerSize,p+layerSize):quad(q,p,p+layerSize,q+layerSize);
      if(!col) wall(d,a);
      if(col+1===columns) wall(b,c);
      if(!row) wall(a,b);
      if(row+1===rows) wall(c,d);
    }
  }
  // Separate the broad faces after normals are baked. Keep the turned tips,
  // walls and any grazing faces in the middle of the original triangle list.
  const eye=handset.position.clone();
  function bandRanges(geo) {
    const indices=geo.index.array, pos=geo.attributes.position;
    const front=[], edge=[], back=[];
    const a=eye.clone(), b=eye.clone(), c=eye.clone();
    let radius=0;
    for(let i=0;i<indices.length;i+=3) {
      a.fromBufferAttribute(pos,indices[i]);
      b.fromBufferAttribute(pos,indices[i+1]);
      c.fromBufferAttribute(pos,indices[i+2]);
      radius=Math.max(radius,a.lengthSq(),b.lengthSq(),c.lengthSq());
      const y=b.sub(a).cross(c.sub(a)).normalize().y;
      const group=y>.8?front:y<-.8?back:edge;
      group.push(indices[i],indices[i+1],indices[i+2]);
    }
    indices.set(front); indices.set(edge,front.length); indices.set(back,front.length+edge.length);
    return {radius:Math.sqrt(radius),front:front.length,back:back.length};
  }
  const bands=new Object3D();
  for(const side of [1,-1]) {
    const buffers={vertices:[],uvs:[],kinds:[],sides:[],indices:[]};
    addPatch(buffers,side,0,24,26);
    addPatch(buffers,side,1,12,4);
    const geometry=new BufferGeometry();
    geometry.setAttribute('position',new Float32BufferAttribute(buffers.vertices,3));
    geometry.setAttribute('uv',new Float32BufferAttribute(buffers.uvs,2));
    geometry.setAttribute('hardware',new Float32BufferAttribute(buffers.kinds,1));
    geometry.setAttribute('bandSide',new Float32BufferAttribute(buffers.sides,1));
    geometry.setIndex(buffers.indices);
    geometry.computeVertexNormals();
    // TAAMesh stores the previous frame's model matrix on its own material.
    const material=new ShaderMaterial({
      uniforms:{u_zoom:uniforms.u_zoom,u_zoomCenter:uniforms.u_zoomCenter},
      vertexShader:bandVertex,fragmentShader:bandFragment
    });
    const half=new TAAMesh(geometry,material);
    half.frustumCulled=false;
    half.userData.side=side;
    half.userData.ranges=bandRanges(geometry);
    bands.add(half);
  }
  bands.visible=false;
  handset.add(bands);
  const clip=new Matrix4(), previousClip=new Matrix4();
  let previousZoom, previousFocus, previousHeight;

  function measureEntry(camera,height){
    handset.updateWorldMatrix(true,false);
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(handset.matrixWorld);
    const zoom=uniforms.u_zoom.value, focus=uniforms.u_zoomCenter.value.y;
    if(zoom===previousZoom && focus===previousFocus && height===previousHeight && clip.equals(previousClip)) return;
    previousClip.copy(clip);
    previousZoom=zoom; previousFocus=focus; previousHeight=height;
    const m=clip.elements;
    const upward=Math.sign(m[9]*m[15]-m[13]*m[11]);
    for(const half of bands.children){
      const side=half.userData.side;
      // At closure the first two CSS pixels of each connector reach its own edge.
      const edge=side*upward*(1-4/height);
      const y=(edge-focus)/zoom+focus;
      const axis=side*(m[9]-y*m[11]);
      const points=half.geometry.attributes.position.array;
      let distance=0;
      if(Math.abs(axis)>1e-8){
        // Solve clipY = y * clipW for each vertex translated along local Z.
        // The last vertex across that plane is the first visible on the way in.
        const xTerm=y*m[3]-m[1], yTerm=y*m[7]-m[5], zTerm=y*m[11]-m[9], origin=y*m[15]-m[13];
        for(let i=0;i<points.length;i+=3){
          const shift=(xTerm*points[i]+yTerm*points[i+1]+zTerm*points[i+2]+origin)/axis;
          distance=Math.max(distance,shift);
        }
      }
      half.userData.entryDistance=distance;
    }
  }
  function setProgress(time,camera,height){
    // Begin just offscreen so crossing the edge is continuous in both directions.
    bands.visible=time>bandOutlineComplete-.035 && time<=3;
    if(!bands.visible) return;
    const remaining=Math.max(0,(bandSeated-time)/(bandSeated-bandOutlineComplete));
    // Keep the approach gentle at the screen edge and settle at zero speed on the light cue.
    const travel=remaining*remaining*(1+.82*(1-remaining));
    if(remaining>0) measureEntry(camera,height);
    handset.worldToLocal(eye.setFromMatrixPosition(camera.matrixWorld));
    for(const half of bands.children){
      half.position.z=remaining>0 ? half.userData.side*half.userData.entryDistance*travel : 0;
      // For |normal.y| > .8, the perpendicular component is < .6. Submit
      // only the faces that can face the camera, restoring both near the flip.
      const {radius,front,back}=half.userData.ranges;
      const margin=.6*Math.hypot(eye.x,eye.z-half.position.z)+radius;
      const cull=camera.isPerspectiveCamera && Math.abs(eye.y)*.8>margin;
      const start=cull && eye.y<0 ? front : 0;
      const end=half.geometry.index.count-(cull && eye.y>0 ? back : 0);
      half.geometry.setDrawRange(start,end-start);
    }
  }
  return {setProgress,getBandPoint,getBandLatchPoint,mesh:bands};
}

const bandVertex=`
attribute float hardware,bandSide;
uniform float u_zoom;
uniform vec2 u_zoomCenter;
varying vec2 vUv;
varying vec3 vNormal,vEye;
varying float vHardware,vSide;
#include <taaJitteringVert>
void main(){
  vUv=uv; vHardware=hardware; vSide=bandSide;
  vNormal=normalMatrix*normal;
  vEye=-(modelViewMatrix*vec4(position,1.)).xyz;
  getTAAPositions(position,gl_Position,v_currentFramePosition,v_previousFramePosition);
  gl_Position.xy=(gl_Position.xy-u_zoomCenter*gl_Position.w)*u_zoom+u_zoomCenter*gl_Position.w;
}`;

const bandFragment=`
varying vec2 vUv;
varying vec3 vNormal,vEye;
varying float vHardware,vSide;
#include <taaJitteringFragPars>

float moldedGrain(vec2 uv){
  vec2 p=uv*vec2(52.,106.);
  vec2 footprint=fwidth(p);
  float resolved=1.-smoothstep(.28,.92,max(footprint.x,footprint.y));
  vec2 cell=floor(p);
  vec4 corners=fract((dot(cell,vec2(1.,79.))+vec4(0.,1.,79.,80.))*.1031);
  corners*=corners+33.33;
  corners=fract(2.*corners*corners);
  vec2 f=smoothstep(vec2(0.),vec2(1.),fract(p));
  return resolved*(mix(mix(corners.x,corners.y,f.x),mix(corners.z,corners.w,f.x),f.y)-.5);
}

void main(){
  float across=abs(2.*vUv.x-1.);
  vec3 n=normalize(vNormal),eye=normalize(vEye),light=normalize(vec3(-.45,.74,.86));
  float diffuse=.68+.32*max(0.,dot(n,light));
  float spec=max(0.,dot(n,normalize(light+eye)));
  // A shallow, broad reflection keeps the connector satin-finished under the warm key.
  vec3 copper=vec3(.50,.324,.215)*diffuse+vec3(.17,.106,.065)*pow(spec,8.);
  vec3 color;
  if(vHardware>.5){
    float edge=1.-smoothstep(.035,.14,min(vUv.y,1.-vUv.y));
    color=copper*(1.+.12*edge);
  }else{
    // Anchor the mould texture to the strap and filter it out before it gets subpixel.
    float grain=moldedGrain(vUv);
    // Real apertures on the long half and a small stud on the short half.
    vec2 eyelet=vec2((vUv.x-.5)*3.,(fract((vUv.y-.30)/.098+.5)-.5));
    float hole=length(eyelet*vec2(1.,.56));
    float holes=float(vSide<0. && vUv.y>.25 && vUv.y<.84);
    if(holes>.5 && hole<.112) discard;
    float lip=(1.-smoothstep(.117,.156,hole))*holes;
    float shoulder=smoothstep(.78,1.,across);
    vec3 graphite=vec3(.213,.219,.222);
    vec3 rubber=graphite*(diffuse-.075*shoulder-.23*lip+.085*grain)
      +vec3(.028,.029,.030)*pow(spec,3.);
    if(vSide>0.){
      float stud=length(vec2((vUv.x-.5)*.54,vUv.y-.80));
      rubber=mix(rubber,copper,1.-smoothstep(.029,.034,stud));
      float keeper=smoothstep(.327,.337,vUv.y)*(1.-smoothstep(.418,.43,vUv.y));
      rubber+=keeper*(.018-.006*shoulder)-.018*exp(-abs(vUv.y-.432)*160.);
    }
    color=rubber;
  }
  gl_FragColor=vec4(color,0.);
  #include <taaJitteringFrag>
}`;
