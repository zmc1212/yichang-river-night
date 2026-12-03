import * as THREE from 'three';
import { TAU, batchStatic, beam, box, cylinder, grid, group, lettering, mesh, randomFrom, texture, tube } from './geometry.js';
import { north, south } from './city.js';

export function boatPose(x, time, channel) {
  const z = THREE.MathUtils.lerp(north(x), south(x), channel);
  const ahead = THREE.MathUtils.lerp(north(x+3),south(x+3),channel);
  const before = THREE.MathUtils.lerp(north(x-3),south(x-3),channel);
  const angle = Math.atan2(ahead-before,6);
  return {x, z, angle, y:.22+Math.sin(time*1.27)*.13};
}

function cabinGlass(index) {
  const warm=index!==3&&index!==6;
  const map=texture(144,80,(ctx,w,h)=>{
    const rng=randomFrom(389+index*543);
    const room=ctx.createLinearGradient(0,0,0,h);
    room.addColorStop(0,warm?'#e6c48f':'#5c6c75');
    room.addColorStop(.29,warm?'#b8885b':'#435663');
    room.addColorStop(.65,warm?'#a4764c':'#25313a');
    room.addColorStop(1,warm?'#48332c':'#1b242d');
    ctx.fillStyle=room;
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle=warm?'#f5d5a2':'#83919a';
    ctx.fillRect(8,5,w-16,1.6);
    ctx.fillStyle=warm?'rgba(51,31,24,.52)':'rgba(14,24,31,.58)';
    ctx.fillRect(0,h*.71,w,h*.29);
    for(let i=0;i<3;i++){
      const x=(i+.23+rng()*.38)*w/3, y=h*.62+rng()*9;
      ctx.fillStyle=warm?'#633f32':'#27343c';
      ctx.fillRect(x-3,y-10,10,h*.31);
      ctx.fillStyle=warm?'#a88c72':'#535c60';
      ctx.fillRect(x+12,y+4,15,2.2);
    }
    if(index%2===0){
      const width=23+rng()*38;
      ctx.fillStyle=warm?'rgba(211,174,133,.57)':'rgba(81,93,102,.53)';
      ctx.fillRect(w-width,0,width,h);
      for(let x=w-width;x<w;x+=4){
        ctx.fillStyle='rgba(35,33,30,.19)';
        ctx.fillRect(x,0,1.5,h);
      }
    }
    ctx.fillStyle='rgba(188,205,214,.12)';
    ctx.beginPath();
    ctx.moveTo(0,0);ctx.lineTo(w*.80,0);ctx.lineTo(w*.21,h);ctx.lineTo(0,h);ctx.fill();
    ctx.fillStyle='rgba(37,48,58,.67)';
    ctx.fillRect(w*.49,0,1.7,h);
  });
  return new THREE.MeshStandardMaterial({
    name:'游轮舱窗 '+index,
    color:'#d4d9d4',map,emissiveMap:map,emissive:warm?'#ffe2b8':'#8fb3c9',
    emissiveIntensity:warm?1.32+(index%3)*.18:.19,
    roughness:.32,metalness:.20,side:THREE.DoubleSide,
  });
}

function roundedPlan(a,b,w,stern,bow) {
  const shape=new THREE.Shape();
  shape.moveTo(a+stern,-w);
  shape.lineTo(b-bow,-w);
  shape.quadraticCurveTo(b,-w,b,w*-.24);
  shape.lineTo(b,w*.24);
  shape.quadraticCurveTo(b,w,b-bow,w);
  shape.lineTo(a+stern,w);
  shape.quadraticCurveTo(a,w,a,w*.48);
  shape.lineTo(a,-w*.48);
  shape.quadraticCurveTo(a,-w,a+stern,-w);
  return shape;
}

function deckSlab(parent,outline,y,thickness,material, bevel=.075) {
  const geo=new THREE.ExtrudeGeometry(outline,{depth:thickness,bevelEnabled:bevel>0,bevelSegments:2,
    bevelSize:bevel,bevelThickness:bevel,curveSegments:12});
  geo.rotateX(-Math.PI/2);
  return mesh(parent,geo,material,0,y,0);
}

function liner(parent,plan,material,y,radius,offset=0) {
  const planPoints=plan.getPoints(10);
  const middle=(planPoints[0].x+Math.max(...planPoints.map(p=>p.x)))*.5;
  tube(parent,material,planPoints.map(p=>{
    const nx=p.x-middle, nz=p.y*3.5;
    const length=Math.hypot(nx,nz);
    return [p.x+offset*nx/length,y,-p.y-offset*nz/length];
  }),radius,6);
}

function buildHull(parent,materials) {
  const realSections=[
    [-27.1,.06],[-26.6,2.20],[-25.7,3.46],[-24.4,4.30],[-22.2,4.94],[-18,5.38],
    [-12,5.72],[-4,5.84],[5.7,5.80],[12.4,5.26],[17.5,4.60],[21.5,3.67],
    [24.85,2.41],[26.42,1.42],[27.35,.53],[27.62,.05],
  ].map(pair=>new THREE.Vector2(...pair));
  const side=new THREE.SplineCurve(realSections).getPoints(74);
  const contour=side.concat(side.slice().reverse().map(p=>new THREE.Vector2(p.x,-p.y)));
  const bands=[
    [-1.16,.28,.908,'#132327'],[-.73,.69,.941,'#192b31'],
    [-.16,.86,.972,'#213a3d'],[.32,.92,.980,'#20363b'],
    [.47,.935,.983,'#31454b'],[.70,.955,.987,'#3b575c'],
    [1.09,.977,.993,'#647a7b'],[2.11,.993,.996,'#93a2a0'],
    [2.92,1.0,1.00,'#b3bbb4'],[3.10,1.0,1.00,'#adb6ae'],
  ];
  function at(row,p) {
    const [y,w,length]=bands[row];
    const sheer=.18*Math.pow(Math.abs(p.x)/27.62,3)+.85*Math.pow(Math.max(0,p.x)/27.62,4);
    return [p.x*length,y+sheer*(.30+.70*row/(bands.length-1)),p.y*w];
  }
  const positions=[],uvs=[],colors=[],indices=[];
  for(let row=0;row<bands.length;row++){
    const color=new THREE.Color(bands[row][3]);
    contour.forEach((p,i)=>{
      const [x,y,z]=at(row,p);
      positions.push(x,y,z);
      uvs.push((x+28)/2.7,y/1.65);
      const tone=.92+.081*Math.sin(i*.31+row*.82);
      colors.push(color.r*tone,color.g*tone,color.b*tone);
      if(row){
        const next=(i+1)%contour.length;
        const a=(row-1)*contour.length+i, b=(row-1)*contour.length+next;
        const c=row*contour.length+i, d=row*contour.length+next;
        indices.push(a,c,b,b,c,d);
      }
    });
  }
  const shell=new THREE.BufferGeometry();
  shell.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  shell.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(positions.length),3));
  shell.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  shell.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  shell.setIndex(indices);
  shell.computeVertexNormals();
  mesh(parent,shell,materials.hull);
  const top=contour.map(p=>at(bands.length-1,p));
  const boundary=new THREE.Shape(top.map(([x,,z])=>new THREE.Vector2(x,-z)));
  const deck=new THREE.ShapeGeometry(boundary);
  deck.rotateX(-Math.PI/2);
  const vertices=deck.getAttribute('position');
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i);
    const sheer=.18*Math.pow(Math.abs(x)/27.62,3)+.85*Math.pow(Math.max(0,x)/27.62,4);
    vertices.setY(i,3.10+sheer);
  }
  deck.computeVertexNormals();
  mesh(parent,deck,materials.deck);
  for(const sign of [-1,1]){
    const points=side.map(p=>[p.x,p.y*sign]);
    const rowPath=(row,raise,out)=>points.map(([x,z])=>{
      const [xx,y,zz]=at(row,new THREE.Vector2(x,z));
      return [xx,y+raise,zz+sign*out];
    });
    tube(parent,materials.rub,rowPath(6,.01,.016),.077);
    tube(parent,materials.ice,rowPath(8,.025,.039),.049);
    tube(parent,materials.copper,rowPath(7,.033,.025),.034);
    tube(parent,materials.chrome,rowPath(9,.89,.008),.039);
    tube(parent,materials.chrome,rowPath(9,.52,.009),.024);
    for(const [x,y,z] of rowPath(9,0,0).filter((_,i)=>i%3===1)){
      cylinder(parent,materials.chrome,x,y+.41,z,.027,.037,.82,7);
    }
  }
}

function cabin(parent,level,materials) {
  const {a,b,width,floor,height,bow,stern,steps}=level;
  const outer=roundedPlan(a-.16,b+.26,width+.34,stern,bow+.29);
  const cabinSkin=roundedPlan(a+.11,b-.11,width,stern,bow);
  deckSlab(parent,outer,floor-.16,.16,materials.white);
  deckSlab(parent,cabinSkin,floor,height,materials.glass,0);
  const roof=roundedPlan(a-.03,b+.28,width+.17,stern+.11,bow+.16);
  deckSlab(parent,roof,floor+height,.16,materials.white);
  liner(parent,outer,materials.ice,floor-.084,.047,.123);
  liner(parent,roof,level.number===0?materials.copper:materials.ice,floor+height+.044,.042,.099);
  painterWindows(parent,level,materials);

  const railing=roundedPlan(a-.15,b+.14,width+.26,stern,bow);
  liner(parent,railing,materials.chrome,floor+.89,.034);
  const railingPath=new THREE.CurvePath();
  railing.getPoints(10).slice(1).reduce((previous,next)=>{
    railingPath.add(new THREE.LineCurve(previous,next));
    return next;
  },railing.getPoint(0));
  const spaces=Math.ceil(railingPath.getLength()/1.34);
  for(let i=0;i<spaces;i++){
    const point=railingPath.getPoint(i/spaces);
    cylinder(parent,materials.chrome,point.x,floor+.434,-point.y,.025,.027,.84,7);
  }
  const [stair,side]=steps;
  for(let i=0;i<6;i++){
    box(parent,materials.deck,stair-i*.22,floor+.08+i*.175,side*(width-.41),.24,.135,.72);
  }
}

function painterWindows(parent,level,materials) {
  const {a,b,width,floor,height,bow,stern,number}=level;
  const start=a+stern*.99, end=b-bow*.86, bays=Math.ceil((end-start)/2.24);
  for(const side of [-1,1]){
    for(let i=0;i<bays;i++){
      const x=THREE.MathUtils.lerp(start,end,(i+.5)/bays);
      const thick=(end-start)/bays;
      const surface=materials.windows[(i*5+number*3+Number(side>0))%materials.windows.length];
      const glass=mesh(parent,new THREE.PlaneGeometry(thick-.15,height*.62),surface,
        x,floor+height*.58,side*(width+.017));
      glass.rotation.y=side>0?0:Math.PI;
      box(parent,materials.chrome,x-thick*.5,floor+height*.56,side*(width+.023),.052,height*.72,.061);
      box(parent,materials.panels,x,floor+height*.23,side*(width+.004),thick-.11,height*.115,.043);
    }
    const bridgeWindow=[
      [b-bow*.64,side*(width-.07)],[b-bow*.28,side*(width-.22)],
      [b-bow*.067,side*width*.71],[b-.004,side*width*.25],
    ];
    bridgeWindow.forEach(([x,z],i)=>{
      const tangent=i<bridgeWindow.length-1?bridgeWindow[i+1]:[x,z-side*.77];
      const yaw=-Math.atan2(tangent[1]-z,tangent[0]-x);
      const pane=mesh(parent,new THREE.PlaneGeometry(.99,height*.56),
        number===2?materials.glass:materials.windows[(i+number+1)%materials.windows.length],
        x+.016,floor+height*.57,z+side*.044);
      pane.material.side=THREE.DoubleSide;
      pane.rotation.y=yaw;
    });
  }
}

export function buildBoat(parent, mat) {
  const boat=group(parent,'滨江夜游船');
  const white=mat('游轮舷板与层间饰条','#aebcba',{roughness:.43,metalness:.34});
  const hull=mat('水线以上喷涂船板','#fff',{roughness:.48,metalness:.23,vertexColors:true,side:THREE.DoubleSide});
  const rub=mat('游轮船舷防撞条','#202d31',{roughness:.79});
  const deck=mat('游轮甲板木色','#7a6553',{surface:'wood',roughness:.71,repeat:[2,2]});
  const chrome=mat('甲板护栏','#a5b4b6',{metalness:.53,roughness:.40});
  const glass=mat('深色驾驶舱窗','#33464f',{metalness:.27,roughness:.25,side:THREE.DoubleSide});
  const panels=mat('舱窗下喷涂铝板','#4c6469',{metalness:.31,roughness:.64});
  const windows=Array.from({length:7},(_,i)=>cabinGlass(i));
  const copper=mat('游轮甲板铜色灯线','#e3b477',{emissive:'#f6a952',emissiveIntensity:1.52});
  const ice=mat('游轮层间冷色轮廓灯','#8acad5',{emissive:'#3aabc9',emissiveIntensity:2.30});
  const red=mat('港舷灯','#d4403c',{emissive:'#ff2c27',emissiveIntensity:4.3});
  const green=mat('右舷灯','#408f6e',{emissive:'#42f586',emissiveIntensity:3.0});
  const ring=mat('救生圈橙红织带','#a73e2b',{roughness:.75});
  const canopy=mat('甲板酒红篷布','#a34c36',{surface:'wood',roughness:.92,side:THREE.DoubleSide,
    emissive:'#a83920',emissiveIntensity:.38});
  const materials={white,hull,rub,deck,chrome,glass,panels,windows,copper,ice};
  buildHull(boat,materials);
  const decks=[
    {a:-23.8,b:21.0,width:4.73,floor:3.26,height:1.97,bow:4.9,stern:2.3,steps:[-22.0,1],number:0},
    {a:-22.4,b:19.4,width:4.40,floor:5.55,height:1.92,bow:4.55,stern:2.4,steps:[-20.5,-1],number:1},
    {a:-21.0,b:17.9,width:3.95,floor:7.77,height:1.77,bow:4.38,stern:2.4,steps:[-19.2,1],number:2},
  ];
  for(const level of decks)cabin(boat,level,materials);
  deckSlab(boat,roundedPlan(8.3,15.65,2.79,1.18,2.14),9.67,1.36,glass,.074);
  deckSlab(boat,roundedPlan(7.99,15.98,3.06,1.20,2.20),11.07,.118,white,.085);
  box(boat,red,13.95,10.47,-3.10,.20,.22,.25);
  box(boat,green,13.95,10.47,3.10,.20,.22,.25);
  cylinder(boat,chrome,11.1,12.25,0,.045,.070,2.22,8);
  beam(boat,chrome,[11.10,12.47,-1.32],[11.10,12.47,1.32],.048);
  box(boat,copper,11.10,13.39,0,.14,.18,.14);
  grid(boat,canopy,22,15,(u,v)=>{
    const long=Math.sin(Math.PI*u), cross=Math.sin(Math.PI*v);
    const width=2.96+.51*long;
    return [-19.6+17.4*u,10.19+long*.46+cross*(.43+.77*long)+.15*Math.sin(u*TAU*3)*cross,(v-.5)*width*2];
  },{texture:(_,u,v)=>[u*4,v*2.2]});
  for(const s of [-1,1]){
    const edge=Array.from({length:23},(_,i)=>{
      const u=i/22, q=Math.sin(u*Math.PI);
      return [-19.6+17.4*u,10.19+.46*q,s*(2.96+.51*q)];
    });
    tube(boat,copper,edge,.034);
    for(const x of [-19.0,-14.7,-10.4,-6.1,-2.78])cylinder(boat,chrome,x,9.98,s*2.99,.043,.043,.78,8);
    for(const x of [-20.5,-10.6,6.9,21.7]) {
      const r=x>20?3.55:5.14;
      mesh(boat,new THREE.TorusGeometry(.31,.092,8,24),ring,x,3.93,s*r);
    }
    for(let i=0;i<6;i++) {
      const x=-18.2+i*3.6;
      box(boat,chrome,x,3.82,s*5.1,.19,.14,.27);
      box(boat,rub,x-.28,2.76,s*4.96,.32,.23,.20);
    }
  }
  for (const s of [-1,1]) {
    const sign=lettering(boat,'长江夜游',5.54,8.56,s*4.023,7.0,.55,{glow:.64,backing:'#29404f'});
    sign.rotation.y=s===1?0:Math.PI;
  }
  for(const z of [-1.02,1.02]) {
    cylinder(boat,rub,23.33,4.03,z,.112,.146,.55,8);
    beam(boat,chrome,[22.9,4.26,z],[24.46,4.08,z*.74],.038);
  }
  batchStatic(boat);
  return boat;
}

// All three versions use the same hull, deck outlines and seven cabin interiors.
// Only the lamps and finishes visible in the two photographs differ.
export function harborVessel(template,look) {
  const vessel=template.clone(),rail=look==='rail',cool=look==='cyan'||rail,crossing=look==='crossing';
  const lamps=[],windows=[];
  vessel.name=crossing?'长江三峡1':cool?'九码头青色舷灯游船':'九码头暖色舷灯游船';
  vessel.traverse(node=>{
    if(!node.isMesh)return;
    const original=node.material,name=original.name;
    const window=name.startsWith('游轮舱窗 ');
    const trim=name==='游轮层间冷色轮廓灯'||name==='游轮甲板铜色灯线';
    const plate=name==='游轮舷板与层间饰条',hull=name==='水线以上喷涂船板',canopy=crossing&&name==='甲板酒红篷布';
    if(!window&&!trim&&!plate&&!hull&&!canopy)return;
    const m=node.material=original.clone();
    if(window) {
      const dim=original.emissiveIntensity<.5;
      m.emissive.set(cool?'#80eaff':crossing?'#ffdaa1':'#ffd19e');
      m.emissiveIntensity=dim?(crossing?.91:.21):cool?3.4:crossing?original.emissiveIntensity*1.12:2.85;
      windows[Number(name.slice(-1))]=m;
      // Preserve each original room's curtains and furniture with a different illuminant.
      m.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
          'totalEmissiveRadiance*=dot(texture2D(emissiveMap,vEmissiveMapUv).rgb,vec3(.45,.45,.10));');
      };
    } else if(canopy) {
      m.color.set('#352a32');m.emissiveIntensity=.017;
    } else if(hull) {
      m.color.set(crossing?'#37424b':'#6a858c');
    } else if(plate) {
      m.color.set(crossing?'#3a3737':'#87969c');
      m.emissive.set(cool?'#45cfff':'#ffad61');
      m.emissiveIntensity=crossing?.035:1.18;
    } else {
      m.emissive.set(cool?'#39caff':crossing?'#ffe6b5':'#ffa24e');
      m.emissiveIntensity=crossing?.44:cool?4.65:3.30;
    }
    if(rail) {
      if(window) { m.emissive.set('#ffd4a6');m.emissiveIntensity*=.63; }
      if(plate)m.emissiveIntensity=.23;
      if(trim) { m.emissive.set('#579aff');m.emissiveIntensity=2.35; }
    }
    if(!hull)lamps.push([m,m.emissiveIntensity]);
  });
  if(crossing) {
    // The forward upper salon and the red illuminated nameboard are visible above the three decks.
    const pane=new THREE.PlaneGeometry(.83,.78);
    for(const side of [-1,1]) {
      for(let bay=0;bay<7;bay++) {
        const window=mesh(vessel,pane,windows[bay%3],8.75+bay*.93,10.4,side*2.81);
        window.rotation.y=side>0?0:Math.PI;
      }
    }
    const sign=lettering(vessel,'长江三峡1',-2.1,11.13,3.50,7.62,1.31,
      {glow:2.35,backing:'#5b1017',ink:'#fff2cc'});
    const reverse=sign.clone();
    reverse.position.z=-3.50;reverse.rotation.y=Math.PI;
    vessel.add(reverse);
    lamps.push([sign.material,sign.material.emissiveIntensity]);
  }
  let previous;
  return {vessel,setDusk(dusk){
    if(previous===dusk)return;
    for(const [mat,energy] of lamps)mat.emissiveIntensity=energy*(1-.88*dusk);
    previous=dusk;
  }};
}
