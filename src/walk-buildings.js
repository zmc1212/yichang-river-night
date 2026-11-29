import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, box, footprintTop, group, randomFrom } from './geometry.js';
import { buildInternationalHotel } from './international-hotel.js';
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
    shopWindows:shared.rooms.clone(),
    shopFronts:palette('底商雨檐',['#504843','#3f4a50','#705949','#49524a']),
    shopLight:mat('临街店铺灯槽','#bfb098',{emissive:'#e3ba86',emissiveIntensity:.70}),
  };
  mats.shopWindows.color.set('#9d978c');
  for(const [outline, , ,id] of map.buildings) {
    const profile=frontRow.get(id);
    if(!profile) continue;
    const [x,z]=planCenter(outline);
    streetFacade(solid,draw,shared,mats,outline,Math.max(9.24,ground(x,z)+.035),...profile,id);
  }
  const podium=map.buildings.find(([, , ,id])=>id===hotelPodium)[0];
  const [x,z]=planCenter(podium);
  const setHotelDusk=buildInternationalHotel(parent,mat,shared,podium,Math.max(9.24,ground(x,z)+.035));
  batchStatic(solid);
  draw.flush();
  return dusk=>{
    setHotelDusk(dusk);
    mats.shopWindows.emissiveIntensity=.52*(1-.82*dusk);
    mats.shopLight.emissiveIntensity=.70*(1-.93*dusk);
  };
}
