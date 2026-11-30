import * as THREE from 'three';

export function lampHaloMaterial(night) {
  return new THREE.ShaderMaterial({
    uniforms:{night},transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
    vertexShader:`
      varying vec2 lensPoint;
      varying vec3 tint;
      varying float rangeToLight;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        rangeToLight=-center.z;
        center.xy+=position.xy*size*mix(.59,1.,smoothstep(24.,145.,rangeToLight));
        lensPoint=position.xy*2.;
        tint=instanceColor;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      uniform float night;
      varying vec2 lensPoint;
      varying vec3 tint;
      varying float rangeToLight;
      void main(){
        float radius=dot(lensPoint,lensPoint);
        float glow=(exp(-radius*26.)*.64+exp(-radius*6.5)*.105)*(1.-smoothstep(.43,1.,radius));
        float air=exp(-max(0.,rangeToLight)*.00069);
        gl_FragColor=vec4(tint*1.62,glow*air*night);
      }`,
  });
}

export function lightRoadSurface(material,night,lamps,{first,last,left,right,unit,columns}) {
  const rows=32, length=last-first, width=right-left;
  const light=new Float32Array(columns*rows*3);
  const metresPerColumn=length/columns,metresPerRow=width/rows;
  for(const {along,across,height,throwIn,color,power} of lamps) {
    const focus=across+throwIn;
    const alongSpread=height*1.55, acrossSpread=height*.83;
    const distance=(along-first)/metresPerColumn-.5;
    const start=Math.max(0,Math.floor(distance-2.2*alongSpread/metresPerColumn));
    const end=Math.min(columns-1,Math.ceil(distance+2.2*alongSpread/metresPerColumn));
    for(let row=0;row<rows;row++) {
      const lateral=left+(row+.5)*metresPerRow;
      const crossBeam=(lateral-focus)/acrossSpread;
      const tilt=(lateral-across)/height;
      for(let i=start;i<=end;i++) {
        const dx=(i-distance)*metresPerColumn;
        const beam=(dx/alongSpread)**2+crossBeam**2;
        // Soft-edged beam with distance and angle falloff from the head to the pavement.
        const falloff=power*Math.exp(-beam*1.42)/(1+tilt*tilt+(dx/height)**2)**.74;
        const j=(row*columns+i)*3;
        for(let channel=0;channel<3;channel++)light[j+channel]+=color[channel]*falloff;
      }
    }
  }
  const pixels=new Uint8Array(columns*rows*4);
  for(let i=0;i<pixels.length/4;i++) {
    for(let channel=0;channel<3;channel++)pixels[i*4+channel]=Math.min(255,Math.round(light[i*3+channel]*255));
    pixels[i*4+3]=255;
  }
  const map=new THREE.DataTexture(pixels,columns,rows);
  map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.needsUpdate=true;
  const extent={value:new THREE.Vector4(first,left,1/length,1/width)};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{roadNight:night,roadLamps:{value:map},roadExtent:extent,metresPerUv:{value:unit}});
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 roadPoint;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nroadPoint=uv;');
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec2 roadPoint;
        uniform sampler2D roadLamps;
        uniform vec4 roadExtent;
        uniform float roadNight;
        uniform float metresPerUv;
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec2 lightUv=(roadPoint*metresPerUv-roadExtent.xy)*roadExtent.zw;
        vec3 lamplight=texture2D(roadLamps,lightUv).rgb;
        totalEmissiveRadiance+=roadNight*lamplight*(.12+2.2*diffuseColor.rgb);
      `);
  };
}

export function addRiverHaze(scene) {
  const materials = new Set();
  scene.traverse(node=>{
    if (!node.isMesh) return;
    for(const material of [].concat(node.material)) {
      if(!material.isShaderMaterial && material.fog) materials.add(material);
    }
  });

  for (const material of materials) {
    const compile = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.onBeforeCompile = function (shader, renderer) {
      compile.call(this,shader,renderer);
      shader.vertexShader = shader.vertexShader
        .replace('#include <fog_pars_vertex>', '#include <fog_pars_vertex>\nvarying vec3 mistPosition;')
        .replace('#include <fog_vertex>', `
          #include <fog_vertex>
          vec4 traced = vec4(transformed, 1.);
          #ifdef USE_INSTANCING
            traced = instanceMatrix * traced;
          #endif
          mistPosition = (modelMatrix * traced).xyz;
        `);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>\nvarying vec3 mistPosition;')
        .replace('#include <fog_fragment>', `
          #ifdef USE_FOG
            float traveled = length(mistPosition-cameraPosition);
            float low = max(0., min(mistPosition.y, cameraPosition.y));
            float high = max(low, max(mistPosition.y, cameraPosition.y));
            float range = (high-low)*.030;
            float avgHumidity = exp(-low*.030)*(1.-exp(-max(.001,range)))/max(.001,range);
            float distantHaze = traveled*fogDensity;
            float thickness = distantHaze*distantHaze + traveled*.00043*avgHumidity;
            float riverGlow = (1.-smoothstep(.0,185.,mistPosition.y))*(1.-smoothstep(650.,2900.,abs(mistPosition.x-270.)));
            vec3 fogLight = fogColor + vec3(.027,.013,.007)*riverGlow;
            gl_FragColor.rgb = mix(gl_FragColor.rgb,fogLight,1.-exp(-thickness));
          #endif
        `);
    };
    material.customProgramCacheKey = ()=>`${key}:riverHeightFog`;
  }
}
