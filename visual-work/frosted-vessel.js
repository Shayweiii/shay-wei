(() => {
  const presets=[
    {name:'Rose / Polished Frost',glass:'#ffddd6',rough:.17,transmission:.98,thickness:1.12,ior:1.47,attenuation:'#d74740',distance:55,coat:.8,coatRough:.07,env:1.25,bump:.025,crystal:0,coreAlpha:.025,metal:'#e0d1ce',metalRough:.24,top:'#e9a13b',bottom:'#542000'},
    {name:'Ice / Embossed Glass',glass:'#f7fcff',rough:.10,transmission:.98,thickness:1.1,ior:1.51,attenuation:'#d4eef2',distance:260,coat:.9,coatRough:.11,env:1.65,bump:.012,crystal:1.6,coreAlpha:.02,metal:'#d5dfe2',metalRough:.2,top:'#e9a13b',bottom:'#542000'},
    {name:'Mist / Soft Focus',glass:'#fff8f6',rough:.44,transmission:1,thickness:.24,ior:1.38,attenuation:'#fff4ed',distance:600,coat:.08,coatRough:.32,env:.38,bump:.018,crystal:0,coreAlpha:.008,metal:'#e2dfdf',metalRough:.30,top:'#e9a13b',bottom:'#542000'}
  ];
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  // Linear shallow-water base; connected wall curls are layered below, without detached spray.
  // Staggered edge flux conserves volume and reflects at the rounded container boundary.
  function createSlosh(hx,hz,corner,depth){
    const nx=25,nz=Math.max(25,Math.round(nx*hz/hx)),dx=2*hx/nx,dz=2*hz/nz,n=nx*nz,g=8,activeDepth=Math.min(depth,4.5);
    const height=new Float64Array(n),mask=new Uint8Array(n),ids=[],edges=[],flow=[];
    const sdf=(x,z)=>{const a=Math.abs(x)-(hx-corner),b=Math.abs(z)-(hz-corner);return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-corner};
    for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const i=z*nx+x;if(sdf(-hx+(x+.5)*dx,-hz+(z+.5)*dz)<=0){mask[i]=1;ids.push(i)}}
    for(const a of ids){const x=a%nx,z=Math.floor(a/nx);if(x+1<nx&&mask[a+1])edges.push([a,a+1,1/dx,1,0]);if(z+1<nz&&mask[a+nx])edges.push([a,a+nx,1/dz,0,1])}
    for(let e=0;e<edges.length;e++)flow[e]=0;
    const nearest=new Int32Array(n);for(let i=0;i<n;i++){nearest[i]=i;if(!mask[i]){let distance=Infinity;for(const j of ids){const d=((i%nx-j%nx)*dx)**2+((Math.floor(i/nx)-Math.floor(j/nx))*dz)**2;if(d<distance){distance=d;nearest[i]=j}}}}
    // Effective surface depth moderates the shallow-water approximation in this tall vessel.
    const limit=1.65;
    const maxStep=.38/(Math.sqrt(g*activeDepth)*Math.hypot(1/dx,1/dz));
    let lastTime=null,lastScroll=null,wasActive=false,velocity=0,activeTime=0,direction=1,peak=0,mean=0,integratedDt=0;
    return {height,ids,mask,nx,nz,dx,dz,hx,hz,nearest,get dt(){return integratedDt},
      inspect(){return {peak,mean,scrollSpeed:velocity,phase:activeTime,cells:ids.length,maxStep}},
      sync(scroll){lastScroll=scroll;velocity=0;wasActive=false},
      shake(){for(let e=0;e<edges.length;e++)flow[e]+=direction*.33*(edges[e][3]*.35+edges[e][4]);direction*=-1},
      step(time,scroll,active){
        const dt=lastTime===null?0:time-lastTime,delta=lastScroll===null?0:scroll-lastScroll;lastTime=time;lastScroll=scroll;
        const advancing=active&&wasActive&&dt>0&&dt<=.12;wasActive=active;integratedDt=advancing?dt:0;
        if(!advancing){velocity=0;return false}
        // Sample the already-rendered scroll position, never wheel events or a second scroll controller.
        const speed=Math.max(-6000,Math.min(6000,delta/dt));
        const next=velocity+(speed-velocity)*(1-Math.exp(-dt/.045));
        const acceleration=6*Math.tanh(-(next-velocity)/dt*.00055/6)-.35*Math.tanh(next/1400);velocity=next;
        const steps=Math.ceil(dt/maxStep),h=dt/steps,drag=Math.exp(-.85*h);
        for(let step=0;step<steps;step++){
          activeTime+=h;
          const ax=.35*acceleration+.11*Math.sin(activeTime*1.12),az=acceleration+.23*Math.sin(activeTime*.94);
          for(let e=0;e<edges.length;e++){const [a,b,inv,x,z]=edges[e];flow[e]=(flow[e]+h*(-g*(height[b]-height[a])*inv+ax*x+az*z))*drag}
          for(let e=0;e<edges.length;e++){const [a,b,inv]=edges[e],volume=flow[e]*activeDepth*h*inv;height[a]-=volume;height[b]+=volume}
          // Uniform energy limiting retains zero net volume; only extreme repeated inputs reach it.
          peak=0;mean=0;for(const i of ids){peak=Math.max(peak,Math.abs(height[i]));mean+=height[i]}mean/=ids.length;
          if(peak>limit){const scale=limit/peak;for(const i of ids)height[i]*=scale;for(let e=0;e<flow.length;e++)flow[e]*=scale;peak=limit;mean*=scale}
        }
        return true;
      }
    };
  }
  function createFluidSampler(base,cx,cz,fluid){
    const {nx,nz,dx,dz,hx,hz,nearest}=fluid,indices=new Int32Array(base.length/3*4),weights=new Float64Array(indices.length),gradX=new Float64Array(indices.length),gradZ=new Float64Array(indices.length);
    for(let i=0;i<base.length/3;i++){
      const gx=Math.max(0,Math.min(nx-1,(base[i*3]-cx+hx)/dx-.5)),gz=Math.max(0,Math.min(nz-1,(base[i*3+2]-cz+hz)/dz-.5));
      const x=Math.min(nx-2,Math.floor(gx)),z=Math.min(nz-2,Math.floor(gz)),a=gx-x,b=gz-z,k=i*4;
      indices.set([nearest[z*nx+x],nearest[z*nx+x+1],nearest[(z+1)*nx+x],nearest[(z+1)*nx+x+1]],k);
      weights.set([(1-a)*(1-b),a*(1-b),(1-a)*b,a*b],k);
      const ux=gx>0&&gx<nx-1?1/dx:0,uz=gz>0&&gz<nz-1?1/dz:0;
      gradX.set([-(1-b)*ux,(1-b)*ux,-b*ux,b*ux],k);gradZ.set([-(1-a)*uz,-a*uz,(1-a)*uz,a*uz],k);
    }
    return {indices,weights,gradX,gradZ};
  }
  // shortcut: a connected overturning wall sheet, not a full 3D spray solver.
  function createWallCurl(fluid,hx,hz,corner){
    const walls=[{axis:0,sign:1},{axis:1,sign:1},{axis:0,sign:-1},{axis:1,sign:-1}];
    for(const wall of walls){
      wall.ids=[];const {nx,nz,nearest}=fluid;
      for(let k=-2;k<=2;k++){const x=wall.axis===0?(wall.sign>0?nx-1:0):Math.floor(nx/2)+k,z=wall.axis===1?(wall.sign>0?nz-1:0):Math.floor(nz/2)+k;wall.ids.push(nearest[z*nx+x])}
      Object.assign(wall,{age:0,duration:1,peak:0,height:0,curl:0,previous:0,rise:0,cooldown:0,events:0});
    }
    let drive=0;
    const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
    return {walls,
      excite(){drive=Math.max(drive,1.2)},
      inspect(){return {events:walls.reduce((n,w)=>n+w.events,0),drive,walls:walls.map(w=>({axis:w.axis,sign:w.sign,height:w.height,curl:w.curl,age:w.age,duration:w.duration,peak:w.peak}))}},
      step(dt){
        drive=Math.max(drive*Math.exp(-dt*1.8),Math.min(2,Math.abs(fluid.inspect().scrollSpeed)/1800));
        for(const w of walls){
          const level=w.ids.reduce((n,i)=>n+fluid.height[i],0)/w.ids.length;
          const rise=dt?(level-w.previous)/dt:0;w.previous=level;
          w.rise+=(rise-w.rise)*(1-Math.exp(-dt/.055));w.cooldown=Math.max(0,w.cooldown-dt);
          if(dt&&w.cooldown===0&&drive>.18&&level>.12&&w.rise>.18){
            w.peak=Math.min(1.9,.8+w.rise*.24+drive*.35);w.duration=2*Math.sqrt(2*w.peak/4.8);w.age=0;w.cooldown=w.duration+.65;w.events++;
          }
          w.age+=dt;const p=Math.min(1,w.age/w.duration),envelope=4*p*(1-p);
          w.height=w.peak*envelope;w.curl=envelope*smooth((p-.1)/.45);
        }
      },
      influence(x,z){
        for(let k=0;k<walls.length;k++){const w=walls[k],normal=w.axis===0?x:z,edge=w.axis===0?hx:hz,along=w.axis===0?z:x,span=(w.axis===0?hz:hx)-corner;
          if(Math.abs(normal-w.sign*edge)<.0001&&Math.abs(along)<span){const weight=Math.cos(along/span*Math.PI/2)**2;return {wall:k,weight,width:edge*.28}}
        }
        return {wall:0,weight:0,width:0};
      }
    };
  }
  // This mesh always has indexed triangles and flat, tightly packed Float32 buffers.
  // Accumulate the same area-weighted cross products as Three, in index order.
  function updateFoldNormals(p,n,index){
    n.fill(0);
    for(let k=0;k<index.length;k+=3){
      const a=3*index[k],b=3*index[k+1],c=3*index[k+2];
      const ux=p[c]-p[b],uy=p[c+1]-p[b+1],uz=p[c+2]-p[b+2];
      const vx=p[a]-p[b],vy=p[a+1]-p[b+1],vz=p[a+2]-p[b+2];
      const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
      n[a]+=x;n[a+1]+=y;n[a+2]+=z;
      n[b]+=x;n[b+1]+=y;n[b+2]+=z;
      n[c]+=x;n[c+1]+=y;n[c+2]+=z;
    }
    for(let i=0;i<n.length;i+=3){
      const x=n[i],y=n[i+1],z=n[i+2],inv=1/(Math.sqrt(x*x+y*y+z*z)||1);
      n[i]=x*inv;n[i+1]=y*inv;n[i+2]=z*inv;
    }
  }
  function sampleFluidHeight(fluid,x,z){
    const gx=Math.max(0,Math.min(fluid.nx-1,(x+fluid.hx)/fluid.dx-.5)),gz=Math.max(0,Math.min(fluid.nz-1,(z+fluid.hz)/fluid.dz-.5)),ix=Math.min(fluid.nx-2,Math.floor(gx)),iz=Math.min(fluid.nz-2,Math.floor(gz)),a=gx-ix,b=gz-iz,n=iz*fluid.nx+ix;
    const h=i=>fluid.height[fluid.nearest[i]];return h(n)*(1-a)*(1-b)+h(n+1)*a*(1-b)+h(n+fluid.nx)*(1-a)*b+h(n+fluid.nx+1)*a*b;
  }
  function curlProfile(t){
    const sample=values=>{const n=values.length-1,k=Math.min(n-1,Math.floor(t*n)),u=t*n-k;
      const tangent=i=>{if(i===0||i===n)return 0;const a=values[i]-values[i-1],b=values[i+1]-values[i];return a*b>0?2*a*b/(a+b):0};
      return (2*u*u*u-3*u*u+1)*values[k]+(u*u*u-2*u*u+u)*tangent(k)+(-2*u*u*u+3*u*u)*values[k+1]+(u*u*u-u*u)*tangent(k+1);
    };
    return [sample([0,.04,.45,.85,.60,.35,1]),sample([.6,.95,1,.65,.4,.25,0])];
  }
  function capVolume(array,indices,count){let volume=0;for(let k=0;k<count;k+=3){const a=indices[k]*3,b=indices[k+1]*3,c=indices[k+2]*3;volume+=((array[b+2]-array[a+2])*(array[c]-array[a])-(array[b]-array[a])*(array[c+2]-array[a+2]))*(array[a+1]+array[b+1]+array[c+1])/6}return volume}

  function createCork(T,colorSpace,studioMap){
    // One small mesh and a baked pore texture; no new per-frame work or external assets.
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;
    const ctx=canvas.getContext('2d'),data=ctx.createImageData(512,256);let seed=7183;
    const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
    for(let y=0;y<256;y++)for(let x=0;x<512;x++){
      const n=(random()-.5)*22+5*Math.sin(y*.13+Math.sin(x*.035))+4*Math.sin(x*.07+y*.021),i=(y*512+x)*4;
      data.data[i]=184+n;data.data[i+1]=137+n*.85;data.data[i+2]=87+n*.65;data.data[i+3]=255;
    }
    ctx.putImageData(data,0,0);
    for(let i=0;i<1800;i++){
      const x=random()*512,y=random()*256,w=.35+random()*2.1,h=.3+random()*.9;
      ctx.fillStyle='rgba(74,39,17,'+(.12+random()*.3)+')';ctx.beginPath();ctx.ellipse(x,y,w,h,(random()-.5)*.5,0,Math.PI*2);ctx.fill();
      if(i%4===0){ctx.fillStyle='rgba(240,205,155,.32)';ctx.fillRect(x-w,y+h,w*1.6,.6)}
    }
    const texture=new T.xEZ(canvas);texture.colorSpace=colorSpace;texture.anisotropy=4;texture.needsUpdate=true;
    const material=new T.EJi({color:'#ffffff',map:texture,bumpMap:texture,bumpScale:.012,metalness:0,roughness:.91,envMap:studioMap,envMapIntensity:.22,transparent:true});
    const profile=[[.56,-.50],[.60,-.46],[.64,-.04],[.68,.02],[.70,.07],[.70,.84],[.68,.90],[.62,.94]],segments=64;
    const pos=[],normal=[],uv=[],indices=[];
    for(let k=0;k<profile.length;k++){
      const [radius,y]=profile[k],before=profile[Math.max(0,k-1)],after=profile[Math.min(profile.length-1,k+1)],dr=after[0]-before[0],dy=after[1]-before[1],length=Math.hypot(dr,dy);
      for(let j=0;j<=segments;j++){const a=j/segments*Math.PI*2,c=Math.cos(a),z=Math.sin(a);pos.push(radius*c,y,radius*z);normal.push(dy/length*c,-dr/length,dy/length*z);uv.push(j/segments,(y+.5)/1.44)}
    }
    for(let k=0;k<profile.length-1;k++)for(let j=0;j<segments;j++){const a=k*(segments+1)+j,b=a+segments+1;indices.push(a,b,a+1,a+1,b,b+1)}
    for(const [k,sign]of [[0,-1],[profile.length-1,1]]){
      const [r,y]=profile[k],center=pos.length/3;pos.push(0,y,0);normal.push(0,sign,0);uv.push(.5,.5);
      for(let j=0;j<=segments;j++){const a=j/segments*Math.PI*2,c=Math.cos(a),z=Math.sin(a);pos.push(r*c,y,r*z);normal.push(0,sign,0);uv.push(.5+c*.48,.5+z*.48)}
      for(let j=0;j<segments;j++){const a=center+1+j,b=a+1;indices.push(center,sign===1?b:a,sign===1?a:b)}
    }
    const geometry=new T.u9r();geometry.setAttribute('position',new T.a$l(pos,3));geometry.setAttribute('normal',new T.a$l(normal,3));geometry.setAttribute('uv',new T.a$l(uv,2));geometry.setIndex(indices);geometry.computeBoundingSphere();
    const cork=new T.Kj0(geometry,material);cork.name='Whisky_Cork_Stopper';cork.position.set(2.95,9.172882,-6.05);return cork;
  }

  function createGoldRivets(T,body,studioMap){
    // Gold exists only inside the former star band; use the body's UVs to follow its rounded corner.
    const band={left:4,right:3988,top:1390,bottom:1452},pos=body.geometry.attributes.position,norm=body.geometry.attributes.normal,uv=body.geometry.attributes.uv,ix=body.geometry.index,faces=[];
    for(let i=0;i<ix.count;i+=3){
      const ids=[ix.getX(i),ix.getX(i+1),ix.getX(i+2)];

      if(ids.reduce((sum,id)=>sum+norm.getX(id),0)>=-.15&&ids.reduce((sum,id)=>sum+norm.getZ(id),0)>=-.15)continue;
      const a=ids.map(id=>[uv.getX(id),uv.getY(id)]),den=(a[1][1]-a[2][1])*(a[0][0]-a[2][0])+(a[2][0]-a[1][0])*(a[0][1]-a[2][1]);
      if(Math.abs(den)>1e-10)faces.push({ids,a,den});
    }
    const project=(ids,w)=>{const p=[0,0,0],n=[0,0,0];
      for(let j=0;j<3;j++){const id=ids[j];p[0]+=pos.getX(id)*w[j];p[1]+=pos.getY(id)*w[j];p[2]+=pos.getZ(id)*w[j];n[0]-=norm.getX(id)*w[j];n[1]-=norm.getY(id)*w[j];n[2]-=norm.getZ(id)*w[j]}
      const length=Math.hypot(...n);return {p,n:n.map(value=>value/length)};
    };
    const sample=(x,y)=>{const u=x/4000,v=y/3220;
      for(const {ids,a,den}of faces){
        const w0=((a[1][1]-a[2][1])*(u-a[2][0])+(a[2][0]-a[1][0])*(v-a[2][1]))/den,w1=((a[2][1]-a[0][1])*(u-a[2][0])+(a[0][0]-a[2][0])*(v-a[2][1]))/den,w2=1-w0-w1;
        if(Math.min(w0,w1,w2)>=-1e-7)return project(ids,[w0,w1,w2]);
      }
      // Original UV islands leave a 2.68px seam; project only that narrow gap to its shared physical edge.
      let nearest=null,best=.0007*.0007;
      for(const {ids,a}of faces)for(let j=0;j<3;j++){const k=(j+1)%3,dx=a[k][0]-a[j][0],dy=a[k][1]-a[j][1],length=dx*dx+dy*dy;if(length<1e-14)continue;
        const t=Math.max(0,Math.min(1,((u-a[j][0])*dx+(v-a[j][1])*dy)/length)),distance=(u-a[j][0]-dx*t)**2+(v-a[j][1]-dy*t)**2;
        if(distance<best){best=distance;const w=[0,0,0];w[j]=1-t;w[k]=t;nearest={ids,w}}
      }
      if(nearest)return project(nearest.ids,nearest.w);throw new Error('Gold inlay lies outside vessel UVs');
    };
    let seed=2609;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296},clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
    // Deliberately unequal, hand-composed fractures: negative space is part of the pattern.
    const patches=[
      [4,616,[[0,0],[.08,.2],[.16,.85],[.34,.7],[.44,.25],[.7,.1],[.83,.58],[1,1],[.25,0],[.65,1],[.96,0]],[[0,1,4],[1,2,9],[2,3,5.5],[3,4,3.4],[4,1,4.7],[4,5,12],[5,6,7],[6,7,2.4],[4,8,4],[3,9,8],[6,9,6],[6,10,4.5]]],
      [740,225,[[0,1],[.22,.6],[.6,.22],[1,0],[.8,.85],[.36,1]],[[0,1,2.8],[1,2,6],[2,3,4],[2,4,9],[4,1,3],[4,5,5]]],
      [1090,540,[[0,.06],[.12,.38],[.43,.9],[.68,.65],[.8,.14],[1,0],[.39,0],[.94,1]],[[0,1,4.5],[1,2,9],[2,3,5],[3,4,12],[4,5,3],[4,6,6],[6,1,4],[3,7,7]]],
      [1705,150,[[0,0],[.36,.42],[.65,.67],[1,1]],[[0,1,2.5],[1,2,4.8],[2,3,2.2]]],
      [2020,770,[[0,1],[.08,.55],[.28,.1],[.64,.23],[.78,.7],[1,1],[.2,.72],[.52,.94],[.91,0],[.5,0]],[[0,1,4],[1,2,8],[2,3,4.5],[3,4,13],[4,5,3],[1,6,8],[6,2,4],[6,7,6],[7,4,8],[4,8,6],[3,9,3]]],
      [3010,360,[[0,0],[.19,.25],[.48,.8],[1,1],[.72,.14],[.95,0]],[[0,1,3],[1,2,11],[2,3,5],[2,4,5],[4,1,7],[4,5,3]]],
      [3500,488,[[0,1],[.22,.65],[.4,.22],[.8,.12],[1,0],[.67,.91],[.92,1]],[[0,1,4],[1,2,8],[2,3,6],[3,4,3],[1,5,6],[5,3,10],[5,6,4]]]
    ];
    const paths=[],junctions=[],graphNodes=[],graphEdges=[];
    for(const [left,span,local,links]of patches){const points=local.map(([x,y])=>[left+x*span,band.top+y*(band.bottom-band.top)]),offset=graphNodes.length,attached=points.map(()=>[]);graphNodes.push(...points);
      for(const [a,b,baseWidth]of links){const width=baseWidth*(baseWidth>=7?1.9:1.25);const start=points[a],end=points[b],dx=end[0]-start[0],dy=end[1]-start[1],length=Math.hypot(dx,dy),steps=Math.max(3,Math.ceil(length/18)),line=[start],phase=random()*6.28;
        for(let i=1;i<steps;i++){const t=i/steps,drift=Math.sin(Math.PI*t)*(Math.sin(t*6.2+phase)*3.5+Math.sin(t*16+phase)*1.2+(random()-.5)*1.8);line.push([clamp(start[0]+dx*t-dy/length*drift,band.left,band.right),clamp(start[1]+dy*t+dx/length*drift,band.top,band.bottom)])}
        line.push(end);paths.push({points:line,width,phase});graphEdges.push([offset+a,offset+b]);attached[a].push({toward:line[1],width});attached[b].push({toward:line[line.length-2],width});
      }
      attached.forEach((arms,i)=>{if(arms.length>=3)junctions.push({point:points[i],arms})});
    }
    const originalPathCount=paths.length,offsets=[];let nodeOffset=0;for(const patch of patches){offsets.push(nodeOffset);nodeOffset+=patch[2].length}
    // Fine, unequal connections keep the approved fracture groups and their large open spaces.
    const connections=[
      [0,6,1,1,3.7,[[625,1410],[690,1420]]],
      [1,4,2,1,4.2,[[1000,1430],[1047,1437]]],
      [2,3,3,1,3.4,[[1570,1443],[1652,1434]]],
      [3,2,4,1,4.6,[[1900,1409],[1980,1419]]],
      [4,4,5,1,3.8,[[2760,1440],[2850,1425],[2985,1432]]],
      [5,2,6,1,4.3,[[3330,1420],[3430,1410],[3500,1421]]]
    ];
    for(const [groupA,nodeA,groupB,nodeB,width,turns]of connections){const a=offsets[groupA]+nodeA,b=offsets[groupB]+nodeB,control=[graphNodes[a],...turns,graphNodes[b]],line=[control[0]],phase=random()*6.28;
      for(let segment=1;segment<control.length;segment++){const start=control[segment-1],end=control[segment],dx=end[0]-start[0],dy=end[1]-start[1],length=Math.hypot(dx,dy),steps=Math.max(2,Math.ceil(length/18));for(let i=1;i<=steps;i++){const t=i/steps,drift=Math.sin(Math.PI*t)*(Math.sin(t*5+phase)*1.4+(random()-.5)*.8);line.push([start[0]+dx*t-dy/length*drift,start[1]+dy*t+dx/length*drift])}}
      paths.push({points:line,width,phase});graphEdges.push([a,b]);
    }
    const parents=graphNodes.map((_,i)=>i),find=i=>parents[i]===i?i:(parents[i]=find(parents[i]));for(const [a,b]of graphEdges)parents[find(a)]=find(b);const components=new Set(graphNodes.map((_,i)=>find(i))).size;
    const positions=[],uvs=[],outward=[],indices=[],across=[[-.5,.001],[-.44,.003],[0,.0031],[.44,.003], [.5,.001]];
    const triangle=(a,b,c)=>{
      if(Math.abs((uvs[b*2]-uvs[a*2])*(uvs[c*2+1]-uvs[a*2+1])-(uvs[b*2+1]-uvs[a*2+1])*(uvs[c*2]-uvs[a*2]))<1e-10)return;
      const p=positions.slice(a*3,a*3+3),q=positions.slice(b*3,b*3+3),r=positions.slice(c*3,c*3+3),u=q.map((value,j)=>value-p[j]),v=r.map((value,j)=>value-p[j]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      if(Math.hypot(...cross)<1e-11)return;
      const facing=cross.reduce((sum,value,j)=>sum+value*(outward[a*3+j]+outward[b*3+j]+outward[c*3+j]),0);indices.push(a,facing>=0?b:c,facing>=0?c:b);
    };
    const ribbons=(first,last)=>{for(let pathId=first;pathId<last;pathId++){
      const {points,width,phase}=paths[pathId],line=[points[0]];
      for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/10));for(let j=1;j<=steps;j++){const t=j/steps;line.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
      const start=positions.length/3;
      for(let i=0;i<line.length;i++){
        const prev=line[Math.max(0,i-1)],next=line[Math.min(line.length-1,i+1)],dx=next[0]-prev[0],dy=next[1]-prev[1],length=Math.hypot(dx,dy),t=i/(line.length-1),w=width*(.66+.24*Math.sin(t*7+phase)+.1*Math.sin(t*23+phase*.7))*(1+.3*Math.exp(-t*15)+.3*Math.exp(-(1-t)*15)),edgeNoise=.09*Math.sin(i*2.7+phase);
        for(const [fraction,depth]of across){const x=clamp(line[i][0]-dy/length*w*(fraction+edgeNoise),band.left,band.right),y=clamp(line[i][1]+dx/length*w*(fraction+edgeNoise),band.top,band.bottom),{p,n}=sample(x,y);positions.push(Math.fround(p[0]+n[0]*depth),Math.fround(p[1]+n[1]*depth),Math.fround(p[2]+n[2]*depth));outward.push(...n);uvs.push(x/80,y/80)}
      }
      for(let i=0;i<line.length-1;i++)for(let j=0;j<across.length-1;j++){const a=start+i*across.length+j,b=a+across.length;triangle(a,b,a+1);triangle(a+1,b,b+1)}
    }
    };ribbons(0,originalPathCount);
    // Joined foil pools merge the cracks; their polygon edges avoid bead-like round joints.
    const cross2=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
    const vertex=(x,y,depth)=>{x=clamp(x,band.left,band.right);y=clamp(y,band.top,band.bottom);const {p,n}=sample(x,y),id=positions.length/3;positions.push(Math.fround(p[0]+n[0]*depth),Math.fround(p[1]+n[1]*depth),Math.fround(p[2]+n[2]*depth));outward.push(...n);uvs.push(x/80,y/80);return id};
    for(const {point,arms}of junctions){const corners=[];for(const {toward,width}of arms){const dx=toward[0]-point[0],dy=toward[1]-point[1],len=Math.hypot(dx,dy),extent=width*.9;for(const side of [-1,1])corners.push([point[0]+dx/len*extent-dy/len*width*.62*side,point[1]+dy/len*extent+dx/len*width*.48*side])}
      corners.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const lower=[],upper=[];for(const a of corners){while(lower.length>1&&cross2(lower[lower.length-2],lower[lower.length-1],a)<=0)lower.pop();lower.push(a)}for(const a of [...corners].reverse()){while(upper.length>1&&cross2(upper[upper.length-2],upper[upper.length-1],a)<=0)upper.pop();upper.push(a)}const hull=lower.slice(0,-1).concat(upper.slice(0,-1)),center=vertex(point[0],point[1],.0032),rim=hull.map(([x,y])=>vertex(x,y,.003));for(let i=0;i<rim.length;i++)triangle(center,rim[i],rim[(i+1)%rim.length]);
    }
    ribbons(originalPathCount,paths.length);
    const geometry=new T.u9r();geometry.setAttribute('position',new T.a$l(positions,3));geometry.setAttribute('uv',new T.a$l(uvs,2));geometry.setIndex(indices);geometry.computeVertexNormals();geometry.computeBoundingSphere();
    // Fixed grain is shared only by this gold mesh; no texture updates during scrolling.
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const ctx=canvas.getContext('2d'),data=ctx.createImageData(256,256);seed=1979;
    for(let y=0;y<256;y++)for(let x=0;x<256;x++){const crease=Math.sin(x*.11+y*.065+2*Math.sin(y*.037)),grain=170+22*crease+13*Math.sin(y*.19+Math.sin(x*.08))+(random()-.5)*24,i=(y*256+x)*4;data.data[i]=data.data[i+1]=data.data[i+2]=grain;data.data[i+3]=255}ctx.putImageData(data,0,0);
    const foilMap=new T.xEZ(canvas);foilMap.wrapS=foilMap.wrapT=1000;foilMap.anisotropy=2;foilMap.needsUpdate=true;
    const material=new T.EJi({color:'#ebcb74',metalness:1,roughness:.6,roughnessMap:foilMap,bumpMap:foilMap,bumpScale:.0012,envMap:studioMap,envMapIntensity:1.25,clearcoat:0,clearcoatRoughness:.4,transparent:true,depthWrite:false});
    const veins=new T.Kj0(geometry,material);veins.name='Gold_Inlay_Veins';veins.position.copy(body.position);veins.quaternion.copy(body.quaternion);veins.scale.copy(body.scale);veins.renderOrder=4;veins.userData={band,paths:paths.length,groups:patches.length,connections:connections.length,connectedGroups:components,closedCells:graphEdges.length-graphNodes.length+components,widths:paths.map(path=>path.width),junctions:junctions.length};return veins;
  }

  function paintVesselInk(image) {
    const canvas=document.createElement('canvas');
    canvas.width=image.width;canvas.height=image.height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0);
    const ink=ctx.getImageData(0,0,canvas.width,canvas.height),pixels=ink.data;
    for(let i=0;i<pixels.length;i+=4){
      const luminance=pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722;
      pixels[i]=18;pixels[i+1]=21;pixels[i+2]=20;
      pixels[i+3]=Math.round(255*Math.max(0,Math.min(1,(210-luminance)/110)));
    }
    ctx.putImageData(ink,0,0);
    window.paintVideoPerformancePrint?.(ctx);
    for(let i=0;i<9;i++)ctx.clearRect(117.5+i*470-40,(i===4?1419:1421)-40,80,80);
    return canvas;
  }

  function printSignature() {
    const source=[paintVesselInk.toString(),window.paintVideoPerformancePrint?.toString(),JSON.stringify(window.videoVesselSideCopy)].join('\n').replace(/\r\n?/g,'\n');
    let hash=2166136261;
    for(let i=0;i<source.length;i++)hash=Math.imul(hash^source.charCodeAt(i),16777619);
    return (hash>>>0).toString(16);
  }

  let slosh=null,wallCurl=null;
  let state=null,selected=2,paused=false;
  const api=window.visualVessel={
    paintVesselInk,printSignature,
    loadBuilding(loader,onLoad) {
      const original=()=>loader.load('./three/model/portfolio-vessel.glb?v=20261213-ink-1',onLoad);
      loader.load('./three/model/portfolio-vessel-print.glb?v=20261213-ink-1-'+printSignature(),asset=>{
        const print=asset.scene.getObjectByName('Cube')?.material.userData.portfolioPrint;
        if(print===printSignature())onLoad(asset);
        else original();
      },undefined,original);
    },
    async preparePrograms(renderer, three, scene, camera, titles, titleCamera) {
      // The two environments use the same PMREM filtering as the render pass.
      // Wait for their shaders before the first draw asks for linked programs.
      if (renderer.prepareEnvironmentAsync) {
        const environments = new Set([scene.environment, titles.environment]);
        scene.traverse(mesh => {
          if (mesh.material?.envMap) environments.add(mesh.material.envMap);
        });
        await Promise.all(Array.from(environments, map => renderer.prepareEnvironmentAsync(map)))
          .catch(error => console.warn('Preparing the original environment on first draw', error));
      }
      // The transmission pass draws the opaque liquid to a linear, un-tonemapped target.
      // Compile that variant as well as the programs used on the final canvas.
      const transmission = new three.dd2(1, 1);
      const output = renderer.getRenderTarget();
      const toneMapping = renderer.toneMapping;
      let pending;
      try {
        renderer.toneMapping = 0;
        renderer.setRenderTarget(transmission);
        pending = [];
        scene.traverse(mesh => {
          if (mesh.isMesh && !mesh.material.transparent && !mesh.material.transmission) {
            pending.push(renderer.compileAsync(mesh, camera, scene));
          }
        });
      } finally {
        renderer.setRenderTarget(output);
        renderer.toneMapping = toneMapping;
        transmission.dispose();
      }
      await Promise.all(pending);
      await Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(titles, titleCamera)]);
      // Let Three inspect the linked programs before the full-size transmission draw enters the GPU queue.
      for (const program of renderer.info.programs) program.getUniforms();
    },
    select(index){selected=Math.max(0,Math.min(2,index));if(!state)return;const p=presets[selected];
      for(const material of [state.glass,state.rimGlass]){
        material.color.set(p.glass);material.roughness=p.rough;material.transmission=p.transmission;
        material.thickness=p.thickness;material.ior=p.ior;material.attenuationColor.set(p.attenuation);material.attenuationDistance=p.distance;
        material.clearcoat=p.coat;material.clearcoatRoughness=p.coatRough;material.envMapIntensity=p.env;material.bumpScale=p.bump;
      }
      state.uniforms.uGlassStyle.value=selected;state.uniforms.uCrystalStrength.value=p.crystal;state.coreAlpha=p.coreAlpha;state.uniforms.uTransmissionLodBias.value=selected===2?2.0:0;
      state.paintLiquid(p);
      document.documentElement.dataset.materialVariant=String(selected);
    },
    liquidDetail(enabled){if(state){state.liquidUniforms.uLiquidDetail.value=enabled?1:0;state.uniforms.uLiquidClarity.value=enabled?1:0}},
    sync(scroll){if(slosh)slosh.sync(scroll)},
    shake(){if(slosh&&!reducedMotion.matches){slosh.shake();wallCurl?.excite()}},pause(){paused=!paused;return paused},
    mount({model,scene,camera,renderer,three:T,env}){
      // The rough-glass pass already filters the liquid edge. Avoid its full-resolution
      // 4x MSAA resolve; retain the canvas AA, transmission resolution and blur mipmaps.
      const setRenderTarget=renderer.setRenderTarget.bind(renderer);
      let transmissionTarget=null;
      renderer.setRenderTarget=(target,...args)=>{
        if(target?.samples===4&&target.texture.generateMipmaps&&target.texture.minFilter===1008){
          target.samples=0;transmissionTarget=target;
          // Keep the first seven mip reductions at exact 2:1 sizes. Odd dimensions
          // made the moving liquid edge stick and jump in this WebGL mip chain.
          // Resize this offscreen target only; the canvas, camera and timeline stay unchanged.
          const resize=target.setSize.bind(target),align=size=>Math.ceil(size/128)*128;
          target.setSize=(width,height,...rest)=>resize(align(width),align(height),...rest);
          target.setSize(target.width,target.height);
        }
        return setRenderTarget(target,...args);
      };
      const body=model.getObjectByName('Cube'),core=model.getObjectByName('Cube001')||model.getObjectByName('Cube.001'),rim=model.getObjectByName('Cube002')||model.getObjectByName('Cube.002');
      if(!body||!core||!rim)throw new Error('Original vessel meshes changed');
      const original={position:model.position.toArray(),scale:model.scale.toArray(),rotation:model.rotation.toArray(),geometry:[body.geometry.uuid,core.geometry.uuid,rim.geometry.uuid]};
      const paper=body.material.map;
      const ink=body.material.userData.portfolioPrint ? paper.image : paintVesselInk(paper.image);
      const inkTexture=new T.xEZ(ink);inkTexture.flipY=paper.flipY;inkTexture.colorSpace=paper.colorSpace;inkTexture.needsUpdate=true;
      const printGeometry=body.geometry.clone(),printIndices=[],pn=printGeometry.attributes.normal,ix=printGeometry.index;
      for(let i=0;i<ix.count;i+=3){const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2);if(pn.getX(a)+pn.getX(b)+pn.getX(c)<-.15||pn.getZ(a)+pn.getZ(b)+pn.getZ(c)<-.15)printIndices.push(a,b,c)}printGeometry.setIndex(printIndices);
      const print=new T.Kj0(printGeometry,new T.vBJ({map:inkTexture,transparent:true,depthWrite:true,alphaTest:.06,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.UlW}));
      print.name='Original_Print';print.position.copy(body.position);print.quaternion.copy(body.quaternion);print.scale.copy(body.scale);print.renderOrder=3;model.add(print);
      const videoEntry=window.mountVideoPerformanceEntry?.({model,print,camera,renderer,three:T});
      api.videoEntry=videoEntry?.inspect;
      const studio=document.createElement('canvas');studio.width=1024;studio.height=512;const studioCtx=studio.getContext('2d');
      const sky=studioCtx.createLinearGradient(0,0,0,512);sky.addColorStop(0,'#edf2f2');sky.addColorStop(.44,'#9ba7ac');sky.addColorStop(.67,'#303b47');sky.addColorStop(1,'#b6c4ca');studioCtx.fillStyle=sky;studioCtx.fillRect(0,0,1024,512);
      for(const [x,w,alpha]of [[95,22,1],[290,125,1],[680,38,1],[895,80,1]]){const glow=studioCtx.createLinearGradient(x-30,0,x+w+30,0);glow.addColorStop(0,'rgba(255,255,255,0)');glow.addColorStop(.25,'rgba(255,255,255,'+alpha+')');glow.addColorStop(.75,'rgba(255,255,255,'+alpha+')');glow.addColorStop(1,'rgba(255,255,255,0)');studioCtx.fillStyle=glow;studioCtx.fillRect(x-30,36,w+60,365)}
      const studioMap=new T.xEZ(studio);studioMap.colorSpace=paper.colorSpace;studioMap.mapping=T.dSO;studioMap.needsUpdate=true;
      const goldRivets=createGoldRivets(T,body,studioMap);model.add(goldRivets);
      const frost=document.createElement('canvas');frost.width=frost.height=256;const fc=frost.getContext('2d'),fd=fc.createImageData(256,256);let seed=43;for(let i=0;i<fd.data.length;i+=4){seed=(1664525*seed+1013904223)>>>0;const v=118+(seed>>>24)*.08;fd.data[i]=fd.data[i+1]=fd.data[i+2]=v;fd.data[i+3]=255}fc.putImageData(fd,0,0);const frostMap=new T.xEZ(frost);frostMap.needsUpdate=true;
      const glass=new T.EJi({color:'#f6faf8',metalness:0,roughness:.24,transmission:.96,thickness:3,ior:1.45,envMap:studioMap,envMapIntensity:1.4,clearcoat:.65,clearcoatRoughness:.2,bumpMap:frostMap,bumpScale:.10,transparent:true,side:T.UlW});
      const uniforms={uGlassBounds:{value:[0,0,1,1]},uGlassRunup:{value:[0,0,0,0]},uLiquidClarity:{value:1},uGlassLiquidLevel:{value:0},uGlassStyle:{value:0},uCrystalStrength:{value:0},uTransmissionLodBias:{value:0}};
      glass.onBeforeCompile=shader=>{
        Object.assign(shader.uniforms,uniforms);
        shader.vertexShader='varying vec3 vVesselPosition;\n'+shader.vertexShader;
        shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvVesselPosition=position;');
        shader.fragmentShader="varying vec3 vVesselPosition;\nuniform vec4 uGlassBounds;\nuniform vec4 uGlassRunup;\nuniform float uGlassStyle;\nuniform float uLiquidClarity;\nuniform float uGlassLiquidLevel;\nuniform float uCrystalStrength;\nuniform float uTransmissionLodBias;\nvec2 cellSeed(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}\nfloat embossedHeight(vec2 p){\n  vec2 g=floor(p),f=fract(p);float d1=20.,d2=20.;\n  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){\n    vec2 offset=vec2(float(x),float(y)),r=offset+.15+.7*cellSeed(g+offset)-f;\n    float d=dot(r,r);\n    if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}\n  }\n  float edge=sqrt(d2)-sqrt(d1);\n  return (.20*smoothstep(.0,.28,edge)-.42*d1);\n}\nvec3 heightNormal(vec3 position,vec3 n,float height){\n  vec3 dx=dFdx(position),dy=dFdy(position),r1=cross(dy,n),r2=cross(n,dx);\n  float det=dot(dx,r1);\n  return normalize(abs(det)*n-sign(det)*(dFdx(height)*r1+dFdy(height)*r2));\n}\n"+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',"#include <normal_fragment_maps>\nif(uGlassStyle>.5&&uGlassStyle<1.5){\n  vec2 crystalUV=vec2(vVesselPosition.x-vVesselPosition.z,vVesselPosition.y)*.74;\n  float relief=embossedHeight(crystalUV)*23.*uCrystalStrength;\n  normal=heightNormal(-vViewPosition,normal,relief);\n}\n");
        shader.fragmentShader=shader.fragmentShader.replace('#include <clearcoat_normal_fragment_maps>',"#include <clearcoat_normal_fragment_maps>\nif(uGlassStyle>.5&&uGlassStyle<1.5)clearcoatNormal=normal;");
        const lodLine='float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );';
        if(!window.frostedTransmissionChunk?.includes(lodLine))throw new Error('Original transmission shader changed');
        let transmissionChunk=window.frostedTransmissionChunk.replace(lodLine,'/* Fixed frost: scrolling and wave height never change the blur strength. */ float lod = max(.5,min(log2(transmissionSamplerSize.x) * applyIorToRoughness(roughness, ior) + uTransmissionLodBias - uLiquidClarity*step(1.5,uGlassStyle)*2.1, floor(log2(max(transmissionSamplerSize.x,transmissionSamplerSize.y))) - .001));');
        transmissionChunk=transmissionChunk.replace('vec3 attenuatedColor = transmittance * transmittedLight.rgb;', 'if(uGlassStyle>1.5){float coverage=clamp((transmittedLight.a-.5)*2.,0.,1.);transmittedLight.rgb+=(vec3(.855,.832,.840)-vec3(.5))*(1.-coverage);transmittedLight.a=1.;}\nvec3 attenuatedColor = transmittance * transmittedLight.rgb;');
        shader.fragmentShader=shader.fragmentShader.replace('#include <transmission_pars_fragment>',transmissionChunk);
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',"if(uGlassStyle<.5||uGlassStyle>1.5){\n  float edgeDistance=min(min(abs(vVesselPosition.y-9.39876),abs(vVesselPosition.y+11.35683)),min(abs(vVesselPosition.x+7.24882),abs(vVesselPosition.z+15.52991)));\n  float edgeGlow=exp(-edgeDistance*24.)*.55+exp(-edgeDistance*5.)*.11;\n  float arc=clamp((vVesselPosition.x-.07)/1.17,0.,1.);\n  float curvedEdge=pow(max(0.,sin(arc*3.14159265)),12.)*step(.87,vVesselPosition.z);\n  if(uGlassStyle<.5)outgoingLight+=vec3(1.,.73,.65)*(edgeGlow+curvedEdge*.32);\n  else outgoingLight+=vec3(1.,.93,.90)*edgeGlow*.20;\n}\n#include <opaque_fragment>");
        glass.userData.referenceShader=true;
      };
      glass.customProgramCacheKey=()=> 'vessel-reference-materials-4';
      body.material=glass;
      core.material=new T.EJi({color:'#ebf0ed',metalness:0,roughness:.3,envMap:env,envMapIntensity:.6,transparent:true,opacity:.08,depthWrite:false,side:T.UlW});
      // Double-sided transmission would sample its own zero-MSAA render target. The closed rim needs front faces only.
      const rimGlass=glass.clone();rimGlass.side=0;
      body.updateMatrix();rim.updateMatrix();
      const rimToBody=new T.yGw().copy(body.matrix).invert().multiply(rim.matrix);
      rimGlass.onBeforeCompile=shader=>{
        glass.onBeforeCompile(shader);
        shader.uniforms.uRimToBody={value:rimToBody};
        // Shared frost/edge shading uses body-local coordinates; the rim has its own mesh origin.
        shader.vertexShader='uniform mat4 uRimToBody;\n'+shader.vertexShader.replace('vVesselPosition=position;','vVesselPosition=(uRimToBody*vec4(position,1.)).xyz;');
        rimGlass.userData.referenceShader=true;
      };
      rimGlass.customProgramCacheKey=()=> 'vessel-reference-rim-frost-20';rim.material=rimGlass;
      const cork=createCork(T,paper.colorSpace,studioMap);model.add(cork);
      core.geometry.computeBoundingBox();const box=core.geometry.boundingBox.clone();box.min.add(core.position);box.max.add(core.position);
      const minY=box.min.y+.28,maxY=8.5,cx=(box.min.x+box.max.x)/2,cz=(box.min.z+box.max.z)/2;
      const hx=(box.max.x-box.min.x)/2-.2,hz=(box.max.z-box.min.z)/2-.2,level=minY+(maxY-minY)*.73;
      // Uniform edge samples let the long wall waterline curve, not just its corners.
      const perimeter=[],corner=.78,arcSteps=8,edgeStep=.48;
      const corners=[[hx-corner,hz-corner,0],[-hx+corner,hz-corner,Math.PI/2],[-hx+corner,-hz+corner,Math.PI],[hx-corner,-hz+corner,Math.PI*1.5]];
      corners.forEach(([x,z,start],index)=>{
        for(let j=0;j<=arcSteps;j++){const a=start+j/arcSteps*Math.PI/2;perimeter.push([x+corner*Math.cos(a),z+corner*Math.sin(a)])}
        const end=perimeter[perimeter.length-1],next=corners[(index+1)%4],target=[next[0]+corner*Math.cos(next[2]),next[1]+corner*Math.sin(next[2])],steps=Math.ceil(Math.hypot(target[0]-end[0],target[1]-end[1])/edgeStep);
        for(let j=1;j<steps;j++)perimeter.push([end[0]+(target[0]-end[0])*j/steps,end[1]+(target[1]-end[1])*j/steps]);
      });
      const positions=[],normals=[],colors=[],indices=[],types=[],weights=[],meniscusNormals=[];const count=perimeter.length;
      const meniscus=(x,z)=>{const qx=Math.abs(x)-(hx-corner),qz=Math.abs(z)-(hz-corner),distance=Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-corner;return .18*Math.exp(Math.min(0,distance)/.24)};
      const vertex=(x,y,z,nx,ny,nz,type,weight)=>{positions.push(x+cx,y,z+cz);normals.push(nx,ny,nz);colors.push(1,1,1);types.push(type);weights.push(weight);const e=.035;const dx=type===1?(meniscus(x+e,z)-meniscus(x-e,z))/(2*e):0,dz=type===1?(meniscus(x,z+e)-meniscus(x,z-e))/(2*e):0;meniscusNormals.push(dx,dz);if(type===1){const inv=1/Math.hypot(dx,1,dz);normals.splice(normals.length-3,3,-dx*inv,inv,-dz*inv)}return types.length-1};
      vertex(0,level,0,0,1,0,1,1);
      const ringFractions=[.16,.32,.48,.60,.70,...Array.from({length:19},(_,i)=>.72+.28*i/18)];
      ringFractions.forEach(f=>{for(const [x,z]of perimeter)vertex(x*f,level+meniscus(x*f,z*f),z*f,0,1,0,1,1)});
      for(let j=0;j<count;j++)indices.push(0,1+(j+1)%count,1+j);
      for(let ring=0;ring<ringFractions.length-1;ring++)for(let j=0;j<count;j++){const k=(j+1)%count,a=1+ring*count+j,b=1+ring*count+k,c=1+(ring+1)*count+j,d=1+(ring+1)*count+k;indices.push(a,b,c,b,d,c)}
      const topIndexCount=indices.length;
      // The straight walls rise linearly. Share each pair of rows within a wall quad,
      // keeping hard corner normals and more color samples near the bright waterline.
      const wallRows=[0,.35,.60,.80,1];
      for(let j=0;j<count;j++){
        const [x,z]=perimeter[j],[xx,zz]=perimeter[(j+1)%count],nx=zz-z,nz=x-xx,len=Math.hypot(nx,nz);
        const lip=meniscus(x,z),nextLip=meniscus(xx,zz);
        for(const f of wallRows){
          const y=minY+(level-minY)*f;
          const a=vertex(x,y+lip*f,z,nx/len,0,nz/len,2,f);
          vertex(xx,y+nextLip*f,zz,nx/len,0,nz/len,2,f);
          if(f>0)indices.push(a-2,a,a-1,a,a+1,a-1);
        }
      }
      const bottomCenter=vertex(0,minY,0,0,-1,0,0,0),bottomStart=types.length;for(const [x,z]of perimeter)vertex(x,minY,z,0,-1,0,0,0);for(let j=0;j<count;j++)indices.push(bottomCenter,bottomStart+j,bottomStart+(j+1)%count);
      const geometry=new T.u9r();geometry.setAttribute('position',new T.a$l(positions,3));geometry.setAttribute('normal',new T.a$l(normals,3));geometry.setAttribute('color',new T.a$l(colors,3));geometry.setAttribute('liquidSurface',new T.a$l(new Float32Array(types.length),1));geometry.setAttribute('liquidSheet',new T.a$l(new Float32Array(types.length),1));geometry.setIndex(indices);geometry.computeBoundingSphere();geometry.boundingSphere.radius+=3;
      let minTriangleArea=Infinity,maxEdgeLength=0;for(let i=0;i<indices.length;i+=3){const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3,ux=positions[b]-positions[a],uy=positions[b+1]-positions[a+1],uz=positions[b+2]-positions[a+2],vx=positions[c]-positions[a],vy=positions[c+1]-positions[a+1],vz=positions[c+2]-positions[a+2];minTriangleArea=Math.min(minTriangleArea,Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2)}for(let j=0;j<count;j++)maxEdgeLength=Math.max(maxEdgeLength,Math.hypot(perimeter[j][0]-perimeter[(j+1)%count][0],perimeter[j][1]-perimeter[(j+1)%count][1]));if(!positions.every(Number.isFinite)||minTriangleArea<1e-8||maxEdgeLength>.49)throw Error('Invalid liquid surface geometry');
      const liquidMaterial=new T.EJi({color:'#ffffff',vertexColors:true,metalness:0,roughness:.075,clearcoat:1,clearcoatRoughness:.1,envMap:studioMap,envMapIntensity:.38,transparent:false,blending:5,blendSrcAlpha:201,side:T.z$h});
      const liquid=new T.Kj0(geometry,liquidMaterial);liquid.name='Whisky_Liquid_Preview';model.add(liquid);
            const Color=glass.color.constructor;
      const liquidUniforms={uLiquidDetail:{value:1},uWhiskyEye:{value:new T.Pa4()},uWhiskyMin:{value:new T.Pa4(cx-hx,minY,cz-hz)},uWhiskyMax:{value:new T.Pa4(cx+hx,level+.20,cz+hz)},uWhiskyBackdrop:{value:new Color('#eeeeee')},uWhiskyLevel:{value:level+.20}};
      liquidMaterial.onBeforeCompile=shader=>{
        Object.assign(shader.uniforms,liquidUniforms);
        if(!shader.fragmentShader.includes('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;'))throw new Error('Original liquid shader changed');
        liquidMaterial.userData.referenceShader=true;
        // Keep the liquid in the transmission pass while its original timeline opacity fades.
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','gl_FragColor=vec4(outgoingLight,diffuseColor.a);');
        shader.vertexShader='attribute float liquidSheet;\nvarying float vLiquidSheet;\nattribute float liquidSurface;\nvarying float vLiquidSurface;\nvarying vec3 vWhiskyPosition;\nvarying float vWhiskyTop;\n'+shader.vertexShader;
        shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWhiskyPosition=position;\nvLiquidSheet=liquidSheet;\nvLiquidSurface=liquidSurface;\nvWhiskyTop=clamp(normal.y,0.,1.);');
        shader.fragmentShader="varying float vLiquidSheet;\nvarying vec3 vWhiskyPosition;\nvarying float vWhiskyTop;\nuniform float uLiquidDetail;\nvarying float vLiquidSurface;\nuniform float uWhiskyLevel;\nuniform vec3 uWhiskyEye;\nuniform vec3 uWhiskyMin;\nuniform vec3 uWhiskyMax;\nuniform vec3 uWhiskyBackdrop;\n"+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;',"// shortcut: backdrop absorption study, not recursive scene refraction.\nvec3 whiskyRay=normalize(vWhiskyPosition-uWhiskyEye);\nvec3 safeRay=mix(vec3(-1.),vec3(1.),step(vec3(0.),whiskyRay))*max(abs(whiskyRay),vec3(.0001));\nvec3 exitBounds=mix(uWhiskyMin,uWhiskyMax,step(vec3(0.),safeRay));\nvec3 exitDistance=(exitBounds-vWhiskyPosition)/safeRay;\nexitDistance=max(vec3(0.),exitDistance);\nfloat capGap=max(.02,uWhiskyLevel+vLiquidSurface-vWhiskyPosition.y);\n// A local wave tangent cannot bound the whole liquid volume: it cuts pale wedges into deep side faces.\nfloat capExit=capGap/max(.0001,whiskyRay.y);\nfloat bottomExit=whiskyRay.y<-.0001?max(0.,(uWhiskyMin.y-vWhiskyPosition.y)/whiskyRay.y):1e5;\nfloat pathLength=max(.25,min(exitDistance.x,min(min(capExit,bottomExit),exitDistance.z)));\nvec3 absorbed=uWhiskyBackdrop*exp(-vec3(.045,.19,.50)*pathLength);\ntotalDiffuse=absorbed*.92+vec3(.20,.065,.008)*.08;\nif(uLiquidDetail>.5){\n  // shortcut: art-directed absorption depth; no additional ray march or fluid simulation.\n  float belowSurface=max(0.,uWhiskyLevel+vLiquidSurface-vWhiskyPosition.y);\n  float fillDepth=clamp(belowSurface/(uWhiskyLevel-uWhiskyMin.y),0.,1.);\n  float opticalDepth=pathLength*(.56+.85*fillDepth)+fillDepth*4.;\n  vec3 whiskyTransmission=exp(-vec3(.075,.24,.57)*opticalDepth);\n  vec3 volumeColor=mix(uWhiskyBackdrop*whiskyTransmission,diffuseColor.rgb,.18);\n  float surfaceMask=smoothstep(.55,.9,vWhiskyTop);\n  float shadowDistance=(belowSurface-.35)/.28;\n  float meniscusShadow=exp(-shadowDistance*shadowDistance)*(1.-surfaceMask);\n  float lipDistance=(belowSurface-.06)/.16;\n  float wetLip=exp(-lipDistance*lipDistance);\n  totalDiffuse=volumeColor*(1.-.32*meniscusShadow);\n  totalDiffuse=mix(totalDiffuse,totalDiffuse*.72,surfaceMask);\n  totalSpecular+=vec3(1.,.93,.82)*wetLip*.42;\n}\n// The curled lip is a thin sheet: the full-vessel cap approximation cannot shade an overhang.\nfloat sheet=clamp(vLiquidSheet*1.6,0.,1.);\nfloat sheetPath=2.4/max(.35,abs(dot(normal,normalize(vViewPosition))));\nvec3 sheetColor=uWhiskyBackdrop*exp(-vec3(.075,.24,.57)*sheetPath);\ntotalDiffuse=mix(totalDiffuse,sheetColor*.9,sheet);\nvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;");
      };
      liquidMaterial.customProgramCacheKey=()=> 'whisky-optics-16';
      liquid.onBeforeRender=()=>{camera.getWorldPosition(liquidUniforms.uWhiskyEye.value);model.worldToLocal(liquidUniforms.uWhiskyEye.value)};

      function paintLiquid(p){const top=new Color(p.top),bottom=new Color(p.bottom),a=geometry.attributes.color;for(let i=0;i<types.length;i++){const f=Math.exp((positions[i*3+1]-level)/4.3);a.setXYZ(i,bottom.r+(top.r-bottom.r)*f,bottom.g+(top.g-bottom.g)*f,bottom.b+(top.b-bottom.b)*f)}a.needsUpdate=true}
      state={T,model,body,core,rim,glass,rimGlass,cork,uniforms,coreAlpha:.025,liquidMaterial,liquidUniforms,geometry,original,paintLiquid,cx,cz,hx,hz,level,minY,meniscus,types,weights,meniscusNormals,perimeter,base:new Float32Array(positions)};
      slosh=createSlosh(hx,hz,corner,level-minY);
      state.fluidSampler=createFluidSampler(state.base,cx,cz,slosh);
      wallCurl=createWallCurl(slosh,hx,hz,corner);
      state.foldMap=types.map((type,i)=>{if(type===1&&i){const ring=Math.floor((i-1)/count),f=ringFractions[ring];if(f>=.72){const t=Math.max(0,Math.min(1,(1-f)/.28)),[d,y]=curlProfile(t);return {...wallCurl.influence(...perimeter[(i-1)%count]),t,d,y}}}if(type===2)return wallCurl.influence(state.base[i*3]-cx,state.base[i*3+2]-cz);return null});
      state.topIndexCount=topIndexCount;state.capArea=0;
      for(let k=0;k<topIndexCount;k+=3){const a=indices[k]*3,b=indices[k+1]*3,c=indices[k+2]*3;state.capArea+=((positions[b+2]-positions[a+2])*(positions[c]-positions[a])-(positions[b]-positions[a])*(positions[c+2]-positions[a+2]))/2}
      state.foldStats={correction:0,volumeError:0,invertedFaces:0,active:false};
      uniforms.uGlassLiquidLevel.value=level-body.position.y;uniforms.uGlassBounds.value=[cx-body.position.x,cz-body.position.z,hx,hz];
      api.select(selected);api.inspect=()=>({rivets:{style:"kintsugi",paths:goldRivets.userData.paths,band:goldRivets.userData.band,vertices:goldRivets.geometry.attributes.position.count,triangles:goldRivets.geometry.index.count/3,metalness:goldRivets.material.metalness,opacity:goldRivets.material.opacity},top:{glass:rim.material===rimGlass,side:rimGlass.side,metalness:rimGlass.metalness,transmission:rimGlass.transmission,roughness:rimGlass.roughness,opacity:rimGlass.opacity,cork:{name:cork.name,parent:cork.parent===model,position:cork.position.toArray(),opacity:cork.material.opacity,vertices:cork.geometry.attributes.position.count}},variant:selected,original,geometry:[body.geometry.uuid,core.geometry.uuid,rim.geometry.uuid],modelPosition:model.position.toArray(),modelScale:model.scale.toArray(),modelRotation:model.rotation.toArray(),cameraPosition:camera.position.toArray(),wave:slosh.inspect().peak,fluid:slosh.inspect(),fold:{...wallCurl.inspect(),...state.foldStats},paused,liquidVertices:types.length,liquidSample:Array.from(geometry.attributes.position.array.slice(0,21)),liquidDetail:liquidUniforms.uLiquidDetail.value,liquidOpacity:liquidMaterial.opacity,liquidInTransmission:!liquidMaterial.transparent,liquidMesh:{minTriangleArea,maxEdgeLength},liquidPerimeter:perimeter.length,liquidCornerRadius:corner,glassRoughness:glass.roughness,glassThickness:glass.thickness,crystalStrength:uniforms.uCrystalStrength.value,transmissionLodBias:uniforms.uTransmissionLodBias.value,referenceShaders:[glass.userData.referenceShader,liquidMaterial.userData.referenceShader],coreOpacity:core.material.opacity,exposure:renderer.toneMappingExposure,viewport:[innerWidth,innerHeight,devicePixelRatio],transmissionBuffer:transmissionTarget?{width:transmissionTarget.width,height:transmissionTarget.height,samples:transmissionTarget.samples,mipmaps:transmissionTarget.texture.generateMipmaps}:null,canvasAntialias:renderer.getContext().getContextAttributes().antialias,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles});
      document.documentElement.dataset.frostedVesselReady='true';
    },
    tick(time,scroll){if(!state)return;
      // Custom alpha blending fades continuously without leaving the glass transmission pass.
      if(state.liquidMaterial.transparent){state.liquidMaterial.transparent=false;state.liquidMaterial.needsUpdate=true}
      const glassTransparent=selected!==2||state.glass.opacity<.999;if(state.glass.transparent!==glassTransparent){state.glass.transparent=glassTransparent;state.glass.needsUpdate=true}
      state.core.material.opacity=state.glass.opacity*state.coreAlpha;
      const active=!paused&&!reducedMotion.matches&&!document.hidden&&state.liquidMaterial.opacity>0;
      if(!slosh.step(time,scroll,active))return;
      wallCurl.step(slosh.dt);
      const {geometry,base,types,weights,meniscusNormals,fluidSampler,foldMap,topIndexCount,capArea}=state,pos=geometry.attributes.position,norm=geometry.attributes.normal,surface=geometry.attributes.liquidSurface,sheet=geometry.attributes.liquidSheet;
      const {indices,weights:blend,gradX,gradZ}=fluidSampler;
      const curling=wallCurl.walls.some(w=>w.height>.002);
      const height=slosh.height,points=pos.array,levels=surface.array;
      // Only a fold changes X/Z or the thin-sheet mask. Reset both on its final frame too.
      const resetFold=curling||state.foldStats.active;
      if(resetFold){points.set(base);sheet.array.fill(0);sheet.needsUpdate=true}
      for(let i=0;i<types.length;i++){
        const b=i*4,h0=height[indices[b]],h1=height[indices[b+1]],h2=height[indices[b+2]],h3=height[indices[b+3]];
        const displacement=h0*blend[b]+h1*blend[b+1]+h2*blend[b+2]+h3*blend[b+3];
        levels[i]=displacement;
        points[i*3+1]=base[i*3+1]+displacement*weights[i];
        // The shader needs only the height. Derivatives serve the unfolded cap normals.
        if(curling||types[i]!==1)continue;
        const nx=h0*gradX[b]+h1*gradX[b+1]+h2*gradX[b+2]+h3*gradX[b+3]+meniscusNormals[i*2];
        const nz=h0*gradZ[b]+h1*gradZ[b+1]+h2*gradZ[b+2]+h3*gradZ[b+3]+meniscusNormals[i*2+1];
        const inv=1/Math.sqrt(nx*nx+1+nz*nz);
        norm.setXYZ(i,-nx*inv,inv,-nz*inv);
      }
      for(let k=0;k<4;k++)state.uniforms.uGlassRunup.value[k]=wallCurl.walls[k].height*.9;
      state.foldStats={correction:0,volumeError:0,invertedFaces:0,active:curling};
      if(curling){
        const ix=geometry.index.array,baselineVolume=capVolume(pos.array,ix,topIndexCount);
        for(let i=0;i<types.length;i++){
          const m=foldMap[i];if(!m?.weight)continue;const w=wallCurl.walls[m.wall],envelope=w.peak?w.height/w.peak:0,roll=envelope?w.curl/envelope:0;
          let rise=.6*w.height*m.weight;
          if(types[i]===1){
            const runup=.6*(1-m.t)**2;rise=w.height*m.weight*(runup+(m.y-runup)*roll);
            const shift=-w.sign*m.width*w.curl*m.weight*(m.d-m.t);
            if(w.axis===0)pos.setX(i,pos.getX(i)+shift);else pos.setZ(i,pos.getZ(i)+shift);
            // Both sides of the lip use the same spatial water level, not different pre-fold samples.
            const x=pos.getX(i)-state.cx,z=pos.getZ(i)-state.cz,eta=sampleFluidHeight(slosh,x,z);
            pos.setY(i,state.level+eta+state.meniscus(x,z));surface.setX(i,eta);
            sheet.setX(i,w.curl*m.weight*Math.sin(Math.PI*m.t)**2);
          }
          pos.setY(i,pos.getY(i)+rise*weights[i]);surface.setX(i,surface.getX(i)+rise);
        }
        // Signed projected areas include the underside. Compensate only the added curl volume.
        const correction=(baselineVolume-capVolume(pos.array,ix,topIndexCount))/capArea;
        for(let i=0;i<types.length;i++){pos.setY(i,pos.getY(i)+correction*weights[i]);surface.setX(i,surface.getX(i)+correction)}
        updateFoldNormals(points,norm.array,ix);
        // These two full-mesh checks are read by inspect(), never by the solver or renderer.
        state.foldStats={correction,active:true,
          get volumeError(){return capVolume(pos.array,ix,topIndexCount)-baselineVolume},
          get invertedFaces(){
            const vertices=pos.array;let inverted=0;
            for(let k=0;k<topIndexCount;k+=3){
              const a=ix[k]*3,b=ix[k+1]*3,c=ix[k+2]*3;
              const area=(vertices[b+2]-vertices[a+2])*(vertices[c]-vertices[a])-(vertices[b]-vertices[a])*(vertices[c+2]-vertices[a+2]);
              if(area<-.00001)inverted++;
            }
            return inverted;
          }
        };
      }
      pos.needsUpdate=true;norm.needsUpdate=true;surface.needsUpdate=true;
    }
  };
})();
