import * as THREE from 'three';
import { TAU, beam, box, cylinder, grid, group, lettering, mesh, orb, tube } from './geometry.js';

// Photograph-informed eaves, stone plinth, lattice and ceremonial gate from 宜昌十景.
export function roof(set, parent, { x = 0, y, z, width, depth, rise, lift, style = 'pavilion', ribs = true }) {
  const pavilion = style === 'pavilion';
  const tile = set.mat(`屋瓦 ${style}`, pavilion ? '#716052' : '#514a42', {
    side: THREE.DoubleSide, surface: 'tile', roughness: .71, normal: .49,
    emissive:'#a85123', emissiveIntensity: .22,
  });
  const trim = set.mat(`檐口 ${style}`, pavilion ? '#a3854f' : '#534a3f', {
    surface: 'wood', roughness: .76, metalness: pavilion ? .19 : 0,
    emissive: pavilion ? '#df832f' : '#000000', emissiveIntensity: pavilion ? .83 : 0,
  });
  const edge = set.mat(`滴水瓦 ${style}`, pavilion ? '#7c755f' : '#504e45', { surface: 'tile', normal: .33 });
  const rafters = set.mat(`椽木 ${style}`, pavilion ? '#79432b' : '#4e4033', {
    surface: 'wood', normal: .61, emissive:'#bf5d21', emissiveIntensity:.48,
  });
  const strip = set.mat('檐口下沿照明', '#dfac6a', { emissive:'#ff9e40', emissiveIntensity:2.08 });
  const halfWidth = width / 2, halfDepth = depth / 2;
  function point(side, u, v) {
    const along = u * 2 - 1;
    const curve = y + rise * Math.pow(v, 1.48) + lift * Math.pow(Math.abs(along) * (1 - v), 6);
    if (side < 2) return [x + along * halfWidth * (1 - v * .39), curve, z + (side ? -1 : 1) * halfDepth * (1 - v)];
    return [x + (side === 2 ? 1 : -1) * halfWidth * (1 - v * .39), curve, z + along * halfDepth * (1 - v)];
  }
  for (let face = 0; face < 4; face++) {
    grid(parent, tile, 42, 15, (u, v) => point(face, u, v), {
      texture: (_, u, v) => [u * (face < 2 ? width : depth) / 2.9, v * (face < 2 ? depth : width) / 5.8],
    });
    const eave = Array.from({ length: 17 }, (_, i) => point(face, i / 16, 0));
    tube(parent, trim, eave, width * .008);
    if (pavilion) {
      const line = eave.map(([px, py, pz]) => [px, py - .13, pz]);
      tube(parent, strip, line, width * .0032);
    }
    if (!ribs) continue;
    const count = Math.round((face < 2 ? width : depth) / (pavilion ? .275 : .38));
    for (let i = 0; i <= count; i++) {
      const line = Array.from({ length: 5 }, (_, j) => {
        const [px, py, pz] = point(face, i / count, j / 4);
        return [px, py + .025 * (width / 14), pz];
      });
      const radius = width * (pavilion ? .0030 : .0035);
      tube(parent, edge, line, radius, 5);
      const [px, py, pz] = point(face, i / count, 0);
      const start = line[0], end = line[1];
      const vx = start[0] - end[0], vz = start[2] - end[2], length = Math.hypot(vx, vz);
      beam(parent, rafters, [px + vx / length * .13, py - .09, pz + vz / length * .13],
        [end[0], end[1] - .23, end[2]], radius * 1.25);
      const cap = cylinder(parent, edge, px + vx / length * .048, py - .007, pz + vz / length * .048, radius * 1.24, radius, .104, 8);
      cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(vx, 0, vz).normalize());
    }
  }
  beam(parent, trim, [x - halfWidth * .63, y + rise, z], [x + halfWidth * .63, y + rise, z], width * .025);
  if (pavilion) {
    for (const s of [-1, 1]) {
      tube(parent, trim, [[x + s * halfWidth * .51, y + rise, z],
        [x + s * halfWidth * .64, y + rise + lift * .32, z],
        [x + s * halfWidth * .66, y + rise + lift * .72, z]], width * .013);
      for (const face of [0, 1]) {
        const [px, py, pz] = point(face, s > 0 ? 1 : 0, 0);
        const inward = face ? 1 : -1;
        tube(parent, trim, [[px - s * .54, py - .43, pz], [px, py + .04, pz],
          [px + s * .31, py + .46, pz + inward * .13], [px + s * .43, py + .92, pz + inward * .25]], width * .009);
        tube(parent, trim, [[px - s * .76, py - .28, pz + inward * .73], [px - s * .13, py + .39, pz + inward * .53],
          [px + s * .12, py + .86, pz + inward * .44]], width * .006);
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
  const silk = set.mat('朱红灯笼', '#a83721', { emissive: '#a92b15', emissiveIntensity: .37, roughness: .74 });
  const gold = set.mat('灯笼铜箍', '#c08d48', { metalness: .32 });
  orb(parent, silk, x, y, z, radius, radius * 1.07, radius);
  cylinder(parent, gold, x, y + radius, z, radius * .38, radius * .38, .07, 10);
  cylinder(parent, gold, x, y - radius, z, radius * .37, radius * .30, .13, 10);
  beam(parent, gold, [x, y + radius, z], [x, y + radius * 1.84, z], .023);
}


export function buildPavilion(root, mat) {
  const set = { mat };
  const base = group(root, '青石须弥座与汉白玉栏');
  const stone = mat('须弥座青石', '#a6a094', { surface: 'concrete', meters: 1.98, normal: .53 });
  const rim = mat('青石浮雕', '#b8ad9b', { surface: 'concrete', meters: 1.43, normal: .64 });
  box(base, stone, 0, 1.42, -6.7, 28.4, 2.84, 20.8);
  box(base, rim, 0, 2.46, -6.7, 29.6, .38, 21.7);
  box(base, stone, 0, 3.01, -6.7, 30.5, .38, 22.1);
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
  const warm = mat('格窗内暖光', '#b17c53', { emissive: '#e3974a', emissiveIntensity: 1.12 });
  const thresholds = mat('格扇门槛与浮雕', '#674539', { surface: 'wood', meters: 2.5, normal: .53 });
  for (const [i, level] of [[3.2, 19.1, 13.2, 5.3], [8.8, 16.7, 11.7, 4.65], [13.65, 13.4, 9.5, 3.95], [17.75, 10.9, 7.6, 3.8]].entries()) {
    const [floor, width, depth, height] = level, z = -6.7, eave = floor + height;
    const facade = group(hall, `第 ${i + 1} 层门窗及斗拱`);
    box(facade, oak, 0, floor + height * .48, z, width * .73, height * .96, depth * .74);
    for (const face of [-1, 1]) {
      const front = z + face * depth / 2;
      for (let j = 0; j <= 4; j++) {
        const x = (j / 4 - .5) * width;
        cylinder(facade, red, x, floor + height / 2, front, .25, .30, height, 12);
        const coil = Array.from({ length: 20 }, (_, k) => {
          const a = k * .81;
          return [x + Math.cos(a) * .278, floor + .31 + k / 19 * (height - .65), front + Math.sin(a) * .278];
        });
        tube(facade, dragon, coil, .050, 4);
        box(facade, plaster, x, floor + .11, front, .70, .21, .71);
        brackets(set, facade, x, eave - .98, front + face * .19, face, i ? .85 : 1.02);
        if (j > 3) continue;
        const cx = x + width * .125, span = width * .25;
        box(facade, plaster, cx, floor + height * .43, front - face * .59, span, height * .82, .23);
        box(facade, oak, cx, floor + height * .42, front - face * .42, span * .78, height * .72, .18);
        box(facade, j % 3 !== 1 || i === 1 ? warm : oak, cx, floor + height * .53, front - face * .30, span * .69, height * .42, .05);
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
      for (let j = 0; j < 4; j++) {
        const center = z + (j - 1.5) * depth * .25;
        const front = x - sign * .34, pitch = depth * .25;
        box(facade, oak, front, floor + height * .46, center, .18, height * .83, pitch * .93);
        box(facade, (i + j) % 5 === 2 ? oak : warm, front + sign * .11, floor + height * .54, center, .07, height * .41, pitch * .82);
        for (let k = -2; k <= 2; k++) box(facade, oak, front + sign * .16, floor + height * .54, center + k * pitch * .15, .11, height * .45, .074);
        for (const r of [.31,.48,.65,.76]) box(facade, thresholds, front + sign * .17, floor + height * r, center, .11, .09, pitch * .85);
      }
      box(facade, teal, x, eave - .53, z, .37, .41, depth+.4);
    }
    const tiles = group(hall, `第 ${i + 1} 层歇山瓦顶`);
    roof(set, tiles, { y: eave, z, width: width + (i ? 3.9 : 5.2), depth: depth + 4.8, rise: i === 3 ? 3.64 : 1.42, lift: 1.37 - i * .068 });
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
  roof(set, portal, { y: 6.26, z: 16.16, width: 18.24, depth: 4.75, rise: 1.30, lift: .69 });
}

function rail(set, parent, x0, z0, x1, z1, y, height, style, count) {
  const stone = set.mat('汉白玉栏杆', '#c1b7a1', { roughness: .86 });
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const x = THREE.MathUtils.lerp(x0, x1, u), z = THREE.MathUtils.lerp(z0, z1, u);
    box(parent, stone, x, y + height * .5, z, .25, height, .27);
    box(parent, stone, x, y + height, z, .34, .13, .35);
  }
  beam(parent, stone, [x0, y + height * .67, z0], [x1, y + height * .67, z1], .14);
}
