import * as THREE from 'three';
import { randomFrom, texture } from './geometry.js';

// Each tile is one pane or room. The first row is dark glass, the next two rows
// are homes with different curtains, and the last row is office and lobby light.
const rooms = [
  ['#46585c', '#252c2c', '#596264', 'blind'],
  ['#454b49', '#2a3031', '#62615a', 'curtain'],
  ['#465f68', '#29393f', '#647477', 'clear'],
  ['#4f595b', '#2b3739', '#5b625f', 'clear'],
  ['#b48a5c', '#614b3c', '#dbaf7c', 'curtain'],
  ['#c69e71', '#83634b', '#e2c292', 'curtain'],
  ['#c3a988', '#816957', '#ded0af', 'clear'],
  ['#ba8d5c', '#6d4736', '#d8b383', 'curtain'],
  ['#c1c1b1', '#696f72', '#dadbc5', 'blind'],
  ['#7e857e', '#353f45', '#9aa49f', 'curtain'],
  ['#64777f', '#283e4b', '#8aafbf', 'clear'],
  ['#b2956c', '#6e5843', '#e7c69b', 'clear'],
  ['#9ca9a8', '#4b666c', '#c5cdca', 'blind'],
  ['#ccd1c5', '#62737a', '#ebead8', 'blind'],
  ['#e1be90', '#795e48', '#f2d7ac', 'clear'],
  ['#a7b2b3', '#4e676d', '#d7ded9', 'clear'],
];
const tile = 128;

function drawRooms(ctx) {
  rooms.forEach(([upper, lower, cloth, cover], index) => {
    const random = randomFrom(7624 + index * 127);
    ctx.save();
    ctx.translate((index % 4) * tile, Math.floor(index / 4) * tile);
    ctx.beginPath();
    ctx.rect(0, 0, tile, tile);
    ctx.clip();
    const falloff = ctx.createLinearGradient(0, 5, 4, tile);
    falloff.addColorStop(0, upper);
    falloff.addColorStop(.34, upper);
    falloff.addColorStop(1, lower);
    ctx.fillStyle = falloff;
    ctx.fillRect(0, 0, tile, tile);

    if (cover === 'curtain') {
      const split = 23 + random() * 78;
      const start = index % 2 ? split : 0;
      const end = index % 2 ? tile : split;
      ctx.fillStyle = cloth;
      ctx.fillRect(start, 0, end - start, tile);
      for (let x = start; x < end; x += 2 + random() * 9) {
        const fold = Math.min(end - x, 1 + random() * 5);
        ctx.fillStyle = `rgba(29,25,27,${.05 + random() * .25})`;
        ctx.fillRect(x, 0, fold, tile);
        ctx.fillStyle = 'rgba(255,243,227,.12)';
        ctx.fillRect(x + fold, 0, Math.min(1, end - x - fold), tile);
      }
    } else if (cover === 'blind') {
      ctx.fillStyle = cloth;
      const drop = index % 2 ? 81 : 43;
      ctx.fillRect(0, 0, tile, drop);
      for (let y = 1; y < drop; y += 5) {
        ctx.fillStyle = 'rgba(29,33,38,.20)';
        ctx.fillRect(0, y, tile, 1.3);
      }
    } else {
      const edge = 23 + random() * 57;
      ctx.fillStyle = 'rgba(34,30,26,.19)';
      ctx.fillRect(edge, 12, 3, tile);
      ctx.fillRect(edge + 3, 12, 31, tile);
      if (index >= 4) {
        ctx.fillStyle = 'rgba(255,248,217,.55)';
        ctx.fillRect(20 + random() * 31, 12, 27 + random() * 31, 4);
        ctx.fillStyle = cloth;
        ctx.fillRect(8 + random() * 53, 67, 15, 9);
      }
    }
    const reflection = ctx.createLinearGradient(0, 0, 0, tile);
    reflection.addColorStop(0, 'rgba(168,192,214,.07)');
    reflection.addColorStop(.61, 'rgba(137,162,190,0)');
    reflection.addColorStop(1, 'rgba(13,18,23,.19)');
    ctx.fillStyle = reflection;
    ctx.fillRect(0, 0, tile, tile);
    ctx.fillStyle = index < 4 ? 'rgba(10,16,22,.24)' : 'rgba(31,27,24,.43)';
    ctx.fillRect(0, 112, tile, 16);
    ctx.fillRect(17 + random() * 32, 96 + random() * 17, 26 + random() * 24, 24);
    ctx.restore();
  });
}

export function roomUV(index, start=0, end=1) {
  const x = index % 4 * tile + 5;
  const top = Math.floor(index / 4) * tile + 5;
  const size = 4 * tile;
  return [(x + start * 118) / size, 1 - (top + 118) / size,
    (x + end * 118) / size, 1 - top / size];
}

// UVs span the row of fittings horizontally, with the cornice at v=1.
export function corniceWash(name, color, strength, dusk) {
  return new THREE.ShaderMaterial({
    name,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    uniforms:{tint:{value:new THREE.Color(color).multiplyScalar(strength)},dusk},
    vertexShader:`
      varying vec2 wallUv;
      varying float depth;
      void main(){
        wallUv=uv;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        depth=-eye.z;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float dusk;
      varying vec2 wallUv;
      varying float depth;
      void main(){
        float drop=1.-clamp(wallUv.y,0.,1.);
        float offset=fract(wallUv.x)-.5;
        float width=.14+.34*drop;
        float cone=exp(-offset*offset/(width*width));
        float coverage=mix(cone,min(1.,1.77*width),smoothstep(.28,1.15,fwidth(wallUv.x)));
        float falloff=exp(-3.2*drop)*smoothstep(0.,.19,wallUv.y);
        float haze=exp(-depth*depth*.000000065);
        gl_FragColor=vec4(tint,(.16+.84*coverage)*falloff*haze*(1.-.97*dusk));
      }`,
  });
}

export function facadeMaterials(mat) {
  const roomMap = texture(tile * 4, tile * 4, drawRooms);
  const wall = (name, color) => mat(name, color, {surface:'concrete', roughness:.81});
  const light = (name, color, strength) => mat(name, color, {emissive:color, emissiveIntensity:strength});
  const rooms = mat('住宅及写字楼室内', '#b1aca3', {
    map:roomMap, emissiveMap:roomMap, emissive:'#fff', emissiveIntensity:.85,
    roughness:.49, metalness:.13, envMapIntensity:.21,
  });
  const unlit = mat('幕墙玻璃及暗窗', '#c5cdce', {
    map:roomMap, roughness:.44,metalness:.19,envMapIntensity:.84,
  });
  const silverGlass = ['#506a7a','#557887','#486b7e','#6d8790'].map((color,i)=>
    mat(`建行蓝灰玻璃 ${i+1}`,color,{
      roughness:.31+i*.036,metalness:.27,envMapIntensity:1.03,emissive:'#4d88a8',emissiveIntensity:.15+i*.054,
    }));
  const returnGlass=mat('建行侧面蓝灰玻璃','#475968',{
    roughness:.32,metalness:.28,envMapIntensity:1.04,emissive:'#3e6783',emissiveIntensity:.072,
  });
  const cyan=light('幕墙冷青灯','#99d6eb',1.91);
  const cool=light('幕墙蓝色弱灯','#70b3d4',1.60);
  const glassWash=light('幕墙泛光','#4c7ca6',1.14);
  const amber=light('暖白檐下光源','#e6b481',1.09);
  const stoneGlow=light('立面石材灯光','#dcb987',.64);
  const warmLine=light('写字楼竖挺暖白照明','#ffcc8f',1.09);
  const dimming=[rooms,...silverGlass,returnGlass,cyan,cool,glassWash,amber,stoneGlow,warmLine]
    .map(surface=>[surface,surface.emissiveIntensity]);
  return {
    rooms,unlit,silverGlass,returnGlass,
    porcelain:wall('美岸长堤灰白横带','#bec2bd'),
    blueGrey:wall('美岸长堤浅灰铝板','#909da0'),
    terracotta:wall('住宅咖色陶板','#806c5c'),
    rose:wall('滨江住宅旧灰红竖砖','#9d766f'),
    plaster:wall('住宅灰白涂层','#c8c5bc'),
    linen:wall('住宅局部暖白涂层','#c5bcae'),
    sandstone:wall('浅色石材竖框','#caba9d'),
    limestone:wall('米黄色石材板','#d8c7ab'),
    champagne:wall('浅金米色住宅石材','#bfae95'),
    brick:wall('浅棕住宅墙砖','#997e70'),
    concrete:wall('阳台混凝土挑板','#aaa79c'),
    warmSlab:wall('米棕住宅阳台板','#9c8e7a'),
    coping:wall('屋面女儿墙压顶','#666862'),
    recess:wall('阳台内墙及板底','#505056'),
    roof:wall('楼顶混凝土防水层','#585b60'),
    metal:mat('深灰铝窗框','#393c40',{roughness:.48,metalness:.42}),
    rail:mat('阳台铝栏杆','#515253',{roughness:.47,metalness:.38}),
    balustrade:mat('烟灰阳台栏板','#46595f',{roughness:.33,metalness:.17,envMapIntensity:.66}),
    silver:mat('幕墙铝板包边','#839091',{roughness:.36,metalness:.31}),
    windowAluminum:mat('银灰铝合金分格','#9b9e98',{roughness:.40,metalness:.31}),
    graphite:mat('幕墙深色背漆玻璃','#293840',{roughness:.36,metalness:.34}),
    rooftop:mat('屋顶通风百叶','#484f54',{roughness:.63,metalness:.20}),
    cyan,cool,glassWash,amber,stoneGlow,warmLine,
    setDusk(dusk){
      for(const [surface,strength] of dimming) surface.emissiveIntensity=strength*(1-.75*dusk);
    },
  };
}
