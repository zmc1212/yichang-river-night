import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { footprintTop, randomFrom, texture } from './geometry.js';
import { facadeSign } from './wujia-waterfront.js';

const fujiang={height:158.7,podium:13.6,head:5.3,floors:37,pitch:3.15,panes:3,fin:.34,glass:'teal',stone:'plinth',
  crownSlots:true,ribs:'silver',occupancy:.11};
const riverOffices=new Map([
  [1391849039,fujiang],
  [1070102859,{height:96,podium:17.8,head:3.3,floors:24,pitch:2.36,panes:2,fin:.19,glass:'pale',stone:'ivory',
    ribs:'silver',endStone:2.0,roofSign:'华夏银行',occupancy:.18}],
  [1391849059,{height:90,podium:8.4,head:.45,floors:23,pitch:8.55,panes:6,fin:1.36,glass:'teal',stone:'metal',
    ribs:'metal',occupancy:.22,hotel:true,awning:true}],
  [1070102858,{height:99,podium:8.4,head:8.0,floors:23,pitch:5.3,panes:4,fin:1.35,glass:'grey',stone:'metal',
    ribs:'metal',occupancy:.23,awning:true}],
]);
const langqiao=new Set([1391849040,1391849041,1391849042,1391849043,1391849044,1391849045]);
const interiorUV=[0,0,1,1];

function floorHeights(spec,base,top) {
  const weights=Array.from({length:spec.floors},(_,floor)=>spec.hotel&&floor<4?4.5:3.5);
  const rise=(top-base)/weights.reduce((sum,weight)=>sum+weight,0);
  const levels=[base];
  for(const weight of weights)levels.push(levels.at(-1)+rise*weight);
  return levels;
}

function towerFace(draw,face,mats,spec,levels,roof,rng) {
  const {length}=face, bottom=levels[0];
  const cap=roof-spec.head;
  const frame=mats[spec.ribs];
  const end=spec.endStone?Math.min(length*.16,face.riverFacing?spec.endStone:4.4):.07;
  const bays=Math.max(1,Math.round((length-end*2)/spec.pitch));
  const span=(length-end*2)/bays;
  const fin=Math.min(spec.fin,span*.35);
  const glass=mats[spec.glass];

  draw.panel(face,mats.dark,0,bottom,length,roof,-.24);
  if(spec.endStone) {
    draw.band(face,mats.ivory,0,bottom,end,roof,-.16,.33);
    draw.band(face,mats.ivory,length-end,bottom,length,roof,-.16,.33);
  }
  for(let bay=0;bay<bays;bay++) {
    const left=end+bay*span, right=left+span;
    const start=left+fin*.57, stop=right-fin*.57;
    const step=(stop-start)/spec.panes;
    draw.band(face,frame,Math.max(0,left-fin*.5),bottom,left+fin*.5,cap,-.12,.28);
    if(spec.crownSlots) {
      draw.band(face,frame,left-.045,cap+.08,left+.045,roof+.40,-.10,.29);
      if(face.riverFacing) {
        draw.panel(face,mats.fujiangStrip,Math.max(0,left-.108),bottom+.18,left+.108,cap+.22,.38);
        draw.panel(face,mats.fujiangCrown,left+.13,cap+.58,right-.13,cap+.93,.14);
        draw.panel(face,mats.fujiangCrown,left+.13,roof-1.16,right-.13,roof-.78,.174);
      }
    }
    for(let i=1;i<spec.panes;i++) {
      const x=start+step*i;
      draw.panel(face,mats.reveal,x-.028,bottom,x+.028,roof,.039);
    }
    for(let row=0;row<levels.length-1;row++) {
      const y=levels[row], up=levels[row+1];
      const lightChance=spec.occupancy*(row%7===3?1.68:1);
      const occupied=rng()<lightChance;
      for(let pane=0;pane<spec.panes;pane++) {
        const a=start+pane*step+.025, b=a+step-.052;
        const lit=occupied&&rng()>.27;
        const material=lit?mats.rooms[row%3]:glass[(bay+pane+Math.floor(rng()*3))%3];
        draw.panel(face,material,a,y+.10,b,up-.083,.013,lit?interiorUV:undefined);
        const joint=y+(up-y)*.65;
        draw.panel(face,mats.reveal,a,joint-.016,b,joint+.016,.077);
      }
    }
  }
  draw.band(face,frame,length-end-fin*.5,bottom,length-end+fin*.5,cap,-.12,.28);
  if(spec.crownSlots) {
    draw.panel(face,mats.teal[0],end,cap,length-end,roof,.055);
    draw.panel(face,mats.dark,end,roof-1.69,length-end,roof-.29,.097);
    for(let x=end+.17;x<length-end-.10;x+=.34) {
      draw.panel(face,mats.silver,x,roof-1.67,Math.min(x+.043,length-end),roof-.33,.12);
    }
    draw.band(face,mats.silver,0,roof-.33,length,roof,-.08,.19);
  } else if(spec.roofSign) {
    draw.band(face,mats.ivory,0,cap,length,roof,-.12,.17);
    draw.panel(face,mats.reveal,end,cap+.24,length-end,roof-.18,.26);
    if(face.riverFacing)facadeSign(draw,face,spec.roofSign,length*.5,cap+.27,length*.74,spec.head*.80,'#b64f49',.349);
  } else {
    draw.band(face,frame,0,roof-.17,length,roof,-.13,.16);
  }
}

function podiumFace(draw,face,mats,spec,base) {
  const {length}=face, top=base+spec.podium;
  const stone=mats[spec.stone];
  const bays=Math.max(1,Math.round(length/(spec===fujiang?3.3:spec.roofSign?4.8:3.9)));
  const storeys=spec.roofSign?4:spec===fujiang?3:2;
  const span=length/bays, tier=spec.podium/storeys;
  draw.panel(face,mats.dark,0,base,length,top,-.28);
  for(let floor=0;floor<storeys;floor++) {
    const y=base+floor*tier;
    draw.band(face,stone,0,y,length,y+(spec===fujiang?.48:.39),-.05,.53);
    for(let bay=0;bay<bays;bay++) {
      const x=bay*span, width=Math.min(span*.23,spec===fujiang?.39:.42);
      draw.band(face,stone,x,y,x+width,y+tier,-.04,.61);
      if(span<width*2+.22)continue;
      const lobby=floor===0&&face.riverFacing;
      draw.panel(face,lobby?mats.lobby:mats[spec.glass][1],
        x+width+.04,y+.44,x+span-.10,y+tier-.14,.23,lobby?interiorUV:undefined);
      draw.panel(face,mats.silver,x+span*.54,y+.43,x+span*.54+.067,y+tier-.14,.244);
    }
  }
  draw.band(face,spec===fujiang?mats.silver:stone,0,top-.23,length,top+.10,-.03,spec===fujiang?1.22:.67);
  if(spec.awning&&face.riverFacing&&length>14) {
    const left=length*.24,right=length*.76,y=base+4.40;
    draw.band(face,mats.metal,left,y,right,y+.33,.32,2.85);
    draw.panel(face,mats.entryLight,left+.23,y+.035,right-.23,y+.10,2.862);
    draw.reveal(face,mats.silver,left,y-.068,right,y,.49,2.70);
  }
}

function officeTower(parent,outline,grade,spec,id,mats) {
  const plan=outwardOutline(outline), drawer=facadeMesh(parent);
  const roof=grade+spec.height;
  const podium=grade+spec.podium;
  const upperGlass=spec===fujiang||spec.roofSign?roof-spec.head:roof-.12;
  const levels=floorHeights(spec,podium,upperGlass);
  for(const [index,face] of walls(plan).entries()) {
    if(face.length<.35)continue;
    podiumFace(drawer,face,mats,spec,grade);
    towerFace(drawer,face,mats,spec,levels,roof,randomFrom(id+index*73));
  }
  footprintTop(parent,plan,roof-.06,mats.roof);
  drawer.flush();
}

function langqiaoHouse(parent,outline,base,height,id,mats) {
  const plan=outwardOutline(outline), draw=facadeMesh(parent);
  const floors=Math.round((height-3.15)/3.14), lift=base+4.08;
  const top=base+height-2.4, course=(top-lift)/floors;
  const random=randomFrom(id);
  for(const face of walls(plan)) {
    const {length}=face;
    if(length<.8)continue;
    draw.panel(face,mats.mauve,0,base,length,top);
    draw.band(face,mats.plinth,0,base,length,lift-.16,.01,.27);
    const bays=Math.max(2,Math.round(length/(face.riverFacing?5.3:4.6)));
    const span=length/bays;
    for(let bay=0;bay<bays;bay++) {
      if(face.riverFacing&&bay===Math.floor(bays*.5)&&bays>=4)continue;
      const x=span*bay, a=x+.34, b=x+span-.34;
      const balcony=face.riverFacing&&bay%2===0;
      const depth=balcony?1.14:.36;
      draw.band(face,mats.ivory,a-.11,lift,b+.11,top-.06,.03,.16);
      for(let row=0;row<floors;row++) {
        const y=lift+row*course;
        const lit=random()<.16;
        const pane=lit?mats.rooms[row%3]:mats.teal[bay%3];
        draw.panel(face,pane,a+.095,y+.10,b-.095,y+course-.34,.19,lit?interiorUV:undefined);
        draw.panel(face,mats.silver,(a+b)*.5-.044,y+.14,(a+b)*.5+.044,y+course-.35,.22);
        draw.band(face,mats.ivory,a,y,b,y+.23,.16,depth);
        if(balcony) {
          draw.band(face,mats.balconyGlass,a+.06,y+.23,b-.06,y+1.05,.36,depth-.10);
          draw.band(face,mats.ivory,a+.03,y+1.03,b-.03,y+1.12,.36,depth-.055);
        }
      }
    }
    draw.band(face,mats.mauve,0,top,length,top+2.35,-.08,.18);
  }
  footprintTop(parent,plan,top+1.72,mats.roof);
  draw.flush();
}

export function avenueFrontages(mat) {
  const illuminated=[];
  const stripLevel=1.45, crownLevel=1.65;
  const light=(name,color,emissive,strength,options={})=>{
    const material=mat(name,color,{...options,emissive,emissiveIntensity:strength});
    illuminated.push([material,strength]);
    return material;
  };
  const tint=(name,tones)=>tones.map(([color,emissive],i)=>light(`${name} ${i+1}`,color,emissive,.125,
    {roughness:.29,metalness:.28,envMapIntensity:.90}));
  const lightInterior=texture(96,96,(ctx,w,h)=>{
    const wash=ctx.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'#fff1d1');wash.addColorStop(.31,'#cbc6b5');wash.addColorStop(1,'#494c4e');
    ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#73776e';ctx.fillRect(w*.19,h*.52,w*.53,h*.10);
    ctx.fillStyle='#ece4ce';ctx.fillRect(w*.14,h*.19,w*.54,h*.044);
    ctx.fillStyle='#717670';ctx.fillRect(w*.78,0,w*.22,h);
  });
  const mats={
    teal:tint('福江与金悦府蓝绿幕墙',[['#365d69','#769cac'],['#36545e','#58788a'],['#427380','#6a9cb0']]),
    pale:tint('首信财富浅蓝幕墙',[['#496c80','#7db2cc'],['#345773','#668fae'],['#567887','#91b9d5']]),
    grey:tint('九州方园银蓝幕墙',[['#456271','#86a1b9'],['#365466','#7592a0'],['#507283','#95abbd']]),
    rooms:[['#bdb69e','#f5dcb4',.88],['#a9b7aa','#ddedeb',.69],['#b1a390','#eed1a6',.65]].map(([c,e,n],i)=>
      light(`沿江办公与住宅单元窗灯 ${i+1}`,c,e,n,{map:lightInterior,emissiveMap:lightInterior,roughness:.45})),
    lobby:light('沿江入口内侧暖光','#9f9b8c','#efdbb9',1.10,{map:lightInterior,emissiveMap:lightInterior}),
    entryLight:light('中南路入口下照','#d7c9ae','#ffd6a8',1.37),
    fujiangStrip:mat('福江幕墙细竖灯','#8a8f8f',{emissive:'#ffe7ca',emissiveIntensity:stripLevel}),
    fujiangCrown:mat('福江屋顶双排窗灯','#716359',{emissive:'#ffc581',emissiveIntensity:crownLevel}),
    silver:mat('福江幕墙银灰竖梃','#9ca9af',{metalness:.36,roughness:.45}),
    reveal:mat('玻璃板深灰分缝','#445660',{metalness:.32,roughness:.54}),
    metal:mat('金悦府及九州方园深灰竖框','#394650',{metalness:.33,roughness:.47}),
    dark:mat('沿江楼内衬','#26333a',{roughness:.65}),
    ivory:light('首信石材端墙与廊桥阳台边梁','#bfb8aa','#d1cfc2',.073,{surface:'concrete',roughness:.83}),
    plinth:light('福江铭座红棕石材裙房','#705b57','#a68170',.086,{surface:'concrete',roughness:.78}),
    mauve:light('廊桥水岸灰粉色山墙','#9a858d','#aa9598',.066,{surface:'concrete',roughness:.85}),
    balconyGlass:mat('廊桥水岸烟绿玻璃栏板','#48676b',{metalness:.28,roughness:.34}),
    roof:mat('沿江地标屋面灰色铺面','#555d62',{surface:'concrete',roughness:.88}),
  };
  return {
    build(parent,id,outline,base,height){
      const office=riverOffices.get(id);
      if(office)officeTower(parent,outline,base,office,id,mats);
      else if(langqiao.has(id))langqiaoHouse(parent,outline,base,height,id,mats);
      else return false;
      return true;
    },
    setDusk(dusk){
      for(const [mat,strength] of illuminated)mat.emissiveIntensity=strength*(1-.85*dusk);
      mats.fujiangStrip.emissiveIntensity=stripLevel*(1-dusk);
      mats.fujiangCrown.emissiveIntensity=crownLevel*(1-dusk);
    },
  };
}
