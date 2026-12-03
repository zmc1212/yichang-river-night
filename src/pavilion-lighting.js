import * as THREE from 'three';

// The pattern is in metres on the building. It stays attached to the plaster
// and wood when the camera moves or the river renders its mirrored view.
const projection = `
  uniform float pavilionTime;
  uniform float pavilionNight;
  uniform float pavilionFlood;
  uniform float pavilionShow;
  uniform vec2 pavilionResponse;
  uniform mat4 pavilionFromWorld;
  varying vec3 pavilionPoint;

  float mountain(float x) {
    return 1.68*sin(x*.34)+.67*sin(x*.91+.8)+.39*sin(x*1.72)+.23*cos(x*2.67+.9);
  }
  float fineLine(float distanceFromLine,float width) {
    float aa=max(fwidth(distanceFromLine),.018);
    return 1.-smoothstep(width,width+aa,abs(distanceFromLine));
  }
  vec3 lanternLandscape(vec2 sheet) {
    float t=pavilionTime;
    float x=sheet.x+1.9*sin(t*.11), y=sheet.y;
    float farRidge=14.0+mountain(x*.72+5.);
    float nearRidge=8.8+mountain(x-8.)+.40*cos(x*.63);
    float water=3.1+.35*sin(.61*x+.4*sin(t*.15));
    float cool=.5+.5*cos(t*.17+.5);
    vec3 gold=vec3(2.1,.79,.145);
    vec3 sky=mix(vec3(.38,.037,.016),vec3(.17,.026,.20),cool);
    vec3 distant=mix(vec3(.38,.095,.12),vec3(.048,.18,.48),cool);
    vec3 ink=mix(vec3(.022,.23,.19),vec3(.014,.29,.23),cool);
    vec3 paint=mix(distant,sky,smoothstep(farRidge-.08,farRidge+.08,y));
    paint=mix(ink,paint,smoothstep(nearRidge-.08,nearRidge+.08,y));
    paint=mix(vec3(.033,.20,.23),paint,smoothstep(water-.08,water+.08,y));
    // Narrow gilt ridges and broken strokes leave dark paper between the layers.
    float ridge=fineLine(y-farRidge,.080)+fineLine(y-nearRidge,.105);
    float stroke=mountain(x*1.43+.39*y)+y*.82;
    float hatch=fineLine(fract(stroke*.91)-.5,.045)*smoothstep(water,water+1.,y)
      *(1.-smoothstep(nearRidge-1.1,nearRidge,y));
    float current=y*2.7+.44*sin(x*.48-t*.27)+.31*sin(x*1.73+y*.7);
    float wave=fineLine(fract(current)-.5,.079)*(.38+.62*smoothstep(-.28,.85,sin(x*.79+y*1.74+t*.23)));
    float disk=length((sheet-vec2(4.5+.85*sin(t*.13),18.6))*vec2(1.,1.06));
    paint+=vec3(1.4,.62,.24)*(1.-smoothstep(1.1,1.3,disk));
    paint+=gold*(ridge*.67+hatch*.096+wave*(1.-smoothstep(water,water+.1,y))*.62);
    return paint;
  }
`;

export function createPavilionLighting(root) {
  root.updateWorldMatrix(true,false);
  const fromWorld={value:root.matrixWorld.clone().invert()};
  const night={value:1}, show={value:0}, time={value:0}, flood={value:0};
  const emitters=new Map();

  function finish(material,warmWash,projected,paving=false) {
    if(emitters.has(material)) return material;
    emitters.set(material,material.emissiveIntensity);
    const response={value:new THREE.Vector2(warmWash,projected)};
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{pavilionFromWorld:fromWorld,pavilionTime:time,pavilionNight:night,
        pavilionShow:show,pavilionResponse:response,pavilionFlood:flood});
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>','#include <common>\nuniform mat4 pavilionFromWorld;\nvarying vec3 pavilionPoint;')
        .replace('#include <project_vertex>',`
          #include <project_vertex>
          pavilionPoint=(pavilionFromWorld*modelMatrix*vec4(transformed,1.)).xyz;`);
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>','#include <common>\n'+projection)
        .replace('#include <emissivemap_fragment>',paving?`
          #include <emissivemap_fragment>
          vec2 floorPoint=pavilionPoint.xz;
          vec2 gate=floorPoint-vec2(0.,16.1);
          vec2 stairs=floorPoint-vec2(0.,6.4);
          vec2 apron=floorPoint-vec2(0.,-20.);
          float threshold=exp(-dot(gate*vec2(.13,.23),gate*vec2(.13,.23)));
          float steps=exp(-dot(stairs*vec2(.16,.23),stairs*vec2(.16,.23)));
          float stoneLight=exp(-dot(apron*vec2(.070,.28),apron*vec2(.070,.28)));
          float sideLamp=exp(-dot((floorPoint-vec2(15.,9.5))*vec2(.21,.14),
                                   (floorPoint-vec2(15.,9.5))*vec2(.21,.14)));
          vec3 spill=vec3(.88,.44,.18)*(threshold+stoneLight*.68)+vec3(1.,.65,.35)*steps;
          spill+=mix(vec3(.35,.26,.17),vec3(.61,.35,.44),pavilionShow)*sideLamp;
          totalEmissiveRadiance+=(.035+diffuseColor.rgb)*spill*pavilionNight;
          totalEmissiveRadiance+=pavilionFlood*pavilionNight*(.06+sqrt(diffuseColor.rgb))
            *(.63*stoneLight+steps+.52*sideLamp)*vec3(1.1,.89,.70);
        `:`
          #include <emissivemap_fragment>
          vec3 local=pavilionPoint;
          vec2 sheet=vec2(local.x+.37*(local.z+6.7),local.y+.12*(local.z+6.7));
          float bay=.5+.5*cos(local.x*1.37+.38*local.z);
          float pool=.36+.64*bay*bay;
          float footing=1.-smoothstep(2.3,4.5,local.y);
          vec3 receiver=normalize(mat3(pavilionFromWorld)*inverseTransformDirection(normal,viewMatrix));
          vec3 source=vec3(-7.,6.,local.z>-6.7?30.:-38.);
          float incidence=max(0.,dot(receiver,normalize(source-local)));
          float graze=.14+.86*incidence;
          vec3 grain=.022+.90*diffuseColor.rgb;
          float belowLamp=max(0.,-local.y-.40);
          float lampGap=max(abs(mod(local.x+2.,4.)-2.)-1.25,0.);
          float scallop=exp(-belowLamp*1.1)*exp(-pow(lampGap/(.17+belowLamp*.32),2.));
          float warm=mix((.30+.70*pool)*(.30+.70*max(incidence,receiver.y*.74)),
            .07+1.26*scallop,1.-smoothstep(-.28,-.08,local.y));
          totalEmissiveRadiance+=grain*pavilionNight*pavilionResponse.x*warm
            *mix(vec3(1.34,.37,.052),vec3(1.24,.66,.26),footing);
          float tileLight=(.46+.79*max(receiver.y,0.))*(.79+.21*bay);
          vec3 floodColor=mix(vec3(2.80,.69,.065)*tileLight,vec3(.94,.72,.56)*(.33+.67*pool),footing);
          totalEmissiveRadiance+=pavilionFlood*pavilionNight*pavilionResponse.x
            *(.042+sqrt(diffuseColor.rgb))*floodColor;
          if(pavilionShow>.001) {
            vec3 pigment=lanternLandscape(sheet);
            float heightInBay=local.y<8.8?(local.y-3.2)/5.6:local.y<13.65?(local.y-8.8)/4.85:
              local.y<17.75?(local.y-13.65)/4.1:(local.y-17.75)/4.;
            float shade=1.-.75*smoothstep(.68,1.,heightInBay)*(1.-smoothstep(21.,22.4,local.y));
            vec3 reflectivity=.024+1.24*sqrt(max(diffuseColor.rgb,vec3(.0001)));
            totalEmissiveRadiance+=reflectivity*pigment*(pavilionResponse.y*pavilionNight*pavilionShow*graze*shade);
          }`);
    };
    material.customProgramCacheKey=()=>paving?'pavilionPavingLight':'pavilionMasonryLight';
    return material;
  }

  function update(dusk,showing,seconds,floodLevel=0) {
    const level=1-dusk;
    const playing=showing?1:0;
    if(level!==night.value) {
      for(const [material,emission] of emitters) material.emissiveIntensity=emission*(.13+.87*level);
    }
    night.value=level;
    flood.value=floodLevel;
    show.value=playing;
    time.value=seconds;
  }
  return {finish,update};
}
