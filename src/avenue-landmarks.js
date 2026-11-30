import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, group, lettering, mesh, orb, randomFrom, texture } from './geometry.js';
import { avenueSection } from './avenue-layout.js';
import {craneSite} from './zhongnan-layout.js';
import data from './avenue.json';

function archedOpening(parent,mat,x,y,z,width,height) {
  const r=width*.5;
  const outline=new THREE.Shape().moveTo(-r,0).lineTo(r,0).lineTo(r,height-r)
    .absarc(0,height-r,r,0,Math.PI,false).closePath();
  return mesh(parent,new THREE.ShapeGeometry(outline,12),mat,x,y,z);
}

function site(parent,id,name,distance) {
  const node=group(parent,name),[x,z]=data.marks[id],s=avenueSection(distance);
  node.position.set(x,9.48,z);
  node.rotation.y=-Math.atan2(s.tz,s.tx);
  return node;
}

function towerBrick() {
  const map=texture(512,512,(c,w,h)=>{
    const rnd=randomFrom(413);c.fillStyle='#6e695d';c.fillRect(0,0,w,h);
    for(let row=0;row<16;row++)for(let col=-1;col<9;col++) {
      const tone=Math.floor(120+rnd()*44),x=col*64+(row%2)*32,y=row*32;
      c.fillStyle=`rgb(${tone+12},${tone+4},${tone-7})`;c.fillRect(x+1,y+1,62,30);
      c.fillStyle='rgba(214,205,180,.35)';c.fillRect(x+2,y+2,60,1);
    }
    for(let i=0;i<9800;i++) {
      c.fillStyle=i%3?'rgba(85,77,63,.14)':'rgba(216,210,193,.23)';
      c.fillRect(rnd()*w,rnd()*h,.8+rnd()*2.2,.7+rnd()*1.2);
    }
  });
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  return new THREE.MeshStandardMaterial({map,color:'#c6bba7',roughness:.93,emissiveMap:map,emissive:'#513a26',emissiveIntensity:.32});
}

function naturalTower(parent,m) {
  const tower=site(parent,1058306288,'天然塔 · 八棱七层砖塔',9609);
  box(tower,m.pavers,0,.065,0,33,.14,41);
  for(let j=0;j<5;j++) box(tower,m.lime,0,.11+j*.16,14.6-j*.40,8.6,.24,1.05);
  box(tower,m.stone,0,.39,-.8,21,.80,25);
  const oct=(material,y,top,bottom,height)=>{
    const node=cylinder(tower,material,0,y,0,top,bottom,height,8);
    node.rotation.y=Math.PI/8;
    if(material===m.brick) {
      const uv=node.geometry.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*bottom*2*Math.PI/3.35,uv.getY(i)*height/2.25);
    }
  };
  oct(m.lime,1.27,7.18,7.40,.95);
  let base=1.74;
  // The seven diminishing sections, staggered openings and the finial follow the municipal survey.
  const levels=[7.35,6.48,5.88,5.43,4.96,4.49,3.68];
  for(const [i,h] of levels.entries()) {
    const radius=6.70-i*.49;
    oct(m.brick,base+(h-.65)*.5,radius-.19,radius,h-.65);
    for(let j=0;j<3;j++) oct(j===1?m.lime:m.ledge,base+h-1.05+j*.19,radius+.20+j*.10,radius+.12,.20);
    oct(m.tile,base+h-.34,radius-.16,radius+.71,.67);
    oct(m.lime,base+h-.70,radius+.71,radius+.67,.09);
    for(let side=0;side<8;side++){
      const face=group(tower,'砖塔立面');
      face.rotation.y=side*Math.PI/4;
      const front=radius*Math.cos(Math.PI/8);
      if(i===0?side===0:side%2===i%2) {
        const w=i===0?2.16:1.33-i*.052;
        archedOpening(face,m.lime,0,base+.37,front+.016,w+.23,i?2.17:3.58);
        archedOpening(face,m.recess,0,base+.37,front+.032,w,i?2.06:3.42);
        if(!i) lettering(face,'天然塔',0,base+3.64,front+.065,1.70,.47,{serif:true,backing:'#7e7564',ink:'#3e3930',glow:.04});
      }
      for(let k=-3;k<=3;k++) {
        const x=k*radius*.088;
        box(face,m.ledge,x,base+h-1.33,front+.052,.20,.28,.31);
        box(face,m.lime,x,base+h-1.18,front+.09,.32,.10,.36);
      }
      if(!(side%2)) cylinder(face,m.copper,radius*.34,base+h-1.01,front+.47,.047,.104,.22,8);
    }
    base+=h;
  }
  const cap=[[3.65,0],[3.49,.30],[3.12,.56],[2.62,.80],[1.94,1.02],[1.18,1.15],[.62,1.20]];
  mesh(tower,new THREE.LatheGeometry(cap.map(([r,y])=>new THREE.Vector2(r,y)),32),m.lime,0,base,0);
  const finial=[[.55,1.18],[.63,1.33],[.39,1.47],[.33,1.60],[.49,1.84],[.48,2.05],
    [.21,2.34],[.17,2.48],[.30,2.57],[.28,2.70],[.08,2.89],[.02,3.34]];
  mesh(tower,new THREE.LatheGeometry(finial.map(([r,y])=>new THREE.Vector2(r,y)),24),m.copper,0,base,0);
  for(let i=0;i<8;i++) {
    const a=(i+.5)*Math.PI/4;
    const guardian=group(tower,'基座八角负重石雕');guardian.rotation.y=a;
    box(guardian,m.lime,0,1.11,6.67,.98,.36,.84);
    orb(guardian,m.stone,0,1.59,6.57,.36,.45,.29);
    orb(guardian,m.lime,0,2.01,6.67,.19,.20,.18);
    for(const side of [-1,1]){
      beam(guardian,m.lime,[side*.18,1.70,6.71],[side*.35,1.96,6.78],.14);
      orb(guardian,m.stone,side*.24,1.34,6.76,.21,.14,.18);
    }
    cylinder(tower,m.stone,Math.sin(a)*8.8,.30,Math.cos(a)*8.8,.24,.32,.41,12);
    orb(tower,m.glow,Math.sin(a)*8.8,.52,Math.cos(a)*8.8,.17,.06,.17);
  }
  // A granite balustrade returns on both sides of the tower courtyard.
  for(const side of [-1,1]) for(let j=0;j<12;j++){
    const z=-13+j*2.40;
    box(tower,m.lime,side*10.24,1.52,z,.32,1.43,.32);
    orb(tower,m.stone,side*10.24,2.25,z,.22,.14,.22);
    if(j===11)continue;
    box(tower,m.stone,side*10.24,1.33,z+1.2,.17,.61,2.14);
    box(tower,m.lime,side*10.24,1.77,z+1.2,.24,.14,2.27);
  }
  for(const side of [-1,1])for(let i=0;i<7;i++){
    const z=-25+i*3.35;
    orb(tower,m.hedge,side*14.3,.52,z,1.54,.63,1.87);
  }
  batchStatic(tower);
  return tower;
}

function radarSquare(parent,m) {
  const siteNode=site(parent,9776555283,'磨盘溪灯塔及旧码头传送架',20528);
  box(siteNode,m.pavers,0,.02,-2,88,.17,47);
  for(let i=-2;i<=2;i++) {
    box(siteNode,m.lime,i*15,.12,-2,.72,.025,46);
    if(i<2) box(siteNode,m.lime,0,.126,-16+i*11,87,.025,.63);
  }
  for(let i=0;i<3;i++) box(siteNode,m.lime,0,.05,-28-i*2.1,64,.12,.65);
  cylinder(siteNode,m.lime,0,.29,0,4.9,5.4,.48,44);
  cylinder(siteNode,m.ivory,0,11.30,0,2.86,3.64,22.06,48);
  for(let side=0;side<4;side++){
    const face=group(siteNode,'灯塔拱窗');
    face.rotation.y=side*Math.PI/2+.21;
    for(let i=0;i<6;i++){
      const y=1.45+i*3.56,radius=3.61-(y/22)*.78;
      archedOpening(face,m.lime,0,y-.06,radius,1.06,1.85);
      archedOpening(face,m.recess,0,y,radius+.052,.86,1.68);
      box(face,m.steel,0,y+.68,radius+.076,.053,1.27,.046);
    }
  }
  cylinder(siteNode,m.dark,0,22.37,0,3.68,3.20,.86,48);
  cylinder(siteNode,m.glass,0,23.51,0,3.18,3.15,1.80,48);
  cylinder(siteNode,m.dark,0,24.70,0,3.46,3.57,.67,48);
  cylinder(siteNode,m.glass,0,26.22,0,2.92,2.97,2.57,48);
  cylinder(siteNode,m.beacon,0,26.53,0,2.982,2.982,.31,48);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    cylinder(siteNode,m.dark,Math.sin(a)*3.00,26.22,Math.cos(a)*3.00,.037,.052,2.58,7);
    cylinder(siteNode,m.steel,Math.sin(a)*3.64,23.11,Math.cos(a)*3.64,.030,.045,.80,7);
    if(i%2===0) box(siteNode,m.dark,Math.sin(a)*3.16,23.55,Math.cos(a)*3.16,.088,1.78,.088);
  }
  for(const [r,y] of [[3.67,23.51],[3.61,23.14],[3.02,26.85]]) {
    const ring=mesh(siteNode,new THREE.TorusGeometry(r,.053,7,48),m.steel,0,y,0);
    ring.rotation.x=Math.PI/2;
  }
  cylinder(siteNode,m.dark,0,27.94,0,1.22,3.35,1.04,48);
  cylinder(siteNode,m.dark,0,29.16,0,.07,.15,1.74,10);
  orb(siteNode,m.copper,0,29.94,0,.17,.20,.17);
  // Open blue steel bents support a narrow trussed conveyor beside the tower.
  for(let i=0;i<8;i++){
    const x=-34-i*9.4;
    for(const z of [8,11.3]){
      box(siteNode,m.stone,x,.26,z,.99,.53,1.10);
      box(siteNode,m.conveyor,x,4.64,z,.35,8.54,.39);
      if(i===7)continue;
      for(const y of [8.83,10.57])box(siteNode,m.conveyor,x-4.7,y,z,9.47,.25,.24);
      for(let j=0;j<4;j++){
        const a=x-j*2.35,b=a-2.35;
        beam(siteNode,m.conveyor,[a,j%2?10.49:8.91,z],[b,j%2?8.91:10.49,z],.15);
      }
    }
    for(const y of [8.70,10.56])box(siteNode,m.conveyor,x,y,9.65,.31,.30,3.66);
    for(const z of [8,11.3])beam(siteNode,m.conveyor,[x,7.45,z],[x,8.77,9.65],.19);
    if(i<7)box(siteNode,m.dark,x-4.7,9.04,9.65,9.43,.23,1.88);
  }
  for(const x of [-32.6,-15.6,18.9,33.1]){
    for(const z of [-15.4,12.3]) {
      cylinder(siteNode,m.lime,x,.22,z,1.95,2.09,.32,24);
      orb(siteNode,m.hedge,x,.43,z,1.80,.38,1.80);
      for(let i=0;i<6;i++)orb(siteNode,m.flower,x+Math.sin(i)*.98,.63,z+Math.cos(i)*.98,.48,.18,.49);
    }
  }
  batchStatic(siteNode);
  return siteNode;
}

function portCrane(parent,m) {
  const crane=group(parent,'原宜港集装箱码头龙门吊');
  crane.position.set(craneSite.x,9.48,craneSite.z);crane.rotation.y=-1.46;crane.scale.x=1.34;
  box(crane,m.pavers,0,.03,0,50,.15,36);
  for(const x of [-12.0,12.0]){
    for(const z of [-8.5,8.5]) {
      box(crane,m.dark,x,.59,z,1.29,.93,3.18);
      for(const dz of [-1.00,1.00]) {
        const wheel=cylinder(crane,m.steel,x,.56,z+dz,.46,.46,1.34,12);
        wheel.rotation.z=Math.PI/2;
      }
      beam(crane,m.yellow,[x,.93,z],[x,17.52,z*.77],1.23,1.09);
    }
    box(crane,m.yellow,x,17.33,0,1.55,1.46,16.65);
    box(crane,m.steel,x,.17,0,.15,.115,33.2);
  }
  for(const z of [-6.6,6.6]){
    box(crane,m.yellow,0,17.48,z,27.6,2.28,1.56);
    box(crane,m.ochre,0,16.31,z,27.8,.18,1.86);
    box(crane,m.yellow,0,18.68,z,27.9,.14,1.73);
    for(let i=-11;i<12;i+=2)box(crane,m.ochre,i,17.45,z+Math.sign(z)*.81,.10,2.16,.071);
    for(const x of [-12,12]) beam(crane,m.yellow,[x,12.5,z*1.13],[x-Math.sign(x)*3.8,16.46,z],.33,.43);
  }
  for(let i=0;i<18;i++)box(crane,m.steel,-12.71,1.08+i*.90,7.55-i*.091,.12,.086,.99);
  for(const dz of [-.52,.52])beam(crane,m.dark,[-12.72,1.00,7.55+dz],[-12.72,17.42,7.55+dz-1.65],.071);
  const trolley=group(crane,'龙门吊小车与驾驶室');trolley.position.set(4.1,0,-2.25);
  box(trolley,m.ochre,0,17.59,0,4.93,.79,6.67);
  box(trolley,m.yellow,1.31,15.97,1.04,2.26,2.53,2.20);
  box(trolley,m.glass,1.31,16.21,2.16,1.85,1.31,.057);
  box(trolley,m.glass,2.46,16.21,1.04,.058,1.31,1.71);
  box(trolley,m.dark,0,10.14,-1.34,2.43,.65,1.05);
  box(trolley,m.ochre,0,9.76,-1.34,5.72,.43,1.21);
  for(const x of [-2.50,2.50])box(trolley,m.dark,x,9.56,-1.34,.43,.38,1.86);
  for(const x of [-.93,.93])for(const dz of [-.44,.44])
    beam(trolley,m.steel,[x,16.99,-1.34+dz],[x*.79,10.41,-1.34+dz*.74],.042);
  box(crane,m.ocean,3.9,19.28,-1.2,4.9,1.39,4.07);
  for(const z of [-7.63,7.63]){
    box(crane,m.steel,0,18.84,z,27.7,.12,.76);
    for(let i=-12;i<=12;i+=1.5)box(crane,m.yellow,i,19.35,z,.061,1.03,.061);
    box(crane,m.yellow,0,19.86,z,27.6,.075,.079);
  }
  const animal=group(crane,'江豚雕塑');
  animal.position.set(3.1,21.35,-.82); animal.rotation.y=-.56; animal.rotation.z=-.09;
  animal.scale.setScalar(1.39);
  orb(animal,m.ocean,0,.82,0,4.83,1.49,1.30);
  orb(animal,m.blue,2.54,.88,0,2.35,1.30,1.24);
  orb(animal,m.blue,4.30,.65,0,.92,.77,.86);
  for(const side of [-1,1]){
    orb(animal,m.dark,4.19,.98,side*.82,.12,.12,.07);
    const fin=orb(animal,m.ocean,-.04,-.28,side*1.37,1.08,.17,.59);fin.rotation.y=side*.54;
    const tail=orb(animal,m.blue,-4.88,1.98,side*.62,1.26,.22,.71);tail.rotation.z=-.39;tail.rotation.y=side*.50;
  }
  const tail=orb(animal,m.ocean,-3.91,1.27,0,1.71,.50,.52);tail.rotation.z=-.49;
  for(const x of [-12,12]) for(const z of [-6.6,6.6])box(crane,m.glow,x,16.19,z,1.1,.12,.52);
  for(const x of [-20,20])for(let i=0;i<6;i++) {
    const z=-11+i*4.2;
    orb(crane,m.hedge,x,.42,z,1.68,.62,1.43);
    orb(crane,m.flower,x+.73,.55,z+.85,.71,.29,.67);
  }
  batchStatic(crane);
  return crane;
}

export function buildAvenueLandmarks(parent,mat) {
  const m={};
  for(const [key,label,color,kind] of [
    ['pavers','广场石铺','#97948a','pavers'],['lime','浅色石线脚','#c3bbab','concrete'],
    ['stone','灰花岗岩','#918b80','ashlar'],
    ['ledge','塔下叠涩','#857661','ashlar'],['tile','灰瓦檐','#625f59','tile'],
    ['ivory','灯塔白色抹面','#e4ded2','concrete'],['dark','灯室深灰金属','#343c40'],
    ['recess','拱洞阴影','#252a2d'],['glass','蓝灰灯室玻璃','#596e77'],['steel','旧码头钢构','#687778'],
    ['copper','铜塔刹','#9d8660'],['conveyor','磨盘溪码头蓝钢桁架','#436e80'],
    ['yellow','龙门吊工程黄','#edb52d'],['ochre','龙门吊旧钢板','#ab7729'],
    ['ocean','江豚背部蓝','#177b9c'],['blue','江豚浅蓝','#45a4bd'],
    ['hedge','公园花境密植叶簇','#52684a','grass'],['flower','花坛暗红灌木','#926452','grass'],
  ]) m[key]=mat(label,color,{surface:kind,roughness:kind ? .84 : .53});
  m.glow=mat('广场向下暖灯','#ffdeaa',{emissive:'#ffcd81',emissiveIntensity:1.8});
  m.beacon=mat('灯室玻璃内窄光带','#cde4df',{emissive:'#c1e2df',emissiveIntensity:1.52});
  m.brick=towerBrick();
  const tower=naturalTower(parent,m),beacon=radarSquare(parent,m),crane=portCrane(parent,m);
  const litSites=[[9609,tower,15,17,720],[craneSite.distance,crane,19,16,980],[20528,beacon,17,18,840]];
  const wash=litSites.map(([distance,node,offset,height,power])=>{
    const spots=[0,1].map(i=>{
      const tint=node===tower?(i?'#fff0da':'#eff3ff'):(i?'#ffd496':'#f2e1bf');
      const spot=new THREE.SpotLight(tint,power,100,.56,.64,2);
      spot.position.copy(node.position).add(new THREE.Vector3(i?offset:-offset,.86,i?9:-12));
      spot.target.position.copy(node.position).add(new THREE.Vector3(0,height,0));
      parent.add(spot,spot.target);
      return spot;
    });
    return {distance,power,spots};
  });
  return (dusk,distance,alongWater,aerial)=>{
    for(const site of wash) for(const spot of site.spots) {
      spot.visible=alongWater||Math.abs(site.distance-distance)<520;
      spot.intensity=site.power*(1-dusk*.93);
    }
    m.brick.emissive.set(aerial?'#a69b8b':'#513a26');
    m.brick.emissiveIntensity=(aerial?.58:.32)*(1-dusk*.93);
    m.lime.emissive.setRGB(.075,.055,.031).multiplyScalar(1-dusk*.91);
    m.ivory.emissive.setRGB(.084,.071,.052).multiplyScalar(1-dusk*.90);
    m.ocean.emissive.setRGB(.011,.099,.15).multiplyScalar(1-dusk*.90);
    m.blue.emissive.setRGB(.032,.17,.22).multiplyScalar(1-dusk*.90);
    m.conveyor.emissive.setRGB(.027,.065,.095).multiplyScalar(1-dusk*.90);
    m.yellow.emissive.setRGB(.15,.081,.013).multiplyScalar(1-dusk*.91);
    m.glow.emissiveIntensity=1.80*(1-dusk*.90);
    m.beacon.emissiveIntensity=1.52*(1-dusk*.94);
  };
}
