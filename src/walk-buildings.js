import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, box, footprintTop, group, randomFrom } from './geometry.js';
import { buildInternationalHotel } from './international-hotel.js';
import { buildOldCityFacade, oldCityMaterials, replacesOldCityFootprint } from './old-city.js';
import { windowColorGLSL } from './skyline-lights.js';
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
  [1066109010,['housing',16]], [1077197017,['office',16]],
  [1077195495,['masonry',3]], [1077195492,['housing',7]], [1539924540,['masonry',5]],
  [1507810559,['office',3]], [1076764359,['housing',9]], [1076764360,['masonry',7]],
]);

export const replacesWalkFootprint=id=>id===hotelPodium||id===hotelTower||frontRow.has(id)||replacesOldCityFootprint(id);

function planCenter(plan) {
  return plan.reduce(([x,z],[a,b])=>[x+a/plan.length,z+b/plan.length],[0,0]);
}

function retail(draw,face,shared,mats,wall,x,w,bottom,top,random) {
  const depth=.43, side=.13;
  const active=random()>.42;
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
    const hood=.55;
    draw.band(face,material,x+.09,fascia,x+w-.09,fascia+.19,-.23,hood,shared.recess);
    draw.panel(face,mats.shopLight,x+w*.17,fascia+.072,x+w*.85,fascia+.099,hood+.004);
  }
}

function streetFacade(solid,draw,shared,mats,outline,base,style,floors,id) {
  const homes=style==='housing', offices=style==='office';
  const course=offices?3.61:homes?3.17:3.13;
  const podium=4.38, top=base+podium+(floors-1)*course;
  const theme=id%4;
  const body=offices?shared.blueGrey:homes?mats.housing[theme]:mats.masonry[theme];
  const trim=theme%3===0?shared.sandstone:shared.concrete;
  const pitch=offices?2.82:homes?3.48:3.03;
  const [x,z]=planCenter(outline);
  const bridgeDistrict=x>1500&&x<3270;
  for(const [edge,face] of walls(outwardOutline(outline)).entries()) {
    const length=face.length;
    draw.panel(face,body,0,base-.24,length,top,-.71);
    draw.band(face,trim,0,top-.30,length,top+.36,-.061,.24);
    if(length<2.3) {
      draw.panel(face,body,0,base-.24,length,top);
      continue;
    }
    const random=randomFrom(id+edge*3751);
    const columns=Math.max(1,Math.round(length/pitch)), unit=length/columns;
    const lightRandom=randomFrom(Math.imul(id,48757)+edge*521);
    const wingTone=lightRandom();
    const stackTones=Array.from({length:Math.ceil(columns/2)},()=>.19*wingTone+.81*lightRandom());
    if(face.riverFacing||length>16) {
      const stores=Math.max(1,Math.round(length/4.9));
      for(let i=0;i<stores;i++) retail(draw,face,shared,mats,body,i*length/stores,length/stores,base,base+podium,random);
    } else draw.panel(face,body,0,base-.24,length,base+podium);
    draw.band(face,trim,0,base+podium-.15,length,base+podium+.18,-.05,.14);
    for(let floor=1;floor<floors;floor++) {
      const y=base+podium+(floor-1)*course;
      const occupied=(offices?.31:homes?.25:.18)+.08*Math.sin(floor*.81+edge);
      for(let column=0;column<columns;column++) {
        const x=column*unit;
        const balcony=homes&&(face.riverFacing||edge%2===1)&&(column+theme)%3!==1;
        const lower=y+(balcony?.20:.68), upper=y+course-.42;
        const reveal=balcony?.55:offices?.12:.28;
        const opening=offices?.14:unit*(balcony?.095:.18);
        const left=x+opening, right=x+unit-opening, center=(left+right)*.5;
        const on=random()<occupied;
        const room=on?4+Math.floor(random()*(offices?12:7)):Math.floor(random()*4);
        draw.panel(face,body,x,y,x+unit,lower);
        draw.panel(face,body,x,upper,x+unit,y+course);
        draw.panel(face,body,x,lower,left,upper);
        draw.panel(face,body,right,lower,x+unit,upper);
        draw.reveal(face,shared.recess,left,lower,right,upper,-reveal,.018);
        let pane=on?shared.rooms:shared.unlit;
        if(on&&bridgeDistrict) {
          const tone=stackTones[Math.floor(column/2)]+((room%4)-1.5)*.063;
          if(tone>.26)pane=tone>.71?mats.coolRooms:mats.neutralRooms;
        }
        draw.panel(face,pane,left+.08,lower+.08,right-.08,upper-.10,-reveal+.008,roomUV(room));
        draw.panel(face,shared.metal,center-.036,lower,center+.038,upper,-reveal+.026);
        if(balcony) {
          draw.band(face,trim,x+.09,y+.02,x+unit-.08,y+.19,-.49,.69,shared.recess);
          draw.panel(face,theme%2?shared.balustrade:shared.rail,left,y+.21,right,y+1.02,.63);
          draw.band(face,shared.windowAluminum,left,y+1.00,right,y+1.055,.59,.671);
        }
      }
      if(offices||floor%3===1) draw.band(face,trim,0,y-.10,length,y+.035,-.06,.10);
    }
  }
  footprintTop(solid,outline,top+.035,shared.roof);
  const extent=Math.min(...walls(outwardOutline(outline)).filter(face=>face.length>3).map(face=>face.length));
  if(extent>4) {
    const support=Math.min(extent*.39,8.2);
    box(solid,body,x,top+1.03,z,support*1.18,2.06,support*.86);
    box(solid,shared.roof,x,top+2.12,z,support*1.24,.17,support*.91);
  }
  return top;
}

export function buildWalkBuildings(parent,mat,shared,ground,{mappedFacades,windowNight}) {
  const solid=group(parent,'滨江步行沿线首排建筑');
  const districts=new Map();
  const stone=(label,color)=>mat(label,color,{surface:'concrete',roughness:.77});
  const palette=(name,colors)=>colors.map((color,i)=>stone(`${name} ${i+1}`,color));
  const historic=oldCityMaterials(mat,shared);
  function roomsAt(name,temperature) {
    const surface=shared.rooms.clone();
    surface.name=name;
    surface.onBeforeCompile=shader=>{
      shader.uniforms.windowTemperature={value:temperature};
      shader.uniforms.windowNight=windowNight;
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
        '#include <common>\nuniform float windowNight, windowTemperature;\n'+windowColorGLSL)
        .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
          totalEmissiveRadiance=northBankWindow(totalEmissiveRadiance,windowTemperature,windowNight);`);
    };
    return surface;
  }
  const mats={
    housing:palette('滨江首排住宅外墙',['#bab3a0','#b0a394','#a9afb0','#a18d80']),
    masonry:palette('沿江中低层外墙',['#aba091','#c3b69e','#8f9290','#9e8877']),
    shopWindows:shared.rooms.clone(),
    neutralRooms:roomsAt('沿江住宅灰白窗灯',.54),coolRooms:roomsAt('沿江住宅冷白窗灯',.92),
    shopFronts:palette('底商雨檐',['#504843','#3f4a50','#705949','#49524a']),
    shopLight:mat('临街店铺灯槽','#bfb098',{emissive:'#e3ba86',emissiveIntensity:.70}),
  };
  mats.shopWindows.color.set('#9d978c');
  for(const [outline, , ,id] of map.buildings) {
    const profile=frontRow.get(id), oldCity=replacesOldCityFootprint(id);
    if(!profile&&!oldCity) continue;
    const [x,z]=planCenter(outline);
    const district=Math.floor(x/440);
    if(!districts.has(district)) districts.set(district,facadeMesh(solid));
    const draw=districts.get(district);
    const base=Math.max(9.24,ground(x,z)+.035);
    if(oldCity) buildOldCityFacade(solid,draw,shared,historic,outline,base,id);
    else {
      const top=streetFacade(solid,draw,shared,mats,outline,base,...profile,id);
      mappedFacades.set(id,{outline,base,top});
    }
  }
  const podium=map.buildings.find(([, , ,id])=>id===hotelPodium)[0];
  const [x,z]=planCenter(podium);
  const setHotelDusk=buildInternationalHotel(parent,mat,shared,podium,Math.max(9.24,ground(x,z)+.035));
  batchStatic(solid,400);
  for(const draw of districts.values()) draw.flush();
  return dusk=>{
    setHotelDusk(dusk);
    mats.neutralRooms.emissiveIntensity=mats.coolRooms.emissiveIntensity=shared.rooms.emissiveIntensity;
    historic.rooms.emissiveIntensity=.48*(1-.88*dusk);
    historic.downlight.emissiveIntensity=1.04*(1-.91*dusk);
    for(const wall of historic.masonry) wall.emissiveIntensity=.21*(1-.91*dusk);
    historic.stone.emissiveIntensity=historic.cream.emissiveIntensity=.21*(1-.91*dusk);
    mats.shopWindows.emissiveIntensity=.52*(1-.82*dusk);
    mats.shopLight.emissiveIntensity=.70*(1-.93*dusk);
  };
}
