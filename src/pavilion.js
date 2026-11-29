import * as THREE from 'three';
import { TAU, beam, box, cylinder, grid, group, lettering, mesh, orb, randomFrom, texture, tube } from './geometry.js';
import { createPavilionLighting } from './pavilion-lighting.js';
import { buildPavilionTerrace } from './pavilion-terrace.js';

// Photograph-informed eaves, stone plinth, lattice and ceremonial gate from 宜昌十景.
export function roof(set, parent, { x = 0, y, z, width, depth, rise, lift, style = 'pavilion', ribs = true, gabled = false }) {
  const pavilion = style === 'pavilion';
  const tile = set.mat(`屋瓦 ${style}`, pavilion ? '#b98556' : '#776351', {
    side: THREE.DoubleSide, surface: 'tile', roughness: .74,
    emissive:'#773418', emissiveIntensity: .24,
  });
  const trim = set.mat(`檐口 ${style}`, pavilion ? '#a3854f' : '#534a3f', {
    surface: 'wood', roughness: .76, metalness: pavilion ? .19 : 0,
    emissive: pavilion ? '#d08b47' : '#000000', emissiveIntensity: pavilion ? .72 : 0,
  });
  const edge = set.mat(`滴水瓦 ${style}`, pavilion ? '#a68151' : '#66574a', { surface: 'tile', roughness:.78 });
  const rafters = set.mat(`椽木 ${style}`, pavilion ? '#96593b' : '#5a4638', {
    surface: 'wood', emissive:'#8d3e21', emissiveIntensity:.29,
  });
  const ridge = set.mat('正脊浅色琉璃', '#d1ad78', { surface: 'tile', emissive:'#d99750',emissiveIntensity:.34 });
  const panel = set.mat('山花石灰粉墙', '#eddac1', { surface: 'concrete',roughness:.91,side:THREE.DoubleSide });
  const strip = set.mat('檐口下沿照明', '#e3b372', { emissive:'#ffbf73', emissiveIntensity:3.0 });
  const soffit=set.mat('檐下望板深朱漆','#6e3b29',{surface:'wood',roughness:.81,side:THREE.DoubleSide});
  set.finish(tile,.73,.21);
  set.finish(trim,.46,.08);
  set.finish(edge,.39,.12);
  set.finish(rafters,.19,.16);
  set.finish(ridge,.70,.14);
  set.finish(panel,.64,1.86);
  set.finish(strip,.14,0);
  const halfWidth = width / 2, halfDepth = depth / 2;
  const hip = gabled ? .55 : 1;
  const shoulder = 1 - hip * .39;
  function point(side, u, v) {
    const along = u * 2 - 1;
    const curve = y + rise * Math.pow(v, 1.48) + lift * Math.pow(Math.abs(along) * (1 - v), 6);
    const taper=1-Math.min(hip,v)*.39;
    if (side < 2) return [x + along * halfWidth * taper, curve, z + (side ? -1 : 1) * halfDepth * (1 - v)];
    return [x + (side === 2 ? 1 : -1) * halfWidth * taper, curve, z + along * halfDepth * (1 - v)];
  }
  for (let face = 0; face < 4; face++) {
    const end=face<2?1:hip;
    grid(parent, tile, 46, 22, (u, v) => point(face, u, v*end), {
      texture: (_, u, v) => [u * (face < 2 ? width : depth) / 3.4, v*end * (face < 2 ? depth : width) / 4.15],
    });
    grid(parent,soffit,32,6,(u,v)=>{
      const [px,py,pz]=point(face,u,v*Math.min(end,.39));
      return [px,py-.11-v*.12,pz];
    },{texture:(_,u,v)=>[u*width*.48,v*1.8]});
    const eave = Array.from({ length: 17 }, (_, i) => point(face, i / 16, 0));
    tube(parent, trim, eave, width * .0066);
    if (pavilion) {
      const line = eave.map(([px, py, pz]) => [px + (x-px)*.013, py-.134, pz+(z-pz)*.023]);
      tube(parent, strip, line, width * .00285);
    }
    if (!ribs) continue;
    const count = Math.round((face < 2 ? width : depth) / (pavilion ? .275 : .38));
    for (let i = 0; i <= count; i++) {
      const line = Array.from({ length: 8 }, (_, j) => {
        const [px, py, pz] = point(face, i / count, j / 7 * end);
        return [px, py + .04*(width/20), pz];
      });
      const radius = width * (pavilion ? .00375 : .0035);
      tube(parent, edge, line, radius, 5);
      const [px, py, pz] = point(face, i / count, 0);
      const start = line[0], tip = line[1];
      const vx = start[0] - tip[0], vz = start[2] - tip[2], length = Math.hypot(vx, vz);
      beam(parent, rafters, [px + vx / length * .13, py - .09, pz + vz / length * .13],
        [tip[0], tip[1] - .19, tip[2]], radius * 1.43);
      const cap = cylinder(parent, edge, px + vx / length * .048, py - .007, pz + vz / length * .048, radius * 1.24, radius, .104, 8);
      cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(vx, 0, vz).normalize());
    }
  }
  beam(parent, ridge, [x-halfWidth*shoulder,y+rise,z], [x+halfWidth*shoulder,y+rise,z], width*.016);
  for (const face of [0,1]) for (const side of [-1,1]) {
    const tiles=Array.from({length:13},(_,i)=>point(face,side>0?1:0,i/12)
      .map((component,j)=>j===1?component+.114:component));
    tube(parent,ridge,tiles,width*.006);
  }
  if(gabled)for(const side of [-1,1]){
    const short=side>0?2:3;
    const a=point(short,0,hip), c=point(short,1,hip), b=[a[0],y+rise,z];
    const gable=new THREE.BufferGeometry();
    gable.setAttribute('position',new THREE.Float32BufferAttribute([...a,...b,...c],3));
    gable.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,.5,1,1,0],2));
    gable.computeVertexNormals();
    mesh(parent,gable,panel);
    beam(parent,ridge,a,b,.195);
    beam(parent,ridge,b,c,.195);
    beam(parent,rafters,a,c,.141);
    for(let i=-2;i<=2;i++){
      const zz=z+i*(c[2]-a[2])*.123;
      const top=b[1]-(b[1]-a[1])*Math.abs(i)/4.08;
      beam(parent,rafters,[a[0]+side*.027,a[1]+.05,zz],[a[0]+side*.027,top-.12,zz],.067);
    }
    orb(parent,ridge,b[0]+side*.11,(b[1]+a[1])*.5+.16,z,.13,.24,.24);
  }
  if (pavilion) {
    for (const s of [-1, 1]) {
      tube(parent, ridge, [[x+s*halfWidth*(shoulder-.12),y+rise,z],
        [x+s*halfWidth*(shoulder+.02),y+rise+lift*.32,z],
        [x+s*halfWidth*(shoulder+.04),y+rise+lift*.65,z]], width*.010);
      for (const face of [0, 1]) {
        const [px, py, pz] = point(face, s > 0 ? 1 : 0, 0);
        const inward = face ? 1 : -1;
        const tip=[px+s*.21,py+.48,pz-inward*.16];
        tube(parent, trim, [[px-s*.57,py-.29,pz+inward*.36],[px-s*.14,py-.046,pz+inward*.09],
          [px+s*.11,py+.20,pz-inward*.08],tip],width*.0066);
        const finial=cylinder(parent,ridge,tip[0]+s*.035,tip[1]+.115,tip[2]-inward*.028,0,width*.007,.26,7);
        finial.rotation.z=-s*.31;
      }
    }
  }
}

function paintBand(set, parent, x, y, z, width, height, warm = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = warm ? '#623e31' : '#2c4448';
  ctx.fillRect(0, 0, 1024, 128);
  ctx.strokeStyle = '#c69858'; ctx.lineWidth = 3;
  ctx.strokeRect(5, 9, 1014, 110);
  ctx.strokeRect(11, 16, 1002, 96);
  for (let k = 0; k < 12; k++) {
    ctx.save(); ctx.translate(44 + k * 85, 62);
    ctx.strokeStyle = ['#b39865', '#897e5f', '#aa985e'][k % 3];
    ctx.beginPath();
    ctx.moveTo(-36, 33); ctx.bezierCurveTo(-18, 33, -27, -33, 0, -33);
    ctx.bezierCurveTo(27, -33, 18, 33, 36, 33); ctx.lineTo(-36, 33);
    ctx.stroke();
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 16, -i * i * -16 + 12, 13, 9, i * .55, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({ map, roughness: .57, emissiveMap: map, emissive: '#e4c49e', emissiveIntensity: .12 });
  material.name = '梁枋青金彩画';
  const front = mesh(parent, new THREE.PlaneGeometry(width, height), material, x, y, z);
  front.castShadow = false;
}

function brackets(set, parent, x, y, z, side = 1, scale = 1) {
  const lacquer = set.mat('斗拱蓝绿漆', '#315261', { surface: 'wood', roughness: .72 });
  const outline = set.mat('斗拱浅金边', '#c0a36c', { surface: 'metal', normal: .16, emissive: '#f0a447', emissiveIntensity: .46 });
  const brick = set.mat('斗拱底层朱漆', '#6c3329', { surface: 'wood' });
  box(parent, brick, x, y, z, .35 * scale, .20 * scale, .51 * scale);
  for (let i = 0; i < 3; i++) {
    const nextY = y + (.16 + i * .19) * scale;
    const nextZ = z + side * i * .14 * scale;
    const width = (.39 + i * .23) * scale;
    box(parent, lacquer, x, nextY, nextZ, width, .16 * scale, (.52 + .18 * i) * scale);
    box(parent, outline, x, nextY + .075 * scale, nextZ + side * .27 * scale, width, .024 * scale, .065 * scale);
    for (const d of [-1, 1]) box(parent, lacquer, x + d * width * .42, nextY + .085 * scale, nextZ, .13 * scale, .20 * scale, .42 * scale);
  }
}

function carvedRail(set, parent, x1, x2, z, y, parts) {
  const panels = set.mat('白石栏板', '#b1aa95', { surface: 'concrete', meters: 1.97, normal: .49 });
  const relief = set.mat('白石栏板凸线', '#a49d89', { surface: 'concrete', normal: .28 });
  const spacing = (x2 - x1) / parts;
  for (let i = 0; i < parts; i++) {
    const x = x1 + spacing * (i + .5);
    box(parent, panels, x, y + .31, z, spacing * .90, .54, .27);
    for (const s of [-1, 1]) {
      const ornament = Array.from({ length: 13 }, (_, j) => {
        const u = j / 12;
        return [x + (u - .5) * spacing * .77, y + .32 + s * (.08 * Math.cos(u * TAU * 2) + .065), z + .155];
      });
      tube(parent, relief, ornament, .023, 4);
    }
  }
}

function steps(parent, material, x, top, front, w, run, count) {
  for (let i = 0; i < count; i++) {
    const h = (count - i) * top / count;
    box(parent, material, x, h * .5, front + (i + .5) * run / count, w, h, run / count + .035);
  }
}

function lantern(set, parent, x, y, z, radius) {
  const silk = set.mat('朱红灯笼', '#bd4b29', { emissive: '#d04a22', emissiveIntensity: .87, roughness: .74 });
  const ribs = set.mat('灯笼篾条', '#a45130', { roughness:.72 });
  const gold = set.mat('灯笼铜箍', '#c08d48', { metalness: .32 });
  orb(parent, silk, x, y, z, radius, radius * 1.07, radius);
  for(let i=0;i<9;i++){
    const a=i/9*TAU;
    const arc=Array.from({length:9},(_,j)=>{
      const p=(.11+j/8*.78)*Math.PI;
      return [x+Math.cos(a)*radius*1.015*Math.sin(p),y+Math.cos(p)*radius*1.075,z+Math.sin(a)*radius*1.015*Math.sin(p)];
    });
    tube(parent,ribs,arc,.009,5);
  }
  cylinder(parent, gold, x, y + radius, z, radius * .38, radius * .38, .07, 10);
  cylinder(parent, gold, x, y - radius, z, radius * .37, radius * .30, .13, 10);
  cylinder(parent, ribs, x, y-radius-.20, z, radius*.055, radius*.128, .31, 7);
  beam(parent, gold, [x, y + radius, z], [x, y + radius * 1.84, z], .023);
}

function parchment(index) {
  const glow = texture(144,112,(ctx,w,h)=>{
    const rnd=randomFrom(541+index*16);
    const gradient=ctx.createRadialGradient(w*(.27+index*.16),h*.55,3,w*.46,h*.58,w*.62);
    gradient.addColorStop(0,['#e2c6a1','#c99872','#ecd8b4','#837356'][index]);
    gradient.addColorStop(.55,['#ab7e58','#9d6543','#c5a178','#654638'][index]);
    gradient.addColorStop(1,'#51372c');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<620;i++){
      ctx.fillStyle=i%2?'rgba(248,219,176,.09)':'rgba(43,31,24,.10)';
      ctx.fillRect(rnd()*w,rnd()*h,.75+rnd()*3,.65+rnd()*.7);
    }
  });
  return new THREE.MeshStandardMaterial({name:'格扇透纸与室内光',map:glow,emissiveMap:glow,
    color:'#d3b691',emissive:'#ffd7a4',emissiveIntensity:[1.32,.86,1.53,.39][index],roughness:.96});
}

function plinthRelief(set, parent, run, depth, frontStairs) {
  const tile=set.mat('台基青石面板','#a69b86',{surface:'ashlar',roughness:.93});
  const frame=set.mat('台基线脚磨边','#c3b198',{surface:'concrete',roughness:.89});
  const shadow=set.mat('台基压缝','#423c32',{surface:'concrete',roughness:.96});
  const carving=set.mat('台基浅浮雕','#b6a48b',{surface:'concrete',roughness:.92});
  for(const [y,h,w] of [[.24,.23,.24],[.52,.09,.15],[1.97,.15,.21],[2.33,.098,.28],[2.66,.17,.18]]){
    box(parent,frame,0,y,depth,run,h,w);
  }
  const count=Math.round(run/2.63), span=run/count;
  for(let i=0;i<count;i++){
    const x=(i+.5)*span-run*.5;
    if(frontStairs&&Math.abs(x)<4.53)continue;
    box(parent,shadow,x,1.24,depth-.011,span-.06,1.28,.087);
    box(parent,tile,x,1.24,depth+.05,span-.125,1.18,.075);
    const border=[
      [x-span*.409,.75,depth+.096],[x+span*.409,.75,depth+.096],
      [x+span*.409,1.74,depth+.096],[x-span*.409,1.74,depth+.096],
    ];
    for(let j=0;j<border.length;j++)beam(parent,frame,border[j],border[(j+1)%border.length],.039);
    const scroll=Array.from({length:21},(_,j)=>{
      const u=j/20;
      return [x+(u-.5)*span*.69,1.24+.127*Math.sin(u*TAU*1.68),depth+.105];
    });
    tube(parent,carving,scroll,.035,5);
    for(const sign of [-1,1]){
      const points=Array.from({length:15},(_,j)=>{
        const a=j/14*TAU*1.18, r=.025+.16*j/14;
        return [x+sign*(span*.21+r*Math.cos(a)),1.32+r*.67*Math.sin(a),depth+.112];
      });
      tube(parent,carving,points,.026,5);
    }
  }
}

function gallery(facade,set,z,width,depth,floor) {
  const lacquer=set.mat('回廊朱漆栏芯','#89422b',{surface:'wood',roughness:.72});
  const sill=set.mat('回廊扶手与地栿','#b77648',{surface:'wood',roughness:.60});
  set.finish(lacquer,.34,.82);
  set.finish(sill,.32,.56);
  const perimeter=[[-width/2-.50,z-depth/2-.52],[width/2+.50,z-depth/2-.52],
    [width/2+.50,z+depth/2+.52],[-width/2-.50,z+depth/2+.52]];
  box(facade,lacquer,0,floor+.045,z,width+1.13,.21,depth+1.15);
  for(let side=0;side<4;side++){
    const [ax,az]=perimeter[side], [bx,bz]=perimeter[(side+1)%4];
    const bays=side%2===0?8:6;
    const at=(t,h)=>[ax+(bx-ax)*t,floor+h,az+(bz-az)*t];
    for(const h of [.27,.54,.87]) beam(facade,sill,at(0,h),at(1,h),h===.87?.095:.059);
    for(let j=0;j<bays;j++){
      const lo=j/bays, hi=(j+1)/bays;
      beam(facade,lacquer,at(lo,.11),at(lo,.95),.108);
      for(const f of [.24,.5,.76]) beam(facade,lacquer,at(lo+(hi-lo)*f,.27),at(lo+(hi-lo)*f,.53),.056);
      beam(facade,sill,at(lo+.24/bays,.54),at(lo+.40/bays,.75),.047);
      beam(facade,sill,at(lo+.40/bays,.75),at(lo+.70/bays,.75),.047);
      beam(facade,sill,at(lo+.70/bays,.75),at(lo+.70/bays,.54),.047);
    }
  }
}

export function buildPavilion(root, mat) {
  const lighting=createPavilionLighting(root);
  const set = { mat,finish:lighting.finish };
  buildPavilionTerrace(root,set);
  const base = group(root, '青石须弥座与汉白玉栏');
  const stone = mat('须弥座青石', '#a6a094', { surface: 'ashlar', repeat:[4,1],roughness:.88 });
  const rim = mat('青石浮雕', '#b8ad9b', { surface: 'concrete', meters: 1.43, normal: .64 });
  set.finish(stone,.16,.19);
  set.finish(rim,.22,.13);
  box(base, stone, 0, 1.42, -6.7, 28.4, 2.84, 20.8);
  box(base, rim, 0, 2.46, -6.7, 29.6, .38, 21.7);
  box(base, stone, 0, 3.01, -6.7, 30.5, .38, 22.1);
  const northBase=group(base,'江侧须弥座正面雕板');
  northBase.rotation.y=Math.PI;
  northBase.position.z=-17.03;
  plinthRelief(set,northBase,28.35,.09,false);
  plinthRelief(set,base,28.35,3.73,true);
  for(const sign of [-1,1]){
    const side=group(base,'须弥座山向雕板');
    side.position.set(sign*14.13,0,-6.7);
    side.rotation.y=sign*Math.PI*.5;
    plinthRelief(set,side,20.62,.10,false);
    carvedRail(set,side,-9.65,9.62,.51,3.21,10);
  }
  rail(set,base,-14.66,-17.43,14.66,-17.43,3.20,.88,'stone',15);
  carvedRail(set,northBase,-14.66,14.66,.45,3.20,15);
  steps(base, stone, 0, 3.11, 4.15, 7.2, 6.5, 16);
  const ramp = box(base, rim, 0, 1.65, 7.43, 1.45, .21, 7.34);
  ramp.rotation.x = .441;
  const border = mat('须弥座浮雕卷云', '#a39a8b', { surface: 'concrete', roughness: .83 });
  for (let i = 0; i < 28; i++) {
    const x = (i - 13.5) * 1.014;
    if (Math.abs(x) < 4.1) continue;
    const volute = Array.from({ length: 13 }, (_, j) => {
      const a = j / 12 * Math.PI * 2.22, r = .055 + .16 * j / 12;
      return [x + r * Math.cos(a), 2.23 + r * Math.sin(a) * .45, 4.174];
    });
    tube(base, border, volute, .033, 5);
  }
  for (const s of [-1, 1]) {
    rail(set, base, s * 4.0, 4, s * 14.7, 4, 3.20, .87, 'stone', 7);
    carvedRail(set, base, s * 4.0, s * 14.7, 4.15, 3.20, 7);
    rail(set, base, s * 14.72, 4, s * 14.72, -17.3, 3.20, .87, 'stone', 12);
    beam(base, rim, [s * 3.65, 3.93, 4.2], [s * 3.65, .56, 10.60], .24);
    for (let i = 0; i < 8; i++) box(base, stone, s * 3.65, 3.42 - i * .40, 4.2 + i * .83, .25, .62, .26);
  }
  const hall = group(root, '镇江阁四层檐与盘龙柱');
  const red = mat('朱漆柱', '#93442c', { surface: 'wood', repeat: [1, 3], roughness: .57, normal: .31, emissive:'#a54b25', emissiveIntensity:.33 });
  const dragon = mat('柱上盘龙浮雕', '#9e633e', { surface: 'wood', normal: .41, emissive:'#9f562d', emissiveIntensity:.27 });
  const oak = mat('深色格扇', '#4b332b', { surface: 'wood', meters: [1.42, 2.70], normal: .55 });
  const plaster = mat('檐下灰白粉墙', '#c9b49a', { surface: 'concrete', meters: 2.80, normal: .29 });
  const gold = mat('走金彩绘', '#b49057', { roughness: .45, emissive: '#af6b23', emissiveIntensity: .23 });
  const teal = mat('青绿色额枋', '#365959', { surface: 'wood', normal: .44 });
  const warm=Array.from({length:4},(_,i)=>parchment(i));
  const thresholds = mat('格扇门槛与浮雕', '#674539', { surface: 'wood', meters: 2.5, normal: .53 });
  set.finish(red,.34,1.03);
  set.finish(dragon,.44,.77);
  set.finish(oak,.14,1.20);
  set.finish(plaster,.48,2.42);
  set.finish(teal,.20,.81);
  set.finish(thresholds,.21,.83);
  warm.forEach(material=>set.finish(material,.085,.39));
  for (const [i, level] of [[3.2, 19.1, 13.2, 5.3], [8.8, 16.7, 11.7, 4.65], [13.65, 13.4, 9.5, 3.95], [17.75, 10.9, 7.6, 3.8]].entries()) {
    const [floor, width, depth, height] = level, z = -6.7, eave = floor + height;
    const facade = group(hall, `第 ${i + 1} 层门窗及斗拱`);
    if(i===1||i===2) gallery(facade,set,z,width,depth,floor);
    box(facade, oak, 0, floor + height * .48, z, width * .73, height * .96, depth * .74);
    for (const face of [-1, 1]) {
      const front = z + face * depth / 2;
      for (let j = 0; j <= 4; j++) {
        const x = (j / 4 - .5) * width;
        cylinder(facade, red, x, floor + height / 2, front, .25, .30, height, 18);
        const coil = Array.from({ length: 20 }, (_, k) => {
          const a = k * .81;
          return [x + Math.cos(a) * .278, floor + .31 + k / 19 * (height - .65), front + Math.sin(a) * .278];
        });
        tube(facade, dragon, coil, .050, 4);
        const dragonHead=coil[coil.length-1];
        orb(facade,dragon,...dragonHead,.14,.12,.16);
        box(facade, plaster, x, floor + .11, front, .70, .21, .71);
        brackets(set, facade, x, eave - .98, front + face * .19, face, i ? .85 : 1.02);
        if (j > 3) continue;
        const cx = x + width * .125, span = width * .25;
        box(facade, plaster, cx, floor + height * .43, front - face * .59, span, height * .82, .23);
        box(facade, oak, cx, floor + height * .42, front - face * .42, span * .78, height * .72, .18);
        box(facade, j % 3 !== 1 || i === 1 ? warm[(i+j+(face>0?1:0))%4] : oak,
          cx, floor + height * .53, front - face * .30, span * .69, height * .42, .05);
        for (let k = -3; k <= 3; k++) {
          box(facade, oak, cx + k * span * .091, floor + height * .53, front - face * .215, .10, height * .44, .13);
        }
        for (const r of [.28, .41, .62, .78]) box(facade, thresholds, cx, floor + height * r, front - face * .15, span * .76, .11, .13);
        for (let k = 0; k < 4; k++) {
          const px = cx + (k - 1.5) * span * .155;
          box(facade, thresholds, px, floor + height * .244, front - face * .151, span * .136, height * .052, .16);
        }
        brackets(set, facade, cx, eave - .95, front + face * .18, face, i ? .70 : .82);
      }
      box(facade, red, 0, eave - .57, front, width + .83, .62, .52);
      box(facade, teal, 0, eave - .49, front + face * .277, width + .65, .31, .042);
      if (face === 1) paintBand(set, facade, 0, eave - .85, front + .30, width * .95, .38, i % 2 === 0);
      for (let j = 0; j < 29; j++) {
        const x = (j / 28 - .5) * width;
        const block = box(facade, gold, x, eave - .48, front + face * .306, .15, .15, .044);
        block.rotation.z = Math.PI / 4;
      }
      if (i < 2) for (let j = 0; j < 4; j++) lantern(set, facade, (j / 3 - .5) * width * .82, eave - 1.39, front + face * .13, i ? .35 : .43);
    }
    for (const sign of [-1, 1]) {
      const x = sign * width * .5;
      for (const column of [-.25, 0, .25]) cylinder(facade, red, x, floor + height * .5, z + depth * column, .23, .29, height, 12);
      const decorative=group(facade,'山向额枋与斜出斗拱');
      decorative.position.set(x,0,z);
      decorative.rotation.y=sign*Math.PI*.5;
      paintBand(set,decorative,0,eave-.59,.25,depth+.17,.36,i%2===0);
      for(const point of [-.43,-.25,0,.25,.43])brackets(set,decorative,point*depth,eave-1.03,.13,1,.67);
      for (let j = 0; j < 4; j++) {
        const center = z + (j - 1.5) * depth * .25;
        const front = x - sign * .34, pitch = depth * .25;
        box(facade, oak, front, floor + height * .46, center, .18, height * .83, pitch * .93);
        box(facade, (i+j)%5===2?oak:warm[(i*3+j+(sign>0?2:0))%4],front+sign*.11,
          floor+height*.54,center,.07,height*.41,pitch*.82);
        for (let k = -2; k <= 2; k++) box(facade, oak, front + sign * .16, floor + height * .54, center + k * pitch * .15, .11, height * .45, .074);
        for (const r of [.31,.48,.65,.76]) box(facade, thresholds, front + sign * .17, floor + height * r, center, .11, .09, pitch * .85);
      }
      box(facade, teal, x, eave - .53, z, .37, .41, depth+.4);
      if(i===0) {
        // Pale corner returns and narrow red recessed panels flank the dark doors.
        for(const end of [-1,1]){
          const corner=z+end*(depth/2-.62);
          box(facade,plaster,x-sign*.09,floor+height*.44,corner,.49,height*.88,1.20);
          box(facade,plaster,x-sign*.42,floor+height*.44,z+end*(depth/2-.13),1.08,height*.88,.37);
          box(facade,oak,x+sign*.165,floor+height*.49,corner,.039,height*.46,.44);
          box(facade,red,x+sign*.192,floor+height*.49,corner,.034,height*.40,.31);
          box(facade,oak,x-sign*.39,floor+height*.49,z+end*(depth/2+.071),.38,height*.46,.035);
        }
      }
    }
    const tiles = group(hall, `第 ${i + 1} 层歇山瓦顶`);
    roof(set,tiles,{y:eave,z,width:width+(i?3.9:5.2),depth:depth+4.8,
      rise:i===3?3.64:1.42,lift:1.37-i*.068,gabled:i===3});
  }
  box(hall, red, 0, 16.09, -1.44, 2.62, 3.06, .21);
  lettering(hall, '鎮江閣', 0, 16.09, -1.315, 2.25, 2.78, { vertical: true, serif: true, backing: '#3d2721', glow: .18 });
  const portal = group(root, '镇江阁前牌楼 · 正额和檐下斗拱');
  for (const x of [-7.75, -4.47, 4.47, 7.75]) {
    cylinder(portal, red, x, 2.82, 16.15, .268, .338, 5.61, 18);
    cylinder(portal, stone, x, .135, 16.15, .41, .445, .27, 16);
    brackets(set, portal, x, 5.47, 16.25, 1, 1.04);
  }
  box(portal, red, 0, 5.68, 16.12, 16.9, .43, .49);
  for (const s of [-1, 1]) {
    box(portal, teal, s * 6.12, 4.96, 16.23, 3.25, .68, .35);
    paintBand(set, portal, s * 6.12, 4.96, 16.423, 3.14, .55);
  }
  box(portal, gold, 0, 5.114, 16.27, 8.89, 1.43, .27);
  lettering(portal, '鎮江閣', 0, 5.114, 16.421, 8.54, 1.22, {
    ink: '#e5bd71', backing: '#413a32', serif: true, glow: .19,
  });
  for (const x of [-6.73, -3.13, -1.64, 0, 1.64, 3.13, 6.73]) brackets(set, portal, x, 5.87, 16.47, 1, .96);
  roof(set, portal, { y: 6.26, z: 16.16, width: 18.24, depth: 4.75, rise: 1.30, lift: .69, gabled:true });
  return lighting.update;
}

function rail(set, parent, x0, z0, x1, z1, y, height, style, count) {
  const stone = set.mat('汉白玉栏杆', '#d1c3aa', { surface:'concrete',roughness: .87 });
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const x = THREE.MathUtils.lerp(x0, x1, u), z = THREE.MathUtils.lerp(z0, z1, u);
    box(parent,stone,x,y+height*.49,z,.23,height*.92,.26);
    box(parent,stone,x,y+height*.12,z,.32,height*.24,.34);
    box(parent,stone,x,y+height*.91,z,.30,.10,.32);
    orb(parent,stone,x,y+height+.017,z,.163,.099,.162);
  }
  beam(parent, stone, [x0, y + height * .67, z0], [x1, y + height * .67, z1], .14);
}
