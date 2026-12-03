import * as THREE from 'three';
import radiance from './avenue-radiance.json';
import { mesh, randomFrom } from './geometry.js';

// 2024 median of monthly VIIRS DNB composites. The satellite resolves districts,
// not buildings. Use it as a weight for interiors on surveyed footprints only.
export function districtLight(x,z) {
  const norm=.66**2+.7513**2;
  const lon=111.27095+(.66*x-.7513*z)/(95680*norm);
  const lat=30.70334+(-.7513*x-.66*z)/(110860*norm);
  const {west,north,step,width,height,tenths}=radiance;
  const {clamp,lerp,smoothstep}=THREE.MathUtils;
  const u=clamp((lon-west)/step-.5,0,width-1),v=clamp((north-lat)/step-.5,0,height-1);
  const col=Math.min(width-2,Math.floor(u)),row=Math.min(height-2,Math.floor(v));
  const i=row*width+col;
  const value=lerp(lerp(tenths[i],tenths[i+1],u-col),lerp(tenths[i+width],tenths[i+width+1],u-col),v-row)*.1;
  return .12+.88*smoothstep(Math.sqrt(value),1.55,5.60);
}

// Each channel covers the actual window apertures from the floor-course sheet.
// The map is linear so its mip levels conserve integrated light at aerial scale.
export const interiorGLSL=`
  uniform sampler2D interiorMap;
  vec3 occupiedWindows(vec3 panes,float tint) {
    vec3 warm=mix(vec3(1.70,.76,.33),vec3(1.42,.89,.55),tint);
    vec3 white=mix(vec3(1.18,1.00,.77),vec3(.87,1.06,1.15),tint);
    return panes.r*warm+panes.g*white+panes.b*vec3(.63,.91,1.40);
  }`;

// A satellite footprint has a measured outline and estimated height but no surveyed
// facade. One quad per edge resolves the repeated floor courses in the fragment
// shader, so the full corridor also fits the mobile geometry budget.
export function satelliteMaterial(maps,windowNight) {
  const material=new THREE.MeshStandardMaterial({map:maps.facade,emissiveMap:maps.windows,
    emissive:'#ffe6c9',color:'#acabb0',roughness:.79,side:THREE.DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.uniforms.interiorMap={value:maps.interiors};
    shader.uniforms.windowNight=windowNight;
    shader.vertexShader=shader.vertexShader.replace('#include <common>',
      '#include <common>\nattribute vec4 frontage; varying vec4 faceData;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nfaceData=frontage;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
      '#include <common>\nvarying vec4 faceData; uniform float windowNight;\n'+interiorGLSL+`
      float floorHash(vec2 p) {
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }`)
      .replace('#include <map_fragment>',`
        vec2 bay=floor(vMapUv),pane=fract(vMapUv);
        float seed=faceData.w*251.,family=floor(faceData.x*3.+.5);
        float variant=floor(floorHash(bay+vec2(seed,17.))*8.);
        vec2 tile=vec2(mod(family,2.)*640.+3.,1408.-(floor(family*.5)*8.+variant)*88.-84.);
        vec2 scale=vec2(634./1280.,80./1408.);
        vec2 at=tile/vec2(1280.,1408.)+pane*scale;
        // Derivatives use the continuous coordinates across bay and floor seams.
        vec2 dx=dFdx(vMapUv)*scale,dy=dFdy(vMapUv)*scale;
        diffuseColor*=textureGrad(map,at,dx,dy);
      `)
      .replace('#include <emissivemap_fragment>',`
        float household=floorHash(bay+vec2(seed,43.));
        float stack=floorHash(vec2(bay.x,floor(bay.y/3.))+vec2(11.,seed));
        float occupancy=mix(.04,1.15,smoothstep(.08,.68,household*.58+stack*.42));
        vec3 original=textureGrad(emissiveMap,at,dx,dy).rgb*emissive;
        vec3 interiors=occupiedWindows(textureGrad(interiorMap,at,dx,dy).rgb,faceData.z);
        totalEmissiveRadiance=(original*(.30+.70*faceData.y)+interiors*faceData.y*3.5)
          *occupancy*mix(.06,1.,windowNight);
      `);
  };
  return material;
}

export function satelliteWalls(parent,poly,base,floors,style,course,width,id,material) {
  const positions=[],uv=[],frontage=[],indices=[];
  const random=randomFrom(id),[x,z]=poly[0];
  const level=Math.min(1,districtLight(x,z)*(.44+random()*.81)),tone=random();
  const top=base+floors*course;
  const winding=poly.reduce((sum,[a,b],i)=>{
    const [c,d]=poly[(i+1)%poly.length];
    return sum+a*d-b*c;
  },0);
  for(let i=0;i<poly.length;i++){
    const [a,b]=poly[i],[c,d]=poly[(i+1)%poly.length];
    const count=Math.max(1,Math.round(Math.hypot(c-a,d-b)/width));
    const start=positions.length/3,salt=Math.round(random()*255);
    positions.push(a,base,b,c,base,d,c,top,d,a,top,b);
    uv.push(0,0,count,0,count,floors,0,floors);
    for(let j=0;j<4;j++)frontage.push(style*85,Math.round(level*255),Math.round(tone*255),salt);
    if(winding>0)indices.push(start,start+2,start+1,start,start+3,start+2);
    else indices.push(start,start+1,start+2,start,start+2,start+3);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setAttribute('frontage',new THREE.Uint8BufferAttribute(frontage,4,true));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  mesh(parent,geometry,material);
}
