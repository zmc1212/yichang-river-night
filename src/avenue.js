import * as THREE from 'three';
import { buildAvenueBlocks } from './architecture.js';
import { lightRoadSurface } from './atmosphere.js';
import { across, avenueGrade as grade, avenueLength, avenueSection, coreEnd, coreStart, fromWater } from './avenue-layout.js';
import { buildAvenueLandmarks } from './avenue-landmarks.js';
import { buildAvenueBridges } from './avenue-bridges.js';
import { buildRiverside } from './avenue-riverside.js';
import { bankSection, north, park, pathY, road } from './city.js';
import {canalGap,craneSite} from './zhongnan-layout.js';
import {buildZhongnan} from './zhongnan-waterfront.js';
import { batchStatic, beam, box, fixLocalTransforms, group, instances, instancesByCell, mesh, randomFrom, texture } from './geometry.js';
import data from './avenue.json';
import aerialContext from './avenue-context.json';

const {clamp,lerp,smoothstep}=THREE.MathUtils;
const riverMouth=[15100,15190];
const courtsAt=16043;

function addLandCover(material,map,aerialView,aerialNight,lowerBank=false) {
  const [x,z,step,columns,rows]=data.relief;
  const extent={value:new THREE.Vector4(x,z,(columns-1)*step,(rows-1)*step)};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{coverTexture:{value:map},coverExtent:extent,aerialView,aerialNight});
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        varying vec2 coverPosition;
        uniform float aerialView;
        ${lowerBank?'attribute float bankClearance;':''}
      `)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        ${lowerBank?'transformed.y=mix(transformed.y,min(transformed.y,.42),bankClearance*aerialView);':''}
        coverPosition=(modelMatrix*vec4(transformed,1.)).xz;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec2 coverPosition;
        uniform sampler2D coverTexture;
        uniform vec4 coverExtent;
        uniform float aerialView;
        uniform float aerialNight;
        float seed(vec2 p) { return fract(sin(dot(p,vec2(126.2,319.7)))*43758.5453); }
        float groundGrain(vec2 p) {
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(seed(i),seed(i+vec2(1.,0.)),f.x),mix(seed(i+vec2(0.,1.)),seed(i+1.),f.x),f.y);
        }
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        if(aerialView>.5) {
          vec2 uv=(coverPosition-coverExtent.xy)/coverExtent.zw;
          vec4 cover=texture2D(coverTexture,vec2(uv.x,1.-uv.y));
          vec3 classes=cover.rgb/max(.01,cover.a);
          float grain=groundGrain(coverPosition*.142);
          float field=groundGrain(coverPosition*vec2(.016,.052));
          vec3 color=mix(vec3(.106,.108,.079),vec3(.047,.070,.043),classes.g);
          color=mix(color,vec3(.121,.134,.077)*(.73+.38*field),classes.b);
          color=mix(color,vec3(.107,.096,.083),classes.r);
          color*=(.73+.29*grain+.15*field);
          diffuseColor.rgb=mix(diffuseColor.rgb,color,.91*cover.a);
          totalEmissiveRadiance+=aerialNight*cover.r*vec3(.009,.0052,.0030)*(.29+.71*field);
        }
      `);
  };
}

function roadLevel(s) {
  const [start,end]=data.tunnel;
  return grade-3.44*smoothstep(s,start-66,start)*(1-smoothstep(s,end,end+66));
}

function hills(parent,mat,maps,aerialView,aerialNight) {
  const [x0,z0,step,cols,rows,packed,cut,shore]=data.relief;
  const decode=bytes=>Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)).buffer;
  const dem=new DataView(decode(packed));
  const read=(i,j)=>dem.getInt16((i+j*cols)*2,true)*.5;
  const terrain=group(parent,'延伸段地形');
  const surface=mat('全线沿江山地与滩岸','#bcc0b1',{vertexColors:true,roughness:.96,side:THREE.DoubleSide});
  addLandCover(surface,maps.avenueCover,aerialView,aerialNight,true);
  const heights=new THREE.PlaneGeometry(1,1,cols-1,rows-1),pos=heights.attributes.position;
  const colors=[],clearance=[];
  const west=avenueSection(coreStart).x,east=avenueSection(coreEnd).x;
  function clearanceAt(x,z) {
    const along=smoothstep(x,west-54,west+35)*(1-smoothstep(x,east-42,east+72));
    const inland=north(x)-z;
    return along*smoothstep(inland,-18,0)*(1-smoothstep(inland,48,94));
  }
  const earth=new THREE.Color('#877e69'),trees=new THREE.Color('#526551');
  const groundColor=(x,h,z)=>{
    const woodland=.5+.16*Math.sin(x*.009+z*.008)+.14*Math.sin(x*.026-z*.011)+.12*Math.sin(h*.083);
    return earth.clone().lerp(trees,clamp(woodland+(h-24)*.003,0,1));
  };
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++) {
    const h=read(i,j),x=x0+i*step,z=z0+j*step;
    pos.setXYZ(i+j*cols,x,h,z);
    const color=groundColor(x,h,z);
    colors.push(color.r,color.g,color.b);
    clearance.push(clearanceAt(x,z));
  }
  heights.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  heights.setAttribute('bankClearance',new THREE.Float32BufferAttribute(clearance,1));
  const clipped=new Set(new Uint16Array(decode(cut))),triangles=heights.index.array;
  heights.setIndex(Array.from(triangles).filter((_,i)=>!clipped.has(Math.floor(i/6))));
  heights.computeVertexNormals();mesh(terrain,heights,surface);
  const points=new Float32Array(decode(shore)),bank=new THREE.BufferGeometry(),bankColors=[],bankClearance=[];
  const shoreCells=new Map();
  // Keep the land normals upwards regardless of GEOS ring winding.
  for(let i=0;i<points.length;i+=9){
    const winding=(points[i+5]-points[i+2])*(points[i+6]-points[i])-(points[i+3]-points[i])*(points[i+8]-points[i+2]);
    if(winding<0)for(let j=0;j<3;j++)[points[i+3+j],points[i+6+j]]=[points[i+6+j],points[i+3+j]];
    const x=(points[i]+points[i+3]+points[i+6])/3,z=(points[i+2]+points[i+5]+points[i+8])/3;
    const cell=Math.floor((x-x0)/step)+(cols-1)*Math.floor((z-z0)/step);
    if(!shoreCells.has(cell))shoreCells.set(cell,[]);
    shoreCells.get(cell).push(i);
    for(let j=i;j<i+9;j+=3) {
      bankColors.push(...groundColor(points[j],points[j+1],points[j+2]).toArray());
      bankClearance.push(clearanceAt(points[j],points[j+2]));
    }
  }
  bank.setAttribute('position',new THREE.BufferAttribute(points,3));
  bank.setAttribute('color',new THREE.Float32BufferAttribute(bankColors,3));
  bank.setAttribute('bankClearance',new THREE.Float32BufferAttribute(bankClearance,1));
  bank.computeVertexNormals();mesh(terrain,bank,surface);
  const heightAt=(x,z,followShore=false)=>{
    const u=clamp((x-x0)/step,0,cols-1),v=clamp((z-z0)/step,0,rows-1);
    const i=Math.min(cols-2,Math.floor(u)),j=Math.min(rows-2,Math.floor(v));
    // Waterside pavements follow the visible, clipped bank. In a cut DEM cell
    // the coarse triangle may include an underwater corner several metres below it.
    if(followShore)for(const t of shoreCells.get(i+j*(cols-1))??[]){
      const ax=points[t],az=points[t+2],bx=points[t+3]-ax,bz=points[t+5]-az;
      const cx=points[t+6]-ax,cz=points[t+8]-az,det=bx*cz-bz*cx;
      if(Math.abs(det)<.00001)continue;
      const b=((x-ax)*cz-(z-az)*cx)/det,c=(bx*(z-az)-bz*(x-ax))/det;
      if(b>=-.00002&&c>=-.00002&&b+c<=1.00002)
        return (1-b-c)*points[t+1]+b*points[t+4]+c*points[t+7]-.64;
    }
    const a=u-i,b=v-j,east=read(i+1,j),south=read(i,j+1);
    const ground=a+b<=1 ? read(i,j)*(1-a-b)+east*a+south*b
      : east*(1-b)+south*(1-a)+read(i+1,j+1)*(a+b-1);
    return ground-.64;
  };
  return {terrain,heightAt};
}

function avenueMaterials(mat,maps,shoreView,aerialNight) {
  const top=(label,color,surface)=>mat(label,color,{surface,side:THREE.DoubleSide,roughness:.90});
  const road=top('延伸段机动车道','#55565a','asphalt');
  const grass=top('江岸林地','#7c8863','grass');
  addLandCover(grass,maps.avenueCover,shoreView,aerialNight);
  const pool=texture(64,64,(c,w,h)=>{
    const glow=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    glow.addColorStop(0,'rgba(249,208,141,.66)');glow.addColorStop(.55,'rgba(210,157,97,.21)');glow.addColorStop(1,'rgba(210,157,97,0)');
    c.fillStyle=glow;c.fillRect(0,0,w,h);
  });
  return {
    road,asphalt:top('隧道口和应急车道沥青','#55565a','asphalt'),paving:top('沿江人行道灰石','#a5a8a5','pavers'),
    curb:top('沿江路缘与带石','#ada89a','concrete'),grass,
    bank:top('全线消落带块石','#afa99a','riverStone'),lower:top('近水卵石带','#756f64','riverStone'),
    cycle:top('绿道砖红骑行铺面','#91695d','asphalt'),white:mat('大道车道旧白漆','#c9c5b7',{roughness:.89}),
    yellow:mat('大道中央黄色标线','#d6a95c',{roughness:.89}),metal:mat('滨江深灰灯杆','#4e5959',{roughness:.60,metalness:.40}),
    bark:mat('延伸段乔木树皮','#736954',{roughness:.92}),lime:mat('行道树白灰根部','#c1bca9',{roughness:.98}),
    sprigs:new THREE.MeshStandardMaterial({map:maps.sprig,color:'#fff',side:THREE.DoubleSide,roughness:.95,alphaTest:.40,
      emissive:'#2c3729',emissiveIntensity:.22}),
    roadLamp:mat('沿江大道路灯暖白光源','#eee9de',{emissive:'#fff0da',emissiveIntensity:1.48}),
    lamp:mat('沿江路灯光源','#f4e5c5',{emissive:'#ffdfa4',emissiveIntensity:2.75}),
    pool:new THREE.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.65}),
  };
}

function joinWeight(distance) {
  return 1-smoothstep(Math.min(Math.abs(distance-coreStart),Math.abs(distance-coreEnd)),0,165);
}

function joinedPoint(s,section,offset,y,cityZ,cityY) {
  const point=across(section,offset,y),weight=joinWeight(s);
  // In plan the two terraces peel away from the channel towards the Yangtze.
  // Ease down the last paved steps and carry their trees and lamps with them.
  if(s>14990&&s<15300&&offset>18.25) {
    const west=s<15144,edge=riverMouth[west?0:1];
    const taper=(1-smoothstep(Math.abs(s-edge),0,108))*smoothstep(offset,18.25,Math.max(39,section.bank));
    point[0]+=(west?-45:54)*taper;
    point[1]-=4.8*taper*clamp(y/grade,0,1);
  }
  if(weight>0) {
    const {x}=section;
    point[0]=lerp(point[0],x,weight);
    point[1]=lerp(y,cityY??y+pathY-.166-grade,weight);
    point[2]=lerp(point[2],cityZ??road(x)+offset,weight);
  }
  return point;
}

function ribbon(node,material,rows,edge) {
  const geometry=new THREE.BufferGeometry(),xyz=[],uv=[],indices=[];
  for(let i=0;i<rows.length;i++) {
    const [s,section]=rows[i];
    for(const [offset,y,cityZ,cityY] of edge(s,section)) {
      xyz.push(...joinedPoint(s,section,offset,y,cityZ,cityY));
      uv.push(s*.37,offset*.37);
    }
    if(i) {const n=i*2;indices.push(n-2,n-1,n,n,n-1,n+1);}
  }
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);geometry.computeVertexNormals();mesh(node,geometry,material);
}

function boulevard(node,m,rows,inlet) {
  const h=grade;
  const band=(material,a,b,y)=>ribbon(node,material,rows,()=>[[a,y],[b,y]]);
  const tunnel=rows[0][0]>=data.tunnel[0]&&rows.at(-1)[0]<=data.tunnel[1];
  if(tunnel) {
    band(m.grass,-13,13,h-.03);
    band(m.asphalt,-18,-13,h+.02);
  } else {
    const roadBand=(material,a,b,height)=>ribbon(node,material,rows,(s,{x})=>[
      [a,roadLevel(s)+height,road(x)+a*(a<0?13.2/12.6:12.9/12.6)],
      [b,roadLevel(s)+height,road(x)+b*(b<0?13.2/12.6:12.9/12.6)],
    ]);
    roadBand(m.road,-12.6,12.6,0);
    for(const edge of [-12.33,12.33])roadBand(m.white,edge-.06,edge+.06,.026);
    for(const edge of [-.20,.20])roadBand(m.yellow,edge-.075,edge+.075,.030);
    for(const side of [-1,1])ribbon(node,m.curb,rows,s=>[[12.6*side,roadLevel(s)],[12.7*side,h+.12]]);
  }
  for(const side of [-1,1]){
    band(m.paving,13.0*side,18.25*side,h+.12);
    band(m.curb,12.60*side,13.00*side,h+.16);
  }
  if(inlet)return;
  ribbon(node,m.grass,rows,(s,sec)=>[
    [18.23,h+.03,road(sec.x)+13],[fromWater(sec,23.8),h-.04,park(sec.x)-7],
  ]);
  band(m.grass,-100,-18.25,h-.08);
  const terrace=(material,from,to)=>ribbon(node,material,rows,(s,sec)=>{
    const section=joinWeight(s)>0?bankSection(sec.x):null;
    return [from,to].map(([back,y,cityEdge,cityHeight])=>{
      const offset=fromWater(sec,back);
      if(!section)return [offset,y];
      const [grade,z]=typeof cityEdge==='number'?section(cityEdge):[cityHeight,cityEdge(sec.x)];
      return [offset,y,z,grade];
    });
  });
  const cycleEdge=[23.8,h+.015,x=>park(x)-7.23,pathY-.092];
  const cycleEnd=[20.9,h+.015,x=>park(x)-6.95,pathY-.095];
  const top=[16,h+.012,0],foot=[.4,1,8];
  terrace(m.cycle,cycleEdge,cycleEnd);
  terrace(m.paving,cycleEnd,top);
  terrace(m.curb,top,[15.4,h-.36,0]);
  const steps=[[15.4,h-.36,0],[12.1,6.98,1],[11.9,6.85,2],[8.2,4.64,3],[5.9,4.62,4],
    [4.7,3.83,5],[3.7,3.17,6],[2.1,2.12,7],foot];
  for(let i=1;i<steps.length;i++)terrace(i===4?m.paving:m.bank,steps[i-1],steps[i]);
  const base=[-.25,.72,x=>north(x)-7,1.60];
  terrace(m.lower,foot,base);
  terrace(m.lower,base,[-3.6,-.65,x=>north(x)+1,-.70]);
}

function streetscape(node,m,start,end,inlet,roadLamps) {
  const trunks=[],bases=[],limbs=[],leaves=[],white=[],posts=[],heads=[],roadHeads=[],pools=[],rails=[];
  const rnd=randomFrom(1429+Math.round(start)),cube=new THREE.BoxGeometry();
  const pose=(s,p,n,y,scale)=>({pos:joinedPoint(s,p,n,y),scale,rotation:[0,-Math.atan2(p.tz,p.tx),0]});
  const noGarden=s=>[7696,7906,craneSite.distance,8476,9092,9609,16043,20528].some(center=>Math.abs(s-center)<55);
  for(let s=Math.ceil(start/12)*12;s<end;s+=12){
    const p=avenueSection(s);
    const openRoad=s<data.tunnel[0]||s>data.tunnel[1];
    if(openRoad)for(const n of [-8.35,-4.16,4.16,8.35])white.push(pose(s,p,n,roadLevel(s)+.02,[4.7,.025,.12]));
    if(openRoad&&s%36===0){
      const urban=1-smoothstep(s,10500,14000);
      for(const side of [-1,1]) {
        const n=side*13.56,head=n-side*2.12;
        posts.push(pose(s,p,n,grade+3.93,[.17,7.84,.18]));
        posts.push(pose(s,p,n-side*1.02,grade+7.81,[.094,.11,2.14]));
        roadHeads.push(pose(s,p,head,grade+7.77,[.23,.10,.62]));
        roadLamps.push({along:s,across:head,height:grade+7.77-roadLevel(s),throwIn:-side*(side>0?4.45:5.65),
          color:side>0?[1,.87,.69]:[1,.94,.83],power:(.43+.23*urban)*(1+.13*Math.sin(s*.061+side))});
      }
    }
    if(inlet){
      if(s<riverMouth[0]||s>riverMouth[1])for(const n of [-18.36,18.36]) {
        rails.push(pose(s,p,n,grade+.87,[12,.087,.093]));
        rails.push(pose(s,p,n,grade+.46,[.09,.91,.09]));
      }
      continue;
    }
    if(s%48===0&&p.bank>29&&p.bank<260){
      const n=fromWater(p,16.6);
      posts.push(pose(s,p,n,grade+1.98,[.13,3.93,.13]));
      posts.push(pose(s,p,n-.43,grade+3.91,[.14,.12,1.02]));
      heads.push(pose(s,p,n-.88,grade+3.81,[.28,.16,.39]));
      pools.push({pos:joinedPoint(s,p,n-1.78,grade+.095),scale:[8.4,6.2,1],rotation:[-Math.PI/2,0,-Math.atan2(p.tz,p.tx)]});
    }
    for(const [row,n] of [[0,-21-rnd()*2.8],[1,21.1+rnd()*2.5],[2,fromWater(p,27)-rnd()*2.3]]){
      if((row>0&&noGarden(s))||(row===2&&(p.bank<55||(s>8760&&s<9170)||rnd()<.23)))continue;
      const x=p.x-p.tz*n,z=p.z+p.tx*n,height=5.6+rnd()*3.15,base=grade+.045;
      trunks.push({pos:[x,base+height*.29,z],scale:[.17,height*.58,.17]});
      bases.push({pos:[x,base+.48,z],scale:[.18,.97,.18]});
      const tint=new THREE.Color().setHSL(.19+rnd()*.085,.19+rnd()*.13,.67+rnd()*.14);
      for(let k=0;k<8;k++){
        const a=k*2.40+rnd()*.75,level=k/8,rad=height*(.31-.18*level)*(.65+rnd()*.35);
        const tip=new THREE.Vector3(x+Math.cos(a)*rad,base+height*(.59+.36*level),z+Math.sin(a)*rad);
        const root=new THREE.Vector3(x,base+height*(.31+.16*level),z),arm=tip.clone().sub(root);
        limbs.push({pos:root.lerp(tip,.5).toArray(),scale:[.073,arm.length(),.073],
          quaternion:new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),arm.normalize())});
        const w=height*(.17+rnd()*.06);
        for(let j=0;j<12;j++){
          const b=j*2.40+a,vertical=rnd()*2-1,ring=Math.sqrt(1-vertical*vertical);
          leaves.push({pos:[tip.x+Math.cos(b)*w*ring,tip.y+vertical*w*.74,tip.z+Math.sin(b)*w*ring],
            scale:[w*(.83+rnd()*.53),w*(.83+rnd()*.50),1],color:tint,
            rotation:[(rnd()-.5)*1.8,-b+Math.PI*.5,(rnd()-.5)*1.04]});
        }
      }
    }
  }
  for(const [material,items] of [[m.white,white],[m.metal,posts],[m.metal,rails],[m.lamp,heads],[m.roadLamp,roadHeads]]) {
    instances(node,cube,material,items);
  }
  const stem=new THREE.CylinderGeometry(.77,1,1,7);
  instances(node,stem,m.bark,trunks);instancesByCell(node,stem,m.bark,limbs,260);instances(node,stem,m.lime,bases);
  instancesByCell(node,new THREE.PlaneGeometry(),m.sprigs,leaves,260);
  instances(node,new THREE.PlaneGeometry(),m.pool,pools);
}

function sportsCourt(parent,mat,m) {
  const s=avenueSection(courtsAt),node=group(parent,'伍家岗桥下球场');
  node.position.set(...across(s,48,grade+.13));
  node.rotation.y=-Math.atan2(s.tz,s.tx);
  const playing=mat('桥下球场青绿色弹性铺面','#54867e',{roughness:.95});
  const key=mat('桥下球场陶红色禁区','#a57561',{roughness:.95});
  for(const court of [-16.5,16.5]){
    box(node,playing,court,0,0,29,.10,16);
    for(const side of [-1,1]){
      box(node,m.white,court,.067,side*7.55,28.1,.018,.075);
      box(node,m.white,court+side*14,.067,0,.082,.018,15.1);
      box(node,key,court+side*11.69,.064,0,4.44,.018,4.77);
      const bx=court+side*12.86;
      beam(node,m.metal,[bx+side*2.54,.02,0],[bx+side*2.54,2.01,0],.13,.14);
      beam(node,m.metal,[bx+side*2.54,2.01,0],[bx,3.21,0],.12);
      box(node,m.curb,bx,3.33,0,.09,1.02,1.73);
      const hoop=mesh(node,new THREE.TorusGeometry(.23,.022,6,18),key,bx-side*.25,3.05,0);
      hoop.rotation.x=Math.PI/2;
    }
    box(node,m.white,court,.067,0,.08,.018,15.1);
    const rim=mesh(node,new THREE.TorusGeometry(1.82,.042,6,40),m.white,court,.078,0);
    rim.rotation.x=Math.PI/2;
  }
  batchStatic(node);
}

function tunnelEnds(parent,m) {
  for(const [i,d] of data.tunnel.entries()){
    const s=avenueSection(d),node=group(parent,'沿江隧道洞口');
    node.position.set(...across(s,0,grade+.025));node.rotation.y=-Math.atan2(s.tz,s.tx)+(i?Math.PI:0);
    for(const side of [-1,1]) {
      box(node,m.curb,5,-1.0,side*12.72,12.4,4.85,.41);
      beam(node,m.curb,[-29,.15,side*12.72],[-1.25,1.30,side*12.72],.31,.33);
    }
    box(node,m.curb,3.3,1.40,0,9.0,.34,25.85);
    box(node,m.asphalt,5.3,-3.45,0,14,.17,25);
    box(node,m.metal,11.2,-1.1,0,.24,4.53,25);
    for(const offset of [-8,-4,4,8])box(node,m.lamp,-1.24,1.19,offset,.12,.063,.58);
    batchStatic(node);
  }
}

function buildInlandRoads(parent,mat,heightAt) {
  const surface=mat('滨江后街道路','#b8b4b2',{vertexColors:true,roughness:.96,side:THREE.DoubleSide});
  const geometry=new THREE.BufferGeometry(),positions=[],colors=[],indices=[];
  for(const [width,points] of aerialContext.streets) {
    const main=width>=10;
    const pavement=new THREE.Color(main?'#716e6a':'#545358');
    for(const [i,[x,z]] of points.entries()) {
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)||1;
      const offsetX=-dz/length*width*.5,offsetZ=dx/length*width*.5;
      const tint=pavement.clone().multiplyScalar(.81+.19*Math.sin(.092*x+.071*z));
      const n=positions.length/3;
      for(const side of [-1,1]) {
        const px=x+side*offsetX,pz=z+side*offsetZ;
        positions.push(px,heightAt(px,pz)+.10,pz);
        colors.push(tint.r,tint.g,tint.b);
      }
      if(i) indices.push(n-2,n-1,n,n,n-1,n+1);
    }
  }
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  mesh(parent,geometry,surface);
}

export function buildAvenue(parent,mat,maps,addTraffic,aerialNight,roadNight,boat) {
  const root=group(parent,'沿江大道 · 葛洲坝至宜昌长江公路大桥');
  const shoreView={value:0};
  const {terrain,heightAt}=hills(root,mat,maps,shoreView,aerialNight);
  const m=avenueMaterials(mat,maps,shoreView,aerialNight),chunks=[],roadLamps=[];
  m.bank.emissiveMap=m.bank.map;m.bank.emissive.set('#8d8374');
  const blocks=buildAvenueBlocks(root,mat,maps,data.blocks,heightAt,data.axes.locks.flat());
  const bridges=buildAvenueBridges(root,mat,heightAt,addTraffic),landmarks=buildAvenueLandmarks(root,mat,m,maps);
  const animated=addTraffic(root,mat,136,(fraction,time,lane,index)=>{
    const sign=lane<2?1:-1;
    // The downtown traffic is already part of the detailed scene.
    const outer=avenueLength-(coreEnd-coreStart);
    const travel=THREE.MathUtils.euclideanModulo(fraction*outer+sign*time*(8.8+(index%6)*.52),outer);
    const s=travel<coreStart?travel:travel+coreEnd-coreStart;
    const section=avenueSection(s),offset=sign*(lane%2?6.15:9.93);
    const pos=joinedPoint(s,section,offset,s>=data.tunnel[0]&&s<=data.tunnel[1]?grade-4.55:roadLevel(s)+.035);
    return [...pos,-Math.atan2(section.tz,section.tx)+(sign<0?Math.PI:0)];
  });
  const cuts=[0,coreStart,coreEnd,...canalGap,...riverMouth,...data.tunnel,avenueLength];
  for(let s=650;s<avenueLength;s+=650)cuts.push(s);
  cuts.sort((a,b)=>a-b);
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i];
    if(a>=coreStart&&b<=coreEnd)continue;
    const piece=group(root,'道路、岸坡和林带'),rows=[];
    for(let s=a;s<b;s+=9)rows.push([s,avenueSection(s)]);
    rows.push([b,avenueSection(b)]);
    const inlet=(a>=riverMouth[0]&&b<=riverMouth[1])||(a>=canalGap[0]&&b<=canalGap[1]);
    boulevard(piece,m,rows,inlet);
    batchStatic(piece);
    streetscape(piece,m,a,b,inlet,roadLamps);
    fixLocalTransforms(piece);
    chunks.push({piece,a,b});
  }
  lightRoadSurface(m.road,roadNight,roadLamps,{first:0,last:avenueLength,left:-13,right:13,unit:1/.37,columns:8192});
  sportsCourt(root,mat,m);tunnelEnds(root,m);
  const animateBoats=buildRiverside(root,mat,m,boat,heightAt);
  const updateZhongnan=buildZhongnan(root,mat,m);
  const context=group(root,'江岸后排街区');
  const terrainAt=(x,z)=>heightAt(x,z)+.64;
  const background=buildAvenueBlocks(context,mat,maps,aerialContext.blocks,terrainAt,[],.91);
  const inlandRoads=group(context,'后排街网');
  buildInlandRoads(inlandRoads,mat,terrainAt);
  root.matrixAutoUpdate=false;
  fixLocalTransforms(terrain);
  fixLocalTransforms(context);
  let lastDistance,lastDusk,lastAlongWater,lastAerial;
  return {root,update(distance,dusk,time,alongWater,aerial,entering) {
    if(distance!==lastDistance||alongWater!==lastAlongWater) {
      shoreView.value=Number(alongWater);
      inlandRoads.visible=alongWater||distance<coreStart||distance>coreEnd;
      terrain.visible=alongWater||distance<coreStart||distance>coreEnd;
      for(const {piece,a,b} of chunks) piece.visible=alongWater||(distance>a-3600&&distance<b+3600);
    }
    if(dusk!==lastDusk) {
      blocks.setDusk(dusk);bridges.setDusk(dusk);
      background.setDusk(dusk);
      m.bank.emissiveIntensity=.17-.14*dusk;
      m.roadLamp.emissiveIntensity=1.48*(1-.91*dusk);
      m.sprigs.emissiveIntensity=.09+.12*dusk;
      m.pool.opacity=.75*(1-.93*dusk);m.lamp.emissiveIntensity=2.75*(1-.90*dusk);
    }
    if(distance!==lastDistance||dusk!==lastDusk||alongWater!==lastAlongWater||aerial!==lastAerial) {
      landmarks.updateLighting(dusk,distance,alongWater,aerial);
    }
    lastDistance=distance;lastDusk=dusk;lastAlongWater=alongWater;lastAerial=aerial;
    animated(time);bridges.animate(time,distance);landmarks.updateTime(time);blocks.setTime(time);
    updateZhongnan(distance,dusk,time,alongWater);
    return animateBoats(time,distance,dusk,entering);
  }};
}
