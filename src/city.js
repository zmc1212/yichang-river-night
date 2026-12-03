import * as THREE from 'three';
import { buildSkyline } from './architecture.js';
import { lampHaloMaterial, lightRoadSurface } from './atmosphere.js';
import { cityShoreLimits } from './avenue-layout.js';
import { batchStatic, beam, box, cylinder, group, instances, mesh, texture, tube } from './geometry.js';
import { buildPromenade, lampHalo, riverStairs } from './promenade.js';
import { bankGranite, granitePanel, granitePost } from './pavilion-landscape.js';
import { buildVegetation } from './vegetation.js';
import { buildTerrain } from './terrain.js';
import { atPavilionGreenway, greenwayEdges, pavilionLookout, quyuanChairRow, walkEnd, walkStart, walkZ } from './walk-layout.js';
import { buildWalkingShore } from './walking-shore.js';
import { wujiaAvenueLimits } from './wujia-street.js';
import map from './map.json';

const left = map.north[0][0];
const step = map.north[1][0] - left;
const max = map.north.at(-1)[0];

function bank(line, x) {
  const first=line[0][0], last=line.at(-1)[0];
  const sample = (THREE.MathUtils.clamp(x, first, last - .001) - first) / step;
  const index = Math.floor(sample);
  return THREE.MathUtils.lerp(line[index][1], line[index + 1][1], sample - index);
}

export const north = x => bank(map.north, x);
export const south = x => bank(map.south, x);
const wujiaAvenue=x=>THREE.MathUtils.smoothstep(x,3320,3430)*(1-THREE.MathUtils.smoothstep(x,4200,4340));
export const park = x => north(x) - 50 - 21 * Math.exp(-Math.pow(x/220, 2)) + 12*wujiaAvenue(x);
export const pathY = 9.32;
const mappedAvenue=x=>THREE.MathUtils.smoothstep(x,175,435)*(1-THREE.MathUtils.smoothstep(x,3320,3455));
export const road = x => {
  const local=park(x)-40-23*Math.exp(-Math.pow(x/185,2));
  const avenue=THREE.MathUtils.lerp(local,bank(map.walk.avenue,x),mappedAvenue(x));
  return THREE.MathUtils.lerp(avenue,bank(map.wujia.avenue,x),wujiaAvenue(x));
};
const revetmentProfile = [[0,pathY-.13],[.23,7.19],[.31,7.12],[.61,4.46],[.68,4.43],
  [.78,3.558],[.84,3.035],[.94,2.163],[1,1.64]];
const bridgeProfile = [[0,pathY-.13],[.15,7.73],[.27,7.66],[.41,5.76],[.54,5.69],
  [.665,3.76],[.79,3.69],[.92,1.69],[1,1.64]];
const bridgeTerraces=x=>THREE.MathUtils.smoothstep(x,2585,2645)*(1-THREE.MathUtils.smoothstep(x,2768,2831));
const wharfTerraces=x=>THREE.MathUtils.smoothstep(x,3285,3415)*(1-THREE.MathUtils.smoothstep(x,3735,3803));
const waterfrontOpenings=[[-11.4,18.6],[2652,4.4],[2747,5.7],[3032,3.9],[3460,5.9],[3568,6.1],[3703,6.4]];

export function bankSection(x) {
  const top=park(x)+5, toe=north(x)-12.4;
  const bridge=bridgeTerraces(x), quay=wharfTerraces(x);
  let wharfProfile;
  if(quay>0) {
    // The continuous quayside greenway cuts across the upper slope.
    const path=walkZ(x), low=Math.max(toe,path+6.4);
    const across=THREE.MathUtils.clamp(path-6.9,top+1.5,low-7.3), edge=path+2.76;
    const grade=6.11-.44*THREE.MathUtils.smoothstep(x,3480,3700);
    wharfProfile=[
      [top,pathY-.13],[THREE.MathUtils.lerp(top,across,.50),grade+1.46],
      [THREE.MathUtils.lerp(top,across,.66),grade+1.41],[across,grade],
      [edge,grade-.13],[THREE.MathUtils.lerp(edge,low,.40),3.27],
      [THREE.MathUtils.lerp(edge,low,.61),3.23],[THREE.MathUtils.lerp(edge,low,.84),1.76],[low,1.64],
    ];
  }
  return index=>{
    const [fraction,y]=revetmentProfile[index], [bridgeFraction,bridgeY]=bridgeProfile[index];
    const baseZ=THREE.MathUtils.lerp(top,toe,THREE.MathUtils.lerp(fraction,bridgeFraction,bridge));
    if(wharfProfile) {
      const [quayZ,quayY]=wharfProfile[index];
      return [THREE.MathUtils.lerp(y,quayY,quay),THREE.MathUtils.lerp(baseZ,quayZ,quay)];
    }
    return [THREE.MathUtils.lerp(y,bridgeY,bridge),baseZ];
  };
}

function revetmentPoint(x,index) {
  return bankSection(x)(index);
}

function bankHeight(x,z) {
  const section=bankSection(x), top=section(0);
  if(z<=top[1]) return top[0];
  let [y,start]=top;
  for(let i=1;i<revetmentProfile.length;i++) {
    const [height,end]=section(i);
    if(z<=end) return THREE.MathUtils.lerp(y,height,(z-start)/(end-start));
    y=height;
    start=end;
  }
  return 1.64;
}

export function walkGround(x,z) {
  const center=walkZ(x), offset=z-center;
  const slab=bankHeight(x,center-6.2)+.14-offset*.012;
  const nearby=THREE.MathUtils.smoothstep(offset,-6.7,-5.7)*(1-THREE.MathUtils.smoothstep(offset,2.65,4.35));
  return THREE.MathUtils.lerp(bankHeight(x,z)+.037,slab,nearby);
}

function pathCrossesRail(x) {
  return x>walkEnd-18&&x<walkStart+25&&Math.abs(walkZ(x)-park(x)-4.25)<4.05;
}

function hasAccess(x) {
  return waterfrontOpenings.some(([center,halfWidth])=>Math.abs(x-center)<halfWidth);
}

function strip(parent, material, first, last, sample, stride = 8, coordinates) {
  const positions = [], uv = [], indices = [];
  const count = Math.ceil((last - first) / stride);
  for (let i = 0; i <= count; i++) {
    const x = first + (last - first) * i / count;
    const [a,b] = sample(x);
    positions.push(x, a[0], a[1], x, b[0], b[1]);
    if(coordinates) uv.push(...coordinates(x,...a),...coordinates(x,...b));
    else uv.push(x / 3.5, 0, x / 3.5, Math.hypot(a[0] - b[0], a[1] - b[1]) / 3.5);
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

function waterfront(parent, mat, roadNight) {
  const pavilionBankLight={value:0};
  const shore=group(parent,'滨江公园防洪岸线和沿江大道');
  const outside=group(shore,'主城岸线外的近景补面');
  outside.removeFromParent();
  const [west,east]=cityShoreLimits;
  const shoreStrip=(material,first,last,sample,stride,uv)=>{
    for(const [start,end,node] of [[first,Math.min(last,west),outside],
      [Math.max(first,west),Math.min(last,east),shore],[Math.max(first,east),last,outside]]) {
      if(end>start)strip(node,material,start,end,sample,stride,uv);
    }
  };
  const stone=mat('江岸护坡石','#d3cac0',{surface:'riverStone',side:THREE.DoubleSide,roughness:.86});
  const gravel=mat('季节性露滩','#807667',{surface:'ashlar',side:THREE.DoubleSide});
  const walk=mat('江滩步道花岗岩','#989185',{surface:'pavers',side:THREE.DoubleSide});
  const parkStone=mat('滨江广场','#a29a8e',{surface:'pavers',side:THREE.DoubleSide});
  const parkGround=mat('沿江公园地被','#565a45',{surface:'grass',side:THREE.DoubleSide});
  const asphalt=mat('沿江大道沥青','#514d48',{surface:'asphalt',side:THREE.DoubleSide});
  const rail=mat('栏杆铁件','#494845',{metalness:.25});
  const rim=mat('沿江扶手暖光','#a28669',{emissive:'#ad6933',emissiveIntensity:.38});
  const paint=mat('主城沿江车道磨损淡黄漆','#95836a',{roughness:.88});
  const warm=mat('滨江路灯','#fff1cf',{emissive:'#ffcc91',emissiveIntensity:4.0});
  const led=mat('步道侧光','#edb777',{emissive:'#ff9f52',emissiveIntensity:2.2});

  stone.onBeforeCompile=shader=>{
    shader.uniforms.roadNight=roadNight;
    shader.uniforms.pavilionBankLight=pavilionBankLight;
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 revetment;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nrevetment=position;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 revetment;\nuniform float roadNight;\nuniform float pavilionBankLight;')
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        float dry = smoothstep(1.4,4.7,revetment.y+.34*sin(revetment.x*.14));
        roughnessFactor *= mix(.60,1.,dry);
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float interval = abs(fract((revetment.x+1.5*sin(revetment.x*.035))/24.+.19)-.5)*2.;
        float contrast = .65+.35*sin(floor(revetment.x/24.)*2.38+1.1);
        float flow = .48+.52*pow(abs(sin(revetment.x*.41)+.35*sin(revetment.x*1.53)),1.3);
        float glow = exp(-interval*interval*3.2)*smoothstep(3.1,7.1,revetment.y)*(1.-smoothstep(8.78,9.4,revetment.y));
        float central = exp(-pow((revetment.x-36.)/209.,2.));
        float quay = exp(-pow((revetment.x-3435.)/114.,2.));
        float retail = .65*exp(-pow((revetment.x-3615.)/57.,2.))
          +.86*exp(-pow((revetment.x-3757.)/78.,2.))
          +.38*exp(-pow((revetment.x-3830.)/32.,2.));
        float glass = exp(-pow((revetment.x-3980.)/113.,2.));
        diffuseColor.rgb *= mix(.47,.95,dry)*mix(.90,1.06,flow);
        vec3 lamp = mix(vec3(.024,.019,.014),vec3(.135,.068,.032),central);
        lamp += vec3(.204,.109,.045)*quay + vec3(.154,.093,.049)*retail + vec3(.044,.077,.106)*glass;
        float bridgePark=smoothstep(2020.,2200.,revetment.x)*(1.-smoothstep(3090.,3310.,revetment.x));
        lamp+=roadNight*bridgePark*vec3(.165,.105,.064);
        vec3 response = mix(vec3(.27),vec3(1.3),clamp(diffuseColor.rgb*3.2,0.,1.));
        totalEmissiveRadiance += glow*lamp*(.55+.45*contrast)*response;
        float oldQuay=smoothstep(-480.,-285.,revetment.x)*(1.-smoothstep(-59.,15.,revetment.x));
        float slopeLight=exp(-pow((revetment.y-5.3)/2.3,2.))*(.28+.72*exp(-interval*interval*3.));
        totalEmissiveRadiance+=pavilionBankLight*oldQuay*slopeLight*response*vec3(.68,.033,.018);
      `);
  };
  shoreStrip(gravel,left,max,x=>[[-.7,north(x)+1],[1.6,north(x)-7]]);
  shoreStrip(walk,left,max,x=>{
    const toe=revetmentPoint(x,revetmentProfile.length-1);
    return [[1.60,Math.max(north(x)-7,toe[1]+.15)],toe];
  },4);
  const bankUv=(x,y,z)=>[x/5.3,(z-park(x)+y*.37)/3.66];
  for(let i=1;i<revetmentProfile.length;i++){
    const points=x=>[revetmentPoint(x,i),revetmentPoint(x,i-1)];
    if(i===1) {
      const {start,end,drop}=pavilionLookout;
      const recessed=x=>{
        const [low,high]=points(x);
        const weight=THREE.MathUtils.smoothstep(x,start-1,start)*(1-THREE.MathUtils.smoothstep(x,end,end+1));
        return [low,[THREE.MathUtils.lerp(high[0],pathY-drop-.056,weight),high[1]]];
      };
      shoreStrip(stone,left,start-1,points,4,bankUv);
      shoreStrip(stone,start-1,end+1,recessed,.5,bankUv);
      shoreStrip(stone,end+1,max,points,4,bankUv);
    } else if(i===6||i===8) {
      shoreStrip(stone,left,2620,points,4,bankUv);
      shoreStrip(walk,2620,2793,points,2.5);
      shoreStrip(stone,2793,max,points,4,bankUv);
    } else shoreStrip(i%2?stone:walk,left,max,points,4,i%2?bankUv:undefined);
  }
  shoreStrip(parkStone,left,max,x=>[[pathY-.13,park(x)+5],[pathY-.12,park(x)-7]]);
  shoreStrip(walk,left,max,x=>[[pathY-.095,park(x)-6.95],[pathY-.092,park(x)-7.23]]);
  shoreStrip(parkGround,left,max,x=>[[pathY-.13,park(x)-7],[pathY-.16,road(x)+13]]);
  shoreStrip(asphalt,left,max,x=>[[pathY-.17,road(x)+12.9],[pathY-.16,road(x)-13.2]],4,
    (x,y,z)=>[x/3.5,(z-road(x))/3.5]);
  shoreStrip(parkStone,left,max,x=>[[pathY-.13,road(x)-13],[pathY-.14,road(x)-18]]);
  shoreStrip(parkGround,left,max,x=>[[pathY-.16,road(x)-18],[pathY-.42,north(x)-312]],20);
  const wandaPath=x=>THREE.MathUtils.lerp(road(x)+16,park(x)-8,.44+.24*Math.sin((x-3591)/29));
  strip(shore,parkStone,3550,3869,x=>[[pathY-.106,wandaPath(x)+1.50],[pathY-.109,wandaPath(x)-1.50]],3);
  strip(shore,walk,3710,3802,x=>{
    const width=2.9+3.8*Math.sin((x-3710)/92*Math.PI);
    return [[pathY-.099,wandaPath(x)+width],[pathY-.103,wandaPath(x)+1.10]];
  },3);
  const edgeStone=mat('水阶压顶磨边','#898476',{surface:'ashlar',side:THREE.DoubleSide});
  for(const index of [1,3]){
    shoreStrip(edgeStone,left,max,x=>{
      const [,z]=revetmentPoint(x,index);
      return [[bankHeight(x,z-.13)+.045,z-.13],[bankHeight(x,z+.13)+.045,z+.13]];
    });
  }
  for(const index of [5,7]) strip(shore,edgeStone,2633,2789,x=>{
    const [,z]=revetmentPoint(x,index);
    return [[bankHeight(x,z-.14)+.051,z-.14],[bankHeight(x,z+.14)+.051,z+.14]];
  },2.6);
  const poles=[], lamps=[], markers=[], balusters=[], roadHeads=[], roadLamps=[];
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
  const lanternGlow=new THREE.SpriteMaterial({map:lampHalo(),opacity:.64,transparent:true,
    blending:THREE.AdditiveBlending,depthWrite:false});
  const glowInstances=[];
  const range=center=>center<300?3.75:4.92;
  const stoneRail=bankGranite(mat);
  const lookoutEntrance=x=>x>pavilionLookout.start&&x<pavilionLookout.end;
  for(let x=left+9;x<max-10;x+=4.0){
    const z=park(x)+4.25;
    if(!lookoutEntrance(x)&&!hasAccess(x)&&!pathCrossesRail(x)&&!riverStairs.some(center=>Math.abs(x-center)<range(center))) {
      if(atPavilionGreenway(x)) granitePost(shore,stoneRail,x,pathY-.129,z);
      else balusters.push({pos:[x,pathY+.44,z],scale:[.10,1.08,.10]});
    }
    if(!lookoutEntrance(x+2)&&!hasAccess(x+2)&&!pathCrossesRail(x+2)&&!riverStairs.some(center=>Math.abs(x+2-center)<range(center)+2.0)) {
      const end=park(x+4)+4.25;
      if(atPavilionGreenway(x+2)) granitePanel(shore,stoneRail,[x,z],[x+4,end],pathY-.129);
      else {
        beam(shore,rim,[x,pathY+.97,z],[x+4,pathY+.97,end],.055,.07);
        beam(shore,rail,[x,pathY+.27,z],[x+4,pathY+.27,end],.040,.06);
      }
    }
  }
  const shade=mat('滨江灯铸铝灯罩','#4a4b48',{metalness:.37,roughness:.51});
  for(let x=left+15;x<max-15;x+=23.5) {
    const pavilion=atPavilionGreenway(x);
    const chairs=x>=quyuanChairRow.start&&x<=quyuanChairRow.end;
    const riverSide=pavilion&&!lookoutEntrance(x)&&!chairs;
    const side=riverSide?-1:1;
    const walk=walkZ(x);
    const z=riverSide?park(x)+3.40:pavilion?walk+greenwayEdges.inland-1.4:park(x)-3.9;
    const base=pavilion?bankHeight(x,z)+.01:pathY;
    const architectural=x>-153&&x<183||pavilion;
    if(architectural) {
      cylinder(shore,rail,x,base+2.06,z,.040,.075,4.18,11);
      cylinder(shore,rail,x,base+.18,z,.124,.155,.36,12);
      const arm=[[x,base+4.0,z],[x,base+4.30,z+side*.137],[x,base+4.44,z+side*.47],[x,base+4.41,z+side*.85]];
      tube(shore,rail,arm,.037);
      box(shore,shade,x,base+4.404,z+side*.86,.19,.085,.36);
      box(shore,warm,x,base+4.347,z+side*.87,.12,.018,.28);
      const glow=new THREE.Sprite(lanternGlow);
      glow.position.set(x,base+4.344,z+side*.88);
      const size=1.27+Math.cos(x*.09)*.21;
      glow.scale.set(size,size,1);
      shore.add(glow);
    }else if(x<1034||x>1137){
      poles.push({pos:[x,pathY+2.22,z],scale:[.095,4.40,.095]});
      lamps.push({pos:[x,pathY+4.45,z-.16],scale:[.19,.12,.58]});
    }
    if(x>=-61&&x<=115){
      const pool=new THREE.SpotLight('#ffdaac',x>20&&x<40?190:119,23,.88,.91,2);
      pool.position.set(x,base+4.32,z+side*.86);
      pool.target.position.set(x+.38,pathY-.08,pavilion?walk+.30:z+3.11);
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
    if(x<wujiaAvenueLimits[0]||x>=wujiaAvenueLimits[1]) {
      beam(shore,paint,[x,pathY-.121,lane],[x+6,pathY-.121,laneNext],.065,.076);
    }
    const edge=park(x)+4.88;
    markers.push({pos:[x,pathY-.06,edge],scale:[1.1,.075,.063]});
    if((x<-45||x>61)&&(x<1034||x>1137)) {
      const poolZ=pavilion?walk+.30:z+1.4;
      const y=pavilion?walkGround(x,poolZ)+.022:pathY-.103;
      glowInstances.push({pos:[x,y,poolZ],scale:[9.2,8.2,1],rotation:[-Math.PI/2,0,0]});
    }
  }
  const roadLamp=mat('主城沿江大道路灯暖白光源','#eee9de',{emissive:'#fff0da',emissiveIntensity:1.55});
  for(let x=3331;x<4240;x+=28.7) {
    const side=x<3555?-1:1,offset=side<0?-13.1:12.9;
    const z=road(x)+offset, y=pathY+7.1,arm=-side*1.9;
    poles.push({pos:[x,pathY+3.47,z],scale:[.17,7.45,.17]});
    beam(shore,shade,[x,y,z],[x,y+.31,z+arm],.085);
    roadHeads.push({pos:[x,y+.27,z+arm],scale:[.24,.12,.71]});
    roadLamps.push({along:x,across:offset+arm,height:7.54,throwIn:-side*5.65,
      color:x<3880?[1,.83,.63]:[1,.94,.81],power:.70+.10*Math.cos(x*.091)});
  }
  // The old-town and bridge-approach photos show intermittent spill on the avenue.
  // These samples approximate that visible spill without assigning surveyed lamp positions.
  for(const [start,end,side,spacing,power] of [
    [-397,163,1,21,.82],[140,550,-1,27,.75],[530,1430,1,28,.64],[1410,2310,-1,29,.66],[2300,2880,1,29,.70],
    [2870,3350,-1,24,.74],[4140,4340,-1,25,.65],
  ]) {
    for(let x=start;x<end;x+=spacing) {
      roadLamps.push({along:x+3.4*Math.sin(x*.078),across:side*9.8,height:7.7,throwIn:-side*5.05,
        color:[1,.85,.66],power:power*(.88+.12*Math.sin(x*.113))});
    }
  }
  lightRoadSurface(asphalt,roadNight,roadLamps,{first:left,last:max,left:-13.2,right:12.9,unit:3.5,columns:4096});
  for(let x=3564;x<3853;x+=16.5) {
    const z=wandaPath(x)-1.71;
    poles.push({pos:[x,pathY+.19,z],scale:[.13,.62,.13]});
    lamps.push({pos:[x,pathY+.54,z],scale:[.12,.07,.15]});
    glowInstances.push({pos:[x,pathY-.086,z+.58],scale:[4.0,3.2,1],rotation:[-Math.PI/2,0,0]});
  }
  instances(shore,new THREE.CylinderGeometry(.72,1,1,8),rail,poles);
  instances(shore,new THREE.BoxGeometry(),rail,balusters);
  instances(shore,new THREE.BoxGeometry(),warm,lamps);
  // Use the lights already on the upper walk. Their lenses alone fall below
  // a pixel when viewed across the river from the bridge.
  const parkLampTint=new THREE.Color('#ffda9f');
  // The load-test aerial resolves a few brighter pools through the trees. Tie their
  // observed colour to the nearest existing lamps along the promenade.
  const observedPools=new Map([
    [2171.5,['#ffe2ca',1.15]], [2265.5,['#d3e581',1.65]], [2336,['#eaf19d',2.65]],
    [2359.5,['#d7e689',1.95]], [2406.5,['#fff1b5',1.60]], [2759,['#d6de99',1.55]],
  ]);
  const visibleLamps=lamps.filter(({pos:[x]})=>x>=2020&&x<=3310)
    .map(({pos})=>{
      const pool=observedPools.get(pos[0]);
      if(!pool)return {pos,scale:[8.2,6.4,1],color:parkLampTint};
      const [hue,gain]=pool,spread=Math.sqrt(gain);
      return {pos,scale:[8.2*spread,6.4*spread,1],color:new THREE.Color(hue).multiplyScalar(gain)};
    });
  instances(shore,new THREE.PlaneGeometry(),lampHaloMaterial(roadNight),visibleLamps);
  instances(shore,new THREE.BoxGeometry(),roadLamp,roadHeads);
  instances(shore,new THREE.BoxGeometry(),led,markers);
  instances(shore,glowGeometry,glowMaterial,glowInstances);
  for (const x of [-32,-23,-14,-4,6,15,24]) {
    const z=park(x)+5.55;
    const u=park(x+4)+5.55;
    beam(shore,led,[x,pathY-.045,z],[x+4,pathY-.045,u],.08,.13);
  }
  for(let x=-178;x<213;x+=12.6) {
    if(riverStairs.some(center=>Math.abs(x-center)<7))continue;
    const z=THREE.MathUtils.lerp(park(x)+5,north(x)-12.4,.647);
    const next=THREE.MathUtils.lerp(park(x+2.6)+5,north(x+2.6)-12.4,.647);
    const y=bankHeight(x,z)+.070;
    beam(shore,shade,[x,y-.012,z],[x+2.6,y-.012,next],.147,.136);
    beam(shore,led,[x+.125,y+.009,z+.038],[x+2.475,y+.009,next+.038],.069,.045);
  }
  for(const [x,color,level] of [[-76,'#ffdbad',126],[-46,'#ffcc88',132],[58,'#e4ebb7',105],
    [74,'#ffce88',134],[108,'#f0daa6',109],[137,'#dfe5b1',129]]) {
    const z=park(x)-14.3;
    const uplight=new THREE.SpotLight(color,level,16,.65,.91,2);
    uplight.position.set(x,pathY+.22,z+2.10);
    uplight.target.position.set(x+.64,pathY+5.82,z-2.05);
    box(shore,shade,x,pathY-.07,z+2.11,.22,.11,.23);
    shore.add(uplight,uplight.target);
  }
  for(const node of [shore,outside])batchStatic(node,640);
  shore.add(outside);
  shore.traverse(node=>{
    if(!node.isMesh||node.material.transparent)return;
    node.receiveShadow=true;
    node.castShadow=node.material===rail||node.material===shade||node.material===stoneRail;
  });
  return {
    setWaterfrontDusk(dusk){roadLamp.emissiveIntensity=1.55*(1-.91*dusk);},
    setShoreView(touring,flood){outside.visible=!touring;pavilionBankLight.value=flood;},
  };
}

export async function buildCity(root, mat, maps, checkpoint, roadNight, skyEvening) {
  const centralPark=group(root,'主城精细地形与滨江公园');
  await checkpoint(0,'建立两岸地形');
  const {ground,surface:terrainSurface,setTerrainDusk,mojiLighting}=buildTerrain(centralPark,{left,max,north,south,pathY});
  const {setWaterfrontDusk,setShoreView}=waterfront(centralPark, mat, roadNight);
  await checkpoint(1,'铺设滨江公园和步道');
  buildPromenade(centralPark,mat,maps,{left,max,north,park,pathY,bankHeight});
  const setWalkDusk=buildWalkingShore(centralPark,mat,{pathY,road,north,park,bankHeight,walkGround,strip});
  await checkpoint(2,'搭建两岸楼群和窗灯');
  const setSkylineDusk=buildSkyline(root,mat,maps,{north,park,pathY,ground,bankHeight,walkGround,road,skyEvening});
  await checkpoint(3,'布置沿岸林带');
  const breeze=buildVegetation(centralPark,mat,maps,{left,max,south,hill:ground,park,road,pathY,bankHeight,mojiLighting});
  const setDusk=(dusk,time,mojiColors,wharfLook)=>{
    setWaterfrontDusk(dusk);
    setTerrainDusk(dusk,time,mojiColors);
    setSkylineDusk(dusk,time,wharfLook);
    setWalkDusk(dusk);
  };
  return {breeze,setDusk,setShoreView,centralPark,terrainSurface};
}
