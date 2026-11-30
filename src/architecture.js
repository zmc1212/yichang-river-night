import * as THREE from 'three';
import { buildDianjun } from './dianjun.js';
import { facadeMaterials } from './facade-materials.js';
import { batchStatic, box, footprintTop, grid, group, mesh, randomFrom, texture } from './geometry.js';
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

export function buildAvenueBlocks(parent,mat,maps,records,heightAt,lockHeads) {
  const materials=blockMaterials(maps);
  const roofs=mat('延伸段建筑屋面','#626364',{roughness:.91});
  const industrial={
    base:mat('闸首房下部混凝土台座','#a3a197',{surface:'concrete',roughness:.90,side:THREE.DoubleSide}),
    wall:mat('闸区及沿线厂房抹面','#bdbcb1',{side:THREE.DoubleSide,roughness:.88,emissive:'#b5aa93',emissiveIntensity:.25}),
    roof:mat('厂房灰蓝色檐边','#61717b',{side:THREE.DoubleSide,roughness:.78}),
    glass:mat('生产用房连续窗带','#76858a',{side:THREE.DoubleSide,emissive:'#d5c5a3',emissiveIntensity:.66}),
  };
  const limestone=mat('宜港对岸住宅浅色阳台边梁','#b1ada2',{roughness:.77});
  const railing=mat('宜港住宅阳台蓝灰玻璃','#566d76',{roughness:.29,metalness:.32});
  const mullion=mat('宜港弧楼竖梃','#8397a1',{roughness:.44,metalness:.45});
  const frame=mat('中南路办公楼深银色幕墙框','#6c7c86',{roughness:.47,metalness:.42});
  const soffit=mat('中南路裙房檐下暖光','#dbcaac',{emissive:'#eaba79',emissiveIntensity:1.24});
  const crown=mat('中南路楼顶细灯带','#cbd6df',{emissive:'#b2cfdd',emissiveIntensity:.93});
  const roomLevels=[.90,.75,.43];
  const officeRooms=[['#d4c3aa','#e7cfac'],['#bac7cf','#ccdadd'],['#929fa5','#b9ccd0']].map(([color,emissive],i)=>{
    const interior=texture(128,112,(c,w,h)=>{
      const gradient=c.createLinearGradient(0,0,w*.15,h);
      gradient.addColorStop(0,'#574c40');gradient.addColorStop(.19,'#d8d4c5');
      gradient.addColorStop(.53,'#aca89d');gradient.addColorStop(1,'#454a48');
      c.fillStyle=gradient;c.fillRect(0,0,w,h);
      c.fillStyle='#eae9d9';c.fillRect(17+i*13,19,41,3);
      c.fillStyle='#696b67';c.fillRect(73,54,23,18);c.fillRect(65,73,49,3);
      c.fillStyle='#414949';c.fillRect(13+i*11,71,14,18);
      if(i!==0)for(let y=8;y<38+i*10;y+=5){c.fillStyle='rgba(74,80,81,.48)';c.fillRect(0,y,w,2);}
      c.fillStyle='#464e4e';c.fillRect(0,0,4,h);c.fillRect(w-4,0,4,h);c.fillRect(0,h-7,w,7);
    });
    return mat('中南路受光办公室'+i,color,{map:interior,emissiveMap:interior,emissive,emissiveIntensity:roomLevels[i],roughness:.49});
  });
  const offices=[1070102859,1391849059,1070102858];
  const districts=new Map();
  for(const [id,height,outline,use] of records) {
    if(id===1392915365)continue; // The low rounded building is modelled together with the former quay.
    const [x,z]=outline[0];
    const sector=Math.floor(x/760);
    if(!districts.has(sector)) districts.set(sector,group(parent,'沿江建筑街区'));
    const block=districts.get(sector),curved=id===1391849039;
    if(use==='industrial'){
      industrialBuilding(block,outline,height,heightAt(x,z),lockHeads,industrial);
      continue;
    }
    const frontage=id>=1391849040&&id<=1391849045;
    const office=offices.indexOf(id),corner=id===1068456154;
    const style=curved||office>=0?2:frontage||corner?0:id%4;
    const random=randomFrom(id);
    const estimated=x>15000?2+random()*5:3+(random()**2)*19;
    const floors=Math.max(1,Math.round(height?height/styles[style].course:estimated));
    const base=heightAt(x,z)-.05;
    backgroundWalls(block,outline,base,floors,style,id,materials[style]);
    footprintTop(block,outline,base+floors*styles[style].course,roofs);
    if(office>=0||corner){
      const top=base+floors*styles[style].course;
      const [cx,cz]=outline.reduce(([sx,sz],[px,pz])=>[sx+px/outline.length,sz+pz/outline.length],[0,0]);
      for(let i=0;i<outline.length;i++){
        const a=outline[i],b=outline[(i+1)%outline.length];
        const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),yaw=-Math.atan2(dz,dx);
        const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
        const stripe=(material,y,h,depth,length=len+.21)=>{
          box(block,material,mx,y,mz,length,h,depth).rotation.y=yaw;
        };
        if(office>=0){
          const bays=Math.max(2,Math.round(len/(office===2?5.7:4.1)));
          for(let j=0;j<bays;j++){
            const u=j/bays;
            box(block,frame,a[0]+dx*u,(base+top)*.5,a[1]+dz*u,j===0?.47:.19,top-base,j===0?.47:.19);
          }
          for(let f=3;f<floors;f+=office===1?4:6)stripe(frame,base+f*styles[style].course,.36,.73);
          stripe(frame,top+.34,.72,.85);
          if(mz>=cz)stripe(office===1?soffit:crown,top+.59,.105,.93,len-.55);
          if(mz>cz){
            // Group panes by tenant; darker storeys interrupt the reflected bands in the water.
            const nx=(mx-cx)/Math.hypot(mx-cx,mz-cz),nz=(mz-cz)/Math.hypot(mx-cx,mz-cz);
            const panes=Math.max(4,Math.round(len/2.16));
            for(let f=2;f<floors;f++){
              const occupancy=(f+office)%7===2?.66:random()*.43;
              let room=0;
              for(let j=0;j<panes;j++){
                if(j===0||random()<.46)room=random()<occupancy?1+Math.floor(random()*3):0;
                if(!room)continue;
                const u=(j+.5)/panes,y=base+f*styles[style].course+1.63;
                const slat=box(block,officeRooms[room-1],a[0]+dx*u+nx*.29,y,a[1]+dz*u+nz*.29,
                  len/panes-.26,1.44+.49*random(),.085);
                slat.rotation.y=yaw;
              }
            }
            const canopy=box(block,frame,mx,base+5.65,mz+1.15,len*.89,.37,2.9);canopy.rotation.y=yaw;
            const eave=box(block,soffit,mx,base+5.49,mz+2.54,len*.86,.097,.19);eave.rotation.y=yaw;
          }
        }else if(len>16){
          for(let f=2;f<=floors;f+=2)stripe(limestone,base+f*styles[style].course,.23,.94);
        }
      }
      if(office>=0){
        const width=office===2?18.5:11.4;
        const penthouse=box(block,frame,cx,top+1.93,cz,width,3.63,7.7);penthouse.rotation.y=.12;
        for(let j=0;j<4;j++)box(block,limestone,cx,top+.73+j*.68,cz+3.87,width-.38,.12,.14).rotation.y=.12;
      }
    }
    if(frontage||curved)for(let i=0;i<outline.length;i++){
      const [ax,az]=outline[i],[bx,bz]=outline[(i+1)%outline.length];
      const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),theta=-Math.atan2(dz,dx);
      const midX=(ax+bx)*.5,midZ=(az+bz)*.5,top=base+floors*styles[style].course;
      if(curved){
        for(let j=0;j<Math.ceil(len/2.7);j++){
          const u=j/Math.ceil(len/2.7);
          box(block,mullion,ax+dx*u,(base+top)*.5,az+dz*u,.14,top-base,.14);
        }
      }
      if(!curved&&len<18)continue;
      for(let f=curved?4:2;f<=floors;f+=curved?4:1){
        const level=base+f*styles[style].course,slab=box(block,curved?mullion:limestone,midX,level,midZ,
          len+.22,curved?.22:.28,curved?.27:1.62);
        slab.rotation.y=theta;
        if(frontage){
          const glass=box(block,railing,midX,level+.56,midZ,len-.42,.87,1.26);
          glass.rotation.y=theta;
        }
      }
    }
  }
  for(const block of districts.values()) batchStatic(block);
  return dusk=>{
    materials.forEach(m=>m.emissiveIntensity=1.12-.85*dusk);
    industrial.wall.emissiveIntensity=.25*(1-.91*dusk);industrial.glass.emissiveIntensity=.66*(1-.86*dusk);
    soffit.emissiveIntensity=1.24-.95*dusk;crown.emissiveIntensity=.93-.76*dusk;
    officeRooms.forEach((m,i)=>m.emissiveIntensity=roomLevels[i]*(1-.83*dusk));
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
