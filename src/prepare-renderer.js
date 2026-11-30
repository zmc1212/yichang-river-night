import * as THREE from 'three';
import {nextPaint} from './loading.js';

function packSurface(geometry) {
  const {normal,uv}=geometry.attributes;
  if(normal?.array instanceof Float32Array&&normal.count>=256&&normal.usage===THREE.StaticDrawUsage) {
    const packed=new Int16Array(normal.array.length);
    for(let i=0;i<packed.length;i++) packed[i]=Math.round(32767*THREE.MathUtils.clamp(normal.array[i],-1,1));
    geometry.setAttribute('normal',new THREE.BufferAttribute(packed,normal.itemSize,true));
  }
  if(uv?.array instanceof Float32Array&&uv.count>=256&&uv.usage===THREE.StaticDrawUsage) {
    // Unit-square atlas coordinates fit in 16 bits. Tiled world-space UVs stay floating point.
    if(uv.array.every(v=>v>=0&&v<=1)) {
      const packed=new Uint16Array(uv.array.length);
      for(let i=0;i<packed.length;i++) packed[i]=Math.round(65535*uv.array[i]);
      geometry.setAttribute('uv',new THREE.BufferAttribute(packed,uv.itemSize,true));
    }
  }
  if(!geometry.boundingSphere) geometry.computeBoundingSphere();
}

export async function waitForFrame(renderer,check) {
  const gl=renderer.getContext();
  const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(!fence) { check(); return; }
  try {
    gl.flush();
    while(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED) {
      check();
      await nextPaint();
    }
  } finally {
    gl.deleteSync(fence);
  }
}

export async function prepareRenderer(renderer,scene,camera,hdrTarget,maps,loading,check) {
  const geometries=new Set(), materials=new Set(), textures=new Set(Object.values(maps));
  scene.traverse(object=>{
    if(!object.isMesh&&!object.isPoints&&!object.isLine) return;
    geometries.add(object.geometry);
    for(const material of Array.isArray(object.material)?object.material:[object.material]) materials.add(material);
  });
  for(const material of materials) {
    for(const texture of [material.map,material.emissiveMap]) {
      if(texture?.image&&texture.image.width*texture.image.height>=512*512&&!texture.isRenderTargetTexture) textures.add(texture);
    }
  }
  const previous=renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(hdrTarget);
    renderer.compile(scene,camera);
  } finally { renderer.setRenderTarget(previous); }
  const programs=new Set(renderer.info.programs);
  const totalPrograms=programs.size;
  let count=0, start=performance.now();
  for(const geometry of geometries) {
    packSurface(geometry);
    count++;
    if(performance.now()-start>=12) {
      await loading.step(54+8*count/geometries.size,'整理街区模型',`${count} / ${geometries.size} 组几何`);
      check();
      start=performance.now();
    }
  }
  count=0;
  await loading.step(62,'准备建筑与水面的贴图');
  for(const texture of textures) {
    renderer.initTexture(texture);
    if(++count%8===0) {
      await loading.step(62+6*count/textures.size,'准备建筑与水面的贴图',`${count} / ${textures.size} 张`);
      check();
    }
  }
  while(programs.size) {
    check();
    start=performance.now();
    for(const program of programs) {
      if(!program.isReady()) continue;
      // Cache locations and diagnostics as well as the linked programs.
      program.getUniforms();
      programs.delete(program);
      if(performance.now()-start>=12) break;
    }
    count=totalPrograms-programs.size;
    await loading.step(68+15*count/totalPrograms,'预热灯光与倒影',`${count} / ${totalPrograms} 个着色程序`);
  }
}
