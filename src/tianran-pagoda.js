import * as THREE from 'three';
import {batchStatic, beam, box, cylinder, footprintTop, grid, group, mesh, orb, texture, tube} from './geometry.js';
import {plantLandmarkTrees} from './avenue-gardens.js';

const sideAngle = Math.PI / 4;
const apothem = Math.cos(sideAngle / 2);

function brickwork(map) {
  // Each storey is lit from its own sill. The separate UV set keeps the light
  // pattern one bay wide while the brick courses remain at the same metre scale.
  const wash = texture(160, 128, (ctx, w, h) => {
    const pixels = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = (x + .5) / w, v = 1 - (y + .5) / h;
      const beams = [.10, .83].reduce((sum, lamp) =>
        sum + Math.exp(-((u - lamp) ** 2) / (.007 + .036 * v)), 0);
      const light = .36 + .40 * Math.exp(-v * 4.5) + (.06 + .44 * (1-v)**1.5)*beams + .17*Math.exp((v-1)*9);
      const offset = (y * w + x) * 4;
      pixels.data.set([255 * light, 246 * light, 230 * light, 255], offset);
    }
    ctx.putImageData(pixels, 0, 0);
  });
  wash.channel = 1;
  const stone = new THREE.MeshStandardMaterial({name:'天然塔实拍旧砖与逐层投光', color:'#efede1', map,
    bumpMap:map, bumpScale:.018, roughness:.94, emissive:'#ffd6a7', emissiveMap:wash});
  stone.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\n totalEmissiveRadiance *= .20 + 1.72 * diffuseColor.rgb;');
  };
  return stone;
}

function arch(width, height) {
  const r = width / 2;
  const points = [[-r, 0]];
  for (let i = 0; i <= 16; i++) {
    const angle = Math.PI * (1 - i / 16);
    points.push([r * Math.cos(angle), height - r + r * Math.sin(angle)]);
  }
  points.push([r, 0]);
  return points;
}

// Pixel landmarks in the upright 500 × 889 west-door photograph. The three
// outlines correspond to different depths, so the vault keeps its parallax.
const photoUV=(x,y)=>[(384+x)/884,1-y/889];
function portalOutline(index,edge) {
  const [bottomLeft,bottomRight,floor,spring,radius,rise]=edge;
  if(index===0)return [bottomLeft,floor];
  if(index===18)return [bottomRight,floor];
  const a=Math.PI*(1-(index-1)/16);
  return [255+radius*Math.cos(a),spring-rise*Math.sin(a)];
}
const frontEdge=[93,428,724,173,131,97], rearEdge=[131,377,683,246,105,82], rimEdge=[39,482,733,172,201,163];

function masonryFace(face, materials, radius, height, opening, entry, courseOffset) {
  const half = radius * Math.sin(sideAngle / 2), halfTop = (radius - .19) * Math.sin(sideAngle / 2);
  const front = y => (radius - .19 * y / height) * apothem;
  const wall = new THREE.Shape().moveTo(-half, 0).lineTo(half, 0)
    .lineTo(halfTop, height).lineTo(-halfTop, height).closePath();
  const sill = .085;
  if (opening) {
    const cut = new THREE.Path(opening.map(([x, y]) => new THREE.Vector2(x, y + sill)));
    cut.closePath();
    wall.holes.push(cut);
  }
  const geometry = new THREE.ShapeGeometry(wall);
  const pos = geometry.attributes.position, uv = geometry.attributes.uv, lightUV = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    pos.setZ(i, front(y));
    uv.setXY(i, (x + half) / 1.83 + courseOffset, y / 1.70);
    lightUV.push(.5 + x / (2 * half), y / height);
  }
  geometry.setAttribute('uv1', new THREE.Float32BufferAttribute(lightUV, 2));
  geometry.computeVertexNormals();
  mesh(face, geometry, materials.brick);
  if (!opening) return;

  const depth = entry ? 1.30 : .68;
  const tunnelDepth=entry?depth+.12:depth;
  const tunnel = (u, v) => {
    const [x, y] = opening[Math.round(u * (opening.length - 1))];
    return [x*(entry?1-.09*v:1), sill + y, front(y + sill) - v * tunnelDepth];
  };
  const photoStrip=(a,b)=>({texture:(_,u,v)=>{
    const i=Math.round(u*(opening.length-1)),p=portalOutline(i,a),q=portalOutline(i,b);
    return photoUV(THREE.MathUtils.lerp(p[0],q[0],v),THREE.MathUtils.lerp(p[1],q[1],v));
  }});
  grid(face, entry ? materials.portal : materials.reveal, opening.length - 1, 1, tunnel,
    entry?photoStrip(frontEdge,rearEdge):undefined);
  // The photographed lunette ends at the tablet. A separate semicircle keeps
  // its projection from interpolating into the lettering on the lower door.
  const rearOutline=entry?opening.slice(1,-1):opening;
  const back = new THREE.Shape(rearOutline.map(([x, y]) => new THREE.Vector2(x, y)));
  const rear=new THREE.ShapeGeometry(back), rp=rear.attributes.position;
  for (let i=0;i<rp.count;i++) {
    const x=rp.getX(i),y=rp.getY(i);
    rp.setXYZ(i,entry?x*.91:x,y,front(y+sill)-tunnelDepth);
    if(entry) {
      const spring=opening[1][1],rise=opening[9][1]-spring;
      const row=y<spring?THREE.MathUtils.lerp(683,246,y/spring):246-(y-spring)*82/rise;
      rear.attributes.uv.setXY(i,...photoUV(255+105*x/(-opening[0][0]),row));
    }
  }
  rear.computeVertexNormals();
  mesh(face,rear,entry ? materials.portal : materials.recess,0,sill,0);
  box(face, materials.reveal, 0, sill - .025, front(0) - depth * .5, -2 * opening[0][0], .065, depth);
  if (entry) {
    const outer = arch(-2 * opening[0][0] + .94, opening[9][1] + .43);
    grid(face, materials.portal, opening.length - 1, 1, (u, v) => {
      const i = Math.round(u * (opening.length - 1));
      const x = THREE.MathUtils.lerp(opening[i][0], outer[i][0], v);
      const y = sill + THREE.MathUtils.lerp(opening[i][1], outer[i][1], v);
      return [x, y, front(y) + .023];
    },photoStrip(frontEdge,rimEdge));
    // The dark inscribed tablet, carved surround and red doors sit at the back
    // of the pale vault. UVs refer to the rectified 2016 photograph.
    const panelWidth = -opening[0][0]*2*.91, panelHeight = opening[1][1];
    const inset = .11;
    const panel = (u0,v0,u1,v1,recess=0) => grid(face,materials.portal,1,1,(u,v)=>{
      const px=THREE.MathUtils.lerp(u0,u1,u), py=THREE.MathUtils.lerp(v0,v1,v);
      const y=sill+py*panelHeight;
      return [(px-.5)*panelWidth,y,front(y)-depth-recess+.006];
    },{texture:(_,u,v)=>[THREE.MathUtils.lerp(u0,u1,u)*384/884,THREE.MathUtils.lerp(v0,v1,v)]});
    const left=.148,right=.848,bottom=.11,lintel=.672;
    panel(0,lintel,1,1); panel(0,0,1,bottom);
    panel(0,bottom,left,lintel); panel(right,bottom,1,lintel);
    panel(left,bottom,right,lintel,inset);
    for(const u of [left,right]) grid(face,materials.reveal,1,1,(t,v)=>{
      const y=sill+panelHeight*THREE.MathUtils.lerp(bottom,lintel,v);
      return [(u-.5)*panelWidth,y,front(y)-depth-inset*t];
    });
    for(const v of [bottom,lintel]) grid(face,materials.reveal,1,1,(u,t)=>{
      const y=sill+panelHeight*v;
      return [(THREE.MathUtils.lerp(left,right,u)-.5)*panelWidth,y,front(y)-depth-inset*t];
    });
  } else {
    const r=-opening[0][0], rise=opening[9][1], backZ=front(0)-depth+.10;
    for(const fraction of [-.68,-.34,0,.34,.68]) {
      const h=rise-r+r*Math.sqrt(1-fraction*fraction);
      box(face,materials.iron,r*fraction,sill+h*.5,backZ,.032,h,.035);
    }
    box(face,materials.iron,0,sill+rise*.42,backZ+.02,2*r,.043,.039);
  }
}

function court(tower, m, park) {
  // The river-facing sides of the terrace break at an angle on the overhead image.
  const rim = [[-21,-15],[21,-15],[25,-3],[12.5,16.8],[-12.5,16.8],[-22,7]];
  footprintTop(tower,[[-28,-28],[-19,-28],[-16,-15],[22,-15],[29,-6],[39,1],[44,3],[45,11],
    [34,11],[26,15],[21,23],[14,28],[7,29],[-2,24],[-13,23],[-22,16],[-27,1]],.055,m.pavers);
  footprintTop(tower, rim, .40, m.stone);
  for (let i = 0; i < rim.length; i++) {
    const [ax,az] = rim[i], [bx,bz] = rim[(i + 1) % rim.length];
    grid(tower,m.lime,1,1,(u,v)=>[THREE.MathUtils.lerp(ax,bx,u),.4-v*.53,THREE.MathUtils.lerp(az,bz,u)]);
  }
  const rail = (a,b) => {
    const length = Math.hypot(b[0]-a[0],b[1]-a[1]), spans = Math.round(length/2.5);
    const side = group(tower,'沿江石栏');
    side.position.set(a[0],.39,a[1]);
    side.rotation.y = -Math.atan2(b[1]-a[1],b[0]-a[0]);
    const step = length/spans;
    for (let i=0; i<=spans; i++) {
      box(side,m.lime,i*step,.62,0,.25,1.24,.25);
      if (i === spans) continue;
      box(side,m.stone,(i+.5)*step,.38,0,step-.20,.39,.16);
      box(side,m.lime,(i+.5)*step,.89,0,step-.15,.14,.19);
    }
  };
  for (const i of [2,3,4]) rail(rim[i],rim[i+1]);
  // The trees flank the river walk and grow behind the tower enclosure.
  plantLandmarkTrees(tower,park,[[-29,11,8.2],[-34,24,5.4],[-27,-12,6.4],[-17,-23,7.6],
    [14,-24,8.5],[26,-15,6.8],[37,2,5.1]],9612);
}

export function buildTianranPagoda(site, m, mat, park, maps) {
  m.brick = brickwork(maps.pagodaBrick);
  m.cornice = mat('天然塔浅石束腰', '#c9c0aa', {surface:'concrete', emissive:'#ffe0b4'});
  m.reveal = mat('塔门石券内壁','#d0c4ad',{roughness:.92,side:THREE.DoubleSide});
  m.portal = mat('天然塔临江石门额与朱红门扇','#f1ece0',{roughness:.90,side:THREE.DoubleSide,map:maps.pagodaPortal,
    emissive:'#ffe0ae',emissiveMap:maps.pagodaPortal});
  const iron = m.iron = mat('天然塔悬链与窗栅','#48423a',{roughness:.75,metalness:.28});
  const carving=mat('塔基角龛灰石浮雕','#aaa59a',{surface:'concrete',emissive:'#c3b69c',emissiveIntensity:.21});
  const nicheStone=mat('塔基角龛石壁','#81796a',{roughness:.96,emissive:'#b5a589',emissiveIntensity:.15});
  const bracket = mat('塔檐深灰砖斗拱','#766c5b',{surface:'ashlar'});
  court(site,m,park);
  const tower=group(site,'西向券门与七层塔身');
  tower.rotation.y=-sideAngle;
  function oct(material, y, top, bottom, h) {
    cylinder(tower,material,0,y,0,top,bottom,h,8).rotation.y = Math.PI / 8;
  }
  // The west door cuts through the grey plinth down to the landing.
  for(let side=0;side<8;side++) {
    const foot=group(tower,'台座石面');foot.rotation.y=side*sideAngle;
    for(const [y0,y1,r0,r1,lowRow,highRow] of [[.39,.86,7.22,7.14,686,614],[.86,1.74,7.14,7.03,614,499],[1.74,2.57,7.03,7.00,499,397]]) {
      const half=r=>r*Math.sin(sideAngle/2);
      for(const [left,right] of (side===0?[[-1,-.416],[.416,1]]:[[-1,1]])) {
        grid(foot,m.portal,4,1,(u,v)=>{
          const r=THREE.MathUtils.lerp(r0,r1,v);
          return [THREE.MathUtils.lerp(left,right,u)*half(r),THREE.MathUtils.lerp(y0,y1,v),r*apothem];
        },{texture:(_,u,v)=>photoUV(6+40*(1-Math.abs((u*4)%2-1)),THREE.MathUtils.lerp(lowRow,highRow,v))});
      }
    }
  }
  for(const [z,y,lip,back] of [[7.27,.55,822,794],[6.89,.70,789,766],[6.49,.85,753,723]]) {
    box(tower,m.lime,0,(y+.39)/2,z,2.19,y-.39,.46);
    grid(tower,m.portal,1,1,(u,v)=>[(u-.5)*2.19,y+.003,z+.23-.46*v],
      {texture:(_,u,v)=>photoUV(THREE.MathUtils.lerp(73,422,u),THREE.MathUtils.lerp(lip,back,v))});
  }
  let base = 1.74;
  const levels = [7.35,6.38,5.78,5.28,4.83,4.32,3.54];
  for (const [i, h] of levels.entries()) {
    const radius = 7.0 - i * .58, wallHeight = h - .82, top = base + h;
    oct(m.cornice,top-.94,radius+.03,radius-.22,.38);
    oct(bracket,top-.90,radius+.065,radius+.045,.055);
    oct(m.cornice,top-.73,radius+.15,radius+.02,.14);
    oct(m.stone,top-.65,radius+.23,radius+.13,.10);
    oct(bracket,top-.45,radius+.17,radius-.04,.40);
    oct(m.cornice,top-.22,radius+.60,radius+.40,.11);
    oct(m.tile,top-.08,radius+.32,radius+.62,.17);
    const opening = arch(i ? 1.30 - .049*i : 2.17, i ? 2.10 - .058*i : 3.87);
    for (let side=0; side<8; side++) {
      const face = group(tower,'八角塔壁');
      const entry=i===0&&side===0;
      const drop=entry ? .97 : 0;
      face.position.y = base-drop;
      face.rotation.y = side * sideAngle;
      const open = i === 0 ? side === 0 : side % 2 === (i === 1 ? 0 : i % 2);
      masonryFace(face,m,radius,wallHeight+drop,open ? opening : null,entry,side*.37+i*.23);
      const trimFace=group(face,'砖檐');trimFace.position.y=drop;
      const half = radius * Math.sin(sideAngle/2), front = radius * apothem;
      const bays = Math.round(2*half/.53);
      for (let j=0; j<bays; j++) {
        const x = (2*(j+.5)/bays-1)*half;
        beam(trimFace,bracket,[x-.07,h-.68,front+.07],[x+.07,h-.29,front+.45],.21,.25);
        box(trimFace,m.stone,x,h-.30,front+.38,.34,.092,.32);
      }
      if (i === 1) for (const sign of [-1,1]) {
        box(face,m.recess,sign*half*.55,1.27,front-.009,.22,.31,.07);
      }
      if (i > 0) for (let span=0; span<3; span++) {
        const points = Array.from({length:7},(_,j)=>{
          const t=j/6;
          return [half*((span+t)*2/3-1),1.03-i*.044-.32*4*t*(1-t),front+.02];
        });
        tube(face,iron,points,.032);
      }
      if (side % 2 === 0) cylinder(trimFace,m.copper,half*.95,h-.54,front+.40,.042,.10,.23,8);
    }
    base += h;
  }
  const cap = [[3.48,0],[3.32,.25],[2.85,.54],[2.18,.80],[1.40,1.01],[.53,1.13]];
  const turned = (profile,material) => mesh(tower,new THREE.LatheGeometry(
    profile.map(([r,y])=>new THREE.Vector2(r,y)),32),material,0,base,0);
  turned(cap,m.stone);
  turned([[.55,1.11],[.61,1.28],[.43,1.47],[.39,1.61],[.52,1.84],[.46,2.16],
    [.20,2.46],[.17,2.53],[.63,2.61],[.64,2.68],[.17,2.73],[.43,2.84],[.42,3.11],
    [.18,3.34],[.13,3.58],[.025,4.13]],m.copper);
  for (let i=0; i<8; i++) {
    const a=(i+.5)*sideAngle, dx=Math.sin(a), dz=Math.cos(a);
    cylinder(tower,iron,dx*.60,base+2.53,dz*.60,.022,.022,.18,5);
    cylinder(tower,m.copper,dx*.60,base+2.37,dz*.60,.047,.10,.17,8);
    tube(tower,iron,[[dx*.17,base+3.32,dz*.17],[dx*1.7,base+1.27,dz*1.7],
      [dx*3.48,base+.03,dz*3.48]],.039);
    const niche = group(tower,'塔基角龛');
    niche.rotation.y=a;
    const outline = arch(.95,.99).map(([x,y])=>new THREE.Vector2(x,y));
    mesh(niche,new THREE.ShapeGeometry(new THREE.Shape(outline)),nicheStone,0,.65,7.10);
    // Only the features shared by the three photographed corner carvings:
    // worn stone, bent knees and arms raised under the curved lintel.
    orb(niche,carving,0,1.02,7.15,.17,.23,.12);
    orb(niche,carving,0,1.26,7.15,.105,.13,.10);
    for(const sign of [-1,1]) {
      const limb=points=>points.map(([x,y,z])=>[sign*x,y,z]);
      tube(niche,carving,limb([[.11,1.17,7.14],[.20,1.26,7.13],[.22,1.39,7.12],[.18,1.46,7.11]]),.063,8);
      tube(niche,carving,limb([[.09,.89,7.16],[.18,.84,7.22],[.17,.74,7.18],[.19,.68,7.21]]),.078,8);
    }
    cylinder(tower,m.stone,dx*8.8,.50,dz*8.8,.20,.27,.19,12);
    orb(tower,m.glow,dx*8.8,.61,dz*8.8,.15,.05,.15);
  }
  batchStatic(site);
}
