import * as THREE from 'three';
import { batchStatic, box, cylinder, grid, group, instances, lettering, orb, randomFrom, texture, tube } from './geometry.js';
import { buildRetreatMemorial } from './retreat-memorial.js';
import { buildTwinSquare } from './twin-pavilions.js';
import { walkEnd, walkStart, walkStops, walkZ, walkingDistance } from './walk-layout.js';

function greenway(shore,mats,{strip,walkGround}) {
  const materialBands=[[-5.65,-2.38,mats.cycle],[-2.38,-2.14,mats.divide],[-2.14,2.42,mats.pavers],[2.42,2.62,mats.divide]];
  for(const [left,right,material] of materialBands) {
    strip(shore,material,walkEnd-14,walkStart+18,x=>[left,right].map(offset=>{
      const z=walkZ(x)+offset;
      return [walkGround(x,z),z];
    }),2.8,(x,y,z)=>[x*.39,(z-walkZ(x))*.39]);
  }
  for(const [a,b] of [[-6.72,-5.65],[2.62,4.38]]) {
    strip(shore,mats.riser,walkEnd-14,walkStart+18,x=>[a,b].map(offset=>{
      const z=walkZ(x)+offset;
      return [walkGround(x,z)-.008,z];
    }),2.8,(x,y,z)=>[x*.41,(z-walkZ(x))*.65]);
  }
  const markers=[];
  for(let x=74;x<walkStart;x+=10.2) {
    const z=walkZ(x)-3.84;
    const yaw=Math.atan2(walkZ(x+2)-walkZ(x-2),4);
    markers.push({pos:[x,walkGround(x,z)+.012,z],scale:[1.22,.020,.055],rotation:[0,-yaw,0]});
  }
  instances(shore,new THREE.BoxGeometry(),mats.divide,markers);
}

function parkEntries(shore,mats,{road,walkGround}) {
  const entries=[
    [546,4.75,-2.4], [1080,13.6,1.8], [1214,4.0,-2.1], [1799,7.4,4.1], [2218,8.4,2.8], [3175,6.6,-3.9],
  ];
  for(const [x,width,offset] of entries) {
    const near=walkZ(x)-5.78, far=road(x)+12.8;
    const point=(u,v)=>{
      const along=x+(u-.5)*(width+2.8*v**3)+offset*Math.sin(v*Math.PI/2);
      const z=THREE.MathUtils.lerp(far,near,v);
      return [along,walkGround(along,z)+.018,z];
    };
    grid(shore,mats.stone,8,18,point,{texture:([x,,z])=>[x*.33,z*.33]});
    for(const u of [.017,.983]) {
      grid(shore,mats.edge,1,18,(a,v)=>{
        const [x,y,z]=point(u+(a-.5)*.031,v);
        return [x,y+.016,z];
      });
    }
  }
}

function pathLights(shore,mats,lamps,{walkGround}) {
  const pools=[];
  for(let x=95;x<walkStart+8;x+=35.2) {
    if((x>2646&&x<2758)||(x>1040&&x<1135)) continue;
    const z=walkZ(x)-6.02, base=walkGround(x,z);
    cylinder(shore,mats.metal,x,base+.06,z,.136,.18,.17,10);
    cylinder(shore,mats.metal,x,base+1.85,z,.051,.087,3.72,10);
    tube(shore,mats.metal,[[x,base+3.52,z],[x,base+3.83,z+.34],[x,base+3.81,z+.97]],.049);
    box(shore,mats.metal,x,base+3.81,z+1.03,.20,.105,.36);
    box(shore,lamps.warm,x,base+3.747,z+1.03,.14,.025,.28);
    const poolZ=walkZ(x)-1.96;
    pools.push({pos:[x,walkGround(x,poolZ)+.024,poolZ],scale:[10.2,7.5,1],rotation:[-Math.PI/2,0,0]});
  }
  instances(shore,new THREE.PlaneGeometry(),lamps.pool,pools);
}

function bench(node,mats,x,y,z) {
  for(const dx of [-.68,.68]) {
    box(node,mats.metal,x+dx,y+.23,z,.10,.45,.41);
    box(node,mats.metal,x+dx,y+.62,z+.20,.083,.72,.086);
  }
  for(const dz of [-.17,-.06,.06,.17]) box(node,mats.wood,x,y+.46,z+dz,1.78,.063,.10);
  for(const dy of [.62,.73,.84]) box(node,mats.wood,x,y+dy,z+.214,1.78,.079,.066);
}

function pathFurniture(shore,mats,lamps,{walkGround}) {
  const random=randomFrom(71890);
  for(let x=188;x<3660;x+=63+random()*20) {
    if(x>995&&x<1160) continue;
    const z=walkZ(x)+3.61, y=walkGround(x,z);
    bench(shore,mats,x,y,z);
    box(shore,mats.metal,x+2.63,y+.41,z-.17,.41,.83,.44);
  }
  for(const stop of walkStops) {
    const x=stop.x-7.1, z=walkZ(x)+3.35, grade=walkGround(x,z);
    const sign=group(shore,'滨江步道里程与方向');
    sign.position.set(x,grade,z);
    sign.rotation.y=.43;
    box(sign,mats.metal,0,.63,0,.52,1.26,.13);
    box(sign,lamps.indicator,0,1.29,.022,.45,.043,.092);
    lettering(sign,`${(walkingDistance(x)/1000).toFixed(2)} km`,0,1.096,.073,.49,.19,
      {backing:'#253c3a',ink:'#eff5de',glow:.49});
    lettering(sign,stop.short,0,.809,.074,.48,.21,{backing:'#253c3a',ink:'#e9f1d6',glow:.39});
  }
}

function terrace(node,mats,lights,x,z,y,width,depth) {
  const arch=(u,r,h)=>[x+Math.cos(Math.PI*u)*width*r,y+h,z-Math.sin(Math.PI*u)*depth*r];
  for(let step=0;step<4;step++) {
    const radius=1+step*.073, height=step*.19;
    grid(node,mats.stone,48,1,(u,v)=>arch(u,radius+v*.073,height));
    grid(node,mats.riser,48,1,(u,v)=>arch(1-u,radius,height-.19*v));
    if(step%2===1) for(const u of [.17,.35,.65,.83]) {
      const point=arch(u,radius+.001,height-.05);
      box(node,lights.low,...point,.32,.045,.083);
    }
  }
}

function plantedBorders(shore,mats,{walkGround}) {
  const random=randomFrom(610981);
  const tufts=[[],[],[]];
  for(const [from,to,side,width] of [[155,512,1,2.8],[567,910,-1,3.4],
    [1160,1360,-1,4.2],[1694,1883,1,3.0],[2141,2310,-1,2.8],[2546,2613,1,2.4],
    [2945,3090,1,3.5],[3111,3220,1,4.0],[3515,3600,1,1.8],[3690,3732,1,1.6]]) {
    for(let x=from;x<to;x+=1.6+random()*4.1) {
      if(entriesClear(x)) continue;
      const z=walkZ(x)+(side>0?4.7:-7.4)+side*random()*width;
      const y=walkGround(x,z);
      for(let stem=0;stem<9;stem++) {
        const x2=x+(random()-.5)*1.06, z2=z+(random()-.5)*.59;
        const height=.19+random()*.32;
        tufts[Math.floor(random()*3)].push({pos:[x2,y+height*.44,z2],
          scale:[.042+random()*.057,height,.022+random()*.05],rotation:[(random()-.5)*.70,random()*Math.PI,.23+random()*.36]});
      }
    }
  }
  for(let i=0;i<3;i++) instances(shore,new THREE.ConeGeometry(.55,1,4),mats.grasses[i],tufts[i]);
}

function entriesClear(x) {
  return Math.abs(x-1080)<13||Math.abs(x-1799)<9||Math.abs(x-2218)<8||Math.abs(x-3175)<8;
}

function peacePark(shore,mats,lamps,{walkGround,strip}) {
  const park=group(shore,'世界和平公园草坪与临水平台');
  const center=3034;
  for(const [width,offset,material] of [[19,14,mats.pavers],[14.3,11.0,mats.grass]]) {
    strip(park,material,2964,3117,x=>{
      const side=4+width*Math.sqrt(Math.max(0,1-Math.pow((x-center)/86,2)));
      return [offset-side*.45,offset+side*.54].map(shift=>{
        const z=walkZ(x)+shift;
        return [walkGround(x,z)+.025+(material===mats.grass?.018:0),z];
      });
    },2.5);
  }
  for(let index=0;index<9;index++) {
    const x=2983+index*11.1, z=walkZ(x)+13.1, base=walkGround(x,z);
    cylinder(park,mats.stone,x,base+.10,z,.31,.38,.21,12);
    cylinder(park,mats.flag,x,base+2.53,z,.036,.053,5.04,8);
    cylinder(park,lamps.low,x,base+5.15,z,.064,.07,.14,8);
    grid(park,mats.flags[index%mats.flags.length],12,6,(u,v)=>[
      x-u*1.64,base+4.05+v*.96-.11*u*u,z+u*.26+Math.sin(u*8.7+v+index)*.21*u,
    ]);
  }
  for(let patch=0;patch<5;patch++) {
    const x=2987+patch*23.8, z=walkZ(x)+6.23;
    const y=walkGround(x,z);
    orb(park,mats.groundcover,x,y+.032,z,9.7,.24,1.02);
  }
  const x=3058, z=walkZ(x)+18.9;
  terrace(park,mats,lamps,x,z,walkGround(x,z)-.05,19.6,8.4);
}

function underBridge(shore,mats,lamps,{walkGround}) {
  const z=walkZ(2682)+17.8;
  terrace(shore,mats,lamps,2682,z,walkGround(2682,z)-.075,23.4,11.5);
  for(const x of [2648,2654,2707,2713]) {
    const z=walkZ(x)+4.08;
    box(shore,mats.stone,x,walkGround(x,z)+.35,z,.53,.79,.54);
    box(shore,lamps.low,x,walkGround(x,z)+.76,z,.35,.043,.36);
  }
}

export function buildWalkingShore(parent,mat,context) {
  const shore=group(parent,'万达至镇江阁滨江绿道');
  const lit=[];
  const lamp=(name,hue,strength)=>{
    const material=mat(name,hue,{emissive:hue,emissiveIntensity:strength});
    lit.push([material,strength]);
    return material;
  };
  const mats={
    pavers:mat('滨江绿道灰花岗岩','#8c9597',{surface:'pavers',roughness:.88,side:THREE.DoubleSide}),
    divide:mat('绿道浅石分隔条','#b3af9f',{surface:'concrete',side:THREE.DoubleSide}),
    edge:mat('滨江公园花岗岩镶边','#b8ada0',{surface:'ashlar',side:THREE.DoubleSide}),
    cycle:mat('滨江绿道暗砖红铺面','#75564f',{surface:'asphalt',roughness:.88,side:THREE.DoubleSide}),
    grass:mat('和平公园草坪','#46523b',{surface:'grass',side:THREE.DoubleSide}),
    grasses:['#57614b','#727a54','#464f3e'].map((color,i)=>mat(`绿道地被叶 ${i+1}`,color,{roughness:.88})),
    groundcover:mat('草坪边缘低地被','#3a4834',{surface:'grass',roughness:.94}),
    stone:mat('沿江广场浅色磨面石','#96918a',{surface:'ashlar',side:THREE.DoubleSide}),
    riser:mat('广场压顶与立面灰石','#6f716a',{surface:'concrete',side:THREE.DoubleSide}),
    metal:mat('绿道深灰灯杆','#333f43',{metalness:.45,roughness:.53}),
    flag:mat('和平公园旗杆银灰','#b4bbba',{metalness:.48,roughness:.35}),
    flags:['#ad684f','#b4a05a','#8278a1','#92a86d','#7d9aaf'].map((color,i)=>mat(`临江彩旗 ${i+1}`,color,{
      roughness:.85,side:THREE.DoubleSide,
    })),
    wood:mat('绿道木座椅','#82654c',{surface:'wood',roughness:.86}),
  };
  const poolMap=texture(64,64,(ctx,w,h)=>{
    const fade=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    fade.addColorStop(0,'rgba(255,229,180,.33)');
    fade.addColorStop(.44,'rgba(230,178,119,.17)');
    fade.addColorStop(1,'rgba(205,148,92,0)');
    ctx.fillStyle=fade; ctx.fillRect(0,0,w,h);
  });
  const lamps={
    warm:lamp('滨江绿道路灯暖白芯','#ffe4b0',2.22),
    low:lamp('广场压顶暖光','#ecd2a2',1.42),
    indicator:lamp('绿道里程牌照明','#b0dec8',1.21),
    pool:new THREE.MeshBasicMaterial({map:poolMap,transparent:true,depthWrite:false,opacity:.39,blending:THREE.AdditiveBlending}),
    spots:[],
  };
  greenway(shore,mats,context);
  parkEntries(shore,mats,context);
  pathLights(shore,mats,lamps,context);
  pathFurniture(shore,mats,lamps,context);
  plantedBorders(shore,mats,context);
  peacePark(shore,mats,lamps,context);
  underBridge(shore,mats,lamps,context);
  buildRetreatMemorial(shore,mat,mats,lamps,context);
  buildTwinSquare(shore,mat,mats,lamps,context);
  const x=3672, z=walkZ(x)-19.8;
  terrace(shore,mats,lamps,x,z,context.walkGround(x,z)-.08,19.6,10.4);
  batchStatic(shore);
  return dusk=>{
    lamps.pool.opacity=.39*(1-.92*dusk);
    for(const [material,strength] of lit) material.emissiveIntensity=strength*(1-.91*dusk);
    for(const [light,intensity] of lamps.spots) light.intensity=intensity*(1-.87*dusk);
  };
}
