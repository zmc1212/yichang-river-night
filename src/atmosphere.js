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
