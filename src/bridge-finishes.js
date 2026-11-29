import { Float32BufferAttribute } from 'three';
import { bridgeLightColor } from './bridge-lighting.js';

const grain = `
  float bridgeGrain(vec2 position) {
    vec2 cell = floor(position), f = fract(position);
    vec2 s = f*f*(3.-2.*f);
    vec4 seed = vec4(dot(cell,vec2(121.7,173.3))) + vec4(0.,121.7,173.3,295.);
    vec4 g = fract(sin(seed)*41725.23);
    return mix(mix(g.x,g.y,s.x),mix(g.z,g.w,s.x),s.y);
  }
`;

export function addTowerCoordinates(geometry,tower,deck) {
  const position=geometry.attributes.position;
  const point=[], tint=[];
  const [r,g,b]=bridgeLightColor(tower.x).toArray();
  for(let i=0;i<position.count;i++){
    const y=position.getY(i);
    point.push(position.getX(i),y,position.getZ(i),deck+y);
    tint.push(r,g,b);
  }
  geometry.setAttribute('towerPoint',new Float32BufferAttribute(point,4));
  geometry.setAttribute('towerTint',new Float32BufferAttribute(tint,3));
}

export function finishTower(material,night) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.bridgeNight=night;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec4 towerPoint;
        attribute vec3 towerTint;
        varying vec4 bridgeTowerPoint;
        varying vec3 bridgeTowerTint;
      `)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        bridgeTowerPoint = towerPoint;
        bridgeTowerTint = towerTint;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        uniform float bridgeNight;
        varying vec4 bridgeTowerPoint;
        varying vec3 bridgeTowerTint;
        ${grain}
      `)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 pylon = bridgeTowerPoint.xyz;
        float elevation = bridgeTowerPoint.w;
        float acrossCast = pylon.z + pylon.x*.71;
        float grain = bridgeGrain(vec2(acrossCast*.62,pylon.y*.27));
        float streak = bridgeGrain(vec2(acrossCast*1.9,pylon.y*.077));
        float level = (pylon.y+.72)/4.7;
        float line = abs(fract(level)-.5)*4.7;
        float seam = (1.-smoothstep(.014,.071,line)) * (1.-smoothstep(.058,.31,fwidth(pylon.y)));
        float castTone = bridgeGrain(vec2(acrossCast*.34,floor(level+.5)*.77));
        vec2 tie = (fract(vec2(acrossCast/2.63,level+.18))-.5)*vec2(2.63,4.7);
        float tieMark = (1.-smoothstep(.031,.065,length(tie))) * (1.-smoothstep(.043,.26,fwidth(pylon.y)));
        float tide = 1.-smoothstep(.43,3.38,elevation + (grain-.5)*1.32);
        float pier = 1.-smoothstep(-7.4,-5.5,pylon.y);
        float paint = .91 + grain*.08 + castTone*.09 - seam*(.073 + streak*.084);
        paint -= tide*(.24 + streak*.14) + pier*(tieMark*.12 + smoothstep(.38,.87,streak)*.074);
        diffuseColor.rgb *= paint * mix(vec3(.87,.96,.905),vec3(1.),1.-tide);
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        vec3 concreteFace = normalize(cross(dFdx(pylon),dFdy(pylon)));
        float acrossFace = .54 + .46*abs(concreteFace.z);
        float upper = max(0.,pylon.y+4.65);
        float columnWash = smoothstep(-7.38,-4.4,pylon.y)*(.32+.77*exp(-upper*.026));
        float pierWash = (1.-smoothstep(-10.4,-6.3,pylon.y))*smoothstep(2.5,16.0,elevation)*.93;
        float shaft = .72 + .28*bridgeGrain(vec2(acrossCast*.27,pylon.y*.098));
        vec3 wash = mix(bridgeTowerTint,vec3(.79,.88,1.),.105);
        totalEmissiveRadiance += diffuseColor.rgb * wash
          * (columnWash + pierWash) * acrossFace * shaft * bridgeNight * 1.13;
      `);
  };
  return material;
}

export function finishPierGuard(material) {
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 fenderPoint;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        fenderPoint = (modelMatrix * vec4(transformed,1.)).xyz;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 fenderPoint;
        ${grain}
      `)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float distanceAlong = fenderPoint.x*.77+fenderPoint.z*.58;
        float mottling = bridgeGrain(vec2(distanceAlong*.56,fenderPoint.y*1.07));
        float run = bridgeGrain(vec2(distanceAlong*1.66,fenderPoint.y*.17));
        float water = 1.-smoothstep(.28,1.38,fenderPoint.y+(mottling-.5)*.55);
        float drip = smoothstep(.5,.84,run)*(1.-smoothstep(.68,4.01,fenderPoint.y))*.17;
        diffuseColor.rgb *= (.84+.19*mottling-drip) * mix(vec3(1.),vec3(.64,.66,.51),water);
      `);
  };
  return material;
}
