import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, group, lettering, mesh } from './geometry.js';
import { north, south } from './city.js';

export function boatPose(x, time, channel) {
  const z = THREE.MathUtils.lerp(north(x), south(x), channel);
  const ahead = THREE.MathUtils.lerp(north(x+3),south(x+3),channel);
  const before = THREE.MathUtils.lerp(north(x-3),south(x-3),channel);
  const angle = Math.atan2(ahead-before,6);
  return {x, z, angle, y:.22+Math.sin(time*1.27)*.13};
}

export function buildBoat(parent, mat) {
  const boat=group(parent,'滨江夜游船');
  const white=mat('游轮白色舷板','#bdc7c8',{roughness:.49,metalness:.18});
  const hull=mat('游轮下部船壳','#172e40',{roughness:.53,metalness:.25});
  const rub=mat('游轮船舷防撞条','#14212a',{roughness:.79});
  const deck=mat('游轮甲板木色','#655343',{surface:'wood',roughness:.68});
  const chrome=mat('甲板护栏','#a5b4b6',{metalness:.44,roughness:.54});
  const glass=mat('深色驾驶舱窗','#233947',{metalness:.35,roughness:.25});
  const window=mat('暖色舱窗','#d49c5b',{emissive:'#f0a45c',emissiveIntensity:1.85});
  const unlit=mat('暗色舱窗','#323e4d',{roughness:.42});
  const amber=mat('游轮甲板暖光','#ffc890',{emissive:'#ffad57',emissiveIntensity:3.1});
  const ice=mat('游轮水线蓝色反光','#7daed8',{emissive:'#5299dd',emissiveIntensity:2.0});
  const red=mat('港舷灯','#d4403c',{emissive:'#ff2c27',emissiveIntensity:4.3});
  const green=mat('右舷灯','#408f6e',{emissive:'#42f586',emissiveIntensity:3.0});
  const ring=mat('救生圈橙红织带','#a73e2b',{roughness:.75});
  const profile=[
    [-25,2.9],[-22,4.8],[-15,5.5],[-6,5.75],[7,5.76],[15,5.25],
    [20,4.12],[24.2,2.64],[27,.16],
  ];

  function bow(x, width, y, height, material) {
    const shape = new THREE.Shape(profile.map(([p,w])=>new THREE.Vector2(p*x,w*width))
      .concat(profile.slice().reverse().map(([p,w])=>new THREE.Vector2(p*x,-w*width))));
    const geometry = new THREE.ExtrudeGeometry(shape,{
      depth:height,steps:1,bevelEnabled:true,bevelSegments:2,bevelSize:.23,bevelThickness:.18,
    });
    geometry.rotateX(-Math.PI/2);
    mesh(boat,geometry,material,0,y,0);
  }

  bow(.984,.92,-.62,2.53,hull);
  bow(1,1,1.69,1.80,white);
  bow(.94,.95,3.39,.24,deck);
  for(const sign of [-1,1]) {
    const railLine=profile.map(([x,z])=>[x,3.78,sign*z]);
    for(let i=1;i<railLine.length;i++){
      const a=railLine[i-1],b=railLine[i];
      beam(boat,rub,[a[0],2.45,a[2]],[b[0],2.45,b[2]],.13,.17);
      beam(boat,chrome,[a[0],4.54,a[2]],[b[0],4.54,b[2]],.061);
      beam(boat,ice,[a[0],1.59,a[2]*1.006],[b[0],1.59,b[2]*1.006],.064,.10);
      const posts=Math.ceil(Math.hypot(b[0]-a[0],b[2]-a[2])/1.60);
      for(let k=0;k<posts;k++) {
        const u=k/posts;
        box(boat,chrome,THREE.MathUtils.lerp(a[0],b[0],u),4.15,THREE.MathUtils.lerp(a[2],b[2],u),.044,.82,.052);
      }
    }
    for(const x of [-21,-9,7,21]) mesh(boat,new THREE.TorusGeometry(.38,.115,8,20),ring,x,4.23,sign*(x>17?3.9:5.62));
  }

  for(let story=0;story<3;story++) {
    const y=4.44+story*2.23, w=story<2?4.39:3.62, d=story<2?32.7:23.0;
    const x=-2.3-story*.43;
    box(boat,white,x,y+1.12,0,d+.22,.19,w*2+.84);
    box(boat,deck,x,y-.89,0,d+1.65,.18,w*2+.96);
    box(boat,white,x,y,0,d,2.22,w*2-.13);
    box(boat,glass,x,y+.12,0,d+.08,1.27,w*2+.055);
    for(const s of [-1,1]) {
      box(boat,amber,x,y+1.035,s*(w+.43),d+.40,.062,.079);
      const bays = story<2?15:11;
      for(let i=0;i<bays;i++){
        const xx=x+((i+.5)/bays-.5)*d;
        box(boat,(i+2*story)%6===2?unlit:window,xx,y+.10,s*(w+.025),d/bays-.29,1.18,.08);
        box(boat,white,xx+d/bays*.5,y+.10,s*(w+.10),.114,1.42,.085);
        if(i%3===1 && story<2) box(boat,chrome,xx,y-.27,s*(w+.103),d/bays-.36,.038,.05);
      }
    }
    for(const end of [-1,1])for(let i=-2;i<=2;i++){
      box(boat,end===1&&story===2?glass:window,x+end*(d*.501),y+.15,i*w*.38,.067,1.15,w*.32);
    }
  }

  box(boat,white,-7.3,10.74,0,11,.26,6.22);
  box(boat,glass,7.2,10.35,0,3.55,1.2,5.43);
  box(boat,white,7.2,10.98,0,4.10,.19,6.12);
  box(boat,red,12.70,8.48,4.73,.22,.25,.30);
  box(boat,green,12.70,8.48,-4.73,.22,.25,.30);
  cylinder(boat,chrome,9.0,12.53,0,.056,.078,2.60,7);
  beam(boat,chrome,[9.02,12.9,-1.6],[9.02,12.9,1.6],.063);
  box(boat,amber,9.02,13.85,0,.19,.20,.21);
  for (const s of [-1,1]) {
    const sign=lettering(boat,'长江夜游',-6.5,9.92,s*3.68,8.1,.84,{glow:.9,backing:'#29404f'});
    sign.rotation.y=s===1?0:Math.PI;
  }
  for (let i=0;i<4;i++) {
    const x=-14.4+i*2.76;
    for(const z of [-2.33,2.33]){
      cylinder(boat,deck,x,10.88,z,.42,.40,.115,10);
      cylinder(boat,chrome,x,10.55,z,.055,.057,.64,8);
    }
  }
  batchStatic(boat);
  return boat;
}
