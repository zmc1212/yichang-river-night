import * as THREE from 'three';
import { box, footprintTop, group, instances, orb, randomFrom, texture } from './geometry.js';

// Local +Z faces the gate. The projecting terrace is on the river side of the hall.
function parapet(parent, materials, start, end) {
  const [x,z]=start, [ex,ez]=end;
  const rail=group(parent,'临江白石栏');
  rail.position.set(x,0,z);
  rail.rotation.y=-Math.atan2(ez-z,ex-x);
  const length=Math.hypot(ex-x,ez-z), bays=Math.round(length/2.05), pitch=length/bays;
  const {stone,cap,carving}=materials;
  box(rail,stone,length/2,.14,0,length,.30,.45);
  for(let i=0;i<=bays;i++){
    const at=i*pitch;
    box(rail,stone,at,.59,0,.24,.89,.26);
    box(rail,cap,at,.98,0,.30,.10,.31);
    orb(rail,cap,at,1.10,0,.115,.14,.115);
    if(i===bays) continue;
    const center=at+pitch/2;
    box(rail,stone,center,.45,0,pitch-.20,.38,.14);
    box(rail,carving,center,.45,-.075,pitch-.43,.21,.028);
    box(rail,cap,center,.72,0,pitch-.19,.125,.235);
    box(rail,stone,center,.84,0,.11,.20,.13);
    box(rail,cap,center,.94,0,pitch-.16,.105,.18);
  }
}

function spectators(parent,mat) {
  const random=randomFrom(526421);
  const people=group(parent,'阁前观景的人群');
  const fabric=mat('观景者衣料','#ffffff',{roughness:.90});
  const shell=new THREE.SphereGeometry(1,10,8);
  const bodies=[], limbs=[], screens=[], shadows=[];
  const shirts=['#b7aaa0','#783d38','#50616c','#585b50','#b2b3ab','#c29a78','#444955','#627477'];
  const pants=['#29333f','#444548','#434d58','#67594e'], hair=['#302a2a','#42322b','#232a30'];
  const skins=['#b58368','#c49d82','#c99c7e','#ae8775'];
  const shade=colors=>new THREE.Color(colors[Math.floor(random()*colors.length)]);
  function person(x,z,size,pose) {
    const angle=Math.atan2(-x,-6.7-z)+(random()-.5)*.62;
    const turn=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle);
    const transform=([a,b,c])=>new THREE.Vector3(a*size,b*size,c*size).applyQuaternion(turn).add(new THREE.Vector3(x,0,z));
    const shirt=shade(shirts), trouser=shade(pants), skin=shade(skins), cap=shade(hair);
    const part=(point,radii,tone,tilt=0,items=bodies)=>{
      items.push({pos:transform(point).toArray(),scale:radii.map(n=>n*size),rotation:[tilt,angle,0,'YXZ'],color:tone});
    };
    const joint=(a,b,r,tone)=>{
      const from=transform(a), to=transform(b), axis=to.clone().sub(from);
      const rotation=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),axis.clone().normalize()));
      limbs.push({pos:from.lerp(to,.5).toArray(),scale:[r*size,axis.length(),r*size],rotation:rotation.toArray(),color:tone});
    };
    part([0,1.15,0],[.207,.31,.127],shirt);
    part([0,.91,0],[.157,.15,.12],trouser);
    part([0,1.57,.018],[.094,.128,.10],skin);
    part([0,1.64,-.013],[.102,.084,.103],cap);
    joint([0,1.37,0],[0,1.52,0],.055,skin);
    for(const s of [-1,1]) {
      const foot=[s*.113,.087,s*.061], knee=[s*.091,.48,foot[2]+.032];
      joint([s*.090,.92,0],knee,.087,trouser);
      joint(knee,foot,.062,trouser);
      part([foot[0],.055,foot[2]+.055],[.071,.052,.134],cap);
      const raised=pose==='photo' || (pose==='point'&&s===1);
      const elbow=raised?[s*.238,1.19,.176]:[s*.222,1.12,-.018];
      const hand=raised?[s*.094,1.55,.232]:[s*.184,.936,.086];
      joint([s*.183,1.37,0],elbow,.062,shirt);
      joint(elbow,hand,.041,skin);
      part(hand,[.041,.053,.037],skin);
    }
    if(pose==='photo') part([0,1.57,.233],[.147,.077,.014],new THREE.Color('#a5b1bd'),-.12,screens);
    shadows.push({pos:[x,.011,z],scale:[.84*size,.54*size,1],rotation:[-Math.PI/2,0,0]});
  }
  // Leave the axial steps and the three openings in the gate clear.
  for(const [x,z,count] of [[-14,8,5],[-13,15,4],[13,12,5],[9,22,4],[-6,23,5],
    [-19,-8,4],[18,-11,3],[-10,-27,4],[9,-27,3],[-18,-24,2],[20,18.4,3],[24,21.3,4],[5.4,19.1,2]]) {
    for(let i=0;i<count;i++) {
      const size=i===2&&count===4?.71:.91+random()*.18;
      person(x+(i-(count-1)/2)*.84+(random()-.5)*.36,z+(random()-.5)*1.65,size,
        i===0?'photo':i===3?'point':'watch');
    }
  }
  instances(people,shell,fabric,bodies);
  instances(people,new THREE.CylinderGeometry(.87,1,1,8),fabric,limbs);
  instances(people,new THREE.BoxGeometry(),mat('观景者手机屏光','#6d8391',{metalness:.24,roughness:.38,
    emissive:'#7f9cb0',emissiveIntensity:.65}),screens);
  const contact=texture(64,64,(ctx,w,h)=>{
    const g=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    g.addColorStop(0,'rgba(10,9,12,.63)'); g.addColorStop(.49,'rgba(12,10,12,.25)'); g.addColorStop(1,'rgba(12,10,12,0)');
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  });
  instances(people,new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false}),shadows);
}

export function buildPavilionTerrace(pavilion,{mat,finish}) {
  const deck=group(pavilion,'镇江阁临江观景台和阁前石坪');
  const stone=mat('阁外青白石护栏','#c9c2af',{surface:'concrete',roughness:.83});
  const cap=mat('石栏磨光压顶','#dfd1b6',{surface:'concrete',roughness:.67});
  const carving=mat('石栏板浅雕','#b6ae9e',{surface:'ashlar',roughness:.91});
  const paving=mat('阁前石坪条石','#b6ada1',{surface:'pavers',roughness:.86});
  const wall=mat('观江台条砌石墙','#bcb1a1',{surface:'ashlar',roughness:.85,repeat:[9,1]});
  const coping=mat('观江台石腰线','#bbad97',{surface:'concrete',roughness:.79});
  const lamps=mat('观江台檐下洗墙灯','#ecc694',{emissive:'#ffb353',emissiveIntensity:2.0});
  finish(wall,.80,0);
  finish(coping,.41,0);
  finish(stone,.42,.08);
  finish(lamps,.14,0);
  finish(paving,0,0,true);
  const run=44, edge=-29.8;
  box(deck,wall,0,-2.03,(edge-13)/2,run,3.98,-13-edge);
  box(deck,coping,0,-.28,edge,run+.32,.38,.51);
  box(deck,coping,0,-1.82,edge+.02,run,.115,.20);
  const outline=[[-22,edge],[22,edge],[22,-6],[18.8,1.8],[18.8,14.2],[25,17.7],[50.8,31.79],
    [42,30.96],[25.1,23.3],[15.1,24.5],[5.2,24.5],[5.2,28.42],[-5.2,27.78],[-5.2,24.5],[-15,24.5],[-22,14]];
  const surface=footprintTop(deck,outline,0,paving);
  const uv=surface.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/3.4,uv.getY(i)/3.4);
  const border=mat('阁前石坪收边','#8c8273',{surface:'ashlar',roughness:.88});
  for(let i=2;i<outline.length-1;i++) {
    const [x,z]=outline[i], [tx,tz]=outline[i+1];
    const stoneEdge=box(deck,border,(x+tx)/2,.022,(z+tz)/2,Math.hypot(tx-x,tz-z),.06,.21);
    stoneEdge.rotation.y=-Math.atan2(tz-z,tx-x);
  }
  const materials={stone,cap,carving};
  parapet(deck,materials,[-21.8,edge+.30],[21.8,edge+.30]);
  parapet(deck,materials,[-21.8,-19.9],[-21.8,edge+.30]);
  parapet(deck,materials,[21.8,edge+.30],[21.8,-16.2]);
  for(let x=-20;x<=20;x+=4){
    box(deck,lamps,x,-.40,edge-.15,2.65,.052,.08);
    box(deck,coping,x+1.8,-1.12,edge-.025,.18,1.32,.12);
  }
  spectators(deck,mat);
}
