import { DoubleSide } from 'three';
import { footprintTop, grid } from './geometry.js';

function litSurface(mat,name,color,lamp,intensity,pattern) {
  const material=mat(name,color,{side:DoubleSide,roughness:.79,emissive:lamp,emissiveIntensity:intensity});
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 surfaceUv;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceUv=uv;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 surfaceUv;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+pattern);
  };
  material.customProgramCacheKey=()=>name;
  return material;
}

// Public upstream facade of the two lock entrances in Zhou Xingliang's aerial.
// These are the four corner buildings already present in the mapped footprints.
const headhouses=new Map([
  [1465238647,[26.4,'ivory']], [1465238646,[26.4,'mint']],
  [1465238601,[29.1,'amber']], [1465238602,[29.1,'mint']],
]);
// Low facades along the two amber-lit banks visible on either side of the blue row.
const warmFronts=new Set([1465238591,1465238648,1465238649,1465238650,1465238651,1465238675,1465238605]);

export function lockFrontages(mat) {
  const grooves=`
    float ribs=abs(fract(surfaceUv.x*3.+.5)-.5);
    float rebate=smoothstep(.035,.095,ribs);
    float v=surfaceUv.y;
    float spill=(.46+.49*sqrt(max(v,0.))+.49*exp(-14.*v))*(.48+.52*rebate);
    float cornice=1.-.67*exp(-pow((v-.958)*110.,2.));
    diffuseColor.rgb*=.81+.19*rebate;
    totalEmissiveRadiance*=spill*cornice;
  `;
  const faces={
    ivory:litSurface(mat,'三江上游闸首迎水面象牙白投光','#b7b7a3','#dce8ac',1.75,grooves),
    mint:litSurface(mat,'三江上游闸首迎水面青白投光','#adbaab','#a4eab6',1.48,grooves),
    amber:litSurface(mat,'三江上游闸首迎水面浅金投光','#b6af97','#edcb79',1.13,grooves),
    flank:litSurface(mat,'三江闸首侧面散射光','#9b9f91','#a9b79c',.29,grooves),
  };
  const amberWash=litSurface(mat,'葛洲坝滨水低楼的琥珀投光','#a89983','#ff872c',1.28,`
    float x=fract(surfaceUv.x/12.+.27)-.5;
    float v=surfaceUv.y;
    float spread=exp(-pow(x/(.17+.29*v),2.));
    totalEmissiveRadiance*=(.22+.88*spread)*(.45+.65*exp(-2.7*v));
  `);
  const plinth=mat('三江闸首水线湿混凝土','#696452',{side:DoubleSide,roughness:.89});
  const roof=mat('三江闸首薄挑檐','#c4c1ae',{side:DoubleSide,roughness:.72});
  const back=mat('三江闸首背光混凝土','#9b9f97',{side:DoubleSide,roughness:.87});
  const levels=[...Object.values(faces),amberWash].map(m=>[m,m.emissiveIntensity]);
  function build(node,id,outline) {
    const spec=headhouses.get(id);
    if(!spec)return false;
    const [height,shade]=spec,ring=outline;
    const cx=ring.reduce((sum,p)=>sum+p[0],0)/ring.length,cz=ring.reduce((sum,p)=>sum+p[1],0)/ring.length;
    const cap=ring.map(([x,z])=>[cx+(x-cx)*1.09,cz+(z-cz)*1.09]);
    for(let i=0;i<ring.length;i++) {
      const j=(i+1)%ring.length,[x,z]=ring[i],[a,b]=ring[j];
      const sideX=(x+a)*.5-cx,sideZ=(z+b)*.5-cz;
      const toward=(-.60*sideX-.80*sideZ)/(Math.hypot(sideX,sideZ)||1);
      const face=toward>.34?faces[shade]:toward>-.46?faces.flank:back;
      const side=(u,y)=>[x+(a-x)*u,y,z+(b-z)*u];
      grid(node,plinth,1,1,(u,v)=>side(u,-1+3.9*v));
      grid(node,face,1,1,(u,v)=>side(u,2.9+(height-2.9)*v));
      grid(node,roof,1,1,(u,v)=>[cap[i][0]+u*(cap[j][0]-cap[i][0]),
        height-.10+.56*v,cap[i][1]+u*(cap[j][1]-cap[i][1])]);
    }
    footprintTop(node,cap,height+.46,roof);
    return true;
  }
  return {build,wallWash:id=>warmFronts.has(id)?amberWash:null,
    setDusk(dusk){for(const [m,night] of levels)m.emissiveIntensity=night*(1-.97*dusk);}};
}

export function upperBridgeMaterials(mat) {
  const wash=litSurface(mat,'三江桥红塔的沿面投光','#b64535','#ff6632',1.35,`
    float v=surfaceUv.y;
    float crossFace=.48+.52*exp(-pow((surfaceUv.x-.48)*2.7,2.));
    float beam=.19+.96*exp(-pow((v-.42)*3.45,2.))+.40*exp(-pow((v-.82)*6.,2.));
    totalEmissiveRadiance*=crossFace*beam*mix(vec3(1.,.48,.48),vec3(1.,1.42,.74),
      exp(-pow((v-.42)*3.6,2.)));
  `);
  const pavement=litSurface(mat,'至喜桥路灯下的沥青','#343843','#e8bd8a',.16,`
    float spacing=abs(fract(surfaceUv.x/27.+.5+step(0.,surfaceUv.y)*.48)-.5)*27.;
    float across=abs(surfaceUv.y);
    float pool=exp(-pow(spacing/7.6,2.)-pow((across-.80)/.32,2.));
    totalEmissiveRadiance*=.025+.81*pool;
    diffuseColor.rgb*=.76+.24*fract(sin(dot(floor(surfaceUv*vec2(2.1,22.)),vec2(3.7,6.9)))*412.8);
  `);
  const coping=litSurface(mat,'至喜桥临路矮栏受光带','#9c9a90','#fff0cd',1.32,`
    float along=abs(fract(surfaceUv.x/6.75+.5)-.5);
    float row=exp(-pow((surfaceUv.y-.77)*3.6,2.));
    totalEmissiveRadiance*=row*(.13+.91*exp(-pow(along*4.3,2.)));
  `);
  const spill=litSurface(mat,'三江闸前蓝白横带受光面','#4f617c','#486bff',2.05,`
    float pool=exp(-pow((surfaceUv.x-.51)*2.8,2.));
    totalEmissiveRadiance*=(.32+.76*pool)*(.31+.81*surfaceUv.y);
  `);
  const quay=litSurface(mat,'葛洲坝迎水岸壁暖色投光','#948370','#ff822d',1.57,`
    float bay=fract(surfaceUv.x/16.3+.23)-.5;
    float v=surfaceUv.y;
    float lamp=exp(-pow(bay/(.15+.27*(1.-v)),2.));
    float wet=mix(.25,1.,smoothstep(.03,.24,v));
    totalEmissiveRadiance*=wet*(.19+.98*lamp)*(.28+.80*v);
  `);
  const islandRoad=litSurface(mat,'西坝路临江路灯照到的路面','#564a45','#ff9c45',1.12,`
    float along=fract(surfaceUv.x/32.+.5)-.5;
    float pool=exp(-pow(along/.25,2.)-pow((surfaceUv.y-.25)/.75,2.));
    totalEmissiveRadiance*=(.045+.94*pool)*(.73+.23*sin(surfaceUv.x*.041));
  `);
  return {stayWash:wash,zhixiRoad:pavement,zhixiCoping:coping,lockSpill:spill,lockQuay:quay,
    xibaRoad:islandRoad,
    xibaLamp:mat('西坝岸街琥珀色路灯','#f8c58a',{emissive:'#ffb653',emissiveIntensity:3.3}),
    stayFace:mat('三江桥塔侧面红漆','#ae392f',{roughness:.71,emissive:'#dd4b35',emissiveIntensity:.39,side:DoubleSide}),
    stayCable:mat('三江桥斜索的粉白泛光','#c1c2bd',{roughness:.56,emissive:'#f4c6d4',emissiveIntensity:.79}),
    stayFoot:mat('三江桥斜索下端白光','#d1d0c5',{roughness:.58,emissive:'#fff3e4',emissiveIntensity:1.36}),
    zhixiPortal:mat('大江桥门架棕红泛金投光','#ba6950',{roughness:.73,emissive:'#f59245',emissiveIntensity:.79}),
    zhixiCable:mat('大江桥主缆暖金照明','#a28b71',{roughness:.68,emissive:'#e8b479',emissiveIntensity:.62}),
    lockBand:mat('三江闸前水平灯列','#9cacf4',{emissive:'#6a8dff',emissiveIntensity:2.45}),
    lockSill:mat('三江闸前砼岸暖灯反光','#ad8564',{side:DoubleSide,emissive:'#ffad58',emissiveIntensity:.87}),
    lockCool:mat('三江闸前浅色竖向受光','#a7b1b3',{emissive:'#9ac3f7',emissiveIntensity:.73}),
    lockBeam:mat('三江闸首青灰联廊','#88a69b',{emissive:'#8ab69c',emissiveIntensity:.49}),
  };
}
