import * as THREE from 'three';
import { hillsideHousing, mappedHousing, otherHospital, outpatient, streets, wardId } from './dianjun-layout.js';
import { facadeMesh, walls } from './facade-geometry.js';
import { corniceWash, roomUV } from './facade-materials.js';
import { batchStatic, beam, box, cylinder, footprintTop, grid, group, instances, mesh, randomFrom, texture, tube } from './geometry.js';
import { mojiLookout, mojiSummit } from './moji-lighting.js';
import data from './map.json';

const profiles = {
  ridge: {course:3.13,bay:3.56,stone:'limestone',rib:'sandstone',slab:'warmSlab',depth:.87,lit:.22},
  garden: {course:3.03,bay:3.16,stone:'linen',rib:'terracotta',slab:'plaster',depth:.47,lit:.18},
  bridgehead: {course:3.10,bay:3.54,stone:'plaster',rib:'blueGrey',slab:'porcelain',depth:.42,lit:.23},
  pavilion: {course:3.44,bay:2.96,stone:'plaster',rib:'linen',slab:'concrete',depth:.23,lit:.22},
  ward: {course:3.60,bay:3.26,stone:'linen',rib:'porcelain',slab:'porcelain',depth:.21,lit:.37},
};
const rectangle=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
const towerPlan=[[-.48,-.5],[-.21,-.5],[-.21,-.42],[.20,-.42],[.20,-.5],[.48,-.5],[.5,.43],[.36,.5],[-.35,.50],[-.5,.42]];
const lobbyPlan=[[-.39,-.54],[.31,-.54],[.44,-.47],[.51,-.34],[.53,-.15],[.51,.10],[.46,.29],[.33,.40],
  [-.35,.40],[-.47,.29],[-.51,.09],[-.53,-.13],[-.49,-.35]];

function center(outline) {
  return outline.reduce(([x,z],[a,b])=>[x+a/outline.length,z+b/outline.length],[0,0]);
}

function facingOut(outline) {
  const area=outline.reduce((sum,[x,z],i)=>{
    const [a,b]=outline[(i+1)%outline.length];
    return sum+x*b-z*a;
  },0);
  return area>=0?outline:[...outline].reverse();
}

function onSite({site:[x,z],size:[w,d],yaw}, [u,v]) {
  const cos=Math.cos(yaw), sin=Math.sin(yaw);
  return [x+u*w*cos+v*d*sin,z-u*w*sin+v*d*cos];
}

function inset(outline, [x,z], sx, sz=sx) {
  return outline.map(([a,b])=>[x+(a-x)*sx,z+(b-z)*sz]);
}

function podiumGrade(outline, site, ground) {
  const y=ground(...site);
  const lowest=Math.min(...outline.map(point=>ground(...point)));
  return {base:y+.28, bottom:Math.min(y-.45,lowest-.30)};
}

function apartmentBlock(solid, draw, mats, ground, outline, floors, style, seed, roofLight) {
  const plan=facingOut(outline);
  const site=center(plan);
  const {base,bottom}=podiumGrade(plan,site,ground);
  const {course,bay,stone,rib,slab,depth,lit}=profiles[style];
  const apartments=style!=='pavilion'&&style!=='ward';
  const ridge=style==='ridge';
  const lobby=ridge?4.1:0;
  const top=base+lobby+course*(floors-(ridge?1:0));
  const roofHeight=ridge?1.46:.83;
  const wall=mats[stone], pilaster=mats[rib], ledge=mats[slab];

  for(const [edge,face] of walls(plan,-1).entries()) {
    const {length,riverFacing}=face;
    const rnd=randomFrom(seed+edge*2203);
    draw.panel(face,mats.concrete,0,bottom,length,base+.25);
    draw.band(face,wall,0,top-.10,length,top+roofHeight,-.25,.088);
    draw.band(face,ledge,0,top+roofHeight-.125,length,top+roofHeight,-.29,.16);
    if (length<2.6) {
      draw.panel(face,wall,0,base+.2,length,top);
      continue;
    }

    const flank=ridge&&length<25&&!riverFacing;
    const count=Math.max(1,Math.round(length/(flank?bay*1.31:bay)));
    const w=length/count;
    const households=Array.from({length:count},()=>({
      use:.54+rnd()*.85,warm:rnd()>.32,
    }));
    const column=Math.min(ridge?1.09:.65,w*.33);
    const front=ridge&&riverFacing&&length>13;
    const stairBay=style==='bridgehead'&&riverFacing&&length>18?Math.floor(count*.38):-1;
    if(ridge){
      draw.band(face,mats.terracotta,0,base+.17,length,base+lobby,-.18,.13,mats.recess);
      if(front){
        const span=length*.54;
        const left=(length-span)*.5;
        draw.band(face,mats.sandstone,left-.66,base+3.25,left+span+.66,base+3.65,-.20,1.35);
        for(let i=0;i<5;i++){
          const a=left+i*span/5,b=a+span/5;
          draw.panel(face,i%3===1?mats.unlit:mats.rooms,a+.07,base+.38,b-.07,base+3.22,.145,roomUV(i%3===1?1:13));
          draw.panel(face,mats.sandstone,b-.09,base+.25,b+.072,base+3.28,.175);
        }
      }
    }
    for(let i=0;i<=count;i++){
      const at=i*w;
      const a=Math.max(0,at-column/2), b=Math.min(length,at+column/2);
      const trim=ridge&&(i===0||i===count||i===count-1);
      draw.band(face,trim?pilaster:wall,a,base+lobby+.2,b,top,-depth,trim?.38:.084,mats.recess);
      if(trim&&roofLight&&(riverFacing||i===count)) {
        const reach=(i===0?6.3:3.8)*course;
        draw.panel(face,mats.eaveWash,a,top-reach,b,top,.396,[.18,0,.82,1]);
      }
    }
    if (roofLight && length>7) {
      draw.panel(face,roofLight,.09,top+roofHeight-.61,length-.09,top+roofHeight-.27,.124);
      draw.panel(face,mats.eaveWash,.11,top-.08,length-.11,top+roofHeight-.36,.14,
        [0,0,Math.max(2,Math.round(length/4.8)),1]);
    }

    for(let floor=0;floor<floors-(ridge?1:0);floor++){
      const y=base+lobby+floor*course;
      const bandY=y+(apartments?(flank?.94:.49):.70);
      const lightFloor=rnd();
      for(let i=0;i<count;i++){
        const a=i*w+column/2, b=(i+1)*w-column/2;
        const balcony=apartments&&length>7&&(i+edge)%3!==1&&(riverFacing||i===count-1);
        const projection=balcony?(ridge?.57:.43):.107;
        const railTop=y+(ridge?1.23:1.10);
        draw.band(face,ledge,a,y+.035,b,bandY,-depth,projection,mats.recess);
        draw.band(face,wall,a,y+course-.43,b,y+course+.032,-depth,.065,mats.recess);
        if(i===stairBay) {
          const mid=(a+b)*.5;
          const door=floor===0;
          const half=Math.min((b-a)*.38,door?.91:.67);
          draw.panel(face,wall,a,y+.14,b,y+course-.36,-depth+.02);
          const bottom=y+(door?.18:1.08), upper=y+(door?2.54:2.31);
          const material=door||floor%3!==1?mats.landing:mats.unlit;
          draw.panel(face,material,mid-half,bottom,mid+half,upper,-depth+.055,roomUV(door?14:8));
          draw.panel(face,mats.metal,mid-.045,bottom,mid+.045,upper,-depth+.078);
          if(door) {
            draw.band(face,ledge,a-.16,y+2.60,b+.16,y+2.88,-depth,1.04);
            draw.panel(face,mats.entranceLamp,mid-.34,y+2.64,mid+.34,y+2.75,1.052);
          }
          continue;
        }
        const household=households[i];
        const chosen=rnd()<lit*household.use+(lightFloor-.50)*.19-(flank?.055:0);
        const room=chosen?(household.warm?4:8)+Math.floor(rnd()*4):Math.floor(rnd()*4);
        const split=a+(b-a)*(i%2===1?.55:.39);
        const bottom=bandY+.04, upper=y+course-.49;
        const glass=chosen?mats.rooms:mats.unlit;
        const partial=chosen&&ridge&&rnd()>.51;
        draw.panel(face,partial?mats.unlit:glass,a+.10,bottom,split-.033,upper,-depth,roomUV(partial?1:room,0,.50));
        draw.panel(face,glass,split+.032,bottom,b-.085,upper,-depth,roomUV(room,.50,1));
        draw.panel(face,mats.metal,split-.033,bottom,split+.032,upper,-depth+.019);
        if(balcony) {
          draw.panel(face,mats.balustrade,a+.08,y+.35,b-.08,railTop-.07,projection-.061);
          draw.panel(face,mats.rail,a+.04,railTop-.067,b-.04,railTop,projection-.052);
        }
      }
    }
  }
  footprintTop(solid,plan,top,mats.roof);

  const cap=inset(plan,site,ridge?.42:.34,.52);
  const capHeight=ridge?3.16:1.82;
  for(const face of walls(cap,-1)) {
    draw.panel(face,ridge?wall:mats.rooftop,0,top,face.length,top+capHeight);
    draw.band(face,mats.coping,0,top+capHeight-.18,face.length,top+capHeight,-.09,.18);
    if(roofLight&&face.length>4) {
      draw.panel(face,mats.eaveWash,.10,top+.18,face.length-.10,top+capHeight-.19,.036,
        [0,0,Math.max(2,Math.round(face.length/4.2)),1]);
      draw.panel(face,roofLight,.06,top+capHeight-.24,face.length-.06,top+capHeight-.14,.19);
    }
  }
  footprintTop(solid,cap,top+capHeight,mats.roof);
}

function roundedOutpatient(solid, draw, mats, ground, strip) {
  const origin=outpatient.site;
  const foundation=ground(...origin)+.27;
  const basePlan=lobbyPlan.map(point=>onSite(outpatient,point));
  for(let f=0;f<4;f++){
    const level=foundation+f*3.75;
    const plan=inset(basePlan,origin,1-f*.055,1-f*.030);
    for(const face of walls(plan,-1)) {
      draw.band(face,mats.porcelain,0,level+.02,face.length,level+.62,-.30,.32);
      draw.band(face,mats.porcelain,0,level+3.06,face.length,level+3.76,-.30,.41);
      const count=Math.max(1,Math.round(face.length/2.54));
      const width=face.length/count;
      for(let i=0;i<count;i++){
        const a=i*width, b=a+width, room=(i+f)%4===0?15:2;
        draw.panel(face,room>4?mats.rooms:mats.unlit,a+.05,level+.64,b-.055,level+3.04,-.255,roomUV(room));
        draw.panel(face,mats.metal,b-.057,level+.60,b+.022,level+3.07,-.225);
      }
      if(f===0&&face.riverFacing)draw.panel(face,strip,.10,level+3.12,face.length-.10,level+3.22,.423);
    }
    footprintTop(solid,plan,level+3.77,mats.porcelain);
  }
}

function streetRibbon(parent, points, width, ground, asphalt, shoulder, poleItems, lampItems, pool, lit) {
  if(points.length<2)return;
  const vectors=points.map(([x,z])=>new THREE.Vector3(x,0,z));
  const path=new THREE.CatmullRomCurve3(vectors);
  const length=path.getLength(), steps=Math.max(2,Math.ceil(length/3.8));
  const samples=path.getSpacedPoints(steps);
  for(const [surface,spread,offset] of [[shoulder,width/2+.86,.25],[asphalt,width/2,.28]]) {
    const positions=[],uv=[],indices=[];
    const sections=4, stride=sections+1;
    for(let i=0;i<=steps;i++){
      const p=samples[i], t=path.getTangentAt(i/steps).normalize();
      for(let j=0;j<=sections;j++){
        const distance=spread*(j/sections*2-1);
        const x=p.x+t.z*distance, z=p.z-t.x*distance;
        positions.push(x,ground(x,z)+offset,z);
        uv.push(i*length/(steps*4),distance/4);
        if(i&&j){
          const n=i*stride+j;
          indices.push(n-stride-1,n-1,n-stride,n-stride,n-1,n);
        }
      }
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    mesh(parent,geo,surface);
  }
  if(!lit)return;
  for(let d=21;d<length-10;d+=38){
    const p=path.getPointAt(d/length), t=path.getTangentAt(d/length);
    const x=p.x+t.z*(width/2+.57), z=p.z-t.x*(width/2+.57);
    const y=ground(x,z);
    poleItems.push({pos:[x,y+3.76,z],scale:[.18,7.52,.18]});
    lampItems.push({pos:[x-t.z*.78,y+7.48,z+t.x*.78],scale:[.88,.185,1.32],
      rotation:[0,Math.atan2(t.x,t.z),0]});
    grid(parent,pool,4,3,(u,v)=>{
      const a=(u-.5)*22, b=(v-.72)*width;
      const px=p.x+t.x*a+t.z*b, pz=p.z+t.z*a-t.x*b;
      return [px,ground(px,pz)+.406,pz];
    });
  }
}

function housingFrontages(parent,mat,ground) {
  const stone=mat('江南大道住宅铺地','#777b71',{surface:'pavers',roughness:.91});
  const lawn=mat('江南大道住宅院落草地','#4f5c4a',{roughness:1});
  const tree=mat('点军住宅区树冠','#fff',{roughness:.89});
  const crowns=[];
  const seed=randomFrom(212738);
  for(const tower of hillsideHousing.filter(item=>item.style==='ridge'||item.style==='pavilion')){
    for(const [surface,stretch,offset] of [[lawn,1.62,.095],[stone,1.19,.17]]){
      grid(parent,surface,7,6,(u,v)=>{
        const [x,z]=onSite(tower,[(u-.5)*stretch,(.5-v)*stretch]);
        return [x,ground(x,z)+offset,z];
      },{texture:([x,,z])=>[x*.28,z*.28]});
    }
    for(const u of [-.67,-.30,.07,.56]){
      const [x,z]=onSite(tower,[u,.78+seed()*.12]);
      const y=ground(x,z), spread=1.57+seed()*1.49;
      const color=new THREE.Color(seed()>.40?'#354633':'#516048');
      crowns.push({pos:[x,y+2.85,z],scale:[spread,1.8+seed()*1.22,spread*.91],color});
      crowns.push({pos:[x+.86,y+2.49,z+.36],scale:[spread*.68,1.57,spread*.74],color});
    }
  }
  const access=[[2063,1153],[2093,1164],[2141,1170],[2192,1187],[2253,1199],[2308,1223],[2347,1252]];
  streetRibbon(parent,access,5.8,ground,stone,stone,[],[],null,false);
  instances(parent,new THREE.IcosahedronGeometry(1,1),tree,crowns);
}

function mojiMast(parent,mat,ground,red,light) {
  const [x,z]=mojiSummit;
  const base=ground(x,z);
  const steel=mat('磨基山转播塔钢材','#beb7a8',{metalness:.25,roughness:.68});
  const collar=mat('磨基山转播塔红白标记','#924f47',{roughness:.80});
  for(const dx of [-1,1]) for(const dz of [-1,1]){
    const a=[x+2.8*dx,base,z+2.8*dz], b=[x+.54*dx,base+29,z+.54*dz];
    beam(parent,steel,a,b,.17);
    if(dz<0) beam(parent,light,[a[0],a[1]+.40,a[2]-.15],[b[0],b[1],b[2]-.15],.105);
    for(let y=3;y<28;y+=4.3){
      const low=2.8-(y-3)*.078, high=low-.33;
      beam(parent,steel,[x+low*dx,base+y,z-low*dz],[x+high*dx,base+y+4.2,z+high*dz],.078);
      beam(parent,steel,[x+low*dx,base+y,z+low*dz],[x-high*dx,base+y+4.2,z+high*dz],.078);
    }
  }
  for(const y of [14.5,23.6,29.0]){
    const size=6.7-y*.173;
    box(parent,collar,x,base+y,z,size,.51,size);
  }
  cylinder(parent,steel,x,base+33.1,z,.09,.34,8.2,9);
  cylinder(parent,light,x,base+35.35,z,.13,.17,3.5,9);
  box(parent,red,x,base+37.28,z,.44,.35,.44);
}

function parkLandmarks(parent,mat,mats,ground,railLight) {
  // OpenStreetMap node 9769156087 locates the 21 m cantilever seen from the river.
  const [x,z]=mojiLookout;
  const y=ground(x,z)+1.22;
  const arc=Array.from({length:33},(_,i)=>{
    const theta=Math.PI*(.19+i/32*1.57);
    return [x+Math.cos(theta)*10.5,z-Math.sin(theta)*10.5];
  });
  const deck=[...arc,[x-7.6,z+9],[x+7.6,z+9]];
  const floor=mat('磨基山悬挑观景台地板','#947453',{roughness:.92});
  footprintTop(parent,deck,y,floor);
  for(const face of walls(facingOut(deck),-1)){
    const p=face.point;
    beam(parent,mats.porcelain,p(0,y-.45,0),p(face.length,y-.45,0),.72,.65);
  }
  const rail=arc.map(([a,b])=>[a,y+1.12,b]);
  tube(parent,mats.silver,rail,.055);
  tube(parent,railLight,arc.map(([a,b])=>[x+(a-x)*1.042,y-.12,z+(b-z)*1.042]),.095);
  for(const [a,b] of arc) box(parent,mats.silver,a,y+.52,b,.071,1.13,.071);
  for(const side of [-1,1]){
    beam(parent,mats.concrete,[x+side*5.7,y-.6,z-2],[x+side*3,ground(x+side*3,z+12),z+12],.72,1.18);
  }

  const [peakX,peakZ]=mojiSummit;
  const summitDeck=[[-24,-2],[-23,-10],[-17,-14],[-5,-14],[1,-9],[1,-2],[-8,1],[-18,1]]
    .map(([dx,dz])=>[peakX+dx,peakZ+dz]);
  const summitY=Math.max(...summitDeck.map(([px,pz])=>ground(px,pz)))+.64;
  footprintTop(parent,summitDeck,summitY,floor);
  for(const face of walls(facingOut(summitDeck),-1)) {
    const {length,point,riverFacing}=face;
    beam(parent,mats.concrete,point(0,summitY-.33,0),point(length,summitY-.33,0),.70,.36);
    beam(parent,mats.silver,point(0,summitY+1.04,0),point(length,summitY+1.04,0),.076);
    if(riverFacing) {
      beam(parent,railLight,point(.08,summitY-.12,.46),point(length-.08,summitY-.12,.46),.34,.14);
      beam(parent,railLight,point(.12,summitY+1.04,.06),point(length-.12,summitY+1.04,.06),.092);
    }
    const posts=Math.max(1,Math.ceil(length/1.75));
    for(let i=0;i<posts;i++) {
      const [a,b,c]=point(i*length/posts,summitY+.51,0);
      box(parent,mats.silver,a,b,c,.065,1.03,.065);
    }
  }
  for(const i of [0,2,4,6]) {
    const [a,b]=summitDeck[i];
    const foot=ground(a,b);
    if(summitY-foot>.7) beam(parent,mats.concrete,[a,foot,b],[a,summitY-.15,b],.48);
  }

  const frame=group(parent,'磨基山公园大相框');
  const fx=2560,fz=677, fy=ground(fx,fz);
  frame.position.set(fx,fy,fz);
  frame.rotation.y=-.34;
  const frameFace=mat('大相框深褐铜板','#514b44',{surface:'concrete',roughness:.74,metalness:.28});
  box(frame,mats.concrete,0,.43,0,26.7,.86,8.5);
  for(const side of [-1,1]){
    beam(frame,frameFace,[side*10.10,.62,0],[side*9.46,18.1,0],2.24,2.10);
    box(frame,railLight,side*8.46,9.42,-1.01,.094,16.25,.045);
  }
  box(frame,frameFace,0,18.17,0,21.18,2.42,2.29);
  box(frame,railLight,0,16.99,-1.06,17.08,.087,.075);
}

export function buildDianjun(parent,mat,mats,ground) {
  const town=group(parent,'点军南岸 · 磨基山与五陇');
  const solid=group(town,'住宅屋面、街道与转播塔');
  const meshDraft=facadeMesh(town,300);
  const roof=mat('点军屋檐暖白灯','#e9b17b',{emissive:'#ffbf74',emissiveIntensity:2.65});
  const coolRoof=mat('点军檐口白光','#e1ceb0',{emissive:'#ffedd0',emissiveIntensity:.96});
  const limestone=mats.limestone.clone();
  limestone.emissive.set('#b6a99a');
  limestone.emissiveMap=limestone.map;
  const sandstone=mats.sandstone.clone();
  sandstone.emissive.set('#c8b59b');
  sandstone.emissiveMap=sandstone.map;
  const ridgeRooms=mats.rooms.clone();
  ridgeRooms.emissive.set('#ffe9d0');
  const duskUniform={value:0};
  const eaveWash=corniceWash('国华锦都檐下石材与屋顶机房','#ffb15f',3.15,duskUniform);
  const ridgeMats={...mats,limestone,sandstone,rooms:ridgeRooms,eaveWash};
  const landing=mats.rooms.clone();
  landing.emissive.set('#ffcf91');
  const entranceLamp=mat('点军住宅门廊灯','#c9ab7f',{emissive:'#ffcb88',emissiveIntensity:1.72});
  const bridgeheadMats={...mats,landing,entranceLamp};
  const roadLamp=mat('江南大道暖白路灯','#dec4a1',{emissive:'#ffe0b7',emissiveIntensity:2.00});
  const red=mat('磨基山转播塔信号灯','#bd4346',{emissive:'#ff393b',emissiveIntensity:2.15});
  const mastLight=mat('磨基山转播塔白光','#d0ded8',{emissive:'#ddf2ec',emissiveIntensity:1.68});
  const parkLight=mat('磨基山观景台暖檐灯','#d5af76',{emissive:'#ffca88',emissiveIntensity:2.22});
  const map=texture(96,96,(ctx,w,h)=>{
    const spread=ctx.createRadialGradient(w*.5,h*.50,0,w*.5,h*.50,w*.50);
    spread.addColorStop(0,'rgba(245,182,116,.68)');
    spread.addColorStop(.42,'rgba(197,139,82,.38)');
    spread.addColorStop(1,'rgba(155,104,55,0)');
    ctx.fillStyle=spread;
    ctx.fillRect(0,0,w,h);
  });
  const pool=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:THREE.DoubleSide,
    opacity:.42,polygonOffset:true,polygonOffsetFactor:-3});

  for(const [i,tower] of hillsideHousing.entries()){
    const outline=(tower.style==='ridge'?towerPlan:rectangle).map(point=>onSite(tower,point));
    const light=tower.style==='ridge'?(i%3===2?coolRoof:roof):null;
    apartmentBlock(solid,meshDraft,light?ridgeMats:mats,ground,outline,tower.floors,tower.style,1666+i*418,light);
  }
  const footprints=data.dianjun.buildings;
  for(const [id,floors,style] of mappedHousing) {
    apartmentBlock(solid,meshDraft,style==='bridgehead'?bridgeheadMats:mats,ground,footprints[id],floors,style,id,null);
  }
  for(const [id,floors] of [[wardId,10],...otherHospital]){
    apartmentBlock(solid,meshDraft,mats,ground,footprints[id],floors,'ward',id,null);
  }
  roundedOutpatient(solid,meshDraft,mats,ground,coolRoof);

  const poles=[],lamps=[];
  const asphalt=mat('江南大道与支路沥青','#565859',{surface:'asphalt',roughness:.94});
  const shoulder=mat('点军路肩砾石','#837c6a',{surface:'pavers',roughness:.92});
  for(const [id,width,lit] of streets) {
    streetRibbon(solid,data.dianjun.roads[id],width,ground,asphalt,shoulder,poles,lamps,pool,lit);
  }
  housingFrontages(solid,mat,ground);
  instances(town,new THREE.CylinderGeometry(.68,1,1,7),mats.metal,poles);
  instances(town,new THREE.BoxGeometry(),roadLamp,lamps);
  mojiMast(solid,mat,ground,red,mastLight);
  parkLandmarks(solid,mat,mats,ground,parkLight);
  meshDraft.flush();
  batchStatic(solid);

  return dusk=>{
    duskUniform.value=dusk;
    roof.emissiveIntensity=2.65*(1-.91*dusk);
    coolRoof.emissiveIntensity=.96*(1-.86*dusk);
    limestone.emissiveIntensity=.17*(1-.91*dusk);
    sandstone.emissiveIntensity=.24*(1-.91*dusk);
    ridgeRooms.emissiveIntensity=1.63*(1-.82*dusk);
    landing.emissiveIntensity=1.82*(1-.85*dusk);
    entranceLamp.emissiveIntensity=1.72*(1-.91*dusk);
    roadLamp.emissiveIntensity=2.00*(1-.91*dusk);
    red.emissiveIntensity=2.15*(1-.57*dusk);
    mastLight.emissiveIntensity=1.68*(1-.84*dusk);
    parkLight.emissiveIntensity=2.22*(1-.89*dusk);
    pool.opacity=.42*(1-.93*dusk);
  };
}
