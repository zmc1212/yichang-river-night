import * as THREE from 'three';
import { approachEnd, approachPiers, boxBottomWidth, boxDepth, deckHeightAt, deckWidth,
  mainEnd, spanLengths, supportStations, towerSpecs } from './bridge-layout.js';
import { buildPylons } from './bridge-pylons.js';
import { addBridgeFloodlights, addBridgeLampHalos, addFasciaLights, addLampEmission, lightBridgeRoad } from './bridge-lighting.js';

const edge=deckWidth*.5;
const wingRoot=edge-3.5;
const bottom=boxBottomWidth*.5;
const stations=towerSpecs.map(tower=>tower.x);
const median=[[-mainEnd,stations[0]-8],[stations[0]+8,-8],[8,stations[2]-8],[stations[2]+8,mainEnd]];
const ranges=[-approachEnd,-mainEnd,mainEnd,approachEnd];

function segment(a,b,step) {
  const divisions=Math.ceil((b-a)/step);
  return Array.from({length:divisions+1},(_,i)=>THREE.MathUtils.lerp(a,b,i/divisions));
}

function crossSection(x) {
  const end=THREE.MathUtils.smoothstep(Math.abs(x),mainEnd,mainEnd+40);
  const y=deckHeightAt(x);
  const heel=THREE.MathUtils.lerp(bottom,5.95,end);
  const depth=THREE.MathUtils.lerp(boxDepth,2.15,end);
  return [
    [-edge,deckHeightAt(x,-edge)],[0,y],[edge,deckHeightAt(x,edge)],
    [edge,y-.41],[wingRoot,y-.57],[heel,y-depth],[-heel,y-depth],[-wingRoot,y-.57],[-edge,y-.41],
  ];
}

function mainGirder(api,materials) {
  const xs=ranges.flatMap((x,i)=>i===0?[x]:segment(ranges[i-1],x,12).slice(1));
  const sections=xs.map(crossSection);
  const corners=sections[0].length;
  const positions=[], uv=[];
  const faces=materials.map(()=>[]);
  const surfaceBySide=[0,0,1,2,3,4,3,2,1];
  for(let side=0;side<corners;side++){
    const next=(side+1)%corners;
    const target=faces[surfaceBySide[side]];
    const base=positions.length/3;
    for(let i=0;i<sections.length;i++){
      const [z1,y1]=sections[i][side], [z2,y2]=sections[i][next];
      positions.push(xs[i],y1,z1,xs[i],y2,z2);
      uv.push(xs[i]/4.6,0,xs[i]/4.6,Math.hypot(y2-y1,z2-z1)/2.6);
      if(i){
        const n=base+i*2;
        target.push(n-2,n-1,n,n,n-1,n+1);
      }
    }
  }

  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(faces.flat());
  let offset=0;
  for(const [material,indices] of faces.entries()){
    geometry.addGroup(offset,indices.length,material);
    offset+=indices.length;
  }
  geometry.computeVertexNormals();
  api.mesh(geometry,materials).name='主梁 · 23米桥面与5米倒梯形箱底';
}

function bridgeSupports(api,concrete,seat,steel) {
  const {box,cyl,material}=api;
  const wetConcrete=material('#878b82',{surface:'concrete',roughness:.95});
  const bearingRubber=material('#40474a',{roughness:.94});
  for(const sign of [-1,1])for(const station of [...supportStations,...approachPiers]){
    const x=sign*station;
    const section=crossSection(x);
    const [halfBottom,beamBottom]=section[5];
    const atJoint=station===mainEnd;
    const bearing=atJoint?.52:.38;
    const pierTop=beamBottom-bearing-.72;
    const base=-2.1;
    const upperRadius=atJoint?1.92:1.77, lowerRadius=atJoint?2.12:1.93;
    const height=pierTop-base;
    cyl(upperRadius,lowerRadius,height,x,(pierTop+base)*.5,0,concrete,28);
    if(station<mainEnd){
      cyl(lowerRadius-.013,lowerRadius+.025,1.38,x,.12,0,wetConcrete,28);
      cyl(lowerRadius+.17,lowerRadius+.22,.40,x,-.12,0,wetConcrete,28);
    }
    box(atJoint?5.22:4.15,.19,2*halfBottom+.63,x,pierTop+.625,0,concrete);
    box(atJoint?5.04:3.96,.64,2*halfBottom+.38,x,pierTop+.265,0,concrete);
    for(const side of [-1,1]){
      const z=side*Math.min(halfBottom-.91,1.63);
      box(1.69,bearing,1.60,x,beamBottom-bearing*.5,z,bearingRubber);
      box(1.93,.083,1.83,x,beamBottom-bearing+.052,z,steel);
      box(1.91,.065,1.79,x,beamBottom-.037,z,seat);
    }
  }
}

function deckJoint(api,x,material) {
  const profile=crossSection(x);
  for(let side=3;side<8;side++){
    const a=profile[side], b=profile[side+1];
    api.beam([x,a[1]-.008,a[0]],[x,b[1]-.008,b[0]],.047,.025,material);
  }
}

function deckDetails(api,materials) {
  const {mesh,box,instance}=api;
  const {concreteLight,asphalt,paving,steel,red,whiteMark,yellowMark,joints}=materials;

  function roadQuad(x0,x1,z0,z1,offset,material,tile=6) {
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute([
      x0,deckHeightAt(x0,z0)+offset,z0,x1,deckHeightAt(x1,z0)+offset,z0,
      x1,deckHeightAt(x1,z1)+offset,z1,x0,deckHeightAt(x0,z1)+offset,z1,
    ],3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute([x0/tile,z0/tile,x1/tile,z0/tile,x1/tile,z1/tile,x0/tile,z1/tile],2));
    geometry.setIndex([0,2,1,0,3,2]);
    geometry.computeVertexNormals();
    mesh(geometry,material);
  }

  function line(values,z,height,radius,material) {
    const points=values.map(x=>new THREE.Vector3(x,deckHeightAt(x,z)+height,z));
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),Math.max(4,points.length-1),radius,6,false),material);
  }

  function redRail(values,z) {
    // Both red tubes sit above a pale continuous kerb with a sloping shoulder.
    const vertices=[],uvs=[],indices=[];
    const profile=[[-.17,.025],[-.17,.245],[-.115,.365],[.115,.365],[.17,.245],[.17,.025]];
    for(let side=1;side<profile.length;side++){
      const first=vertices.length/3;
      for(const [i,x] of values.entries()){
        for(const [offset,height] of [profile[side-1],profile[side]]) {
          vertices.push(x,deckHeightAt(x,z+offset)+height,z+offset);
          uvs.push(x/3.5,(offset+height)/2);
        }
        const n=first+i*2;
        if(i)indices.push(n-2,n-1,n,n,n-1,n+1);
      }
    }
    const base=new THREE.BufferGeometry();
    base.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    base.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
    base.setIndex(indices);base.computeVertexNormals();
    mesh(base,concreteLight);
    line(values,z,.93,.071,red);
    line(values,z,.58,.061,red);
  }

  const thinPosts=[], majorPosts=[], roadPosts=[];
  for(let range=1;range<ranges.length;range++){
    const ticks=segment(ranges[range-1],ranges[range],12);
    for(let i=1;i<ticks.length;i++){
      const a=ticks[i-1], b=ticks[i];
      roadQuad(a,b,-9.3,0,.032,asphalt,4.3);
      roadQuad(a,b,0,9.3,.032,asphalt,4.3);
      for(const side of [-1,1]){
        const z=side>0?[9.26,11.34]:[-11.34,-9.26];
        roadQuad(a,b,...z,.183,paving,2.5);
        const edgeMark=range===2?yellowMark:whiteMark;
        roadQuad(a,b,side>0?8.97:-9.10,side>0?9.10:-8.97,.042,edgeMark);
      }
    }
    for(const side of [-1,1]){
      line(ticks,side*11.33,1.41,.043,steel);
      line(ticks,side*11.33,.32,.033,steel);
      line(ticks,side*11.33,1.17,.027,steel);
      redRail(ticks,side*9.34);
    }
  }
  for(const [first,last] of median){
    const values=segment(first,last,12);
    for(let i=1;i<values.length;i++){
      const a=values[i-1], b=values[i];
      roadQuad(a,b,-1.4,0,.181,paving,2.4);
      roadQuad(a,b,0,1.4,.181,paving,2.4);
      for(const sign of [-1,1]){
        const [z0,z1]=sign>0?[1.24,1.40]:[-1.40,-1.24];
        roadQuad(a,b,z0+sign*.25,z1+sign*.25,.043,yellowMark);
      }
    }
    for(const z of [-1.34,1.34]){
      redRail(values,z);
      for(let x=first+.35;x<last;x+=2.8){
        roadPosts.push({pos:[x,deckHeightAt(x,z)+.64,z],scale:[.13,.59,.10]});
      }
    }
    for(const x of [first,last]){
      const end=box(.47,.31,2.68,x,deckHeightAt(x)+.16,0,concreteLight);
      end.rotation.z=x>0?-.012:.012;
    }
  }

  for(let x=-approachEnd+4;x<approachEnd-10;x+=15){
    for(const z of [-5.37,5.37])roadQuad(x,x+6,z-.074,z+.074,.04,whiteMark);
  }
  for(let x=-approachEnd;x<=approachEnd;x+=2.8)for(const side of [-1,1]){
    const outer=side*11.33, inner=side*9.34;
    majorPosts.push({pos:[x,deckHeightAt(x,outer)+.77,outer],scale:[.088,1.24,.09]});
    roadPosts.push({pos:[x,deckHeightAt(x,inner)+.64,inner],scale:[.13,.59,.10]});
  }
  for(let x=-approachEnd+1;x<approachEnd-1;){
    for(const z of [-11.33,11.33]) thinPosts.push({pos:[x,deckHeightAt(x,z)+.775,z],scale:[.037,1.09,.038]});
    x+=Math.abs(x)<mainEnd?.48:.84;
  }
  instance(new THREE.BoxGeometry(),steel,thinPosts).name='外沿行人护栏';
  instance(new THREE.BoxGeometry(),steel,majorPosts);
  instance(new THREE.BoxGeometry(),materials.railFoot,roadPosts);

  for(const sign of [-1,1]){
    for(const x of [mainEnd,650,900]){
      const station=sign*x;
      roadQuad(station-.065,station+.065,-11.4,0,.075,joints);
      roadQuad(station-.065,station+.065,0,11.4,.075,joints);
    }
  }
  for(let x=-mainEnd+4;x<mainEnd-3;x+=8) deckJoint(api,x,joints);
}

function bridgeStreetLamps(api,{steel,concreteLight},night,roadHalo) {
  const {mesh,box,cyl,plane,beam,texture,material,emitting,instance,customMaterial,font,rnd}=api;
  const lampShafts=[], lampHeads=[], lampLenses=[], lanterns=[], lanternCaps=[], halos=[];
  const amber=new THREE.Color('#ffd99a');
  for(let x=-1060;x<=1060;x+=39)for(const side of [-1,1]){
    const z=side*10.58,y=deckHeightAt(x,z);
    const height=8.3;
    lampShafts.push({pos:[x,y+height*.5+.20,z],scale:[.143,height,.143]});
    cyl(.23,.27,.24,x,y+.37,z,steel,8);
    const arm=[new THREE.Vector3(x,y+7.15,z),new THREE.Vector3(x,y+7.8,z-side*.36),
      new THREE.Vector3(x,y+8.35,z-side*1.35),new THREE.Vector3(x,y+8.47,z-side*2.4)];
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arm),8,.055,5,false),steel);
    const lampZ=z-side*2.54;
    lampHeads.push({pos:[x,y+8.47,lampZ],scale:[.42,.139,.83]});
    lampLenses.push({pos:[x,y+8.391,lampZ],scale:[.35,.036,.66],color:amber});
    if(Math.abs(x)<mainEnd+30) halos.push({pos:[x,y+8.34,lampZ],scale:[8.7,7.7,1],color:amber});
    if(Math.abs(x)<mainEnd){
      const lanternZ=z-side*.94;
      beam([x,y+7.90,z],[x,y+7.90,lanternZ],.049,.05,steel);
      for(let k=0;k<3;k++){
        lanterns.push({pos:[x,y+7.65-k*.40,lanternZ],scale:[.24,.20,.24]});
        lanternCaps.push({pos:[x,y+7.85-k*.40,lanternZ],scale:[.12,.065,.12]});
      }
    }
  }
  instance(new THREE.CylinderGeometry(.58,1,1,7),steel,lampShafts);
  const cube=new THREE.BoxGeometry();
  instance(cube,material('#778188',{roughness:.57,metalness:.34}),lampHeads);
  const lens=addLampEmission(customMaterial({color:'#d5cec0',roughness:.30}),night,4.35);
  instance(cube,lens,lampLenses).name='暖白路灯扩散板';
  addBridgeLampHalos(api,roadHalo,halos);
  instance(new THREE.SphereGeometry(1,7,5),emitting('#b52b35',.20),lanterns);
  instance(new THREE.CylinderGeometry(1,1,1,6),material('#cba95d'),lanternCaps);

  const nameTexture=texture(1792,448,(ctx,w,h)=>{
    ctx.fillStyle='#dbe0dc';ctx.fillRect(0,0,w,h);
    for(let i=0;i<4100;i++){
      ctx.fillStyle=`rgba(114,130,127,${rnd(i)*.06})`;
      ctx.fillRect(rnd(i*3)*w,rnd(i*3+1)*h,1.1+rnd(i)*2.1,1);
    }
    ctx.strokeStyle='#a4a6a0';ctx.lineWidth=2;
    for(const x of [w*.25,w*.5,w*.75]){ctx.beginPath();ctx.moveTo(x,h*.05);ctx.lineTo(x,h*.94);ctx.stroke();}
    ctx.fillStyle='#786948';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(176,500);
    ctx.fillText('夷陵长江大桥',w*.5,h*.43,w*.91);
    ctx.font=font(43,500);ctx.fillText('YILING YANGTZE BRIDGE',w*.5,h*.83,w*.70);
  });
  const slab=customMaterial({map:nameTexture,color:'#fff'}), brick=material('#874849',{surface:'concrete'});
  for(const sign of [-1,1])for(const side of [-1,1]){
    const x=sign*487,z=side*20.2,y=deckHeightAt(x,z)+.18;
    box(1.21,4.65,16.2,x,y+2.325,z,brick);
    box(1.34,.16,16.3,x,y+4.73,z,concreteLight);
    box(1.38,6.1,1.47,x,y+3.05,z-side*7.44,brick);
    plane(14.3,2.6,x+sign*.618,y+3.19,z+side*.43,slab,sign>0?Math.PI/2:-Math.PI/2);
  }
}

export function buildBridgeStructure(api) {
  const {material,emitting}=api;
  const night={value:1};
  const violetWash={value:0};
  const riverWash={value:0};
  const roadHalo={value:1};
  const floodlights=[];
  const concrete=material('#c5c9c3',{surface:'concrete',roughness:.86});
  const concreteLight=material('#e0e1d7',{surface:'concrete',roughness:.83});
  const steel=material('#a6aeaa',{metalness:.24,roughness:.57});
  const joints=material('#899194',{surface:'concrete',roughness:.93});
  const colors={
    concreteLight,steel,joints,
    asphalt:material('#4f5559',{surface:'asphalt',roughness:.91}),
    paving:material('#a39b91',{surface:'pavers',roughness:.88}),
    red:emitting('#b03539',.14), railFoot:material('#485052'),
    whiteMark:material('#ddd9c9',{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),
    yellowMark:material('#dfaa57',{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),
  };
  const redRailIntensity=colors.red.emissiveIntensity;
  mainGirder(api,[
    concrete,
    material('#39749b',{surface:'concrete',roughness:.77}),
    material('#a4aaa8',{surface:'concrete',roughness:.89}),
    material('#b6b9b1',{surface:'concrete',roughness:.91}),
    material('#929a99',{surface:'concrete',roughness:.96}),
  ]);
  bridgeSupports(api,concreteLight,joints,steel);
  deckDetails(api,colors);
  bridgeStreetLamps(api,colors,night,roadHalo);
  const pylonInfo=buildPylons(api,colors,night,floodlights,violetWash,riverWash);
  lightBridgeRoad(colors,night,violetWash,floodlights);
  const floodHalos=addBridgeFloodlights(api,floodlights,night,violetWash);
  addFasciaLights(api,night,edge);
  return {deckHeightAt,deckWidth,mainSpan:mainEnd*2,spanLengths,towerLocations:stations,
    towerRises:towerSpecs.map(tower=>tower.rise),
    auxiliaryPiers:supportStations.slice(0,2).flatMap(x=>[-x,x]).sort((a,b)=>a-b),
    boxDepth,boxBottomWidth,...pylonInfo,setDusk(dusk,bridgeEvening,yilingRiver){
      night.value=1-.88*dusk;
      violetWash.value=bridgeEvening*(1-dusk);
      riverWash.value=yilingRiver*(1-dusk);
      colors.red.emissiveIntensity=redRailIntensity+.21*violetWash.value;
      roadHalo.value=night.value*(1-.67*violetWash.value);
      floodHalos.visible=violetWash.value>0;
    }};
}
