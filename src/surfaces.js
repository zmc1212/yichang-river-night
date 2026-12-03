import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import facadeUrl from '../assets/materials/facade.webp';
import avenueCoverUrl from '../assets/materials/avenue-cover.png';
import windowsUrl from '../assets/materials/windows.webp';
import interiorsUrl from '../assets/materials/window-interiors.png';
import pagodaBrickUrl from '../assets/materials/tianran-brick-preview.webp';
import pagodaPortalUrl from '../assets/materials/tianran-portal-preview.webp';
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
import revetmentUrl from '../assets/materials/revetment-c.webp';
import revetmentNormalUrl from '../assets/materials/revetment-n.webp';
import revetmentRoughnessUrl from '../assets/materials/revetment-r.webp';
import asphaltUrl from '../assets/materials/asphalt-c.jpg';
import asphaltNormalUrl from '../assets/materials/asphalt-n.jpg';
import asphaltRoughnessUrl from '../assets/materials/asphalt-r.jpg';
import skyUrl from '../assets/materials/sky.hdr';

export async function loadSurfaces(onDecoded=()=>{}) {
  const loader = new THREE.TextureLoader();
  const sources = {
    facade: [facadeUrl, true, false],
    avenueCover: [avenueCoverUrl, false, false],
    windows: [windowsUrl, true, false],
    interiors: [interiorsUrl, false, false],
    pagodaBrick: [pagodaBrickUrl, true, true],
    pagodaPortal: [pagodaPortalUrl, true, false],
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
    revetment: [revetmentUrl, true, true],
    revetmentNormal: [revetmentNormalUrl, false, true],
    revetmentRoughness: [revetmentRoughnessUrl, false, true],
    asphalt: [asphaltUrl, true, true],
    asphaltNormal: [asphaltNormalUrl, false, true],
    asphaltRoughness: [asphaltRoughnessUrl, false, true],
  };
  const total=Object.keys(sources).length+1;
  let decoded=0;
  const complete=pair=>{ onDecoded(++decoded,total); return pair; };
  const textures = Object.entries(sources).map(async ([name, [uri, color, wraps]]) => {
    const map = await loader.loadAsync(uri);
    map.name = name;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    if (wraps) map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 8;
    return complete([name, map]);
  });
  const sky = new RGBELoader().loadAsync(skyUrl).then(map=>{
    map.wrapS=THREE.RepeatWrapping;
    return complete(['sky',map]);
  });
  const maps=await Promise.all([...textures,sky]);
  return Object.fromEntries(maps);
}
