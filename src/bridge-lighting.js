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

export function addLampEmission(material,night,strength,kerbLenses=false) {
  if(kerbLenses) material.defines={...material.defines,BRIDGE_FLOOD_LENS:1};
  material.onBeforeCompile=shader=>{
    shader.uniforms.bridgeNight=night;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 lampTint;\n#ifdef BRIDGE_FLOOD_LENS\nvarying float atKerb;\n#endif')
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        lampTint = vec3(1.);
        #ifdef BRIDGE_FLOOD_LENS
          atKerb=float(abs(instanceMatrix[3].z)<2.);
        #endif
        #ifdef USE_INSTANCING_COLOR
          lampTint = instanceColor;
        #endif
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float bridgeNight;\nvarying vec3 lampTint;\n#ifdef BRIDGE_FLOOD_LENS\nvarying float atKerb;\n#endif')
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float beam=1.;
        #ifdef BRIDGE_FLOOD_LENS
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.32,.34),atKerb*(1.-bridgeNight));
          beam=mix(1.,.16+.84*pow(max(dot(normal,normalize(vViewPosition)),0.),2.),atKerb);
        #endif
        totalEmissiveRadiance += lampTint * bridgeNight * ${strength.toFixed(3)} * beam;
      `);
  };
  material.customProgramCacheKey=()=>`bridgeLamp-${strength}`;
  return material;
}

export function lightBridgeRoad({asphalt,paving,whiteMark,yellowMark},night,violetWash,fixtures) {
  // Integrate the existing median projectors onto the road in bridge metres.
  const samples=1024, irradiance=new Float32Array(samples);
  const texelsPerMetre=samples/(2*mainEnd);
  for(const {position:[x,y,z]} of fixtures) {
    if(Math.abs(z)>2 || y<deckHeightAt(x,z))continue;
    const centre=(x+mainEnd)*texelsPerMetre-.5;
    const radius=Math.ceil(8*texelsPerMetre);
    for(let i=Math.max(0,Math.floor(centre)-radius);i<=Math.min(samples-1,Math.ceil(centre)+radius);i++) {
      const offset=(i-centre)/(2.9*texelsPerMetre);
      irradiance[i]+=.54*Math.exp(-offset*offset);
    }
  }
  const pixels=Uint8Array.from(irradiance,value=>Math.round(Math.min(1,value)*255));
  const profile=new THREE.DataTexture(pixels,samples,1,THREE.RedFormat);
  profile.magFilter=profile.minFilter=THREE.LinearFilter;
  profile.needsUpdate=true;
  const profileUV='vec2(.5+bridgeRoadPoint.x/'+(2*mainEnd).toFixed(1)+',.5)';
  function roadLighting(shader) {
    shader.uniforms.bridgeNight=night;
    shader.uniforms.violetWash=violetWash;
    shader.uniforms.medianLights={value:profile};
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nbridgeRoadPoint = position.xz;');
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float bridgeNight, violetWash;\nuniform sampler2D medianLights;\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float lane = abs(bridgeRoadPoint.y);
        float along = mod(bridgeRoadPoint.x + 1079.5,39.) - 19.5;
        vec2 fromLamp=vec2(along/10.4,(lane-6.8)/5.1);
        float roadPool=exp(-dot(fromLamp,fromLamp));
        float overlap=exp(-dot(fromLamp*.56,fromLamp*.56));
        float medianOffset=(lane-1.45)/1.65;
        float medianSpill=exp(-medianOffset*medianOffset)*(1.-smoothstep(463.,470.,abs(bridgeRoadPoint.x)));
        vec3 medianColor = mix(vec3(1.,.29,.14),vec3(.21,.46,1.),smoothstep(-283.,-70.,bridgeRoadPoint.x));
        float asphalt=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        vec3 spill=sqrt(asphalt)*vec3(1.,.63,.31)*(.69*roadPool+.23*overlap)
          +diffuseColor.rgb*medianSpill*medianColor*.25;
        float closeRoad=1.-smoothstep(14.,70.,1./gl_FragCoord.w);
        spill*=mix(vec3(1.),vec3(.62,.71,.84),closeRoad);
        if(violetWash>0.) {
          float anchor=texture2D(medianLights,${profileUV}).r;
          float laneOffset=(lane-1.30)/3.45;
          float across=exp(-laneOffset*laneOffset);
          vec3 road=sqrt(asphalt)*vec3(1.57,.54,.19)*(.94*roadPool+.21*overlap);
          road+=sqrt(asphalt)*anchor*across*vec3(2.47,.80,.49);
          spill=mix(spill,road,violetWash);
        }
        totalEmissiveRadiance+=bridgeNight*spill;
      `);
  }
  for(const surface of [asphalt,whiteMark,yellowMark])surface.onBeforeCompile=roadLighting;
  paving.onBeforeCompile=shader=>{
    shader.uniforms.violetWash=violetWash;
    shader.uniforms.medianLights={value:profile};
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nbridgeRoadPoint=position.xz;');
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float violetWash;\nuniform sampler2D medianLights;\nvarying vec2 bridgeRoadPoint;')
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        if(abs(bridgeRoadPoint.y)<1.41) {
          vec2 tile=bridgeRoadPoint/.16;
          vec2 width=max(fwidth(tile),vec2(.001));
          vec2 joint=1.-smoothstep(vec2(0.),width+.013,.5-abs(fract(tile)-.5));
          float resolved=1.-smoothstep(.25,.85,max(width.x,width.y));
          float grit=dot(diffuseColor.rgb,vec3(.21,.72,.07));
          diffuseColor.rgb=vec3(.26,.235,.197)*(.80+.75*grit)*(1.-.27*max(joint.x,joint.y)*resolved);
        }
      `)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        if(abs(bridgeRoadPoint.y)<1.41) normal=normalize(mix(nonPerturbedNormal,normal,.095));
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if (violetWash>0. && abs(bridgeRoadPoint.y)<1.41) {
          float anchor=texture2D(medianLights,${profileUV}).r;
          totalEmissiveRadiance+=violetWash*anchor*sqrt(diffuseColor.rgb)*vec3(1.32,.36,.48);
        }
      `);
  };
}

export function addBridgeFloodlights(api,fixtures,night,violetWash) {
  const housings=[], lenses=[], mounts=[],glows=[];
  const rose=new THREE.Color('#ffc4df'),ice=new THREE.Color('#c7c9ff');
  for(const fixture of fixtures){
    const position=new THREE.Vector3(...fixture.position);
    const direction=new THREE.Vector3(...fixture.direction).normalize();
    const rotation=new THREE.Quaternion().setFromUnitVectors(forward,direction);
    if(fixture.widthAxis) {
      const widthAxis=new THREE.Vector3(...fixture.widthAxis);
      const heightAxis=direction.clone().cross(widthAxis);
      rotation.setFromRotationMatrix(new THREE.Matrix4().makeBasis(widthAxis,heightAxis,direction));
    }
    const [width,height,depth]=fixture.size;
    housings.push({pos:fixture.position,scale:fixture.size,quaternion:rotation});
    const face=position.clone().addScaledVector(direction,depth*.506).toArray();
    lenses.push({
      pos:face,
      scale:[width*.80,height*.73,.032],quaternion:rotation,color:fixture.color,
    });
    if(direction.y>0) {
      const median=Math.abs(position.z)<2;
      glows.push({pos:face,scale:median?[4.4,3.6,1]:[6.5,5.4,1],color:median?rose:ice});
    }
    const stem=position.y-fixture.base;
    mounts.push({pos:[position.x,fixture.base+Math.sign(stem)*.055,position.z],scale:[width*.63,.11,depth+.20]});
    mounts.push({pos:[position.x,(fixture.base+position.y)*.5,position.z],
      scale:[width*.17,Math.abs(stem),depth*.52]});
  }
  const cube=new THREE.BoxGeometry();
  const casing=api.material('#515b61',{roughness:.71,metalness:.29});
  const lens=addLampEmission(api.customMaterial({color:'#c2cad0',roughness:.25}),night,3.15,true);
  api.instance(cube,casing,housings).name='塔脚和索区灯具外壳';
  api.instance(cube,casing,mounts);
  api.instance(cube,lens,lenses).name='塔脚和索区投光镜面';
  const halo=api.instance(new THREE.PlaneGeometry(),lampHaloMaterial(violetWash),glows);
  halo.name='索脚和塔脚灯晕';
  halo.renderOrder=3;
  return halo;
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
