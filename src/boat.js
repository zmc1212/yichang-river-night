import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, group, lettering, mesh, randomFrom, texture } from './geometry.js';
import { north, south } from './city.js';

export function boatPose(x, time, channel) {
  const z = THREE.MathUtils.lerp(north(x), south(x), channel);
  const ahead = THREE.MathUtils.lerp(north(x+3),south(x+3),channel);
  const before = THREE.MathUtils.lerp(north(x-3),south(x-3),channel);
  const angle = Math.atan2(ahead-before,6);
  return {x, z, angle, y:.22+Math.sin(time*1.27)*.13};
}

function cabinGlass(index) {
  const warm=index!==3&&index!==6;
  const map=texture(144,80,(ctx,w,h)=>{
    const rng=randomFrom(389+index*543);
    const room=ctx.createLinearGradient(0,0,0,h);
    room.addColorStop(0,warm?'#e6c48f':'#5c6c75');
    room.addColorStop(.29,warm?'#b8885b':'#435663');
    room.addColorStop(.65,warm?'#a4764c':'#25313a');
    room.addColorStop(1,warm?'#48332c':'#1b242d');
    ctx.fillStyle=room;
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle=warm?'#f5d5a2':'#83919a';
    ctx.fillRect(8,5,w-16,1.6);
    ctx.fillStyle=warm?'rgba(51,31,24,.52)':'rgba(14,24,31,.58)';
    ctx.fillRect(0,h*.71,w,h*.29);
    for(let i=0;i<3;i++){
      const x=(i+.23+rng()*.38)*w/3, y=h*.62+rng()*9;
      ctx.fillStyle=warm?'#633f32':'#27343c';
      ctx.fillRect(x-3,y-10,10,h*.31);
      ctx.fillStyle=warm?'#a88c72':'#535c60';
      ctx.fillRect(x+12,y+4,15,2.2);
    }
    if(index%2===0){
      const width=23+rng()*38;
      ctx.fillStyle=warm?'rgba(211,174,133,.57)':'rgba(81,93,102,.53)';
      ctx.fillRect(w-width,0,width,h);
      for(let x=w-width;x<w;x+=4){
        ctx.fillStyle='rgba(35,33,30,.19)';
        ctx.fillRect(x,0,1.5,h);
      }
    }
    ctx.fillStyle='rgba(188,205,214,.12)';
    ctx.beginPath();
    ctx.moveTo(0,0);ctx.lineTo(w*.80,0);ctx.lineTo(w*.21,h);ctx.lineTo(0,h);ctx.fill();
    ctx.fillStyle='rgba(37,48,58,.67)';
    ctx.fillRect(w*.49,0,1.7,h);
  });
  return new THREE.MeshStandardMaterial({
    color:'#d4d9d4',map,emissiveMap:map,emissive:warm?'#ffe2b8':'#8fb3c9',
    emissiveIntensity:warm?1.32+(index%3)*.18:.19,
    roughness:.32,metalness:.20,
  });
}

export function buildBoat(parent, mat) {
  const boat=group(parent,'滨江夜游船');
  const white=mat('游轮白色舷板','#bdc7c8',{roughness:.49,metalness:.18});
  const hull=mat('游轮下部船壳','#172e40',{roughness:.53,metalness:.25});
  const rub=mat('游轮船舷防撞条','#14212a',{roughness:.79});
  const deck=mat('游轮甲板木色','#655343',{surface:'wood',roughness:.68});
  const chrome=mat('甲板护栏','#a5b4b6',{metalness:.44,roughness:.54});
  const glass=mat('深色驾驶舱窗','#233947',{metalness:.35,roughness:.25});
  const cabinWindows=Array.from({length:7},(_,i)=>cabinGlass(i));
  const amber=mat('游轮甲板暖光','#ffc890',{emissive:'#ffb46c',emissiveIntensity:2.47});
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
      beam(boat,chrome,[a[0],3.44,a[2]],[b[0],3.44,b[2]],.046,.064);
      beam(boat,chrome,[a[0],4.54,a[2]],[b[0],4.54,b[2]],.061);
      beam(boat,chrome,[a[0],4.12,a[2]],[b[0],4.12,b[2]],.038);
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
        const window=cabinWindows[(i*5+story*3+Number(s>0))%cabinWindows.length];
        box(boat,window,xx,y+.10,s*(w+.025),d/bays-.29,1.18,.08);
        box(boat,white,xx+d/bays*.5,y+.10,s*(w+.10),.114,1.42,.085);
        if(i%3===1 && story<2) box(boat,chrome,xx,y-.27,s*(w+.103),d/bays-.36,.038,.05);
      }
    }
    for(const end of [-1,1])for(let i=-2;i<=2;i++){
      const window=cabinWindows[(i+story*2+2)%cabinWindows.length];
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
