import {meadowViewGLSL} from './outdoor-field.js?v=meadow-cold-1';
// Cross sections are revolved about the screen normal. Positive Z faces the viewer.
const segments = 128;
function revolve(E, radius, profile) {
  const positions = [], uv = [], triangles = [];
  let previous;
  for (const [i, [r,z]] of profile.entries()) {
    const row=positions.length/3;
    for (let j=0; j<(r===0 ? 1 : segments); j++) {
      const angle=j*2*Math.PI/segments, x=Math.cos(angle)*r, y=Math.sin(angle)*r;
      positions.push(x*radius,y*radius,z*radius);
      uv.push(.5+x*.5,.5+y*.5);
    }
    // All wedges of a cap share its axial normal and central UV.
    if(i>0) for(let j=0;j<segments;j++) {
      const next=(j+1)%segments, inner=profile[i-1][0]===0;
      if(!inner) triangles.push(previous+j,previous+next,r===0?row:row+j);
      if(r>0) triangles.push(row+j,inner?previous:previous+next,row+next);
    }
    previous=row;
  }
  const geo=new E.BufferGeometry();
  geo.setAttribute('position',new E.BufferAttribute(new Float32Array(positions),3));
  geo.setAttribute('uv',new E.BufferAttribute(new Float32Array(uv),2));
  geo.setIndex(triangles);
  geo.computeVertexNormals();
  const normal=geo.attributes.normal;
  if(profile[0][0]===0) normal.setXYZ(0,0,0,-1);
  if(profile.at(-1)[0]===0) normal.setXYZ(normal.count-1,0,0,1);
  return geo;
}

const vertex = `
varying vec2 vUv;
varying vec3 vLocal, vWorld, vNormal;
varying vec3 vBrushDirection;
uniform float uForeground, uSeatedOnTurf;
#include <taaJitteringVert>
void main() {
  vUv=uv; vLocal=position;
  vBrushDirection=mat3(modelMatrix)*vec3(-position.y,position.x,0.);
  if (dot(vBrushDirection,vBrushDirection)>0.) vBrushDirection=normalize(vBrushDirection);
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  vNormal=normalize(mat3(modelMatrix)*normal);
  getTAAPositions(position,gl_Position,v_currentFramePosition,v_previousFramePosition);
  // During the move the dissolving table still holds depth behind the dial.
  float foreground=max(uForeground,uSeatedOnTurf);
  gl_Position.z=mix(gl_Position.z,.012*gl_Position.z-.986*gl_Position.w,foreground);
}`;

const fragment = `
varying vec2 vUv;
varying vec3 vLocal, vWorld, vNormal;
varying vec3 vBrushDirection;
uniform float uCoverage, uSeatedOnTurf, u_alphaMultiplier, uForeground;
uniform vec2 u_resolution;
#include <getBgColor>
uniform sampler2D uScreen, uMessage, uRoomLight;
uniform float uTurfSeat;
uniform int uSurface;
const int DIAL_GLASS=1, DIAL_BEZEL=2, DIAL_BACK=3;
${meadowViewGLSL}
#include <taaJitteringFragPars>
#include <cart2Polar>

// The indoor probe stores scene radiance. Outside, the reflected ground and
// canopy sample the same photograph seen behind the product.
vec3 incidentLight(vec3 ray){
  vec3 studio=texture2D(uRoomLight,cart2Polar(ray)).rgb*.48;
  if(uSeatedOnTurf<=0.) return studio;
  vec2 uv=clamp(vec2(.53+.42*ray.x+.07*ray.z,.47+.54*ray.y),.018,.982);
  vec3 meadow=texture2D(uField,uv,4.).rgb;
  vec3 sky=vec3(1.26,1.32,1.43);
  vec3 daylight=mix(.045+meadow*.70,sky,smoothstep(.18,.87,ray.y)*.87);
  // Bright sky slots alternate with the darker canopy on the polished radius.
  daylight+=vec3(1.55,1.36,.96)*pow(max(dot(ray,normalize(vec3(.54,.63,-.56))),0.),14.);
  return mix(studio,daylight,uSeatedOnTurf);
}
void main(){
  if(uForeground>0. && uCoverage<1. && fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=uCoverage) discard;
  // Uncover the already-rendered grass only where a photographed blade reaches
  // the low lip. Wind, brushing, projection and the ground colour all match.
  const float floorY=-.00391;
  float aboveFloor=vWorld.y-floorY;
  if(uTurfSeat>0. && aboveFloor<.0096*uTurfSeat){
    vec2 photoUV;
    vec3 grass=sampleMeadow(gl_FragCoord.xy/uGrassResolution, photoUV);
    float grassHeight=.0003+.0092*sunlitBlade(grass);
    if(aboveFloor<uTurfSeat*grassHeight) discard;
  }
  vec3 N=normalize(vNormal), V=normalize(cameraPosition-vWorld);
  vec3 R=reflect(-V,N);
  vec3 light=normalize(mix(vec3(-.47,.76,.50),vec3(.61,.72,.35),uSeatedOnTurf));
  float lit=max(dot(N,light),0.);
  float grazing=pow(1.-clamp(dot(N,V),0.,1.),5.);
  vec3 radiance=incidentLight(R);
  float shine=0.;
  vec3 color;
  if (uSurface == DIAL_GLASS) {
    vec4 ui=texture2D(uScreen,vUv);
    vec3 pixels=mix(vec3(.0027,.0032,.0036),ui.rgb,ui.a);
    // A finite strip of window light reflects across the cover glass as
    // the camera passes the desk; the pixels underneath retain their black level.
    vec2 window=vWorld.xy+R.xy*(.29/max(.20,R.z));
    float pane=smoothstep(.006,.032,window.x+.28*window.y-.055)
              *(1.-smoothstep(.135,.24,window.x+.28*window.y))
              *smoothstep(.022,.105,window.y);
    float coating=.031+.78*grazing;
    vec3 reflected=radiance*(.14+.86*grazing)
                  +vec3(1.24,1.08,.89)*pane*(1.-uSeatedOnTurf);
    if(uSeatedOnTurf>0.){
      // Trace the view ray into the foliage above the device. Sampling a
      // finite canopy gives its reflected shapes parallax across the glass.
      vec3 canopy=vWorld+R*(.29-vWorld.y)/max(.20,R.y);
      vec2 uv=clamp(vec2(.68+1.38*(canopy.x+.10),.83+1.22*(canopy.z-.15)),.025,.975);
      vec3 leaves=(texture2D(uField,uv,3.).rgb*4.
                  +texture2D(uField,uv+vec2(.009,.004),3.).rgb
                  +texture2D(uField,uv-vec2(.009,.004),3.).rgb
                  +texture2D(uField,uv+vec2(-.003,.010),3.).rgb
                  +texture2D(uField,uv-vec2(-.003,.010),3.).rgb)/8.;
      float gaps=smoothstep(.055,.72,dot(leaves,vec3(.22,.7,.08)));
      vec3 canopyLight=mix(vec3(.046,.070,.040),vec3(1.91,2.05,1.78),
                           gaps*smoothstep(-.16,.025,canopy.x+.30*(canopy.z-.15)));
      reflected=mix(reflected,canopyLight,uSeatedOnTurf);
    }
    color=pixels*(1.-coating)+reflected*coating;
    shine=coating*dot(reflected,vec3(.22,.7,.08));
  } else if (uSurface == DIAL_BACK) {
    color=vec3(.015,.014,.012)+radiance*.021+lit*.012;
    float ring=1.-smoothstep(.00022,.00075,abs(length(vLocal.xy)-.0578));
    color+=ring*.025;
    vec2 textUV=vec2(.5-vLocal.x/.113,.5+vLocal.y/(.113/8.));
    if(all(greaterThan(textUV,vec2(0.))) && all(lessThan(textUV,vec2(1.))))
      color=mix(color,vec3(.88,.76,.57),texture2D(uMessage,textUV).b);
  } else if (uSurface == DIAL_BEZEL) {
    // Averaging the reflection along the machining direction broadens the
    // highlight along the ring while preserving the narrow bevel across it.
    vec3 ringTangent=normalize(vBrushDirection);
    vec3 satin=(radiance*2.+incidentLight(normalize(R+.13*ringTangent))
                           +incidentLight(normalize(R-.13*ringTangent)))*.25;
    float radius=length(vLocal.xy);
    float phase=radius*53000.;
    float groove=sin(phase)*exp(-.45*fwidth(phase));
    color=vec3(.35,.32,.285)*satin*(1.+.045*groove)+vec3(.034,.031,.027)*lit;
    shine=max(max(color.r,color.g),color.b);
  } else {
    // Bead-blasted graphite has broad, low-contrast reflections. The seam
    // remains in the sidewall geometry's own coordinates during the turn.
    color=vec3(.012,.014,.015)*(.62+lit)+radiance*(.019+.105*grazing);
    color*=.62+.38*smoothstep(.00009,.00045,abs(vLocal.z+.0092));
    shine=max(max(color.r,color.g),color.b)*.5;
  }
  color=pow(max(color,vec3(0.)),vec3(1./2.2));
  // The drawing board is opaque here. Blend to its exact gradient so the
  // workout text and the polished rim fade smoothly beneath the dashed paths.
  if(uForeground==0. && uCoverage<1.)
    color=mix(pow(getBgColor(.5),vec3(1./2.2)),color,uCoverage);
  gl_FragColor=vec4(color,clamp(.09+.47*shine,.09,.7)*u_alphaMultiplier*uCoverage);
  #include <taaJitteringFrag>
}`;

export function createDialModel(E, disc, radius, uniforms) {
  // One program for the whole dial keeps the grass contact calculation shared.
  const surfaces = {DIAL_BODY:0, DIAL_GLASS:1, DIAL_BEZEL:2, DIAL_BACK:3};
  function part(name, surface, profile, order) {
    const material=new E.ShaderMaterial({
      vertexShader:vertex,fragmentShader:fragment,side:E.FrontSide,
      uniforms:{...uniforms, uSurface:{value:surfaces[surface]}}
    });
    const mesh=new E.TAAMesh(revolve(E,radius,profile),material);
    mesh.name=name; mesh.renderOrder=order;
    E.cameraControls.initClippingMesh(mesh);
    disc.add(mesh);
  }
  part('Graphite sidewall','DIAL_BODY',[[.931,-.246],[.964,-.242],[.988,-.217],[1,-.180],[1,-.05]],2);
  part('Satin metal bezel','DIAL_BEZEL',[[1,-.05],[.999,-.035],[.992,-.016],[.982,-.008],[.965,-.006],[.953,-.010]],2);
  part('Glass gasket','DIAL_BODY',[[.954,-.010],[.951,-.0078],[.946,-.0078],[.944,-.009]],2);
  part('Engraved back','DIAL_BACK',[[0,-.247],[.78,-.247],[.931,-.246]],2);
  part('Workout display glass','DIAL_GLASS',[[.945,-.009],[.942,-.004],[.930,0],[.77,.004],[.49,.007],[.22,.0085],[0,.0088]],2.1);
  // The headline pass requests a single silhouette in the dock's coordinate system.
  return revolve(E,radius,[[1,0],[0,0]]);
}
