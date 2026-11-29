import * as THREE from 'three';
import { facadeMesh, walls } from './facade-geometry.js';
import { batchStatic, beam, box, cylinder, grid, group, instances, lettering, mesh, randomFrom, tube } from './geometry.js';
import { orangeSite, teaSite, walkZ } from './walk-layout.js';
import { facadeSign } from './wujia-waterfront.js';

const pavingUV={texture:([x,,z])=>[x*.39,z*.43]};
const lerp=THREE.MathUtils.lerp;

function plantedPocket(parent,mats,walkGround,x,z,width,depth,seed) {
  const shape=(u,v)=>{
    const a=x+(u-.5)*width, b=z+(v-.5)*depth*(.62+.38*Math.sin(u*Math.PI));
    return [a,walkGround(a,b)+.088,b];
  };
  grid(parent,mats.darkStone,16,6,shape,pavingUV);
  grid(parent,mats.earth,16,6,(u,v)=>{
    const [x,y,z]=shape(.032+u*.936,.07+v*.86);
    return [x,y+.052,z];
  },pavingUV);
  for(const side of [0,1]) for(let i=0;i<8;i++) {
    beam(parent,mats.edge,shape(i/8,side),shape((i+1)/8,side),.125,.143);
  }
  const rng=randomFrom(seed);
  const shrubs=[[],[]];
  for(let i=0;i<Math.ceil(width*depth*.64);i++) {
    const [a,y,b]=shape(.064+.872*rng(),.16+.68*rng());
    const size=.27+rng()*.36;
    shrubs[i%2].push({pos:[a,y+size*.33,b],scale:[size*1.18,size,size*.86],
      rotation:[rng()*.40,rng()*6.28,rng()*.23]});
  }
  const leafCluster=new THREE.IcosahedronGeometry(.74,1);
  shrubs.forEach((items,i)=>instances(parent,leafCluster,mats.leaves[i],items));
}

function pocketSeat(parent,mats,x,y,z,angle) {
  const seat=group(parent,'老城沿江坐凳');
  seat.position.set(x,y,z);
  seat.rotation.y=angle;
  for(const a of [-.71,.71]) box(seat,mats.darkStone,a,.23,0,.29,.45,.47);
  for(const b of [-.195,-.067,.067,.195]) box(seat,mats.wood,0,.469,b,2.04,.073,.112);
}

function pathPool(node,lamps,walkGround,x,z,color,power) {
  const lamp=new THREE.SpotLight(color,power,14,.76,.86,2);
  const ground=walkGround(x,z);
  lamp.position.set(x,ground+3.45,z+.58);
  lamp.target.position.set(x+.7,ground+.054,z-.8);
  node.add(lamp,lamp.target);
  lamps.spots.push([lamp,power]);
}

function yimaSquare(node,mats,lamps,{road,walkGround,pathY}) {
  const site=group(node,'一马路滨江入口的广场和街心园路');
  const center=t=>1819-22*t+1.58*Math.sin(t*Math.PI);
  const point=(u,v)=>{
    const x=center(v)+(u-.5)*(26.4-4.1*v);
    const z=lerp(walkZ(x)-5.57,road(x)+14.16,v);
    return [x,walkGround(x,z)+.059,z];
  };
  grid(site,mats.redStone,14,34,point,pavingUV);
  grid(site,mats.stone,7,30,(u,v)=>{
    const [x,y,z]=point(.5+(u-.5)*(.24+.16*v**3),v);
    return [x,y+.044,z];
  },pavingUV);
  for(const t of [.22,.45,.68,.875]) {
    grid(site,mats.edge,12,1,(u,v)=>{
      const [x,y,z]=point(u,t+v*.009);
      return [x,y+.074,z];
    },pavingUV);
    for(const v of [.29,.70]) {
      const [x,,z]=point(v,t+.047);
      plantedPocket(site,mats,walkGround,x,z,3.02,3.8,Math.floor(x*23));
    }
  }
  for(const [offset,x] of [[-10,1753],[-13,1775],[-12,1832],[-17,1867]]) {
    const z=walkZ(x)+offset;
    pocketSeat(site,mats,x,walkGround(x,z)+.06,z,-.24);
  }
  const intersection=1797;
  for(let i=0;i<22;i++) grid(site,mats.whiteLine,4,1,(u,v)=>{
    const x=intersection+(u-.5)*5.35;
    const z=road(x)-11.84+i*1.05+v*.46;
    return [x,pathY-.124,z];
  });
  const x=1810,z=walkZ(x)-11.20;
  box(site,mats.metal,x,walkGround(x,z)+.763,z,.074,1.53,.087);
  lettering(site,'一马路',x,walkGround(x,z)+1.46,z+.054,1.20,.28,
    {backing:'#293d3e',ink:'#edf0dc',glow:.35});
  pathPool(site,lamps,walkGround,1814,walkZ(1814)-17.9,'#ffe3bb',67);
}

function mezzanine(building,mat,y,width,depth,radius) {
  const hw=width*.5,hd=depth*.5;
  const shape=new THREE.Shape();
  shape.moveTo(-hw,-hd);shape.lineTo(hw,-hd);shape.lineTo(hw,hd);shape.lineTo(-hw,hd);shape.closePath();
  const cut=new THREE.Path();
  cut.absarc(0,0,radius,0,Math.PI*2,true);
  shape.holes.push(cut);
  const geometry=new THREE.ShapeGeometry(shape,64);
  geometry.rotateX(-Math.PI/2);
  return mesh(building,geometry,mat,0,y,0);
}

function citrusStairs(parent,mats) {
  const low=4.14, high=8.05, steps=32;
  const inner=2.52, outer=5.20;
  const rise=t=>lerp(low,high,t);
  const angle=t=>-.63+Math.PI*1.69*t;
  const pos=(radius,t,height)=>[radius*Math.cos(angle(t)),height,radius*Math.sin(angle(t))];
  for(let step=0;step<steps;step++) {
    const a=step/steps,b=(step+1)/steps,y=rise(b);
    grid(parent,mats.step,2,1,(u,v)=>pos(lerp(inner,outer,v),lerp(a,b,u),y));
    grid(parent,mats.orange,3,1,(u,v)=>pos(lerp(inner,outer,u),a,lerp(rise(a)-.062,y,v)));
  }
  for(const r of [inner,outer]) {
    grid(parent,mats.orange,68,3,(u,v)=>pos(r,u,rise(u)-.18+v*.93));
    const top=Array.from({length:69},(_,i)=>pos(r,i/68,rise(i/68)+.77));
    tube(parent,mats.stairLight,top,.039,7);
    tube(parent,mats.orange,top.map(([x,y,z])=>[x,y+.051,z]),.061,8);
  }
  const start=angle(0), end=angle(1);
  for(const [a,height] of [[start,low],[end,high]]) {
    const pad=box(parent,mats.step,3.76*Math.cos(a),height-.09,3.76*Math.sin(a),2.64,.20,1.79);
    pad.rotation.y=-a;
  }
}

function citrusHouse(parent,mats,lamps,{walkGround}) {
  const [x,z]=orangeSite, ground=walkGround(x,z);
  const house=group(parent,'云集路 橘·元宇宙');
  house.position.set(x,ground+.052,z);
  house.rotation.y=.17;
  const w=20.8,d=19.6, hw=w/2,hd=d/2;
  const plan=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  const draw=facadeMesh(house);
  for(const s of [-1,1]) {
    box(house,mats.darkStone,s*7.68,1.80,-.35,4.34,3.60,17.30);
    box(house,mats.darkStone,s*7.70,.21,.55,4.64,.42,17.9);
  }
  box(house,mats.stone,0,.135,1.24,11.2,.266,17.8);
  box(house,mats.core,0,1.71,-5.05,3.95,3.32,2.61);
  for(const x of [-2.38,0,2.38]) {
    box(house,mats.stairLight,x,3.63,6.11,1.83,.052,.087);
    box(house,mats.casing,x,.36,5.20,1.77,.105,.66);
  }
  for(const a of [-3.4,3.4]) for(const b of [-6.1,6.1]) cylinder(house,mats.metal,a,1.97,b,.091,.107,3.95,12);
  mezzanine(house,mats.darkStone,4.17,w,d,2.48);
  mezzanine(house,mats.darkStone,8.055,w-.28,d-.26,5.19);
  citrusStairs(house,mats);
  for(const face of walls(plan)) {
    const {length}=face;
    draw.band(face,mats.casing,0,3.69,length,4.20,-.34,.18);
    draw.band(face,mats.casing,0,7.79,length,8.20,-.36,.23);
    draw.panel(face,mats.terraceGlass,.05,8.22,length-.05,9.02,-.13);
    draw.panel(face,mats.metal,0,9.00,length,9.056,-.117);
    draw.panel(face,mats.glass,.041,4.24,length-.043,7.77,-.029);
    const count=Math.max(3,Math.round(length/1.92));
    for(let i=0;i<=count;i++) {
      const a=i*length/count;
      draw.band(face,mats.metal,Math.max(0,a-.041),4.19,Math.min(length,a+.041),7.83,-.124,.031);
      if(i%2===0) draw.panel(face,mats.terraceFrame,Math.max(0,a-.027),8.19,Math.min(length,a+.028),9.04,-.118);
    }
    draw.band(face,mats.stairLight,.18,7.64,length-.19,7.68,-.61,-.28);
    if(face.riverFacing) facadeSign(draw,face,'橘 · Orange',length*.50,8.18,8.92,.94,'#ffd69e',.241);
  }
  draw.flush();
  for(const [a,b] of [[-6.5,3.65],[-6.92,-2.6],[5.96,-4.6],[6.72,3.24],[-2.10,7.15],[3.32,7.09]]) {
    cylinder(house,mats.table,a,4.905,b,.51,.51,.073,14);
    cylinder(house,mats.metal,a,4.524,b,.034,.061,.73,9);
    for(const shift of [-.69,.69]) {
      box(house,mats.seat,a+shift,4.65,b,.37,.097,.44);
      box(house,mats.seat,a+shift*1.23,4.94,b,.055,.40,.42);
    }
  }
  for(const [r,h,start,end,color] of [[6.14,7.47,.1,5.7,mats.blueLine],[6.54,7.51,-2.5,3.26,mats.stairLight]]) {
    tube(house,color,Array.from({length:44},(_,i)=>{
      const angle=lerp(start,end,i/43);
      return [r*Math.cos(angle),h,r*Math.sin(angle)];
    }),.064,8);
  }
  pathPool(parent,lamps,walkGround,x+3,z+9,'#ffd6a3',83);
}

function mirroredTeaHouse(parent,mats,lamps,{walkGround}) {
  const [x,z]=teaSite, ground=walkGround(x,z);
  const house=group(parent,'学院街 宜红茶室');
  house.position.set(x,ground+.04,z);
  house.rotation.y=.19;
  const w=19.4,d=9.05, hw=w/2,hd=d/2;
  const roof=(x,z)=>3.36+1.11*(Math.abs(x)/hw)**1.58+.28*z/hd;
  const plan=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]];
  const draw=facadeMesh(house);
  grid(house,mats.teaRoof,32,6,(u,v)=>{
    const x=(u-.5)*(w+2.05), z=(v-.5)*(d+1.27);
    return [x,roof(x,z)+.10,z];
  },pavingUV);
  grid(house,mats.wood,32,6,(u,v)=>{
    const x=(u-.5)*(w+1.97), z=(v-.5)*(d+1.22);
    return [x,roof(x,z)-.029,z];
  },pavingUV);
  box(house,mats.teaBase,0,.15,0,w+.62,.30,d+.53);
  for(const face of walls(plan)) {
    const count=Math.max(1,Math.ceil(face.length/1.13)), span=face.length/count;
    for(let i=0;i<count;i++) {
      const a=i*span,b=(i+1)*span;
      const head=u=>{const [x,,z]=face.point(u,0,0);return roof(x,z)-.077;};
      const p=face.point;
      draw.quad(mats.teaMirror,p(a+.022,.34,.04),p(b-.022,.34,.04),p(b-.022,head(b),.04),p(a+.022,head(a),.04));
      draw.band(face,mats.metal,a,.255,a+.042,head(a),-.07,.07);
      draw.quad(mats.metal,p(a,head(a)-.051,.06),p(b,head(b)-.051,.06),p(b,head(b)+.046,.06),p(a,head(a)+.046,.06));
      if(face.riverFacing&&i>3&&i<count-4) {
        const lamp=i%4===1?mats.wood:mats.teaWarm;
        draw.panel(face,lamp,a+.10,1.08,b-.14,2.08,-1.05);
        draw.panel(face,mats.wood,a+.15,.56,b-.17,1.078,-.85);
      }
    }
    if(face.riverFacing) facadeSign(draw,face,'宜 红 茶 室',face.length*.49,2.69,6.0,.48,'#f0d1a3',.072);
  }
  draw.flush();
  for(const a of [-6.96,-3.44,0,3.44,6.96]) {
    cylinder(house,mats.wood,a,.748,hd+1.32,.57,.57,.068,16);
    cylinder(house,mats.metal,a,.43,hd+1.32,.034,.067,.63,8);
    for(const sign of [-1,1]) pocketSeat(house,mats,a+sign*.87,.02,hd+1.31,Math.PI/2);
  }
  pathPool(parent,lamps,walkGround,x-2.5,z+5.2,'#ffdab2',68);
}

export function buildOldCityPark(parent,mat,base,lamps,context) {
  const node=group(parent,'一马路 云集路与学院街江边节点');
  const {walkGround}=context;
  const surface=(name,color,pattern)=>mat(name,color,{surface:pattern,roughness:.86,side:THREE.DoubleSide});
  const light=(name,color,power)=>mat(name,color,{emissive:color,emissiveIntensity:power});
  const mats={
    ...base,
    darkStone:surface('老城滨江树池石与橘屋基座','#656560','ashlar'),
    earth:surface('老城边角花园低地被','#484f3f','grass'),
    redStone:surface('一马路暖灰与砖红石拼铺','#8b6d5d','pavers'),
    whiteLine:surface('一马路磨损的斑马线','#b0a996','asphalt'),
    core:surface('橘屋首层局部暖色侧墙','#a46843','concrete'),
    casing:surface('橘屋玻璃厅浅铝板收边','#8f8d86','concrete'),
    step:surface('橘屋旋梯暗赭色踏面','#6e482f','concrete'),
    orange:mat('橘屋受檐灯照亮的橘色铝板','#a85930',{surface:'concrete',roughness:.66,
      side:THREE.DoubleSide,emissive:'#ca6732',emissiveIntensity:.41}),
    leaves:['#405039','#515c3c'].map((color,i)=>mat(`老城园路常绿小灌木 ${i+1}`,color,{roughness:.86})),
    terraceGlass:mat('橘屋天台浅绿玻璃栏板','#798888',{roughness:.28,metalness:.18,
      transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}),
    terraceFrame:mat('屋顶玻璃夹子','#5a625f',{roughness:.41,metalness:.45}),
    glass:mat('橘屋二层低铁落地玻璃','#738084',{roughness:.28,metalness:.15,
      transparent:true,opacity:.37,depthWrite:false,side:THREE.DoubleSide}),
    teaMirror:mat('宜红茶室灰银镜面玻璃','#748078',{roughness:.20,metalness:.57,envMapIntensity:1.39,
      transparent:true,opacity:.60,depthWrite:false,side:THREE.DoubleSide}),
    teaRoof:mat('宜红茶室折起的深灰金属屋面','#535957',{roughness:.48,metalness:.38,side:THREE.DoubleSide}),
    teaBase:surface('宜红茶室浅色石阶','#98917e','ashlar'),
    table:surface('橘屋原木桌面','#8d7052','wood'),
    seat:surface('橘屋低饱和皮座','#745746','concrete'),
    teaWarm:light('宜红茶室窗里的暖灯','#e7c08d',1.09),
    stairLight:light('橘屋旋梯的橙金灯带','#f4a05a',2.05),
    blueLine:light('橘屋玻璃厅内蓝灯','#66a9de',1.48),
  };
  yimaSquare(node,mats,lamps,context);
  citrusHouse(node,mats,lamps,context);
  mirroredTeaHouse(node,mats,lamps,context);

  for(const {site:[siteX,siteZ],w,offset} of [
    {site:orangeSite,w:24,offset:-2.2}, {site:teaSite,w:26,offset:2.84},
  ]) {
    grid(node,mats.stone,23,20,(u,v)=>{
      const x=siteX+(u-.5)*(w-12*v)+offset*v;
      const z=lerp(siteZ,walkZ(x)-5.60,v);
      return [x,walkGround(x,z)+.073,z];
    },pavingUV);
  }
  for(const [x,offset,width,depth] of [[1762,-16,17,3.1],[1858,-16,14,3.5],
    [1433,-13,16,3.4],[1406,-15,18,3.1],[1195,-14,8,3],[1123,-33,7.1,3.5],[1059,-33,7.1,3.5],[1028,-10.6,7,2.2],
    [798,-13,15,3.0],[741,-15,18,3.8],[546,-12,10,3.2],[479,-15,16,3.3]]) {
    const z=walkZ(x)+offset;
    plantedPocket(node,mats,walkGround,x,z,width,depth,x*14);
  }
  for(const x of [813,773,737,602,522,480]) {
    const z=walkZ(x)-8.65;
    pocketSeat(node,mats,x,walkGround(x,z)+.066,z,.18);
  }
  batchStatic(node);
  return dusk=>{
    mats.teaWarm.emissiveIntensity=1.09*(1-.87*dusk);
    mats.orange.emissiveIntensity=.41*(1-.89*dusk);
    mats.stairLight.emissiveIntensity=2.05*(1-.89*dusk);
    mats.blueLine.emissiveIntensity=1.48*(1-.91*dusk);
  };
}
