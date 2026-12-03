import * as THREE from 'three';

const {lerp,clamp,smoothstep}=THREE.MathUtils;
const shots=[
  {start:0,end:2.2,distance:5820,bridge:.26,caption:'夷陵长江大桥',
    eye:[[2470,92,331],[2500,98,307]],aim:[[3055,54,-437],[3100,57,-459]],fov:[43,43]},
  {start:2.2,end:8.0,distance:2948,pavilion:1,caption:'镇江阁 · 西陵江岸',
    eye:[[42,44,113],[12,45,97]],aim:[[-137,26,-218],[-163,25,-239]],fov:[52,51]},
  {start:8.0,end:11.6,distance:2948,pavilion:1,
    eye:[[57,18,80],[30,20,69]],aim:[[-2,24,5],[0,25,8]],fov:[30,32]},
  {start:11.6,end:16.4,distance:6680,quay:1,caption:'九码头 · 三峡游客中心',
    eye:[[3224,22,-256],[3368,35,-240]],aim:[[3378,49,-614],[3447,46,-627]],fov:[34,36]},
  {start:16.4,end:23,distance:6900,quay:1,caption:'万达广场 · 宜昌国际广场',
    eye:[[3800,48,-70],[4340,165,-320]],aim:[[3773,100,-720],[3610,54,-604]],fov:[34,50]},
];
// The model and the lights on the same frame must meet exactly at the wipe.
const revealStart=4.24,revealEnd=4.84;

function setCamera(camera,shot,t) {
  const u=clamp((t-shot.start)/(shot.end-shot.start),0,1);
  const drift=shot===shots[4]?smoothstep(u,0,.93):.68*u+.32*smoothstep(u,0,1);
  const blend=pair=>pair[0].map((v,i)=>lerp(v,pair[1][i],drift));
  camera.position.fromArray(blend(shot.eye));
  const aim=blend(shot.aim);
  // The closest approach to the IFC crown comes halfway around the bend.
  if(shot===shots[4])aim[1]+=23*Math.sin(Math.PI*drift);
  camera.lookAt(...aim);
  camera.fov=lerp(...shot.fov,drift);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

function makeClayCity(night,camera) {
  const city=new THREE.Scene();
  city.background=new THREE.Color('#677581');
  const cutHeight={value:0};
  const vertexShader=`
    varying vec3 pointW,normalW;
    void main(){
      mat4 pose=modelMatrix;
      #ifdef USE_INSTANCING
        pose=pose*instanceMatrix;
      #endif
      vec4 p=pose*vec4(position,1.);
      pointW=p.xyz;
      normalW=normalize(transpose(inverse(mat3(pose)))*normal);
      gl_Position=projectionMatrix*viewMatrix*p;
    }`;
  function clay(tint,cut,water=false) {
    return new THREE.ShaderMaterial({side:THREE.DoubleSide,defines:{CUT:cut?1:0,WATER:water?1:0},uniforms:{cutHeight,tint:{value:new THREE.Color(tint)}},
      vertexShader,fragmentShader:`
        uniform vec3 tint;
        uniform float cutHeight;
        varying vec3 pointW,normalW;
        void main(){
          float rim=0.;
          #if CUT==1
            if(pointW.y>cutHeight)discard;
            rim=1.-smoothstep(0.,.95,cutHeight-pointW.y);
          #endif
          vec3 n=normalize(normalW);
          float diffuse=.42+.78*max(0.,dot(n,normalize(vec3(-.62,.76,.36))))+.12*max(n.y,0.);
          vec3 color=tint*diffuse+vec3(.28)*rim;
          #if WATER==1
            vec2 grid=pointW.xz/22.;
            vec2 line=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.001));
            float near=1.-smoothstep(70.,440.,distance(pointW,cameraPosition));
            color*=1.-.12*(1.-smoothstep(.15,1.,min(line.x,line.y)))*near;
          #endif
          color=mix(color,vec3(.13,.17,.20),.79*smoothstep(440.,3400.,distance(pointW,cameraPosition)));
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`});
  }
  const stone=clay('#cad1d2',true),glazing=clay('#829199',true),tiles=clay('#a5b1b6',true);
  const shore=clay('#818c90',false);
  const hidden=new THREE.MeshBasicMaterial({visible:false});
  const solid=m=>m.visible&&!m.transparent&&!m.isShaderMaterial&&!m.alphaTest;
  // During this shot the camera moves 35 m. Include a margin around its first
  // frustum so everything entering through an edge can also be built in clay.
  const scout=camera.clone();
  scout.fov+=24;scout.updateProjectionMatrix();scout.updateMatrixWorld();
  const frustum=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(scout.projectionMatrix,scout.matrixWorldInverse));
  night.traverseVisible(node=>{
    if(!node.isMesh||!frustum.intersectsObject(node))return;
    const surfaces=Array.isArray(node.material)?node.material:[node.material];
    if(!surfaces.some(solid))return;
    let root=node;
    let built=false;
    while(root) {
      if(/镇江阁|首排楼群|后街|后排街区|天际线|至喜长江大桥/.test(root.name)){built=true;break;}
      root=root.parent;
    }
    const copy=node.clone(false);
    copy.matrixAutoUpdate=false;
    copy.matrix.copy(node.matrixWorld);
    function surfaceMaterial(original) {
      if(!solid(original))return hidden;
      if(!built)return shore;
      const name=node.name+' '+original.name;
      if(/窗|幕墙|玻璃/.test(name))return glazing;
      if(/瓦|檐|屋面/.test(name))return tiles;
      return stone;
    }
    copy.material=Array.isArray(node.material)?surfaces.map(surfaceMaterial):surfaceMaterial(node.material);
    city.add(copy);
  });
  const river=new THREE.Mesh(new THREE.PlaneGeometry(24000,18000),clay('#7d919b',false,true));
  river.rotation.x=-Math.PI/2;
  river.position.y=-.12;
  city.add(river);
  return {city,cutHeight};
}

function paintWipe(ctx,image,w,h,t) {
  const edge=w*lerp(-.04,1.04,smoothstep(t,revealStart,revealEnd));
  ctx.save();
  ctx.beginPath();ctx.rect(0,0,Math.max(0,edge),h);ctx.clip();
  ctx.drawImage(image,0,0);ctx.restore();
  const radius=w*.025,glow=ctx.createLinearGradient(edge-radius,0,edge+radius,0);
  for(const [offset,a] of [[0,0],[.39,.15],[.48,.72],[.50,1],[.52,.72],[.61,.15],[1,0]]) {
    glow.addColorStop(offset,'rgba(240,248,255,'+a+')');
  }
  ctx.fillStyle=glow;ctx.fillRect(edge-radius,0,2*radius,h);
}

function caption(ctx,w,h,text,opacity) {
  if(opacity<=0)return;
  ctx.save();
  ctx.globalAlpha=opacity;
  ctx.font='500 '+Math.round(w*.018)+'px "Microsoft YaHei",sans-serif';
  ctx.shadowColor='rgba(4,9,16,.9)';ctx.shadowBlur=w*.003;ctx.shadowOffsetY=h*.001;
  ctx.fillStyle='#f4f1e8';ctx.fillText(text,w*.052,h*.90);
  ctx.restore();
}

export function makeWaterfrontFilm({output,ctx,renderer,night,camera,sky,water,world,composer,bloom,w,h}) {
  const nightHaze=new THREE.Color('#3d3d4a'),quayHaze=new THREE.Color('#23202e');
  const bridgeHaze=new THREE.Color('#332f31');
  function stage(shot,t) {
    const evening=shot.bridge??0,pavilion=shot.pavilion??0,quay=Math.max(shot.quay??0,.65*pavilion);
    setCamera(camera,shot,t);
    sky.dusk.value=sky.yilingRiver.value=sky.railNight.value=0;
    sky.bridgeEvening.value=evening;
    sky.quayNight.value=quay;
    sky.aerialNight.value=water.driver.aerialNight.value=1-evening;
    water.driver.clock.value=t;
    night.fog.color.copy(nightHaze).lerp(bridgeHaze,evening).lerp(quayHaze,quay);
    night.fog.density=.00025+.00014*evening;
    night.environmentIntensity=.64-.43*evening;
    renderer.toneMappingExposure=1.14-.24*evening;
    bloom.strength=.53-.26*evening-.13*quay;
    bloom.threshold=.78+.15*quay;
    bloom.radius=.58-.28*evening;
    world.update({dusk:0,time:t,boatX:2280+3.4*t,channel:.34,aerial:true,avenueFromRiver:true,
      avenueDistance:shot.distance,bridgeEvening:evening,pavilionNight:pavilion,pavilionShow:false,pavilionTime:t},water);
    night.updateMatrixWorld();
  }
  stage(shots[1],shots[1].start);
  const {city,cutHeight}=makeClayCity(night,camera);
  return t=>{
    const shot=shots.find(s=>t<s.end)??shots.at(-1);
    stage(shot,t);
    const clay=shot===shots[1]&&t<revealEnd;
    if(clay) {
      cutHeight.value=lerp(21,175,smoothstep(t,shot.start+.10,revealStart-.06));
      renderer.setRenderTarget(null);
      renderer.render(city,camera);
      ctx.drawImage(renderer.domElement,0,0);
    }
    if(!clay||t>=revealStart) {
      water.reflect(camera,true);
      composer.render();
      if(clay)paintWipe(ctx,renderer.domElement,w,h,t);
      else ctx.drawImage(renderer.domElement,0,0);
    }
    if(shot.caption) {
      const on=shot===shots[1]?revealEnd+.07:shot.start+.14;
      const off=shot===shots[4]?19.62:shot.end-.18;
      caption(ctx,w,h,shot.caption,.93*smoothstep(t,on,on+.30)*(1-smoothstep(t,off-.30,off)));
    }
    if(t>=20.1)caption(ctx,w,h,'宜昌 · 沿江之夜',smoothstep(t,20.1,20.75));
    if(t>22.37) {
      ctx.fillStyle='rgba(0,0,0,'+smoothstep(t,22.37,22.966)+')';
      ctx.fillRect(0,0,w,h);
    }
    return output.toDataURL('image/jpeg',.94).split(',')[1];
  };
}
