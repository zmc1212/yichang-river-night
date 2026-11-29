import * as THREE from 'three';
import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, footprintTop, group, randomFrom } from './geometry.js';
import { wujiaGlazing } from './wujia-glazing.js';
import { buildWujiaHorizon, buildWujiaTowers } from './wujia-towers.js';
import { buildNineWharf, facadeSign } from './wujia-waterfront.js';
import data from './map.json';

const footprints=data.wujia.buildings;

export function replacesWujiaFootprint(id) {
  return id in footprints;
}

function longestFace(plan) {
  return walls(outwardOutline(plan)).filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
}

function marketPodium(solid,draw,shared,mats,id,grade,height,ifc=false) {
  const plan=outwardOutline(footprints[id]), top=grade+height;
  for(const [edge,face] of walls(plan).entries()) {
    const {length,riverFacing}=face;
    if(length<.25) continue;
    const facadeCenter=face.point(length*.5,0,0)[0];
    const isWanda=id===517890989;
    let solidWall=ifc?mats.ifcPodium:mats.storeStone;
    if(isWanda) {
      if(facadeCenter<3585||facadeCenter>3650&&facadeCenter<3698) solidWall=mats.storeRed;
      if(facadeCenter>=3698&&facadeCenter<3748) solidWall=mats.storeBlue;
    }
    draw.panel(face,solidWall,0,grade,length,top);
    draw.band(face,mats.podiumCoping,0,top-.72,length,top,-.07,.36);
    if (length<4.0) continue;
    const sections=Math.max(1,Math.round(length/(riverFacing?6.8:7.9)));
    const span=length/sections;
    const rnd=randomFrom(id+edge*19);
    for(let i=0;i<sections;i++) {
      const x=span*i;
      const lit=rnd()>.21;
      const worldX=face.point(x+span*.5,0,0)[0];
      const atrium=isWanda&&riverFacing&&(Math.abs(worldX-3614)<9||Math.abs(worldX-3688)<8||Math.abs(worldX-3758)<10);
      const groundGlass=atrium?mats.retailEntry:lit?mats.shopWindow:mats.officeGlass;
      const groundRoom=atrium?14:lit?4+Math.floor(rnd()*10):2;
      draw.band(face,mats.aluminum,x,grade+.32,x+.35,grade+5.45,.002,.58);
      draw.panel(face,groundGlass,x+.40,grade+.50,x+span-.16,grade+4.09,.24,roomUV(groundRoom));
      draw.panel(face,mats.officeGlass,x+.37,grade+4.15,x+span-.14,grade+5.24,.245);
      if (i%4===1&&span>2.5) draw.band(face,mats.aluminum,x+.05,grade+4.35,x+span-.12,grade+4.58,.035,1.48);
      if (!riverFacing) continue;
      if(atrium) {
        draw.panel(face,mats.officeReturn,x+.13,grade+5.18,x+span-.04,top-.40,.34);
        draw.band(face,mats.podiumCoping,x+.03,grade+4.43,x+span-.04,grade+4.68,.30,1.54);
        draw.panel(face,mats.warmTrim,x+.43,grade+4.44,x+span-.44,grade+4.51,1.55);
        for(let floor=0;floor<3;floor++) {
          const y=grade+5.9+floor*3.45;
          draw.panel(face,floor===0?mats.retailEntry:mats.shopWindow,x+.42,y,x+span-.36,y+2.76,.37,roomUV(floor===1?12:14));
          draw.panel(face,mats.aluminum,x+span*.52-.08,y,x+span*.52+.08,y+2.76,.41);
        }
      } else if (ifc||i%5===2) {
        const upperGlass=ifc?lit?mats.ifcPodiumGlazing:mats.officeReturn:shared.rooms;
        draw.panel(face,upperGlass,x+.48,grade+7.1,x+span-.49,top-2.7,.21,roomUV(ifc?13:14));
        draw.band(face,mats.podiumCoping,x+.46,top-2.74,x+span-.47,top-2.60,.08,.79);
      } else if(isWanda) {
        draw.panel(face,mats.podiumCoping,x+.07,grade+6.05,x+.11,top-1.1,.043);
        draw.panel(face,mats.podiumCoping,x+.07,grade+10.33,x+span-.035,grade+10.36,.046);
      }
    }
    if(riverFacing&&length>12) {
      draw.panel(face,ifc?mats.ifcCrown:mats.officeLine,.09,grade+5.4,length-.09,grade+5.56,.27);
      if(ifc) draw.panel(face,mats.ifcEdge,.09,top-1.62,length-.09,top-1.42,.29);
    }
    if(isWanda&&riverFacing&&length>27) {
      if(facadeCenter<3585) facadeSign(draw,face,'万达广场',length*.51,grade+12.1,17.5,3.25,'#ffd8ab',.41);
      if(facadeCenter>3765&&facadeCenter<3795) facadeSign(draw,face,'IMAX',length*.51,grade+12.1,11.6,2.65,'#99ccfd',.41);
    }
  }
  footprintTop(solid,plan,top-.10,mats.roof);
  const front=longestFace(plan);
  if(ifc) facadeSign(draw,front,'宜昌国际广场',front.length*.49,grade+6.58,20,2.18,'#e3f1ff',.27);
}

export function buildWujia(parent,mat,shared,context) {
  const {pathY,skyPhoto,ground}=context;
  const grade=pathY-.02;
  const city=group(parent,'伍家岗沿江 · 九码头和万达广场');
  const buildings=group(city,'临江玻璃幕墙与商场');
  const draw=facadeMesh(buildings);
  const lit=[];
  const glow=(name,color,emissive,intensity,extra={})=>{
    const material=mat(name,color,{emissive,emissiveIntensity:intensity,...extra});
    lit.push([material,intensity]);
    return material;
  };
  const glass=(name,tint,emissive,intensity=.16)=>glow(name,tint,emissive,intensity,
    {roughness:.34,metalness:.29,envMapIntensity:.8});
  const glazing=wujiaGlazing(glow,skyPhoto,buildWujiaHorizon(ground,grade));
  const materials={
    officeGlass:glass('万达深灰幕墙','#304751','#668795',.12),
    officeReturn:glass('万达幕墙阴面','#23333c','#507186',.08),
    officeFrame:glow('万达临江灰银竖框','#929da0','#bac4c6',.23,{metalness:.43,roughness:.42}),
    officeSideFrame:glow('万达侧向灰银竖框','#798589','#96a0a5',.15,{metalness:.43,roughness:.42}),
    officeEdge:glow('万达银灰收边','#828f95','#aab7bd',.20,{metalness:.39,roughness:.47}),
    officeSpandrel:glow('万达深灰层间背板','#343d41','#657b85',.045,{metalness:.24,roughness:.55}),
    wandaEdgeLight:glow('万达临江立面暖白灯带','#92836b','#fce5bc',1.42),
    hotelStone:glow('酒店灰米色石材竖框','#9e968c','#c3ad9a',.12,{surface:'concrete'}),
    hotelRib:glow('酒店深银色窗框与吊杆','#707779','#98a3a3',.24,{metalness:.41,roughness:.43}),
    hotelLobby:glow('酒店门厅长窗','#b8a18a','#ffe6cc',1.60,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    canopy:glow('酒店夹胶雨棚玻璃','#414f56','#83979d',.14,{side:THREE.DoubleSide,metalness:.58,roughness:.38}),
    warmTrim:glow('酒店门厅暖色灯具','#d7aa76','#ffe3b9',1.72),
    homeRooms:glow('住宅零散暖灯','#aa9c87','#fae8ca',1.31,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    shopWindow:glow('九码头商铺室内灯','#c4a487','#f4e0c4',1.74,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    retailEntry:glow('万达商场门厅暖光','#d1ad84','#ffe0ae',2.74,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    ifcShadow:glass('国际广场深色幕墙单元','#142e42','#567d9a',.12),
    ifcFrame:glow('国际广场深灰幕墙框','#374b57','#6d879a',.09,{metalness:.45}),
    ifcLine:glow('国际广场窄幅蓝色灯条','#4479a3','#8fbce3',1.02),
    vent:glow('国际广场设备层深色格栅','#1b242a','#52616a',.08,{metalness:.34,roughness:.73}),
    ventBlade:glow('国际广场设备层百叶横片','#3b4853','#6f8da0',.16,{metalness:.38,roughness:.62}),
    ifcLobby:glow('国际广场塔楼门厅玻璃','#8499a6','#e0e8f1',1.18,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    ifcEdge:glow('国际广场冰蓝线光','#527fa9','#6fbefe',.83),
    ifcCrown:glow('国际广场楼冠银白灯','#95b0ba','#ccdce1',1.21),
    crownGlass:glass('塔楼楼冠深色玻璃','#253845','#546c7d',.11),
    crownShadow:mat('楼冠内层阴影','#202a30',{metalness:.24,roughness:.65}),
    ifcPodium:glow('国际广场退台裙房铝板','#708493','#6f9abe',.26,{surface:'concrete'}),
    ifcPodiumGlazing:glow('国际广场底商窗灯','#7996a7','#e1eef8',.91,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    officeLine:glow('江北楼顶暖白灯','#a7aeaa','#f4dfbd',1.13),
    residenceGlass:glass('江边住宅玻璃','#243944','#587991',.105),
    slabStone:glow('北岸住宅灰白阳台板','#a39c90','#bebcb0',.215,{surface:'concrete'}),
    paleStone:glow('国际广场旁住宅浅色石材','#b5b0a2','#c1baae',.22,{surface:'concrete'}),
    recess:glow('住宅阳台内墙','#454e55','#657b8a',.10,{roughness:.79}),
    balcony:glass('北岸住宅阳台深玻璃','#344855','#7295a9',.18),
    twinGrille:glow('国际广场住宅山墙金属竖框','#42515b','#768c97',.14,{metalness:.3,roughness:.49}),
    twinTrace:glow('国际广场住宅阳台灯','#95a8ae','#d0e0e2',.82),
    aluminum:mat('北岸商住银灰包边','#7d898e',{metalness:.34,roughness:.49}),
    storeRed:glow('万达裙房铜红覆板','#99574c','#cb8256',.26,{surface:'concrete'}),
    storeBlue:glow('万达裙房蓝灰覆板','#3f586c','#64839b',.19,{metalness:.21,roughness:.58}),
    storeStone:glow('万达米黄色幕墙石材','#aaa093','#e9c595',.24,{surface:'concrete'}),
    podiumCoping:mat('北岸低楼深灰檐口','#50565c',{roughness:.71}),
    roof:mat('北岸屋面灰色铺面','#525b64',{surface:'concrete',roughness:.88}),
    equipment:mat('北岸屋面空调机组','#42494d',{metalness:.36,roughness:.70}),
  };

  marketPodium(buildings,draw,shared,materials,517890989,grade,19.3);
  marketPodium(buildings,draw,shared,materials,1002203063,grade,9.9);
  marketPodium(buildings,draw,shared,materials,1013100017,grade,15.3,true);
  marketPodium(buildings,draw,shared,materials,1551918390,grade,9.8);
  marketPodium(buildings,draw,shared,materials,1551918391,grade,12.2);
  marketPodium(buildings,draw,shared,materials,1551918392,grade,20.3);
  buildWujiaTowers(buildings,draw,materials,glazing,grade);
  draw.flush();
  batchStatic(buildings);
  const setPierDusk=buildNineWharf(city,mat,shared,context);
  return dusk=>{
    for(const [material,strength] of lit) material.emissiveIntensity=strength*(1-.84*dusk);
    glazing.setDusk(dusk);
    setPierDusk(dusk);
  };
}
