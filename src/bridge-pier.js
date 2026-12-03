import * as THREE from 'three';
import { deckHeightAt, pierGuardTop, pierLampRow } from './bridge-layout.js';

export const upstreamLanding = {x:-2.9,halfOpening:.52};

function roundedRect(width, depth, corner, Path=THREE.Shape) {
  const x=width/2, z=depth/2, r=corner;
  const path=new Path();
  path.moveTo(-x+r,-z); path.lineTo(x-r,-z); path.quadraticCurveTo(x,-z,x,-z+r);
  path.lineTo(x,z-r); path.quadraticCurveTo(x,z,x-r,z);
  path.lineTo(-x+r,z); path.quadraticCurveTo(-x,z,-x,z-r);
  path.lineTo(-x,-z+r); path.quadraticCurveTo(-x,-z,-x+r,-z);
  return path;
}

function collar(api, outline, bottom, top, material, opening) {
  const shape=roundedRect(...outline);
  if(opening) shape.holes.push(roundedRect(...opening,THREE.Path));
  const geometry=new THREE.ExtrudeGeometry(shape,{
    depth:top-bottom,bevelEnabled:true,bevelThickness:.045,bevelSize:.055,bevelSegments:2,curveSegments:10,
  });
  geometry.rotateX(-Math.PI/2);
  return api.mesh(geometry,material,0,bottom,0);
}

export function centerPierGuard(api,{wall,rim,oxidized,rubber,steel,red,yellow}) {
  // The white enclosure is open round the inclined pier. The wider steel collar
  // below it has a rust-coloured upper deck and a pale, fendered waterline.
  const opening=[14.4,31.9,4.7];
  collar(api,[19.4,38.0,6.8],-.86,.72,wall).name='中墩水线浅色护圈';
  collar(api,[19.6,38.2,6.9],.60,.88,rubber);
  collar(api,[20.0,38.7,7.2],.85,1.67,oxidized).name='中墩钢围护平台';
  collar(api,[16.65,34.7,5.9],1.65,pierGuardTop-.22,wall,opening).name='中墩围护外墙';
  collar(api,[16.72,34.77,5.94],pierGuardTop-.21,pierGuardTop,rim,opening).name='围护压顶与开口';

  for(const side of [-1,1]) {
    for(let z=-11.2;z<=11.3;z+=1.40) {
      api.box(.14,.42,.49,side*9.72,.30,z,rubber);
      api.box(.38,.14,.46,side*9.86,.14,z,rim);
    }
    for(let z=-10.5;z<=10.5;z+=3.5) {
      api.cyl(.23,.25,.07,side*9.18,1.74,z,oxidized,12);
    }
    for(const [x,z] of [[-2.25,18.13],[-.30,18.60],[1.55,17.98],[3.08,18.32]]) {
      api.cyl(.17,.21,.07,x,1.74,side*z,oxidized,14);
    }
    const x=side*3.1, z=side*16.8;
    api.box(.28,.07,.29,x,pierGuardTop+.07,z,steel);
    api.cyl(.066,.096,.65,x,pierGuardTop+.42,z,yellow,10);
    for(const h of [.27,.56]) api.cyl(.084,.091,.13,x,pierGuardTop+h,z,red,10);
    api.cyl(.037,.043,.08,x,pierGuardTop+.79,z,red,10);
  }
}

// The upstream construction photograph shows the framed ladder joining the pavement to the ledge.
function deckAccessLadder(api,platformY,half,steel,shadow) {
  const deck=deckHeightAt(0,11.0)+.18;
  const upperX=-half-.63, upperZ=-11.8;
  const topX=upperX+.34, topZ=upperZ+.45;
  const left=upperZ-.43, right=upperZ+.43;
  for(const z of [left,right]) {
    api.beam([upperX,platformY,z],[topX,deck,z+.45],.062,.065,steel);
    api.beam([upperX-.66,platformY,z],[topX-.66,deck+.83,z+.45],.058,.058,shadow);
  }
  const height=deck-platformY;
  for(let rise=.24;rise<height;rise+=.33) {
    const t=rise/height, x=upperX+.34*t, z=upperZ+.45*t;
    api.beam([x,platformY+rise,z-.42],[x,platformY+rise,z+.42],.044,.049,steel);
  }
  for(let level=0;level<height;level+=1.26) {
    const top=Math.min(height,level+1.26);
    const t=level/height, next=top/height;
    for(const offset of [-.43,.43]) {
      const x=upperX+.34*t, z=upperZ+.45*t+offset;
      api.beam([x,platformY+level,z],[x-.66,platformY+level,z],.046,.046,steel);
      api.beam([x-.66,platformY+level,z],[upperX+.34*next,platformY+top,upperZ+.45*next+offset],.036,.036,shadow);
    }
  }
  api.box(1.13,.12,1.37,topX-.25,deck,topZ,shadow);
  for(const z of [topZ-.63,topZ+.63]) {
    api.beam([topX-.76,deck,z],[topX-.76,deck+.90,z],.05,.05,steel);
    api.beam([topX-.76,deck+.90,z],[topX+.26,deck+.90,z],.053,.053,steel);
  }
}

function ladderFlight(api,x,lower,upper,bays,steel,shadow) {
  const at=(side,t,rail=0)=>[x+side*.43,THREE.MathUtils.lerp(lower[0],upper[0],t),
    THREE.MathUtils.lerp(lower[1],upper[1],t)-rail];
  for(const side of [-1,1]) {
    api.beam(at(side,0),at(side,1),.075,.095,shadow);
    api.beam(at(side,0,.64),at(side,1,.64),.052,.056,steel);
    for(let bay=0;bay<bays;bay++) {
      const t=bay/bays, next=(bay+1)/bays;
      api.beam(at(side,t),at(side,t,.64),.047,.05,steel);
      api.beam(at(side,t,.64),at(side,next),.040,.044,shadow);
    }
  }
  const steps=Math.ceil((upper[0]-lower[0])/.32);
  for(let step=0;step<=steps;step++) {
    const a=at(-1,step/steps), b=at(1,step/steps);
    api.beam(a,b,.048,.080,steel);
  }
}

export function centerPierFixtures(api,platformY,half,materials,fixtures,color) {
  const {steel,shadow}=materials;
  deckAccessLadder(api,platformY,half,steel,shadow);
  const x=upstreamLanding.x;
  const underShoulder=[platformY-2.90,-13.70], atRim=[pierGuardTop+.18,-12.14];
  // The first return hangs under the shoulder. From there the ladder follows
  // the inclined concrete on short stand-offs, then descends inside the opening.
  ladderFlight(api,x,[underShoulder[0],-18.53],[platformY,-18.53],3,steel,shadow);
  const landingLength=18.53+underShoulder[1];
  for(const side of [-1,1]) {
    api.box(.09,.15,landingLength,x+side*.48,underShoulder[0]-.06,underShoulder[1]-landingLength/2,shadow);
    api.beam([x+side*.48,underShoulder[0]+.87,-18.53],[x+side*.48,underShoulder[0]+.87,underShoulder[1]],.05,.05,steel);
    for(const z of [-18.53,-16.1,underShoulder[1]]) {
      api.box(.05,.90,.05,x+side*.48,underShoulder[0]+.43,z,steel);
    }
  }
  for(let z=-18.53;z<=underShoulder[1];z+=.20) api.box(.99,.065,.12,x,underShoulder[0],z,steel);
  ladderFlight(api,x,atRim,underShoulder,5,steel,shadow);
  for(const t of [.14,.44,.74]) {
    const y=THREE.MathUtils.lerp(atRim[0],underShoulder[0],t);
    const z=THREE.MathUtils.lerp(atRim[1],underShoulder[1],t);
    for(const side of [-1,1]) api.box(.11,.12,.66,x+side*.43,y,z+.28,shadow);
  }
  api.box(1.04,.10,1.16,x,atRim[0]-.055,atRim[1]-.43,steel);
  ladderFlight(api,x,[pierGuardTop-2.85,-14.22],[atRim[0],atRim[1]-.98],3,steel,shadow);
  const lightY=deckHeightAt(0)+pierLampRow.deckOffset;
  for(const face of [-1,1]) {
    for(let i=-pierLampRow.halfCount;i<=pierLampRow.halfCount;i++) {
      fixtures.push({
        position:[face*(half+1.12),lightY,i*pierLampRow.spacing],base:platformY-.12,
        direction:[-face*.39,-.92,0],widthAxis:[0,0,1],size:[.57,.23,.21],color,
      });
    }
  }
}
