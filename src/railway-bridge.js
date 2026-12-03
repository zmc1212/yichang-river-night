import {DoubleSide, MathUtils} from 'three';
import {beam, box, grid, tube} from './geometry.js';

// Heights use the river surface in the aerial photograph as the local datum.
export const railDeckY=48.7;
const piers=[604,879,1154], span=275, lowerRise=52.6, ribDepth=4.1;

export function railwayMaterials(mat) {
  const apron=mat('宜万铁路桥变高度梁腹','#a0a7ad',{side:DoubleSide,roughness:.86,
    emissive:'#2985ff',emissiveIntensity:1.48});
  const pier=mat('宜万铁路桥中墩粉白投光','#aa9d9d',{side:DoubleSide,roughness:.85,
    emissive:'#ffb4d0',emissiveIntensity:1.25});
  const hanger=mat('宜万铁路桥吊杆脚暖光','#a9a3ad',{side:DoubleSide,roughness:.71,
    emissive:'#edb9cd',emissiveIntensity:.85});
  for(const [material,pattern] of [
    [apron,`float bay = fract(surfaceUv.x / 10.0 + .5) - .5;
      float pool = exp(-bay*bay*8.0);
      float height = clamp(surfaceUv.y,0.,1.);
      totalEmissiveRadiance *= (.18 + .82*sqrt(height))*(.64 + .48*pool);
      totalEmissiveRadiance *= mix(vec3(.56,.67,1.),vec3(1.06,1.19,1.),height);`],
    [pier,`float edge = abs(2.0*surfaceUv.x-1.0);
      float offset = (edge-.58)*2.1, height=clamp(surfaceUv.y,0.,1.);
      float spread = .52+.48*exp(-offset*offset);
      float foot = exp(-height*8.0);
      totalEmissiveRadiance *= spread*(.72+.42*height+.48*foot)
        *mix(vec3(1.14,.94,1.03),vec3(1.36,.15,.35),foot);`],
    [hanger,`totalEmissiveRadiance *= .22 + 1.3*exp(-clamp(surfaceUv.y,0.,1.)*5.0);`],
  ]) {
    material.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 surfaceUv;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceUv=uv;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 surfaceUv;')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+pattern);
    };
    material.customProgramCacheKey=()=>material.name;
  }
  return {railApron:apron,railPierLight:pier,railHanger:hanger,
    railFoot:mat('铁路中墩临水承台','#877780',{side:DoubleSide,roughness:.86,emissive:'#fa438c',emissiveIntensity:1.05}),
    railFlank:mat('铁路边墩迎水面','#9ca6ad',{side:DoubleSide,roughness:.82,emissive:'#76c3e7',emissiveIntensity:.65}),
    arch:mat('宜万铁路钢管拱上弦','#a4a4a8',{roughness:.67,emissive:'#a5a9c3',emissiveIntensity:.33}),
    archWeb:mat('宜万铁路拱肋腹杆','#85848e',{roughness:.78,emissive:'#9196ae',emissiveIntensity:.30}),
    archLower:mat('宜万铁路拱下缘暖白反光','#c0b7b4',{roughness:.65,emissive:'#f4c7d2',emissiveIntensity:.82}),
    railWash:mat('宜万铁路桥沿梁蓝白灯线','#d8e5ee',{emissive:'#9bd5ff',emissiveIntensity:2.10})};
}

function girderAt(s) {
  const distance=Math.min(...piers.map(p=>Math.abs(s-p)));
  const shoulder=Math.max(0,1-distance/117)**1.75;
  const depth=4.65+9.55*shoulder, edge=7.12+.58*shoulder;
  return {depth,edge,soffit:edge-1.0-depth*.103};
}

function mainGirder(node,m,axis) {
  const top=railDeckY+.99;
  for(const [start,end] of [[474,604],[604,879],[879,1154],[1154,1284]]) {
    const parts=Math.ceil((end-start)/4.2);
    for(const side of [-1,1]) {
      grid(node,m.railApron,parts,1,(u,v)=>{
        const s=MathUtils.lerp(start,end,u),{depth,edge,soffit}=girderAt(s);
        return axis(s,top-(1-v)*depth,side*MathUtils.lerp(soffit,edge,v));
      },{texture:(_,u,v)=>[(end-start)*u+start,v]});
      grid(node,m.trim,parts,1,(u,v)=>{
        const s=MathUtils.lerp(start,end,u);
        return axis(s,top+.025,side*MathUtils.lerp(6.4,girderAt(s).edge,side<0?v:1-v));
      });
    }
    grid(node,m.girder,parts,1,(u,v)=>{
      const s=MathUtils.lerp(start,end,u),{depth,soffit}=girderAt(s);
      return axis(s,top-depth,(2*v-1)*soffit);
    });
  }
}

// Octagonal horizontal sections keep the cutwaters and the light on each
// photographed face continuous from the footing up into the deeper girder.
function concretePier(node,axis,s,rings,materials) {
  const rim=[[-.74,-1],[.74,-1],[1,-.76],[1,.76],[.74,1],[-.74,1],[-1,.76],[-1,-.76]];
  for(let j=1;j<rings.length;j++) {
    const [lo,hi]=[rings[j-1],rings[j]];
    for(let i=0;i<rim.length;i++) {
      const a=rim[i],b=rim[(i+1)%rim.length];
      grid(node,materials[j-1],1,1,(u,v)=>{
        const length=MathUtils.lerp(lo[1],hi[1],v),width=MathUtils.lerp(lo[2],hi[2],v);
        return axis(s+length*MathUtils.lerp(a[0],b[0],u),MathUtils.lerp(lo[0],hi[0],v),
          width*MathUtils.lerp(a[1],b[1],u));
      });
    }
  }
}

function archSpan(node,m,axis,start) {
  const deck=railDeckY+1.32;
  const rib=(u,across,upper)=>axis(start+span*u,
    railDeckY+lowerRise*4*u*(1-u)+(upper?ribDepth:0),across);
  const bays=46;
  for(const side of [-1,1]) {
    for(const offset of [5.50,6.78]) for(const upper of [false,true]) {
      const points=Array.from({length:bays+1},(_,i)=>rib(i/bays,side*offset,upper));
      tube(node,upper?m.arch:m.archLower,points,.38,8);
    }
    for(let i=0;i<bays;i++) {
      const a=i/bays,b=(i+1)/bays;
      const high=i%2===0;
      beam(node,m.archWeb,rib(a,side*6.78,high),rib(b,side*6.78,!high),.34);
      if(high)beam(node,m.archWeb,rib(a,side*6.78,false),rib(a,side*6.78,true),.24);
    }
    for(let station=12.5;station<span-9;station+=10) {
      const u=station/span,top=rib(u,side*6.12,false)[1];
      // The two nearby strings of a hanger share the same pool of light at the deck.
      for(const offset of [-.30,.30]) {
        const s=start+station+offset;
        beam(node,m.railHanger,axis(s,deck,side*6.12),axis(s,top,side*6.12),.21,.23);
      }
      box(node,m.railWash,...axis(start+station,deck,side*6.66),.40,.30,.42);
    }
    for(let i=0;i<bays;i++) {
      const s=start+span*i/bays,end=start+span*(i+1)/bays;
      beam(node,m.railWash,axis(s,railDeckY+1.18,side*girderAt(s).edge),
        axis(end,railDeckY+1.18,side*girderAt(end).edge),.32,.25);
    }
  }
  for(let i=1;i<=11;i++) {
    const u=i/12, left=rib(u,-5.50,true),right=rib(u,5.50,true);
    beam(node,m.archWeb,left,right,.56,.72);
    if(i<11)beam(node,m.archWeb,left,rib((i+1)/12,5.50,true),.36);
  }
}

export function buildRailway(node,m,axis) {
  mainGirder(node,m,axis);
  for(const start of piers.slice(0,2))archSpan(node,m,axis,start);
  const seat=railDeckY-12.9;
  concretePier(node,axis,879,[
    [-1.4,7.9,9.4],[1.0,8.2,9.6],[2.4,4.3,6.0],[seat,4.35,6.0],[seat+1.1,5.0,6.4],
  ],[m.railFoot,m.railFoot,m.railPierLight,m.railPierLight]);
  for(const s of [604,1154])for(const ds of [-2.65,2.65]) {
    concretePier(node,axis,s+ds,[[-1.5,1.75,6.2],[seat,1.65,5.95],[seat+1,1.95,6.15]],
      [m.railFlank,m.railFlank]);
  }
  for(let s=10;s<2030;s+=48) {
    beam(node,m.rail,axis(s,railDeckY+1.1,-5.2),axis(s,railDeckY+8.9,-5.2),.20,.21);
    beam(node,m.rail,axis(s,railDeckY+8.75,-5.2),axis(s,railDeckY+8.75,4.6),.14,.15);
  }
}
