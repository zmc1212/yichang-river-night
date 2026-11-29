import * as THREE from 'three';
import { lampHaloMaterial } from './atmosphere.js';
import { batchStatic, beam, box, cylinder, grid, group, instances, randomFrom, texture } from './geometry.js';

export const wujiaAvenueLimits=[3338,4230];

// Short stretches of light follow the wharf, shopping entrances, hotel and IFC podium.
const lightFronts=[
  {x:3407,radius:54,side:1,step:17,warm:true},
  {x:3507,radius:35,side:1,step:15,warm:true},
  {x:3607,radius:52,side:-1,step:16,warm:true},
  {x:3707,radius:46,side:-1,step:15,warm:true},
  {x:3823,radius:38,side:-1,step:14,warm:true},
  {x:3949,radius:62,side:-1,step:15,warm:false},
  {x:4041,radius:37,side:-1,step:17,warm:false},
];
const pavementUV={texture:([x,,z])=>[x*.42,z*.48]};

function roadStrip(street,material,road,first,last,left,right,height) {
  grid(street,material,Math.max(1,Math.ceil((last-first)/3)),2,(u,v)=>{
    const x=THREE.MathUtils.lerp(first,last,u);
    return [x,height,road(x)+THREE.MathUtils.lerp(left,right,v)];
  },pavementUV);
}

function lampSpill(color,opacity) {
  const map=texture(96,96,(ctx,w,h)=>{
    const glow=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
    glow.addColorStop(0,`rgba(${color},.88)`);
    glow.addColorStop(.22,`rgba(${color},.68)`);
    glow.addColorStop(.66,`rgba(${color},.15)`);
    glow.addColorStop(1,`rgba(${color},0)`);
    ctx.fillStyle=glow;
    ctx.fillRect(0,0,w,h);
  });
  return new THREE.MeshBasicMaterial({map,opacity,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
}

export function buildWujiaStreet(parent,mat,{road,park,pathY,walkGround}) {
  const street=group(parent,'沿江大道万达至国际广场沿街铺装与照明');
  const [first,last]=wujiaAvenueLimits, y=pathY-.15;
  const sidewalk=mat('伍家岗沿江大道灰花岗岩人行道','#938d83',{surface:'pavers',roughness:.87,side:THREE.DoubleSide});
  const stone=mat('伍家岗沿江商场前场细石板','#a39b8f',{surface:'ashlar',roughness:.82,side:THREE.DoubleSide});
  const curb=mat('沿江大道路缘石与交通岛','#a8a599',{surface:'concrete',roughness:.91,side:THREE.DoubleSide});
  const paint=mat('伍家岗车道磨损白线','#918d81',{surface:'asphalt',roughness:.92,side:THREE.DoubleSide});
  const pole=mat('伍家岗街灯线杆深灰铝','#414b4b',{roughness:.57,metalness:.34});
  const warm=mat('九码头和万达街灯暖白光源','#f5e1b5',{emissive:'#ffc984',emissiveIntensity:2.0});
  const white=mat('国际广场沿街中性白光源','#dce6e9',{emissive:'#cce0ea',emissiveIntensity:1.62});
  const poolWarm=lampSpill('246,185,111',.60),poolWhite=lampSpill('204,224,238',.49);
  const entrances=[[3596,3625,-28.0],[3677,3698,-25.1],[3743,3783,-31.2],
    [3801,3851,-37.5],[3906,3944,-30.0],[3978,4028,-28.7],[4059,4080,-24.6]];
  roadStrip(street,sidewalk,road,first,last,-19.8,-13.23,y+.078);
  roadStrip(street,sidewalk,road,first,last,13.02,19.15,y+.071);
  for(const edge of [-13.20,12.88]) {
    roadStrip(street,curb,road,first,last,edge-.10,edge+.10,y+.115);
    roadStrip(street,paint,road,first,last,edge*.86-.055,edge*.86+.055,y+.044);
  }
  for(const [a,b,depth] of entrances) {
    grid(street,stone,18,8,(u,v)=>{
      const x=THREE.MathUtils.lerp(a,b,u);
      const inner=-19.75+(depth+19.75)*Math.sin(Math.PI*u)**.72;
      return [x,y+.083,road(x)+THREE.MathUtils.lerp(-18.65,inner,v)];
    },pavementUV);
  }
  for(const [x,width] of [[3555,6.1],[3707,7.2],[3879,6.0],[4020,6.8]]) {
    for(let lane=0;lane<22;lane++) {
      const z=-11.58+lane*1.087;
      roadStrip(street,paint,road,x-width*.5,x+width*.5,z,z+.50,y+.046);
    }
    for(const side of [-1,1]) roadStrip(street,curb,road,x-width*.61,x+width*.61,side*13.24,side*14.52,y+.084);
  }
  for(let x=first;x<last-4.7;x+=12.5) {
    for(const offset of [-6.53,.09,6.67]) {
      if([3555,3707,3879,4020].some(junction=>Math.abs(junction-x-2.35)<8.2)) continue;
      roadStrip(street,paint,road,x,x+4.7,offset-.066,offset+.066,y+.040);
    }
  }

  const amberPools=[], whitePools=[], random=randomFrom(261019);
  const night={value:1}, fixtures=[];
  for(const spec of lightFronts) {
    const {x:middle,radius,side,step,warm:amber}=spec;
    const light=amber?warm:white, pools=amber?amberPools:whitePools;
    for(let x=middle-radius;x<middle+radius;x+=step+random()*3.2) {
      const z=road(x)+side*(13.96+random()*2.05);
      const height=4.48+random()*.66;
      cylinder(street,pole,x,y+height*.50,z,.053,.082,height,10);
      beam(street,pole,[x,y+height-.29,z],[x,y+height+.026,z-side*1.21],.054,.057);
      box(street,pole,x,y+height-.014,z-side*1.19,.18,.080,.36);
      box(street,light,x,y+height-.062,z-side*1.22,.112,.027,.29);
      fixtures.push({pos:[x,y+height-.11,z-side*1.22],scale:[4.8,4.6,1],color:light.emissive});
      pools.push({pos:[x+.28,y+.136,z-side*3.6],
        scale:[12.0+random()*7.0,10.2+random()*4.2,1],rotation:[-Math.PI/2,0,.14]});
    }
    const z=road(middle)+side*23.1;
    pools.push({pos:[middle,y+.149,z],scale:[radius*1.23,23.6,1],rotation:[-Math.PI/2,0,.16]});
  }
  const shape=new THREE.PlaneGeometry();
  instances(street,shape,poolWarm,amberPools);
  instances(street,shape,poolWhite,whitePools);

  for(const [start,end,stride] of [[3361,3460,13.3],[3517,3567,9.9],[3681,3725,15.2],[3930,3980,12.3]]) {
    for(let x=start;x<end;x+=stride) {
      const z=park(x)+3.83, ground=walkGround(x,z);
      box(street,pole,x,ground+.218,z,.28,.43,.34);
      const light=end<3900?warm:white;
      box(street,light,x,ground+.322,z+.178,.171,.054,.029);
      fixtures.push({pos:[x,ground+.322,z+.23],scale:[2.2,1.38,1],color:light.emissive});
    }
  }
  batchStatic(street);
  const halos=instances(street,shape,lampHaloMaterial(night),fixtures);
  halos.name='沿江大道和亲水台阶的灯晕';
  halos.renderOrder=3;
  return dusk=>{
    night.value=1-.95*dusk;
    warm.emissiveIntensity=2.0*(1-.94*dusk);
    white.emissiveIntensity=1.62*(1-.92*dusk);
    poolWarm.opacity=.60*(1-.94*dusk);
    poolWhite.opacity=.49*(1-.91*dusk);
  };
}
