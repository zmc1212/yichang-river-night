import * as THREE from 'three';
import { randomFrom } from './geometry.js';

export const mojiSummit=[2112,735];
export const mojiLookout=[2358,536];

const west=1050, east=2590, waterward=451, inland=1381;
const texelSize=3;
const clamp=THREE.MathUtils.clamp, smooth=THREE.MathUtils.smoothstep, lerp=THREE.MathUtils.lerp;

function groveNoise(x,z) {
  const left=Math.floor(x), near=Math.floor(z);
  const u=smooth(x-left,0,1), v=smooth(z-near,0,1);
  const hash=(i,j)=>{
    const n=Math.sin(i*127.1+j*311.7)*43758.5453;
    return n-Math.floor(n);
  };
  return lerp(lerp(hash(left,near),hash(left+1,near),u),lerp(hash(left,near+1),hash(left+1,near+1),u),v);
}

function slopeLights(south,ground) {
  const random=randomFrom(88441), lights=[];
  for(let column=west+8;column<east-8;column+=5.1) {
    const bank=south(column);
    let ridgeHeight=0, ridgeZ=bank+60;
    for(let z=bank+44;z<bank+465;z+=9) {
      const height=ground(column,z);
      if(height>ridgeHeight) {
        ridgeHeight=height;
        ridgeZ=z;
      }
    }
    const reach=smooth(column,west+10,west+178)*(1-smooth(column,east-161,east-12));
    const summit=Math.exp(-Math.pow((column-mojiSummit[0])/128,2));
    const ridgeLevel=.69+.31*smooth(ridgeHeight,45,133);
    // Each grove fades downslope at a different height, following the local ridge.
    for(let row=bank+34;row<ridgeZ+33;row+=5.25) {
      const x=column+(random()-.5)*5.6, z=row+(random()-.5)*5.7;
      const y=ground(x,z);
      const rise=(y-16)/Math.max(24,ridgeHeight-16);
      const crest=smooth(rise,.61,1.01);
      const facing=smooth(ground(x,z+11)-ground(x,z-11),-4.5,4.2);
      const woodland=.66*groveNoise(x/55,z/33)+.34*groveNoise(x/23-7,z/19+4);
      const clearing=smooth(woodland,.26,.67);
      const lowerEdge=lerp(.29,.12,woodland);
      const slopeCover=smooth(rise,lowerEdge,.68)*smooth(y,18,45)*(1-smooth(z-ridgeZ,5,33));
      const density=reach*slopeCover*(.25+.68*clearing+.11*crest)*(.31+.69*facing);
      if(random()>density) continue;
      const seed=random();
      const shade=smooth(rise,lowerEdge,.72);
      const crestShade=lerp(1,.72,crest)*lerp(1,.84,crest*(1-clearing));
      const output=(.20+.71*Math.pow(random(),2.3))*ridgeLevel
        *(.28+.26*shade+.20*clearing+.20*crest*summit)*(.55+.45*shade)*crestShade;
      const radius=3.0+random()*6.3;
      lights.push({x,y:y+1.7+3.0*random(),z,seed,output,radius,crest:smooth(rise,.38,.95)});
    }
  }
  return lights;
}

function lightMap(lights) {
  const width=Math.ceil((east-west)/texelSize), height=Math.ceil((inland-waterward)/texelSize);
  // Use the same fixtures for the visible highlights and the light falling through the canopy.
  const spill=new Float32Array(width*height);
  const crestLight=new Float32Array(width*height);
  for(const {x,z,output,radius,crest} of lights) {
    const a=(x-west)/(east-west)*width-.5, b=(z-waterward)/(inland-waterward)*height-.5;
    const r=radius/texelSize;
    for(let j=Math.max(0,Math.floor(b-4.7*r));j<Math.min(height,b+2.8*r);j++) {
      for(let i=Math.max(0,Math.floor(a-3.4*r));i<Math.min(width,a+3.4*r);i++) {
        const dx=(i-a)/r, dz=(j-b)/r;
        const hotspot=Math.exp(-1.58*(dx*dx+1.4*dz*dz));
        const downslope=dz+1.20;
        const wash=Math.exp(-.31*dx*dx-.19*downslope*downslope);
        const energy=output*(.78*hotspot+.16*wash);
        const index=i+j*width;
        spill[index]+=energy;
        crestLight[index]+=energy*crest;
      }
    }
  }
  const data=new Uint8Array(2*spill.length);
  for(let i=0;i<spill.length;i++) {
    data[2*i]=Math.round(255*spill[i]/(spill[i]+.92));
    data[2*i+1]=Math.round(255*crestLight[i]/Math.max(.001,spill[i]));
  }
  const map=new THREE.DataTexture(data,width,height,THREE.RGFormat);
  map.minFilter=THREE.LinearFilter;
  map.magFilter=THREE.LinearFilter;
  map.needsUpdate=true;
  return map;
}

export function buildMojiLighting(parent,south,ground,uniforms) {
  const lights=slopeLights(south,ground);
  uniforms.mojiLightMap.value=lightMap(lights);
  addCrownLights(parent,lights,uniforms);
}

export function mojiLightUniforms() {
  return {mojiNight:{value:1},mojiClock:{value:0},mojiLightMap:{value:null},mojiColors:{value:new THREE.Vector3()}};
}

export const mojiLightingGLSL=`
  uniform float mojiNight;
  uniform float mojiClock;
  uniform sampler2D mojiLightMap;
  uniform vec3 mojiColors;

  float mojiMovement(vec3 p) {
    return mojiNight*(.92+.08*sin(mojiClock*.19-p.x*.008+p.y*.022));
  }

  vec2 mojiLight(vec3 p) {
    vec2 uv=(p.xz-vec2(${west}.,${waterward}.))/vec2(${east-west}.,${inland-waterward}.);
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.)))) return vec2(0.);
    vec2 field=texture2D(mojiLightMap,uv).rg;
    return vec2(field.r*mojiMovement(p),field.g);
  }

  vec3 mojiColor(vec3 p,float seed,float crest) {
    float ridge=smoothstep(35.,148.,p.y);
    float palette=.5+.5*sin(mojiClock*.115+.46-(p.x-2160.)*.00255);
    float hills=.5+.5*sin(p.x*.014+p.z*.009);
    vec3 amber=mix(vec3(.061,.225,.067),vec3(.81,.36,.075),clamp(ridge*.70+.29*hills+.13*seed,0.,1.));
    vec3 blue=mix(vec3(.033,.31,.65),vec3(.30,.14,.66),ridge*(.72+.16*seed));
    vec3 tour=mix(amber,blue,smoothstep(.33,.84,palette));
    float edge=smoothstep(.14,1.08,crest+(seed-.5)*.19);
    vec3 jade=mix(vec3(.023,.216,.141),vec3(.52,.30,.067),edge);
    vec3 ice=mix(vec3(.025,.128,.384),vec3(.16,.43,.66),edge);
    vec3 ember=mix(vec3(.41,.051,.021),vec3(.63,.30,.070),edge);
    return tour*(1.-dot(mojiColors,vec3(1.)))+jade*mojiColors.x+ice*mojiColors.y+ember*mojiColors.z;
  }
`;

function addCrownLights(parent,lights,uniforms) {
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(lights.flatMap(({x,y,z})=>[x,y,z]),3));
  geometry.setAttribute('lamp',new THREE.Float32BufferAttribute(lights.flatMap(({seed,output,radius,crest})=>[seed,output,radius,crest]),4));
  const material=new THREE.PointsMaterial({
    size:1,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  });
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec4 lamp;
        varying vec3 lampColor;
        varying vec2 crown;
        ${mojiLightingGLSL}
      `)
      .replace('gl_PointSize = size;',`
        vec3 p=(modelMatrix*vec4(transformed,1.)).xyz;
        lampColor=mojiColor(p,lamp.x,lamp.w);
        crown=vec2(lamp.x,lamp.y*mojiMovement(p));
        gl_PointSize=size*(2.1+lamp.z*.94)*projectionMatrix[1][1];
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 lampColor;
        varying vec2 crown;
      `)
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec2 p=gl_PointCoord*2.-1.;
        float lean=(crown.x-.5)*1.10;
        vec2 leaves=vec2(p.x+lean*p.y,p.y*(1.08+.65*crown.x));
        float edge=dot(leaves,leaves);
        float needles=.65+.35*sin(leaves.x*8.2+leaves.y*4.4+crown.x*8.)*sin(leaves.y*10.1-crown.x*4.2);
        float foliage=exp(-edge*3.6)*needles*(1.-smoothstep(.51,1.0,edge));
        vec2 center=leaves+vec2((crown.x-.46)*.54,.21);
        float fixture=.15*smoothstep(.70,.97,crown.x)*exp(-dot(center,center)*30.);
        diffuseColor.rgb*=lampColor*1.39;
        diffuseColor.a*=crown.y*(foliage+fixture);
      `);
  };
  const points=new THREE.Points(geometry,material);
  points.name='磨基山树冠灯光';
  parent.add(points);
}
