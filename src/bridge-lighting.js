import * as THREE from 'three';
import { deckHeightAt, mainEnd } from './bridge-layout.js';
import { lampHaloMaterial } from './atmosphere.js';

const copper=new THREE.Color('#ff805b');
const lavender=new THREE.Color('#d88ece');
const cyan=new THREE.Color('#52c1f5');
const paleBlue=new THREE.Color('#a0c1ff');
const forward=new THREE.Vector3(0,0,1);

export function bridgeLightColor(x) {
  const {smoothstep}=THREE.MathUtils;
  if(x < -181) return copper.clone().lerp(lavender,smoothstep(x,-315,-181));
  if(x < 15) return lavender.clone().lerp(cyan,smoothstep(x,-181,5));
  return cyan.clone().lerp(paleBlue,smoothstep(x,85,425));
}

export function addLampEmission(material,night,strength) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.bridgeNight=night;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 lampTint;')
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        lampTint = vec3(1.);
        #ifdef USE_INSTANCING_COLOR
          lampTint = instanceColor;
        #endif
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float bridgeNight;\nvarying vec3 lampTint;')
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        totalEmissiveRadiance += lampTint * bridgeNight * ${strength.toFixed(3)};
      `);
  };
  material.customProgramCacheKey=()=>`bridgeLamp-${strength}`;
  return material;
}

export function lightBridgeRoad(material,night) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.bridgeNight=night;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nbridgeRoadPoint = uv * 4.3;');
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float bridgeNight;\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float lane = abs(bridgeRoadPoint.y);
        float along = mod(bridgeRoadPoint.x + 1079.5,39.) - 19.5;
        float roadPool = exp(-dot(vec2(along/8.5,(lane-7.7)/4.25),vec2(along/8.5,(lane-7.7)/4.25)));
        float medianSpill = exp(-pow((lane-1.45)/1.65,2.))*(1.-smoothstep(463.,470.,abs(bridgeRoadPoint.x)));
        vec3 medianColor = mix(vec3(1.,.29,.14),vec3(.21,.46,1.),smoothstep(-283.,-70.,bridgeRoadPoint.x));
        totalEmissiveRadiance += bridgeNight * diffuseColor.rgb
          * (roadPool * vec3(.96,.62,.29) * 1.40 + medianSpill * medianColor * .25);
      `);
  };
  return material;
}

export function addBridgeFloodlights(api,fixtures,night) {
  const housings=[], lenses=[], mounts=[];
  for(const fixture of fixtures){
    const position=new THREE.Vector3(...fixture.position);
    const direction=new THREE.Vector3(...fixture.direction).normalize();
    const rotation=new THREE.Quaternion().setFromUnitVectors(forward,direction);
    const [width,height,depth]=fixture.size;
    housings.push({pos:fixture.position,scale:fixture.size,quaternion:rotation});
    lenses.push({
      pos:position.clone().addScaledVector(direction,depth*.506).toArray(),
      scale:[width*.80,height*.73,.032],quaternion:rotation,color:fixture.color,
    });
    mounts.push({pos:[position.x,fixture.base+.055,position.z],scale:[width*.63,.11,depth+.20]});
    mounts.push({pos:[position.x,(fixture.base+position.y)*.5,position.z],
      scale:[width*.17,position.y-fixture.base,depth*.52]});
  }
  const cube=new THREE.BoxGeometry();
  const casing=api.material('#515b61',{roughness:.71,metalness:.29});
  const lens=addLampEmission(api.customMaterial({color:'#c2cad0',roughness:.25}),night,3.15);
  api.instance(cube,casing,housings).name='塔脚和索区灯具外壳';
  api.instance(cube,casing,mounts);
  api.instance(cube,lens,lenses).name='塔脚和索区投光镜面';
}

export function addFasciaLights(api,night,edge) {
  const housings=[], lenses=[];
  const warmWhite=new THREE.Color('#ffe1b5');
  for(const side of [-1,1]){
    for(let x=-mainEnd+3;x<mainEnd-2;x+=7.8){
      const z=side*(edge+.034);
      const level=deckHeightAt(x)-.263;
      const color=bridgeLightColor(x).lerp(warmWhite,.49);
      color.multiplyScalar(.46+.25*(.5+.5*Math.sin(x*.039)));
      const pitch=Math.atan2(deckHeightAt(x+2)-deckHeightAt(x-2),4);
      const rotation=[0,0,pitch];
      housings.push({pos:[x,level,z],scale:[5.52,.16,.104],rotation});
      lenses.push({pos:[x,level+.017,z+side*.06],scale:[5.35,.057,.035],rotation,color});
    }
  }
  const geometry=new THREE.BoxGeometry();
  api.instance(geometry,api.material('#334454',{roughness:.78}),housings);
  const lens=addLampEmission(api.customMaterial({color:'#9dabb6',roughness:.56}),night,1.86);
  api.instance(geometry,lens,lenses).name='桥边短节轮廓灯';
}

export function addBridgeLampHalos(api,night,fixtures) {
  const halo=api.instance(new THREE.PlaneGeometry(),lampHaloMaterial(night),fixtures);
  halo.name='桥面灯具近光晕';
  halo.renderOrder=3;
}
