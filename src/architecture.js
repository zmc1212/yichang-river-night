import * as THREE from 'three';
import { avenueFrontages } from './avenue-frontages.js';
import { buildDianjun } from './dianjun.js';
import { districtLight, interiorGLSL, satelliteMaterial, satelliteWalls } from './district-lighting.js';
import { facadeMaterials } from './facade-materials.js';
import { batchStatic, box, footprintTop, grid, group, mesh, randomFrom } from './geometry.js';
import { buildRiverfrontTowers } from './riverfront-towers.js';
import { replacesFootprint, waterfrontHeight } from './riverfront-layout.js';
import { railSkylineLighting } from './rail-skyline.js';
import { lockFrontages } from './upper-avenue-lights.js';
import { addNorthBankLights, windowColorGLSL } from './skyline-lights.js';
import { buildWalkBuildings, replacesWalkFootprint } from './walk-buildings.js';
import { buildWujia, replacesWujiaFootprint } from './wujia-buildings.js';
import data from './map.json';

const styles = [
  {course:3.16,width:25,color:'#bfb3a6',lamp:'#ffdfb8'},
  {course:3.20,width:26,color:'#aa9e94',lamp:'#f3dfcb'},
  {course:3.88,width:27,color:'#849faf',lamp:'#dee8ed'},
  {course:3.03,width:24,color:'#b7ad99',lamp:'#ffdbb4'},
];
const typeByMap = [0,1,1,3,0,3,2];

function atlasUV(family, row, u, v) {
  return [
    (family % 2 * 640 + 3 + 634 * u) / 1280,
    1 - ((Math.floor(family/2)*8 + row) * 88 + 4 + 80 * (1-v)) / 1408,
  ];
}

function backgroundWalls(parent, poly, base, floors, style, seed, material, use) {
  const positions = [], indices = [], uv = [], roomLights = [];
  const {course,width} = styles[style];
  const random=randomFrom(seed);
  const [originX,originZ]=poly[0];
  const {smoothstep}=THREE.MathUtils;
  const watersideShops=.20*Math.exp(-(((originX-3680)/870)**2))+
    .12*Math.exp(-(((originX-5230)/1080)**2));
  const outskirts=.31*smoothstep(originX,7750,11900)+.24*(1-smoothstep(originX,-1470,-650));
  const neighborhood=.86+watersideShops-outskirts+.11*Math.sin(originX*.013+originZ*.019);
  const buildingLevel=(.54+random()*.68)*neighborhood;
  const tenants=Array.from({length:Math.ceil(floors/3)},()=>.43+random()*.94);
  // Neighbouring flats often share a colour temperature for several storeys.
  // Use a separate sequence so their occupancy and atlas rows stay stable.
  const lightRandom=randomFrom(Math.imul(seed,0x45d9f3b));
  const district=1-smoothstep(Math.hypot((originX-2300)/1450,(originZ+710)/990),.66,1.18);
  const buildingTone=lightRandom();
  const temperatures=tenants.map(()=>Math.round(255*district*THREE.MathUtils.clamp(
    buildingTone+(lightRandom()-.5)*.42,0,1)));
  const activity=districtLight(originX,originZ);
  const commercial=use==='retail'||use==='commercial'||use==='office';
  const occupancy=activity*(.46+.67*lightRandom());
  const area=poly.reduce((sum,[x,z],i)=>{
    const [a,b] = poly[(i+1)%poly.length];
    return sum+x*b-z*a;
  },0);
  for (let i=0;i<poly.length;i++) {
    const [x,z] = poly[i], [a,b] = poly[(i+1)%poly.length];
    const length = Math.hypot(a-x,b-z);
    if (length<.05) continue;
    const sections = Math.max(1,Math.round(length/width));
    const gutter = Math.max(.014,(1-Math.min(.97,length/sections/width))*.47);
    for (let section=0;section<sections;section++) {
      const xa=THREE.MathUtils.lerp(x,a,section/sections);
      const za=THREE.MathUtils.lerp(z,b,section/sections);
      const xb=THREE.MathUtils.lerp(x,a,(section+1)/sections);
      const zb=THREE.MathUtils.lerp(z,b,(section+1)/sections);
      for (let f=0;f<floors;f++) {
        const lower=base+f*course, upper=lower+course;
        const variant=Math.floor(random()*8);
        const roomLevel=Math.min(255,Math.round(127*buildingLevel*tenants[Math.floor(f/3)]*(.46+.79*random())));
        const temperature=temperatures[Math.floor(f/3)];
        const stack=tenants[Math.floor(f/3)];
        const active=THREE.MathUtils.smoothstep(.58*lightRandom()+.42*(stack-.43)/.94,.12,.75);
        const occupied=Math.round(255*THREE.MathUtils.clamp(occupancy*(.045+.96*active)
          *(commercial&&f<2?1.26:1),0,1));
        const tint=Math.round(255*THREE.MathUtils.clamp(buildingTone+(stack-.9)*.39,0,1));
        for(let j=0;j<4;j++)roomLights.push(roomLevel,temperature,occupied,tint);
        const reversed=style!==2&&((Math.imul(f+seed,317)>>>3)+i+section)%3===0;
        const uStart=reversed?1-gutter:gutter, uEnd=reversed?gutter:1-gutter;
        const first=positions.length/3;
        positions.push(xa,lower,za,xb,lower,zb,xb,upper,zb,xa,upper,za);
        uv.push(...atlasUV(style,variant,uStart,0),...atlasUV(style,variant,uEnd,0),
          ...atlasUV(style,variant,uEnd,1),...atlasUV(style,variant,uStart,1));
        if (area>0) indices.push(first,first+2,first+1,first,first+3,first+2);
        else indices.push(first,first+1,first+2,first,first+2,first+3);
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setAttribute('roomLight',new THREE.Uint8BufferAttribute(roomLights,4,true));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  mesh(parent,geometry,material);
}

function blockMaterials(maps,windowNight,bridgeExposure={value:0}) {
  return styles.map(style=>{
    const material=new THREE.MeshStandardMaterial({
      map:maps.facade,emissiveMap:maps.windows,emissive:style.lamp,emissiveIntensity:1.28,
      color:style.color,roughness:.75,side:THREE.DoubleSide,
    });
    material.onBeforeCompile=shader=>{
      shader.uniforms.windowNight=windowNight;
      shader.uniforms.bridgeExposure=bridgeExposure;
      shader.uniforms.interiorMap={value:maps.interiors};
      shader.vertexShader=shader.vertexShader.replace('#include <common>',
        '#include <common>\nattribute vec4 roomLight;\nvarying vec4 room;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nroom=roomLight;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
        '#include <common>\nuniform float windowNight,bridgeExposure;\nvarying vec4 room;\n'+windowColorGLSL+interiorGLSL)
        .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
          totalEmissiveRadiance=northBankWindow(totalEmissiveRadiance,room.y,windowNight)*(room.x*2.);
          vec3 interiors=occupiedWindows(texture2D(interiorMap,vEmissiveMapUv).rgb,room.w);
          totalEmissiveRadiance+=interiors*room.z*3.85*windowNight*(1.-bridgeExposure);
        `);
    };
    return material;
  });
}

function industrialBuilding(block,outline,height,terrain,lockHeads,m,id,use,wallWash) {
  const [cx,cz]=outline.reduce(([x,z],[px,pz])=>[x+px/outline.length,z+pz/outline.length],[0,0]);
  const head=lockHeads.some(([x,z])=>Math.hypot(cx-x,cz-z)<44);
  const base=head?15.68:Math.max(1.7,terrain),h=height||(head?6.3:8.1);
  const random=randomFrom(Math.imul(id,1597334677)),activity=districtLight(cx,cz);
  const occupied=head ? .77 : (use==='industrial' ? .16 : .055)+activity*.24;
  const eaves=outline.map(([x,z])=>[cx+(x-cx)*1.025,cz+(z-cz)*1.025]);
  footprintTop(block,eaves,base+h+.3,m.roof);
  for(let i=0;i<outline.length;i++){
    const a=outline[i],b=outline[(i+1)%outline.length],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    if(length<.5)continue;
    const face=(u,y,k=1)=>[cx+(a[0]+dx*u-cx)*k,base+y,cz+(a[1]+dz*u-cz)*k];
    const nx=(a[0]+b[0])*.5-cx,nz=(a[1]+b[1])*.5-cz;
    const litWall=wallWash&&(-.60*nx-.80*nz)>.24*Math.hypot(nx,nz);
    if(head)grid(block,m.base,1,1,(u,v)=>face(u,THREE.MathUtils.lerp(-base-1,.12,v),1.018));
    grid(block,litWall?wallWash:head?m.headWall:m.wall,1,1,(u,v)=>face(u,v*h),
      litWall?{texture:(_,u,v)=>[u*length,v]}:undefined);
    grid(block,m.roof,1,1,(u,v)=>face(u,h-.14+.44*v,1.025));
    const bays=Math.max(1,Math.round(length/(head?3.9:6.2)));
    const cool=random()<.56;
    const windowChance=litWall ? .21 : occupied;
    for(let j=0;j<bays;j++) {
      const glass=random()<windowChance?(cool&&!litWall?m.coolGlass:m.warmGlass):m.glass;
      grid(block,glass,1,1,(u,v)=>face((j+.12+.76*u)/bays,h*(.49+.29*v),1.006));
    }
  }
}

export function buildAvenueBlocks(parent,mat,maps,records,heightAt,lockHeads,nightWindows=1.12) {
  const windowNight={value:1},materials=blockMaterials(maps,windowNight);
  const satellite=satelliteMaterial(maps,windowNight);
  const roofs=mat('延伸段建筑屋面','#626364',{roughness:.91});
  const industrial={
    base:mat('闸首房下部混凝土台座','#a3a197',{surface:'concrete',roughness:.90,side:THREE.DoubleSide}),
    wall:mat('沿线厂房抹面','#bdbcb1',{side:THREE.DoubleSide,roughness:.88}),
    headWall:mat('闸首值班房受光外墙','#bdbcb1',{side:THREE.DoubleSide,roughness:.88,emissive:'#e3cfa5',emissiveIntensity:.21}),
    roof:mat('厂房灰蓝色檐边','#61717b',{side:THREE.DoubleSide,roughness:.78}),
    glass:mat('生产用房窗带','#65747a',{side:THREE.DoubleSide,roughness:.46}),
    coolGlass:mat('生产用房冷白工作灯','#87969c',{side:THREE.DoubleSide,emissive:'#cee6ed',emissiveIntensity:1.46}),
    warmGlass:mat('生产用房暖白工作灯','#998a76',{side:THREE.DoubleSide,emissive:'#f6c582',emissiveIntensity:1.35}),
  };
  const limestone=mat('中南路口住宅浅色阳台边梁','#b1ada2',{roughness:.77});
  const frontages=avenueFrontages(mat,records);
  const railLights=railSkylineLighting();
  const lockBuildings=lockHeads.length?lockFrontages(mat):null;
  const districts=new Map();
  for(const [id,height,outline,use] of records) {
    if(id===1392915365)continue; // The former quay includes this low rounded building.
    const [x,z]=outline[0];
    const sector=Math.floor(x/760);
    if(!districts.has(sector)) districts.set(sector,group(parent,'沿江建筑街区'));
    const block=districts.get(sector), ground=heightAt(x,z);
    if(lockBuildings?.build(block,id,outline))continue;
    if(['industrial','warehouse','garage','garages','shed'].includes(use)){
      industrialBuilding(block,outline,height,ground,lockHeads,industrial,id,use,lockBuildings?.wallWash(id));
      continue;
    }
    const base=ground-.05;
    if(frontages.build(block,id,outline,base,height))continue;
    const corner=id===1068456154;
    const style=corner?0:id%4;
    const random=randomFrom(id);
    const estimated=x>15000?2+random()*5:3+(random()**2)*19;
    const course=styles[style].course;
    const floors=Math.max(1,Math.round(height?height/course:estimated));
    if(use==='satellite')satelliteWalls(block,outline,base,floors,style,course,styles[style].width,id,satellite);
    else backgroundWalls(block,outline,base,floors,style,Number(id),materials[style],use);
    railLights.include(id,outline,base,base+floors*course,floors);
    footprintTop(block,outline,base+floors*course,roofs);
    if(!corner)continue;
    for(let i=0;i<outline.length;i++) {
      const a=outline[i], b=outline[(i+1)%outline.length];
      const dx=b[0]-a[0], dz=b[1]-a[1], len=Math.hypot(dx,dz);
      if(len<=16)continue;
      const mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2;
      const yaw=-Math.atan2(dz,dx);
      for(let floor=2;floor<=floors;floor+=2) {
        box(block,limestone,mx,base+floor*course,mz,len+.21,.23,.94).rotation.y=yaw;
      }
    }
  }
  for(const block of districts.values()) batchStatic(block);
  const railMaterial=railLights.finish(parent);
  function setDusk(dusk) {
    windowNight.value=1-dusk;
    materials.forEach(m=>m.emissiveIntensity=nightWindows*(1-.85/1.12*dusk));
    industrial.headWall.emissiveIntensity=.21*(1-.91*dusk);
    industrial.coolGlass.emissiveIntensity=1.46*(1-.94*dusk);
    industrial.warmGlass.emissiveIntensity=1.35*(1-.94*dusk);
    if(railMaterial)railMaterial.opacity=1-dusk;
    lockBuildings?.setDusk(dusk);
    frontages.setDusk(dusk);
  }
  return {setDusk,setTime:frontages.setTime};
}

export function buildSkyline(parent,mat,maps,context) {
  const {north,pathY,ground}=context;
  const blocks=group(parent,'滨江后街与远岸楼群');
  const windowNight={value:1},materials=blockMaterials(maps,windowNight,context.skyEvening);
  const mappedFacades=new Map();
  const roofMat=mat('沿江背景屋面','#51565a',{roughness:.88});
  for (const [outline,height,type,id] of data.buildings) {
    const [x,z]=outline.reduce(([a,b],[px,pz])=>[a+px/outline.length,b+pz/outline.length],[0,0]);
    if (replacesFootprint(id)||replacesWujiaFootprint(id)||replacesWalkFootprint(id)) continue;
    const inland=north(x)-z;
    // The blocks around the pavilion mix mid-rises and older low buildings.
    // The taller blocks in this stretch are modeled separately from map and photography.
    const nearPavilion=x>-275 && x<615 && inland<385;
    const districtHeight=waterfrontHeight(id);
    const visibleHeight=districtHeight??(nearPavilion?Math.min(height,31):height);
    const style=districtHeight || (visibleHeight<25 && type!==2) ? 3 : typeByMap[type];
    const floors=Math.max(1,Math.round(visibleHeight/styles[style].course));
    const base=Math.max(pathY+Math.max(0,inland-210)*.013,ground(x,z)+.03);
    const top=base+floors*styles[style].course;
    backgroundWalls(blocks,outline,base,floors,style,Math.floor(x+z+type),materials[style]);
    mappedFacades.set(id,{outline,base,top});
    footprintTop(blocks,outline,top+.022,roofMat);
  }
  batchStatic(blocks,640);
  const facades=facadeMaterials(mat);
  buildRiverfrontTowers(parent,mat,pathY,facades);
  const setDianjunDusk=buildDianjun(parent,mat,facades,ground);
  const setWujiaDusk=buildWujia(parent,mat,facades,{...context,skyPhoto:maps.sky});
  const setWalkBuildingsDusk=buildWalkBuildings(parent,mat,facades,ground,{mappedFacades,windowNight});
  const bankLights=addNorthBankLights(blocks,mappedFacades);
  return (dusk,time,wharfLook)=>{
    windowNight.value=1-dusk;
    bankLights.opacity=1-.91*dusk;
    facades.setDusk(dusk);
    setDianjunDusk(dusk);
    setWujiaDusk(dusk,time,wharfLook);
    setWalkBuildingsDusk(dusk);
    for (const material of materials) material.emissiveIntensity=1.28-dusk*.88;
  };
}
