import * as THREE from 'three';
import { beam, box, cylinder, grid, group, instances, randomFrom } from './geometry.js';
import { accessRails, stairway } from './walk-access.js';
import { walkZ } from './walk-layout.js';

function lawn(park,mats,walkGround,left,right,offset,width) {
  const point=(u,v)=>{
    const x=THREE.MathUtils.lerp(left,right,u);
    const taper=.12+.88*Math.sin(Math.PI*u)**.69;
    const z=walkZ(x)+offset+Math.sin(u*4.2-.8)*2.1+(v-.5)*width*taper;
    return [x,walkGround(x,z)+.082,z];
  };
  grid(park,mats.paving,110,10,point,{texture:([x,,z])=>[x*.32,z*.32]});
  grid(park,mats.grass,110,14,(u,v)=>{
    const [x,y,z]=point(.021+u*.958,.095+v*.81);
    return [x,y+.041+.22*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)**2,z];
  },{texture:([x,,z])=>[x*.28,z*.28]});
  const flowers=[[],[],[]], random=randomFrom(761092+left);
  for(let i=0;i<190;i++) {
    const u=.08+random()*.84, side=random()>.31?.18:.79;
    const [x,y,z]=point(u,side+(random()-.5)*.14);
    const height=.13+random()*.29;
    for(let blade=0;blade<3;blade++) {
      flowers[Math.floor(random()*3)].push({pos:[x+(random()-.5)*.44,y+height*.51,z+(random()-.5)*.44],
        scale:[.105+random()*.10,height,.109],rotation:[0,2.4*blade,(random()-.5)*.6]});
    }
  }
  const plants=new THREE.IcosahedronGeometry(.55,0);
  for(const [i,mat] of mats.plants.entries()) instances(park,plants,mat,flowers[i]);
}

function curvedSeats(groupNode,mats,x,y,z,span,yaw) {
  for(const offset of [-span*.32,span*.32]) {
    const support=box(groupNode,mats.paving,x+offset*Math.cos(yaw),y+.205,z+offset*Math.sin(yaw),.43,.46,.64);
    support.rotation.y=-yaw;
  }
  for(let i=0;i<5;i++) {
    const a=(i/5-.5)*span, b=((i+1)/5-.5)*span;
    const end=(along,across,h)=>[x+along*Math.cos(yaw)-across*Math.sin(yaw),y+h+.023*Math.cos(along),
      z+along*Math.sin(yaw)+across*Math.cos(yaw)+along*along*.059];
    for(const across of [-.18,-.065,.055,.17]) beam(groupNode,mats.wood,end(a,across,.467),end(b,across,.467),.103,.079);
    beam(groupNode,mats.wood,end(a,.23,.785),end(b,.23,.785),.082,.103);
    if(i===0||i===4) beam(groupNode,mats.post,end(a,.23,.388),end(a,.23,.82),.060,.061);
  }
}

export function buildPeacePark(parent,mat,base,lamps,{north,park,walkGround,bankHeight,strip}) {
  const paths=group(parent,'世界和平公园和夷陵桥下消落带');
  const mats={
    paving:mat('和平公园浅灰步道铺地','#a1a099',{surface:'pavers',roughness:.88,side:THREE.DoubleSide}),
    grass:mat('和平公园缓坡草地','#596748',{surface:'grass',roughness:.91,side:THREE.DoubleSide}),
    plants:['#566648','#686f51','#887e64'].map((color,i)=>mat(`和平公园花境 ${i+1}`,color,{roughness:.87})),
    tread:mat('桥下石阶防滑踏面','#a39e91',{surface:'pavers',roughness:.79}),
    riser:mat('桥下石阶与台地侧面','#756d5d',{surface:'ashlar',roughness:.89}),
    post:base.metal,
    rail:mat('桥下低位扶手铸铁','#77746a',{metalness:.36,roughness:.60}),
    wood:base.wood,
  };
  lawn(paths,mats,walkGround,2989,3122,11.5,11.65);
  lawn(paths,mats,walkGround,2865,2968,11.9,8.55);
  for(const [index,x] of [2975,2987,2999,3011,3023,3035,3047,3059,3071].entries()) {
    const z=walkZ(x)+16.1, y=walkGround(x,z);
    cylinder(paths,mats.paving,x,y+.106,z,.30,.36,.22,14);
    cylinder(paths,base.flag,x,y+2.53,z,.036,.053,5.04,9);
    cylinder(paths,lamps.low,x,y+5.15,z,.064,.07,.13,10);
    grid(paths,base.flags[index%base.flags.length],12,6,(u,v)=>[
      x-u*1.69,y+4.06+v*.94-.12*u*u,z+u*.23+Math.sin(u*8.1+v+index)*.21*u,
    ]);
  }
  for(const x of [2673,2709,2757,2857,2891,2964,3024,3073]) {
    const z=walkZ(x)+5.43+.70*Math.sin(x*.17), y=walkGround(x,z);
    curvedSeats(paths,mats,x,y,z,2.62,Math.atan2(walkZ(x+1)-walkZ(x-1),2));
  }

  for(const [x,width] of [[2652,6.4],[2747,8.9]]) {
    const upper=park(x)+3.48, lower=north(x)-8.45;
    const center=t=>{
      const stageX=x+Math.sin(t*Math.PI*.47)*3.6;
      const z=THREE.MathUtils.lerp(upper,lower,t);
      return [stageX,bankHeight(stageX,z)+.074,z];
    };
    stairway(paths,mats,center,width,37);
    accessRails(paths,mats,center,width,12);
    const approach=(u,v)=>{
      const px=x+(u-.5)*(width+3.8*(1-v));
      const z=THREE.MathUtils.lerp(walkZ(px)+2.58,upper,v);
      return [px,walkGround(px,z)+.050,z];
    };
    grid(paths,mats.paving,15,32,approach,{texture:([x,,z])=>[x*.36,z*.36]});
    for(const side of [-1,1]) {
      for(const t of [.13,.36,.60,.83]) {
        const [px,y,z]=center(t);
        box(paths,mats.riser,px+side*(width*.5+.35),y+.23,z,.45,.49,.45);
        box(paths,lamps.low,px+side*(width*.5+.35),y+.476,z,.28,.039,.30);
      }
    }
  }

  // Low shrubs in the exposed joints between cobbled shelves.
  const bushes=[[],[],[]], random=randomFrom(215498);
  for(let x=2625;x<2805;x+=2.6+random()*3.3) {
    if(Math.abs(x-2652)<7||Math.abs(x-2747)<7.6) continue;
    for(const across of [.093,.355,.595,.842]) {
      const z=THREE.MathUtils.lerp(park(x)+5,north(x)-12.4,across+random()*.036);
      const y=bankHeight(x,z), h=.22+random()*.31;
      bushes[Math.floor(random()*3)].push({pos:[x,y+h*.16,z],scale:[.48+random()*.71,h,.46],rotation:[.12,random()*6.28,.1]});
    }
  }
  for(const [i,plant] of mats.plants.entries()) instances(paths,new THREE.IcosahedronGeometry(.6,1),plant,bushes[i]);

  strip(paths,mats.paving,2664,2724,x=>[13.2,18.7].map(offset=>{
    const z=walkZ(x)+offset-(2.5*Math.sin((x-2664)*Math.PI/60));
    return [walkGround(x,z)+.065,z];
  }),2.5,(x,y,z)=>[x*.32,z*.32]);
  for(const x of [2668,2682,2695,2712]) {
    const z=walkZ(x)+13.0;
    const y=walkGround(x,z);
    box(paths,mats.riser,x,y+.216,z,.57,.45,.66);
    box(paths,lamps.low,x,y+.377,z-.335,.31,.067,.028);
  }
}
