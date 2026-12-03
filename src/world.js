import * as THREE from 'three';
import { buildBridgeStructure } from './bridge-structure.js';
import { buildAvenue } from './avenue.js';
import { coreStart,coreEnd } from './avenue-layout.js';
import { buildCity, north, pathY, park, road } from './city.js';
import { buildPavilion } from './pavilion.js';
import { buildBoat, boatPose, harborVessel } from './boat.js';
import { batchStatic, beam, box, cylinder, fixLocalTransforms, group, instances, mesh, randomFrom, texture } from './geometry.js';
import map from './map.json';

function surface(kind) {
  return texture(512,512,(c,w,h)=>{
    const rnd=randomFrom(93+kind.length*180);
    c.fillStyle=kind==='wood'?'#9b8c79':'#92918b';
    c.fillRect(0,0,w,h);
    for(let i=0;i<27100;i++) {
      c.fillStyle=i%3?'rgba(225,208,194,.055)':'rgba(22,27,29,.105)';
      c.fillRect(rnd()*w,rnd()*h,kind==='wood'?6+rnd()*36:.6+rnd()*4,.5+rnd()*2.4);
    }
    if(kind==='tile'||kind==='revetment') {
      for(let y=0;y<h;y+=102.4)for(let x=-128;x<w;x+=128){
        const shift=(Math.round(y/102.4)%2)*64;
        c.fillStyle=rnd()>.5?'rgba(198,192,173,.13)':'rgba(48,45,45,.10)';
        c.fillRect(x+shift+1,y+1,125,99.7);
        c.strokeStyle='rgba(35,37,40,.45)';
        c.strokeRect(x+shift,y,127,101.3);
        c.fillStyle='rgba(234,230,216,.37)';
        c.fillRect(x+shift+2,y+1,124,1);
        if(kind==='revetment') {
          c.fillStyle='rgba(27,30,26,.22)';
          c.fillRect(x+shift,y+4,3,92);
        }
      }
    }
    if(kind==='rock') for(let i=0;i<260;i++){
      const x=rnd()*w,y=rnd()*h,r=3+rnd()*27;
      const tone=c.createRadialGradient(x,y,0,x,y,r);
      tone.addColorStop(0,i%3?'rgba(182,181,166,.24)':'rgba(31,34,30,.27)');
      tone.addColorStop(1,'rgba(129,129,119,0)');
      c.fillStyle=tone;c.fillRect(x-r,y-r,r*2,r*2);
    }
  });
}

function materials(maps) {
  const cache = new Map(), textures = new Map();
  const scanned={
    ashlar:{map:maps.stone,normalMap:maps.stoneNormal,normalScale:new THREE.Vector2(.57,.57)},
    riverStone:{map:maps.revetment,normalMap:maps.revetmentNormal,roughnessMap:maps.revetmentRoughness,
      normalScale:new THREE.Vector2(.79,.79)},
    asphalt:{map:maps.asphalt,normalMap:maps.asphaltNormal,roughnessMap:maps.asphaltRoughness,
      normalScale:new THREE.Vector2(.39,.39)},
    pavers:{map:maps.pavers,normalMap:maps.paversNormal,roughnessMap:maps.paversRoughness,
      normalScale:new THREE.Vector2(.47,.47)},
    concrete:{map:maps.concrete,normalMap:maps.concreteNormal,roughnessMap:maps.concreteRoughness,
      normalScale:new THREE.Vector2(.56,.56)},
    tile:{map:maps.tile,normalMap:maps.tileNormal,roughnessMap:maps.tileRoughness,
      normalScale:new THREE.Vector2(.62,.62)},
    wood:{map:maps.wood,normalMap:maps.woodNormal,roughnessMap:maps.woodRoughness,
      normalScale:new THREE.Vector2(.48,.48)},
    grass:{map:maps.grass,normalMap:maps.grassNormal,normalScale:new THREE.Vector2(.43,.43)},
  };
  return function mat(key,color,options={}) {
    if (cache.has(key)) return cache.get(key);
    const { surface: kind, repeat, meters, normal, ...standard }=options;
    if(kind&&!scanned[kind]&&!textures.has(kind)) {
      const map=surface(kind);
      map.wrapS=map.wrapT=THREE.RepeatWrapping;
      textures.set(kind,map);
    }
    let map=kind?textures.get(kind):undefined;
    if(map&&repeat) {
      map=map.clone();
      map.repeat.set(...repeat);
      map.needsUpdate=true;
    }
    const surfaceOptions=scanned[kind]?{...scanned[kind]}:(map?{map,bumpMap:map,bumpScale:.038}:{});
    if (scanned[kind]&&repeat) for (const channel of ['map','normalMap','roughnessMap']) {
      if(!surfaceOptions[channel])continue;
      const texture=surfaceOptions[channel].clone();
      texture.repeat.set(...repeat);
      texture.needsUpdate=true;
      surfaceOptions[channel]=texture;
    }
    const result=new THREE.MeshStandardMaterial({color,roughness:.80,...surfaceOptions,...standard});
    result.name=key;
    cache.set(key,result);
    return result;
  };
}

function bridgeModel(scene, mat) {
  const bridge=group(scene,'夷陵长江大桥');
  const [center,angle]=map.bridge;
  bridge.position.set(center[0],0,center[1]);
  bridge.rotation.y=angle;
  const rnd=n=>{const a=Math.sin(n*127.1+19.71)*43758.5453;return a-Math.floor(a);};
  const material=(color,options={})=>mat(`bridge ${color} ${JSON.stringify(options)}`,color,options);
  const api={
    rnd,font:(size,weight)=>`${weight} ${size}px "Microsoft YaHei",sans-serif`,
    mesh:(geo,ma,x,y,z)=>mesh(bridge,geo,ma,x,y,z),
    box:(w,h,d,x,y,z,ma)=>box(bridge,ma,x,y,z,w,h,d),
    cyl:(r1,r2,h,x,y,z,ma,n)=>cylinder(bridge,ma,x,y,z,r1,r2,h,n),
    plane:(w,h,x,y,z,ma,ry=0)=>{
      const node=mesh(bridge,new THREE.PlaneGeometry(w,h),ma,x,y,z);
      node.rotation.y=ry;
      return node;
    },
    beam:(a,b,w,d,ma)=>beam(bridge,ma,a,b,w,d),
    texture, material,
    customMaterial:options=>new THREE.MeshStandardMaterial({roughness:.87,...options}),
    emitting:(color,value)=>mat(`bridge lamp ${color} ${value}`,color,{
      emissive:color,emissiveIntensity:value*1.1,
    }),
    instance:(geo,ma,items)=>instances(bridge,geo,ma,items),
  };
  const info=buildBridgeStructure(api);
  batchStatic(bridge);
  return {bridge,info};
}

function addTraffic(parent, mat, count, roadPose) {
  const rnd=randomFrom(216);
  const bodies=[], glazing=[], headlights=[], tail=[];
  const palette=['#b9bdbe','#333f4d','#776f62','#a79281','#434a58','#684240','#989290'];
  for(let i=0;i<count;i++){
    const t=i/count, width=(i%14===0?2.55:1.83)+rnd()*.19;
    const length=i%14===0?10.7:4.26+rnd()*.75;
    const height=i%14===0?2.90:1.27+rnd()*.34;
    bodies.push({pos:[0,0,0],scale:[length,height*.64,width],color:new THREE.Color(palette[i%7]),t,width,length,height});
    glazing.push({pos:[0,0,0],scale:[length*(height>2?.85:.58),height*.43,width*.91]});
    headlights.push({pos:[0,0,0],scale:[.046,.12,width*.82]});
    tail.push({pos:[0,0,0],scale:[.048,.14,width*.81]});
  }
  const geom=new THREE.BoxGeometry();
  const all=[
    instances(parent,geom,mat('街道车身','#fff',{roughness:.53,metalness:.20}),bodies),
    instances(parent,geom,mat('街道车窗','#2c4252',{roughness:.39}),glazing),
    instances(parent,geom,mat('车头灯','#fff3d9',{emissive:'#ffd6a7',emissiveIntensity:2.4}),headlights),
    instances(parent,geom,mat('车尾灯','#c62924',{emissive:'#ff3025',emissiveIntensity:2.0}),tail),
  ];
  all.forEach(node=>{node.frustumCulled=false;node.instanceMatrix.setUsage(THREE.DynamicDrawUsage);});
  const partScales=[bodies,glazing,headlights,tail].map(items=>items.map(item=>new THREE.Vector3(...item.scale)));
  const rotation=new THREE.Matrix4(), transform=new THREE.Matrix4();
  let previousTime;
  return time=>{
    if(time===previousTime) return;
    previousTime=time;
    for(let i=0;i<count;i++){
      const item=bodies[i], lane=i%4;
      const [x,y,z,yaw]=roadPose(item.t,time,lane,i);
      rotation.makeRotationY(yaw);
      const cosine=rotation.elements[0], sine=rotation.elements[8];
      for(let j=0;j<all.length;j++){
        const dx=j===2?item.length*.503:j===3?-item.length*.503:0;
        const dy=j===0?item.height*.40:j===1?item.height*.81:item.height*.43;
        transform.copy(rotation).scale(partScales[j][i]).setPosition(x+dx*cosine,y+dy,z-dx*sine);
        all[j].setMatrixAt(i,transform);
      }
    }
    for(const node of all)node.instanceMatrix.needsUpdate=true;
  };
}

function walkers(parent, mat) {
  const palette=['#5f4c43','#5e6369','#8b6f5c','#384b51','#858681','#394252','#815047'];
  const dark=mat('散步行人长裤','#373a43');
  const skin=mat('散步行人面色','#a9826d');
  const soles=mat('散步行人鞋面','#292c31');
  const torso=new THREE.SphereGeometry(1,12,9);
  const head=new THREE.SphereGeometry(1,12,9);
  const upperLeg=new THREE.CylinderGeometry(.057,.085,.405,9);
  const lowerLeg=new THREE.CylinderGeometry(.048,.063,.398,9);
  const upperArm=new THREE.CylinderGeometry(.048,.070,.305,9);
  const lowerArm=new THREE.CylinderGeometry(.042,.053,.246,9);
  const people=[];
  for(let i=0;i<30;i++){
    const person=group(parent,'滨江行人');
    const top=mat(palette[i%palette.length],palette[i%palette.length]);
    const h=.86+(i%13)*.014;
    person.scale.setScalar(h);
    mesh(person,torso,top,0,1.12,0).scale.set(.151,.315,.209);
    cylinder(person,skin,.019,1.429,0,.051,.061,.13,9);
    mesh(person,head,skin,.032,1.56,0).scale.set(.106,.136,.104);
    mesh(person,head,dark,-.006,1.606,0).scale.set(.109,.105,.108);
    mesh(person,torso,dark,0,.858,0).scale.set(.124,.148,.171);
    const legs=[], arms=[];
    for(const side of [-1,1]){
      const thigh=group(person,'');thigh.position.set(0,.853,side*.095);
      mesh(thigh,upperLeg,dark,0,-.18,0);
      const shin=group(thigh,'');shin.position.set(0,-.38,0);
      mesh(shin,lowerLeg,dark,0,-.191,0);
      mesh(shin,torso,soles,.053,-.433,0).scale.set(.136,.047,.066);
      legs.push({thigh,shin});
      const arm=group(person,'');arm.position.set(.013,1.366,side*.199);
      mesh(arm,upperArm,top,0,-.106,side*.013);
      mesh(arm,lowerArm,top,.039,-.351,side*.024).rotation.z=.19;
      mesh(arm,head,skin,.075,-.49,side*.023).scale.set(.044,.075,.047);
      arms.push(arm);
    }
    const origin=i<18?-106+i*17.7:2422+(i-18)*13.5;
    people.push({person,origin,legs,arms,direction:i%2?1:-1,phase:i*9.71});
  }
  return time=>{
    for(const {person,origin,legs,arms,direction,phase} of people){
      // Back-and-forth schedules keep each walker on the same piece of path.
      const x=origin+Math.sin(time*.061+phase)*20*direction;
      const facing=Math.cos(time*.061+phase)*direction>=0?1:-1;
      person.position.set(x,pathY+.064+Math.abs(Math.sin(time*4.75+phase))*.051,park(x)+(Math.sin(phase)*1.28)-.3);
      person.rotation.y=-Math.atan2(park(x+1)-park(x-1),2)+(facing<0?Math.PI:0);
      const stride=Math.sin(time*5.1+phase)*.36;
      for(let i=0;i<2;i++){
        const step=i===0?stride:-stride;
        legs[i].thigh.rotation.z=step;
        legs[i].shin.rotation.z=Math.max(0,-step)*.64;
        arms[i].rotation.z=-step*.68;
      }
    }
  };
}

// WebGL specializes standard materials for the number of lights and shadow maps.
// Keep that count fixed while switching stops, using each lamp's original cone and color.
function prepareTourLights(scene, renderer) {
  const budget=10, lamps=[], shadows=[], fillers=[];
  const position=new THREE.Vector3();
  const lastEye=new THREE.Vector3(Infinity,Infinity,Infinity);
  let lastDistance,lastDusk,lastShow;
  function visible(node) {
    for(let p=node;p;p=p.parent) if(!p.visible) return false;
    return true;
  }
  scene.traverse(node=>{
    if(!node.isSpotLight)return;
    if(node.castShadow) shadows.push({light:node,parent:node.parent,intensity:node.intensity,baked:false,pending:false});
    else lamps.push({light:node,weight:0});
  });
  for(const {light} of shadows) scene.attach(light);
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
    for(const entry of shadows) entry.baked=entry.pending=false;
  });
  for(let i=0;i<budget;i++) {
    const fill=new THREE.SpotLight(0x000000,0);
    scene.add(fill,fill.target);
    fillers.push(fill);
  }
  return (eye,distance,dusk,show)=>{
    if(!lastEye.equals(eye)||distance!==lastDistance||dusk!==lastDusk||show!==lastShow) {
      for(const entry of lamps) {
        const light=entry.light;
        light.layers.disable(0);
        entry.weight=visible(light)?light.intensity/(1+position.setFromMatrixPosition(light.matrixWorld).distanceToSquared(eye)):0;
      }
      lamps.sort((a,b)=>b.weight-a.weight||a.light.id-b.light.id);
      for(let i=0;i<budget;i++) {
        const selected=lamps[i]?.weight>0;
        if(selected) lamps[i].light.layers.enable(0);
        fillers[i].visible=!selected;
      }
      lastEye.copy(eye);
      lastDistance=distance;lastDusk=dusk;lastShow=show;
    }
    // A preparation-only call hasn't drawn the shadow yet. Cache it only after
    // Three has consumed the dirty flag with the actual park geometry visible.
    const rendered=!renderer.shadowMap.needsUpdate;
    for(const entry of shadows) {
      const active=visible(entry.parent);
      entry.light.intensity=active?entry.intensity:0;
      if(entry.pending&&rendered) entry.baked=true;
      entry.pending=active&&!entry.baked;
      if(entry.pending) renderer.shadowMap.needsUpdate=true;
    }
  };
}

export async function makeWorld(scene, maps, interactiveRenderer, skyEvening, checkpoint=()=>{}) {
  const mat=materials(maps);
  const ambient=new THREE.HemisphereLight('#9baccc','#786352',1.06);
  const moon=new THREE.DirectionalLight('#b0bcd2',1.21);
  moon.position.set(-120,125,110);
  scene.add(ambient,moon);
  const centre=group(scene,'宜昌主城夜游');
  let avenue;
  const aerialNight={value:0};
  const roadNight={value:1};
  const city=group(centre,'宜昌两岸与磨基山');
  const {breeze,setDusk,setShoreView,centralPark,terrainSurface}=await buildCity(city,mat,maps,checkpoint,roadNight,skyEvening);
  await checkpoint(4,'搭建镇江阁与夷陵长江大桥');
  const pavilion=group(centre,'镇江阁');
  pavilion.position.set(-3,pathY,7);
  pavilion.rotation.y=Math.PI-.48;
  const lightPavilion=buildPavilion(pavilion,mat);
  batchStatic(pavilion);
  pavilion.traverse(node=>{
    if(!node.isMesh||node.material.transparent)return;
    node.castShadow=node.material.emissiveIntensity<1.5;
    node.receiveShadow=true;
  });
  const wash = [
    {position:[21,11.6,29],target:[1.8,23,4.5],color:'#ffd194',intensity:690},
    {position:[-24,14.6,25],target:[-4,25,6.3],color:'#ffb879',intensity:725},
    {position:[1.9,13,-11],target:[1,25.5,-1],color:'#ffc797',intensity:436},
    {position:[27,24,2],target:[4,24.5,5],color:'#ffdbb0',intensity:325},
  ];
  const pavilionSpots=wash.map(({position,target,color,intensity})=>{
    const light=new THREE.SpotLight(color,intensity,50,.65,.83,2);
    light.position.set(...position);
    light.target.position.set(...target);
    scene.add(light,light.target);
    return light;
  });

  const {bridge,info}=bridgeModel(centre,mat);
  const bridgeCars=group(bridge,'过桥车流');
  const animateBridge=addTraffic(bridgeCars,mat,46,(t,time,lane)=>{
    const sign=lane<2?-1:1;
    const travel=THREE.MathUtils.euclideanModulo(t*1640+sign*time*15.8,1640)-820;
    const z=sign*(3.44+(lane%2)*3.63);
    return [travel,info.deckHeightAt(travel,z)+.034,z,sign<0?Math.PI:0];
  });
  const animateStreet=addTraffic(centre,mat,86,(t,time,lane,i)=>{
    const sign=lane<2?-1:1;
    const x=THREE.MathUtils.euclideanModulo(t*5980+sign*time*(8.8+((i%9)*.33)),5980)-1270;
    return [x,pathY-.08,road(x)+sign*(3.1+(lane%2)*4.0),-Math.atan2(road(x+2)-road(x-2),4)+(sign<0?Math.PI:0)];
  });
  await checkpoint(5,'布置游船和街道车流');
  const animatePeople=walkers(centre,mat);
  const boat=buildBoat(centre,mat);
  const coolMooring=harborVessel(boat,'cyan'),warmMooring=harborVessel(boat,'amber');
  for(const [vessel,x,setback,direction,scale] of [
    [coolMooring.vessel,3383,42,0,1.04],[coolMooring.vessel.clone(),3484,43,Math.PI,1.19],
    [warmMooring.vessel,3553,41,0,.86],
  ]) {
    city.add(vessel);
    vessel.position.set(x,.13,north(x)+setback);
    vessel.rotation.y=direction-Math.atan2(north(x+22)-north(x-22),44);
    vessel.scale.set(scale,scale*.94,scale*.93);
  }
  const beacon=group(centre,'航道浮标');
  for(const x of [425,1048,2370,2530,3150]){
    const z=north(x)+85;
    cylinder(beacon,mat('浮标红色漆','#6e2824'),x,.39,z,.34,.51,.82,8);
    box(beacon,mat('航标灯','#c23e2e',{emissive:'#ff6038',emissiveIntensity:3.0}),x,.92,z,.13,.21,.13);
  }

  // Interactive visitors can jump from the landing page to any avenue stop.
  // Construct that geometry once while the opening view is being prepared.
  if(interactiveRenderer) {
    await checkpoint(6,'连接沿江大道十二站');
    avenue=buildAvenue(scene,mat,maps,addTraffic,aerialNight,roadNight,boat);
    avenue.root.visible=false;
    centre.matrixAutoUpdate=false;
    for(const fixed of [city,bridge,pavilion]) fixLocalTransforms(fixed);
  }
  const selectLights=interactiveRenderer?prepareTourLights(scene,interactiveRenderer):null;
  const bridgeHillColors=new THREE.Vector3();
  function update({time, boatX, channel, dusk, mojiColors, pavilionShow, pavilionTime, avenueDistance, aerial=false,
    avenueFromRiver=false,bridgeEvening=false,yilingRiver=0,pavilionNight=0}, river) {
    const touring=avenueDistance!==undefined;
    const alongWater=touring&&(aerial||avenueFromRiver);
    if(touring&&!avenue)avenue=buildAvenue(scene,mat,maps,addTraffic,aerialNight,roadNight,boat);
    aerialNight.value=aerial?(1-dusk)*(1-bridgeEvening):0;
    const bridgeNight=Math.max(bridgeEvening,.80*yilingRiver)*(1-dusk);
    roadNight.value=1-.91*dusk-.54*bridgeNight;
    let cruiseWake;
    if(avenue) {
      const entering=touring&&!avenue.root.visible;
      avenue.root.visible=touring;
      if(touring)cruiseWake=avenue.update(avenueDistance,dusk,time,alongWater,aerial,entering);
    }
    // Both river cameras can see adjacent districts beyond the current stop.
    centre.visible=!touring||alongWater||(avenueDistance>1100&&avenueDistance<9650);
    centralPark.visible=!touring||alongWater||(avenueDistance>coreStart-55&&avenueDistance<coreEnd+55);
    terrainSurface.visible=!alongWater;
    setShoreView(touring,pavilionNight*(1-dusk));
    const pose=boatPose(boatX,time,channel);
    boat.position.set(pose.x,pose.y,pose.z);
    boat.rotation.set(.016*Math.sin(time*.74),-pose.angle,.008*Math.sin(time*1.14));
    if(cruiseWake) {
      river.driver.boat.value.copy(cruiseWake.pose);
      river.driver.wakeScale.value.copy(cruiseWake.scale);
    } else {
      river.driver.boat.value.set(pose.x,pose.z,Math.cos(pose.angle),Math.sin(pose.angle));
      river.driver.wakeScale.value.set(1,1);
    }
    if(centre.visible) {
      animateBridge(time);
      animateStreet(time);
      animatePeople(time);
    }
    lightPavilion(dusk,pavilionShow,pavilionTime,pavilionNight);
    pavilionSpots.forEach((light,i)=>{
      light.intensity=wash[i].intensity*(1-.86*dusk)*(pavilionShow?.73:1);
    });
    const wharfLook=touring?THREE.MathUtils.smoothstep(avenueDistance,6295,6680)*(1-THREE.MathUtils.smoothstep(avenueDistance,6680,6900)):0;
    coolMooring.setDusk(dusk);
    warmMooring.setDusk(dusk);
    bridgeHillColors.z=yilingRiver;
    setDusk(dusk,time,mojiColors??bridgeHillColors,wharfLook);
    info.setDusk(dusk,bridgeEvening,yilingRiver);
    breeze.value=time;
    ambient.intensity=1.13+dusk*.59-aerialNight.value*.16-.61*bridgeNight;
    moon.intensity=1.05+dusk*.76-aerialNight.value*.39-.73*bridgeNight;
  }
  return {update, selectLights, boat, info};
}
