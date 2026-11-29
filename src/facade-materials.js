import * as THREE from 'three';
import { randomFrom, texture } from './geometry.js';

// Each tile is one pane or room. The first row is dark glass, the next two rows
// are homes with different curtains, and the last row is office and lobby light.
const rooms = [
  ['#1d252b', '#171d22', '#282e32', 'blind'],
  ['#282624', '#1a1a19', '#3b3530', 'curtain'],
  ['#212c33', '#1b2429', '#343e43', 'clear'],
  ['#282e30', '#272929', '#363733', 'clear'],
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

export function facadeMaterials(mat) {
  const roomMap = texture(tile * 4, tile * 4, drawRooms);
  const wall = (name, color) => mat(name, color, {surface:'concrete', roughness:.81});
  const light = (name, color, strength) => mat(name, color, {emissive:color, emissiveIntensity:strength});
  const rooms = mat('住宅及写字楼室内', '#b1aca3', {
    map:roomMap, emissiveMap:roomMap, emissive:'#fff', emissiveIntensity:.85,
    roughness:.49, metalness:.13, envMapIntensity:.21,
  });
  const silverGlass = ['#253842','#2a4250','#2d4856','#2b3741'].map((color,i)=>
    mat(`建行蓝灰玻璃 ${i+1}`,color,{roughness:.47,metalness:.34,envMapIntensity:.40}));
  return {
    rooms,silverGlass,
    terracotta:wall('深色住宅陶板','#7e6756'),
    plaster:wall('住宅米灰涂层','#a29682'),
    sandstone:wall('暖灰石材竖框','#978872'),
    brick:wall('浅棕住宅墙砖','#88766b'),
    concrete:wall('阳台混凝土挑板','#8c8980'),
    warmSlab:wall('米棕住宅阳台板','#8f7d68'),
    coping:wall('屋面女儿墙压顶','#666862'),
    recess:wall('阳台内墙及板底','#505056'),
    roof:wall('楼顶混凝土防水层','#585b60'),
    metal:mat('深灰铝窗框','#393c40',{roughness:.48,metalness:.42}),
    rail:mat('阳台铝栏杆','#515253',{roughness:.47,metalness:.38}),
    balustrade:mat('烟灰阳台栏板','#323c3e',{roughness:.48,metalness:.16,envMapIntensity:.22}),
    silver:mat('幕墙铝板包边','#6e7b7f',{roughness:.41,metalness:.33}),
    graphite:mat('幕墙深色背漆玻璃','#293840',{roughness:.36,metalness:.34}),
    rooftop:mat('屋顶通风百叶','#484f54',{roughness:.63,metalness:.20}),
    cyan:light('幕墙冷青灯','#67b8d1',2.36),
    cool:light('幕墙蓝色弱灯','#458cb1',1.46),
    glassWash:light('幕墙泛光','#335f82',.66),
    amber:light('暖白檐下光源','#e6b481',1.59),
    stoneGlow:light('立面石材灯光','#a88759',.61),
  };
}
