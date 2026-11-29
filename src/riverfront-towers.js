import * as THREE from 'three';
import { batchStatic, box, footprintTop, group, mesh, randomFrom } from './geometry.js';
import { facadeMaterials, roomUV } from './facade-materials.js';
import { buildStJamesChurch } from './riverfront-church.js';
import { towers } from './riverfront-layout.js';
import { buildRiverfrontStreets } from './riverfront-streets.js';

const fullUV = [0, 0, 1, 1];
const bankSite = [-93, -176.4];
const sharedPodium = [[-7.8,-68.1],[10.9,-99.1],[66.5,-66.8],[53.4,-40.8],[38.4,-43.9],[18.9,-50.1]];

const profiles = {
  corner: {height:3.32,bay:4.12,pier:.56,depth:.64,projection:.26,wall:'blueGrey',
    slab:'porcelain',frame:'windowAluminum',occupied:.20},
  longbank: {height:3.14,bay:4.25,pier:.44,depth:.51,projection:.31,wall:'porcelain',
    slab:'porcelain',frame:'windowAluminum',occupied:.25,
    outline:[[-.50,-.49],[.48,-.49],[.50,.34],[.40,.44],[.25,.51],[-.35,.50],[-.5,.36]]},
  curved: {height:3.44,bay:3.04,pier:.28,depth:.22,projection:.27,wall:'blueGrey',
    slab:'porcelain',frame:'silver',occupied:.19,office:true,
    outline:[[-.50,-.5],[.48,-.5],[.53,.24],[.49,.36],[.39,.45],[.22,.51],[-.18,.51],[-.34,.46],[-.46,.36],[-.51,.23]]},
  deco: {height:3.08,bay:4.18,pier:.86,depth:.76,projection:.19,wall:'champagne',alternate:'sandstone',
    slab:'warmSlab',frame:'metal',occupied:.22,
    outline:[[-.5,-.50],[.5,-.50],[.5,.39],[.32,.39],[.32,.50],[-.25,.50],[-.25,.43],[-.50,.43]]},
  white: {height:3.15,bay:3.66,pier:.70,depth:.48,projection:.53,wall:'plaster',alternate:'linen',
    slab:'porcelain',frame:'windowAluminum',occupied:.23,
    outline:[[-.48,-.50],[.47,-.50],[.50,.32],[.44,.43],[.29,.51],[-.31,.51],[-.46,.42],[-.50,.32]]},
};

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
      const mat = glazed || length > 18 ? (occupied?mats.rooms:mats.unlit) : mats.graphite;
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

function glazing(draft, face, mats, left, right, bottom, top, depth, panes, room, frame=mats.metal) {
  for(let i=0;i<panes;i++) {
    const a = THREE.MathUtils.lerp(left,right,i/panes);
    const b = THREE.MathUtils.lerp(left,right,(i+1)/panes);
    draft.panel(face,room>=4?mats.rooms:mats.unlit,a,bottom,b-.046,top,depth,roomUV(room,i/panes,(i+1)/panes));
    draft.panel(face,frame,b-.048,bottom,b,top,depth+.018);
  }
  draft.panel(face,frame,left,bottom-.054,right,bottom+.025,depth+.021);
  draft.panel(face,frame,left,top-.035,right,top+.045,depth+.022);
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

function towerWalls(draft, outline, base, floors, type, mats, seed, lit, tone) {
  const profile = profiles[type];
  const {height,bay,pier,depth,projection,occupied} = profile;
  const wall = mats[tone && profile.alternate ? profile.alternate : profile.wall];
  const slab = mats[profile.slab];
  const frame = mats[profile.frame];
  const top = base + height*floors;
  const office = profile.office;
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
    const returnDepth = depth+.014;
    for(let i=0;i<=count;i++) {
      const x = i*width;
      const first = Math.max(0,x-rib*.5), last = Math.min(length,x+rib*.5);
      const roseBand=type==='white' && riverFacing && tone && i>0 && i<count && i%3===1;
      const post = type==='curved' ? mats.silver : roseBand ? mats.rose : wall;
      draft.band(face,post,first,base,last,top,-returnDepth,type==='deco'?.16:.09,mats.recess);
      if(type==='corner' && riverFacing && i>0 && i<count){
        draft.panel(face,frame,x-.045,base+.40,x+.045,top-.51,.112);
      }
      if(type==='corner' && riverFacing && (i===1 || i===count-1)) {
        for(let f=1;f<floors-1;f+=2) {
          const y=base+f*height+.89;
          draft.panel(face,mats.amber,x-.055,y,x+.055,y+.145,.111);
        }
      }
    }

    for(let floor=0;floor<floors;floor++) {
      const y = base + height*floor;
      const skyLobby = office && floor>1 && floor%10===0;
      const balconyFloor = !office && (riverFacing || (type==='longbank' && side%2===0));
      const bottom = y + (office ? .42 : .35);
      const head = y + height - (skyLobby ? .60 : .43);
      const officeOn = attendance[floor] > .76 && random()>.22;
      const busySide = Math.floor(random()*count);
      if (!balconyFloor) {
        const nose = projection*.61;
        draft.band(face,slab,0,y-.12,length,bottom,-depth,nose,mats.recess);
        draft.band(face,wall,0,head,length,y+height-.12,-depth,.055,mats.recess);
        if (lit && riverFacing && type==='curved' && floor%5!==1) {
          const lamp = floor%5===0?mats.cyan:mats.cool;
          draft.panel(face,lamp,.09,y+.043,length-.10,y+.118,nose+.015);
        }
      }

      for(let unit=0;unit<count;unit++) {
        const start = unit*width+rib*.5, end = (unit+1)*width-rib*.5;
        const variant = random();
        const loggia = balconyFloor && (type==='longbank' || unit%3!==1) && width>2.7;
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
            glazing(draft,face,mats,first,mullion,sill+.14,beam-.20,-depth,1,roomFor(random,variant<.32,false),frame);
            glazing(draft,face,mats,mullion,last,sill+.14,beam-.20,-depth,2,roomFor(random,variant>=.32,false),frame);
          } else {
            glazing(draft,face,mats,first,last,sill+.14,beam-.20,-depth,variant>.46?3:2,roomFor(random,on,false),frame);
          }
          if(type==='longbank'){
            draft.panel(face,slab,start,y-.18,end,y+.32,projection+.028);
          }
          balcony(draft,face,mats,first-.09,last+.105,sill,-depth,projection,variant>.24,slab);
          if (variant>.86) draft.band(face,mats.rooftop,last-.42,sill+.17,last-.04,sill+.47,-depth,-depth+.26);
          if (lit && riverFacing && type==='corner' && floor%5===2) {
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
          glazing(draft,face,mats,start+jamb,end-jamb,bottom+.05,head-.05,-depth,office?2:variant>.45?2:1,room,frame);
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
  const {site,size,yaw,floors,type,step=0,lit=false,abovePodium=false,tone=0} = config;
  const t = footprint(site,size,yaw);
  const plan = config.outline ?? profiles[type].outline;
  const outline = plan.map(([x,z])=>t(x,z));
  const lobby = abovePodium ? 0 : type==='deco' ? 3.90 : 3.45;
  if(lobby) podium(parent,draft,outline,base,lobby,mats,seed,type==='curved');
  const y = towerWalls(draft,outline,base+lobby,floors-step,type,mats,seed,lit,tone);
  if (!step) {
    roofDetails(parent,draft,outline,t,y,mats,seed,lit);
    return;
  }
  const upper = (u,v)=>t(u*(type==='white'?.73:.86)-.039,v*.81-.064);
  const upperOutline = plan.map(([x,z])=>upper(x,z));
  footprintTop(parent,outline,y,mats.roof);
  for(const face of walls(outline)) {
    draft.band(face,mats.coping,0,y,face.length,y+.69,-.23,.10);
    if (lit && face.riverFacing) draft.panel(face,mats.amber,.20,y+.30,face.length-.2,y+.39,.107);
  }
  const top = towerWalls(draft,upperOutline,y,step,type,mats,seed+113,lit,tone);
  roofDetails(parent,draft,upperOutline,upper,top,mats,seed,lit);
  if(type==='deco'){
    const [x,z]=upper(-.12,.04);
    box(parent,tone?mats.limestone:mats.champagne,x,top+2.42,z,9.3,4.8,5.5).rotation.y=yaw;
    for(const u of [-.36,.29]){
      const [px,pz]=upper(u,.36);
      box(parent,mats.sandstone,px,top+.96,pz,.62,1.92,.61).rotation.y=yaw;
    }
  }
}

function bankTower(parent, draft, mats, base) {
  const cols = 31, floors = 24, course = 4.63, lobby = base+6.45;
  const upper = lobby+floors*course;
  const crown = u => upper+1.24+7.34*(2*u)**2+.65*u;
  const front = Array.from({length:cols+1},(_,i)=>{
    const u = -.5+i/cols;
    const x=THREE.MathUtils.lerp(-115.8,-70.2,u+.5);
    const z=THREE.MathUtils.lerp(-162.86,-164.73,u+.5)-7.10*(1-(2*u)**2);
    return {point:[x,z],top:crown(u)};
  });
  const behind = [
    {point:[-105.3,-190.99],top:upper+3.04},
    {point:[-83.42,-191.8],top:upper+3.55},
    {point:[-58.69,-180.81],top:crown(.50)-.65},
  ];
  const corners = [...behind,...front.slice().reverse(),{point:[-128.1,-178.82],top:crown(-.50)-.62}];
  const outline = corners.map(({point})=>point);
  const random = randomFrom(25436);
  const officeFloors = Array.from({length:floors},()=>{
    const occupied = random()>.73;
    const start = 1+Math.floor(random()*(cols-6));
    return {occupied,start,end:start+2+Math.floor(random()*4)};
  });
  const lobbyOutline = [behind[0].point,behind[1].point,behind[2].point,...front.filter((_,i)=>i%5===0||i===cols).reverse()
    .map(({point:[x,z]})=>[x,z+1.18]),corners.at(-1).point];
  podium(parent,draft,lobbyOutline,base,lobby-base,mats,2935,true);
  const [cx,cz]=bankSite;
  box(parent,mats.limestone,cx,base+2.10,cz+9.31,20.6,.20,5.8).rotation.y=.037;
  box(parent,mats.graphite,cx,base+4.56,cz+9.97,20.4,.56,6.7).rotation.y=.037;
  for(const x of [-8.1,-2.7,2.7,8.1]){
    box(parent,mats.limestone,cx+x,base+2.26,cz+12.6,.77,4.52,.80);
  }

  for(const [i,face] of walls(outline).entries()) {
    const {length,riverFacing} = face;
    const frontGlass = i>=behind.length && i<behind.length+cols;
    const sideMedia = i===2 || i===3+cols;
    const bays = frontGlass?1:Math.max(1,Math.round(length/2.34));
    const width = length/bays;
    const a = corners[i].top, b = corners[(i+1)%outline.length].top;
    draft.quad(mats.graphite,face.point(0,upper,0),face.point(length,upper,0),face.point(length,b,0),face.point(0,a,0));
    draft.quad(mats.silver,face.point(0,a-.31,.04),face.point(length,b-.31,.04),face.point(length,b+.051,.04),face.point(0,a+.051,.04));
    for(let f=0;f<floors;f++) {
      const y = lobby+f*course;
      const edge = y+.33;
      const spandrel = frontGlass ? mats.silverGlass[0] : mats.returnGlass;
      draft.panel(face,spandrel,0,y,length,edge);
      draft.panel(face,spandrel,0,y+course-.128,length,y+course);
      for(let j=0;j<bays;j++) {
        const col = frontGlass ? i-behind.length : j;
        const office = officeFloors[f];
        const active = office.occupied && col>=office.start && col<office.end;
        const left = j*width+.042, right = (j+1)*width-.055;
        if(active) {
          glazing(draft,face,mats,left,right,edge,y+course-.151,-.036,1,12+(f%4));
        } else {
          const shade = random()<.75 ? (f<6?0:f<15?2:1) : (col%4===0?0:3);
          const glass = frontGlass?mats.silverGlass[shade]:mats.returnGlass;
          draft.panel(face,glass,left,edge,right,y+course-.151,-.036);
          if(!frontGlass) draft.panel(face,mats.silver,right,edge,right+.068,y+course-.151,.033);
        }
      }
      if (sideMedia && f%7!==5) {
        draft.panel(face,f%5===0?mats.cyan:mats.cool,.08,y+.33,length-.08,y+.397,.12);
      }
    }
    if(frontGlass) {
      const hue = i%5===2?mats.cyan:i%3===0?mats.glassWash:mats.cool;
      draft.band(face,mats.silver,.026,lobby,.241,a-.27,-.045,.17,mats.graphite);
      draft.panel(face,hue,.043,lobby+1.58,.209,a-.91,.215);
    }
  }
  const roof=new THREE.BufferGeometry();
  const plan=outline.map(([x,z])=>new THREE.Vector2(x,z));
  const indices=THREE.ShapeUtils.triangulateShape(plan,[]).flatMap(([a,b,c])=>[a,c,b]);
  roof.setAttribute('position',new THREE.Float32BufferAttribute(corners.flatMap(({point:[x,z],top})=>[x,top,z]),3));
  roof.setAttribute('uv',new THREE.Float32BufferAttribute(outline.flatMap(([x,z])=>[x*.25,z*.25]),2));
  roof.setIndex(indices);
  roof.computeVertexNormals();
  mesh(parent,roof,mats.roof);
  box(parent,mats.rooftop,cx,upper+3.28,cz-9,16,1.62,5.1).rotation.y=.035;
}

function meianOffice(parent,draft,mats,base) {
  const t=footprint([115.9,-113.3],[27.2,26.8],-.236);
  const plan=(transform)=>[[-.45,-.50],[.5,-.50],[.50,.42],[.38,.5],[-.45,.5]].map(([x,z])=>transform(x,z));
  const outline=plan(t);
  const upper=(x,z)=>t(x*.84-.058,z*.87-.038);
  const crown=plan(upper);
  const course=3.78, lobby=base+4.68, setbackAt=lobby+17*course;
  const roof=setbackAt+4*course;
  podium(parent,draft,outline,base,lobby-base,mats,9310,true);
  footprintTop(parent,outline,setbackAt,mats.roof);
  footprintTop(parent,crown,roof,mats.roof);

  const random=randomFrom(1076764322);
  function floors(shape,start,count) {
    for(const face of walls(shape)){
      const {length,riverFacing}=face;
      const bays=Math.max(1,Math.round(length/3.42));
      const span=length/bays;
      for(let i=0;i<=bays;i++){
        const center=i*span;
        const edge=i===0||i===bays;
        const rib=edge?.49:.37;
        const l=Math.max(0,center-rib);
        const r=Math.min(length,center+rib);
        const sill=start+course*count;
        draft.band(face,riverFacing?mats.stoneGlow:mats.limestone,l,start,r,sill,-.48,.17,mats.sandstone);
        if(riverFacing && !edge && count>4){
          draft.panel(face,mats.warmLine,center-.052,start+.81,center+.047,sill-.24,.199);
        }
      }
      for(let f=0;f<count;f++){
        const level=start+f*course;
        const active=random()<.27;
        const strongBay=Math.floor(random()*bays);
        const beam=level+course-(f===count-1?.79:.51);
        draft.band(face,mats.sandstone,0,level-.04,length,level+.56,-.40,.049);
        draft.band(face,mats.limestone,0,beam,length,level+course-.041,-.46,.088);
        if(riverFacing && (f===0 || f===count-1)){
          draft.panel(face,mats.amber,.14,level+.47,length-.14,level+.512,.061);
        }
        for(let i=0;i<bays;i++){
          const bright=(active && Math.abs(i-strongBay)<2) || random()<.085;
          const glass=bright?12+Math.floor(random()*4):Math.floor(random()*4);
          glazing(draft,face,mats,i*span+.44,(i+1)*span-.44,level+.58,beam-.035,-.43,2,glass);
        }
      }
    }
  }
  floors(outline,lobby,17);
  floors(crown,setbackAt,4);
  for(const face of walls(crown)){
    const capHeight=3.64;
    const bays=Math.max(1,Math.round(face.length/2.70));
    const span=face.length/bays;
    draft.band(face,mats.limestone,0,roof+capHeight-.52,face.length,roof+capHeight,-.32,.22);
    for(let i=0;i<=bays;i++){
      const x=i*span;
      const l=Math.max(0,x-.19),r=Math.min(face.length,x+.19);
      draft.band(face,mats.limestone,l,roof,r,roof+capHeight-.46,-.31,.17);
    }
    if(face.riverFacing && face.length>5){
      draft.panel(face,mats.amber,.1,roof+capHeight-.64,face.length-.11,roof+capHeight-.556,.214);
    }
  }
  const [x,z]=upper(.04,-.23);
  box(parent,mats.graphite,x,roof+1.04,z,11.8,2.08,6.2).rotation.y=-.236;
}

export function buildRiverfrontTowers(parent, mat, base) {
  const buildings = group(parent,'镇江阁沿江首排楼群');
  const solids = group(buildings,'裙房与屋面设备');
  const mats = facadeMaterials(mat);
  const draft = facadeMesh(buildings);
  buildRiverfrontStreets(solids,mat,base);
  podium(solids,draft,sharedPodium,base,5.85,mats,7203,true);
  bankTower(solids,draft,mats,base);
  meianOffice(solids,draft,mats,base);
  buildStJamesChurch(solids,mat,base);
  towers.forEach((config,i)=>{
    const floor = base+(config.abovePodium?5.85:0);
    tower(solids,draft,mats,floor,config,80+i*3151);
  });
  draft.flush();
  batchStatic(solids);
  return mats.setDusk;
}
