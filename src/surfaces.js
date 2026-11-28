import * as THREE from 'three';
import facadeUrl from '../assets/materials/facade.webp';
import windowsUrl from '../assets/materials/windows.webp';
import sprigUrl from '../assets/materials/sprig-c.png';
import woodUrl from '../assets/materials/wood-c.jpg';
import woodNormalUrl from '../assets/materials/wood-n.jpg';
import woodRoughnessUrl from '../assets/materials/wood-r.jpg';
import tileUrl from '../assets/materials/tile-c.jpg';
import tileNormalUrl from '../assets/materials/tile-n.jpg';
import tileRoughnessUrl from '../assets/materials/tile-r.jpg';
import concreteUrl from '../assets/materials/concrete-c.jpg';
import concreteNormalUrl from '../assets/materials/concrete-n.jpg';
import concreteRoughnessUrl from '../assets/materials/concrete-r.jpg';
import grassUrl from '../assets/materials/grass-c.jpg';
import grassNormalUrl from '../assets/materials/grass-n.jpg';
import paversUrl from '../assets/materials/pavers-c.jpg';
import paversNormalUrl from '../assets/materials/pavers-n.jpg';
import paversRoughnessUrl from '../assets/materials/pavers-r.jpg';
import stoneUrl from '../assets/materials/cut-stone-c.jpg';
import stoneNormalUrl from '../assets/materials/cut-stone-n.jpg';

export async function loadSurfaces() {
  const loader = new THREE.TextureLoader();
  const sources = {
    facade: [facadeUrl, true, false],
    windows: [windowsUrl, true, false],
    sprig: [sprigUrl, true, false],
    wood: [woodUrl, true, true],
    woodNormal: [woodNormalUrl, false, true],
    woodRoughness: [woodRoughnessUrl, false, true],
    tile: [tileUrl, true, true],
    tileNormal: [tileNormalUrl, false, true],
    tileRoughness: [tileRoughnessUrl, false, true],
    concrete: [concreteUrl, true, true],
    concreteNormal: [concreteNormalUrl, false, true],
    concreteRoughness: [concreteRoughnessUrl, false, true],
    grass: [grassUrl, true, true],
    grassNormal: [grassNormalUrl, false, true],
    pavers: [paversUrl, true, true],
    paversNormal: [paversNormalUrl, false, true],
    paversRoughness: [paversRoughnessUrl, false, true],
    stone: [stoneUrl, true, true],
    stoneNormal: [stoneNormalUrl, false, true],
  };
  const maps = await Promise.all(Object.entries(sources).map(async ([name, [uri, color, wraps]]) => {
    const map = await loader.loadAsync(uri);
    map.name = name;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    if (wraps) map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 8;
    return [name, map];
  }));
  return Object.fromEntries(maps);
}
