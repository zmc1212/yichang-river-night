import * as THREE from 'three';
import { buildDianjun } from './dianjun.js';
import { facadeMaterials } from './facade-materials.js';
import { batchStatic, footprintTop, group, mesh, randomFrom } from './geometry.js';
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
  const buildingLevel=.55+random()*.62;
  const tenants=Array.from({length:Math.ceil(floors/3)},()=>.55+random()*.76);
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
        const roomLevel=Math.round(127*buildingLevel*tenants[Math.floor(f/3)]*(.56+.63*random()));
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

export function buildSkyline(parent,mat,maps,context) {
  const {north,pathY,ground}=context;
  const blocks=group(parent,'滨江后街与远岸楼群');
  const materials=styles.map(style=>{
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
  batchStatic(blocks);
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
