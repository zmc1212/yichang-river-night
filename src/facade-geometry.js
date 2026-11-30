import * as THREE from 'three';
import { mesh } from './geometry.js';

const fullUV = [0, 0, 1, 1];

export function outwardOutline(outline) {
  const area=outline.reduce((sum,[x,z],i)=>{
    const [a,b]=outline[(i+1)%outline.length];
    return sum+x*b-z*a;
  },0);
  return area>0?outline:[...outline].reverse();
}

export function walls(outline, riverSide = 1) {
  return outline.map(([x,z], i) => {
    const [x1,z1] = outline[(i+1)%outline.length];
    const length = Math.hypot(x1-x,z1-z);
    const dx = (x1-x)/length, dz = (z1-z)/length;
    return {length, riverFacing:-dx*riverSide > .35,
      point:(along,y,offset) => [x+dx*along+dz*offset,y,z+dz*along-dx*offset]};
  });
}

export function facadeMesh(parent,cellSize=0) {
  const active = new Map(), batches = [];

  function quad(material, a, b, c, d, [u0,v0,u1,v1]=fullUV) {
    const key=cellSize?`${material.id}/${Math.floor(a[0]/cellSize)}/${Math.floor(a[2]/cellSize)}`:material.id;
    let batch=active.get(key);
    // Keep one facade sector within 16-bit indices, even for dense balcony reveals.
    if(!batch||batch.positions.length>=65532*3) {
      batch={material,positions:[],indices:[],uv:[]};
      active.set(key,batch);
      batches.push(batch);
    }
    const {positions,indices,uv} = batch;
    const first = positions.length/3;
    positions.push(...a,...b,...c,...d);
    uv.push(u0,v0,u1,v0,u1,v1,u0,v1);
    indices.push(first,first+2,first+1,first,first+3,first+2);
  }

  function panel(face, material, left, bottom, right, top, offset=0, uv) {
    const p = face.point;
    quad(material,p(left,bottom,offset),p(right,bottom,offset),
      p(right,top,offset),p(left,top,offset),uv ?? [left*.42,bottom*.42,right*.42,top*.42]);
  }

  function reveal(face, material, left, bottom, right, top, back, front) {
    const p = face.point;
    quad(material,p(left,bottom,back),p(right,bottom,back),p(right,bottom,front),p(left,bottom,front));
    quad(material,p(left,top,front),p(right,top,front),p(right,top,back),p(left,top,back));
    quad(material,p(left,bottom,back),p(left,bottom,front),p(left,top,front),p(left,top,back));
    quad(material,p(right,bottom,front),p(right,bottom,back),p(right,top,back),p(right,top,front));
  }

  function band(face, material, left, bottom, right, top, back, front, liner=material) {
    panel(face,material,left,bottom,right,top,front);
    reveal(face,liner,left,bottom,right,top,back,front);
  }

  function flush() {
    for (const {material,positions,indices,uv} of batches) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      mesh(parent,geometry,material);
    }
  }

  return {quad,panel,band,reveal,flush};
}
