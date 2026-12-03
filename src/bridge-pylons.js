import * as THREE from 'three';
import { deckHeightAt, staysForTower, towerLengthAt, towerSpecs } from './bridge-layout.js';
import { bridgeLightColor } from './bridge-lighting.js';
import { addTowerCoordinates, finishPierGuard, finishPierSteel, finishTower } from './bridge-finishes.js';
import { centerPierFixtures, centerPierGuard, upstreamLanding } from './bridge-pier.js';
import { addStayJoints, jointPose, towerFaceSampler, towerSeatPose } from './bridge-stay-joints.js';

const up = new THREE.Vector3(0,1,0);
const shoulderY = -6.85;
const openingHalf = 11.62;
const edgeBevel = .24;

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
  // Wind the opening opposite the outer silhouette so its soffit faces out.
  arch.moveTo(openingHalf,0);
  arch.lineTo(1.62,opening-1.32);
  arch.quadraticCurveTo(1.13,opening+.11,0,opening+.11);
  arch.quadraticCurveTo(-1.13,opening+.11,-1.62,opening-1.32);
  arch.lineTo(-openingHalf,0);
  arch.closePath();
  section.holes.push(arch);
  return section;
}

function capAt(tower,y) {
  return towerLengthAt(tower,y)*(.5+edgeBevel/tower.lengthAtHead);
}

function pylon(api,tower,concrete) {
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
  return node;
}

function towerFixtures(api,tower,{steel,deck,shadow,marker},fixtures) {
  const y=deckHeightAt(tower.x), platformY=y+shoulderY+.35;
  const half=capAt(tower,shoulderY);
  const color=bridgeLightColor(tower.x);
  const {x}=tower;
  for(const side of [-1,1]){
    const outer=tower.halfAtShoulder;
    const rim=side*(outer+1.20), inner=tower.x===0?0:side*(outer-3.6);
    const hasLanding=tower.x===0 && side===-1;
    const endRail=half+1.22;
    const spans=hasLanding ? [[-endRail,upstreamLanding.x-upstreamLanding.halfOpening],
      [upstreamLanding.x+upstreamLanding.halfOpening,endRail]] : [[-endRail,endRail]];
    api.box(half*2+2.52,.24,1.82,x,platformY,side*(outer+.45),deck);
    api.box(half*2+2.53,.21,.18,x,platformY-.19,rim,shadow);
    for(const level of [.43,.93]){
      for(const [start,end] of spans) api.beam([x+start,platformY+level,rim],[x+end,platformY+level,rim],.06,.062,steel);
    }
    for(let at=-half-1.22;at<=half+1.26;at+=1.25){
      if(!hasLanding || Math.abs(at-upstreamLanding.x)>upstreamLanding.halfOpening) {
        api.box(.065,1.06,.065,x+at,platformY+.55,rim,steel);
      }
      api.box(.10,.046,1.68,x+at,platformY+.145,side*(outer+.42),steel);
    }

    for(const face of [-1,1]){
      const end=x+face*(half+1.22), catwalk=x+face*(half+.66);
      api.box(1.15,.21,Math.abs(rim-inner),catwalk,platformY,(rim+inner)*.5,deck);
      for(const level of [.43,.93]){
        api.beam([end,platformY+level,inner],[end,platformY+level,rim],.057,.057,steel);
      }
      for(let distance=.18;distance<Math.abs(rim-inner);distance+=1.15){
        api.box(.057,1.02,.057,end,platformY+.56,inner+side*distance,steel);
      }
      for(const across of [outer-1.65,outer+.63]){
        const z=side*across;
        api.beam([catwalk,platformY-.06,z],[x+face*(half-.10),platformY-1.53,z],.21,.23,shadow);
        api.box(.22,.30,.38,x+face*(half-.19),platformY-1.47,z,steel);
      }

      if(tower.x!==0){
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
  if(tower.x===0) centerPierFixtures(api,platformY,half,{steel,shadow},fixtures,color);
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

function lightStays(material,night,violetWash,riverWash) {
  const viewport=new THREE.Vector4();
  const pixelHeight={value:900};
  material.onBeforeRender=renderer=>{
    renderer.getCurrentViewport(viewport);
    pixelHeight.value=Math.max(1,viewport.w);
  };
  material.onBeforeCompile=shader=>{
    shader.uniforms.stayViewportHeight=pixelHeight;
    shader.uniforms.violetWash=violetWash;
    shader.uniforms.riverWash=riverWash;
    shader.uniforms.bridgeNight=night;
    // Keep distant stays visible near one pixel without changing the close-up diameter.
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        uniform float stayViewportHeight;
        varying vec3 stayTint;
        varying vec3 staySheath;
        varying float stayCoverage;
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        stayTint = vec3(1.);
        staySheath = vec3(position.y + .5,0.,0.);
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
          staySheath.z=length(instanceMatrix[1].xyz);
          staySheath.y=staySheath.x*staySheath.z*2.20+uv.x;
        #endif
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        uniform float bridgeNight;
        uniform float violetWash;
        uniform float riverWash;
        varying vec3 stayTint;
        varying vec3 staySheath;
        varying float stayCoverage;
      `)
      .replace('#include <color_fragment>',`#include <color_fragment>
        diffuseColor.rgb /= max(vec3(.002),stayTint);
        float wrap = (1.-smoothstep(.015,.075,abs(fract(staySheath.y)-.5))) * (1.-smoothstep(.10,.42,fwidth(staySheath.y)));
        wrap *= mix(.20,1.,smoothstep(1.5,4.5,staySheath.x*staySheath.z));
        diffuseColor.rgb *= (1.-wrap*.14)*mix(.74,1.,stayCoverage);
        diffuseColor.rgb *= mix(vec3(1.),.10+.23*stayTint,riverWash);
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float alongStay = clamp(staySheath.x,0.,1.);
        vec3 light = mix(stayTint,vec3(.91,.92,1.),.13+.23*(1.-alongStay));
        vec3 wash=light*(.32+.61*pow(alongStay,1.38));
        if(violetWash>0.) {
          float fromAnchor=(1.-alongStay)*staySheath.z;
          float nearTower=1.-smoothstep(60.,186.,staySheath.z);
          vec3 sheath=mix(vec3(.40,.25,1.10),vec3(1.10,.32,.50),alongStay);
          vec3 anchor=vec3(2.0,.83,1.38)*exp(-fromAnchor/8.8);
          wash=mix(wash,sheath*(.10+.49*nearTower+.61*exp(-fromAnchor/37.))+anchor,violetWash);
        }
        vec3 riverLight=mix(pow(stayTint,vec3(1.4)),vec3(.94,.91,.84),.08+.11*alongStay);
        wash=mix(wash,riverLight*(.73+1.20*alongStay),riverWash);
        // Individual wraps and the rounded underside resolve from the bridge deck.
        float detail=1.-smoothstep(9.,54.,1./gl_FragCoord.w);
        float facing=max(dot(normal,normalize(vViewPosition)),0.);
        float sky=max(dot(normal,viewMatrix[1].xyz),0.);
        wash*=mix(1.,(.23+.43*facing+.34*sky)*(1.-.22*wrap),detail);
        totalEmissiveRadiance+=wash*bridgeNight*mix(.53,1.,stayCoverage);
      `);
  };
}

export function buildPylons(api,{steel},night,fixtures,violetWash,riverWash) {
  const {material,instance}=api;
  const towerMaterial=finishTower(material('#d9ddda',{
    surface:'concrete',roughness:.86,normalScale:new THREE.Vector2(.38,.38),
  }),night,violetWash,riverWash);
  const darkSteel=material('#39434b',{roughness:.77,metalness:.24});
  const enclosure=finishPierGuard(material('#cbd0ca',{roughness:.88,surface:'concrete'}),night,violetWash,riverWash);
  const rim=material('#aba99b',{roughness:.95,surface:'concrete'});
  const wornSteel=finishPierSteel(material('#94664c',{roughness:.81,metalness:.23,surface:'concrete'}));
  const platform=material('#818987',{roughness:.74,metalness:.36});
  const rubber=material('#323b3c',{roughness:.95});
  const cables=[], deckItems=[], towerItems=[], seats=[];
  const byTower=[];

  centerPierGuard(api,{wall:enclosure,rim,oxidized:wornSteel,rubber,steel,
    red:material('#ab3734',{roughness:.77}),yellow:material('#d6b442',{roughness:.79})});
  for(const tower of towerSpecs){
    const sampleFace=towerFaceSampler(pylon(api,tower,towerMaterial));
    towerFixtures(api,tower,{steel,deck:platform,shadow:darkSteel,marker:api.emitting('#e95049',1.09)},fixtures);
    const stays=staysForTower(tower);
    byTower.push(stays.length);
    for(const stay of stays){
      const {foot,direction}=stay;
      const {head,normal}=sampleFace(stay);
      const start=new THREE.Vector3(...foot);
      const finish=new THREE.Vector3(...head);
      const delta=finish.clone().sub(start);
      const length=delta.length();
      const tangent=delta.normalize();
      const radius=.08+.03*THREE.MathUtils.clamp((length-47)/157,0,1);
      const color=bridgeLightColor(foot[0]);
      cables.push({...cylinderItem(head,foot,radius),color});
      deckItems.push(jointPose(foot,tangent,radius));
      const outward=tangent.clone().negate();
      towerItems.push(jointPose(head,outward,radius));
      seats.push(towerSeatPose(head,outward,normal,radius));
      const lampX=foot[0]+direction*1.13, lampZ=Math.sign(foot[2])*1.29;
      const kerb=deckHeightAt(lampX,lampZ)+.365;
      fixtures.push({
        position:[lampX,kerb+.18,lampZ],base:kerb,
        direction:[0,.80,-Math.sign(lampZ)*.60],widthAxis:[1,0,0],size:[.61,.205,.21],color,
      });
    }
  }

  const cableMaterial=material('#b3bdbd',{roughness:.61});
  lightStays(cableMaterial,night,violetWash,riverWash);
  const rope=instance(new THREE.CylinderGeometry(1,1,1,11),cableMaterial,cables);
  rope.name='中央索面 · 236根成对斜拉索';
  addStayJoints(rope.parent,deckItems,towerItems,seats,night,violetWash);
  return {cableCount:rope.count,byTower};
}
