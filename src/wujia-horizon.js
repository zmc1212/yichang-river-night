import { DataTexture, LinearFilter, RedFormat, RepeatWrapping } from 'three';

const azimuths=256;
const heightLevels=7;
const heightStep=42;
const minSlope=-.24;
const maxSlope=.82;

function footprintRange(originX,originZ,dx,dz,outline) {
  let nearest=Infinity, farthest=0;
  for(const [i,[x,z]] of outline.entries()) {
    const [nx,nz]=outline[(i+1)%outline.length];
    const sx=nx-x,sz=nz-z,ox=x-originX,oz=z-originZ;
    const det=dx*sz-dz*sx;
    if(Math.abs(det)<1e-6) continue;
    const edge=(ox*dz-oz*dx)/det;
    const distance=(ox*sz-oz*sx)/det;
    if(edge<0||edge>1||distance<2) continue;
    nearest=Math.min(nearest,distance);
    farthest=Math.max(farthest,distance);
  }
  return farthest?{nearest,farthest}:null;
}

export function wujiaHorizon(ground,towers,neighbors) {
  const probes=towers.map(({id,outline})=>{
    const [x,z]=outline.reduce(([x,z],[px,pz])=>[x+px/outline.length,z+pz/outline.length],[0,0]);
    return {id,x,z};
  }).sort((a,b)=>a.x-b.x);
  const edges=probes.slice(1).map((site,i)=>(probes[i].x+site.x)*.5);
  const rows=probes.length*heightLevels;
  const pixels=new Uint8Array(azimuths*rows);

  // Each row is the apparent skyline at a different height, including the neighboring towers.
  for(const [probeIndex,{id,x,z}] of probes.entries()) {
    for(let col=0;col<azimuths;col++) {
      const angle=(col+.5)/azimuths*2*Math.PI-Math.PI;
      const dx=Math.cos(angle),dz=Math.sin(angle);
      const horizon=Array(heightLevels).fill(minSlope);
      for(let distance=36;distance<=6200;distance=distance*1.10+13) {
        const y=ground(x+dx*distance,z+dz*distance);
        for(let level=0;level<heightLevels;level++) {
          const slope=(y-level*heightStep)/distance;
          horizon[level]=Math.max(horizon[level],slope);
        }
      }
      for(const tower of neighbors) {
        if(tower.id===id) continue;
        const range=footprintRange(x,z,dx,dz,tower.outline);
        if(!range) continue;
        for(let level=0;level<heightLevels;level++) {
          const rise=tower.top-level*heightStep;
          const distance=rise>0?range.nearest:range.farthest;
          horizon[level]=Math.max(horizon[level],rise/distance);
        }
      }
      for(const [level,slope] of horizon.entries()) {
        const row=probeIndex*heightLevels+level;
        const encoded=(Math.min(maxSlope,slope)-minSlope)/(maxSlope-minSlope);
        pixels[row*azimuths+col]=Math.round(encoded*255);
      }
    }
  }

  const texture=new DataTexture(pixels,azimuths,rows,RedFormat);
  texture.minFilter=texture.magFilter=LinearFilter;
  texture.wrapS=RepeatWrapping;
  texture.needsUpdate=true;
  return {texture,edges,rows,heightLevels,heightStep,minSlope,maxSlope};
}
