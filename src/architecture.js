import * as THREE from 'three';
import { avenueFrontages } from './avenue-frontages.js';
import { buildDianjun } from './dianjun.js';
import { facadeMaterials } from './facade-materials.js';
import { batchStatic, box, footprintTop, grid, group, mesh, randomFrom } from './geometry.js';
import { buildRiverfrontTowers } from './riverfront-towers.js';
import { replacesFootprint, waterfrontHeight } from './riverfront-layout.js';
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

function backgroundWalls(parent, poly, base, floors, style, seed, material) {
  const positions = [], indices = [], uv = [], roomLevels = [];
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
        roomLevels.push(roomLevel,roomLevel,roomLevel,roomLevel);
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
  geometry.setAttribute('roomLevel',new THREE.Uint8BufferAttribute(roomLevels,1,true));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  mesh(parent,geometry,material);
}

function blockMaterials(maps) {
  return styles.map(style=>{
    const material=new THREE.MeshStandardMaterial({
      map:maps.facade,emissiveMap:maps.windows,emissive:style.lamp,emissiveIntensity:1.28,
      color:style.color,roughness:.75,side:THREE.DoubleSide,
    });
    material.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <common>',
        '#include <common>\nattribute float roomLevel;\nvarying float occupiedLevel;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\noccupiedLevel=roomLevel*2.0;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
        '#include <common>\nvarying float occupiedLevel;')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=occupiedLevel;');
    };
    return material;
  });
}

function industrialBuilding(block,outline,height,terrain,lockHeads,m) {
  const [cx,cz]=outline.reduce(([x,z],[px,pz])=>[x+px/outline.length,z+pz/outline.length],[0,0]);
  const head=lockHeads.some(([x,z])=>Math.hypot(cx-x,cz-z)<44);
  const base=head?15.68:Math.max(1.7,terrain),h=height||(head?6.3:8.1);
  const eaves=outline.map(([x,z])=>[cx+(x-cx)*1.025,cz+(z-cz)*1.025]);
  footprintTop(block,eaves,base+h+.3,m.roof);
  for(let i=0;i<outline.length;i++){
    const a=outline[i],b=outline[(i+1)%outline.length],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    if(length<.5)continue;
    const face=(u,y,k=1)=>[cx+(a[0]+dx*u-cx)*k,base+y,cz+(a[1]+dz*u-cz)*k];
    if(head)grid(block,m.base,1,1,(u,v)=>face(u,THREE.MathUtils.lerp(-base-1,.12,v),1.018));
    grid(block,m.wall,1,1,(u,v)=>face(u,v*h));
    grid(block,m.roof,1,1,(u,v)=>face(u,h-.14+.44*v,1.025));
    const bays=Math.max(1,Math.round(length/(head?3.9:6.2)));
    for(let j=0;j<bays;j++)grid(block,m.glass,1,1,(u,v)=>face((j+.12+.76*u)/bays,h*(.49+.29*v),1.006));
  }
}

export function buildAvenueBlocks(parent,mat,maps,records,heightAt,lockHeads,nightWindows=1.12) {
  const materials=blockMaterials(maps);
  const roofs=mat('延伸段建筑屋面','#626364',{roughness:.91});
  const industrial={
    base:mat('闸首房下部混凝土台座','#a3a197',{surface:'concrete',roughness:.90,side:THREE.DoubleSide}),
    wall:mat('闸区及沿线厂房抹面','#bdbcb1',{side:THREE.DoubleSide,roughness:.88,emissive:'#b5aa93',emissiveIntensity:.25}),
    roof:mat('厂房灰蓝色檐边','#61717b',{side:THREE.DoubleSide,roughness:.78}),
    glass:mat('生产用房连续窗带','#76858a',{side:THREE.DoubleSide,emissive:'#d5c5a3',emissiveIntensity:.66}),
  };
  const limestone=mat('中南路口住宅浅色阳台边梁','#b1ada2',{roughness:.77});
  const frontages=avenueFrontages(mat);
  const districts=new Map();
  for(const [id,height,outline,use] of records) {
    if(id===1392915365)continue; // The former quay includes this low rounded building.
    const [x,z]=outline[0];
    const sector=Math.floor(x/760);
    if(!districts.has(sector)) districts.set(sector,group(parent,'沿江建筑街区'));
    const block=districts.get(sector), ground=heightAt(x,z);
    if(use==='industrial'){
      industrialBuilding(block,outline,height,ground,lockHeads,industrial);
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
    backgroundWalls(block,outline,base,floors,style,id,materials[style]);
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
  return dusk=>{
    materials.forEach(m=>m.emissiveIntensity=nightWindows*(1-.85/1.12*dusk));
    industrial.wall.emissiveIntensity=.25*(1-.91*dusk);industrial.glass.emissiveIntensity=.66*(1-.86*dusk);
    frontages.setDusk(dusk);
  };
}

export function buildSkyline(parent,mat,maps,context) {
  const {north,pathY,ground}=context;
  const blocks=group(parent,'滨江后街与远岸楼群');
  const materials=blockMaterials(maps);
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
    backgroundWalls(blocks,outline,base,floors,style,Math.floor(x+z+type),materials[style]);
    footprintTop(blocks,outline,base+floors*styles[style].course+.022,roofMat);
  }
  batchStatic(blocks,640);
  const facades=facadeMaterials(mat);
  buildRiverfrontTowers(parent,mat,pathY,facades);
  const setDianjunDusk=buildDianjun(parent,mat,facades,ground);
  const setWujiaDusk=buildWujia(parent,mat,facades,{...context,skyPhoto:maps.sky});
  const setWalkBuildingsDusk=buildWalkBuildings(parent,mat,facades,ground);
  return (dusk,time)=>{
    facades.setDusk(dusk);
    setDianjunDusk(dusk);
    setWujiaDusk(dusk,time);
    setWalkBuildingsDusk(dusk);
    for (const material of materials) material.emissiveIntensity=1.28-dusk*.88;
  };
}
