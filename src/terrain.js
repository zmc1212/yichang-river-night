import * as THREE from 'three';
import { group, instances, mesh, randomFrom } from './geometry.js';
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
  mesh(parent,geometry,material);

  // Keep plants, trails and buildings on the triangles the browser actually draws.
  const height = (i,j)=>positions[(i+j*xs.length)*3+1];
  return (x,z)=>{
    const i=gridInterval(xs,x), j=gridInterval(zs,z);
    const u=THREE.MathUtils.clamp((x-xs[i])/(xs[i+1]-xs[i]),0,1);
    const v=THREE.MathUtils.clamp((z-zs[j])/(zs[j+1]-zs[j]),0,1);
    const b=height(i+1,j), c=height(i,j+1);
    if(u+v<=1) return height(i,j)*(1-u-v)+b*u+c*v;
    return b*(1-v)+c*(1-u)+height(i+1,j+1)*(u+v-1);
  };
}

function hillsideMaterial(night) {
  const material = new THREE.MeshStandardMaterial({color:'#6b7461',roughness:.96});
  material.onBeforeCompile = shader => {
    shader.uniforms.mojiNight = night;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 hillside;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nhillside=position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      varying vec3 hillside;
      uniform float mojiNight;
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

      vec2 p = (xy-vec2(1770.,949.))/vec2(318.,152.);
      vec2 q = (xy-vec2(2140.,856.))/vec2(208.,160.);
      vec2 b = (xy-vec2(1492.,1020.))/vec2(155.,214.);
      float key = exp(-dot(p,p))*(.30+.70*thickets);
      float fill = exp(-dot(q,q))*(.41+.59*open);
      float back = exp(-dot(b,b));
      totalEmissiveRadiance += (vec3(.034,.085,.041)*key + vec3(.017,.058,.061)*fill
        + vec3(.037,.027,.006)*back)*(.39+.61*crowns)*mojiNight;

      vec2 summit = (xy-vec2(2119.,733.))/vec2(212.,125.);
      vec2 lower = (xy-vec2(2346.,669.))/vec2(185.,108.);
      float hillsideWash = max(exp(-dot(summit,summit)), .84*exp(-dot(lower,lower)));
      vec2 cells = xy/7.8;
      vec2 lot = floor(cells);
      vec2 offset = vec2(groundHash(lot+4.5),groundHash(lot+13.1))*.58+.21;
      float local = 1.-smoothstep(.12,.42,length(fract(cells)-offset));
      float inGrove = smoothstep(.30,.73,groundHash(lot+31.2))*(.3+.7*thickets);
      vec3 lampTint = mix(vec3(.067,.040,.016),vec3(.026,.047,.041),open*.73);
      totalEmissiveRadiance += mojiNight*hillsideWash*lampTint*(.37+local*inGrove*2.15);
    `);
  };
  return material;
}

function southTrail(parent,south,ground) {
  const positions=[], indices=[], lights=[], posts=[];
  const distance = x=>27+10*Math.sin(x*.0064)+5*Math.sin(x*.015);
  for(let i=0;i<=210;i++) {
    const x=1010+i*7.3;
    const z=south(x)+distance(x);
    for(const delta of [-1.65,1.65]) positions.push(x,ground(x,z+delta)+.16,z+delta);
    if(i) {
      const n=i*2;
      indices.push(n-2,n-1,n,n,n-1,n+1);
    }
    if(i%6===1 || i%6===3) {
      const y=ground(x,z-1.42);
      posts.push({pos:[x,y+1.15,z-1.42],scale:[.09,2.3,.09]});
      lights.push({pos:[x+.05,y+2.28,z-1.53],scale:[.23,.13,.32],
        color:new THREE.Color(i%7===1?'#eef0c8':'#ffce97').multiplyScalar(2.30)});
    }
  }
  const path=new THREE.BufferGeometry();
  path.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  path.setIndex(indices);
  path.computeVertexNormals();
  mesh(parent,path,new THREE.MeshStandardMaterial({color:'#575752',roughness:.91}));
  const pole=new THREE.CylinderGeometry(.46,1,1,7);
  instances(parent,pole,new THREE.MeshStandardMaterial({color:'#373b37',roughness:.78}),posts);
  instances(parent,new THREE.BoxGeometry(),new THREE.MeshBasicMaterial({color:'#ffffff'}),lights);
}

export function buildTerrain(parent,context) {
  const terrain = group(parent,'磨基山与长江两岸高程');
  const night={value:1};
  const ground=landMesh(terrain,hillsideMaterial(night),context);
  southTrail(terrain,context.south,ground);

  // A few lights at the feet of the slopes follow the terrain rather than floating at one height.
  const random = randomFrom(29171);
  const lamps = [];
  for(let i=0;i<146;i++) {
    const x = 340+random()*3280;
    const z = context.south(x)+20+random()*460;
    if(Math.sin(x*.011+z*.039)+random()*.75<-.10) continue;
    const color = new THREE.Color(i%5===0?'#f0c186':i%3===0?'#76aaa2':'#468281');
    lamps.push({pos:[x,ground(x,z)+.6,z],scale:[.36,.54,.36],
      color:color.multiplyScalar(.92+random()*1.8)});
  }
  instances(terrain,new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:'#fff'}),lamps);
  return {ground,setTerrainDusk:dusk=>{night.value=1-.81*dusk;}};
}
