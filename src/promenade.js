import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, footprintTop, grid, group, instances, lettering, randomFrom, texture } from './geometry.js';
import { atPavilionGreenway, greenwayEdges, pavilionLookout, walkZ } from './walk-layout.js';

export const riverStairs = [-132,2454,2653];
const flowerBeds = [[-70,-8,7.5,3.0],[83,-9.5,8.0,3.0],[109,-10.9,10.4,3.5],[147,-9.6,7.1,2.8]];

function stairs(parent, mats, x, {north,park,pathY,bankHeight}) {
  const upper=park(x)+4.72, lower=north(x)-13.9;
  const treadCount=Math.ceil((lower-upper)/1.45);
  const width=x<300?7.1:9.3;
  const step=(index)=>THREE.MathUtils.lerp(upper,lower,index/treadCount);
  for(let i=0;i<treadCount;i++){
    const z=step(i), next=step(i+1);
    const top=Math.min(pathY-.041,bankHeight(x,z)+.18);
    const depth=next-z;
    box(parent,mats.stone,x,top-.24,(z+next)*.5,width,.48,depth+.028);
    if(i%6===2){
      const riser=Math.max(.055,top-bankHeight(x,next));
      for(const side of [-1,1]) box(parent,mats.led,x+width*.436*side,top-riser*.19,next+.025,.52,.062,.051);
    }
  }
  for(const side of [-1,1]){
    const xx=x+side*(width*.5+.17);
    const posts=[];
    for(let i=0;i<=treadCount;i+=4){
      const z=step(i), y=bankHeight(x,z)+.082;
      box(parent,mats.stone,xx,y+.13,z,.36,.45,.43);
      cylinder(parent,mats.iron,xx,y+.61,z,.033,.041,1.03,8);
      posts.push([xx,y+1.13,z]);
    }
    for(let i=1;i<posts.length;i++) beam(parent,mats.railing,posts[i-1],posts[i],.060,.055);
  }
}

function bench(parent,mats,x,y,z){
  for(const dx of [-.71,.71]){
    box(parent,mats.iron,x+dx,y+.24,z,.091,.47,.49);
    box(parent,mats.iron,x+dx,y+.62,z-.21,.069,.83,.078);
  }
  for(const dz of [-.19,-.065,.06,.185]) box(parent,mats.wood,x,y+.48,z+dz,2.03,.073,.107);
  for(const dy of [.66,.795,.93]) box(parent,mats.wood,x,y+dy,z-.235,2.03,.094,.077);
}

function lookoutSeat(parent,mats,[x,z],grade,yaw) {
  const seat=group(parent,'镇江阁观景台木座椅');
  seat.position.set(x,grade,z);
  seat.rotation.y=yaw;
  for(const dx of [-.54,.54]) box(seat,mats.iron,dx,.22,-.062,.10,.44,.40);
  for(let i=0;i<13;i++) {
    const a=(i-6)*.097;
    box(seat,mats.wood,a,.48,-.03,.084,.061,.50);
    beam(seat,mats.wood,[a,.47,.21],[a,.055,.42],.084,.063);
  }
}

function pavilionSeating(parent,mats,{park,pathY,bankHeight}) {
  const deck=group(parent,'镇江阁旁临江休憩观景台');
  const {start,end,drop}=pavilionLookout;
  // The landward corners meet the crest of the bank beneath the steps.
  const a=[start,park(start)+5.02], b=[end,park(end)+5.02];
  const c=[67,73.0], d=[52.5,65.8];
  const grade=pathY-drop;
  const interpolate=(from,to,t)=>from.map((value,i)=>THREE.MathUtils.lerp(value,to[i],t));
  const point=(u,v)=>interpolate(interpolate(a,b,u),interpolate(d,c,u),v);
  const panel=(material,u0,v0,u1,v1,y)=>footprintTop(deck,[point(u0,v0),point(u1,v0),point(u1,v1),point(u0,v1)],y,material);
  footprintTop(deck,[a,b,c,d],grade,mats.deck);
  panel(mats.grass,.17,.30,.83,.73,grade+.018);
  for(const [u,w] of [[0,.35],[.65,1]]) {
    for(let step=0;step<3;step++) {
      const from=-.14+step*.115,to=from+.116,top=pathY-.115-step*.13;
      panel(mats.stone,u,from,w,to,top);
      grid(deck,mats.stone,1,1,(s,t)=>{
        const [x,z]=point(THREE.MathUtils.lerp(u,w,s),to);
        return [x,top-(1-t)*.131,z];
      });
    }
  }
  panel(mats.stone,.35,-.14,.65,.22,pathY-.091);
  panel(mats.grass,.37,-.105,.63,.18,pathY-.075);
  grid(deck,mats.stone,1,1,(u,v)=>{
    const [x,z]=point(THREE.MathUtils.lerp(.35,.65,u),.22);
    return [x,THREE.MathUtils.lerp(grade,pathY-.091,v),z];
  });
  for(const [from,to] of [[a,d],[d,c],[c,b]]) {
    const length=Math.hypot(to[0]-from[0],to[1]-from[1]);
    const [x,z]=interpolate(from,to,.5);
    const bottom=Math.min(bankHeight(...from),bankHeight(...to))-.14;
    const wall=box(deck,mats.stone,x,(grade+bottom)*.5,z,length,.03+grade-bottom,.38);
    wall.rotation.y=-Math.atan2(to[1]-from[1],to[0]-from[0]);
    for(const y of [grade+.22,grade+.76]) beam(deck,mats.stone,[from[0],y,from[1]],[to[0],y,to[1]],.20,.20);
    const count=Math.ceil(length/2.6);
    for(let i=0;i<count;i++) {
      const [px,pz]=interpolate(from,to,i/count);
      box(deck,mats.stone,px,grade+.42,pz,.34,.91,.35);
    }
  }
  const yaw=-Math.atan2(c[1]-d[1],c[0]-d[0]);
  for(const u of [.19,.39,.60,.81]) lookoutSeat(deck,mats,point(u,.84),grade,yaw);
  for(const v of [.41,.67]) {
    lookoutSeat(deck,mats,point(.08,v),grade,yaw-Math.PI*.5);
    lookoutSeat(deck,mats,point(.92,v),grade,yaw+Math.PI*.5);
  }
}

function shelter(parent,mat,mats,base,x,z) {
  const node=group(parent,'滨江步道休憩亭');
  node.position.set(x,base,z);
  const glass=mat('驿站灯箱透光玻璃','#bdb191',{roughness:.32,emissive:'#dbaf74',emissiveIntensity:1.27});
  const slats=mat('亭檐防水深灰木','#4d4439',{surface:'wood',roughness:.82});
  box(node,mats.stone,0,-.052,0,9.7,.23,4.2);
  for(const a of [-4.14,0,4.14])for(const b of [-1.48,1.36]){
    box(node,mats.stone,a,.09,b,.27,.28,.24);
    box(node,mats.iron,a,1.54,b,.139,2.91,.14);
  }
  box(node,slats,0,3.12,-.03,10.1,.205,4.32);
  box(node,mats.iron,0,3.08,2.11,10.14,.145,.16);
  box(node,mats.iron,0,3.08,-2.17,10.14,.145,.16);
  for(let i=0;i<24;i++){
    const a=-4.65+i*.40;
    box(node,mats.wood,a,2.98,.025,.18,.085,4.08);
    if(i%3!==1) box(node,mats.wood,a,1.72,-1.48,.096,2.30,.088);
  }
  for(const a of [-2.26,2.14]){
    box(node,mats.iron,a,2.92,-.50,2.85,.077,.19);
    box(node,mats.led,a,2.873,-.49,2.32,.022,.115);
    bench(node,mats,a,0,-.87);
  }
  box(node,mats.iron,3.71,1.62,-.96,.71,1.37,.14);
  box(node,glass,3.71,1.66,-.872,.595,1.19,.016);
  const sign=lettering(node,'滨江公园',1.91,2.65,1.40,2.03,.36,{glow:.89,ink:'#f4e6c9',backing:'#414f4d'});
  sign.rotation.y=.025;
  cylinder(node,mats.iron,-3.71,.36,.63,.22,.18,.72,18);
  cylinder(node,mats.railing,-3.71,.73,.63,.223,.223,.05,18);
  const downlight=new THREE.SpotLight('#ffd89a',98,10,1.04,.81,2);
  downlight.position.set(.8,2.85,-.5);
  downlight.target.position.set(.1,.04,1.0);
  node.add(downlight,downlight.target);
  node.rotation.y=-.21;
}

function planting(parent,mat,maps,mats,{park,pathY}) {
  const random=randomFrom(427815);
  const sprouts=[], petals=[];
  for(const [x,dz,width,depth] of flowerBeds){
    const center=park(x)+dz;
    const verge=walkZ(x-width*.5)+greenwayEdges.inland-depth*.5-.65;
    const z=atPavilionGreenway(x)?Math.min(center,verge):center;
    const cap=pathY+.26;
    box(parent,mats.stone,x,pathY+.035,z,width,.39,depth);
    box(parent,mats.soil,x,cap-.035,z,width-.28,.11,depth-.27);
    for(let i=0;i<Math.round(width*6);i++){
      const a=x+(random()-.5)*(width-.36), b=z+(random()-.5)*(depth-.37);
      const size=.28+random()*.47;
      const angle=random()*Math.PI;
      const hue=new THREE.Color(i%3===0?'#a9a97b':'#819869');
      for(let j=0;j<3;j++) sprouts.push({pos:[a,cap+size*.34,b],scale:[size,size*.87,1],
        rotation:[(random()-.5)*.82,angle+j*1.11,random()*.37-.18],color:hue});
      if(i%5===0) petals.push({pos:[a,cap+.23+size*.53,b],scale:[.08+size*.05,.048,.072],
        color:new THREE.Color(i%3===0?'#d1b185':'#a76557')});
    }
  }
  const leaves=mat('步道花境叶丛','#fff',{map:maps.sprig,alphaTest:.43,side:THREE.DoubleSide,roughness:.87});
  const cards=instances(parent,new THREE.PlaneGeometry(),leaves,sprouts);
  if(cards){cards.castShadow=true;cards.receiveShadow=true;}
  instances(parent,new THREE.IcosahedronGeometry(1,0),mat('步道温色花境','#fff',{roughness:.79}),petals);
}

function riverstones(parent,mat,{left,max,north}) {
  const random=randomFrom(2619);
  const rocks=[];
  for(let i=0;i<2950;i++){
    const x=left+random()*(max-left);
    const below=random();
    const z=north(x)-1.0-below*8.8;
    const semimajor=.14+random()*.67;
    const color=new THREE.Color(i%3===0?'#82786d':'#61646a').multiplyScalar(.72+random()*.47);
    rocks.push({pos:[x,-.10+below*1.76,z],scale:[semimajor*(.93+random()),semimajor*(.37+random()*.34),semimajor*.86],
      rotation:[random()*.72,random()*Math.PI,random()*1.3],color});
  }
  instances(parent,new THREE.DodecahedronGeometry(1,0),mat('沾水的消落带卵石','#faf7ee',{
    roughness:.53,metalness:.04,flatShading:true,
  }),rocks);
}

function bankInscription(parent,{park,north,bankHeight}) {
  const words=[...'请勿在航道内游泳'];
  const cell=128;
  const map=texture(cell*words.length,cell,(ctx,width,height)=>{
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.font='bold 100px "Microsoft YaHei","PingFang SC",sans-serif';
    words.forEach((word,i)=>{
      ctx.fillStyle='#d8d1bb';
      ctx.fillRect(i*cell+4,3,cell-8,cell-6);
      ctx.fillStyle='#a34b43';
      ctx.fillText(word,(i+.5)*cell,height*.53,cell*.84);
    });
    const random=randomFrom(260515);
    ctx.globalCompositeOperation='destination-out';
    for(let i=0;i<7200;i++){
      ctx.fillStyle=`rgba(0,0,0,${.11+random()*.49})`;
      ctx.fillRect(random()*width,random()*height,.5+random()*2,1+random()*3);
    }
  });
  const paint=new THREE.MeshStandardMaterial({map,color:'#c6bfae',transparent:true,depthWrite:false,
    roughness:.96,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  words.forEach((_,i)=>{
    const center=-101+i*6.65;
    grid(parent,paint,4,3,(u,v)=>{
      const x=center+(u-.5)*4.77;
      const z=THREE.MathUtils.lerp(park(x)+5,north(x)-12.4,.46)+(u-.5)*-1.9+(v-.5)*-5.7;
      return [x,bankHeight(x,z)+.055,z];
    },{texture:(_,u,v)=>[(i+u)/words.length,v]});
  });
}

export function buildPromenade(parent,mat,maps,context) {
  const layer=group(parent,'滨江步道与下江台阶');
  const {park,pathY}=context;
  const mats={
    stone:mat('亲水台阶磨面花岗岩','#9b9185',{surface:'ashlar',roughness:.88}),
    soil:mat('树池花境地被','#5c5142',{surface:'grass',roughness:.96}),
    iron:mat('步道设施黑铁','#414748',{metalness:.26,roughness:.66}),
    railing:mat('步道扶手磨亮边','#636263',{metalness:.38,roughness:.40}),
    wood:mat('观景座椅与驿亭格栅','#7a5a3c',{surface:'wood',roughness:.71}),
    deck:mat('镇江阁观景台木铺面','#805f4b',{surface:'wood',roughness:.88}),
    grass:mat('镇江阁观景台草地','#777d4f',{surface:'grass',roughness:.94}),
    led:mat('步道阶灯与檐下灯','#e9bd81',{emissive:'#ffc07b',emissiveIntensity:2.55}),
  };
  riverStairs.forEach(x=>stairs(layer,mats,x,context));
  const shelterX=103;
  shelter(layer,mat,mats,pathY-.11,shelterX,walkZ(shelterX-5)+greenwayEdges.inland-4.0);
  for(const x of [2432,2580]) bench(layer,mats,x,pathY-.12,park(x)+1.15);
  pavilionSeating(layer,mats,context);
  planting(layer,mat,maps,mats,context);
  riverstones(layer,mat,context);
  bankInscription(layer,context);
  batchStatic(layer);
  layer.traverse(node=>{
    if(!node.isMesh) return;
    node.receiveShadow=true;
    if(node.material===mats.wood || node.material===mats.iron) node.castShadow=true;
  });
}

export function lampHalo() {
  return texture(128,128,(ctx,w,h)=>{
    const gradient=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
    gradient.addColorStop(0,'rgba(255,249,227,.79)');
    gradient.addColorStop(.12,'rgba(255,218,153,.34)');
    gradient.addColorStop(.35,'rgba(255,207,132,.15)');
    gradient.addColorStop(.68,'rgba(252,167,92,.039)');
    gradient.addColorStop(1,'rgba(248,153,82,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,w,h);
  });
}
