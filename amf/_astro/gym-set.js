import { createDialModel } from './dial-model.js?v=20261213-mesh-1';
import { createIndoorRoom } from './indoor-room.js?v=kit-glass-draft-1';
import { createOutdoorField } from './outdoor-field.js?v=meadow-cold-1';
import { createMeadowShot, meadowBlend } from './meadow-shot.js?v=meadow-contact-1';
import { createDialMotion } from './gym-dial-motion.js?v=flow-material-1';

// Coordinates in the supplied artwork and metres in the original workbench scene.
const eyeZ = 1.15, focal = 2720, horizon = 388, groundY = -.00391;
const floorProjection = (eyeZ - .038) * (729 - horizon);
const eyeY = groundY + floorProjection / focal;
function projectPixel(x, y, z) {
  const unit = (eyeZ - z) / focal;
  return [(x - 832) * unit, eyeY - (y - horizon) * unit, z];
}

const dockVertex = `
varying vec3 vNormal, vModel, vDockWorld;
#include <taaJitteringVert>
void main(){
  vDockWorld=(modelMatrix*vec4(position,1.)).xyz;
  vModel=position; vNormal=normalize(mat3(modelMatrix)*normal);
  getTAAPositions(position,gl_Position,v_currentFramePosition,v_previousFramePosition);
}`;
const dockFragment = `
#include <cart2Polar>
uniform sampler2D uRoomLight;
uniform float u_alphaMultiplier;
varying vec3 vNormal, vModel, vDockWorld;
#include <taaJitteringFragPars>
void main(){
  vec3 n=normalize(vNormal);
  float sheen=clamp(dot(n,normalize(vec3(-.46,.72,.45))),0.,1.);
  vec3 reflected=reflect(-normalize(cameraPosition-vDockWorld),n);
  vec3 probe=texture2D(uRoomLight,cart2Polar(reflected)).rgb;
  vec3 color=pow(vec3(.010,.009,.008)+(.010+.034*sheen)*probe,vec3(1./2.2));
  float top=smoothstep(.7,.99,n.y);
  float recess=length(vec2(max(abs(vModel.x)-.018,0.),vModel.z-.016));
  color*=1.-.67*top*(1.-smoothstep(.005,.007,recess));
  vec2 led=vec2(max(abs(vModel.x)-.0058,0.),vModel.y-.0082);
  float light=length(led);
  color+=smoothstep(.88,.99,n.z)*vec3(1.,.70,.38)*
    ((1.-smoothstep(.00065,.00115,light))+.20*exp(-light*580.));
  float highlight=.14+.27*sheen+.28*(1.-smoothstep(.0005,.0014,light));
  gl_FragColor=vec4(color,highlight*.65*u_alphaMultiplier);
  #include <taaJitteringFrag>
}`;

function shellGeometry(E,positions,indices) {
  const geo=new E.BufferGeometry();
  geo.setAttribute('position',new E.BufferAttribute(new Float32Array(positions),3));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

function dockGeometry(E) {
  const positions=[],indices=[],count=96;
  // Machined bevels keep the empty charging surface readable as the camera rises.
  const profile=[[.0009,.96],[.002,1],[.004,1],[.015,.95],[.017,.925],[.0178,.89]];
  for(const [i,[y,scale]] of profile.entries()) {
    for(let j=0;j<count;j++) {
      const angle=j/count*Math.PI*2, dx=Math.cos(angle),dz=Math.sin(angle);
      positions.push(Math.sign(dx)*Math.pow(Math.abs(dx),.54)*.048*scale,y,
        -.001+Math.sign(dz)*Math.pow(Math.abs(dz),.65)*.038*scale);
      if(i){const k=i*count+j,next=i*count+(j+1)%count;indices.push(k-count,k,next-count,k,next,next-count);}
    }
  }
  const last=(profile.length-1)*count;
  for(let j=1;j<count-1;j++)indices.push(last,last+j+1,last+j);
  return shellGeometry(E,positions,indices);
}

function createRoom(E,stand,disc,shot,coverage) {
  const indoor=createIndoorRoom(E,stand,disc), field=createOutdoorField(E,disc,shot,coverage);
  const container=new E.Object3D();
  container.add(indoor.container,field.container);
  field.container.visible=false;
  return {
    container,turf:field.turf,frameCamera:shot.frame,
    preInit(){ indoor.preInit(); field.preInit(); },
    init(){ indoor.init(); field.init(); },
    clipToPoster(){
      for (const mesh of indoor.container.children) mesh.needsClipping=true;
    },
    update(t){
      const grass=meadowBlend(t);
      indoor.container.visible=grass<1;
      field.container.visible=grass>0 && t<6;
      if (indoor.container.visible) indoor.update(t);
    },
    align(active,camera,t){
      if (active) shot.pose(disc,t);
      if (active && t>=5) stand.visible=false;
      field.align(active && field.container.visible,camera,t);
    }
  };
}

export function createGymSet(E) {
  const stand=new E.Object3D(), disc=new E.Object3D();
  const pivot=new E.Vector3(...projectPixel(829.8,510.2,.038));pivot.y-=groundY;
  disc.name='RISE training dial';stand.name='RISE charging dock';
  const coverage={value:1};
  const shot=createMeadowShot(E,pivot);
  const motion=createDialMotion(E,disc,stand,pivot,coverage);
  const room=createRoom(E,stand,disc,shot,coverage);
  let screenTexture,alpha;
  const add=(parent,geo,vert,frag,uniforms,order)=>{
    const mesh=new E.TAAMesh(geo,new E.ShaderMaterial({vertexShader:vert,fragmentShader:frag,
      uniforms,defines:{},side:E.DoubleSide}));
    mesh.renderOrder=order;
    E.cameraControls.initClippingMesh(mesh);parent.add(mesh);
    return mesh;
  };
  return {
    room,
    // Precompile during entry and draw one pixel to realize the programs and textures.
    // Plain proxies leave the live meshes, visibility, clipping and TAA history alone.
    async warmUp({renderer, camera, scene}, createTarget) {
      if (!renderer.compileAsync || renderer.getContext().isContextLost()) return;
      const preview = new E.Scene();
      for (const root of [room.container, stand, disc]) {
        root.traverse(mesh => {
          if (!mesh.isMesh) return;
          const proxy = new E.Mesh(mesh.geometry, mesh.material);
          proxy.frustumCulled = false;
          preview.add(proxy);
        });
      }
      let target;
      // Restore the current target synchronously on either side of the await.
      function offscreen(draw) {
        const previous = renderer.getRenderTarget();
        try {
          renderer.setRenderTarget(target);
          return draw();
        } finally {
          renderer.setRenderTarget(previous);
        }
      }
      try {
        target = createTarget();
        await offscreen(() => renderer.compileAsync(preview, camera, scene));
        if (!renderer.getContext().isContextLost()) offscreen(() => renderer.render(preview, camera));
      } catch (error) {
        console.warn("Gym preview unavailable, rendering on demand", error);
      } finally {
        target?.dispose();
      }
    },
    display:{
      container:stand, disc, motion, smokePosition:new E.Vector3(0,.158,.038), isActive:false,
      preInit(){
        screenTexture=E.load('gym/workout-ui.svg');
      },
      init(){
        alpha={value:1};
        add(stand,dockGeometry(E),dockVertex,dockFragment,{u_alphaMultiplier:alpha,uRoomLight:E.roomLight()},-1.8).name='Charging cradle';

        const radius=172.6*(eyeZ-.038)/focal;
        const silhouette=createDialModel(E,disc,radius,{
          ...room.turf, ...E.drawingBackground, u_resolution:E.resolution, uScreen:{value:screenTexture},uRoomLight:E.roomLight(),uMessage:E.messageMap(),u_alphaMultiplier:alpha,
          uCoverage:coverage,uForeground:{value:0}
        });
        silhouette.translate(pivot.x,pivot.y,pivot.z);
        const mask=new E.ShaderMaterial({side:E.DoubleSide,
          vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader:'void main(){gl_FragColor=vec4(1.);}'});
        this.dummyMesh=new E.Mesh(silhouette,mask);
        E.cameraControls.initClippingMesh(this.dummyMesh);
      },
      update(){
        alpha.value=this.alphaMultiplier;
        this.dummyMesh.position.copy(stand.position);
        this.dummyMesh.quaternion.copy(stand.quaternion);
        this.dummyMesh.scale.copy(stand.scale);
      }
    }
  };
}

