import { createGymProps, yogaRoll } from './gym-props.js?v=kit-glass-draft-1';

// Coordinates in the supplied artwork and metres in the original workbench scene.
const plateWidth = 1672, plateHeight = 941;
const eyeZ = 1.15, focal = 2720, horizon = 388, groundY = -.00391;
const floorProjection = (eyeZ - .038) * (729 - horizon);
const eyeY = groundY + floorProjection / focal;
const backZ = eyeZ - floorProjection / (644 - horizon);
const frontZ = eyeZ - floorProjection / (810 - horizon);

// Three rigid surfaces meet at the back and front edge of the bench. Photographic
// pixels never extrude a silhouetted object or connect a weight to its shadow.
function stageGeometry(E) {
  const positions=[], projection=[], indices=[], kinds=[];
  function strip(kind,y0,z0,y1,z1) {
    const i=positions.length/3;
    for(const [x,y,z] of [[-6,y0,z0],[6,y0,z0],[-6,y1,z1],[6,y1,z1]]) {
      positions.push(x,y,z);
      const distance=eyeZ-z;
      projection.push((832*distance+x*focal)/plateWidth,
        distance-(horizon*distance+(eyeY-y)*focal)/plateHeight,distance);
      kinds.push(kind);
    }
    indices.push(i,i+2,i+1,i+1,i+2,i+3);
  }
  strip(0,3,backZ,groundY,backZ);
  strip(1,groundY,backZ,groundY,frontZ);
  strip(2,groundY,frontZ,-3,frontZ);
  const geometry=new E.BufferGeometry();
  geometry.setAttribute('position',new E.BufferAttribute(new Float32Array(positions),3));
  geometry.setAttribute('photoProjection',new E.BufferAttribute(new Float32Array(projection),3));
  geometry.setAttribute('stageSurface',new E.BufferAttribute(new Float32Array(kinds),1));
  geometry.setIndex(indices);
  return geometry;
}

const roomVertex = `
attribute vec3 photoProjection;
attribute float stageSurface;
varying float vSurface;
varying vec3 vPhoto;
varying vec3 vPoint;
#include <taaJitteringVert>
void main() {
  vPhoto=photoProjection;
  vPoint=position;
  vSurface=stageSurface;
  getTAAPositions(vPoint,gl_Position,v_currentFramePosition,v_previousFramePosition);
}`;

const roomFragment = `
uniform sampler2D uPhoto;
uniform sampler2D uWeave;
uniform sampler2D uBench;
uniform sampler2D uWall;
uniform sampler2D uPropShade;
varying float vSurface;
uniform float uSeated;
uniform vec3 uDisplay;
uniform vec3 uDialPosition,uDialNormal;
varying vec3 vPhoto;
varying vec3 vPoint;
#include <taaJitteringFragPars>
void main(){
  vec2 uv=vPhoto.xy/vPhoto.z;
  vec2 px=vec2(uv.x*1672.,(1.-uv.y)*941.);
  vec3 col=texture2D(uPhoto,clamp(uv,0.,1.)).rgb;
  // Extend plain wall or timber beyond the photograph for wider screens and camera travel.
  float outside=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.));
  if(outside>0.) {
    vec3 extension;
    if(uv.y>.32) {
      // The two original pegboard panels have slightly different pitch in the photograph.
      vec2 anchor=px.x<824.?vec2(55.,19.):vec2(1609.,20.);
      vec2 tile=(px-anchor)/vec2(px.x<824.?282.:276.,270.)+.0625;
      extension=texture2D(uWall,vec2(tile.x,1.-tile.y)).rgb;
    }
    else {
      float width=uv.x<0.?.077:.054;
      float ext=uv.x<0.?-uv.x:uv.x-1.;
      float reflectX=width*(1.-abs(mod(ext/width,2.)-1.));
      float sx=uv.x<0.?reflectX:uv.x>1.?1.-reflectX:uv.x;
      float sy=uv.y<0.?.072*(1.-abs(mod(-uv.y/.072,2.)-1.)):uv.y;
      extension=texture2D(uPhoto,vec2(sx,sy)).rgb;
      if(uv.y<.139 && (uv.x<0. || uv.x>1.)) {
        float cleanX=.65+.15*(1.-abs(mod(abs(ext)*4.,2.)-1.));
        extension=texture2D(uPhoto,vec2(cleanX,sy)).rgb;
      }
    }
    col=mix(col,extension,smoothstep(0.,.022,outside));
  }
  if(vSurface<.5) {
    float behindHeads=smoothstep(140.,154.,px.x)*(1.-smoothstep(556.,571.,px.x))*smoothstep(586.,597.,px.y);
    float behindRoll=smoothstep(1054.,1076.,px.x)*(1.-smoothstep(1632.,1660.,px.x))
      *smoothstep(414.,435.,px.y)*(1.-smoothstep(603.,625.,px.y));
    vec2 anchor=px.x<824.?vec2(55.,19.):vec2(1609.,20.);
    vec2 tile=(px-anchor)/vec2(px.x<824.?282.:276.,270.)+.0625;
    vec3 clearWall=texture2D(uWall,vec2(tile.x,1.-tile.y)).rgb;
    col=mix(col,clearWall,max(behindHeads,behindRoll));
    // The roll sits forward of the board. Project its cylindrical silhouette
    // onto that plane, leaving the visible shadow below and to the right.
    const float rollGap=${yogaRoll.centerZ-yogaRoll.boardZ};
    const float rollR=${yogaRoll.radius};
    vec2 rollPoint=vPoint.xy-vec2(.52,-.55)*rollGap;
    float dx=max(max(${yogaRoll.left}-rollPoint.x,rollPoint.x-${yogaRoll.right}),0.);
    float dy=(rollPoint.y-${yogaRoll.centerY})/1.14;
    float sdf=length(vec2(dx/.66,dy))-rollR;
    float rollShadow=1.-smoothstep(-.004,.012,sdf);
    col*=1.-.48*rollShadow;
  }
  if(vSurface>.5 && vSurface<1.5) {
    vec2 p=vPoint.xz;
    float mat=smoothstep(-.00065,.00065,min(min(p.x+.095,.40-p.x),min(p.y+.137,.164-p.y)));
    vec3 bare=texture2D(uBench,p*5.).rgb, woven=texture2D(uWeave,p*10.).rgb;
    float sun=.84+.15*smoothstep(-.18,.22,sin(p.x*18.-p.y*21.))+.09*smoothstep(-.02,.23,p.y);
    vec3 surface=mix(bare,woven,mat)*sun;
    float edge=abs(min(min(p.x+.095,.40-p.x),min(p.y+.137,.164-p.y)));
    surface*=.82+.18*smoothstep(0.,.0016,edge);
    vec2 shadowUV=(p-vec2(-.45,-.34))/vec2(.95,.68);
    // The photographed tabletop is a plane. Fill only the occupied footprints
    // from clean wood / weave on the same scanline, retaining the original sun.
    float bell=(1.-smoothstep(546.,582.,px.x))*smoothstep(86.,132.,px.x)*(1.-smoothstep(776.,796.,px.y));
    float bands=smoothstep(988.,1038.,px.x)*(1.-smoothstep(1560.,1594.,px.x))*(1.-smoothstep(770.,789.,px.y));
    float mirror=1.-abs(mod(px.x/96.,2.)-1.);
    vec3 clearWood=texture2D(uPhoto,vec2((11.+91.*mirror)/1672.,uv.y)).rgb;
    vec3 clearMat=texture2D(uPhoto,vec2((862.+127.*mirror)/1672.,uv.y)).rgb;
    vec3 clean=mix(mix(col,clearWood,bell),clearMat,bands);
    float inside=smoothstep(0.,60.,px.x)*smoothstep(0.,60.,1672.-px.x);
    col=mix(surface,clean,inside);
    col*=texture2D(uPropShade,vec2(shadowUV.x,1.-shadowUV.y)).r;
  }
  vec2 contact=(vPoint.xz-uDisplay.xz-vec2(-.005,.004))/vec2(.065,.035);
  float floorWeight=1.-smoothstep(.001,.021,abs(vPoint.y+.00391));
  float shadow=exp(-dot(contact,contact)*1.7)*exp(-max(0.,uDisplay.y)*24.);
  vec2 edge=abs(vPoint.xz-uDisplay.xz-vec2(0.,-.001))-vec2(.033,.023);
  float distanceToFoot=length(max(edge,0.))+min(max(edge.x,edge.y),0.)-.014;
  float contactShade=(1.-smoothstep(-.001,.006,distanceToFoot))*uSeated;
  col *= 1.-floorWeight*(shadow*.34+contactShade*.30);
  if(vSurface>.5 && vSurface<1.5) {
    const float radius=.0706;
    float clearance=max(0.,uDialPosition.y+.00391-radius*length(uDialNormal.xz)-.017*abs(uDialNormal.y));
    float penumbra=.004+.42*clearance;
    vec2 axis=normalize(vec2(uDialNormal.z,-uDialNormal.x)+vec2(.0001,0.));
    vec2 delta=vPoint.xz-uDialPosition.xz-vec2(.18,-.11)*max(0.,uDialPosition.y);
    vec2 d=vec2(dot(delta,axis)/(radius+penumbra),
      dot(delta,vec2(-axis.y,axis.x))/(radius*abs(uDialNormal.y)+.014+penumbra));
    col*=1.-.53*exp(-1.9*dot(d,d)-clearance*15.);
    // The lower back bevel touches toward the viewer as the shell tips down.
    vec2 fore=vec2(-axis.y,axis.x);
    vec2 touch=uDialPosition.xz+radius*(.964*uDialNormal.y*fore-.242*uDialNormal.xz);
    float gap=max(0.,uDialPosition.y+.00391-radius*(.964*length(uDialNormal.xz)+.242*abs(uDialNormal.y)));
    vec2 toe=vPoint.xz-touch;
    vec2 nearContact=vec2(dot(toe,axis)/(.023+gap*.2),dot(toe,fore)/(.0045+gap*.3));
    col*=1.-.68*exp(-1.4*dot(nearContact,nearContact)-gap*125.);
  }
  gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2)),0.);
  #include <taaJitteringFrag>
}`;

const propVertex = `
varying vec3 vNormal,vWorld;
#if defined(ROLL_FABRIC) || defined(ROLL_END) || defined(WEIGHT_FACE) || defined(KNURLED_HANDLE)
varying vec2 vUv;
#endif
#include <taaJitteringVert>
void main(){
  vNormal=normalize(mat3(modelMatrix)*normal);
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  #if defined(ROLL_FABRIC) || defined(ROLL_END) || defined(WEIGHT_FACE) || defined(KNURLED_HANDLE)
    vUv=uv;
  #endif
  getTAAPositions(position,gl_Position,v_currentFramePosition,v_previousFramePosition);
}`;

const propFragment = `
uniform vec3 uTint;
uniform sampler2D uPhoto;
varying vec3 vNormal,vWorld;
#if defined(ROLL_FABRIC) || defined(ROLL_END) || defined(WEIGHT_FACE) || defined(KNURLED_HANDLE)
varying vec2 vUv;
#endif
#include <taaJitteringFragPars>
#if defined(ELASTIC) || defined(RUBBER_HEAD) || defined(WEIGHT_FACE)
float grainHash(vec3 p){
  p=fract(p*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float moldedGrain(vec3 world,float frequency){
  vec3 p=world*frequency, i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  float lo=mix(mix(grainHash(i),grainHash(i+vec3(1,0,0)),f.x),
               mix(grainHash(i+vec3(0,1,0)),grainHash(i+vec3(1,1,0)),f.x),f.y);
  float hi=mix(mix(grainHash(i+vec3(0,0,1)),grainHash(i+vec3(1,0,1)),f.x),
               mix(grainHash(i+vec3(0,1,1)),grainHash(i+vec3(1,1,1)),f.x),f.y);
  return (mix(lo,hi,f.z)-.5)*(1.-smoothstep(.3,1.1,length(fwidth(p))));
}
#endif
void main(){
  vec3 view=normalize(cameraPosition-vWorld), n=normalize(vNormal);
  n=faceforward(n,-view,n);
  vec3 key=normalize(vec3(-.65,.84,.52));
  float lit=.32+.20*(.5+.5*n.y)+.65*max(dot(n,key),0.);
  float glint=pow(max(dot(n,normalize(key+view)),0.),23.);
  vec3 col=uTint*lit+.045*glint;
  #ifdef RUBBER_HEAD
    float coarse=moldedGrain(vWorld,340.), fine=moldedGrain(vWorld,1450.);
    vec2 grainCoord=vec2(dot(vWorld,vec3(.88,.35,.34)),dot(vWorld,vec3(-.24,.75,.61)))*115.;
    vec2 texel=vec2(493.,624.)+vec2(19.,17.)*(1.-abs(mod(grainCoord,2.)-1.));
    float fleck=texture2D(uPhoto,vec2(texel.x/1672.,1.-texel.y/941.)).g;
    float rubber=clamp(.71+.27*coarse+.44*fine+1.28*fleck,.55,1.64);
    float tableAO=.73+.27*smoothstep(-.00391,.012,vWorld.y);
    float lobe=pow(max(dot(n,normalize(key+view)),0.),12.);
    col=(uTint*rubber*(.14+.17*(.5+.5*n.y)+.83*max(dot(n,key),0.))
      +vec3(.036,.029,.020)*lobe*(.45+2.8*fleck+.8*fine))*tableAO;
  #endif
  #ifdef WEIGHT_FACE
    col=texture2D(uPhoto,vUv).rgb*(.86+.15*lit)*(.82+.18*smoothstep(-.00391,.01,vWorld.y))*(1.+.12*moldedGrain(vWorld,1900.));
  #endif
  #ifdef KNURLED_HANDLE
    float along=clamp(vUv.x,0.,1.), a=vUv.y;
    float grip=smoothstep(.14,.21,along)*(1.-smoothstep(.79,.86,along));
    vec2 cut=vec2(along*45.+a*5.,along*45.-a*5.);
    vec2 pitch=fwidth(cut);
    vec2 score=(.5+.5*cos(6.2831853*cut))*(1.-smoothstep(vec2(.22),vec2(.58),pitch));
    float knurl=max(score.x,score.y)*grip;
    vec3 r=reflect(-view,n);
    float broad=smoothstep(-.18,.48,r.y)*(.43+.28*max(dot(r,key),0.));
    float windowStripe=exp(-pow((r.y-.38)*5.,2.))*(.7+.3*r.x);
    // The photographed diamond knurl wraps around the shaft underneath the moving reflection.
    float sleeve=mix(328.+4.*along,430.+4.*along,step(.5,along));
    float px=mix(sleeve,357.+48.*along,grip);
    vec3 toolMarks=texture2D(uPhoto,vec2(px/1672.,1.-(687.-22.*sin(a))/941.)).rgb;
    col=toolMarks*(.61+.35*lit+.21*broad)*(1.-.16*knurl)
      +vec3(.93,.89,.81)*windowStripe*(.12-.067*grip);
  #endif
  #ifdef ELASTIC
    float fine=moldedGrain(vWorld,1850.);
    float rolledLip=smoothstep(.52,.95,n.y);
    float bottom=.63+.37*smoothstep(-.00391,.003,vWorld.y);
    float grazing=pow(1.-abs(dot(view,n)),4.);
    col=(uTint*(.22+.14*max(n.y,0.)+.86*max(dot(n,key),0.))*(1.+.12*fine)
      +vec3(.016,.014,.011)*(rolledLip+glint+grazing))*bottom;
  #endif
  #ifdef ROLL_FABRIC
    col=texture2D(uPhoto,vUv).rgb*(.67+.29*lit)*(.87+.13*max(n.y,0.))+.004*glint;
  #endif
  #ifdef ROLL_END
    float r=length(vUv), turn=r*6.-atan(vUv.y,vUv.x)/6.2831853;
    float edge=abs(fract(turn+.5)-.5);
    col*=mix(.38,1.,smoothstep(.025,.11+fwidth(turn),edge))*smoothstep(.035,.13,r);
  #endif
  gl_FragColor=vec4(pow(max(col,0.),vec3(1./2.2)),0.);
  #include <taaJitteringFrag>
}`;

export function createIndoorRoom(E,stand,disc) {
  const room=new E.Object3D();
  const seated={value:0};
  let stageTexture,weaveTexture,benchTexture,wallTexture,propShade;
  const add=(parent,geo,vert,frag,uniforms,order)=>{
    const mesh=new E.TAAMesh(geo,new E.ShaderMaterial({vertexShader:vert,fragmentShader:frag,
      uniforms,defines:{},side:E.DoubleSide}));
    mesh.renderOrder=order;
    E.cameraControls.initClippingMesh(mesh);parent.add(mesh);
    return mesh;
  };
  return {
    container:room,
    preInit(){
      stageTexture=E.load('gym/room.webp');
      weaveTexture=E.load('gym/mat-weave.webp',true);
      benchTexture=E.load('gym/bench-grain.webp',true);
      wallTexture=E.load('gym/wall-tile.webp',true);
      propShade=E.load('gym/equipment-shade.webp',false,true);
    },
    init(){
      const dialNormal={value:new E.Vector3(0,0,1)};
      const stage=add(room,stageGeometry(E),roomVertex,roomFragment,{uPhoto:{value:stageTexture},
        uDisplay:{value:stand.position},uSeated:seated,
        uDialPosition:{value:disc.position},uDialNormal:dialNormal,
        uWeave:{value:weaveTexture},uBench:{value:benchTexture},
        uWall:{value:wallTexture},uPropShade:{value:propShade}},-3);
      const prepare=stage.onBeforeRender;
      stage.onBeforeRender=function(...args){
        dialNormal.value.set(0,0,1).applyQuaternion(disc.quaternion);
        prepare.apply(this,args);
      };
      for(const {geometry,color,name,defines} of createGymProps(E)){
        const mesh=add(room,geometry,propVertex,propFragment,{uTint:{value:new E.Color(color)},uPhoto:{value:stageTexture}},-2);
        mesh.name=name; mesh.material.defines=defines;
      }
    },
    update(t){
      const seat=Math.min(1,Math.max(0,t-2));
      seated.value=seat*seat*(3-2*seat);
    }
  };
}
