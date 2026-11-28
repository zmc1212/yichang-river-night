import * as THREE from 'three';
import { buildSkyline } from './architecture.js';
import { batchStatic, beam, box, cylinder, group, instances, mesh, randomFrom, texture, tube } from './geometry.js';
import { buildVegetation } from './vegetation.js';
import map from './map.json';

const left = map.north[0][0];
const step = map.north[1][0] - left;
const max = map.north.at(-1)[0];

function bank(line, x) {
  const sample = (THREE.MathUtils.clamp(x, left, max - .001) - left) / step;
  const index = Math.floor(sample);
  return THREE.MathUtils.lerp(line[index][1], line[index + 1][1], sample - index);
}

export const north = x => bank(map.north, x);
export const south = x => bank(map.south, x);
export const park = x => north(x) - 50 - 21 * Math.exp(-Math.pow(x/220, 2));
export const pathY = 9.32;
export const road = x => park(x) - 40 - 23 * Math.exp(-Math.pow(x/185, 2));
const revetmentProfile = [[0,pathY-.13],[.23,7.19],[.31,7.12],[.61,4.46],[.68,4.43],[1,1.64]];

function bankHeight(x,z) {
  const high=park(x)+5, low=north(x)-12.4;
  const fall=THREE.MathUtils.clamp((z-high)/Math.max(1,low-high),0,1);
  for(let i=1;i<revetmentProfile.length;i++){
    const [end,height]=revetmentProfile[i];
    if(fall>end)continue;
    const [start,previous]=revetmentProfile[i-1];
    return THREE.MathUtils.lerp(previous,height,(fall-start)/(end-start));
  }
  return 1.64;
}

function strip(parent, material, first, last, sample, stride = 8) {
  const positions = [], uv = [], indices = [];
  const count = Math.ceil((last - first) / stride);
  for (let i = 0; i <= count; i++) {
    const x = first + (last - first) * i / count;
    const [a,b] = sample(x);
    positions.push(x, a[0], a[1], x, b[0], b[1]);
    uv.push(x / 3.5, 0, x / 3.5, Math.hypot(a[0] - b[0], a[1] - b[1]) / 3.5);
    if (i) {
      const n = i * 2;
      indices.push(n-2, n-1, n, n-1, n+1, n);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return mesh(parent, g, material);
}

function hill(x, z) {
  const setback = z-south(x);
  const crest = 152 * Math.exp(-Math.pow((x-1840)/620,2))
    + 111*Math.exp(-Math.pow((x-2780)/490,2)) + 50*Math.exp(-Math.pow((x-800)/420,2));
  const nearer = crest * Math.exp(-Math.pow((setback-325)/228,2)) * Math.min(1, Math.max(0,setback)/110);
  const layered = Math.min(1, Math.max(0,setback)/800) * (86 + 26*Math.sin(x*.005+z*.0019) + 15*Math.cos(x*.014-z*.006));
  const texture = Math.min(1, Math.max(0,setback)/130) * (5*Math.sin(x*.046+z*.019) + 3*Math.sin(z*.051));
  return -.4 + nearer + layered + texture;
}

function makeTerrain(parent, mat) {
  const land = group(parent, '磨基山及江南坡地');
  const geometry = new THREE.PlaneGeometry(1,1,190,62);
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  for (let i=0; i<positions.count; i++) {
    const x = -1750+(positions.getX(i)+.5)*6810;
    const z = south(x)+2+(.5-positions.getY(i))*2200;
    const y = hill(x,z);
    positions.setXYZ(i,x,y,z);
    const variation = .70 + .18*Math.sin(x*.021+z*.062)+.09*Math.cos(x*.031-z*.12);
    colors.set([variation*.84,variation,variation*.93],i*3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const slope=new THREE.MeshLambertMaterial({color:'#314840', vertexColors:true,side:THREE.DoubleSide});
  slope.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hillside;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nhillside=position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      varying vec3 hillside;
      float canopyHash(vec2 p) {
        vec3 state=fract(vec3(p.xyx)*.1031);
        state+=dot(state,state.yzx+19.19);
        return fract((state.x+state.y)*state.z);
      }
      float canopyNoise(vec2 p) {
        vec2 corner=floor(p), blend=fract(p);
        blend=blend*blend*(3.-2.*blend);
        return mix(mix(canopyHash(corner),canopyHash(corner+vec2(1,0)),blend.x),
          mix(canopyHash(corner+vec2(0,1)),canopyHash(corner+1.),blend.x),blend.y);
      }
    `)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        vec2 p=hillside.xz;
        float hillGlow=exp(-dot((p-vec2(1760.,980.))/vec2(248.,154.),(p-vec2(1760.,980.))/vec2(248.,154.)));
        float second=exp(-dot((p-vec2(1985.,895.))/vec2(201.,110.),(p-vec2(1985.,895.))/vec2(201.,110.)));
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        float fine=1.-smoothstep(1.7,4.2,footprint);
        float groves=canopyNoise(p*vec2(.081,.124));
        float crowns=canopyNoise(p*.29+vec2(groves*2.2,groves*1.3));
        float density=.26+.50*groves+.24*mix(.47,crowns,fine);
        diffuseColor.rgb*=.45+.80*density;
        totalEmissiveRadiance+=hillGlow*density*(.40+.60*groves)*vec3(.017,.047,.035)
          +second*(.27+.73*density)*vec3(.008,.026,.034);
      `);
  };
  mesh(land, geometry, slope);
  strip(land, mat('江南浅滩','#464640',{surface:'rock',side:THREE.DoubleSide}), left, max,
    x => [[-.48,south(x)-2],[Math.max(1.15,hill(x,south(x)+28)),south(x)+28]],16);

  // Amber and teal hillside illumination is concentrated in small patches.
  const pools = [];
  const random = randomFrom(217);
  for (let i=0; i<120; i++) {
    const x = 1000 + random()*1940, z = south(x) + 36 + random()*490;
    if (Math.sin(x*.012+z*.07)<-.1) continue;
    pools.push({pos:[x,hill(x,z)+.2,z],scale:[.48,.39,.48],
      color:new THREE.Color(i%6 === 0?'#c6ad84':i%3 === 0?'#5e9c97':'#285661').multiplyScalar(.85+random()*2.3)});
  }
  instances(land,new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:'#ffffff'}),pools);

  const hillsides=new THREE.BufferGeometry();
  const ridge=[], triangles=[];
  for(let i=0;i<=130;i++) {
    const x=-8200+i*155;
    const height=118+43*Math.sin(x*.0017+.38)+24*Math.sin(x*.0041+2.1)+15*Math.cos(x*.0083);
    const z=-2800-0.16*x+250*Math.sin(x*.00132+.7);
    ridge.push(x,0,z+400,x,height,z,x,0,z-620);
    if(i){
      const j=i*3;
      triangles.push(j-3,j,j-2,j-2,j,j+1,j-2,j+1,j-1,j-1,j+1,j+2);
    }
  }
  hillsides.setAttribute('position',new THREE.Float32BufferAttribute(ridge,3));
  hillsides.setIndex(triangles);
  hillsides.computeVertexNormals();
  mesh(land,hillsides,mat('城区背后的远山','#364451',{side:THREE.DoubleSide}));
}

function waterfront(parent, mat) {
  const shore=group(parent,'滨江公园防洪岸线和沿江大道');
  const stone=mat('江岸护坡石','#80776b',{surface:'ashlar',side:THREE.DoubleSide});
  const gravel=mat('季节性露滩','#807667',{surface:'ashlar',side:THREE.DoubleSide});
  const walk=mat('江滩步道花岗岩','#989185',{surface:'pavers',side:THREE.DoubleSide});
  const parkStone=mat('滨江广场','#a29a8e',{surface:'pavers',side:THREE.DoubleSide});
  const parkGround=mat('沿江公园地被','#565a45',{surface:'grass',side:THREE.DoubleSide});
  const asphalt=mat('沿江大道沥青','#393c3d',{surface:'rock',side:THREE.DoubleSide});
  const rail=mat('栏杆铁件','#494845',{metalness:.25});
  const rim=mat('沿江扶手暖光','#a28669',{emissive:'#ad6933',emissiveIntensity:.38});
  const warm=mat('滨江路灯','#fff1cf',{emissive:'#ffb76f',emissiveIntensity:3.4});
  const led=mat('步道侧光','#edb777',{emissive:'#ff8f35',emissiveIntensity:1.4});

  stone.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 revetment;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nrevetment=position;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 revetment;')
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float course=abs(fract(revetment.x/22.0+.19)-.50)*2.;
        float glow=exp(-course*course*3.9)*smoothstep(2.6,7.7,revetment.y)*(1.-smoothstep(8.72,9.4,revetment.y));
        float central=exp(-pow((revetment.x-95.)/168.,2.));
        float wet=smoothstep(1.6,3.8,revetment.y);
        diffuseColor.rgb*=mix(.53,1.0,wet);
        totalEmissiveRadiance+=glow*mix(vec3(.017,.012,.009),vec3(.091,.030,.015),central);
      `);
  };
  strip(shore,gravel,left,max,x=>[[-.7,north(x)+1],[1.6,north(x)-7]]);
  strip(shore,walk,left,max,x=>[[1.60,north(x)-7],[1.64,north(x)-12.4]]);
  for(let i=1;i<revetmentProfile.length;i++){
    const [begin,low]=revetmentProfile[i-1], [end,high]=revetmentProfile[i];
    strip(shore,i%2?stone:walk,left,max,x=>{
      const near=park(x)+5, far=north(x)-12.4;
      return [[high,THREE.MathUtils.lerp(near,far,end)],[low,THREE.MathUtils.lerp(near,far,begin)]];
    });
  }
  strip(shore,parkStone,left,max,x=>[[pathY-.13,park(x)+5],[pathY-.12,park(x)-7]]);
  strip(shore,walk,left,max,x=>[[pathY-.095,park(x)-6.95],[pathY-.092,park(x)-7.23]]);
  strip(shore,parkGround,left,max,x=>[[pathY-.13,park(x)-7],[pathY-.16,road(x)+13]]);
  strip(shore,asphalt,left,max,x=>[[pathY-.17,road(x)+12.9],[pathY-.16,road(x)-13.2]]);
  strip(shore,parkStone,left,max,x=>[[pathY-.13,road(x)-13],[pathY-.14,road(x)-18]]);
  strip(shore,parkGround,left,max,x=>[[pathY-.16,road(x)-18],[pathY-.37,-3900]],20);
  const edgeStone=mat('水阶压顶磨边','#898476',{surface:'ashlar',side:THREE.DoubleSide});
  for(const fraction of [.23,.61]){
    strip(shore,edgeStone,left,max,x=>{
      const z=THREE.MathUtils.lerp(park(x)+5,north(x)-12.4,fraction);
      return [[bankHeight(x,z-.13)+.045,z-.13],[bankHeight(x,z+.13)+.045,z+.13]];
    });
  }
  const poles=[], lamps=[], markers=[], balusters=[];
  const glowMap=texture(96,96,(c,w,h)=>{
    const glow=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    glow.addColorStop(0,'rgba(255,194,115,.85)');
    glow.addColorStop(.26,'rgba(246,157,72,.46)');
    glow.addColorStop(.70,'rgba(231,112,39,.11)');
    glow.addColorStop(1,'rgba(225,101,23,0)');
    c.fillStyle=glow;
    c.fillRect(0,0,w,h);
  });
  const glowMaterial=new THREE.MeshBasicMaterial({map:glowMap,transparent:true,opacity:.46,
    depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  const glowGeometry=new THREE.PlaneGeometry(1,1);
  const glowInstances=[];
  for(let x=left+9;x<max-10;x+=4.0){
    const z=park(x)+4.25;
    balusters.push({pos:[x,pathY+.44,z],scale:[.10,1.08,.10]});
    if (Math.round((x-left-9)/4)%2===0) {
      beam(shore,rim,[x,pathY+.97,z],[x+8,pathY+.97,park(x+8)+4.25],.055,.07);
      beam(shore,rail,[x,pathY+.27,z],[x+8,pathY+.27,park(x+8)+4.25],.040,.06);
    }
  }
  const shade=mat('滨江灯铸铝灯罩','#4a4b48',{metalness:.37,roughness:.51});
  for(let x=left+15;x<max-15;x+=23.5) {
    const z=park(x)-3.9;
    const architectural=x>-153&&x<183;
    if(architectural) {
      cylinder(shore,rail,x,pathY+2.06,z,.040,.075,4.18,11);
      cylinder(shore,rail,x,pathY+.18,z,.124,.155,.36,12);
      const arm=[[x,pathY+4.0,z],[x,pathY+4.30,z+.137],[x,pathY+4.44,z+.47],[x,pathY+4.41,z+.85]];
      tube(shore,rail,arm,.037);
      box(shore,shade,x,pathY+4.404,z+.86,.19,.085,.36);
      box(shore,warm,x,pathY+4.347,z+.87,.12,.018,.28);
    }else{
      poles.push({pos:[x,pathY+2.22,z],scale:[.095,4.40,.095]});
      lamps.push({pos:[x,pathY+4.45,z-.16],scale:[.19,.12,.58]});
    }
    if(x>=-45&&x<=61){
      const pool=new THREE.SpotLight('#ffcc92',x>20&&x<40?131:96,21,.88,.92,2);
      pool.position.set(x,pathY+4.32,z+.86);
      pool.target.position.set(x+.38,pathY-.08,z+3.11);
      if(x>20&&x<40){
        pool.castShadow=true;
        pool.shadow.mapSize.set(1536,1536);
        pool.shadow.camera.near=.28;
        pool.shadow.bias=-.00027;
        pool.shadow.normalBias=.036;
        pool.shadow.radius=2.4;
      }
      shore.add(pool,pool.target);
    }
    const lane=road(x)+.27, laneNext=road(x+6)+.27;
    beam(shore,rim,[x,pathY-.121,lane],[x+6,pathY-.121,laneNext],.065,.076);
    const edge=park(x)+4.88;
    markers.push({pos:[x,pathY-.06,edge],scale:[1.1,.075,.063]});
    if(x<-45||x>61)glowInstances.push({pos:[x,pathY-.103,z+1.4],scale:[9.2,8.2,1],rotation:[-Math.PI/2,0,0]});
  }
  instances(shore,new THREE.CylinderGeometry(.72,1,1,8),rail,poles);
  instances(shore,new THREE.BoxGeometry(),rail,balusters);
  instances(shore,new THREE.BoxGeometry(),warm,lamps);
  instances(shore,new THREE.BoxGeometry(),led,markers);
  instances(shore,glowGeometry,glowMaterial,glowInstances);
  for (const x of [-32,-23,-14,-4,6,15,24]) {
    const z=park(x)+5.55;
    const u=park(x+4)+5.55;
    beam(shore,led,[x,pathY-.045,z],[x+4,pathY-.045,u],.08,.13);
  }
  for(const x of [-75,-31,35,80,173,2330,2380,2460,2580]) {
    const z=park(x)+.55;
    const yaw=-Math.atan((park(x+1)-park(x-1))/2);
    for (const zz of [-.38,-.14,.12]) box(shore,mat('步道木椅','#644733',{surface:'wood'}),x,pathY+.43,z+zz,2.25,.09,.17).rotation.y=yaw;
    for(const xx of [-.77,.77])box(shore,rail,x+xx,pathY+.21,z,.093,.44,.59).rotation.y=yaw;
    box(shore,mat('步道木椅','#644733',{surface:'wood'}),x,pathY+.71,z-.45,2.25,.16,.10).rotation.y=yaw;
  }
  for(const x of [-46,58,74,108]) {
    const z=park(x)-12.8;
    const uplight=new THREE.SpotLight('#ffca84',65,15,.66,.93,2);
    uplight.position.set(x,pathY+.21,z+2.11);
    uplight.target.position.set(x+.65,pathY+5.72,z-1.9);
    box(shore,shade,x,pathY-.07,z+2.11,.22,.11,.23);
    shore.add(uplight,uplight.target);
  }
  for(const x of [-132,68,2454,2653]){
    for(let j=0;j<17;j++){
      const z=park(x)+5+j*1.50;
      box(shore,parkStone,x,(pathY-.18)-j*.391-.165,z,9.3,.37,1.55);
    }
  }
  batchStatic(shore);
  shore.traverse(node=>{
    if(!node.isMesh||node.material.transparent)return;
    node.receiveShadow=true;
    node.castShadow=node.material===rail||node.material===shade;
  });
}

export function buildCity(root, mat, maps) {
  makeTerrain(root, mat);
  waterfront(root, mat);
  buildSkyline(root, mat, maps, {north,pathY});
  return buildVegetation(root, mat, maps, {left,max,south,hill,park,road,pathY,bankHeight});
}
