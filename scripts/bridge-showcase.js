// Offline camera and material passes for the bridge short. The exhibit uses its own entry.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {loadSurfaces} from '../src/surfaces.js';
import {makeWorld} from '../src/world.js';
import {addRiver,addSky} from '../src/river.js';
import {avenueView} from '../src/avenue-layout.js';
import {boatPose} from '../src/boat.js';
import {north,south} from '../src/city.js';
import map from '../src/map.json';
import {makeWaterfrontFilm} from './waterfront-showcase.js';
import {makeRiverFlight} from './river-flight.js';

const {lerp,smoothstep}=THREE.MathUtils;
const opening=avenueView(5820,16/9,'river',false);
// The interactive camera stores a direction as a point 100 m ahead. Focus on the
// actual bridge plane so the look target remains beyond the boat through the pass.
const bridgeAim=opening.eye.map((v,i)=>v+5.1*(opening.target[i]-v));
const [[ox,oz],yaw]=map.bridge;
const boatChannel=.176;
const wipeStart=3.70,wipeEnd=4.27;

function clayPasses(scene,bridge,boat,hills) {
  const time={value:0};
  const vertexShader=`
    varying vec3 pointW,normalW;
    void main(){
      mat4 pose=modelMatrix;
      #ifdef USE_INSTANCING
        pose=pose*instanceMatrix;
      #endif
      vec3 localPoint=position;
      #if PART==2
        localPoint.xz*=1.9;
      #endif
      vec4 p=pose*vec4(localPoint,1.);
      pointW=p.xyz;
      normalW=normalize(transpose(inverse(mat3(pose)))*normal);
      gl_Position=projectionMatrix*viewMatrix*p;
    }`;
  function material(kind,color) {
    return new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{clock:time,tint:{value:new THREE.Color(color)},
      axis:{value:new THREE.Vector4(ox,oz,Math.cos(yaw),-Math.sin(yaw))}},
      defines:{PART:kind},vertexShader,fragmentShader:`
      uniform float clock;
      uniform vec3 tint;
      uniform vec4 axis;
      varying vec3 pointW,normalW;
      void main(){
        float along=dot(pointW.xz-axis.xy,axis.zw);
        float dist=abs(along-clamp(floor(along/348.+.5),-1.,1.)*348.);
        float rim=0.;
        #if PART==1
          float level=mix(3.,140.,smoothstep(.15,1.95,clock));
          if(pointW.y>level)discard;
          rim=1.-smoothstep(0.,1.35,level-pointW.y);
        #elif PART==2
          float limit=mix(-2.,205.,smoothstep(1.35,3.04,clock));
          if(dist>limit)discard;
          rim=1.-smoothstep(0.,2.4,limit-dist);
        #elif PART==3
          float level=mix(-3.,17.,smoothstep(2.35,3.30,clock));
          if(pointW.y>level)discard;
          rim=1.-smoothstep(0.,.3,level-pointW.y);
        #endif
        vec3 n=normalize(normalW);
        float light=.50+.68*max(0.,dot(n,normalize(vec3(-.48,.81,-.35))))+.10*max(n.y,0.);
        vec3 color=tint*light+vec3(.27)*rim;
        #if PART==4
          vec2 grid=pointW.xz/22.;
          vec2 line=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.0001));
          color*=1.-.11*(1.-smoothstep(.2,1.,min(line.x,line.y)))*(1.-smoothstep(80.,430.,distance(pointW,cameraPosition)));
        #endif
        color=mix(color,vec3(.145,.17,.19),smoothstep(600.,4400.,distance(pointW,cameraPosition))*.74);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`});
  }
  const bodies=material(1,'#c6cbd0'),cables=material(2,'#f0f3f4');
  const hull=material(3,'#c0c7cb'),glass=material(3,'#68727b'),bank=material(0,'#80898b');
  function copy(source,choose) {
    const root=source.clone(true);
    root.traverse(node=>{
      if(!node.isMesh)return;
      const original=Array.isArray(node.material)?node.material:[node.material];
      if(original.every(m=>m.transparent)||node.material.isSpriteMaterial){node.visible=false;return;}
      node.material=choose(node,original[0]);
    });
    scene.add(root);
    return root;
  }
  copy(hills,()=>bank);
  const clayBridge=copy(bridge,node=>node.name.includes('236根')?cables:bodies);
  const traffic=clayBridge.getObjectByName('过桥车流');
  if(traffic)traffic.visible=false;
  const clayBoat=copy(boat,(_,surface)=>/窗|玻璃|胶|黑|橡胶/.test(surface.name)?glass:hull);
  const water=new THREE.Mesh(new THREE.PlaneGeometry(24000,18000),material(4,'#7c898e'));
  water.rotation.x=-Math.PI/2;
  scene.add(water);
  return {time,clayBoat};
}

async function prepare() {
  const output=document.querySelector('canvas');
  const w=innerWidth,h=innerHeight;
  output.width=w; output.height=h;
  const ctx=output.getContext('2d',{alpha:false});
  const renderer=new THREE.WebGLRenderer({powerPreference:'high-performance',antialias:true});
  renderer.setSize(w,h,false);
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.93;
  const night=new THREE.Scene();
  night.fog=new THREE.FogExp2('#332f31',.00067);
  const camera=new THREE.PerspectiveCamera(36,w/h,.35,15000);
  const materials=await loadSurfaces();
  const sky=addSky(night,materials.sky);
  const environmentScene=new THREE.Scene();
  environmentScene.add(sky.mesh.clone());
  const pmrem=new THREE.PMREMGenerator(renderer);
  night.environment=pmrem.fromScene(environmentScene,.032,.1,18000).texture;
  pmrem.dispose();
  night.environmentIntensity=.30;
  sky.yilingRiver.value=1;
  const water=addRiver(night,renderer,sky.bridgeEvening,sky.quayNight,sky.railNight);
  water.resize(w,h,.78);
  const world=await makeWorld(night,materials,null,sky.bridgeEvening);
  const featured={dusk:0,avenueDistance:5820,avenueFromRiver:true,yilingRiver:1};
  world.update({...featured,time:0,boatX:2377,channel:boatChannel},water);
  const target=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});
  const composer=new EffectComposer(renderer,target);
  composer.addPass(new RenderPass(night,camera));
  const bloom=new UnrealBloomPass(new THREE.Vector2(w,h),.29,.38,.89);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.setSize(w,h);
  const query=new URLSearchParams(location.search);
  if(query.has('waterfront')||query.has('flight')) {
    const shoot=query.has('flight')?makeRiverFlight:makeWaterfrontFilm;
    window.bridgeFilmFrame=shoot({output,ctx,renderer,night,camera,sky,water,world,composer,bloom,w,h});
    return;
  }
  const clayScene=new THREE.Scene();
  clayScene.background=new THREE.Color('#59646b');
  const clay=clayPasses(clayScene,night.getObjectByName('夷陵长江大桥'),world.boat,night.getObjectByName('延伸段地形'));

  function renderAt(t) {
    const travel=smoothstep(t,4.33,11.38);
    const x=opening.eye[0]+81*travel;
    // The moving boat and the camera share this clock in both material passes.
    const boatX=2377-6.9*Math.max(0,t-3.48);
    const pose=boatPose(boatX,t,boatChannel);
    const eyeZ=lerp(opening.eye[2],lerp(north(x),south(x),.158),smoothstep(t,4.40,8.32));
    camera.position.set(x,opening.eye[1]+1.4*travel,eyeZ);
    const bearing=Math.atan2(bridgeAim[2]-eyeZ,bridgeAim[0]-x)-.115*smoothstep(t,9.45,11.36);
    const boatBearing=Math.atan2(pose.z-eyeZ,boatX-x);
    const follow=.80*smoothstep(t,5.3,7.75)*(1-smoothstep(t,8.65,10.95));
    const turn=THREE.MathUtils.clamp(Math.atan2(Math.sin(boatBearing-bearing),Math.cos(boatBearing-bearing)),-.85,.92);
    const angle=bearing+follow*turn;
    const slope=(bridgeAim[1]-camera.position.y)/Math.hypot(bridgeAim[0]-x,bridgeAim[2]-eyeZ);
    camera.lookAt(x+100*Math.cos(angle),camera.position.y+100*lerp(slope,-.024,follow),eyeZ+100*Math.sin(angle));
    camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(opening.horizontalFov*.5))/camera.aspect));
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    world.update({...featured,time:t,boatX,channel:boatChannel},water);
    world.boat.rotation.y+=Math.PI;
    water.driver.clock.value=t;
    water.driver.boat.value.set(pose.x,pose.z,-Math.cos(pose.angle),-Math.sin(pose.angle));
    water.driver.wakeScale.value.set(1,1);
    clay.clayBoat.position.copy(world.boat.position);
    clay.clayBoat.quaternion.copy(world.boat.quaternion);
    clay.time.value=t;
    night.updateMatrixWorld();

    if(t<wipeEnd) {
      renderer.setRenderTarget(null);
      renderer.render(clayScene,camera);
      ctx.drawImage(renderer.domElement,0,0);
    }
    if(t>=wipeStart) {
      water.reflect(camera,true);
      composer.render();
      const u=smoothstep(t,wipeStart,wipeEnd);
      if(u>=1)ctx.drawImage(renderer.domElement,0,0);
      else {
        const edge=lerp(-.039*w,1.039*w,u);
        ctx.save();ctx.beginPath();ctx.rect(0,0,Math.max(0,edge),h);ctx.clip();
        ctx.drawImage(renderer.domElement,0,0);ctx.restore();
        const radius=w*.034, glow=ctx.createLinearGradient(edge-radius,0,edge+radius,0);
        for(const [k,alpha] of [[0,0],[.34,.19],[.485,.92],[.50,1],[.515,.92],[.66,.19],[1,0]]) {
          glow.addColorStop(k,'rgba(239,247,255,'+alpha+')');
        }
        ctx.fillStyle=glow;ctx.fillRect(edge-radius,0,2*radius,h);
      }
    }
    if(t>11.05) {
      ctx.save();ctx.globalAlpha=.89*smoothstep(t,11.05,11.65);
      ctx.fillStyle='#f4f2e9';ctx.font='500 '+Math.round(w*.019)+'px "Microsoft YaHei",sans-serif';
      ctx.shadowColor='rgba(10,15,22,.8)';ctx.shadowBlur=w*.003;
      ctx.fillText('宜昌 · 夷陵长江大桥',w*.054,h*.89);ctx.restore();
    }
    if(t>12.79) {
      ctx.fillStyle='rgba(0,0,0,'+smoothstep(t,12.79,13.30)+')';
      ctx.fillRect(0,0,w,h);
    }
  }
  const exposure=document.createElement('canvas');
  exposure.width=w;exposure.height=h;
  const shutter=exposure.getContext('2d',{alpha:false});
  window.bridgeFilmFrame=t=>{
    if(t>=6.85&&t<=10.25) {
      // Three time samples over a 210-degree shutter keep the passing window lights in motion.
      const halfShutter=210/(360*30*2);
      for(let sample=0;sample<3;sample++) {
        renderAt(t+(sample-1)*halfShutter);
        shutter.globalAlpha=1/(sample+1);
        shutter.drawImage(output,0,0);
      }
      ctx.drawImage(exposure,0,0);
    } else renderAt(t);
    return output.toDataURL('image/jpeg',.94).split(',')[1];
  };
}

prepare().catch(error=>{console.error(error);window.bridgeFilmError=String(error);});
