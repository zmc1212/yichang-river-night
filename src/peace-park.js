import * as THREE from 'three';
import { beam, box, cylinder, grid, group, instances, mesh, orb, randomFrom } from './geometry.js';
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

const fanX=2930,fanZ=walkZ(fanX)-11,fanAngle=-.23;
export function onFriendshipLawn(x,z) {
  const dx=x-fanX,dz=z-fanZ,cs=Math.cos(fanAngle),sn=Math.sin(fanAngle);
  const along=dx*cs+dz*sn,across=-dx*sn+dz*cs;
  return across>-3&&Math.hypot(along/56,across/44)<1.06;
}

function stoneDoves(parent,m,polar){
  const rockShape=new THREE.IcosahedronGeometry(1,1);
  for(const [t,r,spread,yaw] of [[.70,.65,1.28,.46],[.65,.72,1.56,-.55],[.76,.70,1.12,.72]]){
    const v=(r-.55)/.34;
    const [x,y,z]=polar(t,r,.18+.54*Math.sin(Math.PI*v)*Math.sin(Math.PI*t));
    const cluster=group(parent,'和平友谊林草坪上的奇石与石鸽');cluster.position.set(x,y,z);cluster.rotation.y=yaw;
    const rock=mesh(cluster,rockShape,m.riser,0,.42,0);rock.scale.set(1.45*spread,.76,.84*spread);
    rock.rotation.y=.35;
    for(const [px,py,pz,heading,lift] of [[-.26,1.12,0,1.6,false],[1.8,0,.8,.6,false],[-1.54,0,-.24,2.5,true]]){
      const bird=group(cluster,'汉白玉和平鸽');bird.position.set(px,py,pz);bird.rotation.y=heading;
      orb(bird,m.marble,0,.20,0,.32,.19,.17).rotation.z=.15;
      orb(bird,m.marble,.20,.34,0,.145,.19,.113);
      orb(bird,m.marble,.255,.47,0,.129,.119,.106);
      beam(bird,m.marble,[.32,.46,0],[.43,.43,0],.056,.066);
      for(const sign of [-1,1]){
        const wing=orb(bird,m.marble,-.066,lift?.46:.235,sign*(lift?.19:.126),lift?.14:.26,lift?.34:.124,.061);
        wing.rotation.x=lift?sign*.48:sign*.17;wing.rotation.z=lift?.36:.25;
      }
      const tail=orb(bird,m.marble,-.33,.215,0,.245,.061,.125);tail.rotation.z=-.19;
    }
  }
}

function friendshipSquare(park,m,base,lamps,walkGround) {
  // The aerial shows a pale fan at the street entrance, a crescent lawn,
  // and a scalloped red promenade on the water side.
  function polar(t,r,h=0){
    const a=.055*Math.PI+t*.89*Math.PI;
    const along=54*r*Math.cos(a),across=40*r*Math.sin(a);
    const x=fanX+along*Math.cos(fanAngle)-across*Math.sin(fanAngle);
    const z=fanZ+along*Math.sin(fanAngle)+across*Math.cos(fanAngle);
    return [x,walkGround(x,z)+h,z];
  }
  const uv={texture:([x,,z])=>[x*.28,z*.28]};
  const band=(material,inner,outer,h)=>grid(park,material,72,5,(u,v)=>polar(u,THREE.MathUtils.lerp(inner,outer,v),h),uv);
  band(m.paving,.01,.54,.15);
  for(let i=1;i<=4;i++)band(i%2?m.tread:m.riser,.09*i,.09*i+.012,.17);
  for(let i=1;i<17;i++){
    const f=i/17;
    grid(park,m.tread,1,8,(u,v)=>polar(f+u*.0025,.12+.41*v,.18),uv);
  }
  grid(park,m.grass,72,12,(u,v)=>polar(u,.55+.34*v,.18+.54*Math.sin(Math.PI*v)*Math.sin(Math.PI*u)),uv);
  band(m.riser,.89,.905,.19);
  grid(park,m.terrace,96,8,(u,v)=>polar(u,.905+v*(.14+.06*Math.sin(Math.PI*6*u)**2),.13),uv);
  for(let step=0;step<3;step++)band(m.tread,.516+step*.012,.526+step*.012,.40-step*.10);
  for(const t of [.0,.976])grid(park,m.paving,2,30,(u,v)=>polar(t+.024*u,.44+.62*v,.20),uv);
  stoneDoves(park,m,polar);
  for(let i=0;i<9;i++) {
    const [x,y,z]=polar(.18+.08*i,.78,.69);
    cylinder(park,m.paving,x,y+.11,z,.31,.37,.23,14);
    cylinder(park,base.flag,x,y+2.51,z,.039,.059,5.04,9);
    cylinder(park,lamps.low,x,y+5.15,z,.065,.07,.13,10);
    grid(park,base.flags[i%base.flags.length],12,6,(u,v)=>[
      x-u*1.69,y+4.06+v*.94-.12*u*u,z+u*.23+Math.sin(u*8.1+v+i)*.21*u,
    ]);
  }
  const disc=new THREE.PlaneGeometry(5.5,4.5);
  for(let i=0;i<10;i++){
    const [x,y,z]=polar(.045+.101*i,.94,.16);
    cylinder(park,m.riser,x,y+.20,z,.22,.28,.40,10);
    cylinder(park,lamps.low,x,y+.41,z,.17,.19,.075,10);
    mesh(park,disc,lamps.pool,x,y+.02,z).rotation.x=-Math.PI/2;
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
    terrace:mat('和平公园弧形红褐色步道','#ae8070',{surface:'pavers',roughness:.89,side:THREE.DoubleSide}),
    marble:mat('和平鸽汉白玉','#e9e5db',{roughness:.72,emissive:'#c9c9bf',emissiveIntensity:.29}),
    post:base.metal,
    rail:mat('桥下低位扶手铸铁','#77746a',{metalness:.36,roughness:.60}),
    wood:base.wood,
  };
  lawn(paths,mats,walkGround,2989,3122,11.5,11.65);
  friendshipSquare(paths,mats,base,lamps,walkGround);
  // The upper fan meets a planted riverbank, with a public stair down to the water.
  for(const [a,b] of [[2866,2946],[2950,3026],[3038,3070]]){
    grid(paths,mats.grass,Math.ceil((b-a)/1.6),24,(u,v)=>{
      const x=THREE.MathUtils.lerp(a,b,u),edge=.10+.09*Math.sin(x*.071);
      const t=edge+v*(.69+.12*Math.sin(x*.049)-edge)*Math.sin(u*Math.PI)**.22;
      const z=THREE.MathUtils.lerp(park(x)+5,north(x)-12.4,t);
      return [x,bankHeight(x,z)+.094,z];
    },{texture:([x,,z])=>[x*.32,z*.32]});
  }
  for(const x of [2673,2709,2757,2857,2891,2964,3024,3073]) {
    const z=walkZ(x)+5.43+.70*Math.sin(x*.17), y=walkGround(x,z);
    curvedSeats(paths,mats,x,y,z,2.62,Math.atan2(walkZ(x+1)-walkZ(x-1),2));
  }

  for(const [x,width] of [[2652,6.4],[2747,8.9],[3032,5.5]]) {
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
