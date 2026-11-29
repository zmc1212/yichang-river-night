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
