import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, grid, group, instances, lettering, orb, randomFrom, texture, tube } from './geometry.js';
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

function memorial(shore,mats,lamps,{walkGround}) {
  // OpenStreetMap memorial node 9724055126 and the waterfront elevation.
  const x=2585.6, z=-329.8;
  const node=group(shore,'宜昌大撤退纪念园');
  node.position.set(x,walkGround(x,z),z);
  node.rotation.y=.26;
  for(const [step,width,depth] of [[0,23.6,10.2],[1,21.4,8.8],[2,19.0,7.4]]) {
    box(node,mats.stone,0,.11+step*.19,0,width,.27,depth);
  }
  for(const dx of [-11,0,11]) {
    box(node,mats.stone,dx,.035,6.2,10.96,.09,5.4);
    box(node,mats.riser,dx,.088,8.45,10.98,.027,.21);
  }
  const widths=[2.38,2.07,2.1,2.87,2.38,2.41];
  let start=-7.32;
  for(const [index,width] of widths.entries()) {
    const height=[3.61,4.17,4.42,5.40,5.11,4.51][index];
    const panel=box(node,index%2===0?mats.relief:mats.reliefShade,start+width/2,height/2+.77,index%2*.12,width-.13,height,1.52);
    panel.rotation.z=[.045,.009,.058,.112,-.084,.072][index];
    for(const row of [0,1,2]) {
      tube(node,mats.bronze,Array.from({length:7},(_,i)=>{
        const x=start+(i+.15)*width/6.25;
        return [x,1.55+row*.24+.26*Math.sin(x*.77)+.037*x,.811+index%2*.12];
      }),.03);
    }
    start+=width;
  }
  beam(node,mats.anchor,[-3.44,6.42,-.80],[6.0,5.68,-.92],.63,.57);
  tube(node,mats.anchor,[[2.8,4.98,-.94],[5.78,5.0,-1.06],[6.34,5.92,-1.02],[5.08,7.32,-1.07],[3.61,8.04,-1.10]],.42,9);
  cylinder(node,mats.anchor,-3.54,6.45,-.80,.65,.55,.46,14).rotation.x=Math.PI/2;
  lettering(node,'1938 · 10 · 11',.10,.86,1.21,11.9,.68,{glow:.42,ink:'#f4ca88',backing:'#533a24',serif:true});
  for(const x of [-6.3,0,6.3]) box(node,lamps.low,x,.39,3.42,1.28,.049,.16);
  for(const x of [-4,5]) {
    const light=new THREE.SpotLight('#e5b984',37,13,.57,.85,2);
    light.position.set(x,1.08,4.12);
    light.target.position.set(x*.72,4.13,.33);
    node.add(light,light.target);
    lamps.spots.push([light,light.intensity]);
  }
}

function octagonalRoof(node,mats,eave,radius,rise) {
  const angles=Array.from({length:9},(_,i)=>Math.PI/8+i*Math.PI/4);
  for(let edge=0;edge<8;edge++) {
    const side=(u,v)=>{
      const a=angles[edge], b=angles[edge+1];
      const r=radius*(.085+.915*v);
      const turn=1-4*u*(1-u);
      return [r*THREE.MathUtils.lerp(Math.cos(a),Math.cos(b),u),
        eave+rise*Math.pow(1-v,1.53)+.53*turn*Math.pow(v,5),
        r*THREE.MathUtils.lerp(Math.sin(a),Math.sin(b),u)];
    };
    grid(node,mats.tiles,14,12,side,{texture:(_,u,v)=>[u*3.5,v*2.8]});
    for(let i=0;i<=12;i++) {
      const u=i/12;
      tube(node,i===0?mats.ridge:mats.tiles,[.19,.36,.59,.79,1.016].map(v=>{
        const [x,y,z]=side(u,Math.min(v,1));
        return [x*v/Math.min(v,1),y+.065+(v>1?.045:0),z*v/Math.min(v,1)];
      }),i===0?.074:.039);
    }
    const corner=side(0,1);
    tube(node,mats.ridge,[side(0,.73),side(0,.91),corner,[corner[0]*1.046,corner[1]+.17,corner[2]*1.046],
      [corner[0]*1.07,corner[1]+.41,corner[2]*1.07]],.061);
    box(node,mats.bronze,corner[0],corner[1]-.20,corner[2],.105,.177,.105);
    beam(node,mats.ridge,side(0,.98),side(1,.98),.11,.109);
  }
}

function ancientPavilion(shore,mats,lamps,x,z,y) {
  const node=group(shore,'双亭广场双层八角亭');
  node.position.set(x,y,z);
  const radians=Math.PI/8;
  for(const [r,height,depth,mat] of [[5.04,.10,.29,mats.stone],[4.78,.44,.47,mats.riser],[4.72,.73,.17,mats.stone]]) {
    cylinder(node,mat,0,height,0,r,r,depth,8).rotation.y=radians;
  }
  const columns=Array.from({length:9},(_,i)=>[Math.cos(i*Math.PI/4+radians),Math.sin(i*Math.PI/4+radians)]);
  for(let i=0;i<8;i++) {
    const [a,b]=columns[i], [c,d]=columns[i+1];
    cylinder(node,mats.red,a*3.95,2.39,b*3.95,.129,.163,3.20,12);
    cylinder(node,mats.stone,a*3.95,.924,b*3.95,.215,.246,.25,10);
    cylinder(node,mats.red,a*2.12,5.15,b*2.12,.095,.114,1.49,9);
    beam(node,mats.ridge,[a*4.01,3.87,b*4.01],[c*4.01,3.87,d*4.01],.22,.29);
    beam(node,mats.ridge,[a*3.91,3.46,b*3.91],[c*3.91,3.46,d*3.91],.11,.117);
    beam(node,lamps.low,[a*3.76,3.76,b*3.76],[c*3.76,3.76,d*3.76],.046,.063);
    for(let slat=1;slat<15;slat++) {
      const f=slat/15, x=(a+(c-a)*f)*3.91, z=(b+(d-b)*f)*3.91;
      box(node,mats.ridge,x,3.64,z,.051,.32,.053);
    }
    if(i!==0&&i!==4) {
      beam(node,mats.stone,[a*4.45,1.33,b*4.45],[c*4.45,1.33,d*4.45],.135,.19);
      beam(node,mats.stone,[a*4.45,.98,b*4.45],[c*4.45,.98,d*4.45],.17,.18);
      beam(node,mats.stone,[a*4.44,.97,b*4.44],[c*4.44,.97,d*4.44],.073,.28);
      for(const t of [.17,.37,.61,.81]) box(node,mats.stone,(a+(c-a)*t)*4.45,1.13,(b+(d-b)*t)*4.45,.12,.33,.13);
    }
  }
  for(let step=0;step<5;step++) box(node,mats.stone,0,.075*(step+1),4.97-step*.22,2.06,.15*(step+1),.37);
  octagonalRoof(node,mats,4.01,5.76,1.59);
  octagonalRoof(node,mats,5.86,3.46,1.86);
  cylinder(node,mats.ridge,0,7.60,0,.24,.38,.29,10);
  cylinder(node,mats.ridge,0,7.90,0,.039,.25,.48,10);
}

function twinSquare(shore,mats,lamps,{strip,walkGround,pathY}) {
  const square=group(shore,'双亭广场与滨江公园石牌坊');
  strip(square,mats.stone,1018,1136,x=>[-23,28].map(offset=>{
    const z=walkZ(x)+offset;
    return [walkGround(x,z)+.065,z];
  }),1.7);
  for(const x of [1049,1100]) {
    const z=walkZ(x)+13.2;
    ancientPavilion(square,mats,lamps,x,z,walkGround(x,z)+.07);
  }
  const gate=group(square,'滨江公园石牌坊');
  gate.position.set(1080,pathY-.14,walkZ(1080)-22.5);
  gate.rotation.y=-.08;
  for(const x of [-6.5,-2.9,2.9,6.5]) {
    box(gate,mats.stone,x,.27,0,1.7,.55,1.54);
    box(gate,mats.stone,x,2.14,0,.82,3.77,.82);
    box(gate,mats.riser,x,3.86,0,1.21,.30,1.19);
  }
  box(gate,mats.stone,0,4.03,0,14.35,.61,1.0);
  box(gate,mats.stone,0,4.77,0,7.38,1.06,1.02);
  box(gate,mats.riser,0,5.34,0,8.07,.18,1.58);
  lettering(gate,'滨江公园',0,4.77,.522,5.76,.64,{serif:true,ink:'#ebc977',backing:'#6c635e',glow:.48});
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
    tiles:mat('双亭墨绿琉璃瓦','#336151',{surface:'tile',roughness:.42,side:THREE.DoubleSide}),
    ridge:mat('双亭青绿脊与檐口','#35534a',{roughness:.54}),
    red:mat('双亭朱红木柱','#853b2e',{surface:'wood',roughness:.55}),
    bronze:mat('景观铸铜细部','#88684b',{metalness:.45,roughness:.63}),
    relief:mat('纪念园浅铜浮雕板','#af8654',{surface:'ashlar',emissive:'#8d6232',emissiveIntensity:.13}),
    reliefShade:mat('纪念园赭铜刻面','#9b6637',{surface:'ashlar',emissive:'#866033',emissiveIntensity:.11}),
    anchor:mat('纪念园深蓝铁锚','#3c5580',{metalness:.31,roughness:.54,emissive:'#2e4c7b',emissiveIntensity:.12}),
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
  memorial(shore,mats,lamps,context);
  twinSquare(shore,mats,lamps,context);
  const x=3672, z=walkZ(x)-19.8;
  terrace(shore,mats,lamps,x,z,context.walkGround(x,z)-.08,19.6,10.4);
  batchStatic(shore);
  return dusk=>{
    lamps.pool.opacity=.39*(1-.92*dusk);
    for(const [material,strength] of lit) material.emissiveIntensity=strength*(1-.91*dusk);
    for(const [light,intensity] of lamps.spots) light.intensity=intensity*(1-.87*dusk);
  };
}
