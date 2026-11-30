import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
const cube = new THREE.BoxGeometry();
const sphere = new THREE.SphereGeometry(1, 12, 8);
const axis = new THREE.Vector3(0, 1, 0);

export function randomFrom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function group(parent, name) {
  const result = new THREE.Group();
  result.name = name;
  parent.add(result);
  return result;
}

// Static architecture can keep its local matrices while its materials animate.
// Three still propagates changes to a parent transform.
export function fixLocalTransforms(root) {
  root.traverse(node=>{
    node.updateMatrix();
    node.matrixAutoUpdate=false;
  });
}

export function texture(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const node = new THREE.Mesh(geometry, material);
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

export function footprintTop(parent, outline, y, material) {
  const shape = new THREE.Shape(outline.map(([x,z])=>new THREE.Vector2(x,-z)));
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.rotateX(-Math.PI/2);
  return mesh(parent,geometry,material,0,y,0);
}

export function box(parent, material, x, y, z, width, height, depth) {
  const node = mesh(parent, cube, material, x, y, z);
  node.scale.set(width, height, depth);
  return node;
}

export function cylinder(parent, material, x, y, z, r0, r1, length, sides = 12) {
  return mesh(parent, new THREE.CylinderGeometry(r0, r1, length, sides), material, x, y, z);
}

export function orb(parent, material, x, y, z, rx, ry, rz) {
  const node = mesh(parent, sphere, material, x, y, z);
  node.scale.set(rx, ry, rz);
  return node;
}

export function beam(parent, material, start, end, width, depth = width) {
  const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
  const vector = b.clone().sub(a);
  const node = box(parent, material, ...a.lerp(b, .5), width, vector.length(), depth);
  node.quaternion.setFromUnitVectors(axis, vector.normalize());
  return node;
}

export function tube(parent, material, points, radius, sides = 6) {
  const path = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  return mesh(parent, new THREE.TubeGeometry(path, Math.max(4, points.length - 1), radius, sides, false), material);
}

export function grid(parent, material, width, height, evaluate, options = {}) {
  const geometry = new THREE.PlaneGeometry(1, 1, width, height);
  const positions = geometry.attributes.position;
  const uvs = geometry.attributes.uv;
  for (let i = 0; i < positions.count; i++) {
    const u = uvs.getX(i), v = uvs.getY(i);
    const point = evaluate(u, v);
    positions.setXYZ(i, ...point);
    if (options.texture) uvs.setXY(i, ...options.texture(point, u, v));
  }
  geometry.computeVertexNormals();
  return mesh(parent, geometry, material);
}

export function lettering(parent, label, x, y, z, width, height, {
  vertical = false, serif = false, glow = .48, backing = '#13252a', ink = '#f9d68d',
} = {}) {
  const map = texture(768, Math.max(96, Math.min(1200, Math.round(768 * height / width))), (ctx, w, h) => {
    ctx.fillStyle = backing;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#a68a50';
    ctx.lineWidth = Math.max(2, Math.min(w, h) * .035);
    ctx.strokeRect(w * .025, h * .06, w * .95, h * .88);
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const items = vertical ? [...label] : [label];
    const size = vertical ? Math.min(w * .63, h / items.length * .83) : h * .65;
    ctx.font = `600 ${size}px ${serif ? '"Songti SC",SimSun,serif' : '"Microsoft YaHei",sans-serif'}`;
    items.forEach((part, i) => ctx.fillText(part, w / 2, h * (.5 + (i - (items.length - 1) / 2) * .27), w * .88));
  });
  const material = new THREE.MeshStandardMaterial({
    map, roughness: .79, emissiveMap: map, emissive: '#ffddab', emissiveIntensity: glow,
  });
  return mesh(parent, new THREE.PlaneGeometry(width, height), material, x, y, z);
}

export function instances(parent, geometry, material, items) {
  if (!items.length) return null;
  const node = new THREE.InstancedMesh(geometry, material, items.length);
  const transform = new THREE.Object3D();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    transform.position.set(...item.pos);
    transform.scale.set(...item.scale);
    transform.rotation.set(...(item.rotation ?? [0, 0, 0]));
    if (item.quaternion) transform.quaternion.copy(item.quaternion);
    transform.updateMatrix();
    node.setMatrixAt(i, transform.matrix);
    if (item.color) node.setColorAt(i, item.color);
  }
  node.computeBoundingSphere();
  parent.add(node);
  return node;
}

export function instancesByCell(parent, geometry, material, items, cellSize) {
  const cells = new Map();
  for (const item of items) {
    const [x, , z] = item.pos;
    const key = Math.floor(x / cellSize) + '/' + Math.floor(z / cellSize);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(item);
  }
  return Array.from(cells.values(), cell => instances(parent, geometry, material, cell));
}

export function batchStatic(root, cellSize = 0) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert();
  const buckets = new Map();
  const center = new THREE.Vector3();
  root.traverse(node => {
    if (!node.isMesh || node.isInstancedMesh || Array.isArray(node.material)) return;
    let key = node.material.id;
    if (cellSize) {
      if (!node.geometry.boundingSphere) node.geometry.computeBoundingSphere();
      center.copy(node.geometry.boundingSphere.center).applyMatrix4(node.matrixWorld);
      key = `${key}/${Math.floor(center.x / cellSize)}/${Math.floor(center.z / cellSize)}`;
    }
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(node);
  });
  for (const nodes of buckets.values()) {
    if (nodes.length < 2) continue;
    const material = nodes[0].material;
    const indexed = nodes.every(node => node.geometry.index);
    const geometries = nodes.map(node => {
      const original = node.geometry;
      const geometry = original.index && !indexed ? original.toNonIndexed() : original.clone();
      geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, node.matrixWorld));
      const count = geometry.attributes.position.count;
      if (!geometry.hasAttribute('uv')) geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      return geometry;
    });
    const combined = mergeGeometries(geometries);
    geometries.forEach(geometry => geometry.dispose());
    if (!combined) continue;
    nodes.forEach(node => node.removeFromParent());
    combined.computeBoundingSphere();
    mesh(root, combined, material);
  }
}
