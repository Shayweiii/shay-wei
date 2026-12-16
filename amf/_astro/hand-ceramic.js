export const ivoryGlaze = new URLSearchParams(location.search).get('hand') === 'black' ? 0 : 1;

const handInputs = `
varying vec3 v_viewNormal;
varying vec3 v_worldPosition;
varying vec3 v_modelPosition;
varying vec2 v_uv1, v_uv2;
varying vec4 v_fingerWeights;
uniform sampler2D u_handTexture, u_lmsTexture;
uniform vec4 u_fingerWeights;
uniform vec3 u_rimColor;
uniform vec2 u_resolution;
uniform float u_uvBlend, u_opacity, u_highlightRatio, u_whiteGlaze, u_time;
#include <getBlueNoise>
#include <getBgColor>
#include <taaJitteringFragPars>

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noiseAt(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`;

const blackHandFragment = handInputs + `
// Fracture planes pass through the body of the fired ceramic. Bind-pose space
// keeps their edges continuous around the fingers and attached as they bend.
float fractureDistance(vec3 rest) {
  vec2 p=vec2(rest.x+.48*rest.y, rest.z-.31*rest.y);
  vec2 bend=vec2(noiseAt(p*77.+8.1),noiseAt(p*83.-5.4))-.5;
  vec2 chips=vec2(noiseAt(p*269.-2.6),noiseAt(p*237.+1.1))-.5;
  p=(p+.008*bend+.0028*chips)/.047 + vec2(2.27,5.31);
  vec2 cell=floor(p), f=fract(p), nearest=vec2(8), second=vec2(9);
  float a=128., b=162.;
  for (int y=-1; y<=1; y++) for (int x=-1; x<=1; x++) {
    vec2 neighbor=vec2(float(x),float(y)), id=cell+neighbor;
    vec2 v=neighbor+.12+.76*vec2(hash(id),hash(id+vec2(19.2,41.7)))-f;
    float d=dot(v,v);
    if(d<a){b=a;second=nearest;a=d;nearest=v;}
    else if(d<b){b=d;second=v;}
  }
  return .047 * .5 * (b-a)/max(length(second-nearest),.001);
}
void main() {
  vec3 N=normalize((vec4(normalize(v_viewNormal),0.)*viewMatrix).xyz);
  vec3 V=normalize(cameraPosition-v_worldPosition);
  // The original atlas is the moving contact shadow and studio exposure.
  vec3 bake=mix(texture2D(u_handTexture,v_uv1).rgb,texture2D(u_handTexture,v_uv2).rgb,
                max(min(1.,dot(u_fingerWeights,v_fingerWeights)),u_uvBlend));
  // A soft toe keeps the near-black levels of the original compressed atlas
  // from turning into bands across the much brighter porcelain.
  float luminance=max(dot(bake,vec3(.2126,.7152,.0722)),0.);
  float bakedLight=1.-exp(-5.8*(sqrt(luminance+.0036)-.06));
  vec3 L0=normalize(100.*vec3(.8,-.9,-.05)-v_worldPosition);
  vec3 L1=normalize(100.*vec3(-.7,-.5,-.2)-v_worldPosition);
  float n0=max(dot(N,L0),0.), n1=max(dot(N,L1),0.);
  float h0=max(dot(N,normalize(V+L0)),0.), h1=max(dot(N,normalize(V+L1)),0.);
  float fresnel=pow(1.-max(dot(N,V),0.),3.);
  vec2 stoneUV=v_modelPosition.xz+v_modelPosition.y*vec2(.79,-.67);
  float fleck=noiseAt(stoneUV*1770.)-.5;
  float pores=1.+.075*fleck+.036*(noiseAt(stoneUV*275.)-.5);
  float shade=.13+.91*bakedLight+.20*n0+.095*n1;
  vec3 clay=mix(vec3(.034,.037,.044),vec3(.82,.82,.80),u_whiteGlaze);
  vec3 shine=vec3(.86,.90,.95)*(.010*fresnel+.030*pow(h0,19.)+.014*pow(h1,26.));
  vec3 porcelain=clay*shade*pores+shine;

  float distanceToBreak=fractureDistance(v_modelPosition);
  float halfWidth=.00021+.00071*noiseAt(stoneUV*155.+1.4);
  float aa=max(fwidth(distanceToBreak)*.68,.000016);
  float groove=1.-smoothstep(halfWidth+.00012-aa,halfWidth+.00012+aa,distanceToBreak);
  float gold=1.-smoothstep(halfWidth-aa,halfWidth+aa,distanceToBreak);
  float crown=1.-smoothstep(0.,halfWidth,distanceToBreak);
  // A rounded lip gives the gold its own moving reflection from both lights.
  vec3 dx=dFdx(v_worldPosition), dy=dFdy(v_worldPosition);
  vec3 tx=cross(dy,N), ty=cross(N,dx);
  float det=dot(dx,tx);
  float worldScale=(length(dx)+length(dy))/max(length(dFdx(v_modelPosition))+length(dFdy(v_modelPosition)),1e-7);
  vec3 slope=sign(det)*(.00031*worldScale)*(dFdx(crown)*tx+dFdy(crown)*ty);
  vec3 seamNormal=normalize(max(abs(det),1e-12)*N-slope);
  vec3 reflected=reflect(-V,seamNormal);
  float softbox=.94*smoothstep(.52,.95,dot(reflected,L0))+.61*smoothstep(.33,.92,dot(reflected,L1));
  float polish=.68+.32*noiseAt(stoneUV*210.);
  vec3 alloy=vec3(.53,.241,.045)*(.22+.47*bakedLight+.18*n0)
           +vec3(.97,.73,.33)*(.10*crown+softbox+.17*fresnel)*polish;
  vec3 color=mix(mix(porcelain,porcelain*.40,groove),alloy,gold);

  vec3 blueNoise=getBlueNoise(gl_FragCoord.xy);
  vec3 accent=texture2D(u_lmsTexture,v_modelPosition.yz*4.+u_time).rgb;
  color+=u_highlightRatio*(accent*(.095*pow(h0,22.)+.065*pow(h1,28.))
        +pow(u_rimColor,vec3(2.2))*.055*fresnel);
  float screenY=gl_FragCoord.y/u_resolution.y;
  float opacity=smoothstep(0.,1.,u_opacity*2.-(.5-min(.5,screenY)*2.));
  gl_FragColor=vec4(pow(max(mix(getBgColor(blueNoise.z),color,opacity),0.),vec3(1./2.2)),
                    (.20*pow(h0,48.)+.14*pow(h1,52.))*(.3+.7*gold));
  #include <taaJitteringFrag>
}`;

export const plasterReliefGLSL = `
float wearSeed(vec3 id) {
  vec3 h=fract(id*vec3(.1031,.1030,.0973));
  h+=dot(h,h.yxz+33.33);
  return fract((h.x+h.y)*h.z);
}
float wearField(vec3 p) {
  vec3 id=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 a=vec4(wearSeed(id),wearSeed(id+vec3(1,0,0)),wearSeed(id+vec3(0,1,0)),wearSeed(id+vec3(1,1,0)));
  id.z+=1.;
  vec4 b=vec4(wearSeed(id),wearSeed(id+vec3(1,0,0)),wearSeed(id+vec3(0,1,0)),wearSeed(id+vec3(1,1,0)));
  vec4 z=mix(a,b,f.z);
  return mix(mix(z.x,z.y,f.x),mix(z.z,z.w,f.x),f.y);
}
vec2 gypsumLoss(vec3 p) {
  float loose=wearField(p*104.+vec3(7,11,5))+.33*(wearField(p*207.+8.)-.5);
  float flecks=wearField(p.zxy*361.+19.)-.5;
  float rim=loose+.31*flecks;
  float loss=smoothstep(.50,.78,rim);
  float bank=smoothstep(.48,.56,rim)*(1.-smoothstep(.56,.63,rim));
  return vec2(loss,bank);
}
float plasterRelief(vec3 p) {
  vec2 relief=gypsumLoss(p);
  return -.00043*relief.x+.00007*relief.y+.00028*(wearField(p*73.+21.)-.5);
}
`;

const whiteHandFragment = handInputs + `
// Axes of the camera at the catch: right is -X and up is +Z in the scene.
vec3 studioAxes(vec3 worldVector) {
  return vec3(-worldVector.x, worldVector.z, worldVector.y);
}

vec3 seed3(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}

// Sample a solid grain field so its pores stay round on the curled fingers.
float castGrain(vec3 p) {
  vec3 cell=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 lower=vec4(seed3(cell).x,seed3(cell+vec3(1,0,0)).x,
                  seed3(cell+vec3(0,1,0)).x,seed3(cell+vec3(1,1,0)).x);
  cell.z+=1.;
  vec4 upper=vec4(seed3(cell).x,seed3(cell+vec3(1,0,0)).x,
                  seed3(cell+vec3(0,1,0)).x,seed3(cell+vec3(1,1,0)).x);
  vec4 layer=mix(lower,upper,f.z);
  return mix(mix(layer.x,layer.y,f.x),mix(layer.z,layer.w,f.x),f.y)-.5;
}

// A cut runs through the solid in bind space, including the back of a
// moving finger. Each pair of adjacent shards shares its own lacquer width.
vec2 repairedCut(vec3 p,out vec2 cutGradient) {
  vec2 uv=p.xz+vec2(.59,-.71)*p.y;
  vec3 warp=vec3(noiseAt(uv*59.),noiseAt(uv*67.+3.8),noiseAt(uv*72.-7.1))-.5;
  vec3 chips=vec3(noiseAt(uv*209.+11.),noiseAt(uv*236.-2.),noiseAt(uv*223.+9.))-.5;
  vec3 cellP=(p+.011*warp+.0029*chips)/.055+vec3(4.2,2.75,1.68);
  vec3 cell=floor(cellP), f=fract(cellP), first=vec3(8.), second=vec3(9.);
  float nearD=100., farD=110., idA=0., idB=0.;
  for (int z=-1;z<=1;z++) for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) {
    vec3 neighbor=vec3(float(x),float(y),float(z));
    vec3 rnd=seed3(cell+neighbor);
    vec3 v=neighbor+.13+.74*rnd-f;
    float d=dot(v,v);
    if(d<nearD) { farD=nearD;second=first;idB=idA;nearD=d;first=v;idA=rnd.z; }
    else if(d<farD) { farD=d;second=v;idB=rnd.z; }
  }
  
      float side=idA<idB?1.:-1.;
      vec3 direction=.055*side*normalize(first-second);
      // Differentiate the continuous warped coordinates. Pair IDs change at
      // remote Voronoi bisectors that must never leave a mark on the cast.
      cutGradient=vec2(dot(direction,dFdx(cellP)),dot(direction,dFdy(cellP)));
      return vec2(side*.055*.5*(farD-nearD)/max(length(second-first),.001),fract((idA+idB)*8.63));
}

// Only the gold inlay catches a reflection of the studio panel.
float panel(vec3 reflected,vec3 lightDir,vec2 size) {
  vec3 across=normalize(cross(vec3(.11,1.,0.),lightDir));
  vec3 along=cross(lightDir,across);
  float front=dot(reflected,lightDir);
  vec2 p=vec2(dot(reflected,across),dot(reflected,along))/max(.05,front);
  float radius=length(p/size);
  return (1.-smoothstep(.18,1.2,radius))*smoothstep(0.,.6,front);
}

vec2 agedAirPocket(vec3 p) {
  vec3 cell=floor(p);
  vec3 seed=seed3(cell+12.7);
  vec3 local=fract(p)-mix(vec3(.33),vec3(.67),seed);
  float radius=mix(.115,.26,seed.y*seed.z);
  float distanceToWall=length(local*vec3(1.,1.15,.90))/radius;
  float exposed=smoothstep(.36,.74,seed.x);
  float core=(1.-smoothstep(.48,1.10,distanceToWall))*exposed;
  float lip=smoothstep(.58,.92,distanceToWall)*(1.-smoothstep(.92,1.36,distanceToWall))*exposed;
  return vec2(core,lip);
}

uniform sampler2D u_plasterPhoto;

float gypsumPatch(vec2 tile,vec2 salt) {
  vec2 cell=floor(tile), f=fract(tile);
  vec2 coverage=f*f*(3.-2.*f);
  vec2 dpdx=dFdx(tile),dpdy=dFdy(tile);
  const vec2 pixel=vec2(1./224.,-1./224.);
  const vec3 luma=vec3(.2126,.7152,.0722);
  float detail=0.,variance=0.;
  for(int j=0;j<2;j++) for(int i=0;i<2;i++) {
    vec2 edge=vec2(float(i),float(j));
    vec3 random=seed3(vec3(cell+edge+salt,9.17));
    float angle=6.2831853*random.z;
    mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*42.;
    vec2 source=vec2(195.,212.)+(random.xy-.5)*vec2(68.,48.)+spin*(f-edge);
    vec2 sampleUv=vec2(0.,1.)+(source-vec2(80.,111.)+.5)*pixel;
    vec3 upClose=textureGrad(u_plasterPhoto,sampleUv,(spin*dpdx)*pixel,(spin*dpdy)*pixel).rgb;
    vec3 localMean=textureLod(u_plasterPhoto,sampleUv,3.75).rgb;
    vec2 axisWeight=mix(1.-coverage,coverage,edge);
    float weight=axisWeight.x*axisWeight.y;
    detail+=weight*clamp(dot(upClose-localMean,luma)/max(dot(localMean,luma),.35),-.18,.18);
    variance+=weight*weight;
  }
  return detail*inversesqrt(max(variance,.25));
}

float gypsumPhotoTexture(vec3 rest) {
  vec3 face=abs(normalize(cross(dFdx(rest),dFdy(rest))));
  vec3 blend=face*face+.045;
  blend/=dot(blend,vec3(1.));
  vec3 detail=vec3(gypsumPatch(rest.yz*143.,vec2(3.3,8.9)),
                   gypsumPatch(rest.zx*143.,vec2(73.,19.)),
                   gypsumPatch(rest.xy*143.,vec2(21.,115.)));
  return dot(detail,blend)*inversesqrt(dot(blend,blend));
}
${plasterReliefGLSL}

void main() {
  const vec3 catchCamera=vec3(-.01058,1.22526,-.04851);
  vec3 surface=studioAxes(v_worldPosition-catchCamera);
  vec3 n=normalize(studioAxes((vec4(v_viewNormal,0.)*viewMatrix).xyz));
  vec3 eye=normalize(-surface);
  // Fix the upper-right softbox in the set. The animated fingers pass under it.
  vec3 toLamp=vec3(.0735,.02175,-.51)-surface;
  vec3 lightDir=normalize(toLamp);
  float attenuation=clamp(.108/(.040+dot(toLamp,toLamp)),.75,1.14);

  // Only retain the original moving contact shadows, with softer sampling
  // so that the original hand's skin pores do not print through the stone.
  float poseBlend=max(min(1.,dot(u_fingerWeights,v_fingerWeights)),u_uvBlend);
  vec3 atlas=mix(texture2D(u_handTexture,v_uv1,2.).rgb,texture2D(u_handTexture,v_uv2,2.).rgb,poseBlend);
  float originalShade=dot(atlas,vec3(.2126,.7152,.0722));
  float contact=.42+.58*smoothstep(.0001,.029,originalShade);
  vec2 uv=v_modelPosition.xz+v_modelPosition.y*vec2(.79,-.67);

  vec3 p=v_modelPosition;
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  float fine=1.-smoothstep(.30,1.05,footprint*930.);
  vec2 exposed=gypsumLoss(p);
  // A denser bed of gypsum crystals shows only in the eroded recesses.
  float chips=castGrain(p.zxy*379.+vec3(4,19,13));
  float tooth=castGrain(p*862.+vec3(33,22,9));
  float photo=gypsumPhotoTexture(p);
  vec2 pores=agedAirPocket(p.zxy*321.+vec3(4,7,8));
  float porosity=.26+.74*exposed.x;
  float relief=plasterRelief(p) + porosity*(.00032*chips-.00022*pores.x+.000055*pores.y)
             + fine*(.00017*tooth+.00040*photo);
  vec3 dx=dFdx(surface),dy=dFdy(surface);
  vec3 tx=cross(dy,n),ty=cross(n,dx);
  float det=dot(dx,tx);
  float scale=(length(dx)+length(dy))/max(length(dFdx(p))+length(dFdy(p)),1e-7);
  vec3 slope=sign(det)*scale*(dFdx(relief)*tx+dFdy(relief)*ty)/max(abs(det),1e-12);
  vec3 mineralN=normalize(n-slope*min(1.,.68/max(length(slope),1e-5)));
  float key=smoothstep(-.28,1.,dot(mineralN,lightDir))*attenuation;
  float grazing=pow(1.-max(dot(eye,n),0.),3.);
  float dust=wearField(p*42.-11.);
  vec3 intact=mix(vec3(.79,.735,.636),vec3(.86,.808,.716),dust);
  vec3 undercoat=mix(vec3(.59,.534,.447),vec3(.70,.638,.528),dust);
  vec3 plaster=mix(intact,undercoat,exposed.x*.80);
  plaster=mix(plaster,vec3(.87,.816,.702),.18*exposed.y);
  plaster*=clamp(1.+photo*(2.25+.65*exposed.x)+porosity*(chips*.24-.23*pores.x+.08*pores.y),.61,1.32);
  float bounce=.122+.021*max(n.y,0.);
  vec3 body=plaster*(bounce+.67*key)*(.29+.71*contact);


  vec2 grad;
  vec2 cut=repairedCut(p,grad);
  float splinter=.00016*castGrain(p*1260.+7.);
  float seam=cut.x+splinter;
  grad+=vec2(dFdx(splinter),dFdy(splinter));
  vec3 rx=dFdx(p),ry=dFdy(p),rn=cross(rx,ry);
  float restArea=max(length(rn),1.e-12);
  rn/=restArea;
  vec3 restGrad=(grad.x*cross(ry,rn)+grad.y*cross(rn,rx))/restArea;
  float distanceToCenter=seam/max(length(restGrad),.18);
  vec3 worldGrad=sign(det)*(grad.x*tx+grad.y*ty);
  vec3 across=worldGrad/max(length(worldGrad),1.e-12);

  float flake=castGrain(p*177.+19.);
  float fineChip=castGrain(p.yzx*706.+3.);
  float opening=(.00057+.00147*cut.y)*(.89+.74*flake+.46*fineChip);
  float x=distanceToCenter/opening;
  float left=-1.+.22*fineChip, right=1.+.30*flake;
  float floorCenter=.16*castGrain(p.yzx*181.+11.);
  float floorSpan=.23+.16*(.5+flake);
  float floorLeft=floorCenter-floorSpan, floorRight=floorCenter+floorSpan;
  const float depthRatio=1.42;
  float depth=(.87+.48*flake)*depthRatio;
  float aa=clamp(.66*(abs(grad.x)+abs(grad.y))/(max(length(restGrad),.18)*opening),.018,.56);
  float inside=smoothstep(left-aa,left+aa,x)*(1.-smoothstep(right-aa,right+aa,x));

  // Intersect the camera ray with the two plaster banks and the inset bed.
  // The near bank hides the gold naturally at a grazing view.
  float parallax=depth*dot(eye,across)/max(.09,dot(eye,n));
  float bedX=x-parallax;
  float onLeft=1.-smoothstep(floorLeft-aa,floorLeft+aa,bedX);
  float onRight=smoothstep(floorRight-aa,floorRight+aa,bedX);
  float onFloor=max(0.,1.-onLeft-onRight);
  float tLeft=clamp((x-left)/max(.001,floorLeft-left+parallax),0.,1.);
  float tRight=clamp((right-x)/max(.001,right-floorRight-parallax),0.,1.);
  float t=onFloor+onLeft*tLeft+onRight*tRight;
  float hitX=x-parallax*t;
  float escapeX=hitX+t*depth*dot(lightDir,across)/max(.16,dot(lightDir,n));
  float visibleLight=smoothstep(left-.20,left+.25,escapeX)*(1.-smoothstep(right-.25,right+.20,escapeX));
  float openSky=(1.-.50*t)/(1.+.55*(depthRatio-1.)*t);
  vec3 bankNormal=normalize(mineralN+across*depth*(onLeft/(floorLeft-left)-onRight/(right-floorRight)));
  float bankLight=max(0.,dot(bankNormal,lightDir));
  vec3 brokenPlaster=plaster*(openSky*.078+.68*bankLight*visibleLight*attenuation)*(.29+.71*contact);
  // The floor-wall junction gets less bounced light as the floor sinks.
  float lowerBank=smoothstep(.20,.90,t)*(1.-.65*bankLight*visibleLight);
  brokenPlaster/=1.+(depthRatio-1.)*.90*lowerBank;

  // Gold pools at the bottom and on the lowest chips of the wall. The mouth
  // is the exposed, powdery cross section of the cast.
  float fillLine=.76+.27*castGrain(p*374.+27.);
  float heightAboveBed=(1.-t)*depthRatio;
  float gold=inside*(onFloor+(1.-onFloor)*(1.-smoothstep(1.-fillLine-.13,1.-fillLine+.09,heightAboveBed)));
  vec3 along=normalize(cross(n,across)+vec3(1.e-9));
  float fold=castGrain(p.zxy*822.+vec3(3,19,42));
  vec3 bedNormal=normalize(mix(bankNormal,mineralN,onFloor)
    +across*(.38*fineChip+.26*(hitX-floorCenter))+along*(.29*fold+.10*tooth));
  vec3 refl=reflect(-eye,bedNormal);
  float gleam=panel(refl,lightDir,vec2(.65,.91))*visibleLight;
  float longPanel=panel(refl,normalize(vec3(.74,.12,.63)),vec2(.36,.87));
  vec3 amber=vec3(.47,.238,.049)*(.20*openSky+.67*max(0.,dot(bedNormal,lightDir))*visibleLight);
  vec3 metal=(amber*(.97+.25*fold)+vec3(1.,.76,.34)*(1.24*gleam+.32*longPanel*openSky))*(.56+.44*contact);
  // The powdered cast reflects less studio light than the recessed metal.
  vec3 color=.81*mix(body,brokenPlaster,inside);
  color=mix(color,.95*metal,gold);
  vec3 blueNoise=getBlueNoise(gl_FragCoord.xy);
  color+=u_highlightRatio*.045*grazing*pow(u_rimColor,vec3(2.2));
  float screenY=gl_FragCoord.y/u_resolution.y;
  float opacity=smoothstep(0.,1.,u_opacity*2.-(.5-min(.5,screenY)*2.));
  gl_FragColor=vec4(pow(max(mix(getBgColor(blueNoise.z),color,opacity),0.),vec3(1./2.2)),
                    .23*gold*gleam);
  #include <taaJitteringFrag>
}`;

export const porcelainHandFragment = ivoryGlaze ? whiteHandFragment : blackHandFragment;
