import * as THREE from 'three';
import { lampHaloMaterial } from './atmosphere.js';
import { group, instances, mesh, randomFrom } from './geometry.js';
import { buildMojiLighting, mojiLightingGLSL, mojiLightUniforms } from './moji-lighting.js';
import data from './terrain.json';

// The terrain data gives elevations above sea level. The scene measures from the river.
const riverDatum = 45.5;

function readGrid([x,z,step,columns,rows,packed]) {
  const raw = Uint8Array.from(atob(packed),c=>c.charCodeAt(0));
  const heights = new DataView(raw.buffer);
  const read = (i,j)=>heights.getInt16((i+j*columns)*2,true)*.5-riverDatum;
  return {
    contains:(px,pz)=>px>=x && px<=x+step*(columns-1) && pz>=z && pz<=z+step*(rows-1),
    height(px,pz) {
      const u = THREE.MathUtils.clamp((px-x)/step,0,columns-1);
      const v = THREE.MathUtils.clamp((pz-z)/step,0,rows-1);
      const i = Math.min(Math.floor(u),columns-2), j = Math.min(Math.floor(v),rows-2);
      const a = THREE.MathUtils.lerp(read(i,j),read(i+1,j),u-i);
      const b = THREE.MathUtils.lerp(read(i,j+1),read(i+1,j+1),u-i);
      return THREE.MathUtils.lerp(a,b,v-j);
    },
  };
}

const nearby = readGrid(data.near);
const distant = readGrid(data.far);
const elevation = (x,z)=>(nearby.contains(x,z)?nearby:distant).height(x,z);
const smoothstep = THREE.MathUtils.smoothstep;

function southHill(x,z,south) {
  const setback = z-south(x);
  const terrain = Math.max(.25,elevation(x,z));
  return THREE.MathUtils.lerp(-.68,terrain,smoothstep(setback,7,103));
}

function cityTerrain(x,z,{left,max,north,south,pathY}) {
  const offstage = elevation(x,z);
  const route = smoothstep(x,left-520,left+16)*(1-smoothstep(x,max-16,max+570));
  if (route===0) return offstage;
  if (z>=south(x)) return THREE.MathUtils.lerp(offstage,southHill(x,z,south),route);
  if (z>north(x)) return THREE.MathUtils.lerp(offstage,-2.4,route);
  const inland = north(x)-z;
  const foundation = pathY-1.65+Math.max(0,inland-210)*.013;
  const raisedGround = Math.min(foundation,offstage);
  const graded = THREE.MathUtils.lerp(raisedGround,offstage,smoothstep(inland,460,1440));
  const ground = THREE.MathUtils.lerp(-1.4,graded,smoothstep(inland,50,176));
  return THREE.MathUtils.lerp(offstage,ground,route);
}

function samples(sections) {
  const values = [];
  for (const [start,end,step] of sections) {
    for (let i=start;i<end;i+=step) values.push(i);
  }
  values.push(sections.at(-1)[1]);
  return values;
}

function gridInterval(samples,value) {
  let left=0, right=samples.length-1;
  while(right-left>1) {
    const middle=(left+right)>>1;
    if(value<samples[middle]) right=middle;
    else left=middle;
  }
  return left;
}

function landMesh(parent,material,context) {
  const xs = samples([[-12100,-1800,145],[-1800,5160,36],[5160,12500,145]]);
  const zs = samples([[-10900,-3100,145],[-3100,4300,36],[4300,11600,145]]);
  const positions = [], indices = [];
  for (const [j,z] of zs.entries()) {
    for (const [i,x] of xs.entries()) {
      positions.push(x,cityTerrain(x,z,context),z);
      if (!i || !j) continue;
      const n = i+j*xs.length;
      indices.push(n-xs.length-1,n-1,n-xs.length,n-xs.length,n-1,n);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const surface=mesh(parent,geometry,material);

  // Keep plants, trails and buildings on the triangles the browser actually draws.
  const height = (i,j)=>positions[(i+j*xs.length)*3+1];
  const ground=(x,z)=>{
    const i=gridInterval(xs,x), j=gridInterval(zs,z);
    const u=THREE.MathUtils.clamp((x-xs[i])/(xs[i+1]-xs[i]),0,1);
    const v=THREE.MathUtils.clamp((z-zs[j])/(zs[j+1]-zs[j]),0,1);
    const b=height(i+1,j), c=height(i,j+1);
    if(u+v<=1) return height(i,j)*(1-u-v)+b*u+c*v;
    return b*(1-v)+c*(1-u)+height(i+1,j+1)*(u+v-1);
  };
  return {ground,surface};
}

function hillsideMaterial(lighting) {
  const material = new THREE.MeshStandardMaterial({color:'#6b7461',roughness:.96});
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,lighting);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 hillside;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nhillside=position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      varying vec3 hillside;
      ${mojiLightingGLSL}
      float groundHash(vec2 p) {
        vec3 q=fract(vec3(p.xyx)*.1031);
        q+=dot(q,q.yzx+19.17);
        return fract((q.x+q.y)*q.z);
      }
      float groves(vec2 p) {
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(groundHash(i),groundHash(i+vec2(1.,0.)),f.x),
          mix(groundHash(i+vec2(0.,1.)),groundHash(i+1.),f.x),f.y);
      }
    `).replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      vec2 xy = hillside.xz;
      float open = groves(xy*.008);
      float thickets = groves(xy*.032+5.2);
      float size = max(length(dFdx(xy)),length(dFdy(xy)));
      float crowns = mix(groves(xy*.23+vec2(thickets,open)*2.),.48,smoothstep(1.7,6.5,size));
      float woodland = .40+.27*open+.20*thickets+.27*crowns;
      vec3 forest = mix(vec3(.36,.49,.40),vec3(.67,.66,.45),thickets*.58+open*.42);
      diffuseColor.rgb *= forest * woodland;

      float local=groves(xy*.092+thickets*2.7);
      float towardBank=max(.0,-inverseTransformDirection(normal,viewMatrix).z);
      float shade=(.072+.16*thickets+.17*local*crowns)*(.87+.13*towardBank);
      vec2 hillLight=mojiLight(hillside);
      totalEmissiveRadiance+=mojiColor(hillside,open,hillLight.g)*hillLight.r*shade;
    `);
  };
  return material;
}

function southTrail(parent,south,ground,night) {
  const positions=[], indices=[], lightField=[], lights=[], posts=[], halos=[];
  const distance = x=>27+10*Math.sin(x*.0064)+5*Math.sin(x*.015);
  for(let step=0;step<=840;step++) {
    const i=step/4;
    const x=1010+i*7.3;
    const z=south(x)+distance(x);
    for(const delta of [-1.65,1.65]) {
      positions.push(x,ground(x,z+delta)+.16,z+delta);
      const phase=i%6;
      const along=Math.min(Math.abs(phase-1),Math.abs(phase-3),7-phase)*7.3;
      lightField.push(Math.exp(-.5*(along/3.15)**2)*(delta<0?.92:.47));
    }
    if(step) {
      const n=step*2;
      indices.push(n-2,n-1,n,n,n-1,n+1);
    }
    if(i%6===1 || i%6===3) {
      const y=ground(x,z-1.42);
      posts.push({pos:[x,y+1.15,z-1.42],scale:[.09,2.3,.09]});
      lights.push({pos:[x+.05,y+2.28,z-1.53],scale:[.23,.13,.32],
        color:new THREE.Color(i%7===1?'#eef0c8':'#ffce97').multiplyScalar(2.30)});
      halos.push({pos:[x+.05,y+2.23,z-1.73],scale:[4.6,3.7,1],color:lights.at(-1).color});
    }
  }
  const path=new THREE.BufferGeometry();
  path.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  path.setAttribute('illumination',new THREE.Float32BufferAttribute(lightField,1));
  path.setIndex(indices);
  path.computeVertexNormals();
  const paving=new THREE.MeshStandardMaterial({color:'#575752',roughness:.91});
  paving.onBeforeCompile=shader=>{
    shader.uniforms.trailNight=night;
    shader.vertexShader=shader.vertexShader.replace('#include <common>',
      '#include <common>\nattribute float illumination;\nvarying float trailLight;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\ntrailLight=illumination;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
      '#include <common>\nuniform float trailNight;\nvarying float trailLight;')
      .replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.46,.255,.095)*trailLight*trailNight;');
  };
  mesh(parent,path,paving);
  const pole=new THREE.CylinderGeometry(.46,1,1,7);
  instances(parent,pole,new THREE.MeshStandardMaterial({color:'#373b37',roughness:.78}),posts);
  instances(parent,new THREE.BoxGeometry(),new THREE.MeshBasicMaterial({color:'#ffffff'}),lights);
  const glow=instances(parent,new THREE.PlaneGeometry(),lampHaloMaterial(night),halos);
  glow.name='磨基山临水步道灯晕';
  glow.renderOrder=3;
}

export function buildTerrain(parent,context) {
  const terrain = group(parent,'磨基山与长江两岸高程');
  const mojiLighting=mojiLightUniforms();
  const {ground,surface}=landMesh(terrain,hillsideMaterial(mojiLighting),context);
  southTrail(terrain,context.south,ground,mojiLighting.mojiNight);
  buildMojiLighting(terrain,context.south,ground,mojiLighting);

  // A few lights at the feet of the slopes follow the terrain rather than floating at one height.
  const random = randomFrom(29171);
  const lamps = [];
  for(let i=0;i<146;i++) {
    const x = 340+random()*3280;
    const z = context.south(x)+20+random()*460;
    if(Math.sin(x*.011+z*.039)+random()*.75<-.10) continue;
    const color = new THREE.Color(i%5===0?'#f0c186':i%3===0?'#76aaa2':'#468281');
    const brightness=.92+random()*1.8;
    if(x<1100||x>2540) lamps.push({pos:[x,ground(x,z)+.6,z],scale:[.36,.54,.36],
      color:color.multiplyScalar(brightness)});
  }
  instances(terrain,new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:'#fff'}),lamps);
  return {ground,surface,mojiLighting,setTerrainDusk(dusk,time,mojiColors) {
    mojiLighting.mojiNight.value=1-.90*dusk;
    mojiLighting.mojiClock.value=time;
    if(mojiColors) mojiLighting.mojiColors.value.copy(mojiColors);
    else mojiLighting.mojiColors.value.set(0,0,0);
  }};
}
