import * as THREE from 'three';
import { beam, box, cylinder, grid, group, instances, orb, randomFrom } from './geometry.js';
import { walkZ } from './walk-layout.js';

// Three paths in the park occupy different levels. These short connections return to
// the mapped greenway before each plaza, keeping the principal view corridors open.
export const gardenReaches=[[229,445],[658,930],[1330,1610],[1908,2161],[2322,2490],[2810,2925]];
export function gardenZ(x,road) {
  return THREE.MathUtils.lerp(walkZ(x)-8,road(x)+17,.43+.15*Math.sin(x*.020));
}

export function plantLandmarkTrees(parent,park,locations,seed) {
  const foliage=[], random=randomFrom(seed);
  for (const [x,z,h] of locations) {
    cylinder(parent,park.bark,x,h*.29,z,.11,.24,h*.59,9);
    for (let j=0;j<8;j++) {
      const angle=j*2.4, reach=h*(.27-.015*j);
      const tx=x+Math.cos(angle)*reach,tz=z+Math.sin(angle)*reach,ty=h*(.64+.045*j);
      beam(parent,park.bark,[x,h*.37,z],[tx,ty,tz],.095);
      for (let k=0;k<17;k++) {
        const a=k*2.4+random()*.49,b=random()*2-1,r=h*.205*Math.sqrt(1-b*b);
        foliage.push({pos:[tx+Math.cos(a)*r,ty+b*h*.15,tz+Math.sin(a)*r],scale:[h*.26,h*.25,1],
          rotation:[random()-.5,a,random()-.5],color:new THREE.Color().setHSL(.22+random()*.05,.25,.65+random()*.16)});
      }
    }
  }
  instances(parent,new THREE.PlaneGeometry(),park.sprigs,foliage);
}

export function buildAvenueGardens(shore,mat,mats,lamps,{walkGround,park,road}) {
  const garden=group(shore,'滨江公园林下通勤道、观豚台与友谊林');
  const pavement=mat('林下通行道灰绿透水铺面','#72827b',{surface:'asphalt',side:THREE.DoubleSide});
  const border=mat('园路浅灰花岗石边线','#b9b6a6',{surface:'concrete',side:THREE.DoubleSide});
  const soil=mat('林下树池细砾土','#776c58',{surface:'grass',side:THREE.DoubleSide});
  const leaves=mat('林下小叶灌木','#fff',{roughness:.93,vertexColors:false});
  const planting=[],random=randomFrom(67238);
  for(const [start,end] of gardenReaches) {
    const path=(u,v,h=0)=>{
      const x=start+(end-start)*u;
      const spread=THREE.MathUtils.smoothstep(Math.min(x-start,end-x),0,21);
      const z=THREE.MathUtils.lerp(walkZ(x)-5.7,gardenZ(x,road),spread)+(v-.5)*3.7;
      return [x,walkGround(x,z)+.072+h,z];
    };
    grid(garden,pavement,Math.ceil((end-start)/3),2,path,{texture:([x,,z])=>[x*.37,z*.37]});
    for(const edge of [0,.965]) grid(garden,border,Math.ceil((end-start)/3),1,(u,v)=>path(u,edge+v*.035,.015));
    for(let x=start+19;x<end-16;x+=1.05+random()*.85) {
      const z=gardenZ(x,road)+3.20+.80*Math.sin(x*.09);
      for(let i=0;i<4;i++) {
        const px=x+random(),pz=z+random()*.92;
        const h=.31+random()*.35;
        const hue=new THREE.Color().setHSL(.18+random()*.09,.22+random()*.16,.20+random()*.15);
        planting.push({pos:[px,walkGround(px,pz)+h*.54,pz],scale:[.64+random()*.65,h,.66+random()*.37],
          rotation:[0,random()*6,0],color:hue});
      }
    }
  }
  // The trees in the two wings were planted by the visiting delegations.
  for(const wing of [-1,1]) for(let i=0;i<9;i++) {
    const x=3034+wing*(10+i*6.55),z=walkZ(x)-12.2-3*Math.sin((i+1)*.33);
    const y=walkGround(x,z);
    cylinder(garden,soil,x,y+.076,z,1.30,1.32,.13,18);
    const plaque=box(garden,mats.metal,x+.75,y+.61,z+.55,.49,.30,.041);
    plaque.rotation.x=-.24;
    beam(garden,mats.metal,[x+.75,y,z+.55],[x+.75,y+.59,z+.55],.042);
    box(garden,mats.edge,x+.75,y+.65,z+.580,.31,.032,.01);
  }
  // Two public viewing telescopes on the river-facing terrace at Xiling First Road.
  const x=-106,z=park(x)+1.2,y=walkGround(x,z)+.11;
  const deck=group(garden,'西陵一路双筒观豚台');
  deck.position.set(x,y,z);
  deck.rotation.y=-Math.atan2(park(x+2)-park(x-2),4);
  box(deck,mats.stone,0,.07,0,12.2,.15,5.8);
  for(const px of [-2.8,2.8]) {
    cylinder(deck,mats.metal,px,.23,.3,.26,.34,.30,16);
    cylinder(deck,mats.flag,px,.78,.30,.095,.13,1.05,12);
    for(const side of [-1,1]) {
      box(deck,mats.metal,px+side*.17,1.44,.28,.08,.40,.11);
      const scope=cylinder(deck,mats.flag,px+side*.085,1.60,.37,.096,.062,.43,14);
      scope.rotation.x=Math.PI*.47;
      const lens=cylinder(deck,mats.metal,px+side*.085,1.623,.572,.083,.083,.035,14);
      lens.rotation.x=Math.PI*.47;
    }
    orb(deck,mats.metal,px,1.43,.3,.20,.12,.16);
  }
  instances(garden,new THREE.IcosahedronGeometry(.7,0),leaves,planting);
}
