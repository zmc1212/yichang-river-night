import { Float32BufferAttribute } from 'three';
import { bridgeLightColor } from './bridge-lighting.js';
import { pierGuardTop, pierLampRow, towerSpecs } from './bridge-layout.js';

const grain = `
  float bridgeHash(ivec2 cell) {
    uint h=uint(cell.x)*1597334677u + uint(cell.y)*3812015801u;
    h=(h^(h>>16u))*2246822519u;
    return float((h^(h>>13u))>>8u)/16777216.;
  }
  float bridgeGrain(vec2 position) {
    ivec2 cell = ivec2(floor(position));
    vec2 f = fract(position);
    vec2 s = f*f*(3.-2.*f);
    // Each neighbouring cell hashes the same shared corner, including at negative coordinates.
    return mix(mix(bridgeHash(cell),bridgeHash(cell+ivec2(1,0)),s.x),
               mix(bridgeHash(cell+ivec2(0,1)),bridgeHash(cell+ivec2(1,1)),s.x),s.y);
  }
`;

export {grain as bridgeGrainShader};

export function addTowerCoordinates(geometry,tower,deck) {
  const position=geometry.attributes.position;
  const point=[], tint=[];
  const [r,g,b]=bridgeLightColor(tower.x).toArray();
  for(let i=0;i<position.count;i++){
    const y=position.getY(i);
    point.push(position.getX(i),y,position.getZ(i),deck+y);
    tint.push(r,g,b,Number(tower.x===0));
  }
  geometry.setAttribute('towerPoint',new Float32BufferAttribute(point,4));
  geometry.setAttribute('towerTint',new Float32BufferAttribute(tint,4));
}

export function finishTower(material,night,violetWash,riverWash) {
  material.onBeforeCompile=shader=>{
    shader.uniforms.bridgeNight=night;
    shader.uniforms.violetWash=violetWash;
    shader.uniforms.riverWash=riverWash;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec4 towerPoint;
        attribute vec4 towerTint;
        varying vec4 bridgeTowerPoint;
        varying vec4 bridgeTowerColor;
      `)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        bridgeTowerPoint = towerPoint;
        bridgeTowerColor = towerTint;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        uniform float bridgeNight;
        uniform float violetWash;
        uniform float riverWash;
        varying vec4 bridgeTowerPoint;
        varying vec4 bridgeTowerColor;
        ${grain}
      `)
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 pylon = bridgeTowerPoint.xyz;
        vec3 bridgeTowerTint = bridgeTowerColor.rgb;
        float middle = bridgeTowerColor.a;
        float elevation = bridgeTowerPoint.w;
        vec3 concreteFace = normalize(cross(dFdx(pylon),dFdy(pylon)));
        // Paint follows the river-facing outer slope and the two strips inside
        // the arch. The broad faces towards each carriageway are white.
        float inward = step(concreteFace.z*sign(pylon.z),-.5);
        float halfBand = mix(1.82,1.22,smoothstep(2.,59.,pylon.y));
        float aa = max(.018,fwidth(pylon.x)*.65);
        float band = 1.-smoothstep(halfBand-aa,halfBand+aa,abs(pylon.x));
        band *= mix(1.,smoothstep(.12-aa,.12+aa,abs(pylon.x)),inward);
        float crown = mix(${towerSpecs[0].rise.toFixed(2)},${towerSpecs[1].rise.toFixed(2)},middle);
        float coat = band*smoothstep(.76,.95,abs(concreteFace.z))
          *smoothstep(-1.92,-1.72,pylon.y)*(1.-smoothstep(crown-1.58,crown-1.32,pylon.y));
        diffuseColor.rgb *= mix(vec3(1.),mix(vec3(.025,.31,.71),vec3(.028,.11,.36),inward),coat);
        // The red staff marks are painted on the upstream slope beside the
        // inclined ladder, and continue into the shadow inside the enclosure.
        float staffX=pylon.x+3.88;
        float staffAA=max(.009,fwidth(pylon.x)*.55);
        float stem=1.-smoothstep(.017,.017+staffAA,abs(staffX));
        float tickY=abs(fract((elevation-8.)/.55+.5)-.5)*.55;
        float tick=smoothstep(-.21-staffAA,-.21,staffX)*(1.-smoothstep(0.,staffAA,staffX))
          *(1.-smoothstep(.053,.053+fwidth(elevation)*.55,tickY));
        float staff=middle*(1.-smoothstep(-.93,-.87,concreteFace.z))*max(stem,tick)
          *smoothstep(7.1,7.18,elevation)*(1.-smoothstep(13.4,13.48,elevation));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.48,.044,.057),staff);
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
        vec3 dryPaint = diffuseColor.rgb;
        diffuseColor.rgb *= mix(vec3(1.),.10+.24*bridgeTowerTint,riverWash);
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float acrossFace = .54 + .46*abs(concreteFace.z);
        float upper = max(0.,pylon.y+4.65);
        float columnWash = smoothstep(-7.38,-4.4,pylon.y)*(.32+.77*exp(-upper*.026));
        float pierWash = (1.-smoothstep(-10.4,-6.3,pylon.y))*smoothstep(2.5,16.0,elevation)*.93;
        float shaft = .86 + .14*bridgeGrain(vec2(acrossCast*.27,pylon.y*.098));
        vec3 wash = mix(bridgeTowerTint,vec3(.79,.88,1.),.105);
        vec3 flood=wash*(columnWash+pierWash)*acrossFace*1.13;
        if(violetWash>0.) {
          // The paired projectors on the maintenance ledge aim inwards as they rise.
          float rise=max(0.,pylon.y+6.4);
          float axis=max(.85,16.7-rise*.29);
          float offset=(abs(pylon.z)-axis)/(1.00+.026*rise);
          float beam=exp(-offset*offset);
          float front=.36+.64*abs(concreteFace.x);
          float above=smoothstep(-7.4,-4.8,pylon.y);
          vec3 violet=mix(vec3(1.03,.57,1.60),vec3(.38,.28,1.45),smoothstep(4.,65.,rise));
          vec3 edge=mix(vec3(2.50,2.55,4.35),vec3(.71,.52,1.95),smoothstep(8.,57.,rise));
          vec3 upLight=violet*(.40+.60*front)+edge*beam*front*(.43+1.80*exp(-rise*.034));
          // Downward spill reaches the sloping pier shoulder while the waterline stays in shadow.
          float shoulder=(1.-above)*smoothstep(-21.,-12.,pylon.y);
          vec3 downLight=vec3(1.05,1.10,1.73)*shoulder*(.36+1.42*abs(concreteFace.y)+.65*abs(concreteFace.z));
          flood=mix(flood,above*upLight+downLight,violetWash);
        }
        if(riverWash>0.) {
          float edge=smoothstep(1.0,2.8,abs(pylon.x));
          float sideWash=mix(1.,.17+1.20*edge,abs(concreteFace.z)*smoothstep(8.,45.,pylon.y));
          vec3 color=mix(pow(bridgeTowerTint,vec3(1.30)),vec3(1.),.025+.08*pierWash);
          flood=mix(flood,color*(columnWash+1.60*pierWash)*sideWash*2.25,riverWash);
        }
        // The short fixtures under each long ledge make separate scallops at
        // the lip. Their beams overlap farther down the sloping concrete.
        float drop = ${pierLampRow.deckOffset.toFixed(2)}-pylon.y;
        float spacing = ${pierLampRow.spacing.toFixed(2)};
        float nearest = pylon.z-spacing*clamp(floor(pylon.z/spacing+.5),
          -${pierLampRow.halfCount.toFixed(1)},${pierLampRow.halfCount.toFixed(1)});
        float cone = nearest/(.18+.24*max(0.,drop));
        float pools = exp(-cone*cone)*smoothstep(.05,.64,drop)*exp(-max(0.,drop)*.20);
        float litFace = middle*abs(concreteFace.x)*smoothstep(${(pierGuardTop-.4).toFixed(2)},${(pierGuardTop+.35).toFixed(2)},elevation);
        vec3 fixtureColor = mix(mix(vec3(.56,.79,.94),vec3(.20,.82,1.0),riverWash),vec3(1.48,1.47,2.15),violetWash);
        totalEmissiveRadiance+=dryPaint*(flood*shaft+fixtureColor*pools*litFace*2.15)*bridgeNight;
      `);
  };
  return material;
}

function pierCoordinates(shader) {
  shader.vertexShader=shader.vertexShader
    .replace('#include <common>','#include <common>\nvarying vec3 fenderPoint;')
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      fenderPoint = (modelMatrix * vec4(transformed,1.)).xyz;
    `);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 fenderPoint;
    ${grain}
  `);
}

export function finishPierSteel(material) {
  material.onBeforeCompile=shader=>{
    pierCoordinates(shader);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <map_fragment>',`#include <map_fragment>
        vec2 sheet=fenderPoint.xz+vec2(.37,.71)*fenderPoint.y;
        float scale=bridgeGrain(sheet*1.65);
        float pits=bridgeGrain(sheet*11.2);
        float oxide=smoothstep(.26,.78,.71*scale+.29*pits);
        diffuseColor.rgb*=mix(vec3(.59,.64,.69),vec3(1.24,.88,.64),oxide)*(.84+.24*pits);
      `)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=mix(.52,.91,oxide);
      `);
  };
  return material;
}

export function finishPierGuard(material,night,violetWash,riverWash) {
  material.onBeforeCompile=shader=>{
    pierCoordinates(shader);
    shader.uniforms.bridgeNight=night;
    shader.uniforms.violetWash=violetWash;
    shader.uniforms.riverWash=riverWash;
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float bridgeNight, violetWash, riverWash;')
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        float distanceAlong = fenderPoint.x*.77+fenderPoint.z*.58;
        float mottling = bridgeGrain(vec2(distanceAlong*.56,fenderPoint.y*1.07));
        float run = bridgeGrain(vec2(distanceAlong*1.66,fenderPoint.y*.17));
        float water = 1.-smoothstep(.41,2.17,fenderPoint.y+(mottling-.5)*.55);
        float drip = smoothstep(.52,.84,run)*(.05+.12*water);
        diffuseColor.rgb *= (.90+.12*mottling-drip)*mix(vec3(1.),vec3(.59,.62,.53),water);
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        float lip = smoothstep(${(pierGuardTop-1.6).toFixed(2)},${pierGuardTop.toFixed(2)},fenderPoint.y);
        vec3 spill = mix(vec3(.34,.43,.50),vec3(.08,.44,.67),riverWash);
        spill = mix(spill,vec3(.45,.41,.64),violetWash);
        totalEmissiveRadiance += diffuseColor.rgb*spill*(.14+.39*lip)*bridgeNight;
      `);
  };
  return material;
}
