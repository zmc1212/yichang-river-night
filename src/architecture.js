import * as THREE from 'three';
import { batchStatic, beam, box, group, mesh } from './geometry.js';
import data from './map.json';

const styles = [
  {course:3.16, width:25, color:'#c0ae99', lp:[[.223,.491],[.545,.806]]},
  {course:3.20, width:26, color:'#b2a69b', lp:[[.204,.453],[.562,.700]]},
  {course:3.88, width:27, color:'#a0bacd', lp:[]},
  {course:3.03, width:24, color:'#ada293', lp:[[.150,.355],[.675,.866]]},
];

function mix(a, b, u) {
  return [THREE.MathUtils.lerp(a[0], b[0], u), THREE.MathUtils.lerp(a[1], b[1], u)];
}

function atlasUV(family, row, u, v) {
  return [
    (family % 2 * 640 + 3 + 634 * u) / 1280,
    1 - ((Math.floor(family/2)*8 + row) * 88 + 4 + 80 * (1-v)) / 1408,
  ];
}

function prism(parent, outline, y, height, material) {
  const shape = new THREE.Shape(outline.map(([x,z]) => new THREE.Vector2(x,-z)));
  const geometry = new THREE.ExtrudeGeometry(shape, {depth:height, bevelEnabled:false, curveSegments:1});
  geometry.rotateX(-Math.PI/2);
  return mesh(parent, geometry, material, 0, y, 0);
}

function lid(parent, outline, y, material) {
  const shape = new THREE.Shape(outline.map(([x,z]) => new THREE.Vector2(x,-z)));
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.rotateX(-Math.PI/2);
  return mesh(parent, geometry, material, 0, y, 0);
}

function perimeter(parent, points, y, material, width, depth=width) {
  for (let i=0;i<points.length;i++) {
    const a = points[i], b = points[(i+1)%points.length];
    beam(parent,material,[a[0],y,a[1]],[b[0],y,b[1]],width,depth);
  }
}

function wallTexture(materials, parent, poly, floor, floors, style, seed, details) {
  const positions=[], indices=[], uv=[];
  const {course,width,lp}=styles[style];
  const area=poly.reduce((sum,a,i)=>{
    const b=poly[(i+1)%poly.length];
    return sum+a[0]*b[1]-b[0]*a[1];
  },0);
  for (let i=0;i<poly.length;i++) {
    const a=poly[i], b=poly[(i+1)%poly.length];
    const dx=b[0]-a[0], dz=b[1]-a[1], length=Math.hypot(dx,dz);
    if (length<.05) continue;
    const outward=Math.sign(area)/length;
    const nx=dz*outward, nz=-dx*outward;
    const sections=Math.max(1,Math.round(length/width));
    for (let section=0;section<sections;section++) {
      const start=mix(a,b,section/sections), end=mix(a,b,(section+1)/sections);
      const repeatThreshold=Math.min(.97,length/sections/width);
      const gutter=Math.max(.014,(1-repeatThreshold)*.47);
      for (let f=0;f<floors;f++) {
        const lower=floor+f*course, upper=lower+course;
        const variant=(Math.imul(f+4,Math.imul(f+8,31)) + seed + i*5 + section*13) & 7;
        const reversed=style!==2&&((Math.imul(f+seed,317)>>>3)+i+section)%3===0;
        const uStart=reversed?1-gutter:gutter, uEnd=reversed?gutter:1-gutter;
        const first=positions.length/3;
        positions.push(start[0],lower,start[1],end[0],lower,end[1],end[0],upper,end[1],start[0],upper,start[1]);
        uv.push(...atlasUV(style,variant,uStart,0),...atlasUV(style,variant,uEnd,0),
          ...atlasUV(style,variant,uEnd,1),...atlasUV(style,variant,uStart,1));
        if (area>0) indices.push(first,first+2,first+1,first,first+3,first+2);
        else indices.push(first,first+1,first+2,first,first+2,first+3);

        if (!details || length/sections<12) continue;
        if (style===2) {
          const y=lower+.13;
          beam(parent,materials.spandrel,[start[0]+nx*.06,y,start[1]+nz*.06],
            [end[0]+nx*.06,y,end[1]+nz*.06],.095,.12);
          continue;
        }
        for (const [u0,u1] of lp) {
          const r0=THREE.MathUtils.clamp(((reversed?1-u1:u0)-gutter)/(1-2*gutter),0,1);
          const r1=THREE.MathUtils.clamp(((reversed?1-u0:u1)-gutter)/(1-2*gutter),0,1);
          if (r1-r0<.09) continue;
          const p=mix(start,end,r0), q=mix(start,end,r1);
          const depth=style===3?.52:.94;
          const p1=[p[0]+nx*depth,p[1]+nz*depth], q1=[q[0]+nx*depth,q[1]+nz*depth];
          const y=lower+.14;
          prism(parent,[p,q,q1,p1],y-.085,.15,materials.slab);
          beam(parent,materials.rail,[p1[0],y+.87,p1[1]],[q1[0],y+.87,q1[1]],.055);
          for (let post=0;post<=3;post++) {
            const [x,z]=mix(p1,q1,post/3);
            box(parent,materials.rail,x,y+.446,z,.046,.84,.046);
          }
        }
      }
      if (details && style<2) {
        for (const percent of [.074,.492,.929]) {
          const [x,z]=mix(start,end,percent);
          beam(parent,materials.pier,[x+nx*.065,floor,z+nz*.065],
            [x+nx*.065,floor+floors*course,z+nz*.065],.205,.27);
        }
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  mesh(parent,geometry,materials.walls[style]);
  return floor+floors*course;
}

function towerBox(x,z,w,d,yaw) {
  const cs=Math.cos(yaw), sn=Math.sin(yaw);
  return (u,v)=>[x+u*w*cs+v*d*sn,z-u*w*sn+v*d*cs];
}

function litCanopy(parent, transformer, y, options) {
  const {materials,mat,variant}=options;
  const polygon=[transformer(-.50,.31),transformer(.50,.31),transformer(.50,.62),transformer(-.50,.62)];
  prism(parent,polygon,y+4.08,.26,materials.slab);
  prism(parent,polygon.map(([x,z],i)=>i<2?[x,z+.22]:[x,z-.22]),y+3.86,.15,materials.rail);
  const led=mat('底层玻璃内暖光','#d2a875',{emissive:'#e7ab67', emissiveIntensity:.67});
  for(let i=0;i<7;i++){
    const u=(i+.5)/7-.5;
    const [x,z]=transformer(u,.43);
    box(parent,variant===2&&i%3===0?materials.glass:led,x,y+2.25,z,2.18,2.48,.13);
    box(parent,materials.rail,x+1.35,y+2.18,z-.02,.13,3.72,.24);
  }
  const a=polygon[2], b=polygon[3];
  beam(parent,mat('底层门廊灯','#f1c68a',{emissive:'#ffb877',emissiveIntensity:2.6}),
    [a[0],y+4.04,a[1]],[b[0],y+4.04,b[1]],.072);
}

function glassTower(parent, t, base, materials, mat) {
  // The concave crown and tightly spaced blue media ribs are visible behind the pavilion.
  const outline = [[-.5,-.5],[.5,-.5],[.5,.47],[.34,.50],
    [.17,.52],[0,.532],[-.17,.52],[-.34,.50],[-.5,.47]].map(([u,v])=>t(u,v));
  const top=wallTexture(materials,parent,outline,base+3.6,23,2,322,false);
  const ridge=mat('玻璃楼冠铝板','#253847',{roughness:.46,metalness:.35});
  const media=mat('蓝色幕墙媒体灯','#74bdcc',{emissive:'#54bded',emissiveIntensity:2.20});
  const dimMedia=mat('蓝色幕墙背景线','#5694ab',{emissive:'#2b76ad',emissiveIntensity:.57});
  const frontTop=u=>top+.35+4.8*Math.pow(u*2,2);
  prism(parent,outline,base,3.7,materials.plinth);
  lid(parent,outline,top+.3,ridge);
  for(let i=0;i<=32;i++){
    const u=i/32-.5, bulge=.474+.058*(1-4*u*u);
    const [x,z]=t(u,bulge+.006);
    const a=[x,base+6.1,z];
    const b=[x,frontTop(u),z];
    beam(parent,i%3===0?media:dimMedia,a,b,.072,.088);
    if(i<32){
      const next=u+1/32;
      const [x1,z1]=t(next,.481+.058*(1-4*next*next));
      beam(parent,ridge,b,[x1,frontTop(next),z1],.44,.58);
    }
  }
  for(let floor=1;floor<24;floor++){
    const a=t(.503,-.47), b=t(.503,.47), y=base+3.6+floor*styles[2].course;
    beam(parent,floor%4===0?media:dimMedia,[a[0],y,a[1]],[b[0],y,b[1]],.054,.10);
  }
  litCanopy(parent,t,base,{materials,mat,variant:2});
}

export function buildSkyline(parent, mat, maps, {north, pathY}) {
  const city=group(parent,'沿江城市住宅和沿街立面');
  const materials={
    walls:styles.map(style=>new THREE.MeshStandardMaterial({
      map:maps.facade, emissiveMap:maps.windows, emissive:'#fff0cf', emissiveIntensity:1.93,
      color:style.color, roughness:.67, side:THREE.DoubleSide,
    })),
    slab:mat('悬挑阳台与楼板边','#ad9e8a',{roughness:.83}),
    rail:mat('深色铝合金窗框和栏杆','#3a4249',{roughness:.57,metalness:.32}),
    pier:mat('住宅竖向石材分缝','#918377',{roughness:.82}),
    roof:mat('沿江楼群屋面','#424750',{roughness:.89}),
    plinth:mat('沿街石材裙房','#77736c',{surface:'ashlar',roughness:.86}),
    glass:mat('沿街蓝灰玻璃','#344b53',{roughness:.34,metalness:.20}),
    spandrel:mat('玻璃楼面间包板','#5d6973',{roughness:.58,metalness:.27}),
  };
  const crown=[
    mat('暖色建筑顶部洗亮','#e4b678',{emissive:'#ffc181',emissiveIntensity:2.20}),
    mat('冷白建筑顶部轮廓灯','#b1cbd5',{emissive:'#a4d5eb',emissiveIntensity:1.98}),
    mat('暗金建筑顶部轮廓灯','#c69866',{emissive:'#fbb479',emissiveIntensity:.98}),
  ];
  const waterfront=[
    [-192,-139,32,34,78,1,.11],[-143,-152,28,25,90,0,-.19],[-107,-124,35,24,111,1,-.31],
    [-60,-167,32,30,90,1,-.17],[-46,-92,22,23,62,3,-.19],[28,-109,37,30,96,2,-.18],
    [76,-135,35,30,119,0,-.16],[121,-125,32,31,103,1,-.08],[171,-145,33,31,75,3,-.24],
    [218,-112,34,28,82,0,-.21],[267,-129,29,28,104,1,-.13],[316,-119,35,33,115,1,-.08],
    [370,-104,27,27,90,0,-.11],
  ];
  const typeByMap=[0,1,1,3,0,3,2];
  for (const [outline,height,type] of data.buildings) {
    const [x,z]=outline.reduce(([a,b],[px,pz])=>[a+px/outline.length,b+pz/outline.length],[0,0]);
    if (waterfront.some(row=>Math.abs(x-row[0])<row[2]*.64&&Math.abs(z-row[1])<row[3]*.70)) continue;
    const style=height<25&&type!==2?3:typeByMap[type];
    const base=pathY+Math.max(0,north(x)-z-210)*.013;
    const top=wallTexture(materials,city,outline,base,Math.max(1,Math.round(height/styles[style].course)),style,Math.floor(x+z+type),false);
    lid(city,outline,top+.022,materials.roof);
    if(height>45 && (Math.floor(x+z)&7)<3){
      const crownOutline=outline.map(([a,b])=>[THREE.MathUtils.lerp(x,a,.82),THREE.MathUtils.lerp(z,b,.82)]);
      prism(city,crownOutline,top,1.06,materials.plinth);
      perimeter(city,crownOutline,top+.63,crown[type%3],.16);
    }
  }
  for (const [i,[x,z,w,d,h,style,yaw]] of waterfront.entries()) {
    const t=towerBox(x,z,w,d,yaw);
    if (style===2) {
      glassTower(city,t,pathY,materials,mat);
      continue;
    }
    const rect=(u,v)=>[t(-u,-v),t(u,-v),t(u,v),t(-u,v)];
    const outline=style===0?[t(-.5,-.5),t(.5,-.5),t(.5,.41),t(.38,.5),t(-.38,.5),t(-.5,.41)]:rect(.5,.5);
    const courses=Math.round(h/styles[style].course);
    const setback=i%4===0?3:i%3===1?2:0;
    prism(city,rect(.525,.526),pathY,2.9,materials.plinth);
    let top=wallTexture(materials,city,outline,pathY+2.9,courses-setback,style,i*415,true);
    if(setback) {
      lid(city,outline,top+.05,materials.roof);
      perimeter(city,outline,top+.12,crown[(i+1)%3],.15);
      top=wallTexture(materials,city,rect(.405,.392),top,setback,style,i*415+17,true);
    }
    const crest=setback?rect(.417,.406):outline;
    prism(city,crest,top,.63,materials.plinth);
    perimeter(city,crest,top+.65,crown[i%3],.155,.29);
    const [wx,wz]=t(-.12,-.13);
    box(city,materials.plinth,wx,top+1.65,wz,w*.32,2.9,d*.29).rotation.y=yaw;
    if(i%4===0) {
      perimeter(city,rect(.18,.17),top+2.95,crown[(i+1)%3],.103,.16);
      box(city,materials.rail,wx,top+4.7,wz,.082,3.48,.082);
    }
    if (i>2&&i<12) litCanopy(city,t,pathY,{materials,mat,variant:style});
  }
  batchStatic(city);
}
