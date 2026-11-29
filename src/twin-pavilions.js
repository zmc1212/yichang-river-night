import * as THREE from 'three';
import { beam, box, cylinder, grid, group, mesh, orb, texture, tube } from './geometry.js';
import { twinSquareX, walkZ } from './walk-layout.js';

const octagon=Array.from({length:9},(_,i)=>Math.PI/8+i*Math.PI/4);

function pavilionRoof(node,mats,eave,radius,rise) {
  for(let edge=0;edge<8;edge++) {
    const [a,b]=octagon.slice(edge,edge+2);
    const sample=(u,v)=>{
      const r=radius*(.072+.928*v), hip=1-4*u*(1-u);
      return [r*THREE.MathUtils.lerp(Math.cos(a),Math.cos(b),u),
        eave+rise*Math.pow(1-v,1.66)+.56*hip*Math.pow(v,5.8),
        r*THREE.MathUtils.lerp(Math.sin(a),Math.sin(b),u)];
    };
    grid(node,mats.tiles,19,16,sample,{texture:(_,u,v)=>[v*4.2,u*4.5]});
    grid(node,mats.underside,19,8,(u,v)=>{
      const [x,y,z]=sample(u,.52+.475*v);
      return [x,y-.164,z];
    },{texture:(_,u,v)=>[v*2.4,u*4.1]});
    for(let i=1;i<=17;i++) {
      const u=i/18;
      const line=[.17,.34,.53,.67,.83,.949,1.0].map(v=>{
        const [x,y,z]=sample(u,v);
        return [x,y+.067,z];
      });
      tube(node,i%5===0?mats.agedTile:mats.roll,line,.042,5);
      const tip=line.at(-1);
      orb(node,mats.roll,...tip,.063,.050,.058);
      const rafter=[.54,.76,.942,1.004].map(v=>{
        const [x,y,z]=sample(u,Math.min(1,v));
        return [x*v/Math.min(1,v),y-.169,z*v/Math.min(1,v)];
      });
      for(let j=1;j<rafter.length;j++) beam(node,mats.rafters,rafter[j-1],rafter[j],.072,.077);
    }
    const corner=sample(0,1);
    const hip=[.27,.50,.69,.88,1].map(v=>{
      const [x,y,z]=sample(0,v);
      return [x,y+.087,z];
    });
    hip.push([corner[0]*1.073,corner[1]+.30,corner[2]*1.073],
      [corner[0]*1.132,corner[1]+.62,corner[2]*1.132],
      [corner[0]*1.163,corner[1]+.91,corner[2]*1.163]);
    tube(node,mats.roll,hip,.065,7);
    orb(node,mats.agedTile,...hip.at(-1),.090,.063,.086);
    for(let part=0;part<16;part++) beam(node,mats.roll,sample(part/16,.986),sample((part+1)/16,.986),.118,.103);
  }
}

function octagonalPorch(node,mats,lamps) {
  const columns=octagon.map(a=>[Math.cos(a),Math.sin(a)]);
  for(const [radius,y,h,material] of [[5.08,.13,.30,mats.base],[4.97,.48,.43,mats.base],
    [4.91,.80,.30,mats.base],[5.01,1.01,.14,mats.rail],[4.87,1.13,.12,mats.rail]]) {
    cylinder(node,material,0,y,0,radius,radius,h,8).rotation.y=Math.PI/8;
  }
  for(let i=0;i<8;i++) {
    const [a,b]=columns[i], [c,d]=columns[i+1];
    const p=(f,y,r)=>[THREE.MathUtils.lerp(a,c,f)*r,y,THREE.MathUtils.lerp(b,d,f)*r];
    cylinder(node,mats.red,a*3.82,2.97,b*3.82,.142,.181,3.28,16);
    cylinder(node,mats.rail,a*3.82,1.35,b*3.82,.227,.269,.30,12);
    cylinder(node,mats.red,a*2.16,5.79,b*2.16,.104,.125,1.31,12);
    for(const [y,w,h] of [[4.43,.196,.27],[4.17,.14,.16],[3.915,.078,.088],[5.99,.14,.125]]) {
      const r=y>5.8?2.16:3.84;
      beam(node,mats.rafters,p(0,y,r),p(1,y,r),w,h);
    }
    beam(node,lamps.low,p(.05,4.34,3.64),p(.95,4.34,3.64),.024,.032);
    for(let step=0;step<10;step++) {
      const f=(step+.34)/10, t=(step+.73)/10;
      beam(node,mats.rafters,p(f,3.955,3.81),p(f,4.13,3.81),.041,.035);
      beam(node,mats.rafters,p(f,4.046,3.81),p(t,4.046,3.81),.041,.036);
      beam(node,mats.rafters,p(t,4.04,3.81),p(t,4.125,3.81),.032,.035);
    }
    if(i===1||i===5) {
      for(let step=0;step<6;step++) {
        const h=.184*step, pos=p(.5,h+.092,5.85-step*.296);
        const tread=box(node,mats.rail,...pos,2.01,.184,.44);
        tread.rotation.y=-(octagon[i]+Math.PI/8)+Math.PI/2;
      }
      for(const f of [.24,.76]) {
        beam(node,mats.rail,p(f,.79,5.80),p(f,1.71,4.51),.136,.17);
        beam(node,mats.rail,p(f,.34,5.80),p(f,1.30,4.51),.159,.21);
        for(const [r,y] of [[5.75,.52],[5.12,.85],[4.59,1.32]]) box(node,mats.rail,...p(f,y,r),.142,.62,.147);
      }
    } else {
      beam(node,mats.rail,p(.02,1.34,4.64),p(.98,1.34,4.64),.129,.35);
      beam(node,mats.rail,p(.01,1.81,4.64),p(.99,1.81,4.64),.136,.128);
      for(const f of [0,.33,.66]) {
        box(node,mats.rail,...p(f,1.6,4.64),.18,.74,.185);
        orb(node,mats.rail,...p(f,1.98,4.64),.096,.069,.098);
      }
      for(const f of [.17,.50,.83]) beam(node,mats.rail,p(f,1.49,4.64),p(f,1.76,4.64),.094,.086);
    }
  }
  pavilionRoof(node,mats,4.58,5.91,1.72);
  pavilionRoof(node,mats,6.34,3.49,1.62);
  for(const [y,w,h] of [[7.89,.29,.22],[8.11,.24,.23],[8.44,.14,.27]]) orb(node,mats.roll,0,y,0,w,h,w);
  cylinder(node,mats.agedTile,0,8.70,0,.017,.042,.38,9);
}

function carvedStone() {
  const engraving=texture(512,128,(ctx,w,h)=>{
    ctx.fillStyle='#767676'; ctx.fillRect(0,0,w,h);
    ctx.lineCap='round'; ctx.lineWidth=2.0;
    for(let i=0;i<9;i++) {
      const x=i*64;
      ctx.strokeStyle='#a8a8a8';
      ctx.beginPath();
      ctx.moveTo(x-13,70); ctx.bezierCurveTo(x+2,30,x+45,37,x+37,62);
      ctx.bezierCurveTo(x+30,83,x+3,75,x+11,60); ctx.bezierCurveTo(x+16,51,x+22,59,x+17,64);
      ctx.moveTo(x+42,87); ctx.bezierCurveTo(x+60,77,x+45,64,x+40,69);
      ctx.stroke();
    }
    ctx.strokeStyle='#ababab'; ctx.strokeRect(5,26,w-10,h-54);
    ctx.strokeStyle='#555'; ctx.strokeRect(8,30,w-16,h-62);
  });
  engraving.wrapS=engraving.wrapT=THREE.RepeatWrapping;
  engraving.colorSpace=THREE.NoColorSpace;
  return engraving;
}

function gateway(square,mats,lamps,pathY) {
  const gate=group(square,'云集路滨江公园石牌坊');
  gate.position.set(twinSquareX,pathY-.12,walkZ(twinSquareX)-49.6);
  gate.rotation.y=-.081;
  for(const x of [-8.24,-3.55,3.55,8.24]) {
    const inner=Math.abs(x)<5, top=inner?7.41:6.34;
    box(gate,mats.base,x,.16,0,1.54,.34,1.64);
    box(gate,mats.rail,x,.56,0,1.20,.58,1.28);
    box(gate,mats.base,x,.88,0,1.24,.15,1.31);
    box(gate,mats.rail,x,(top+.88)/2,0,.53,top-.88,.60);
    box(gate,mats.carved,x,top-.42,0,.58,.72,.643);
    box(gate,mats.rail,x,top-.045,0,.619,.095,.657);
    for(const z of [-.57,.57]) {
      const finial=orb(gate,mats.rail,x,.45,z,.19,.36,.19);
      finial.rotation.z=.18;
      orb(gate,mats.carved,x,.51,z+Math.sign(z)*.09,.15,.21,.115);
    }
  }
  for(const [x,span,top] of [[-5.90,5.47,5.17],[0,7.90,6.43],[5.90,5.47,5.17]]) {
    box(gate,mats.rail,x,top+.19,0,span+.30,.23,.98);
    box(gate,mats.carved,x,top-.15,0,span,.40,.79);
    box(gate,mats.base,x,top-.46,0,span-.14,.28,.81);
    box(gate,mats.carved,x,top-.76,0,span-.22,.31,.74);
    box(gate,mats.rail,x,top-.997,0,span-.29,.129,.83);
    for(const sign of [-1,1]) {
      const s=new THREE.Shape();
      s.moveTo(0,0); s.lineTo(1.06,0); s.quadraticCurveTo(.56,-.20,0,-.49); s.closePath();
      const g=new THREE.ExtrudeGeometry(s,{depth:.40,bevelSize:.028,bevelThickness:.025,bevelSegments:1});
      const bracket=mesh(gate,g,mats.carved,x+sign*(span*.5-.26),top-1.01,-.20);
      if(sign===1) bracket.rotation.y=Math.PI;
    }
  }
  const createLetters=texture(512,94,(ctx,w,h)=>{
    ctx.fillStyle='#e5bd7b'; ctx.font='700 63px SimSun, serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    [...'滨江公园'].forEach((char,i)=>ctx.fillText(char,w*(.175+.216*i),h*.5));
  });
  const lettering=new THREE.MeshBasicMaterial({map:createLetters,transparent:true,depthWrite:false,opacity:.92});
  for(const z of [-1,1]) {
    const name=mesh(gate,new THREE.PlaneGeometry(3.16,.43),lettering,0,5.971,z*.414);
    if(z<0) name.rotation.y=Math.PI;
    box(gate,lamps.low,0,5.663,z*.398,2.9,.028,.028);
  }
}

function plazaInlay(parent,walkGround) {
  const map=texture(384,384,(ctx,w,h)=>{
    ctx.translate(w*.5,h*.5);
    ctx.fillStyle='#9e9584';
    ctx.beginPath();ctx.arc(0,0,w*.493,0,Math.PI*2);ctx.fill();
    ctx.lineWidth=4;ctx.strokeStyle='#716a5e';
    for(const radius of [163,179]) {
      ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke();
    }
    ctx.strokeStyle='#665e50';ctx.lineWidth=5;
    ctx.beginPath();
    ctx.moveTo(-132,54);
    ctx.bezierCurveTo(-72,66,-52,26,-23,1);
    ctx.bezierCurveTo(7,-24,37,27,55,-3);
    ctx.bezierCurveTo(72,-25,48,-63,82,-107);
    ctx.bezierCurveTo(50,-91,21,-107,30,-136);
    ctx.bezierCurveTo(9,-123,10,-92,30,-62);
    ctx.bezierCurveTo(45,-31,21,-27,-19,-43);
    ctx.bezierCurveTo(-79,-66,-94,-16,-132,54);
    ctx.stroke();
    for(let i=0;i<6;i++) {
      ctx.beginPath();
      ctx.moveTo(14+i*7,12+i*6);
      ctx.quadraticCurveTo(85+i*5,30+i*8,111+i*5,91+i*4);
      ctx.stroke();
    }
  });
  const x=twinSquareX,z=walkZ(x)-18.4,y=walkGround(x,z)+.085;
  const surface=new THREE.MeshStandardMaterial({map,transparent:true,roughness:.91,depthWrite:false});
  mesh(parent,new THREE.PlaneGeometry(11.2,11.2),surface,x,y,z).rotation.x=-Math.PI/2;
}

export function buildTwinSquare(parent,mat,paving,lamps,{strip,walkGround,pathY}) {
  const square=group(parent,'双亭广场');
  const mats={
    base:mat('双亭台基水迹灰花岗岩','#828279',{surface:'ashlar',roughness:.89}),
    rail:mat('双亭栏板与牌坊浅花岗岩','#c3c3b9',{surface:'concrete',roughness:.81}),
    carved:mat('滨江牌坊石刻卷云','#a3a49a',{bumpMap:carvedStone(),bumpScale:.057,roughness:.84}),
    red:mat('双亭暗朱红木柱','#8f3d30',{surface:'wood',roughness:.56,emissive:'#784031',emissiveIntensity:.07}),
    rafters:mat('双亭青漆椽与透雕额枋','#406b56',{surface:'wood',roughness:.66}),
    underside:mat('双亭墨绿屋面底板','#344b3e',{surface:'wood',side:THREE.DoubleSide}),
    tiles:mat('双亭青绿琉璃瓦面','#426b56',{surface:'tile',roughness:.35,metalness:.19,envMapIntensity:.91,side:THREE.DoubleSide}),
    roll:mat('双亭高光筒瓦与翘脊','#3d785f',{roughness:.31,metalness:.19,envMapIntensity:1.26}),
    agedTile:mat('双亭深色筒瓦与宝顶','#315948',{roughness:.48,metalness:.10}),
  };
  strip(square,paving.stone,1034,1142,x=>[-56,17.4].map(offset=>{
    const z=walkZ(x)+offset;
    return [walkGround(x,z)+.064,z];
  }),1.68,(x,y,z)=>[x*.32,z*.32]);
  for(const offset of [-8.5,8.5]) {
    grid(square,paving.riser,1,32,(u,v)=>{
      const x=twinSquareX+offset+(u-.5)*.38;
      const z=walkZ(x)-50+v*42;
      return [x,walkGround(x,z)+.076,z];
    });
  }
  plazaInlay(square,walkGround);
  for(const x of [1057,1119]) {
    const z=walkZ(x)+9.55;
    const pavilion=group(square,'双层八角重檐亭');
    pavilion.position.set(x,walkGround(x,z)+.086,z);
    pavilion.rotation.y=.155;
    octagonalPorch(pavilion,mats,lamps);
    const warm=new THREE.SpotLight('#ebd1a4',17.5,8,.80,.94,2);
    warm.position.set(0,4.37,0);
    warm.target.position.set(0,1.03,0);
    pavilion.add(warm,warm.target);
    lamps.spots.push([warm,17.5]);
  }
  gateway(square,mats,lamps,pathY);
}
