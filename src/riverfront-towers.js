import * as THREE from 'three';
import { batchStatic, box, footprintTop, group, mesh, randomFrom } from './geometry.js';
import { facadeMaterials, roomUV } from './facade-materials.js';

const fullUV = [0, 0, 1, 1];
const bankSite = [-93, -176]; // OSM way 968026042
const sharedPodium = [[-7.8,-68.1],[10.9,-99.1],[66.5,-66.8],[53.4,-40.8],[38.4,-43.9],[18.9,-50.1]];

// Center and rotation follow the blocks on the map. Storey counts and setbacks
// are estimated from the river view and the oblique aerial view of Zhenjiang Pavilion.
const towers = [
  {site:[-178,-245], size:[22,23], yaw:-.57, floors:12, type:'brick'},
  {site:[-128,-237], size:[36,22], yaw:-.73, floors:16, type:'stone', step:3},
  {site:[-58,-206], size:[35,30], yaw:-.64, floors:21, type:'stone', step:3, lit:true},
  {site:[-30,-115], size:[31,27], yaw:-.63, floors:30, type:'terrace', step:2, lit:true},
  {site:[15,-74], size:[31,22], yaw:-.47, floors:28, type:'terrace', step:3, abovePodium:true},
  {site:[46,-64], size:[33,23], yaw:-.42, floors:15, type:'glass', step:4, abovePodium:true, lit:true},
  {site:[55,-124], size:[28,23], yaw:-.47, floors:27, type:'vertical', step:1},
  {site:[81,-239], size:[31,27], yaw:-.67, floors:24, type:'brick', step:2},
  {site:[112,-277], size:[30,27], yaw:-.68, floors:28, type:'vertical'},
  {site:[115,-113], size:[31,23], yaw:-.25, floors:24, type:'stone', step:3, lit:true},
  {site:[159,-156], size:[32,18], yaw:-.30, floors:33, type:'vertical', step:2},
  {site:[175,-88], size:[28,18], yaw:.40, floors:16, type:'terrace'},
  {site:[198,-148], size:[25,20], yaw:-.04, floors:29, type:'vertical', step:3},
  {site:[223,-197], size:[27,23], yaw:-.24, floors:26, type:'brick'},
  {site:[253,-106], size:[18,20], yaw:-.35, floors:11, type:'brick'},
];

const profiles = {
  terrace: {height:3.05,bay:5.55,pier:.38,depth:.78,projection:.94,wall:'terracotta',occupied:.22,
    outline:[[-.5,-.5],[.5,-.5],[.5,.39],[.39,.5],[.12,.5],[.12,.38],[-.10,.38],[-.10,.50],[-.5,.50]]},
  brick: {height:3.03,bay:4.5,pier:.70,depth:.35,projection:.50,wall:'brick',occupied:.25,
    outline:[[-.5,-.5],[.5,-.5],[.5,.44],[.31,.44],[.31,.5],[-.5,.5]]},
  vertical: {height:3.16,bay:4.45,pier:.78,depth:.56,projection:.45,wall:'plaster',occupied:.21,
    outline:[[-.5,-.5],[.5,-.5],[.5,.41],[.30,.41],[.30,.5],[-.22,.5],[-.22,.40],[-.5,.40]]},
  stone: {height:3.83,bay:3.45,pier:.74,depth:.28,projection:.18,wall:'sandstone',occupied:.17,
    outline:[[-.5,-.5],[.5,-.5],[.5,.39],[.37,.5],[-.38,.5],[-.5,.39]]},
  glass: {height:3.73,bay:3.60,pier:.11,depth:.12,projection:.32,wall:'graphite',occupied:.15,
    outline:[[-.5,-.5],[.5,-.5],[.5,.33],[.38,.5],[-.38,.5],[-.5,.33]]},
};

export function replacesFootprint(x, z) {
  if (Math.hypot((x-bankSite[0])/35,(z-bankSite[1])/16) < 1) return true;
  if (Math.hypot((x-29)/22,(z+62)/16) < 1) return true;
  return towers.some(({site:[tx,tz],size:[w,d]})=>Math.hypot((x-tx)/(.67*w),(z-tz)/(.68*d))<1);
}

function footprint([x,z], [width,depth], yaw) {
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  return (u,v) => [x + u*width*cos + v*depth*sin, z - u*width*sin + v*depth*cos];
}

function walls(outline) {
  return outline.map(([x,z], i) => {
    const [x1,z1] = outline[(i+1)%outline.length];
    const length = Math.hypot(x1-x,z1-z);
    const dx = (x1-x)/length, dz = (z1-z)/length;
    return {length, riverFacing:-dx > .35,
      point:(along,y,offset) => [x+dx*along+dz*offset,y,z+dz*along-dx*offset]};
  });
}

function facadeMesh(parent) {
  const batches = new Map();

  function quad(material, a, b, c, d, [u0,v0,u1,v1]=fullUV) {
    if (!batches.has(material)) batches.set(material,{positions:[], indices:[], uv:[]});
    const {positions,indices,uv} = batches.get(material);
    const first = positions.length/3;
    positions.push(...a,...b,...c,...d);
    uv.push(u0,v0,u1,v0,u1,v1,u0,v1);
    indices.push(first,first+2,first+1,first,first+3,first+2);
  }

  function panel(face, material, left, bottom, right, top, offset=0, uv) {
    const p = face.point;
    quad(material,p(left,bottom,offset),p(right,bottom,offset),
      p(right,top,offset),p(left,top,offset),uv ?? [left*.42,bottom*.42,right*.42,top*.42]);
  }

  function reveal(face, material, left, bottom, right, top, back, front) {
    const p = face.point;
    quad(material,p(left,bottom,back),p(right,bottom,back),p(right,bottom,front),p(left,bottom,front));
    quad(material,p(left,top,front),p(right,top,front),p(right,top,back),p(left,top,back));
    quad(material,p(left,bottom,back),p(left,bottom,front),p(left,top,front),p(left,top,back));
    quad(material,p(right,bottom,front),p(right,bottom,back),p(right,top,back),p(right,top,front));
  }

  function band(face, material, left, bottom, right, top, back, front, liner=material) {
    panel(face,material,left,bottom,right,top,front);
    reveal(face,liner,left,bottom,right,top,back,front);
  }

  function flush() {
    for (const [material,{positions,indices,uv}] of batches) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      mesh(parent,geometry,material);
    }
  }

  return {quad,panel,band,reveal,flush};
}

function podium(parent, draft, outline, base, height, mats, seed, glazed=false) {
  const random = randomFrom(seed);
  for (const face of walls(outline)) {
    const {length} = face;
    const bays = Math.max(1,Math.round(length/4.4));
    const width = length/bays;
    draft.panel(face,mats.concrete,0,base,length,base+.5);
    draft.band(face,mats.sandstone,0,base+height-1.02,length,base+height,-.26,.16,mats.recess);
    for(let i=0;i<bays;i++) {
      const start = i*width, end = (i+1)*width;
      draft.band(face,mats.sandstone,start,base+.5,start+.45,base+height-1.02,-.31,.07,mats.recess);
      const room = Math.floor(random()*4);
      const occupied = random() < (face.riverFacing ? .42 : .16);
      const atlas = occupied ? 14 : room;
      const mat = glazed || length > 18 ? mats.rooms : mats.graphite;
      draft.panel(face,mat,start+.45,base+.5,end,base+height-1.02,-.30,roomUV(atlas));
      const aboveDoor = base+Math.min(2.95,height-1.1);
      draft.panel(face,mats.metal,start+.45,aboveDoor-.035,end,aboveDoor+.04,-.26);
      draft.panel(face,mats.metal,start+width*.57,base+.5,start+width*.57+.063,base+height-1.02,-.275);
      if (face.riverFacing && occupied) draft.panel(face,mats.amber,start+.72,base+height-.94,end-.22,base+height-.87,.17);
    }
  }
  footprintTop(parent,outline,base+height,mats.roof);
}

function roomFor(random, occupied, office) {
  if (!occupied) return Math.floor(random()*4);
  if (office) return 12+Math.floor(random()*4);
  const choice = random();
  return choice<.62 ? 4+Math.floor(random()*4) : 8+Math.floor(random()*4);
}

function glazing(draft, face, mats, left, right, bottom, top, depth, panes, room) {
  for(let i=0;i<panes;i++) {
    const a = THREE.MathUtils.lerp(left,right,i/panes);
    const b = THREE.MathUtils.lerp(left,right,(i+1)/panes);
    draft.panel(face,mats.rooms,a,bottom,b-.053,top,depth,roomUV(room,i/panes,(i+1)/panes));
    draft.panel(face,mats.metal,b-.054,bottom,b,top,depth+.018);
  }
  draft.panel(face,mats.metal,left,bottom-.054,right,bottom+.025,depth+.021);
  draft.panel(face,mats.metal,left,top-.035,right,top+.045,depth+.022);
}

function balcony(draft, face, mats, left, right, y, depth, projection, glazed, slab) {
  draft.band(face,slab,left,y-.19,right,y+.02,depth,projection,mats.recess);
  draft.panel(face,glazed?mats.balustrade:mats.rail,left+.06,y+.16,right-.06,y+(glazed?.98:.26),projection-.08);
  draft.panel(face,mats.rail,left+.06,y+.99,right-.06,y+1.058,projection-.06);
  const posts = Math.max(2,Math.round((right-left)/1.17));
  for(let i=0;i<=posts;i++) {
    const at = THREE.MathUtils.lerp(left+.05,right-.10,i/posts);
    draft.panel(face,mats.rail,at,y+.10,at+.054,y+1.03,projection-.065);
  }
  const p = face.point;
  draft.quad(mats.balustrade,p(left,y+.18,depth+.12),p(left,y+.18,projection-.07),
    p(left,y+.98,projection-.07),p(left,y+.98,depth+.12));
  draft.quad(mats.balustrade,p(right,y+.18,projection-.07),p(right,y+.18,depth+.12),
    p(right,y+.98,depth+.12),p(right,y+.98,projection-.07));
}

function towerWalls(draft, outline, base, floors, type, mats, seed, lit) {
  const profile = profiles[type];
  const {height,bay,pier,depth,projection,occupied} = profile;
  const wall = mats[profile.wall];
  const top = base + height*floors;
  const office = type==='glass' || type==='stone';
  const floorRandom = randomFrom(seed);
  const attendance = Array.from({length:floors},()=>floorRandom());
  for (const [side,face] of walls(outline).entries()) {
    const {length,riverFacing} = face;
    const random = randomFrom(seed + side*461);
    if (length < 2.3) {
      draft.panel(face,wall,0,base,length,top);
      continue;
    }
    const count = Math.max(1,Math.round(length/(riverFacing ? bay : bay*.84)));
    const width = length/count;
    const rib = Math.min(pier,width*.24);
    const posts = type==='glass'?mats.silver:wall;
    const returnDepth = depth+.014;
    for(let i=0;i<=count;i++) {
      const x = i*width;
      const first = Math.max(0,x-rib*.5), last = Math.min(length,x+rib*.5);
      const warmRib = lit && riverFacing && type==='stone' && i%3!==1;
      draft.band(face,warmRib?mats.stoneGlow:posts,first,base,last,top,-returnDepth,type==='glass'?.10:.17,mats.recess);
    }

    for(let floor=0;floor<floors;floor++) {
      const y = base + height*floor;
      const skyLobby = office && floor>1 && floor%10===0;
      const balconyFloor = !office && (riverFacing || (type==='terrace' && side%2===0));
      const bottom = y + (office ? .42 : .35);
      const head = y + height - (skyLobby ? .60 : .43);
      const officeOn = attendance[floor] > .76 && random()>.22;
      const busySide = Math.floor(random()*count);
      if (!balconyFloor) {
        const faceBand = type==='glass' ? mats.graphite : wall;
        const nose = type==='stone' ? .07 : projection*.58;
        draft.band(face,faceBand,0,y-.12,length,bottom,-depth,nose,mats.recess);
        draft.band(face,faceBand,0,head,length,y+height-.12,-depth,type==='glass'?.035:.055,mats.recess);
        if (lit && riverFacing && type==='glass' && floor%5!==1) {
          const lamp = floor%5===0?mats.cyan:mats.cool;
          draft.panel(face,lamp,.15,y+.115,length-.17,y+.198,nose+.025);
        }
      }

      for(let unit=0;unit<count;unit++) {
        const start = unit*width+rib*.5, end = (unit+1)*width-rib*.5;
        const variant = random();
        const loggia = balconyFloor && (type==='terrace' || unit%3!==1) && width>2.8;
        const dimFloor = (attendance[floor]-.5)*.22;
        const sameOffice = unit>=busySide && unit<busySide+Math.max(2,Math.ceil(count*.42));
        const on = office ? (officeOn && sameOffice) || random()<occupied*.23 : random()<occupied+dimFloor;
        if (loggia) {
          const first = start + Math.min(.24,(end-start)*.07);
          const last = end - (variant>.72?.51:.19);
          const sill = y+.12;
          const beam = y+height-.28;
          draft.band(face,mats.recess,start,y-.12,end,sill,-depth-.12,-.025);
          draft.band(face,wall,start,beam,end,y+height-.12,-depth,.055,mats.recess);
          draft.reveal(face,mats.recess,start,sill,end,beam,-depth,0);
          if (last<end-.28) draft.panel(face,wall,last,sill,end,beam,-depth+.04);
          if(on && variant<.57) {
            const mullion = first+(last-first)*.43;
            glazing(draft,face,mats,first,mullion,sill+.14,beam-.20,-depth,1,roomFor(random,variant<.32,false));
            glazing(draft,face,mats,mullion,last,sill+.14,beam-.20,-depth,2,roomFor(random,variant>=.32,false));
          } else {
            glazing(draft,face,mats,first,last,sill+.14,beam-.20,-depth,variant>.46?3:2,roomFor(random,on,false));
          }
          const slab = type==='terrace'?mats.warmSlab:mats.concrete;
          balcony(draft,face,mats,first-.09,last+.105,sill,-depth,projection,variant>.24,slab);
          if (variant>.86) draft.band(face,mats.rooftop,last-.42,sill+.17,last-.04,sill+.47,-depth,-depth+.26);
          if (lit && riverFacing && (floor%6===0 || floor===floors-1)) {
            draft.panel(face,mats.amber,first,sill+.014,last,sill+.056,projection+.015);
          }
        } else {
          if (balconyFloor) {
            draft.band(face,wall,start,y-.12,end,bottom,-depth,.06,mats.recess);
            draft.band(face,wall,start,head,end,y+height-.12,-depth,.09,mats.recess);
          }
          const jamb = office ? .055 : Math.min(.28,(end-start)*.16);
          draft.band(face,wall,start,bottom,start+jamb,head,-depth,.03,mats.recess);
          draft.band(face,wall,end-jamb,bottom,end,head,-depth,.03,mats.recess);
          const room = roomFor(random,on,office);
          glazing(draft,face,mats,start+jamb,end-jamb,bottom+.05,head-.05,-depth,office?2:variant>.45?2:1,room);
        }
      }
    }
  }
  return top;
}

function roofDetails(parent, draft, outline, t, y, mats, seed, lit) {
  footprintTop(parent,outline,y,mats.roof);
  for(const face of walls(outline)) {
    const height = .82 + (face.riverFacing ? .17 : 0);
    draft.band(face,mats.coping,0,y,face.length,y+height,-.31,.18);
    draft.band(face,mats.silver,0,y+height-.08,face.length,y+height,-.34,.22);
    if (lit && face.riverFacing && face.length>5) {
      draft.panel(face,mats.amber,.35,y+.55,face.length-.6,y+.65,.187);
    }
  }
  const equipment = [[-.23,-.05,.22,.25,2.6],[.15,-.14,.23,.33,1.75],[-.06,.18,.13,.21,1.16]];
  for (const [i,[u,v,w,d,h]] of equipment.entries()) {
    const at = t(u,v);
    const [x1,z1] = t(u-w/2,v), [x2,z2] = t(u+w/2,v);
    const [x3,z3] = t(u,v-d/2), [x4,z4] = t(u,v+d/2);
    const width = Math.hypot(x2-x1,z2-z1), depth = Math.hypot(x4-x3,z4-z3);
    const yaw = -Math.atan2(z2-z1,x2-x1);
    box(parent,i===0?mats.concrete:mats.rooftop,at[0],y+h/2,at[1],width,h,depth).rotation.y = yaw;
    box(parent,mats.silver,at[0],y+h+.09,at[1],width+.18,.18,depth+.18).rotation.y = yaw;
    if (i===1 && seed%4===0) box(parent,mats.metal,at[0],y+h+1.47,at[1],.055,2.9,.055);
  }
}

function tower(parent, draft, mats, base, config, seed) {
  const {site,size,yaw,floors,type,step=0,lit=false,abovePodium=false} = config;
  const t = footprint(site,size,yaw);
  const outline = profiles[type].outline.map(([x,z])=>t(x,z));
  const lobby = abovePodium ? 0 : type==='stone' ? 5.1 : 3.65;
  if(lobby) podium(parent,draft,outline,base,lobby,mats,seed,type==='glass');
  const y = towerWalls(draft,outline,base+lobby,floors-step,type,mats,seed,lit);
  if (!step) {
    roofDetails(parent,draft,outline,t,y,mats,seed,lit);
    return;
  }
  const upper = (u,v)=>t(u*(type==='terrace'?.76:.86)-.039,v*.82-.056);
  const upperOutline = profiles[type].outline.map(([x,z])=>upper(x,z));
  footprintTop(parent,outline,y,mats.roof);
  for(const face of walls(outline)) {
    draft.band(face,mats.coping,0,y,face.length,y+.69,-.23,.10);
    if (lit && face.riverFacing) draft.panel(face,mats.amber,.20,y+.30,face.length-.2,y+.39,.107);
  }
  const top = towerWalls(draft,upperOutline,y,step,type,mats,seed+113,lit);
  roofDetails(parent,draft,upperOutline,upper,top,mats,seed,lit);
}

function bankTower(parent, draft, mats, base) {
  const t = footprint(bankSite,[64,32],.035);
  const cols = 32, floors = 24, course = 4.64, lobby = base+6.1;
  const crown = u => lobby + floors*course + .6 + 7.4*(2*u)**2;
  const front = Array.from({length:cols+1},(_,i)=>{
    const u = -.5+i/cols;
    const v = .429+.062*(2*u)**2;
    return {point:t(u,v), top:crown(u)};
  });
  const behind = [[-.38,-.51],[.36,-.51],[.49,-.25]].map(([u,v])=>({point:t(u,v),top:crown(u)-.3}));
  const corners = [...behind,...front.slice().reverse(),{point:t(-.49,-.21),top:crown(-.49)-.3}];
  const outline = corners.map(({point})=>point);
  const random = randomFrom(25436);
  const officeFloors = Array.from({length:floors},()=>{
    const occupied = random()>.73;
    const start = 1+Math.floor(random()*(cols-6));
    return {occupied,start,end:start+2+Math.floor(random()*4)};
  });
  podium(parent,draft,outline,base,6.1,mats,2935,true);

  for(const [i,face] of walls(outline).entries()) {
    const {length,riverFacing} = face;
    const frontGlass = i>=behind.length && i<behind.length+cols;
    const sideMedia = i===1 || i===2 || i===3+cols;
    const bays = frontGlass?1:Math.max(1,Math.round(length/2.34));
    const width = length/bays;
    const a = corners[i].top, b = corners[(i+1)%outline.length].top;
    const upper = lobby + floors*course;
    draft.quad(mats.graphite,face.point(0,upper,0),face.point(length,upper,0),face.point(length,b,0),face.point(0,a,0));
    draft.quad(mats.silver,face.point(0,a-.23,.04),face.point(length,b-.23,.04),face.point(length,b+.051,.04),face.point(0,a+.051,.04));
    for(let f=0;f<floors;f++) {
      const y = lobby+f*course;
      const edge = y+.54;
      draft.panel(face,mats.graphite,0,y,length,edge);
      draft.panel(face,mats.graphite,0,y+course-.21,length,y+course);
      for(let j=0;j<bays;j++) {
        const col = frontGlass ? i-behind.length : j;
        const office = officeFloors[f];
        const active = office.occupied && col>=office.start && col<office.end;
        const left = j*width+.042, right = (j+1)*width-.055;
        if(active) {
          glazing(draft,face,mats,left,right,edge,y+course-.22,-.036,1,12+(f%4));
        } else {
          const shade = riverFacing ? 1+(Math.floor((col+2*f)/4)%3===0?1:0) : (i+j)%2===0?0:3;
          draft.panel(face,mats.silverGlass[shade],left,edge,right,y+course-.22,-.036);
          if(!frontGlass) draft.panel(face,mats.silver,right,edge,right+.068,y+course-.22,.033);
        }
      }
      if (sideMedia && f%6!==4) {
        draft.panel(face,f%4===0?mats.cyan:mats.cool,.08,y+.31,length-.08,y+.39,.12);
      }
    }
    if(frontGlass) {
      const hue = i%5===2?mats.cyan:i%3===0?mats.glassWash:mats.cool;
      draft.band(face,mats.silver,.02,lobby,.251,a-.17,-.045,.17,mats.graphite);
      draft.panel(face,hue,.043,lobby+1.24,.245,a-.36,.195);
    }
  }
  footprintTop(parent,outline,lobby+floors*course+.08,mats.roof);
  const [x,z] = t(0,-.19);
  box(parent,mats.rooftop,x,lobby+floors*course+.95,z,18,1.65,6.5).rotation.y = .035;
}

export function buildRiverfrontTowers(parent, mat, base) {
  const buildings = group(parent,'镇江阁沿江首排楼群');
  const solids = group(buildings,'裙房与屋面设备');
  const mats = facadeMaterials(mat);
  const draft = facadeMesh(buildings);
  podium(solids,draft,sharedPodium,base,6.2,mats,7203,true);
  bankTower(solids,draft,mats,base);
  towers.forEach((config,i)=>{
    const floor = base+(config.abovePodium?6.2:0);
    tower(solids,draft,mats,floor,config,80+i*3151);
  });
  draft.flush();
  batchStatic(solids);
}
