import { DoubleSide, MeshBasicMaterial, RepeatWrapping } from 'three';
import { outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { box, footprintTop, grid, randomFrom, texture } from './geometry.js';
import { facadeSign } from './wujia-waterfront.js';
import data from './map.json';

const plan=outwardOutline(data.wujia.buildings[517890989]);
const height=19.3;
const hotelFront=3799.3;
const entrance=[3539.7,3566.6];
const upperGlass=[[3593,3620],[3676,3687],[3700,3745],[3750,3756.5]];
const portals=[
  {x:[3610.0,3618.3],height:11.3},
  {x:[3679.2,3686.7],height:9.1},
  {x:[3746.2,3755.5],height:14.9},
  {x:[3770.4,3779.2],height:11.9},
];

// Fit the elements along the mapped river-facing wall, including its slight changes in bearing.
function frontage(face,[west,east]) {
  const start=face.point(0,0,0)[0], end=face.point(face.length,0,0)[0];
  const a=Math.max(Math.min(start,end),west), b=Math.min(Math.max(start,end),east);
  if(b-a<.12)return null;
  const toLocal=x=>(x-start)*face.length/(end-start);
  const left=toLocal(a), right=toLocal(b);
  return [Math.min(left,right),Math.max(left,right)];
}

function panelMap(red=false) {
  const map=texture(128,128,(ctx,w,h)=>{
    const random=randomFrom(red?756:897);
    if(red) {
      ctx.fillStyle='#ba4f36';ctx.fillRect(0,0,w,h);
      for(let row=0;row<h;row+=8) {
        ctx.fillStyle=`rgba(52,22,18,${.26+random()*.11})`;ctx.fillRect(0,row,w,1.6);
        ctx.fillStyle='rgba(252,183,147,.27)';ctx.fillRect(0,row+2,w,1);
      }
      return;
    }
    for(let row=0;row<2;row++)for(let col=0;col<2;col++) {
      const shade=195+Math.round(random()*12);
      ctx.fillStyle=`rgb(${shade+13},${shade+6},${shade})`;
      ctx.fillRect(col*64,row*64,64,64);
    }
    ctx.fillStyle='rgba(66,54,46,.38)';
    for(const at of [0,64]) {
      ctx.fillRect(at,0,1.75,h);ctx.fillRect(0,at,w,1.75);
    }
  });
  map.wrapS=map.wrapT=RepeatWrapping;
  return map;
}

function glassWall(draw,face,mats,left,bottom,right,top,front,mullionStep=1.33) {
  draw.band(face,mats.wandaGlass,left,bottom,right,top,.045,front,mats.officeReturn);
  const bays=Math.max(1,Math.round((right-left)/mullionStep));
  for(let col=1;col<bays;col++) {
    const x=left+(right-left)*col/bays;
    draw.panel(face,mats.aluminum,x-.039,bottom+.018,x+.039,top-.02,front+.017);
  }
  const tiers=Math.max(1,Math.round((top-bottom)/1.70));
  for(let row=1;row<tiers;row++) {
    const y=bottom+(top-bottom)*row/tiers;
    draw.panel(face,mats.officeReturn,left+.012,y-.035,right-.012,y+.035,front+.020);
  }
}

function entryFrame(draw,face,mats,left,bottom,right,top,front,frameWidth) {
  draw.band(face,mats.wandaStone,left,bottom,left+frameWidth,top,.12,front);
  draw.band(face,mats.wandaStone,right-frameWidth,bottom,right,top,.12,front);
  draw.band(face,mats.wandaStone,left+frameWidth,top-frameWidth,right-frameWidth,top,.12,front);
}

function doorLeaves(draw,face,mats,left,bottom,right,front,bays) {
  const top=bottom+3.55, step=(right-left)/bays;
  for(let bay=0;bay<bays;bay++) {
    const a=left+step*bay+.07, b=a+step-.14, middle=(a+b)*.5;
    draw.panel(face,mats.wandaLobby,a,bottom+.12,b,top-.13,front,roomUV(14));
    draw.band(face,mats.aluminum,middle-.032,bottom+.095,middle+.032,top,.085,front+.065);
    draw.panel(face,mats.podiumCoping,a,bottom+.045,b,bottom+.122,front+.071);
  }
  draw.band(face,mats.aluminum,left,top-.11,right,top,.10,front+.12);
}

function plazaEntry(draw,face,mats,grade,left,right) {
  const bottom=grade+.96, top=grade+15.13;
  glassWall(draw,face,mats,left,bottom,right,top,.37,1.44);
  entryFrame(draw,face,mats,left-.86,bottom,right+.86,top+.82,.76,.86);
  const a=left+4.1, b=right-4.1;
  entryFrame(draw,face,mats,a,bottom,b,grade+9.05,1.18,1.0);
  doorLeaves(draw,face,mats,a+1.09,bottom,b-1.09,.59,5);
  draw.band(face,mats.aluminum,a+1.07,grade+4.81,b-1.07,grade+4.99,.52,1.52);
  draw.panel(face,mats.wandaLobby,a+1.16,grade+5.1,b-1.16,grade+6.21,.408,roomUV(14));
  const center=(left+right)*.5;
  const signMount=grade+height;
  for(const x of [center-9,center-3,center+3,center+9]) {
    draw.band(face,mats.podiumCoping,x-.065,signMount,x+.065,signMount+1.18,-.28,.09);
  }
  const mark=texture(128,128,ctx=>{
    ctx.strokeStyle='#e9433d';ctx.lineWidth=7;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(64,64,52,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(19,81);
    ctx.bezierCurveTo(50,81,68,71,53,38);ctx.lineTo(73,38);
    ctx.bezierCurveTo(93,40,94,66,80,75);ctx.bezierCurveTo(65,87,40,85,25,84);
    ctx.moveTo(49,34);ctx.bezierCurveTo(60,57,69,68,58,83);ctx.stroke();
  });
  draw.panel(face,new MeshBasicMaterial({map:mark,transparent:true,depthWrite:false}),
    center+8.15,signMount+.30,center+12.9,signMount+4.04,.12,[1,0,0,1]);
  facadeSign(draw,face,'万达广场',center-2.3,signMount+1.12,21.6,2.82,'#ed4b42',.12);
  facadeSign(draw,face,'WANDA PLAZA',center-2.3,signMount+.32,19.2,1.08,'#e9433d',.12);
}

function storefronts(draw,face,mats,[left,right],grade,seed) {
  const count=Math.max(1,Math.round((right-left)/4.6));
  const step=(right-left)/count, rnd=randomFrom(seed);
  for(let bay=0;bay<count;bay++) {
    const a=left+bay*step+.13, b=left+(bay+1)*step-.13;
    if(b-a<.30)continue;
    const lamp=rnd(), glass=lamp>.68?mats.coolShop:lamp>.21?mats.shopWindow:mats.wandaGlass;
    draw.band(face,mats.glassSill,a,grade+.16,b,grade+4.11,.045,.18);
    draw.panel(face,glass,a+.10,grade+.28,b-.12,grade+3.09,.201,roomUV(6+Math.floor(rnd()*8)));
    draw.panel(face,mats.officeReturn,a+.09,grade+3.32,b-.09,grade+4.04,.212);
    draw.panel(face,mats.aluminum,(a+b)*.5-.042,grade+.28,(a+b)*.5+.042,grade+3.10,.237);
  }
}

function forecourt(solid,mat,grade,road) {
  const stone=mat('万达 1 号门浅灰石铺与台阶','#b8ab96',{surface:'pavers',roughness:.85,side:DoubleSide});
  const west=3538.1, east=3579.3, outer=x=>road(x)-19.65;
  const start=x=>-681.64-(x-3537.8)*.134;
  const levels=6, tread=.48, rise=.158;
  const surface={texture:([x,,z])=>[x*.73,z*.73]};
  for(let step=0;step<levels;step++) {
    const offset=step*tread, floor=grade+.012+step*rise;
    grid(solid,stone,12,1,(u,v)=>{
      const x=west+(east-west)*u;
      return [x,floor,outer(x)-offset-v*tread];
    },surface);
    grid(solid,stone,12,1,(u,v)=>{
      const x=west+(east-west)*u;
      return [x,floor+v*rise,outer(x)-offset-tread];
    },surface);
  }
  grid(solid,stone,18,12,(u,v)=>{
    const x=west+(east-west)*u, z=outer(x)-levels*tread;
    return [x,grade+.960,z+(start(x)-z)*v];
  },surface);
  box(solid,mat('万达正门蓝色竖向导视','#337c8d',{metalness:.38,roughness:.41}),
    3565.8,grade+5.55,outer(3565.8)-7.1,.92,9.18,1.02);
}

export function buildWandaPodium(solid,draw,mats,mat,glow,grade,road) {
  mats={...mats,
    wandaStone:glow('万达米白色方格石材','#ded3c6','#edc9a0',.105,{map:panelMap(),roughness:.81}),
    wandaTerracotta:glow('万达中段橙红横肋板','#d9bbb0','#bf6e3b',.10,{map:panelMap(true),roughness:.76}),
    wandaGlass:glow('万达裙楼孔雀蓝玻璃','#1b3944','#6b9eb1',.092,{metalness:.29,roughness:.32}),
    wandaLobby:glow('万达门厅内侧灯光','#a49c87','#ffe0b4',1.24,
      {map:mats.retailEntry.map,emissiveMap:mats.retailEntry.emissiveMap}),
    screen:glow('万达临江媒体屏面','#243540','#719cb6',.26,{roughness:.41}),
  };
  const top=grade+height;
  for(const [index,face] of walls(plan).entries()) {
    const {length,riverFacing}=face;
    // At the hotel the window tiers and drop-off canopy own the frontage.
    if(!riverFacing||face.point(length*.5,0,0)[0]>hotelFront)continue;
    const tileUV=[0,0,length/2.39,height/1.13];
    draw.panel(face,mats.wandaStone,0,grade,length,top,0,tileUV);
    draw.band(face,mats.podiumCoping,0,top-.16,length,top+.12,-.055,.24);
    const gate=frontage(face,entrance);
    if(gate)plazaEntry(draw,face,mats,grade,...gate);
    const shops=frontage(face,[3568.3,3799.2]);
    if(shops)storefronts(draw,face,mats,shops,grade,21074+index);

    const red=frontage(face,[3640.7,3687.1]);
    if(red) {
      const [a,b]=red;
      draw.reveal(face,mats.wandaTerracotta,a,grade+9.6,b,top-.20,.045,.32);
      draw.panel(face,mats.wandaTerracotta,a,grade+9.6,b,top-.20,.32,[0,0,(b-a)/3,7]);
      draw.band(face,mats.podiumCoping,a,grade+6.81,b,grade+9.57,.031,.26);
    }
    for(const extent of upperGlass) {
      const span=frontage(face,extent);
      if(span)glassWall(draw,face,mats,span[0],grade+4.25,span[1],top-.20,.16,1.5);
    }
    const inset=frontage(face,[3708,3744.9]);
    if(inset) {
      const [a,b]=inset;
      draw.panel(face,mats.wandaStone,a,grade+4.52,b,grade+14.19,.21,[0,0,(b-a)/2.39,8.5]);
    }
    for(const portal of portals) {
      const bay=frontage(face,portal.x);
      if(!bay)continue;
      const [a,b]=bay, bottom=grade+.2, topY=grade+portal.height;
      glassWall(draw,face,mats,a,bottom,b,topY,.29,1.3);
      entryFrame(draw,face,mats,a,bottom,b,topY,.61,.49);
      doorLeaves(draw,face,mats,a+.55,bottom,b-.55,.40,3);
    }
    for(const [extent,bottom,upper] of [[[3573.3,3592.9],5.04,11.04],[[3714,3731.8],5.15,10.63]]) {
      const frame=frontage(face,extent);
      if(!frame)continue;
      const [a,b]=frame;
      draw.band(face,mats.podiumCoping,a,grade+bottom,b,grade+upper,.22,.46);
      draw.panel(face,mats.screen,a+.15,grade+bottom+.16,b-.15,grade+upper-.16,.479);
    }
    const cinema=frontage(face,[3759,3793]);
    if(cinema) {
      const center=(cinema[0]+cinema[1])*.5;
      facadeSign(draw,face,'万达影城',center+7.3,grade+15.57,13,2.38,'#d8b77e',.23);
      facadeSign(draw,face,'IMAX',center-5.5,grade+15.49,9.8,2.48,'#49b7ed',.23);
    }
  }
  footprintTop(solid,plan,top-.10,mats.roof);
  forecourt(solid,mat,grade,road);
  return [mats.wandaStone,mats.wandaTerracotta];
}
