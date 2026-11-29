import * as THREE from 'three';
import { deckHeightAt, staysForTower, towerLengthAt, towerSpecs } from './bridge-layout.js';
import { bridgeLightColor } from './bridge-lighting.js';
import { addTowerCoordinates, finishPierGuard, finishTower } from './bridge-finishes.js';

const up = new THREE.Vector3(0,1,0);
const shoulderY = -6.85;
const openingHalf = 11.62;
const edgeBevel = .24;

function roundedRect(width,depth,corner,Path=THREE.Shape) {
  const a=width*.5, b=depth*.5, r=corner;
  const path=new Path();
  path.moveTo(-a+r,-b); path.lineTo(a-r,-b); path.quadraticCurveTo(a,-b,a,-b+r);
  path.lineTo(a,b-r); path.quadraticCurveTo(a,b,a-r,b);
  path.lineTo(-a+r,b); path.quadraticCurveTo(-a,b,-a,b-r);
  path.lineTo(-a,-b+r); path.quadraticCurveTo(-a,-b,-a+r,-b);
  return path;
}

function ring(api,{width,depth,corner,bottom,height,hole},material) {
  const section=roundedRect(width,depth,corner);
  if(hole) section.holes.push(roundedRect(...hole,THREE.Path));
  const geometry=new THREE.ExtrudeGeometry(section,{
    depth:height,bevelEnabled:true,bevelThickness:.082,bevelSize:.092,bevelSegments:2,curveSegments:10,
  });
  geometry.rotateX(-Math.PI/2);
  return api.mesh(geometry,material,0,bottom,0);
}

function centerPierGuard(api,{wall,rim,oxidized,rubber,steel,red}) {
  const opening=[15.65,22.48,2.02];
  ring(api,{width:18.3,depth:25.5,corner:2.9,bottom:.08,height:4.04,hole:opening},wall).name='中墩围护外墙';
  ring(api,{width:18.57,depth:25.75,corner:3,bottom:4.09,height:.21,hole:opening},rim).name='防撞围护压顶与开口';
  ring(api,{width:21.35,depth:28.55,corner:3.87,bottom:-.61,height:.99},oxidized).name='中墩水线护圈';
  ring(api,{width:21.48,depth:28.67,corner:3.94,bottom:.081,height:.18},rubber).name='水线护舷';
  ring(api,{width:20.95,depth:28.16,corner:3.74,bottom:.39,height:.12},oxidized);
  for(const side of [-1,1]){
    for(let x=-6.0;x<=6.0;x+=1.05){
      api.box(.18,.29,.21,x,.30,side*14.24,rubber);
    }
    for(let z=-8.4;z<=8.4;z+=1.05){
      api.box(.21,.29,.18,side*10.66,.30,z,rubber);
    }
    for(const end of [-1,1]){
      api.box(.34,.14,.39,side*7.6,4.44,end*11.6,steel);
      api.cyl(.081,.105,.94,side*7.6,4.98,end*11.6,rim,14);
      for(const level of [4.73,5.04,5.35]) api.cyl(.083,.084,.128,side*7.6,level,end*11.6,red,14);
      api.box(.45,2.30,.077,side*7.48,2.16,end*12.76,rim);
      for(let i=0;i<6;i++){
        api.box(i%2===0?.27:.19,.035,.026,side*7.48+(i%2)*.04,1.23+i*.34,end*12.81,rubber);
      }
    }
    for(const shift of [-1,1]){
      api.beam([side*9.22,.54,shift*8.4],[side*9.22,3.97,shift*8.4],.048,.048,oxidized);
    }
  }
}

function silhouette(tower) {
  const {baseDepth,halfAtBase,halfAtShoulder,crownHalf,opening,rise,split}=tower;
  const section=new THREE.Shape();
  section.moveTo(-halfAtBase,-baseDepth);
  section.lineTo(-halfAtBase-.52,-baseDepth+4.5);
  section.lineTo(-halfAtShoulder+3.85,-9.35);
  section.lineTo(-halfAtShoulder,shoulderY);
  section.lineTo(-crownHalf-.48,split-2.1);
  section.quadraticCurveTo(-crownHalf,split-.14,-crownHalf,split+1.38);
  section.lineTo(-crownHalf,rise-.10);
  section.lineTo(-.83,rise-.10);
  section.lineTo(-.70,rise-.64);
  section.quadraticCurveTo(0,rise-1.03,.70,rise-.64);
  section.lineTo(.83,rise-.10);
  section.lineTo(crownHalf,rise-.10);
  section.lineTo(crownHalf,split+1.38);
  section.quadraticCurveTo(crownHalf,split-.14,crownHalf+.48,split-2.1);
  section.lineTo(halfAtShoulder,shoulderY);
  section.lineTo(halfAtShoulder-3.85,-9.35);
  section.lineTo(halfAtBase+.52,-baseDepth+4.5);
  section.lineTo(halfAtBase,-baseDepth);
  section.closePath();

  const arch=new THREE.Path();
  arch.moveTo(-openingHalf,0);
  arch.lineTo(-1.62,opening-1.32);
  arch.quadraticCurveTo(-1.13,opening+.11,0,opening+.11);
  arch.quadraticCurveTo(1.13,opening+.11,1.62,opening-1.32);
  arch.lineTo(openingHalf,0);
  arch.closePath();
  section.holes.push(arch);
  return section;
}

function capAt(tower,y) {
  return towerLengthAt(tower,y)*(.5+edgeBevel/tower.lengthAtHead);
}

function pylon(api,tower,concrete,blue) {
  const y=deckHeightAt(tower.x);
  const shape=silhouette(tower);
  const depth=tower.lengthAtHead;
  const geometry=new THREE.ExtrudeGeometry(shape,{
    depth,bevelEnabled:true,bevelThickness:edgeBevel,bevelSize:.24,bevelOffset:-.12,
    bevelSegments:3,steps:1,curveSegments:12,
  });
  geometry.translate(0,0,-depth/2);
  geometry.rotateY(Math.PI/2);
  const pos=geometry.attributes.position;
  const uv=geometry.attributes.uv;
  for(let i=0;i<pos.count;i++){
    const level=pos.getY(i);
    const length=towerLengthAt(tower,level);
    pos.setX(i,pos.getX(i)*length/depth);
    uv.setXY(i,(pos.getZ(i)+pos.getX(i)*.37)/5.1,level/4.2);
  }
  geometry.computeVertexNormals();
  addTowerCoordinates(geometry,tower,y);
  const node=api.mesh(geometry,concrete,tower.x,y,0);
  node.name=tower.x===0?'中塔 · 长直塔柱与实腹宽肩墩':'边塔 · 倒Y塔柱与实腹宽肩墩';

  for(const face of [-1,1])for(const side of [-1,1]){
    const points=[], indices=[];
    const last=tower.rise-1.10;
    for(let i=0;i<=42;i++){
      const level=THREE.MathUtils.lerp(3.2,last,i/42);
      const outer=THREE.MathUtils.lerp(tower.halfAtShoulder,tower.crownHalf,
        THREE.MathUtils.clamp((level-shoulderY)/(tower.split-shoulderY),0,1));
      const inner=THREE.MathUtils.lerp(openingHalf,1.62,THREE.MathUtils.clamp(level/(tower.opening-1.32),0,1));
      const lower=level<tower.opening-1.32;
      const z=lower?(outer+inner)*.5:Math.max(tower.crownHalf*.47,outer*.53);
      const width=lower?Math.min(1.09,(outer-inner)*.57):.72;
      const x=face*(capAt(tower,level)+.027);
      points.push(x,level,side*z-width*.5,x,level,side*z+width*.5);
      if(i){const n=2*i;indices.push(n-2,n-1,n,n-1,n+1,n);}
    }
    const paint=new THREE.BufferGeometry();
    paint.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    addTowerCoordinates(paint,tower,y);
    paint.setIndex(indices);
    paint.computeVertexNormals();
    api.mesh(paint,blue,tower.x,y,0).name='塔柱蓝色饰带';
  }
}

function towerFixtures(api,tower,{steel,deck,shadow,marker},fixtures) {
  const y=deckHeightAt(tower.x), platformY=y+shoulderY+.35;
  const half=capAt(tower,shoulderY);
  const color=bridgeLightColor(tower.x);
  const {x}=tower;
  for(const side of [-1,1]){
    const outer=tower.halfAtShoulder;
    const rim=side*(outer+1.20), inner=side*(outer-3.6);
    api.box(half*2+2.52,.24,1.82,x,platformY,side*(outer+.45),deck);
    api.box(half*2+2.53,.21,.18,x,platformY-.19,rim,shadow);
    for(const level of [.43,.93]){
      api.beam([x-half-1.22,platformY+level,rim],[x+half+1.22,platformY+level,rim],.06,.062,steel);
    }
    for(let at=-half-1.22;at<=half+1.26;at+=1.25){
      api.box(.065,1.06,.065,x+at,platformY+.55,rim,steel);
      api.box(.10,.046,1.68,x+at,platformY+.145,side*(outer+.42),steel);
    }

    for(const face of [-1,1]){
      const end=x+face*(half+1.22), catwalk=x+face*(half+.66);
      api.box(1.15,.21,Math.abs(rim-inner),catwalk,platformY,(rim+inner)*.5,deck);
      for(const level of [.43,.93]){
        api.beam([end,platformY+level,inner],[end,platformY+level,rim],.057,.057,steel);
      }
      for(let distance=0;distance<4.9;distance+=1.15){
        api.box(.057,1.02,.057,end,platformY+.56,inner+side*distance,steel);
      }
      for(const across of [outer-1.65,outer+.63]){
        const z=side*across;
        api.beam([catwalk,platformY-.06,z],[x+face*(half-.10),platformY-1.53,z],.21,.23,shadow);
        api.box(.22,.30,.38,x+face*(half-.19),platformY-1.47,z,steel);
      }

      const atLevel=level=>[x+face*(capAt(tower,level)+.23),y+level,
        side*(outer-1.47-(level-shoulderY)*.275)];
      for(const rail of [-.245,.245]){
        const a=atLevel(shoulderY+.24), b=atLevel(-.53);
        a[2]+=rail; b[2]+=rail;
        api.beam(a,b,.051,.055,steel);
      }
      for(let level=shoulderY+.42;level<-.56;level+=.34){
        const [lx,ly,lz]=atLevel(level);
        api.beam([lx,ly,lz-.24],[lx,ly,lz+.24],.040,.042,steel);
      }

      if(face===1 || tower.x===0) {
        const lampX=x+face*(half+.46);
        fixtures.push({
          position:[lampX,platformY+.48,side*(outer+.59)],base:platformY+.12,
          direction:[-face*.18,.93,-side*.27],size:[.94,.50,.34],color,
        },{
          position:[lampX,platformY+.385,side*(outer-1.55)],base:platformY+.12,
          direction:[-face*.11,-.71,-side*.64],size:[.89,.43,.31],color,
        });
      }
    }
  }
  const crown=y+tower.rise;
  api.cyl(.052,.112,1.8,x,crown+.34,0,steel,12);
  api.cyl(.13,.17,.31,x,crown+.52,.015,shadow,14);
  api.cyl(.105,.115,.115,x,crown+.665,.015,marker,14);
}

function cylinderItem(from,to,radius) {
  const a=new THREE.Vector3(...from), b=new THREE.Vector3(...to);
  const delta=b.clone().sub(a);
  return {pos:a.lerp(b,.5).toArray(),scale:[radius,delta.length(),radius],
    quaternion:new THREE.Quaternion().setFromUnitVectors(up,delta.normalize())};
}

function lightStays(material,night) {
  const viewport=new THREE.Vector4();
  const pixelHeight={value:900};
  material.onBeforeRender=renderer=>{
    renderer.getCurrentViewport(viewport);
    pixelHeight.value=Math.max(1,viewport.w);
  };
  material.onBeforeCompile=shader=>{
    shader.uniforms.stayViewportHeight=pixelHeight;
    shader.uniforms.bridgeNight=night;
    // Keep distant stays visible near one pixel without changing the close-up diameter.
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        uniform float stayViewportHeight;
        varying vec3 stayTint;
        varying vec2 staySheath;
        varying float stayCoverage;
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        stayTint = vec3(1.);
        staySheath = vec2(position.y + .5,0.);
        stayCoverage = 1.;
        #ifdef USE_INSTANCING_COLOR
          stayTint = instanceColor;
        #endif
        #ifdef USE_INSTANCING
          float stayRadius = length(instanceMatrix[0].xyz);
          vec4 stayCenter = modelViewMatrix * vec4(instanceMatrix[3].xyz,1.);
          float stayPixelsPerMeter = .5*stayViewportHeight*projectionMatrix[1][1]/max(1.,-stayCenter.z);
          float stayScale = clamp(.50/(stayRadius*stayPixelsPerMeter),1.,3.0);
          transformed.xz *= stayScale;
          stayCoverage = 1./stayScale;
          staySheath.y = (position.y + .5) * length(instanceMatrix[1].xyz) * .81 + uv.x;
        #endif
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        uniform float bridgeNight;
        varying vec3 stayTint;
        varying vec2 staySheath;
        varying float stayCoverage;
      `)
      .replace('#include <color_fragment>',`#include <color_fragment>
        diffuseColor.rgb /= max(vec3(.002),stayTint);
        float wrap = (1.-smoothstep(.025,.13,abs(fract(staySheath.y)-.5))) * (1.-smoothstep(.12,.47,fwidth(staySheath.y)));
        diffuseColor.rgb *= (1.-wrap*.14)*mix(.74,1.,stayCoverage);
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float alongStay = clamp(staySheath.x,0.,1.);
        vec3 light = mix(stayTint,vec3(.91,.92,1.),.13+.23*(1.-alongStay));
        totalEmissiveRadiance += light * (.32+.61*pow(alongStay,1.38)) * bridgeNight * mix(.53,1.,stayCoverage);
      `);
  };
}

export function buildPylons(api,{steel,concreteLight},night,fixtures) {
  const {material,customMaterial,box,instance}=api;
  const towerMaterial=finishTower(material('#d9ddda',{
    surface:'concrete',roughness:.86,normalScale:new THREE.Vector2(.38,.38),
  }),night);
  const paint=finishTower(customMaterial({color:'#386ea5',side:THREE.DoubleSide,roughness:.77}),night);
  const darkSteel=material('#39434b',{roughness:.77,metalness:.24});
  const fenderPlate=finishPierGuard(material('#626b69',{roughness:.92,surface:'concrete'}));
  const wornSteel=finishPierGuard(material('#68554a',{roughness:.83,metalness:.18,surface:'concrete'}));
  const platform=material('#777e7b',{surface:'concrete',roughness:.91});
  const rubber=material('#323b3c',{roughness:.95});
  const ferrule=material('#909c9f',{roughness:.63,metalness:.43});
  const socket=material('#d5d8d6',{roughness:.77});
  const bands=material('#414c51',{roughness:.69,metalness:.27});
  const cables=[], sleeves=[], anchorShoes=[], collars=[], mouths=[], ferrules=[];
  const byTower=[];

  centerPierGuard(api,{wall:fenderPlate,rim:concreteLight,oxidized:wornSteel,rubber,steel,
    red:material('#a23831',{roughness:.79})});
  for(const tower of towerSpecs){
    pylon(api,tower,towerMaterial,paint);
    towerFixtures(api,tower,{steel,deck:platform,shadow:darkSteel,marker:api.emitting('#e95049',1.09)},fixtures);
    const stays=staysForTower(tower);
    byTower.push(stays.length);
    for(const {head,foot,direction} of stays){
      const start=new THREE.Vector3(...foot);
      const finish=new THREE.Vector3(...head);
      const delta=finish.clone().sub(start);
      const length=delta.length();
      const tangent=delta.normalize();
      const radius=.08+.03*THREE.MathUtils.clamp((length-47)/157,0,1);
      const anchorDistance=distance=>start.clone().addScaledVector(tangent,distance).toArray();
      const color=bridgeLightColor(foot[0]);
      cables.push({...cylinderItem(head,foot,radius),color});
      anchorShoes.push(cylinderItem(anchorDistance(-.42),anchorDistance(1.34),radius+.205));
      sleeves.push(cylinderItem(anchorDistance(1.04),anchorDistance(5.24),radius+.064));
      collars.push(cylinderItem(anchorDistance(.89),anchorDistance(1.17),radius+.218));
      for(const distance of [1.51,3.39,5.14]){
        ferrules.push(cylinderItem(anchorDistance(distance),anchorDistance(distance+.073),radius+.078));
      }
      mouths.push(cylinderItem(finish.clone().addScaledVector(tangent,-.28).toArray(),
        finish.clone().addScaledVector(tangent,-.77).toArray(),radius+.105));
      const road=deckHeightAt(foot[0],foot[2]);
      const base=box(.88,.20,.54,foot[0],road+.28,foot[2],concreteLight);
      base.rotation.z=-direction*.075;
      fixtures.push({
        position:[foot[0]+direction*.62,road+.475,foot[2]+Math.sign(foot[2])*.38],
        base:road+.22,direction:[-direction*.68,.66,-Math.sign(foot[2])*.11],size:[.73,.32,.24],color,
      });
    }
  }

  const cableMaterial=material('#b3bdbd',{roughness:.61});
  lightStays(cableMaterial,night);
  const tube=new THREE.CylinderGeometry(1,1,1,11);
  const rope=instance(tube,cableMaterial,cables);
  rope.name='中央索面 · 236根成对斜拉索';
  instance(tube,ferrule,sleeves).name='桥面斜拉索钢护套';
  instance(new THREE.CylinderGeometry(.76,1,1,14),socket,anchorShoes).name='白色锥形锚头';
  instance(tube,socket,collars);
  instance(tube,bands,ferrules);
  instance(new THREE.CylinderGeometry(.71,1,1,12),darkSteel,mouths).name='塔面索口';
  return {cableCount:rope.count,byTower};
}
