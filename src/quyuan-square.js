import * as THREE from 'three';
import { beam, box, cylinder, grid, group, mesh, orb, texture, tube } from './geometry.js';
import { walkZ } from './walk-layout.js';

const site=[72.7,39.0];

function stoneSleeve(figure,material,rings,folds) {
  const shape=grid(figure,material,48,rings.length-1,(u,v)=>{
    const [y,x,z,rx,rz,bend]=rings[Math.round(v*(rings.length-1))];
    const angle=u*Math.PI*2;
    const crease=1+folds*(.64*Math.cos(angle*9+y*.8)+.36*Math.sin(angle*5-y*2.2));
    return [x+Math.cos(angle)*rx*crease,y+bend*Math.cos(angle),z+Math.sin(angle)*rz*crease];
  });
  const geometry=shape.geometry;
  // Join the normals at the seam of the carved surface.
  const normals=geometry.attributes.normal;
  for(let row=0;row<rings.length;row++) {
    const a=row*49, b=a+48;
    const n=new THREE.Vector3().fromBufferAttribute(normals,a).add(new THREE.Vector3().fromBufferAttribute(normals,b)).normalize();
    normals.setXYZ(a,n.x,n.y,n.z);
    normals.setXYZ(b,n.x,n.y,n.z);
  }
}

function scholar(monument,mats) {
  const figure=group(monument,'站姿屈原与离骚卷册');
  figure.position.y=5.69;
  const stone=mats.figure;
  stoneSleeve(figure,stone,[
    [0,.01,0,.275,.21,0],[.11,.015,-.018,.33,.24,.026],[.38,-.038,-.032,.347,.25,.074],
    [.76,-.043,-.015,.32,.235,.068],[1.02,-.035,.017,.304,.217,.053],
    [1.31,-.041,.005,.328,.212,.018],[1.53,-.041,0,.35,.199,-.026],
    [1.66,-.034,-.005,.248,.162,-.032],[1.72,-.038,-.004,.12,.10,-.006],
  ],.148);
  const left=orb(figure,stone,-.304,1.37,.077,.17,.37,.20);
  left.rotation.z=-.33;
  const right=orb(figure,stone,.214,1.34,.152,.159,.29,.182);
  right.rotation.z=.53;
  tube(figure,stone,[[-.32,1.349,.220],[-.25,1.19,.261],[-.16,1.235,.293],[-.076,1.32,.31]],.109,10);
  tube(figure,stone,[[.248,1.44,.196],[.246,1.30,.265],[.149,1.20,.32],[.093,1.20,.339]],.116,10);
  for(const [x,y] of [[-.08,1.32],[.101,1.20]]) orb(figure,stone,x,y,.349,.079,.065,.058);
  const book=box(figure,mats.letterStone,.017,1.342,.358,.195,.32,.082);
  book.rotation.z=-.16;
  beam(figure,stone,[-.100,1.183,.394],[-.051,1.484,.394],.026,.032);
  beam(figure,stone,[ .069,1.205,.395],[ .119,1.511,.395],.024,.033);
  orb(figure,stone,-.042,1.732,.025,.092,.135,.096);
  const face=orb(figure,stone,-.052,1.874,.052,.128,.191,.123);
  face.rotation.z=.085;
  orb(figure,stone,-.056,1.859,.171,.036,.052,.044);
  for(const x of [-.178,.073]) orb(figure,stone,x,1.869,.040,.030,.048,.033);
  const beard=orb(figure,stone,-.078,1.720,.127,.071,.126,.064);
  beard.rotation.z=-.12;
  stoneSleeve(figure,stone,[
    [1.98,-.053,.014,.137,.116,.007],[2.05,-.067,.01,.155,.122,.014],
    [2.14,-.08,-.01,.118,.102,.025],[2.28,-.095,-.048,.089,.080,.009],
    [2.37,-.082,-.082,.061,.049,.004],[2.41,-.081,-.089,.022,.024,0],
  ],.145);
}

function inscription(monument) {
  const map=texture(154,820,(ctx,w,h)=>{
    ctx.font='700 119px SimSun, serif';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    for(const [i,character] of [...'三閭大夫屈原'].entries()) {
      const y=h*(i+.5)/6;
      ctx.fillStyle='#c1b9a1'; ctx.fillText(character,w*.5+2,y+2);
      ctx.fillStyle='#52554c'; ctx.fillText(character,w*.5,y);
    }
  });
  const material=new THREE.MeshStandardMaterial({
    map,transparent:true,depthWrite:false,roughness:.91,emissive:'#a89474',emissiveIntensity:.18,
  });
  mesh(monument,new THREE.PlaneGeometry(.29,1.56),material,0,0,.020);
}

function plinth(monument,mats) {
  for(const [y,width,height,depth] of [[.13,4.96,.27,4.20],[.31,4.64,.15,3.94],
    [.64,4.32,.57,3.65],[.99,4.47,.15,3.83],[1.17,4.28,.19,3.64]]) {
    box(monument,mats.ashlar,0,y,0,width,height,depth);
  }
  const pillar=mesh(monument,new THREE.CylinderGeometry(.716,.976,3.77,4),mats.ashlar,0,3.03,0);
  pillar.rotation.y=Math.PI*.25;
  const plaque=group(monument,'台柱铭刻');
  plaque.position.set(0,2.84,.630);
  plaque.rotation.x=-.049;
  box(plaque,mats.letterStone,0,0,0,.47,1.97,.035);
  box(monument,mats.ashlar,0,4.06,.536,.29,.28,.116);
  inscription(plaque);
  for(const [y,radius,height] of [[4.85,.748,.12],[5.02,.871,.23],[5.18,.949,.14],[5.32,.911,.14],
    [5.44,.772,.13],[5.60,.558,.196]]) {
    const block=cylinder(monument,mats.cap,0,y,0,radius,radius*.94,height,4);
    block.rotation.y=Math.PI*.25;
  }
  for(const side of [-1,1]) {
    const base=orb(monument,mats.figure,side*1.33,1.31,.53,.84,.23,.90);
    base.rotation.y=side*.53;
    const rock=orb(monument,mats.figure,side*1.19,1.65,.91,.44,.62,.45);
    rock.rotation.z=-side*.36;
    tube(monument,mats.figure,[[side*1.72,1.29,.73],[side*1.97,1.48,.92],
      [side*1.76,1.95,1.17],[side*1.51,2.00,1.23],[side*1.36,2.22,1.16]],.098,11);
    for(let i=0;i<5;i++) {
      const x=side*(.55+.16*i);
      beam(monument,mats.cap,[x,1.12,1.69],[x+side*.13,1.36+.12*Math.sin(i),1.55],.08,.073);
    }
  }
}

function oarLights(square,mats,lamps,walkGround) {
  const blade=new THREE.Shape();
  blade.moveTo(-.035,0);
  blade.bezierCurveTo(-.045,.26,-.205,.32,-.204,.59);
  blade.quadraticCurveTo(-.183,.96,-.006,1.11);
  blade.quadraticCurveTo(.174,1.0,.209,.717);
  blade.quadraticCurveTo(.206,.423,.062,.172);
  blade.lineTo(.039,0);
  blade.closePath();
  const paddle=new THREE.ExtrudeGeometry(blade,{depth:.09,bevelEnabled:true,bevelSize:.032,bevelThickness:.017,bevelSegments:2});
  for(const x of [54,64,82,92]) {
    const z=walkZ(x)-7.87, y=walkGround(x,z)+.053;
    const oar=group(square,'滨江木桨步道灯');
    oar.position.set(x,y,z);
    oar.rotation.y=x%3*.18-.28;
    box(oar,mats.post,0,.125,0,.23,.25,.21);
    cylinder(oar,mats.wood,0,1.48,0,.047,.068,2.81,10);
    mesh(oar,paddle,mats.wood,0,2.74,-.045);
    tube(oar,lamps.low,[[.007,2.94,.059],[-.083,3.19,.061],[-.105,3.41,.062],[-.034,3.65,.060]],.015,6);
    box(oar,lamps.warm,0,2.994,.080,.14,.051,.09);
  }
}

export function buildQuyuanSquare(parent,mat,paving,lamps,{walkGround}) {
  const square=group(parent,'镇江阁 濒江屈原广场');
  const mats={
    ashlar:mat('屈原塑像台基块石','#a29c89',{surface:'ashlar',roughness:.93}),
    cap:mat('屈原广场浅花岗石压顶','#b4ad9a',{surface:'concrete',roughness:.85}),
    figure:mat('屈原衣袍与台座雕刻','#bab4a2',{
      surface:'concrete',roughness:.91,side:THREE.DoubleSide,emissive:'#a38d76',emissiveIntensity:.11,
    }),
    letterStone:mat('屈原台柱铭文浅浮雕','#b3aa93',{surface:'concrete',roughness:.89}),
    post:paving.metal,
    wood:paving.wood,
  };
  grid(square,paving.stone,28,20,(u,v)=>{
    const x=site[0]+(u-.5)*43;
    const z=walkZ(x)-6.53-(1-v)*37;
    return [x,walkGround(x,z)+.048,z];
  },{texture:([x,,z])=>[x*.43,z*.43]});
  for(const x of [53.6,91.8]) {
    for(let i=0;i<8;i++) {
      const z=walkZ(x)-11.0-i*3.84, y=walkGround(x,z)+.053;
      box(square,mats.ashlar,x,y+.49,z,.44,.98,.32);
      box(square,mats.cap,x,y+.995,z,.55,.14,.46);
      if(i===7) continue;
      box(square,mats.cap,x,y+.71,z-1.92,.28,.36,3.55);
      box(square,mats.ashlar,x,y+.17,z-1.92,.38,.16,3.57);
    }
  }
  oarLights(square,mats,lamps,walkGround);
  const monument=group(square,'三闾大夫屈原');
  monument.position.set(site[0],walkGround(...site)+.05,site[1]);
  monument.rotation.y=.38;
  plinth(monument,mats);
  scholar(monument,mats);

  for(const [x,z,color,power] of [[-4.2,4.8,'#ffe2bd',86],[4.65,2.7,'#e7e0ca',46]]) {
    const lamp=new THREE.SpotLight(color,power,14,.56,.79,2);
    lamp.position.set(x,.15,z);
    lamp.target.position.set(0,5.74,.12);
    monument.add(lamp,lamp.target);
    lamps.spots.push([lamp,power]);
  }
}
