import * as THREE from 'three';
import { beam, box, cylinder, footprintTop, grid, group, instances, mesh, orb, randomFrom, texture, tube } from './geometry.js';
import { pavilionLookout, quyuanChairRow } from './walk-layout.js';

const lerp=THREE.MathUtils.lerp;
const across=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];

export function bankGranite(mat) {
  return mat('镇江阁滨江石栏','#beb7a8',{surface:'concrete',roughness:.86});
}

function horizontalBox(parent,mat,[x,z],[endX,endZ],y,height,depth) {
  const length=Math.hypot(endX-x,endZ-z);
  const joint=box(parent,mat,(x+endX)*.5,y,(z+endZ)*.5,length,height,depth);
  joint.rotation.y=-Math.atan2(endZ-z,endX-x);
  return joint;
}

export function granitePost(parent,mat,x,y,z) {
  box(parent,mat,x,y+.080,z,.37,.16,.39);
  box(parent,mat,x,y+.45,z,.30,.79,.33);
  box(parent,mat,x,y+.866,z,.36,.10,.38);
  cylinder(parent,mat,x,y+.958,z,.213,.138,.09,8);
  cylinder(parent,mat,x,y+1.045,z,.151,.213,.086,8);
}

export function granitePanel(parent,mat,start,end,grade) {
  horizontalBox(parent,mat,start,end,grade+.224,.448,.218);
  horizontalBox(parent,mat,start,end,grade+.753,.128,.277);
  const openings=Math.ceil(Math.hypot(end[0]-start[0],end[1]-start[1])/1.50);
  for(let i=1;i<openings;i++) {
    const [x,z]=across(start,end,i/openings);
    box(parent,mat,x,grade+.573,z,.129,.264,.204);
  }
}

function deckingMaterial(mat,maps) {
  const boards=texture(512,256,(ctx,w,h)=>{
    const rows=4, pitch=h/rows;
    ctx.drawImage(maps.wood.image,0,0,w,h);
    for(let row=0;row<rows;row++) {
      const y=row*pitch;
      ctx.fillStyle=['#8c4c2c23','#51302022','#ad785521','#7a47302d'][row];
      ctx.fillRect(0,y,w,pitch);
      ctx.fillStyle='#261c1aaf'; ctx.fillRect(0,y,w,3);
      ctx.fillStyle='#e4b18962'; ctx.fillRect(0,y+3,w,1.4);
    }
  });
  boards.wrapS=boards.wrapT=THREE.RepeatWrapping;
  return mat('镇江阁观景台木铺面','#967262',{map:boards,bumpMap:boards,bumpScale:.017,roughness:.87});
}

function boardWing(parent,mat,outline,grade,start,end) {
  const dx=end[0]-start[0],dz=end[1]-start[1],length=Math.hypot(dx,dz);
  const {position,uv}=footprintTop(parent,outline,grade,mat).geometry.attributes;
  for(let i=0;i<position.count;i++) {
    const x=position.getX(i)-start[0],z=position.getZ(i)-start[1];
    uv.setXY(i,(-x*dz+z*dx)/(length*2.40),(x*dx+z*dz)/(length*.51));
  }
}

function lookoutBench(parent,mats,[x,z],grade,yaw,width,high) {
  const node=group(parent,high?'临江木趴台':'临江木趴凳');
  node.position.set(x,grade,z);
  node.rotation.y=yaw;
  const height=high?.88:.47, front=high?.54:.36, rear=high?-.42:-.29;
  const knee=.105;
  for(const side of [-1,1]) {
    const edge=side*(width*.5+.015);
    box(node,mats.iron,edge,height-.024,(rear+knee)*.5,.054,.073,knee-rear);
    beam(node,mats.iron,[edge,height-.033,knee],[edge,.044,front],.057,.070);
  }
  const slats=Math.round(width/.103), pitch=width/slats;
  for(let index=0;index<slats;index++) {
    const along=(index+.5)*pitch-width*.5;
    box(node,mats.wood,along,height,(rear+knee)*.5,pitch-.008,.038,knee-rear+.019);
    beam(node,mats.wood,[along,height-.004,knee],[along,.035,front],pitch-.008,.042);
  }
}

function deckPlants(deck,mat,maps,point,grade) {
  const random=randomFrom(84751), leaves=[];
  const foliage=mat('休憩台黄杨草木','#fff',{
    map:maps.sprig,alphaTest:.48,roughness:.92,side:THREE.DoubleSide,emissive:'#587047',emissiveIntensity:.15,
  });
  const hedge=mat('休憩台修剪冬青','#5f784b',{surface:'grass',roughness:.92});
  const rock=mat('休憩台原石','#9a9683',{surface:'riverStone',roughness:.93});
  function shrub([x,z],base,width,height,count) {
    for(let i=0;i<count;i++) {
      const azimuth=random()*Math.PI*2, up=random()*2-1;
      const scatter=Math.sqrt(1-up*up)*Math.cbrt(random());
      const size=.12+random()*.27;
      leaves.push({pos:[x+Math.cos(azimuth)*width*scatter,base+height*(.61+.59*up),z+Math.sin(azimuth)*width*scatter],
        scale:[size,size*(.62+random()*.52),1],rotation:[random()-.5,azimuth,random()-.5],
        color:new THREE.Color(random()<.5?'#799351':'#48663c')});
    }
  }
  for(const [u,v,radius] of [[.37,.46,.72],[.65,.49,.63]]) {
    const [stemX,stemZ]=point(u,v);
    orb(deck,hedge,stemX,grade+.25,stemZ,radius*.67,.27,radius*.54);
    shrub([stemX,stemZ],grade+.10,radius,.56,56);
    const [x,z]=point(u+.067,v-.092);
    const stone=mesh(deck,new THREE.DodecahedronGeometry(1,1),rock,x,grade+.14,z);
    stone.scale.set(.52,.27,.29);
    stone.rotation.set(.23,.73,.18);
  }
  horizontalBox(deck,hedge,point(.37,.053),point(.63,.053),grade+.55,.24,.59);
  for(let i=0;i<28;i++) shrub(point(.371+i*.00957,.055),grade+.50,.24,.23,14);
  const trees=instances(deck,new THREE.PlaneGeometry(),foliage,leaves);
  trees.castShadow=trees.receiveShadow=true;
}

export function buildPavilionLookout(parent,mat,maps,mats,{park,pathY,bankHeight}) {
  const deck=group(parent,'镇江阁旁临江休憩观景台');
  const {start,end,drop}=pavilionLookout;
  const a=[start,park(start)+5.02], b=[end,park(end)+5.02];
  const c=[67,73.0], d=[52.5,65.8];
  const grade=pathY-drop;
  const point=(u,v)=>across(across(a,b,u),across(d,c,u),v);
  const panel=(material,u0,v0,u1,v1,y)=>footprintTop(deck,[point(u0,v0),point(u1,v0),point(u1,v1),point(u0,v1)],y,material);
  const timber=deckingMaterial(mat,maps), granite=bankGranite(mat);
  const furniture={iron:mats.iron,wood:mat('临江趴台与趴凳木饰面','#ad7650',{surface:'wood',roughness:.71})};
  const nearLeft=point(.19,.265),nearRight=point(.81,.265),farLeft=point(.25,.65),farRight=point(.75,.65);
  panel(mats.stone,0,0,1,.266,grade-.005);
  footprintTop(deck,[nearLeft,nearRight,farRight,farLeft],grade+.014,mats.grass);
  boardWing(deck,timber,[point(0,.265),nearLeft,farLeft,d],grade,a,d);
  boardWing(deck,timber,[farLeft,farRight,c,d],grade,d,c);
  boardWing(deck,timber,[nearRight,point(1,.265),c,farRight],grade,c,b);
  const riser=(pathY-.115-grade)/4;
  for(const [left,right] of [[0,.35],[.65,1]]) {
    for(let step=0;step<4;step++) {
      const from=-.16+step*.081,to=from+.081,top=pathY-.115-step*riser;
      panel(mats.stone,left,from,right,to,top);
      grid(deck,mats.stone,1,1,(u,v)=>{
        const [x,z]=point(lerp(left,right,u),to);
        return [x,top-(1-v)*riser,z];
      });
      horizontalBox(deck,granite,point(left,to-.013),point(right,to-.013),top-.028,.066,.057);
    }
  }
  panel(mats.stone,.35,-.14,.65,.22,pathY-.091);
  panel(mats.grass,.36,-.117,.64,.193,pathY-.075);
  horizontalBox(deck,granite,point(.35,.22),point(.65,.22),(grade+pathY-.091)*.5,pathY-.091-grade,.138);
  for(const [from,to] of [[a,d],[d,c],[c,b]]) {
    const bottom=Math.min(grade-.13,bankHeight(...from)-.14,bankHeight(...to)-.14);
    horizontalBox(deck,granite,from,to,(grade+bottom)*.5,.035+grade-bottom,.38);
    const bays=Math.ceil(Math.hypot(to[0]-from[0],to[1]-from[1])/2.85);
    for(let i=0;i<bays;i++) {
      const post=across(from,to,i/bays);
      granitePost(deck,granite,post[0],grade,post[1]);
      granitePanel(deck,granite,post,across(from,to,(i+1)/bays),grade);
    }
  }
  granitePost(deck,granite,b[0],grade,b[1]);
  function seat(edge,focus,tangent,offset,width,high) {
    const dx=focus[0]-edge[0],dz=focus[1]-edge[1],length=Math.hypot(dx,dz);
    const x=edge[0]+dx*.59/length+tangent[0]*offset;
    const z=edge[1]+dz*.59/length+tangent[1]*offset;
    lookoutBench(deck,furniture,[x,z],grade,Math.atan2(dx,dz),width,high);
  }
  for(const u of [.17,.39,.61,.83]) seat(point(u,1),point(u,.48),[0,0],0,1.12,false);
  for(const side of [0,1]) {
    const from=side===0?a:b,to=side===0?d:c;
    const length=Math.hypot(to[0]-from[0],to[1]-from[1]);
    const tangent=[(to[0]-from[0])/length,(to[1]-from[1])/length];
    for(const v of [.35,.72]) {
      seat(point(side,v),point(.5,v),tangent,0,1.17,true);
      for(const offset of [-1,1]) seat(point(side,v),point(.5,v),tangent,offset,.59,false);
    }
  }
  deckPlants(deck,mat,maps,point,grade);
}

export function buildQuyuanChairs(parent,mat,maps,{park,pathY}) {
  const row=group(parent,'屈原广场石座官帽椅');
  const granite=mat('屈原广场芝麻灰石座','#c2bdb1',{surface:'concrete',roughness:.83});
  const seam=mat('屈原广场石座勒脚','#74746a',{surface:'ashlar',roughness:.94});
  const wood=mat('官帽椅暖色木漆','#c18c62',{surface:'wood',roughness:.56});
  const carving=texture(96,96,(ctx,w,h)=>{
    ctx.strokeStyle='#704b37';ctx.lineWidth=4;
    ctx.strokeRect(13,13,w-26,h-26);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='58px KaiTi,serif';
    ctx.fillStyle='#704b37';ctx.fillText('宜',w*.5,h*.52);
  });
  const seal=mat('官帽椅靠背宜字刻纹','#fff',{map:carving,transparent:true,depthWrite:false,roughness:.85});
  const {start,end}=quyuanChairRow;
  const ground=pathY-.125, wallTop=ground+.49;
  const wallPoint=x=>[x,park(x)+3.32];
  const hedgeBase=mat('屈原广场石座后绿篱枝叶','#526943',{surface:'grass',roughness:.91});
  for(let x=start;x<end;x+=2.4) {
    const from=wallPoint(x),to=wallPoint(Math.min(x+2.4,end));
    horizontalBox(row,granite,from,to,ground+.228,.47,.88);
    horizontalBox(row,granite,from,to,wallTop-.035,.088,.93);
    horizontalBox(row,seam,from,to,ground+.072,.067,.89);
    horizontalBox(row,hedgeBase,[from[0],from[1]+.74],[to[0],to[1]+.74],wallTop-.135,.48,.46);
  }
  for(let x=start+1.7;x<end-1;x+=3.57) {
    const [,z]=wallPoint(x);
    const chair=group(row,'石座上的四出头官帽椅');
    chair.position.set(x,wallTop,z-.087);
    chair.rotation.y=-Math.atan2(park(x+1)-park(x-1),2);
    box(chair,wood,0,.033,-.015,.72,.075,.59);
    box(chair,wood,0,-.028,-.306,.74,.119,.065);
    const back=box(chair,wood,0,.423,.221,.192,.695,.036);
    back.rotation.x=.067;
    const carved=mesh(chair,new THREE.PlaneGeometry(.066,.064),seal,0,.572,.251);
    carved.rotation.x=.067;
    for(const side of [-1,1]) {
      beam(chair,wood,[side*.278,.066,.220],[side*.274,.752,.249],.032,.033);
      beam(chair,wood,[side*.268,.066,-.229],[side*.264,.338,-.218],.036,.034);
      tube(chair,wood,[[side*.282,.324,-.274],[side*.271,.352,-.168],
        [side*.292,.374,.093],[side*.274,.391,.235]],.022,7);
    }
    tube(chair,wood,[[-.367,.771,.25],[-.254,.754,.246],[0,.767,.246],
      [.254,.754,.246],[.367,.771,.25]],.029,8);
  }
  const hedge=mat('屈原广场石座后冬青','#779759',{
    map:maps.sprig,alphaTest:.46,roughness:.9,side:THREE.DoubleSide,emissive:'#567044',emissiveIntensity:.13,
  });
  const random=randomFrom(20220607), leaves=[];
  for(let x=start+.21;x<end-.14;x+=.24) {
    for(let i=0;i<5;i++) {
      const size=.29+random()*.20;
      leaves.push({pos:[x+(random()-.5)*.39,wallTop+.10+random()*.28,park(x)+4.06+(random()-.5)*.50],
        scale:[size,size,1],rotation:[random()-.5,random()*6.28,random()-.5]});
    }
  }
  instances(row,new THREE.PlaneGeometry(),hedge,leaves).receiveShadow=true;
}
