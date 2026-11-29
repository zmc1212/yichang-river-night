import * as THREE from 'three';
import { outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { beam, box, footprintTop, grid, group, lettering, randomFrom } from './geometry.js';
import { twinSquareX, walkZ } from './walk-layout.js';
import { facadeSign } from './wujia-waterfront.js';

const lots=new Map([
  [1066108994,{floors:3,wall:0,arches:true,sign:'日清公司旧址'}],
  [1066108995,{floors:3,wall:1,arches:false,awning:true}],
  [1066108999,{floors:4,wall:2,arches:true,corner:true}],
  [1066109000,{floors:4,wall:1,arches:true,awning:true,corner:true}],
]);

export const replacesOldCityFootprint=id=>lots.has(id);

export function oldCityMaterials(mat,shared) {
  const wall=(label,color,surface='concrete')=>mat(label,color,{surface,roughness:.89});
  const frontage=(label,color,surface)=>{
    const material=wall(label,color,surface);
    material.emissive.set('#d2b18b');
    material.emissiveIntensity=.21;
    material.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 oldFacade;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\noldFacade=position.xy;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 oldFacade;')
        .replace('#include <emissivemap_fragment>',`
          #include <emissivemap_fragment>
          float spill = (1.-smoothstep(11.,22.,oldFacade.y));
          spill *= .38+.62*pow(abs(sin(oldFacade.x*.239+.41)),2.);
          totalEmissiveRadiance *= (.15+.85*spill) * clamp(dot(diffuseColor.rgb,vec3(.28,.53,.19))*3.,.14,.76);
        `);
    };
    return material;
  };
  const rooms=shared.rooms.clone();
  rooms.color.set('#947f68');
  return {
    masonry:[
      frontage('日清旧址灰砖墙','#898579','ashlar'),
      frontage('二马路深灰青砖','#797770','ashlar'),
      frontage('二马路浅灰石灰抹面','#a5a197'),
    ],
    stone:frontage('二马路风化石线脚','#a49b8c'),
    cream:frontage('老街窗楣磨光灰石','#b1a797'),
    plinth:wall('二马路深灰护墙基座','#66635c','ashlar'),
    timber:wall('老铺深棕木窗格','#503e34','wood'),
    brass:mat('二马路暖铜压檐与窗线','#8b7853',{metalness:.47,roughness:.56}),
    awning:mat('老街遮雨檐枣红帆布','#704036',{surface:'wood',roughness:.87,side:THREE.DoubleSide}),
    rooms,
    downlight:mat('老街檐下钨丝暖光','#d8af78',{emissive:'#eaab64',emissiveIntensity:1.04}),
  };
}

function bay(draw,face,shared,mats,{left,right,bottom,top,openLeft,openRight,sill,spring,rise,room,wall,trim,back}) {
  draw.panel(face,wall,left,bottom,right,sill);
  draw.panel(face,wall,left,sill,openLeft,spring+rise);
  draw.panel(face,wall,openRight,sill,right,spring+rise);
  draw.panel(face,wall,left,spring+rise,right,top);
  draw.panel(face,mats.timber,openLeft,sill,openRight,spring,back);
  draw.panel(face,room.material,openLeft+.088,sill+.070,openRight-.088,spring-.06,back+.013,roomUV(room.index));
  draw.reveal(face,shared.recess,openLeft,sill,openRight,spring,back,.025);
  if(rise>.02) {
    const p=face.point, mid=(openLeft+openRight)*.5, half=(openRight-openLeft)*.5;
    // Use equal angle steps so the voussoirs and glazed fanlight meet cleanly.
    for(let i=0;i<12;i++) {
      const a=Math.PI*(1-i/12), b=Math.PI*(1-(i+1)/12);
      const x=mid+half*Math.cos(a), next=mid+half*Math.cos(b);
      const y=spring+rise*Math.sin(a), nextY=spring+rise*Math.sin(b);
      draw.quad(wall,p(x,y,0),p(next,nextY,0),p(next,spring+rise+.005,0),p(x,spring+rise+.005,0),
        [x*.42,y*.42,next*.42,(spring+rise)*.42]);
      draw.quad(shared.recess,p(x,y,.026),p(next,nextY,.026),p(next,nextY,back),p(x,y,back));
      draw.quad(room.material,p(x,spring-.025,back+.01),p(next,spring-.025,back+.01),
        p(next,nextY,back+.01),p(x,y,back+.01),roomUV(room.index,(x-openLeft)/(right-left),(next-openLeft)/(right-left)));
      const edge=(angle,offset)=>p(mid+(half+.12)*Math.cos(angle),spring+(rise+.108)*Math.sin(angle),offset);
      draw.quad(trim,p(x,y,.088),p(next,nextY,.088),edge(b,.090),edge(a,.090));
    }
    draw.band(face,mats.timber,openLeft+.025,spring-.06,openRight-.025,spring+.026,back,back+.049);
  } else {
    draw.band(face,trim,openLeft-.08,spring+.014,openRight+.08,spring+.127,-.01,.104);
  }
  const middle=(openLeft+openRight)*.5;
  draw.band(face,mats.timber,middle-.032,sill,middle+.037,spring,back,back+.047);
  draw.band(face,mats.timber,openLeft+.048,sill+(spring-sill)*.74,openRight-.047,sill+(spring-sill)*.74+.047,back,back+.049);
  draw.band(face,trim,openLeft-.095,sill-.104,openRight+.095,sill+.046,-.034,.21);
}

export function buildOldCityFacade(solid,draw,shared,mats,outline,base,id) {
  const {floors,wall,arches,awning,corner,sign}=lots.get(id);
  const wallMaterial=mats.masonry[wall];
  const first=base+4.30, course=3.47, roof=first+(floors-1)*course;
  const faces=walls(outwardOutline(outline));
  const principal=faces.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
  for(const [edge,face] of faces.entries()) {
    const {length}=face;
    const random=randomFrom(id+edge*937);
    const count=Math.max(1,Math.round(length/(wall===1?3.93:3.46)));
    const width=length/count;
    draw.panel(face,wallMaterial,0,base-.35,length,roof,-.56);
    draw.band(face,mats.plinth,0,base-.25,length,base+.39,-.07,.078);
    draw.band(face,mats.stone,0,first-.182,length,first+.027,-.04,.19);
    draw.band(face,mats.stone,0,roof-.27,length,roof+.11,-.03,.258);
    draw.band(face,wallMaterial,0,roof+.015,length,roof+(corner?.79:.56),-.13,.14);
    draw.band(face,corner?mats.brass:mats.cream,-.03,roof+(corner?.68:.48),length+.03,roof+(corner?.81:.60),-.16,.229);
    if(length<2.8) {
      draw.panel(face,wallMaterial,0,base+.39,length,roof);
      continue;
    }
    for(let level=0;level<floors;level++) {
      const y=level?first+(level-1)*course:base+.39;
      const top=level?y+course:first;
      for(let i=0;i<count;i++) {
        const left=i*width, right=left+width;
        const setback=width*(level?.25:.143);
        const round=(level===0&&(arches||i%3===0))||(level===floors-1&&arches&&i%3===1);
        const occupied=random()<(level?.26:.55);
        bay(draw,face,shared,mats,{
          left,right,bottom:y,top,openLeft:left+setback,openRight:right-setback,
          sill:y+(level?.71:.08),spring:top-(level?.74:.84),
          rise:round?Math.min(width*.135,.43):0,back:level?-.295:-.425,
          room:{material:occupied?mats.rooms:shared.unlit,index:occupied?7+Math.floor(random()*8):2},
          wall:wallMaterial,trim:wall===1?mats.stone:mats.cream,
        });
        const center=(left+right)*.5;
        if(level===0&&occupied&&face.riverFacing) {
          draw.band(face,mats.brass,center-.085,top-.40,center+.085,top-.247,-.05,.24);
          draw.panel(face,mats.downlight,center-.054,top-.373,center+.054,top-.326,.251);
          if(awning&&i%3!==0) {
            const p=face.point;
            draw.quad(mats.awning,p(left+.14,top-.48,.06),p(right-.135,top-.48,.06),
              p(right-.135,top-.63,.67),p(left+.14,top-.63,.67));
            draw.band(face,mats.awning,left+.14,top-.76,right-.135,top-.63,.632,.682);
          }
        }
      }
    }
    for(const u of [.056,length-.190]) draw.band(face,mats.stone,u,base+.40,u+.134,roof-.223,-.015,.076);
    if(face===principal&&sign) {
      draw.band(face,mats.plinth,length*.25,first+.46,length*.75,first+1.15,.041,.137);
      facadeSign(draw,face,sign,length*.50,first+.54,length*.44,.48,'#d4c199',.149);
    }
  }
  footprintTop(solid,outline,roof+.016,shared.roof);
}

export function buildOldCityEntries(parent,mat,paving,lamps,{road,walkGround,pathY}) {
  const street=group(parent,'二马路口与云集路滨江入口');
  const paint=(name,color,surface)=>mat(name,color,{surface,roughness:.88,side:THREE.DoubleSide});
  const red=paint('云集路横道砖红防滑铺面','#7e5144','asphalt');
  const white=paint('沿江大道过街白线','#c8c3aa','asphalt');
  const gray=paint('二马路老城石板路','#777671','pavers');
  const pavingUV={texture:([x,,z])=>[x*.47,z*.47]};
  for(const {x,shift,width,oldTown} of [{x:1213,shift:0,width:7.4,oldTown:true},{x:twinSquareX-16,shift:16,width:8.2}]) {
    const point=(u,v)=>{
      const px=x+(u-.5)*width;
      return [px,pathY-.132,road(px)+(v-.5)*25.86];
    };
    if(!oldTown) grid(street,red,8,24,(u,v)=>point(.5+(u-.5)*1.6,v),pavingUV);
    for(let i=1;i<24;i++) {
      grid(street,white,3,1,(u,v)=>{
        const [a,y,z]=point(u,(i+.37*v)/25);
        return [a,y+.012,z];
      });
    }
    grid(street,paving.stone,12,22,(u,v)=>{
      const a=x+shift*Math.sin(v*Math.PI*.5)+(u-.5)*(width+(oldTown?8.7:3.2)*Math.sin(v*Math.PI*.5));
      const z=THREE.MathUtils.lerp(road(a)+12.97,walkZ(a)-(oldTown?5.62:19.5),v);
      return [a,walkGround(a,z)+.081,z];
    },pavingUV);
    if(oldTown) {
      const alley=(u,v)=>{
        const a=x-12*v+(u-.5)*(width+3.46*v);
        return [a,pathY-.090,THREE.MathUtils.lerp(road(a)-12.91,-120.5,v)];
      };
      grid(street,gray,10,36,alley,pavingUV);
      for(const side of [0,1]) {
        grid(street,paving.edge,2,24,(u,v)=>{
          const [a,y,z]=alley(side+(u-.5)*.069,v);
          return [a,y+.023,z];
        },pavingUV);
        for(const v of [.11,.28,.49]) {
          const [a,y,z]=alley(side,v);
          box(street,paving.metal,a,y+1.26,z,.052,2.55,.052);
          box(street,paving.riser,a,y+2.57,z,.18,.22,.18);
          box(street,lamps.low,a,y+2.54,z+.091,.103,.115,.031);
        }
      }
      const [a,y,z]=alley(.72,.024);
      box(street,paving.metal,a,y+.985,z,.100,1.90,.097);
      lettering(street,'二马路',a,y+1.979,z+.055,1.15,.26,{backing:'#424a46',ink:'#dedac1',glow:.31});
      for(const side of [-1,1]) {
        for(let i=0;i<5;i++) {
          const a=x+side*(width*.61+i*.91), z=road(a)+15.1;
          box(street,paving.metal,a,pathY+.265,z,.116,.77,.12);
          box(street,lamps.indicator,a,pathY+.57,z,.082,.039,.083);
        }
      }
    }
  }
  grid(street,gray,80,6,(u,v)=>{
    const x=THREE.MathUtils.lerp(1101,1217,u);
    const z=walkZ(x)-10.8-2.25*Math.sin(u*Math.PI)+(v-.5)*3.25;
    return [x,walkGround(x,z)+.059,z];
  },pavingUV);
  for(const x of [1138,1164,1188]) {
    const z=walkZ(x)-14.05, y=walkGround(x,z)+.062;
    box(street,paving.edge,x,y+.224,z,3.9,.47,1.01);
    box(street,paving.riser,x,y+.47,z,3.51,.081,.75);
    for(const dz of [-.21,0,.21]) beam(street,paving.wood,[x-1.78,y+.512,z+dz],[x+1.78,y+.512,z+dz],.115,.064);
  }
}
