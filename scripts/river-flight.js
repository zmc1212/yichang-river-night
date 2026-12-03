import * as THREE from 'three';
import survey from '../src/map.json';
import cues from './river-flight-cues.json';

const {clamp,lerp,smoothstep,degToRad}=THREE.MathUtils;
// Seconds, eye (east, height, south), bearing from east towards north, pitch, vertical field of view.
// Between the north and middle piers the soffit is 21 m above the river.
const route=[
  [0,    2440,16,  100, 31,  5.2,46],
  [1.9,  2586,13,   15, 30,  4.8,47],
  [3.9,  2742,11,  -89, 33,  4.0,45],
  [5.8,  2882,13, -167, 41,  3.6,41],
  [8.4,  3056,18, -228, 49,  3.8,38],
  [11.3, 3223,23, -260, 57,  4.2,38],
  [14,   3360,26, -245, 61,  4.5,40],
  [16.8, 3478,30, -163, 68,  4.7,42],
  [19.4, 3563,34,  -64, 78,  4.9,43],
  [22.2, 3641,39,   28, 85,  4.3,44],
  [23.6, 3735,51,  100, 94,  3.3,45],
  [26.1, 4017,94,  169,112,   .5,47],
  [28.7, 4380,151, 191,136, -3.8,49],
  [31.1, 4708,194, 150,153, -7.2,49],
  [32.5, 4790,204, 130,157, -8.0,49],
  [33,   4795,205, 129,157.2,-8.1,49],
];

// A time-aware monotone cubic keeps velocity continuous through each mark and
// prevents overshoot when the flight changes from hugging the bank to backing away.
function slope(i,axis) {
  const a=route[Math.max(0,i-1)],b=route[i],c=route[Math.min(route.length-1,i+1)];
  const left=(b[axis]-a[axis])/(b[0]-a[0]),right=(c[axis]-b[axis])/(c[0]-b[0]);
  if(i===0)return right;
  if(i===route.length-1)return 0;
  if(left*right<=0)return 0;
  const p=2*(c[0]-b[0])+b[0]-a[0],q=2*(b[0]-a[0])+c[0]-b[0];
  return (p+q)/(p/left+q/right);
}
function positionCamera(camera,t) {
  let i=0;
  while(i<route.length-2&&t>route[i+1][0])i++;
  const a=route[i],b=route[i+1],dt=b[0]-a[0],u=clamp((t-a[0])/dt,0,1),v=1-u;
  const value=axis=>(1+2*u)*v*v*a[axis]+u*v*v*dt*slope(i,axis)+
    u*u*(3-2*u)*b[axis]-u*u*v*dt*slope(i+1,axis);
  const x=value(1),y=value(2),z=value(3),bearing=degToRad(value(4)),pitch=degToRad(value(5));
  camera.position.set(x,y,z);
  camera.lookAt(x+Math.cos(bearing)*Math.cos(pitch),y+Math.sin(pitch),z-Math.sin(bearing)*Math.cos(pitch));
  camera.fov=value(6);camera.updateProjectionMatrix();camera.updateMatrixWorld();
}

const plans=survey.wujia.buildings;
const buildings=cues.buildings.map(entry=>{
  const outline=plans[entry.id];
  const points=entry.pier?outline.concat(plans[1002203069],plans[1551918388]):outline;
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]),pad=entry.pier?8:3;
  return {...entry,outline,x0:Math.min(...xs)-pad,x1:Math.max(...xs)+pad,z0:Math.min(...zs)-pad,z1:Math.max(...zs)+pad};
});

function zoneShader(pier) {
  // The exhibit batches façades by material across several buildings. Identify
  // their surveyed footprints in world space, including long quads over a podium.
  const lines=buildings.map((b,i)=>{
    if(Boolean(b.pier)!==pier)return '';
    return `if(p.y>=${(b.base-.04).toFixed(2)} && p.x>=${b.x0.toFixed(2)} && p.x<=${b.x1.toFixed(2)}
      && p.z>=${b.z0.toFixed(2)} && p.z<=${b.z1.toFixed(2)})return ${i};`;
  });
  return 'int zone(vec3 p){'+lines.join('\n')+'return -1;}';
}

function capFor(b,material) {
  const cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;
  const path=new THREE.Shape(b.outline.map(([x,z])=>new THREE.Vector2(x-cx,cz-z)));
  const geometry=new THREE.ShapeGeometry(path).rotateX(-Math.PI/2);
  const mesh=new THREE.Mesh(geometry,material);
  mesh.scale.set(.969,1,.969);mesh.position.set(cx,0,cz);
  return mesh;
}

function construction(night) {
  const levels={value:new Float32Array(buildings.length)},activeSlot={value:-1};
  const band={value:new THREE.Vector3()},palette=new Map(),changes=[],moving=[];
  const hidden=new THREE.MeshBasicMaterial({visible:false});
  const air=new THREE.Group(),caps=new THREE.Group();
  night.add(air,caps);
  const capMaterial=new THREE.MeshStandardMaterial({color:'#82969f',emissive:'#465964',emissiveIntensity:.18,roughness:.93,side:THREE.DoubleSide});
  const lids=buildings.map(b=>{
    if(b.pier)return null;
    const fixed=capFor(b,capMaterial),flying=fixed.clone();
    caps.add(fixed,flying);
    return {fixed,flying};
  });
  function filmMaterial(source,domain,flying) {
    if(!source.visible||source.isShaderMaterial||source.blending===THREE.AdditiveBlending||
      (source.transparent&&!/旅客大厅玻璃/.test(source.name)))return hidden;
    const name=source.name;
    let color='#a0b0b9';
    if(/玻璃|幕墙|窗|内墙|阴|百叶|机组|门厅/.test(name))color='#596c7b';
    else if(/楼板|阳台板|竖框|石材|檐口|格栅|金属|边灯/.test(name))color='#b5c2c7';
    else if(/屋面|屋顶|檐|金属|顶棚/.test(name))color='#8799a5';
    if(domain==='street')color='#53616a';
    const key=domain+color+flying;
    if(palette.has(key))return palette.get(key);
    const material=new THREE.ShaderMaterial({side:THREE.DoubleSide,
      defines:{FLYING:flying?1:0},uniforms:{levels,activeSlot,band,tint:{value:new THREE.Color(color)}},
      vertexShader:`
        uniform vec3 band;
        varying vec3 realPoint,nWorld;
        void main(){
          mat4 pose=modelMatrix;
          #ifdef USE_INSTANCING
            pose=pose*instanceMatrix;
          #endif
          vec4 p=pose*vec4(position,1.);
          realPoint=p.xyz;
          nWorld=normalize(transpose(inverse(mat3(pose)))*normal);
          #if FLYING==1
            p.y+=band.z;
          #endif
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,
      fragmentShader:`
        varying vec3 realPoint,nWorld;
        uniform vec3 tint,band;
        uniform float levels[${buildings.length}];
        uniform int activeSlot;
        ${domain==='street'?'int zone(vec3 p){return -1;}':zoneShader(domain==='pier')}
        void main(){
          int slot=zone(realPoint);
          #if FLYING==1
            if(slot!=activeSlot || realPoint.y<band.x || realPoint.y>band.y)discard;
          #else
            if(slot>=0 && realPoint.y>levels[max(slot,0)])discard;
          #endif
          vec3 n=normalize(nWorld);
          float key=max(0.,dot(n,normalize(vec3(-.52,.69,.52))));
          vec3 color=tint*(vec3(.38,.46,.53)+key*vec3(.70,.69,.67)+max(n.y,0.)*.10);
          // A fresh floor catches a cool work light as it settles. Finished
          // façades keep the low value of unlit concrete and glass until power-on.
          float fill=.16;
          #if FLYING==1
            fill=.32+.48*smoothstep(.0,13.,band.z);
          #else
            if(slot>=0 && slot==activeSlot)
              fill+=.18*(1.-smoothstep(0.,12.,abs(realPoint.y-levels[max(slot,0)])));
          #endif
          color*=fill;
          color=mix(color,vec3(.033,.045,.060),.79*smoothstep(450.,2800.,distance(realPoint,cameraPosition)));
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});
    palette.set(key,material);
    return material;
  }
  for(const [groupName,domain] of [['临江玻璃幕墙与商场','tower'],['三峡游客中心及九码头','pier'],['沿江大道万达至国际广场沿街铺装与照明','street']]) {
    night.getObjectByName(groupName).traverseVisible(node=>{
      if(!node.isMesh)return;
      const original=node.material;
      const assign=flying=>Array.isArray(original)?original.map(m=>filmMaterial(m,domain,flying)):filmMaterial(original,domain,flying);
      changes.push({node,original,clay:assign(false)});
      if(domain==='street')return;
      const material=assign(true);
      if(material===hidden||Array.isArray(material)&&material.every(m=>m===hidden))return;
      const overlay=node.clone(false);
      overlay.material=material;overlay.matrixAutoUpdate=false;overlay.matrix.copy(node.matrixWorld);
      overlay.frustumCulled=false;
      air.add(overlay);
      if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
      const box=node.geometry.boundingBox.clone().applyMatrix4(node.matrixWorld);
      moving.push({overlay,domain,box});
    });
  }
  let previousMode=null;
  function setMode(unlit) {
    if(unlit!==previousMode) {
      for(const {node,original,clay} of changes)node.material=unlit?clay:original;
      previousMode=unlit;
    }
    air.visible=caps.visible=unlit&&activeSlot.value>=0;
  }
  function at(t) {
    activeSlot.value=-1;
    buildings.forEach((b,i)=>{
      const u=clamp((t-b.start)/(b.end-b.start),0,1);
      const batch=Math.floor(u*b.bands),phase=u*b.bands-batch;
      const step=(b.top-b.base)/b.bands,low=b.base+batch*step;
      levels.value[i]=u===0?b.base-.12:u===1?1000:low;
      const lid=lids[i];
      if(lid)lid.fixed.visible=lid.flying.visible=false;
      if(t<b.start||t>=b.end)return;
      activeSlot.value=i;
      const high=low+step*smoothstep(phase,0,.39);
      const lift=Math.min(21,step*.65)*(1-smoothstep(phase,.11,1));
      band.value.set(low,high,lift);
      if(lid) {
        lid.fixed.position.y=low-.025;lid.fixed.visible=batch>0;
        lid.flying.position.y=high+lift-.025;lid.flying.visible=phase>.035;
      }
      for(const {overlay,domain,box} of moving) {
        overlay.visible=(domain==='pier')===Boolean(b.pier)&&box.max.x>=b.x0&&box.min.x<=b.x1&&box.max.z>=b.z0&&box.min.z<=b.z1;
      }
    });
  }
  return {at,setMode};
}

export function makeRiverFlight({output,ctx,renderer,night,camera,sky,water,world,composer,bloom,w,h}) {
  const prepared={avenueDistance:6900,avenueFromRiver:true,aerial:true,channel:.31,pavilionShow:false};
  world.update({...prepared,time:0,boatX:2260,dusk:.64},water);
  night.updateMatrixWorld(true);
  const model=construction(night);
  const twilight=new THREE.Color('#404b5c'),nightColor=new THREE.Color('#252331');
  const [on,full]=cues.lights;
  function photograph(unlit) {
    model.setMode(unlit);
    night.updateMatrixWorld();
    water.reflect(camera,true);
    composer.render();
    ctx.drawImage(renderer.domElement,0,0);
  }
  return t=>{
    const power=smoothstep(t,on,full),nearBridge=1-smoothstep(t,2,8);
    const evening=smoothstep(t,3,19.5);
    positionCamera(camera,t);
    model.at(t);
    sky.dusk.value=water.driver.dusk.value=lerp(.17,0,evening);
    sky.aerialNight.value=water.driver.aerialNight.value=lerp(.52,1,evening);
    sky.bridgeEvening.value=.24*nearBridge;
    sky.quayNight.value=lerp(.22,1,evening)*(1-.76*nearBridge);
    sky.railNight.value=sky.yilingRiver.value=0;
    water.driver.clock.value=t;
    night.fog.color.copy(twilight).lerp(nightColor,evening);
    night.fog.density=lerp(.00034,.00023,evening);night.environmentIntensity=.61;
    renderer.toneMappingExposure=lerp(1.11,1.16,power);
    bloom.strength=lerp(.24,.48,power);bloom.threshold=.89;bloom.radius=.52;
    world.update({...prepared,dusk:.64*(1-power),time:t,boatX:2260+2.7*t,bridgeEvening:sky.bridgeEvening.value},water);
    ctx.globalAlpha=1;
    if(power<1)photograph(true);
    if(power>0) {
      ctx.globalAlpha=power;
      photograph(false);
      ctx.globalAlpha=1;
    }
    const first=smoothstep(t,.15,.55)*(1-smoothstep(t,2.05,2.60));
    const last=smoothstep(t,30.25,31.05);
    if(first>0||last>0) {
      ctx.save();ctx.globalAlpha=.93*Math.max(first,last);
      ctx.font='500 '+Math.round(w*.017)+'px "Microsoft YaHei",sans-serif';
      ctx.shadowColor='rgba(0,5,12,.90)';ctx.shadowBlur=w*.003;
      ctx.fillStyle='#f7f3e9';ctx.fillText(first>0?'宜昌 · 夷陵长江大桥':'宜昌 · 一江灯起',w*.052,h*.902);ctx.restore();
    }
    return output.toDataURL('image/jpeg',.94).split(',')[1];
  };
}
