import * as THREE from 'three';
import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { corniceWash, roomUV } from './facade-materials.js';
import { batchStatic, footprintTop, group, randomFrom } from './geometry.js';
import { wujiaGlazing } from './wujia-glazing.js';
import { buildWujiaHorizon, buildWujiaTowers } from './wujia-towers.js';
import { buildNineWharf, facadeSign } from './wujia-waterfront.js';
import { buildWujiaStreet } from './wujia-street.js';
import data from './map.json';

const footprints=data.wujia.buildings;
const wandaSigns=[
  {x:3554, label:'万达广场', width:16.8, height:3.06, y:13.4, ink:'#ff7263'},
  {x:3629, label:'沃尔玛', width:10.2, height:2.07, y:13.8, ink:'#baddff'},
  {x:3766, label:'万达影城', width:12.0, height:2.25, y:13.8, ink:'#ffcf63'},
  {x:3784, label:'IMAX', width:11.8, height:2.38, y:13.7, ink:'#71b7ff'},
];

export function replacesWujiaFootprint(id) {
  return id in footprints;
}

function longestFace(plan) {
  return walls(outwardOutline(plan)).filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
}

function lightPodiumWall(material,dusk,grade) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.retailDusk=dusk;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 retailWall;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nretailWall=(modelMatrix*vec4(position,1.0)).xyz;');
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 retailWall;
        uniform float retailDusk;
        float uplight(float x,float center,float radius) {
          float reach=(x-center)/radius;
          return exp(-reach*reach);
        }
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float y=retailWall.y-${grade.toFixed(2)};
        float facing=smoothstep(.09,.58,inverseTransformDirection(normal,viewMatrix).z);
        float lamp=uplight(retailWall.x,3553.,14.)*.41+uplight(retailWall.x,3614.,18.)*.86
          +uplight(retailWall.x,3686.,15.)*.63+uplight(retailWall.x,3758.,23.)*.80;
        float height=smoothstep(-.5,2.2,y)*(1.-smoothstep(4.,15.6,y));
        float stoneTone=clamp(dot(diffuseColor.rgb,vec3(.30,.54,.16))*2.8,.23,.83);
        totalEmissiveRadiance+=vec3(.53,.255,.099)*lamp*height*facing*stoneTone*(1.-.92*retailDusk);
      `);
  };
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
      const worldX=face.point(x+span*.5,0,0)[0];
      const atrium=isWanda&&riverFacing&&(Math.abs(worldX-3614)<9||Math.abs(worldX-3688)<8||Math.abs(worldX-3758)<10);
      const activeShop=.65+.19*Math.sin(worldX*.083+edge*3.5);
      const lit=rnd()<activeShop;
      const groundGlass=atrium?mats.retailEntry:lit?(isWanda&&rnd()>.64?mats.coolShop:mats.shopWindow):mats.officeGlass;
      const groundRoom=atrium?14:lit?4+Math.floor(rnd()*10):2;
      draw.band(face,mats.aluminum,x,grade+.32,x+.35,grade+5.45,.002,.58);
      draw.panel(face,groundGlass,x+.46,grade+.50,x+span-.21,grade+4.09,.23,roomUV(groundRoom));
      draw.panel(face,mats.officeGlass,x+.44,grade+4.15,x+span-.20,grade+5.24,.236);
      if(riverFacing&&(isWanda||ifc)) {
        draw.band(face,mats.glassSill,x+.38,grade+.34,x+span-.14,grade+.52,.18,.61);
        draw.reveal(face,mats.glassSill,x+.46,grade+.54,x+span-.21,grade+4.10,.228,.62);
        draw.panel(face,mats.aluminum,x+span*.49,grade+.53,x+span*.49+.095,grade+4.09,.28);
        if(lit) {
          const depth=atrium?1.69:1.13;
          draw.band(face,mats.podiumCoping,x+.13,grade+4.28,x+span-.17,grade+4.46,.08,depth);
          draw.panel(face,groundGlass===mats.coolShop?mats.ifcEdge:mats.warmTrim,x+.69,grade+4.284,
            x+span-.72,grade+4.342,depth+.012);
          draw.panel(face,mats.panelJoint,x+.52,grade+4.68,x+span-.46,grade+4.94,.259);
        }
      }
      if (i%4===1&&span>2.5) draw.band(face,mats.aluminum,x+.05,grade+4.35,x+span-.12,grade+4.58,.035,1.48);
      if (!riverFacing) continue;
      if(atrium) {
        draw.panel(face,mats.officeReturn,x+.13,grade+5.18,x+span-.04,top-.40,.34);
        draw.band(face,mats.podiumCoping,x+.03,grade+4.43,x+span-.04,grade+4.68,.30,1.54);
        draw.panel(face,mats.warmTrim,x+.43,grade+4.44,x+span-.44,grade+4.51,1.55);
        draw.band(face,mats.warmTrim,x+.53,grade+1.2,x+.69,grade+4.12,.37,.63);
        for(let floor=0;floor<3;floor++) {
          const y=grade+5.9+floor*3.45;
          draw.panel(face,floor===0?mats.retailEntry:mats.shopWindow,x+.42,y,x+span-.36,y+2.76,.37,roomUV(floor===1?12:14));
          draw.panel(face,mats.aluminum,x+span*.52-.08,y,x+span*.52+.08,y+2.76,.41);
        }
      } else if (ifc) {
        for(const [level,lower,upper] of [[0,6.0,9.47],[1,10.03,14.32]]) {
          const glazing=(i+level)%4===2?mats.ifcPodiumGlazing:mats.officeReturn;
          draw.panel(face,glazing,x+.12,grade+lower,x+span-.12,grade+upper,.21,roomUV(level===0?13:14));
          draw.panel(face,mats.ifcFrame,x+span*.50,grade+lower,x+span*.50+.10,grade+upper,.24);
        }
      } else if (isWanda&&i%5===2) {
        const center=x+span*.52;
        draw.band(face,mats.glassSill,center-1.50,grade+6.5,center+1.50,grade+12.0,.09,.22);
        draw.panel(face,i%2?mats.shopWindow:mats.retailEntry,center-1.32,grade+6.69,center+1.32,grade+11.82,.24,roomUV(i%2?13:14));
      } else if(isWanda) {
        draw.panel(face,mats.panelJoint,x+.06,grade+6.36,x+.107,top-1.1,.043);
      } else if(i%5===2&&height>9.83) {
        draw.panel(face,shared.rooms,x+.48,grade+7.1,x+span-.49,top-2.7,.21,roomUV(14));
        draw.band(face,mats.podiumCoping,x+.46,top-2.74,x+span-.47,top-2.60,.08,.79);
      }
    }
    if(riverFacing&&ifc) {
      for(const y of [grade+5.53,grade+9.60,top-.94]) {
        draw.band(face,mats.podiumCoping,0,y-.19,length,y+.16,.15,.35);
        draw.panel(face,mats.ifcEdge,0,y-.106,length,y+.104,.36);
      }
    }
    if(riverFacing&&!ifc&&length>12&&!isWanda) draw.panel(face,mats.officeLine,.09,grade+5.4,length-.09,grade+5.48,.27);
    if(isWanda&&riverFacing) {
      const start=face.point(0,0,0)[0], end=face.point(length,0,0)[0];
      for(const {x,label,width,height,y,ink} of wandaSigns) {
        const center=(x-start)/(end-start)*length;
        if(center>width*.52&&center<length-width*.52) facadeSign(draw,face,label,center,grade+y,width,height,ink,.37);
      }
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
  const retailDusk={value:0};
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
    officeFrame:glow('万达临江灰银竖框','#929a9e','#a8b8c2',.082,{metalness:.41,roughness:.43}),
    officeSideFrame:glow('万达侧向灰银竖框','#798589','#96a0a5',.065,{metalness:.43,roughness:.42}),
    officeCrownWash:corniceWash('万达格栅内侧暖白光','#ffc88a',2.15,retailDusk),
    hotelWash:corniceWash('皇冠假日石窗套暖光','#ffae69',1.80,retailDusk),
    officeEdge:glow('万达银灰收边','#828f95','#aab7bd',.20,{metalness:.39,roughness:.47}),
    officeSpandrel:glow('万达深灰层间背板','#343d41','#657b85',.045,{metalness:.24,roughness:.55}),
    wandaEdgeLight:glow('万达临江立面暖白灯带','#a69a82','#ffda99',2.32),
    wandaEdgeMuted:glow('万达立面银灰收边的弱光','#958e7c','#f2d9b2',.79),
    hotelStone:glow('酒店灰米色石材竖框','#8e877e','#c5b19c',.08,{surface:'concrete'}),
    hotelRib:glow('酒店深银色窗框与吊杆','#767572','#a6988b',.16,{metalness:.38,roughness:.47}),
    hotelLobby:glow('酒店门厅长窗','#b8a18a','#ffe6cc',1.60,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    canopy:glow('酒店夹胶雨棚玻璃','#414f56','#83979d',.14,{side:THREE.DoubleSide,metalness:.58,roughness:.38}),
    warmTrim:glow('酒店门厅暖色灯具','#d7aa76','#ffe3b9',1.72),
    homeRooms:glow('住宅零散暖灯','#aa9c87','#fae8ca',1.31,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    shopWindow:glow('临街商铺暖色橱窗','#bda38b','#f8d7ad',1.89,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    coolShop:glow('临街商铺偏白的营业灯','#aabcbc','#e5f0f6',1.45,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    retailEntry:glow('万达商场门厅暖光','#d5b490','#ffe3b5',2.72,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    ifcShadow:glass('国际广场深色幕墙单元','#142e42','#567d9a',.12),
    ifcFrame:glow('国际广场深灰幕墙框','#374b57','#6d879a',.09,{metalness:.45}),
    ifcLine:glow('国际广场窄幅蓝色灯条','#4479a3','#8fbce3',1.02),
    vent:glow('国际广场设备层深色格栅','#1b242a','#52616a',.08,{metalness:.34,roughness:.73}),
    ventBlade:glow('国际广场设备层百叶横片','#3b4853','#6f8da0',.16,{metalness:.38,roughness:.62}),
    ifcLobby:glow('国际广场塔楼门厅玻璃','#8499a6','#e0e8f1',1.18,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    ifcEdge:glow('国际广场冰蓝线光','#78a0b8','#7dcdf7',1.95),
    ifcCrown:glow('国际广场楼冠银白灯','#95b0ba','#ccdce1',1.21),
    crownGlass:glass('塔楼楼冠深色玻璃','#253845','#546c7d',.11),
    crownShadow:mat('楼冠内层阴影','#202a30',{metalness:.24,roughness:.65}),
    ifcPodium:glow('国际广场退台裙房铝板','#586b77','#688eab',.13,{surface:'concrete'}),
    ifcPodiumGlazing:glow('国际广场底商窗灯','#617c8c','#bddeef',.77,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    officeLine:glow('江北商铺檐下暖白灯','#a7aeaa','#f4dfbd',.94),
    residenceGlass:glass('江边住宅玻璃','#243944','#587991',.105),
    slabStone:glow('北岸住宅灰白阳台板','#a39c90','#bebcb0',.215,{surface:'concrete'}),
    paleStone:glow('国际广场旁住宅浅色石材','#b5b0a2','#c1baae',.12,{surface:'concrete'}),
    recess:glow('住宅阳台内墙','#454e55','#657b8a',.10,{roughness:.79}),
    balcony:glass('北岸住宅阳台深玻璃','#344855','#7295a9',.18),
    wharfGlass:glass('九码头后排住宅烟蓝玻璃','#222e3b','#557589',.105),
    wharfWall:glow('九码头后排住宅灰蓝面砖','#67747d','#9aa9af',.095,{surface:'concrete'}),
    wharfSlab:glow('九码头后排住宅浅灰楼板','#aaa7a1','#bec8cd',.14,{surface:'concrete'}),
    wharfAmber:glow('九码头住宅沿楼板金色檐灯','#bc8c59','#ffbd69',2.80),
    wharfIndigo:glow('九码头住宅上层蓝紫灯带','#595c95','#868af8',1.60),
    twinGrille:glow('国际广场住宅山墙金属竖框','#42515b','#768c97',.14,{metalness:.3,roughness:.49}),
    twinTrace:glow('国际广场住宅阳台灯','#93a5aa','#83cbf5',2.05),
    aluminum:mat('北岸商住银灰包边','#7d898e',{metalness:.34,roughness:.49}),
    storeRed:glow('万达裙房铜红覆板','#915045','#bc6a50',.12,{surface:'concrete'}),
    storeBlue:glow('万达裙房蓝灰覆板','#394e60','#53748a',.11,{metalness:.21,roughness:.58}),
    storeStone:glow('万达米黄色幕墙石材','#969082','#d9b188',.11,{surface:'concrete'}),
    glassSill:mat('沿江底商暗铜门窗洞口','#4a4038',{metalness:.31,roughness:.55}),
    panelJoint:mat('万达裙房深色分板缝','#5c5045',{roughness:.79}),
    podiumCoping:mat('北岸低楼深灰檐口','#50565c',{roughness:.71}),
    roof:mat('北岸屋面灰色铺面','#525b64',{surface:'concrete',roughness:.88}),
    equipment:mat('北岸屋面空调机组','#42494d',{metalness:.36,roughness:.70}),
  };
  for(const material of [materials.storeStone,materials.storeRed,materials.storeBlue]) lightPodiumWall(material,retailDusk,grade);

  marketPodium(buildings,draw,shared,materials,517890989,grade,19.3);
  marketPodium(buildings,draw,shared,materials,1002203063,grade,9.9);
  marketPodium(buildings,draw,shared,materials,1013100017,grade,15.3,true);
  marketPodium(buildings,draw,shared,materials,1551918390,grade,9.8);
  marketPodium(buildings,draw,shared,materials,1551918391,grade,12.2);
  marketPodium(buildings,draw,shared,materials,1551918392,grade,20.3);
  buildWujiaTowers(buildings,draw,materials,glazing,grade);
  draw.flush();
  batchStatic(buildings);
  const setStreetDusk=buildWujiaStreet(city,mat,context);
  const setPierDusk=buildNineWharf(city,mat,shared,context);
  return (dusk,time)=>{
    for(const [material,strength] of lit) material.emissiveIntensity=strength*(1-.84*dusk);
    retailDusk.value=dusk;
    glazing.update(dusk,time);
    setStreetDusk(dusk);
    setPierDusk(dusk);
  };
}
