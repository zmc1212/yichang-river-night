import * as THREE from 'three';
import { randomFrom, texture } from './geometry.js';

export const mojiSummit=[2112,735];
export const mojiLookout=[2358,536];

// Light falls in separate groves along the river-facing ridges.
const groves=[
  {x:1249,z:1074,width:124,depth:113,strength:.79},
  {x:1452,z:952,width:122,depth:114,strength:.68},
  {x:1635,z:899,width:146,depth:103,strength:.86},
  {x:1898,z:808,width:187,depth:136,strength:.76},
  {x:2122,z:725,width:178,depth:146,strength:1.00},
  {x:2381,z:684,width:153,depth:139,strength:.72},
];

export function mojiFieldAt(x,z) {
  let strength=0;
  for(const grove of groves) {
    const dx=(x-grove.x)/grove.width, dz=(z-grove.z)/grove.depth;
    strength+=grove.strength*Math.exp(-(dx*dx+dz*dz)*1.23);
  }
  return Math.min(1,strength);
}

export function mojiLightUniforms() {
  return {mojiNight:{value:1},mojiClock:{value:0}};
}

export const mojiLightingGLSL=`
  uniform float mojiNight;
  uniform float mojiClock;

  float mojiGrove(vec2 p,vec2 center,vec2 radius) {
    vec2 d=(p-center)/radius;
    return exp(-dot(d,d)*1.23);
  }

  float mojiLight(vec3 p) {
    float field=0.0;
    ${groves.map(({x,z,width,depth,strength})=>
      `field+=mojiGrove(p.xz,vec2(${x}.,${z}.),vec2(${width}.,${depth}.))*${strength.toFixed(2)};`).join('\n    ')}
    float movement=.87+.13*sin(mojiClock*.23-p.x*.009+p.y*.021);
    return min(field,1.0)*smoothstep(9.,38.,p.y)*movement*mojiNight;
  }

  vec3 mojiColor(vec3 p,float seed) {
    float ridge=smoothstep(27.,134.,p.y);
    float palette=.5+.5*sin(mojiClock*.17+.69-(p.x-2090.)*.0025);
    vec3 jade=vec3(.024,.20,.073);
    vec3 gold=vec3(.85,.37,.068);
    vec3 blue=vec3(.040,.36,.87);
    vec3 violet=vec3(.28,.11,.78);
    float seam=.5+.5*sin(p.x*.017+p.z*.014);
    vec3 warm=mix(jade,gold,clamp(ridge*.55+.31*seam+.25*seed,0.,1.));
    vec3 cool=mix(blue,violet,clamp(.15+.55*ridge+.23*seed,0.,1.));
    return mix(warm,cool,smoothstep(.24,.91,palette));
  }
`;

export function mojiSlopeLights(south,ground) {
  const random=randomFrom(88441),lights=[];
  for(let east=1138;east<2530;east+=6.25) {
    for(let depth=22;depth<369;depth+=6.3) {
      const x=east+(random()-.5)*6.2,z=south(x)+depth+(random()-.5)*6.2;
      const field=mojiFieldAt(x,z);
      if(field<.26||random()>field*.62) continue;
      const y=ground(x,z);
      if(y<19||ground(x,z+8)<ground(x,z-8)-.7) continue;
      const seed=random();
      lights.push([x,y+.7+3.6*random(),z,seed]);
    }
  }
  return lights;
}

export function addMojiPoints(parent,lights,uniforms) {
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(lights.flatMap(point=>point.slice(0,3)),3));
  geometry.setAttribute('lampSeed',new THREE.Float32BufferAttribute(lights.map(point=>point[3]),1));
  const sprite=texture(32,32,(ctx,w,h)=>{
    const halo=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    halo.addColorStop(0,'rgba(255,255,255,1)');
    halo.addColorStop(.27,'rgba(255,255,255,.92)');
    halo.addColorStop(.62,'rgba(255,255,255,.28)');
    halo.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=halo;
    ctx.fillRect(0,0,w,h);
  });
  const material=new THREE.PointsMaterial({
    map:sprite,size:5.4,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  });
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute float lampSeed;
        varying vec3 mojiPointColor;
        ${mojiLightingGLSL}
      `)
      .replace('gl_PointSize = size;',`
        vec3 p=(modelMatrix*vec4(transformed,1.)).xyz;
        mojiPointColor=mojiColor(p,lampSeed)*mojiLight(p)*(.79+lampSeed*lampSeed*2.02);
        gl_PointSize = size*(.58+.89*lampSeed)*clamp(projectionMatrix[1][1]*.34,.57,1.06);
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nvarying vec3 mojiPointColor;')
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mojiPointColor;');
  };
  const points=new THREE.Points(geometry,material);
  points.name='磨基山山脊点光';
  parent.add(points);
}
