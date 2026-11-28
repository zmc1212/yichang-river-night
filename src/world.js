import * as THREE from 'three';
import { buildBridgeStructure } from './bridge-structure.js';
import { buildCity, north, pathY, park, road } from './city.js';
import { buildPavilion } from './pavilion.js';
import { buildBoat, boatPose } from './boat.js';
import { batchStatic, beam, box, cylinder, group, instances, mesh, randomFrom, texture } from './geometry.js';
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
    pavers:{map:maps.pavers,normalMap:maps.paversNormal,roughnessMap:maps.paversRoughness,
      normalScale:new THREE.Vector2(.47,.47)},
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
    const surfaceOptions=scanned[kind]??(map?{map,bumpMap:map,bumpScale:kind==='wood'?.025:.038}:{});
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
  const material=(color,options={})=>mat(color+JSON.stringify(options),color,options);
  const api={
    group:bridge,
    DECK:24, rnd, font:(size,weight)=>`${weight} ${size}px "Microsoft YaHei",sans-serif`,
    glow:[],noInk:[],emissives:[],nightVisible:[],
    mesh:(geo,ma,x,y,z)=>mesh(bridge,geo,ma,x,y,z),
    box:(w,h,d,x,y,z,ma)=>box(bridge,ma,x,y,z,w,h,d),
    cyl:(r1,r2,h,x,y,z,ma,n)=>cylinder(bridge,ma,x,y,z,r1,r2,h,n),
    plane:(w,h,x,y,z,ma,ry=0)=>{
      const node=mesh(bridge,new THREE.PlaneGeometry(w,h),ma,x,y,z);
      node.rotation.y=ry;
      return node;
    },
    beam:(a,b,w,d,ma)=>beam(bridge,ma,a,b,w,d),
    prismX:(x0,x1,zy,ma)=>{
      const shape=new THREE.Shape(zy.map(([z,y])=>new THREE.Vector2(-z,y)));
      const geo=new THREE.ExtrudeGeometry(shape,{depth:x1-x0,bevelEnabled:false,curveSegments:1});
      geo.rotateY(Math.PI/2);
      return mesh(bridge,geo,ma,x0);
    },
    texture, material,
    customMaterial:options=>new THREE.MeshStandardMaterial({...options,roughness:.87}),
    emitting:(color,value)=>mat(`bridge lamp ${color} ${value}`,color,{
      emissive:color,emissiveIntensity:value*1.1,
    }),
    instance:(geo,ma,items)=>instances(bridge,geo,ma,items),
  };
  const info=buildBridgeStructure(api);
  info.towerMaterial.color.set('#a4b1bd');
  info.towerMaterial.emissive.set('#6a8d9c');
  info.towerMaterial.emissiveIntensity=.43;
  info.cableMaterial.color.set('#8aadb8');
  info.cableMaterial.emissive.set('#79b6d2');
  info.cableMaterial.emissiveIntensity=.79;
  const deckRed=mat('桥面红色泛光','#d14139',{emissive:'#ff3727',emissiveIntensity:1.46});
  const lowerIce=mat('桥墩蓝绿近水光','#619cb4',{emissive:'#39a6d1',emissiveIntensity:.82});
  for(const side of [-1,1]){
    for(let x=-462;x<462;x+=34){
      const length=Math.min(34,462-x);
      box(bridge,deckRed,x+length/2,22.96,side*10.61,length-.14,.28,.19);
    }
    for(const x of [-348,0,348]) box(bridge,lowerIce,x,3.6,side*5.77,9.6,6.7,.26);
  }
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
  const dummy=new THREE.Object3D();
  return time=>{
    for(let i=0;i<count;i++){
      const item=bodies[i], lane=i%4;
      const [x,y,z,yaw]=roadPose(item.t,time,lane,i);
      dummy.rotation.y=yaw;
      for(let j=0;j<all.length;j++){
        const dx=j===2?item.length*.503:j===3?-item.length*.503:0;
        const dy=j===0?item.height*.40:j===1?item.height*.81:item.height*.43;
        dummy.position.set(x+dx*Math.cos(yaw),y+dy,z-dx*Math.sin(yaw));
        dummy.scale.set(...[bodies,glazing,headlights,tail][j][i].scale);
        dummy.updateMatrix();
        all[j].setMatrixAt(i,dummy.matrix);
      }
    }
    for(const node of all)node.instanceMatrix.needsUpdate=true;
  };
}

function walkers(parent, mat) {
  const palette=['#5f4c43','#5e6369','#8b6f5c','#384b51','#858681','#394252','#815047'];
  const dark=mat('散步行人长裤','#373a43');
  const skin=mat('散步行人面色','#a9826d');
  const people=[];
  for(let i=0;i<30;i++){
    const person=group(parent,'滨江行人');
    const top=mat(palette[i%palette.length],palette[i%palette.length]);
    const h=.86+(i%13)*.014;
    person.scale.setScalar(h);
    box(person,top,0,1.16,0,.28,.53,.42);
    mesh(person,new THREE.SphereGeometry(.13,8,6),skin,.015,1.55,0);
    mesh(person,new THREE.SphereGeometry(.118,8,5),dark,-.02,1.61,0);
    const legs=[], arms=[];
    for(const side of [-1,1]){
      const thigh=group(person,'');thigh.position.set(0,.83,side*.11);
      box(thigh,dark,0,-.27,0,.133,.58,.149);
      box(thigh,dark,.036,-.62,0,.20,.11,.143);
      legs.push(thigh);
      const arm=group(person,'');arm.position.set(0,1.38,side*.245);
      box(arm,top,0,-.145,0,.13,.32,.13);
      box(arm,skin,0,-.36,0,.094,.15,.108);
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
        legs[i].rotation.z=i===0?stride:-stride;
        arms[i].rotation.z=i===0?-stride*.73:stride*.73;
      }
    }
  };
}

export function makeWorld(scene, maps) {
  const mat=materials(maps);
  const ambient=new THREE.HemisphereLight('#9baccc','#786352',1.06);
  const moon=new THREE.DirectionalLight('#b0bcd2',1.21);
  moon.position.set(-120,125,110);
  scene.add(ambient,moon);
  const city=group(scene,'宜昌北岸与点军山体');
  const breeze=buildCity(city,mat,maps);
  const pavilion=group(scene,'镇江阁');
  pavilion.position.set(-3,pathY,7);
  pavilion.rotation.y=Math.PI-.48;
  buildPavilion(pavilion,mat);
  batchStatic(pavilion);
  const floodlights = [
    [-13,14,22,184],[-8,13,-4,94],[13,16,14,133],[10,22,24,193],[-1,24,-12,145],
  ];
  for (const [x,y,z,intensity] of floodlights) {
    const light=new THREE.PointLight('#ffb275',intensity,35,2);
    light.position.set(x,y,z);
    scene.add(light);
  }

  const {bridge,info}=bridgeModel(scene,mat);
  const bridgeCars=group(bridge,'过桥车流');
  const animateBridge=addTraffic(bridgeCars,mat,46,(t,time,lane)=>{
    const sign=lane<2?-1:1;
    const travel=THREE.MathUtils.euclideanModulo(t*1640+sign*time*15.8,1640)-820;
    return [travel,info.deckHeightAt(travel),sign*(3.44+(lane%2)*3.63),sign<0?Math.PI:0];
  });
  const animateStreet=addTraffic(scene,mat,86,(t,time,lane,i)=>{
    const sign=lane<2?-1:1;
    const x=THREE.MathUtils.euclideanModulo(t*5980+sign*time*(8.8+((i%9)*.33)),5980)-1270;
    return [x,pathY-.08,road(x)+sign*(3.1+(lane%2)*4.0),-Math.atan2(road(x+2)-road(x-2),4)+(sign<0?Math.PI:0)];
  });
  const animatePeople=walkers(scene,mat);
  const boat=buildBoat(scene,mat);
  const beacon=group(scene,'航道浮标');
  for(const x of [425,1048,2370,2530,3150]){
    const z=north(x)+85;
    cylinder(beacon,mat('浮标红色漆','#6e2824'),x,.39,z,.34,.51,.82,8);
    box(beacon,mat('航标灯','#c23e2e',{emissive:'#ff6038',emissiveIntensity:3.0}),x,.92,z,.13,.21,.13);
  }

  function update({time, boatX, channel, dusk}, river) {
    const pose=boatPose(boatX,time,channel);
    boat.position.set(pose.x,pose.y,pose.z);
    boat.rotation.set(.016*Math.sin(time*.74),-pose.angle,.008*Math.sin(time*1.14));
    river.driver.boat.value.set(pose.x,pose.z,Math.cos(pose.angle),Math.sin(pose.angle));
    animateBridge(time);
    animateStreet(time);
    animatePeople(time);
    breeze.value=time;
    ambient.intensity=1.03+dusk*.65;
    moon.intensity=1.13+dusk*.68;
  }
  return {update, boat, info};
}
