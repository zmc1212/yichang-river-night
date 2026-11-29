import * as THREE from 'three';
import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, box, cylinder, footprintTop, group, randomFrom } from './geometry.js';
import { facadeSign } from './wujia-waterfront.js';
import map from './map.json';

const hotelPodium=1077196996, hotelTower=1077196997;
// First row from the Peace Park to Xiling. Floors on untagged lots are estimates.
const frontRow=new Map([
  [1067072113,['masonry',4]], [1067072122,['housing',6]], [1067072123,['masonry',5]],
  [1067072124,['masonry',5]], [1552239098,['office',3]],
  [1067072053,['housing',17]], [1067072054,['housing',11]], [1067072055,['masonry',6]],
  [1067072052,['housing',11]], [1257504111,['masonry',6]], [1050746007,['masonry',10]],
  [1050746008,['housing',7]], [1050746014,['masonry',5]], [1050746013,['housing',7]],
  [1050746015,['housing',10]], [1077196994,['office',10]],
  [1077196989,['housing',30]], [1077196991,['housing',30]], [1077196990,['housing',30]],
  [1066367547,['housing',10]], [1066367542,['masonry',10]], [1066367541,['housing',10]],
  [1076760116,['housing',24]], [1076760132,['masonry',6]], [1076760113,['masonry',5]],
  [1066109010,['housing',16]], [1066108995,['historic',3]], [1066108994,['historic',3]],
  [1066108999,['historic',4]], [1066109000,['historic',4]], [1077197017,['office',16]],
  [1077195495,['masonry',3]], [1077195492,['housing',7]], [1539924540,['masonry',5]],
  [1507810559,['office',3]], [1076764359,['housing',9]], [1076764360,['masonry',7]],
]);

export const replacesWalkFootprint=id=>id===hotelPodium||id===hotelTower||frontRow.has(id);

function planCenter(plan) {
  return plan.reduce(([x,z],[a,b])=>[x+a/plan.length,z+b/plan.length],[0,0]);
}

function retail(draw,face,shared,mats,wall,x,w,bottom,top,random,masonry) {
  const depth=masonry?.21:.43;
  const side=masonry?.19:.13;
  const active=random()>(masonry?.53:.42);
  const room=active?[5,8,11,14,15][Math.floor(random()*5)]:Math.floor(random()*4);
  const fascia=top-(.56+random()*.36);
  draw.panel(face,wall,x,bottom,x+w,bottom+.34);
  draw.panel(face,wall,x,fascia,x+w,top);
  draw.panel(face,wall,x,bottom+.34,x+side,fascia);
  draw.panel(face,wall,x+w-side,bottom+.34,x+w,fascia);
  draw.reveal(face,shared.recess,x+side,bottom+.21,x+w-side,fascia,-depth,.085);
  draw.panel(face,shared.graphite,x+.10,bottom+.16,x+w-.10,fascia,-depth);
  for(let unit=0;unit<3;unit++) {
    const left=x+side+(w-2*side)*unit/3, right=x+side+(w-2*side)*(unit+1)/3;
    draw.panel(face,active?mats.shopWindows:shared.unlit,left+.06,bottom+.34,right-.05,fascia-.07,-depth+.017,
      roomUV(room,unit*.24,.43+unit*.24));
    if(unit<2) draw.panel(face,shared.metal,right-.049,bottom+.25,right+.039,fascia,-depth+.04);
  }
  if(active&&w>2) {
    const material=mats.shopFronts[Math.floor(random()*mats.shopFronts.length)];
    const hood=masonry?.38:.55;
    draw.band(face,material,x+.09,fascia,x+w-.09,fascia+.19,-.23,hood,shared.recess);
    draw.panel(face,mats.shopLight,x+w*.17,fascia+.072,x+w*.85,fascia+.099,hood+.004);
  }
}

function streetFacade(solid,draw,shared,mats,outline,base,style,floors,id) {
  const historic=style==='historic', homes=style==='housing', offices=style==='office';
  const course=historic?3.54:offices?3.61:homes?3.17:3.13;
  const podium=historic?3.72:4.38, top=base+podium+(floors-1)*course;
  const theme=id%4;
  const body=historic?mats.oldBrick[theme%2]:offices?shared.blueGrey:homes?mats.housing[theme]:mats.masonry[theme];
  const trim=historic?mats.oldStone:theme%3===0?shared.sandstone:shared.concrete;
  const pitch=historic?3.18:offices?2.82:homes?3.48:3.03;
  for(const [edge,face] of walls(outwardOutline(outline)).entries()) {
    const length=face.length;
    draw.panel(face,body,0,base-.24,length,top,-.71);
    draw.band(face,trim,0,top-.30,length,top+.36,-.061,historic?.32:.24);
    if(length<2.3) {
      draw.panel(face,body,0,base-.24,length,top);
      continue;
    }
    const random=randomFrom(id+edge*3751);
    const columns=Math.max(1,Math.round(length/pitch)), unit=length/columns;
    if(face.riverFacing||length>16) {
      const stores=Math.max(1,Math.round(length/(historic?3.25:4.9)));
      for(let i=0;i<stores;i++) retail(draw,face,shared,mats,body,i*length/stores,length/stores,base,base+podium,random,historic);
    } else draw.panel(face,body,0,base-.24,length,base+podium);
    draw.band(face,trim,0,base+podium-.15,length,base+podium+.18,-.05,historic?.27:.14);
    for(let floor=1;floor<floors;floor++) {
      const y=base+podium+(floor-1)*course;
      const occupied=(offices?.31:homes?.25:.18)+.08*Math.sin(floor*.81+edge);
      for(let column=0;column<columns;column++) {
        const x=column*unit;
        const balcony=homes&&(face.riverFacing||edge%2===1)&&(column+theme)%3!==1;
        const lower=y+(historic?.66:balcony?.20:.68), upper=y+course-(historic?.51:.42);
        const reveal=historic?.39:balcony?.55:offices?.12:.28;
        const opening=historic?unit*.25:offices?.14:unit*(balcony?.095:.18);
        const left=x+opening, right=x+unit-opening, center=(left+right)*.5;
        const on=random()<occupied;
        const room=on?4+Math.floor(random()*(offices?12:7)):Math.floor(random()*4);
        draw.panel(face,body,x,y,x+unit,lower);
        draw.panel(face,body,x,upper,x+unit,y+course);
        draw.panel(face,body,x,lower,left,upper);
        draw.panel(face,body,right,lower,x+unit,upper);
        draw.reveal(face,shared.recess,left,lower,right,upper,-reveal,.018);
        draw.panel(face,on?shared.rooms:shared.unlit,left+.08,lower+.08,right-.08,upper-.10,-reveal+.008,roomUV(room));
        draw.panel(face,historic?shared.rooftop:shared.metal,center-.036,lower,center+.038,upper,-reveal+.026);
        if(historic) {
          draw.band(face,mats.oldStone,left-.13,upper,right+.13,upper+.19,-.048,.115);
          draw.band(face,mats.oldStone,left-.12,lower-.12,right+.12,lower+.023,-.047,.23);
        }
        if(balcony) {
          draw.band(face,trim,x+.09,y+.02,x+unit-.08,y+.19,-.49,.69,shared.recess);
          draw.panel(face,theme%2?shared.balustrade:shared.rail,left,y+.21,right,y+1.02,.63);
          draw.band(face,shared.windowAluminum,left,y+1.00,right,y+1.055,.59,.671);
        }
      }
      if(offices||historic||floor%3===1) draw.band(face,trim,0,y-.10,length,y+.035,-.06,historic?.16:.10);
    }
  }
  footprintTop(solid,outline,top+.035,shared.roof);
  const [x,z]=planCenter(outline);
  const extent=Math.min(...walls(outwardOutline(outline)).filter(face=>face.length>3).map(face=>face.length));
  if(!historic&&extent>4) {
    const support=Math.min(extent*.39,8.2);
    box(solid,body,x,top+1.03,z,support*1.18,2.06,support*.86);
    box(solid,shared.roof,x,top+2.12,z,support*1.24,.17,support*.91);
  }
}

function internationalHotel(solid,draw,shared,mats,podium,tower,base) {
  const podiumTop=base+17.6;
  const podiumFaces=walls(outwardOutline(podium));
  const entrance=podiumFaces.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
  for(const face of podiumFaces) {
    const length=face.length;
    draw.panel(face,mats.hotelStone,0,base-.20,length,base-.02);
    draw.panel(face,mats.hotelStone,0,base+5.78,length,podiumTop);
    draw.band(face,shared.sandstone,0,podiumTop-.27,length,podiumTop+.25,-.047,.29);
    draw.band(face,shared.sandstone,0,base+6.05,length,base+6.38,-.05,.18);
    const bays=Math.max(1,Math.round(length/5.7));
    const random=randomFrom(Math.round(length*430));
    for(let i=0;i<bays;i++) {
      const w=length/bays, x=w*i;
      retail(draw,face,shared,mats,mats.hotelStone,x,w,base,base+5.8,random,false);
      if(i%3!==1) draw.panel(face,shared.unlit,x+.67,base+8.56,x+w-.67,base+10.78,.016,roomUV(2));
    }
  }
  if(entrance) {
    const center=entrance.length*.55, width=Math.min(entrance.length*.88,24.8);
    draw.band(entrance,mats.jade[1],center-width*.5,base+9.36,center+width*.5,podiumTop-.31,0,.13);
    for(let i=-4;i<=4;i++) {
      const x=center+i*width/9;
      draw.panel(entrance,shared.windowAluminum,x-.024,base+9.36,x+.024,podiumTop-.35,.15);
    }
    draw.band(entrance,mats.crownSilver,center-width*.54,base+5.05,center+width*.54,base+5.53,-.01,2.6);
    draw.panel(entrance,mats.hotelGlow,center-width*.46,base+5.08,center+width*.46,base+5.15,2.605);
    facadeSign(draw,entrance,'国际大酒店',center,base+13.45,width*.82,2.0,'#edce92',.175);
    facadeSign(draw,entrance,'INTERNATIONAL HOTEL',center,base+11.95,width*.89,.78,'#d7d8bb',.176);
  }
  footprintTop(solid,podium,podiumTop,shared.roof);

  const center=planCenter(tower), unit=3.08, begin=base+16.6, shaftTop=begin+22*unit;
  for(const [edge,face] of walls(outwardOutline(tower)).entries()) {
    const length=face.length, sections=Math.max(2,Math.round(length/2.24));
    const bay=length/sections;
    const random=randomFrom(9021+edge*799);
    draw.panel(face,mats.jade[0],0,begin,length,shaftTop,-.013);
    for(let floor=0;floor<22;floor++) {
      const lower=begin+floor*unit;
      for(let pane=0;pane<sections;pane++) {
        const x=pane*bay;
        const on=random()<.11+.12*Math.pow(Math.sin(floor*.35+edge),2);
        draw.panel(face,mats.jade[(pane+floor+edge)%3],x+.049,lower+.33,x+bay-.049,lower+unit-.26,.014);
        if(on) draw.panel(face,mats.hotelWindows,x+.10,lower+.61,x+bay-.10,lower+unit-.32,.025,
          roomUV(9+Math.floor(random()*7)));
      }
      draw.panel(face,shared.silver,0,lower+unit-.247,length,lower+unit-.210,.041);
    }
    for(let i=0;i<=sections;i++) {
      const x=i*bay, pair=i===0||i===sections||((i===2||i===sections-2)&&length>16);
      draw.band(face,pair?mats.crownSilver:shared.windowAluminum,Math.max(0,x-(pair?.35:.041)),begin,
        Math.min(length,x+(pair?.35:.041)),shaftTop+.06,-.03,pair?.50:.055,shared.recess);
    }
  }

  let crownY=shaftTop;
  for(const [index,scale] of [1,.86,.73].entries()) {
    const tier=tower.map(([x,z])=>[THREE.MathUtils.lerp(center[0],x,scale),THREE.MathUtils.lerp(center[1],z,scale)]);
    const roof=crownY+(index===0?2:1)*unit;
    for(const face of walls(outwardOutline(tier))) {
      draw.panel(face,mats.crownSilver,0,crownY-.025,face.length,roof);
      const panes=Math.max(1,Math.round(face.length/4.25));
      const bay=face.length/panes;
      for(let i=0;i<panes;i++) {
        const x=i*bay, glass=mats.jade[(i+index)%3];
        draw.panel(face,glass,x+.61,crownY+.85,x+bay-.51,crownY+2.58,.023);
        if(index===0) draw.panel(face,glass,x+.68,crownY+unit+.73,x+bay-.60,roof-.69,.023);
      }
    }
    footprintTop(solid,tier,roof,shared.roof);
    crownY=roof;
  }
  const cx=center[0]+2.45, cz=center[1]+3.35, crownWidth=12.9;
  cylinder(solid,mats.crownSilver,cx,crownY+.56,cz,crownWidth*.90,crownWidth*.84,1.20,48);
  cylinder(solid,mats.crownSilver,cx,crownY+1.48,cz,crownWidth,crownWidth*.98,.72,48);
  cylinder(solid,mats.jade[1],cx,crownY+3.31,cz,crownWidth*.975,crownWidth*.975,2.93,56);
  cylinder(solid,mats.crownSilver,cx,crownY+5.15,cz,crownWidth*.96,crownWidth,.79,48);
  cylinder(solid,mats.crownSilver,cx,crownY+6.29,cz,crownWidth*.91,crownWidth*.96,1.54,48);
  cylinder(solid,shared.roof,cx,crownY+7.65,cz,3.1,3.86,1.26,24);
  const ring=Array.from({length:56},(_,i)=>{
    const angle=i*Math.PI/28;
    return [cx+Math.cos(angle)*crownWidth,cz+Math.sin(angle)*crownWidth];
  });
  for(const [index,face] of walls(outwardOutline(ring)).entries()) {
    draw.panel(face,shared.windowAluminum,0,crownY+1.87,.028,crownY+4.75,.016);
    if(index%7===2||index%7===3) draw.panel(face,mats.hotelWindows,.11,crownY+2.01,face.length-.15,
      crownY+4.64,.012,roomUV(14));
  }
  const sign='宜昌国际大酒店';
  for(const [i,character] of [...sign].entries()) {
    const angle=Math.PI*.5-(i-3)*.206;
    const face=walls([angle-.095,angle+.095].map(a=>[
      cx+Math.cos(a)*crownWidth*.952,cz+Math.sin(a)*crownWidth*.952,
    ]))[0];
    facadeSign(draw,face,character,face.length*.5,crownY+5.70,face.length*.87,1.18,'#d77b76',.067);
  }
}

export function buildWalkBuildings(parent,mat,shared,ground) {
  const solid=group(parent,'滨江步行沿线首排建筑');
  const draw=facadeMesh(solid);
  const stone=(label,color)=>mat(label,color,{surface:'concrete',roughness:.77});
  const palette=(name,colors)=>colors.map((color,i)=>stone(`${name} ${i+1}`,color));
  const mats={
    oldBrick:['#72645d','#827a6d'].map((color,i)=>mat(`老街砖墙 ${i+1}`,color,{surface:'ashlar',roughness:.95})),
    oldStone:stone('二马路老房灰石窗台','#aca18a'),
    housing:palette('滨江首排住宅外墙',['#bab3a0','#b0a394','#a9afb0','#a18d80']),
    masonry:palette('沿江中低层外墙',['#aba091','#c3b69e','#8f9290','#9e8877']),
    hotelStone:stone('国酒裙房粉米石材','#ad9d8e'),
    crownSilver:stone('国酒白色石材及圆顶','#bbb9ad'),
    jade:['#3d675e','#467d6e','#557a73'].map((color,i)=>mat(`国酒墨绿玻璃 ${i+1}`,color,{
      metalness:.35,roughness:.31+i*.035,envMapIntensity:1.12,emissive:'#477967',emissiveIntensity:.18,
    })),
    hotelWindows:shared.rooms.clone(),
    shopWindows:shared.rooms.clone(),
    shopFronts:palette('底商雨檐',['#504843','#3f4a50','#705949','#49524a']),
    shopLight:mat('临街店铺灯槽','#bfb098',{emissive:'#e3ba86',emissiveIntensity:.70}),
    hotelGlow:mat('国酒入口暖白檐灯','#edd4ad',{emissive:'#e7b471',emissiveIntensity:1.34}),
  };
  mats.hotelWindows.color.set('#95b19f');
  mats.shopWindows.color.set('#9d978c');
  for(const [outline, , ,id] of map.buildings) {
    const profile=frontRow.get(id);
    if(!profile) continue;
    const [x,z]=planCenter(outline);
    streetFacade(solid,draw,shared,mats,outline,Math.max(9.24,ground(x,z)+.035),...profile,id);
  }
  const podium=map.buildings.find(([, , ,id])=>id===hotelPodium)[0];
  const tower=map.buildings.find(([, , ,id])=>id===hotelTower)[0];
  const [x,z]=planCenter(podium);
  internationalHotel(solid,draw,shared,mats,podium,tower,Math.max(9.24,ground(x,z)+.035));
  batchStatic(solid);
  draw.flush();
  return dusk=>{
    for(const glass of mats.jade) glass.emissiveIntensity=.18*(1-.60*dusk);
    mats.hotelWindows.emissiveIntensity=.68*(1-.85*dusk);
    mats.shopWindows.emissiveIntensity=.52*(1-.82*dusk);
    mats.shopLight.emissiveIntensity=.70*(1-.93*dusk);
    mats.hotelGlow.emissiveIntensity=1.34*(1-.92*dusk);
  };
}
