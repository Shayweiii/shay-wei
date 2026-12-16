import {createGrassBrush, grassBrushGLSL} from './outdoor-grass.js?v=meadow-cold-1';
import {meadowGLSL} from './meadow-material.js?v=meadow-cold-1';
import {meadowBlend, meadowTurn, turfSeat} from './meadow-shot.js?v=meadow-contact-1';

const photoAspect = 1672 / 941;
const faceRadius = 172.6 * (1.15 - .038) / 2720;

const fieldVertex = `
#include <taaJitteringVert>
void main() {
  gl_Position = vec4(position.xy, .99, 1.);
  v_currentFramePosition = gl_Position;
  v_previousFramePosition = gl_Position;
}`;
// One lookup for both the visible lawn and the grass which intersects the housing.
export const meadowViewGLSL = `
uniform sampler2D uField;
uniform float uTurn, uSceneryDepth;
uniform vec4 uPhotoFrame;
uniform vec3 uEye;
uniform mat4 uWorldFromClip, uCloseClip;
${grassBrushGLSL}
${meadowGLSL}
float sunlitBlade(vec3 grass) {
  float green=smoothstep(-.018,.045,grass.g-grass.r);
  return green*smoothstep(.045,.235,grass.g-.48*grass.b);
}
vec3 sampleMeadow(vec2 screen, out vec2 nearUV) {
  vec3 ndc = vec3(2. * screen - 1., 1.);
  nearUV = screen * uPhotoFrame.xy + uPhotoFrame.zw;
  vec2 force = grassForce();
  vec2 turf = vec2(0.);
  float coverage = 1.;
  if (uTurn == 0.) {
    nearUV.x = abs(nearUV.x);
  } else {
    vec4 nearPoint = uWorldFromClip * vec4(ndc.xy, -.5, 1.);
    vec3 ray = normalize(nearPoint.xyz / nearPoint.w - uEye);
    float floorDistance = (uEye.y + .00391) / max(.0001, -ray.y);
    turf = (uEye + ray*floorDistance).xz;
    // At the end of the orbit the close photograph has zero blend weight.
    coverage = 0.;
    if (uTurn < .92) {
      vec4 origin = uCloseClip * vec4(uEye, 1.);
      vec4 direction = uCloseClip * vec4(ray, 0.);
      // The shoe and canopy sit at the far edge of the lawn. Round that
      // junction so standing objects retain their height as the eye rises.
      float bankDistance = (uSceneryDepth - origin.w) / max(.0001, direction.w);
      float bend = max(.18*uSceneryDepth - abs(floorDistance-bankDistance), 0.);
      float distance = min(floorDistance,bankDistance) - bend*bend/(.72*uSceneryDepth);
      vec4 source = origin + distance * direction;
      nearUV = (.5 + .5 * source.xy / max(source.w,.0001)) * uPhotoFrame.xy + uPhotoFrame.zw;
      vec2 margin = min(nearUV, 1.-nearUV);
      float edge = min(margin.x, margin.y);
      vec2 plateUV = clamp(vec2(abs(nearUV.x),nearUV.y),.001,.999);
      float tufts = dot(texture2D(uField,plateUV).rgb,vec3(.22,.70,.08));
      float border = edge + .09*sin(nearUV.x*23. + sin(nearUV.y*32.)) + .16*(tufts-.14);
      coverage = smoothstep(-.015,.26,border) * smoothstep(-.01,.035,edge) * smoothstep(.018,.09,source.w);
      // Foreshortened blades in the low view lose their useful texture footprint as
      // the camera climbs. Preserve the distant shoe and sunlit leaves for longer.
      float scenery = smoothstep(.62,.86,nearUV.y);
      float transfer = .76*smoothstep(.035,.65,uTurn) + .24*smoothstep(.53,.92,uTurn);
      coverage *= 1.-transfer*(1.-.82*scenery*(1.-smoothstep(.38,.79,uTurn)));
      // The entrance used a reflected left margin on ultra-wide screens.
      // Start from that exact photograph before revealing the extra lawn.
      coverage = mix(1.,coverage,smoothstep(0.,.08,uTurn));
    }
  }
  // Keep a single call site per layer. ANGLE inlines the entire sampling tree.
  vec3 color = vec3(0.);
  if (coverage > 0.) color = meadowColor(clamp(vec2(abs(nearUV.x),nearUV.y),.001,.999),force);
  if (coverage < 1.) color = mix(meadowGround(turf,force),color,coverage);
  return color;
}`;

const fieldFragment = `
uniform sampler2D uIndoor;
uniform float uWipe, uDialCoverage, uTurfSeat;
uniform mat3 uDialFromNdc, uCastFromNdc, uBaseFromNdc;
#include <taaJitteringFragPars>
${meadowViewGLSL}
void main() {
  vec2 screen = gl_FragCoord.xy/uGrassResolution, nearUV;
  vec3 ndc = vec3(2.*screen-1.,1.);
  vec3 color = sampleMeadow(screen,nearUV);
  vec3 projected = uDialFromNdc * ndc;
  vec2 local = projected.xy / projected.z;
  // Tall blades soften the footprint. Light arrives from behind the right
  // shoulder of the shot, so the penumbra extends toward the lower left.
  float contact = 1. - smoothstep(.94,1.12,length((local+vec2(.035,.15))*vec2(1.01,1.)));
  float castShade = 1. - smoothstep(.79,1.30,length((local+vec2(.25,.29))*vec2(.96,1.02)));
  float shade = 1.-(1.-.66*contact)*(1.-.57*castShade);
  if (uTurn > 0.) {
    vec3 onShadow = uCastFromNdc * ndc;
    float castRadius = length(onShadow.xy/onShadow.z);
    float groundShade = .51*(1. - smoothstep(.83,1.13,castRadius))
                      + .29*(1. - smoothstep(.88,1.38,castRadius));
    shade = mix(shade,groundShade,smoothstep(0.,.25,uTurn));
  }
  // Darken only the contact arc under the rear footing. The wider cast shadow
  // still follows the original light direction as the camera moves overhead.
  vec3 baseH = uBaseFromNdc*ndc;
  vec2 base = baseH.xy/baseH.z;
  float foot = (1.-smoothstep(.95,1.10,length(base))) * smoothstep(.60,.97,-base.y);
  float seat=foot*uTurfSeat;
  shade += (1.-shade)*.63*seat;
  // Roots sit in the narrow contact shadow; the raised blades catch skylight.
  shade *= 1.-.37*seat*sunlitBlade(color);
  color *= 1. - uDialCoverage*shade;
  gl_FragColor = vec4(pow(max(color,0.), vec3(1./2.2)), 0.);
  if (uWipe < 1.) {
    gl_FragColor = mix(texture2D(uIndoor, screen), gl_FragColor, meadowCoverage(nearUV, uWipe));
  }
  #include <taaJitteringFrag>
}`;

export function createOutdoorField(E, disc, shot, dialCoverage) {
  const container = new E.Object3D(), brush = createGrassBrush(E);
  const clip = new E.Matrix4(), dialFromNdc = new E.Matrix3();
  const shadowClip = new E.Matrix4(), floorY = -.00391;
  const toFloor = new E.Matrix4().set(1,-.46,0,.46*floorY,
    0,0,0,floorY, 0,.38,1,-.38*floorY, 0,0,0,1);
  function inverseFace(matrix,out) {
    const a = matrix.elements;
    out.set(a[0]*faceRadius,a[4]*faceRadius,a[12],
            a[1]*faceRadius,a[5]*faceRadius,a[13],
            a[3]*faceRadius,a[7]*faceRadius,a[15]).invert();
  }
  const rearFoot = new E.Matrix4().makeTranslation(0,0,-.218*faceRadius);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const turf = {
    uDialCoverage:dialCoverage, uField:{value:null}, uPhotoFrame:{value:new E.Vector4()},
    uBaseFromNdc:{value:new E.Matrix3()}, uTurfSeat:{value:0},
    uDialFromNdc:{value:dialFromNdc}, uCastFromNdc:{value:new E.Matrix3()},
    uWorldFromClip:{value:new E.Matrix4()},
    uEye:{value:new E.Vector3()}, uCloseClip:{value:shot.closeClip}, uSceneryDepth:{value:1},
    uDetailBasis:{value:new E.Vector4()},
    uSeatedOnTurf:{value:0},
    uMeadowTime:{value:0}, uWipe:{value:0}, uTurn:{value:0},
    ...brush.uniforms
  };
  container.name = 'Low-angle training meadow';
  return {
    container, turf,
    preInit() {
      turf.uField.value = E.load('outdoor/meadow.webp');
    },
    init() {
      const material = new E.ShaderMaterial({
        uniforms:{...turf,uIndoor:E.sceneCache},
        vertexShader:fieldVertex,fragmentShader:fieldFragment,depthTest:false,depthWrite:false
      });
      const plane = new E.TAAMesh(new E.PlaneGeometry(2,2), material);
      plane.frustumCulled = false;
      plane.renderOrder = -1;
      const prepare = plane.onBeforeRender;
      plane.onBeforeRender = function(...args) {
        if (turf.uWipe.value < 1) E.cacheScene();
        prepare.apply(this,args);
      };
      container.add(plane);
    },
    align(visible,camera,t) {
      const blend = meadowBlend(t), turn = meadowTurn(t);
      turf.uWipe.value = blend;
      turf.uTurfSeat.value = visible ? turfSeat(t) : 0;
      // Keep the outdoor finish on the model through its hand-off to the drawing.
      turf.uSeatedOnTurf.value = blend;
      brush.update(visible);
      if (!visible) return;
      turf.uMeadowTime.value = reduced.matches ? 0 : performance.now()*.001;
      turf.uTurn.value = turn;
      const aspect = E.resolution.value.x / E.resolution.value.y;
      const panelWidth = E.featureWidth(), photoWidth = Math.max(panelWidth, photoAspect/aspect);
      const photoHeight = photoWidth*aspect/photoAspect, x = 1-panelWidth+.435*panelWidth;
      const anchorU = .435 + (panelWidth<1 ? .4*(1-panelWidth/photoWidth) : 0);
      turf.uPhotoFrame.value.set(1/photoWidth, 1/photoHeight, anchorU-x/photoWidth, .415-.415/photoHeight);

      clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      disc.updateWorldMatrix(true,false);
      if (turn > 0) {
        turf.uWorldFromClip.value.copy(clip).invert();
        turf.uEye.value.setFromMatrixPosition(camera.matrixWorld);
        const c = shot.closeClip.elements, p = disc.matrixWorld.elements;
        turf.uSceneryDepth.value = 2.05*(c[3]*p[12]+c[7]*p[13]+c[11]*p[14]+c[15]);
        // Match the physical size and grain direction of the grass under the bezel.
        const w = c[3]*p[12]+c[7]*floorY+c[11]*p[14]+c[15];
        const x = (c[0]*p[12]+c[4]*floorY+c[8]*p[14]+c[12])/w;
        const y = (c[1]*p[12]+c[5]*floorY+c[9]*p[14]+c[13])/w;
        turf.uDetailBasis.value.set((c[0]-x*c[3])/(2*w*photoWidth),(c[1]-y*c[3])/(2*w*photoHeight),
          (c[8]-x*c[11])/(2*w*photoWidth),(c[9]-y*c[11])/(2*w*photoHeight));
      }
      inverseFace(shadowClip.copy(clip).multiply(toFloor).multiply(disc.matrixWorld),turf.uCastFromNdc.value);
      clip.multiply(disc.matrixWorld);
      inverseFace(clip,dialFromNdc);
      inverseFace(shadowClip.copy(clip).multiply(rearFoot),turf.uBaseFromNdc.value);
    }
  };
}
