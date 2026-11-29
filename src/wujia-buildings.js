import { facadeMesh, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, box, footprintTop, group, randomFrom, texture } from './geometry.js';
import { buildNineWharf, facadeSign } from './wujia-waterfront.js';
import data from './map.json';

const footprints=data.wujia.buildings;

export function replacesWujiaFootprint(id) {
  return id in footprints;
}

// Heights of the office slabs follow the map. The hotel has 21 storeys, and the
// heights of its base and mechanical crown were estimated from its river facade.
const towers=[
  {id:1101402442,height:100,levels:30,kind:'balcony'},
  {id:1101402443,height:100,levels:30,kind:'balcony'},
  {id:1101402446,height:100,levels:30,kind:'balcony'},
  {id:1551918393,height:100,levels:30,kind:'balcony'},
  {id:1002203065,height:114,levels:29,kind:'office',podium:19.4},
  {id:1002203066,height:116,levels:29,kind:'office',podium:19.4},
  {id:1002203067,height:120,levels:30,kind:'office',podium:19.4},
  {id:1002203064,height:109,levels:21,kind:'hotel',podium:7.0},
  {id:1013100018,height:230,levels:45,kind:'ifc',podium:17.0},
  {id:1021459141,height:170,levels:48,kind:'residence',podium:15.2},
  {id:1021459142,height:170,levels:48,kind:'residence',podium:13.4},
];

function inset(plan, amount) {
  const [x,z]=plan.reduce(([x,z],[a,b])=>[x+a/plan.length,z+b/plan.length],[0,0]);
  return plan.map(([a,b])=>[x+(a-x)*amount,z+(b-z)*amount]);
}

function outward(plan) {
  const area=plan.reduce((sum,[x,z],i)=>{
    const [a,b]=plan[(i+1)%plan.length];
    return sum+x*b-z*a;
  },0);
  return area>0?plan:[...plan].reverse();
}

function longestFace(plan) {
  return walls(outward(plan)).filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
}

function tower(solid,draw,shared,mats,entry,grade) {
  const {id,height,levels,kind,podium=2.3}=entry;
  const plan=outward(footprints[id]);
  const isHotel=kind==='hotel', isOffice=kind==='office', isIFC=kind==='ifc';
  const hasBalconies=kind==='balcony'||kind==='residence';
  const top=grade+height;
  const crown=isIFC?4.5:isHotel?4.0:hasBalconies?2.8:3.25;
  const base=grade+podium, topFloor=top-crown;
  const floorCount=isOffice?levels-5:isIFC?levels-3:hasBalconies&&podium>5?levels-3:levels;
  const floorHeight=(topFloor-base)/floorCount;
  const bayWidth=isIFC?2.86:isHotel?3.49:hasBalconies?3.53:2.35;
  const profile=isIFC?mats.glassBlue:isHotel?mats.hotelStone:hasBalconies?mats.residenceBand:mats.officeFrame;
  const backGlass=isIFC?mats.glassBlue:isHotel?mats.hotelGlass:hasBalconies?mats.residenceGlass:mats.officeGlass;
  const chance=isHotel?.32:isOffice?.16:isIFC?.18:.23;

  for(const [edge,face] of walls(plan).entries()) {
    const {length,riverFacing}=face;
    const curtain=isIFC&&length>4?mats.ifcWash:isOffice&&!riverFacing?mats.officeReturn:backGlass;
    draw.panel(face,curtain,0,base-.05,length,top,0,[0,0,1,1]);
    if(podium<8) draw.panel(face,isHotel?mats.hotelStone:mats.storeStone,0,grade,length,base);
    draw.band(face,profile,0,topFloor,length,top,-.06,.22);
    if (length<4) {
      if (isIFC&&length>.40&&edge%3===1) draw.panel(face,mats.ifcEdge,length*.42,base,length*.53,topFloor,.15);
      continue;
    }
    const bays=Math.max(1,Math.round(length/bayWidth));
    const width=length/bays;
    const mullion=isHotel?.43:hasBalconies?.24:isIFC?.13:.24;
    const rnd=randomFrom(id+edge*2089);

    for(let i=0;i<=bays;i++) {
      const x=i*width, margin=i===0||i===bays ? mullion*1.66 : mullion;
      const a=Math.max(0,x-margin*.5), b=Math.min(length,x+margin*.5);
      draw.band(face,isIFC?mats.ifcAluminum:profile,a,base,b,topFloor,0,isHotel?.43:.23);
      if (isIFC&&((i+edge)%3===0||i===bays)) {
        const offset=Math.min(length-.3,Math.max(.3,x+.12));
        draw.panel(face,mats.ifcEdge,offset-.055,base+.10,offset+.055,top-.18,.265);
      }
    }
    for(let level=0;level<floorCount;level++) {
      const y=base+level*floorHeight;
      const areaLit=rnd();
      const band=hasBalconies?.29:isHotel?.67:isIFC?.28:.44;
      draw.band(face,profile,0,y,length,y+band,-.04,hasBalconies?.90:.22);
      if((hasBalconies&&level%2===0)||(riverFacing&&isOffice&&level===floorCount-1)) {
        const trim=hasBalconies?(kind==='residence'?mats.balconyLip:mats.aluminum):mats.officeLine;
        draw.panel(face,trim,.09,y+.07,length-.09,y+.14,hasBalconies?.91:.25);
      }
      for(let i=0;i<bays;i++) {
        const x=i*width, a=x+mullion*.57, b=x+width-mullion*.57;
        const middle=a+(b-a)*(isHotel?.47:.55);
        const strip=isOffice&&areaLit>.84?.27:0;
        const lit=rnd()<chance+(areaLit-.5)*.13+strip;
        const room=lit?(isHotel?4+Math.floor(rnd()*5):5+Math.floor(rnd()*8)):Math.floor(rnd()*4);
        const lower=y+band+.04, upper=y+floorHeight-.25;
        const glass=lit?(isHotel?mats.hotelRooms:shared.rooms):backGlass;
        if(lit||!isIFC) draw.panel(face,glass,a,lower,middle-.056,upper,.067,roomUV(room,0,.48));
        if(lit&&rnd()>.16) draw.panel(face,glass,middle+.056,lower,b,upper,.069,roomUV(room,.53,1));
        else if(!isIFC) draw.panel(face,backGlass,middle+.056,lower,b,upper,.068,roomUV(2,.53,1));
        draw.panel(face,isHotel?mats.hotelStone:mats.ifcAluminum,middle-.056,lower,middle+.056,upper,.264);
        if (hasBalconies&&length>12&&(riverFacing||i%3===0)) {
          draw.panel(face,mats.balcony,a,y+.28,b,y+1.18,.844);
          draw.panel(face,profile,a,y+1.17,b,y+1.24,.853);
        }
      }
    }
    if(isIFC||kind==='residence') {
      draw.panel(face,isIFC?mats.ifcEdge:mats.ifcCrown,.08,top-.42,length-.08,top-.12,.26);
      if(kind==='residence') draw.panel(face,mats.officeLine,.09,top-2.8,length-.09,top-2.5,.25);
    }
    if(isHotel&&riverFacing) {
      facadeSign(draw,face,'CROWNE PLAZA',length*.53,grade+5.25,Math.min(length*.50,23),1.54,'#fff2db',.36);
    }
  }

  footprintTop(solid,plan,top-.27,mats.roof);
  const cap=inset(plan,isIFC?.64:.57);
  for(const face of walls(cap)) draw.panel(face,mats.roof,0,top-.27,face.length,top+(hasBalconies?2.5:1.3));
  footprintTop(solid,cap,top+(hasBalconies?2.5:1.3),mats.roof);
  const front=longestFace(plan);
  for(const fraction of [.37,.61]) {
    box(solid,mats.equipment,...front.point(front.length*fraction,top+.32,-9),2.9,.65,2.3);
  }
}

function marketPodium(solid,draw,shared,mats,id,grade,height,ifc=false) {
  const plan=outward(footprints[id]), top=grade+height;
  for(const [edge,face] of walls(plan).entries()) {
    const {length,riverFacing}=face;
    if(length<.25) continue;
    const facadeCenter=face.point(length*.5,0,0)[0];
    const isWanda=id===517890989;
    const redPanel=isWanda&&(facadeCenter<3585||facadeCenter>3650&&facadeCenter<3698);
    const solidWall=ifc?mats.ifcPodium:redPanel?mats.storeRed:mats.storeStone;
    draw.panel(face,solidWall,0,grade,length,top);
    draw.band(face,mats.podiumCoping,0,top-.72,length,top,-.07,.36);
    if (length<4.0) continue;
    const sections=Math.max(1,Math.round(length/(riverFacing?6.8:7.9)));
    const span=length/sections;
    const rnd=randomFrom(id+edge*19);
    for(let i=0;i<sections;i++) {
      const x=span*i;
      const lit=(i+edge)%6!==0;
      const worldX=face.point(x+span*.5,0,0)[0];
      const atrium=isWanda&&(Math.abs(worldX-3614)<9||Math.abs(worldX-3688)<8||Math.abs(worldX-3758)<10);
      draw.band(face,mats.aluminum,x,grade+.32,x+.35,grade+5.45,.002,.58);
      draw.panel(face,lit?mats.shopWindow:mats.officeGlass,x+.40,grade+.50,x+span-.16,grade+4.09,.24,roomUV(lit?4+Math.floor(rnd()*10):2));
      draw.panel(face,mats.officeGlass,x+.37,grade+4.15,x+span-.14,grade+5.24,.245);
      if (i%4===1&&span>2.5) draw.band(face,mats.aluminum,x+.05,grade+4.35,x+span-.12,grade+4.58,.035,1.48);
      if (!riverFacing) continue;
      if(atrium) {
        draw.panel(face,mats.officeReturn,x+.13,grade+5.18,x+span-.04,top-.40,.34);
        for(let floor=0;floor<3;floor++) {
          const y=grade+5.9+floor*3.45;
          draw.panel(face,mats.shopWindow,x+.42,y,x+span-.36,y+2.76,.37,roomUV(floor===1?12:14));
          draw.panel(face,mats.aluminum,x+span*.52-.08,y,x+span*.52+.08,y+2.76,.41);
        }
      } else if (ifc||i%5===2) {
        draw.panel(face,ifc?mats.ifcPodiumGlazing:shared.rooms,x+.48,grade+7.1,x+span-.49,top-2.7,.21,roomUV(ifc?13:14));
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
      if(facadeCenter>3738&&facadeCenter<3777) facadeSign(draw,face,'IMAX',length*.51,grade+12.1,11.6,2.65,'#99ccfd',.41);
    }
  }
  footprintTop(solid,plan,top-.10,mats.roof);
  const front=longestFace(plan);
  if(ifc) facadeSign(draw,front,'宜昌国际广场',front.length*.49,grade+6.58,20,2.18,'#e3f1ff',.27);
}

export function buildWujia(parent,mat,shared,context) {
  const {pathY}=context;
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
  const wash=texture(128,256,(ctx,w,h)=>{
    const fade=ctx.createLinearGradient(0,0,0,h);
    fade.addColorStop(0,'#6d94b8');
    fade.addColorStop(.27,'#456a8b');
    fade.addColorStop(.78,'#3e5d77');
    fade.addColorStop(1,'#7198b2');
    ctx.fillStyle=fade;
    ctx.fillRect(0,0,w,h);
    for(let x=2;x<w;x+=4) {
      ctx.fillStyle=x%3===0?'rgba(174,209,236,.21)':'rgba(50,83,123,.38)';
      ctx.fillRect(x,0,1,h);
    }
  });
  const materials={
    officeGlass:glass('万达深灰幕墙','#304751','#5a8299',.10),
    officeReturn:glass('北岸幕墙阴面','#23333c','#507186',.06),
    hotelGlass:glass('皇冠假日窗玻璃','#333e43','#657d8c',.105),
    residenceGlass:glass('江边住宅玻璃','#233d4d','#547a96',.092),
    glassBlue:glass('宜昌国际广场玻璃','#284e64','#4b9ed6',.18),
    ifcWash:glow('国际广场立面冷色泛光','#305a70','#8fc8ff',.75,{emissiveMap:wash,roughness:.43,metalness:.28}),
    officeFrame:glow('万达灰银竖框','#72858d','#5f7884',.31,{metalness:.34,roughness:.51}),
    hotelStone:glow('酒店灰米色石材竖框','#9e968c','#c3ad9a',.15,{surface:'concrete'}),
    hotelRooms:glow('酒店客房灯','#ba9e81','#fff0d8',1.22,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    shopWindow:glow('九码头商铺室内灯','#d3af83','#fff2dc',2.35,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    ifcAluminum:glow('国际广场银灰窗框','#52656f','#759ab6',.28,{metalness:.45}),
    ifcEdge:glow('国际广场冰蓝线光','#527fa9','#6fbefe',.83),
    ifcCrown:glow('国际广场楼冠蓝白线光','#95bdd0','#a6d8f5',1.67),
    ifcPodium:glow('国际广场退台裙房铝板','#708493','#6f9abe',.26,{surface:'concrete'}),
    ifcPodiumGlazing:glow('国际广场底商窗灯','#7996a7','#e1eef8',.91,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    officeLine:glow('江北楼顶暖白灯','#a7aeaa','#f4dfbd',1.13),
    residenceBand:glow('北岸住宅浅灰挑板','#435768','#547992',.24,{surface:'concrete'}),
    balcony:glass('北岸住宅阳台深玻璃','#28394c','#738ba2',.16),
    balconyLip:glow('北岸住宅银色阳台边','#798e9d','#8aaed0',.46),
    aluminum:mat('北岸商住银灰包边','#7d898e',{metalness:.34,roughness:.49}),
    storeRed:glow('万达裙房铜红覆板','#99574c','#cb8256',.26,{surface:'concrete'}),
    storeStone:glow('万达米黄色幕墙石材','#aaa093','#e9c595',.24,{surface:'concrete'}),
    podiumCoping:mat('北岸低楼深灰檐口','#50565c',{roughness:.71}),
    roof:mat('北岸屋面灰色铺面','#525b64',{surface:'concrete',roughness:.88}),
    equipment:mat('北岸屋面空调机组','#42494d',{metalness:.36,roughness:.70}),
  };

  const grade=pathY-.02;
  marketPodium(buildings,draw,shared,materials,517890989,grade,19.3);
  marketPodium(buildings,draw,shared,materials,1002203063,grade,9.9);
  marketPodium(buildings,draw,shared,materials,1013100017,grade,15.3,true);
  marketPodium(buildings,draw,shared,materials,1551918391,grade,12.2);
  marketPodium(buildings,draw,shared,materials,1551918392,grade,20.3);
  for(const entry of towers) tower(buildings,draw,shared,materials,entry,grade);
  draw.flush();
  batchStatic(buildings);
  const setPierDusk=buildNineWharf(city,mat,shared,context);
  return dusk=>{
    for(const [material,strength] of lit) material.emissiveIntensity=strength*(1-.84*dusk);
    setPierDusk(dusk);
  };
}
