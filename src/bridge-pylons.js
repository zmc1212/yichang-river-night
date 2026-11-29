import * as THREE from 'three';
import { deckHeightAt, staysForTower, towerLengthAt, towerSpecs } from './bridge-layout.js';

const up = new THREE.Vector3(0,1,0);
const shoulderY = -6.85;
const openingHalf = 11.62;
const edgeBevel = .083;

function roundedRect(width,depth,corner,Path=THREE.Shape) {
  const a=width*.5, b=depth*.5, r=corner;
  const path=new Path();
  path.moveTo(-a+r,-b); path.lineTo(a-r,-b); path.quadraticCurveTo(a,-b,a,-b+r);
  path.lineTo(a,b-r); path.quadraticCurveTo(a,b,a-r,b);
  path.lineTo(-a+r,b); path.quadraticCurveTo(-a,b,-a,b-r);
  path.lineTo(-a,-b+r); path.quadraticCurveTo(-a,-b,-a+r,-b);
  return path;
}

function centerPierGuard(api,material,weathered) {
  // The rounded open collar and its darker waterline band are visible in the
  // reopening photos. The pier continues down through the opening.
  const ring=roundedRect(18.3,25.5,2.9);
  ring.holes.push(roundedRect(15.7,22.6,2.0,THREE.Path));
  const geometry=new THREE.ExtrudeGeometry(ring,{depth:4.6,bevelEnabled:false,curveSegments:6});
  geometry.rotateX(-Math.PI/2);
  const collar=api.mesh(geometry,material,0,-.68,0);
  collar.name='中塔墩身外围圆角围护';
  const skirt=new THREE.ExtrudeGeometry(roundedRect(19.6,26.2,3.4),{
    depth:.51,bevelEnabled:false,curveSegments:6,
  });
  skirt.rotateX(-Math.PI/2);
  api.mesh(skirt,weathered,0,-.22,0).name='中塔水线深色底缘';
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

function pylon(api,tower,concrete,blue,steel,platform) {
  const y=deckHeightAt(tower.x);
  const shape=silhouette(tower);
  const depth=tower.lengthAtHead;
  const geometry=new THREE.ExtrudeGeometry(shape,{
    depth,bevelEnabled:true,bevelThickness:edgeBevel,bevelSize:.078,bevelSegments:1,steps:1,curveSegments:11,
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
      const cap=towerLengthAt(tower,level)*(.5+edgeBevel/depth);
      const x=tower.x+face*(cap+.027);
      points.push(x,y+level,side*z-width*.5,x,y+level,side*z+width*.5);
      if(i){const n=2*i;indices.push(n-2,n-1,n,n-1,n+1,n);}
    }
    const paint=new THREE.BufferGeometry();
    paint.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    paint.setIndex(indices);
    paint.computeVertexNormals();
    api.mesh(paint,blue).name='塔柱窄蓝色饰带';
  }

  // The two toe platforms sit at the broad shoulders below the roadway.
  const platformY=y+shoulderY+.24;
  const howFar=towerLengthAt(tower,shoulderY)*.5;
  for(const side of [-1,1]){
    const z=side*(tower.halfAtShoulder-.41);
    api.box(howFar*2+.91,.21,2.15,tower.x,platformY,z,platform);
    const rim=z+side*.98;
    for(const dx of [-howFar,-howFar*.5,0,howFar*.5,howFar]){
      api.box(.048,1.0,.048,tower.x+dx,platformY+.57,rim,steel);
    }
    api.beam([tower.x-howFar,platformY+1.02,rim],[tower.x+howFar,platformY+1.02,rim],.054,.052,steel);
    api.beam([tower.x-howFar,platformY+.63,rim],[tower.x+howFar,platformY+.63,rim],.039,.038,steel);
  }
  api.cyl(.069,.10,1.72,tower.x,y+tower.rise+.34,0,steel,7);
}

function cylinderItem(from,to,radius) {
  const a=new THREE.Vector3(...from), b=new THREE.Vector3(...to);
  const delta=b.clone().sub(a);
  return {pos:a.lerp(b,.5).toArray(),scale:[radius,delta.length(),radius],
    quaternion:new THREE.Quaternion().setFromUnitVectors(up,delta.normalize())};
}

function preserveDistantStays(material) {
  const viewport=new THREE.Vector4();
  const pixelHeight={value:900};
  material.onBeforeRender=renderer=>{
    renderer.getCurrentViewport(viewport);
    pixelHeight.value=Math.max(1,viewport.w);
  };
  material.onBeforeCompile=shader=>{
    shader.uniforms.stayViewportHeight=pixelHeight;
    // Keep distant stays visible near one pixel without changing the close-up diameter.
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nuniform float stayViewportHeight;')
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float stayRadius = length(instanceMatrix[0].xyz);
          vec4 stayCenter = modelViewMatrix * vec4(instanceMatrix[3].xyz,1.);
          float stayPixelsPerMeter = .5*stayViewportHeight*projectionMatrix[1][1]/max(1.,-stayCenter.z);
          float stayScale = clamp(.50/(stayRadius*stayPixelsPerMeter),1.,3.0);
          transformed.xz *= stayScale;
        #endif
      `);
  };
}

export function buildPylons(api,{steel,concreteLight}) {
  const {material,customMaterial,box,instance,emitting}=api;
  const towerMaterial=material('#e5e7e4',{surface:'concrete',roughness:.84,emissive:'#9c9989',emissiveIntensity:.24});
  const paint=customMaterial({color:'#3673a6',side:THREE.DoubleSide,roughness:.76});
  const platform=material('#747b79',{surface:'concrete',roughness:.87});
  const fender=material('#aeb5af',{surface:'concrete',roughness:.94});
  const ferrule=material('#a1a9a7',{roughness:.66,metalness:.20});
  const socket=material('#536672',{roughness:.64});
  const cables=[], sleeves=[], collars=[], mouths=[];
  const byTower=[];

  centerPierGuard(api,fender,material('#76584b',{surface:'concrete',roughness:.86}));
  for(const tower of towerSpecs){
    pylon(api,tower,towerMaterial,paint,steel,platform);
    const stays=staysForTower(tower);
    byTower.push(stays.length);
    for(const {head,foot,direction} of stays){
      const start=new THREE.Vector3(...foot);
      const finish=new THREE.Vector3(...head);
      const delta=finish.clone().sub(start);
      const length=delta.length();
      const tangent=delta.normalize();
      const radius=.08+.03*THREE.MathUtils.clamp((length-47)/157,0,1);
      cables.push(cylinderItem(head,foot,radius));
      const neck=start.clone().addScaledVector(tangent,.66);
      sleeves.push(cylinderItem(foot,start.clone().addScaledVector(tangent,3.55).toArray(),radius+.061));
      collars.push(cylinderItem(neck.toArray(),neck.addScaledVector(tangent,.31).toArray(),radius+.113));
      mouths.push(cylinderItem([head[0]-direction*.055,head[1],head[2]],
        [head[0]+direction*.107,head[1],head[2]],radius+.053));
      const base=box(1.04,.55,.52,foot[0],deckHeightAt(foot[0],foot[2])+.36,foot[2],concreteLight);
      base.rotation.z=-direction*.14;
    }
  }

  const cableMaterial=emitting('#a7b7bd',.28);
  preserveDistantStays(cableMaterial);
  const rope=instance(new THREE.CylinderGeometry(1,1,1,7),cableMaterial,cables);
  rope.name='中央索面 · 236根成对斜拉索';
  instance(new THREE.CylinderGeometry(1,1,1,7),concreteLight,sleeves).name='桥面索头护套';
  instance(new THREE.CylinderGeometry(1,1,1,9),ferrule,collars);
  instance(new THREE.CylinderGeometry(1,1,1,7),socket,mouths);
  return {cableCount:rope.count,byTower};
}
