import * as THREE from 'three';
import { box, group, mesh } from './geometry.js';

function pointedWindow(parent,trim,glass,x,y,z,width,height) {
  function opening(w,h) {
    const shape=new THREE.Shape();
    const shoulder=h-w*.61;
    shape.moveTo(-w/2,0);
    shape.lineTo(w/2,0);
    shape.lineTo(w/2,shoulder);
    shape.quadraticCurveTo(w*.43,h-w*.24,0,h);
    shape.quadraticCurveTo(-w*.43,h-w*.24,-w/2,shoulder);
    return new THREE.ShapeGeometry(shape);
  }
  mesh(parent,opening(width,height),trim,x,y,z);
  mesh(parent,opening(width-.23,height-.29),glass,x,y+.12,z+.032);
  box(parent,trim,x,y+height*.38,z+.052,.047,height*.59,.061);
  box(parent,trim,x,y+height*.41,z+.058,width-.29,.049,.045);
}

function pitchedRoof(parent,mat,width,depth,rise,x,y,z) {
  const section=new THREE.Shape();
  section.moveTo(-width/2,0);
  section.lineTo(width/2,0);
  section.lineTo(0,rise);
  section.closePath();
  const geometry=new THREE.ExtrudeGeometry(section,{depth,bevelEnabled:false});
  mesh(parent,geometry,mat,x,y,z-depth*.5);
}

export function buildStJamesChurch(parent,mat,base) {
  const church=group(parent,'圣雅各堂');
  church.position.set(95.4,base,-42.7);
  church.rotation.y=-.218;
  const salmon=mat('圣雅各堂晚霞红外墙','#aa5f4f',{
    surface:'concrete',roughness:.89,emissive:'#aa632f',emissiveIntensity:.20,
  });
  const trim=mat('圣雅各堂浅色窗套与檐线','#d4c8af',{surface:'concrete',roughness:.85});
  const roof=mat('圣雅各堂暗朱坡顶','#8f4b4a',{surface:'tile',roughness:.82});
  const window=mat('圣雅各堂深绿窗玻璃','#536352',{roughness:.44,metalness:.19,emissive:'#c1a675',emissiveIntensity:.14});
  const recess=mat('圣雅各堂钟楼阴影','#352b27',{roughness:.86});

  box(church,trim,0,.38,-.9,19.1,.76,23.7);
  box(church,salmon,0,5.87,-1.7,16.7,10.36,21.8);
  box(church,trim,0,10.84,-1.7,16.91,.45,22.2);
  pitchedRoof(church,roof,17.45,22.62,4.43,0,11.1,-1.71);
  for(const side of [-1,1]){
    box(church,salmon,side*7.32,6.86,8.24,3.42,12.96,4.98);
    box(church,trim,side*7.32,13.04,8.24,3.59,.45,5.2);
    const cap=new THREE.ConeGeometry(3.04,4.04,4);
    const point=mesh(church,cap,roof,side*7.32,15.25,8.24);
    point.rotation.y=Math.PI*.25;
    pointedWindow(church,trim,window,side*7.32,5.3,10.8,.88,3.31);
    box(church,trim,side*8.39,6.16,4.83,.25,8.10,.31);
    box(church,trim,side*8.39,6.16,-4.17,.25,8.10,.31);
    for(const z of [-8.66,-4.4,-.2,4.1]){
      const face=group(church,'侧廊尖拱窗');
      face.position.set(side*8.354,0,z);
      face.rotation.y=side*Math.PI/2;
      pointedWindow(face,trim,window,0,3.92,.035,1.55,5.22);
    }
  }
  for(const x of [-4.52,4.52]) pointedWindow(church,trim,window,x,4.70,9.24,1.84,4.58);
  pointedWindow(church,trim,window,0,.85,11.2,1.89,3.75);
  box(church,salmon,0,8.93,8.38,5.21,16.32,5.42);
  for(const y of [10.53,15.81,17.02]){
    box(church,trim,0,y,8.38,5.43,.31,5.63);
  }
  for(const x of [-2.44,2.44]){
    box(church,trim,x,11.68,11.11,.24,10.6,.17);
  }
  pointedWindow(church,trim,window,-.98,12.2,11.12,1.44,3.07);
  pointedWindow(church,trim,window,.98,12.2,11.12,1.44,3.07);
  const circularFrame=new THREE.CircleGeometry(.81,30);
  mesh(church,circularFrame,trim,0,10.0,11.155);
  mesh(church,new THREE.CircleGeometry(.60,30),recess,0,10.0,11.170);
  const spire=mesh(church,new THREE.ConeGeometry(3.91,7.87,8),roof,0,21.13,8.38);
  spire.rotation.y=Math.PI/8;
  box(church,trim,0,25.76,8.39,.14,1.79,.14);
  box(church,trim,0,26.02,8.39,.91,.14,.14);
}
