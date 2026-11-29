import * as THREE from 'three';
import { facadeMesh, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, beam, box, cylinder, footprintTop, grid, group, randomFrom, texture } from './geometry.js';
import data from './map.json';

export function facadeSign(draw,face,label,center,y,width,height,color,offset=.22) {
  const vertical=label.includes('\n');
  const map=texture(vertical?128:512,vertical?768:112,(ctx,w,h)=>{
    const lines=label.split('\n');
    ctx.fillStyle=color;
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.font=`600 ${vertical?104:80}px "Microsoft YaHei",sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,w*.5,h*(i+.5)/lines.length,w*.96));
  });
  const material=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  draw.panel(face,material,center-width*.5,y,center+width*.5,y+height,offset,[1,0,0,1]);
}

function terminal(solid,draw,mats,id,grade,portLights) {
  const plan=data.wujia.buildings[id];
  const faces=walls(plan);
  const riverFace=faces.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
  const main=id===1002203068;
  const top=grade+(main?13.1:7.1);
  const frontage=riverFace.length;
  const depth=Math.min(...faces.map(face=>face.length))+4.6;
  const soffit=(u,v)=>top+Math.sin(Math.PI*u)*.53+Math.max(0,1-Math.abs(v-.54)*1.85)*(main?2.85:1.04);
  const roofPoint=(u,v,dy)=>riverFace.point(u*(frontage+4.6)-2.3,soffit(u,v)+dy,2.3-v*depth);
  for(const [edge,face] of faces.entries()) {
    const width=face.length;
    draw.panel(face,mats.terminalConcrete,0,grade-5.8,width,grade+.32);
    draw.band(face,mats.darkRoof,0,top-.60,width,top+.31,-.13,.30);
    const bays=Math.max(2,Math.round(width/(main?3.55:3.04)));
    const step=width/bays;
    const random=randomFrom(id+edge);
    for(let i=0;i<bays;i++) {
      const x=i*step;
      const upper=main?top-.85:top-1.35;
      const lower=grade+.46;
      const light=random()>.34;
      draw.panel(face,light?mats.concourse:mats.terminalGlass,x+.07,lower,x+step-.09,upper,.044,roomUV(light?5+Math.floor(random()*10):2));
      draw.band(face,mats.darkRoof,x,grade+(main?4.3:2.7),x+step,grade+(main?4.49:2.87),.03,.15);
      draw.band(face,mats.frame,x+.03,lower,x+.19,top-.35,.03,.32);
      if(main) {
        const lean=(i%2===0?1:-1)*step*.32;
        const foot=face.point(x+.60,grade-.24,.54), head=face.point(x+.60+lean,top+.54,1.38);
        beam(solid,mats.timber,foot,head,.34,.57);
        if(i%3!==0) beam(solid,portLights.low,face.point(x+.64,grade+.22,.84),face.point(x+.64+lean*.91,top-.95,1.62),.077,.081);
        if(i%3===1) draw.panel(face,mats.terminalGlass,x+.35,grade+.51,x+step-.45,grade+4.23,.058);
        if(i%2===1) draw.panel(face,portLights.amber,x+.41,grade+4.46,x+step-.30,grade+4.54,.171);
      }
    }
    draw.panel(face,portLights.amber,.12,top-.27,width-.12,top-.13,.34);
  }
  grid(solid,mats.darkRoof,22,7,(u,v)=>roofPoint(u,v,.47));
  grid(solid,mats.roofSoffit,22,7,(u,v)=>roofPoint(u,v,.03));
  for(const v of [0,1]) {
    for(let i=0;i<22;i++) {
      beam(solid,mats.darkRoof,roofPoint(i/22,v,.24),roofPoint((i+1)/22,v,.24),.48,.34);
      beam(solid,portLights.amber,roofPoint(i/22,v,.10),roofPoint((i+1)/22,v,.10),.096,.117);
    }
  }
  if(main) {
    for(let rafter=1;rafter<33;rafter++) {
      const u=rafter/33;
      beam(solid,mats.timber,roofPoint(u,.013,-.05),roofPoint(u,.54,-.07),.12,.18);
      beam(solid,mats.timber,roofPoint(u,.54,-.07),roofPoint(u,.987,-.05),.12,.18);
    }
  }
  footprintTop(solid,plan,grade+.23,mats.terminalConcrete);
  if(main) facadeSign(draw,riverFace,'三峡游客中心',frontage*.56,top-2.0,22,1.52,'#fff2d6',.59);
}

function clockTower(solid,draw,mats,portLights,grade) {
  const [x,z]=[3488.1,-580.0];
  const width=7.0, depth=8.1, height=36.9;
  const plan=[[x-width/2,z-depth/2],[x+width/2,z-depth/2],[x+width/2,z+depth/2],[x-width/2,z+depth/2]];
  const dialMap=texture(128,128,(ctx,w,h)=>{
    ctx.translate(w/2,h/2);
    ctx.fillStyle='#fff3df';
    ctx.beginPath(); ctx.arc(0,0,59,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#553944'; ctx.lineWidth=2.6;
    for(let tick=0;tick<12;tick++) {
      ctx.beginPath(); ctx.moveTo(0,-51); ctx.lineTo(0,-43); ctx.stroke();
      ctx.rotate(Math.PI/6);
    }
    ctx.lineWidth=4.2;
    ctx.beginPath(); ctx.moveTo(-29,7); ctx.lineTo(0,0); ctx.lineTo(17,-34); ctx.stroke();
  });
  const clockFace=new THREE.MeshBasicMaterial({map:dialMap,transparent:true,depthWrite:false});
  for(const face of walls(plan)) {
    draw.panel(face,mats.towerStone,0,grade,face.length,grade+height);
    const litFace=face.riverFacing||face.point(face.length*.5,0,0)[0]>x+width*.4;
    if(!litFace) continue;
    draw.panel(face,mats.towerWash,.24,grade+1.38,face.length-.24,grade+height-.65,.095);
    draw.panel(face,portLights.purple,.17,grade+2.51,.295,grade+height-.43,.14);
    draw.panel(face,portLights.purple,face.length-.31,grade+2.51,face.length-.20,grade+height-.43,.14);
    facadeSign(draw,face,'三\n峡\n游\n客\n中\n心',face.length*.52,grade+4.92,2.64,22,'#eff5ff',.26);
    const center=face.length*.52;
    draw.panel(face,clockFace,center-1.61,grade+29.97,center+1.61,grade+33.19,.255,[1,0,0,1]);
    for(let ring=0;ring<4;ring++) {
      const y=grade+height-1.16-ring*.23;
      draw.panel(face,mats.frame,.31,y,face.length-.32,y+.059,.15);
    }
  }
  footprintTop(solid,plan,grade+height,mats.darkRoof);
  box(solid,mats.darkRoof,x,grade+height+.5,z,4.1,1.00,4.8);
  cylinder(solid,mats.frame,x-.84,grade+height+2.2,z,.035,.047,2.4,7);
  cylinder(solid,portLights.purple,x-.84,grade+height+3.48,z,.065,.065,.12,8);
}

function quay(solid,mats,portLights,{north,park,pathY,bankHeight}) {
  const random=randomFrom(202605);
  const locations=[[3311,55,-23],[3390,65,26],[3484,71,-20],[3553,46,15]];
  for(const [index,[x,length,along]] of locations.entries()) {
    const z=north(x)+21+(index%2)*7;
    const angle=Math.atan2(north(x+10)-north(x-10),20);
    const pose=group(solid,'九码头浮趸与引桥');
    pose.position.set(x,0,z);
    pose.rotation.y=-angle;
    box(pose,mats.hull,0,.31,0,length,1.17,10.4);
    box(pose,mats.terminalConcrete,0,1.14,0,length+1.0,.43,10.83);
    box(pose,mats.darkRoof,-length*.035,4.3,-.25,length*.82,.32,6.8);
    box(pose,mats.hull,0,1.85,-.24,length*.85,1.02,6.15);
    for(const side of [-1,1]) {
      box(pose,portLights[side>0&&index%2===0?'low':'amber'],0,4.13,side*3.43,length*.82,.11,.15);
      box(pose,mats.frame,0,2.15,side*5.11,length+.36,.065,.07);
      for(let v=-length*.39;v<length*.37;v+=2.34) {
        const window=random()>.21?portLights.clock:mats.frame;
        box(pose,window,v,3.02,side*3.03,2.04,1.44,.16);
        box(pose,mats.pierPost,v,2.96,side*3.09,.12,2.12,.13);
        box(pose,mats.pierPost,v,1.72,side*5.12,.07,.90,.073);
      }
    }
    const shoreX=x+along;
    const shoreZ=north(shoreX)-18.4;
    const foot=[x+Math.cos(angle)*along,1.47,z+Math.sin(angle)*along-4.3];
    const head=[shoreX,bankHeight(shoreX,shoreZ)+.62,shoreZ];
    beam(solid,mats.darkRoof,head,foot,3.2,.37);
    for(const side of [-1,1]) {
      beam(solid,mats.frame,[head[0]+side*1.47,head[1]+1.07,head[2]],
        [foot[0]+side*1.47,foot[1]+1.05,foot[2]],.071);
      beam(solid,portLights.amber,[head[0]+side*1.42,head[1]+.12,head[2]],
        [foot[0]+side*1.42,foot[1]+.12,foot[2]],.082);
    }
  }

  for(let x=3341;x<3562;x+=9.2) {
    const z=park(x)+5.15;
    const n=park(x+3.5)+5.15;
    beam(solid,mats.pierPost,[x,pathY-.09,z],[x+3.5,pathY-.09,n],.24,.12);
    beam(solid,portLights.amber,[x+.12,pathY-.018,z+.06],[x+3.35,pathY-.018,n+.06],.114,.07);
  }
}

export function buildNineWharf(parent,mat,shared,context) {
  const pier=group(parent,'三峡游客中心及九码头');
  const solid=group(pier,'屋面、钟楼与浮动码头');
  const draw=facadeMesh(pier);
  const glass=mat('九码头旅客大厅玻璃','#45616a',{roughness:.31,metalness:.22});
  const lit=[];
  const light=(name,color,emissive,intensity,extra={})=>{
    const m=mat(name,color,{emissive,emissiveIntensity:intensity,...extra});
    lit.push([m,intensity]);
    return m;
  };
  const mats={
    terminalConcrete:mat('三峡游客中心桥台石材','#877f6f',{surface:'concrete'}),
    terminalGlass:glass,
    concourse:light('港站内部暖光','#ae9976','#f1d1a9',1.27,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    darkRoof:mat('九码头深灰金属屋面','#394147',{surface:'concrete',side:THREE.DoubleSide}),
    roofSoffit:mat('九码头挑檐木格栅','#705440',{surface:'wood',side:THREE.DoubleSide}),
    timber:light('港站木肋暖反光','#987456','#d79259',.31),
    frame:mat('港站黑灰窗框与引桥栏杆','#343947',{metalness:.39}),
    towerStone:light('码头塔竖向暖光','#806e65','#bb8e71',.31,{surface:'concrete'}),
    towerWash:light('九码头钟楼淡紫洗墙','#695a70','#c894c6',.49,{surface:'concrete'}),
    pierPost:mat('九码头临水栏杆','#5a605d',{metalness:.32}),
    hull:mat('码头浮趸吃水漆','#314b57',{roughness:.69}),
  };
  const lamps={
    amber:light('港站檐口与坡道暖光','#dcae77','#ffd49a',1.48),
    clock:light('九码头舱窗白光','#b0b9c1','#fff1d3',1.19),
    purple:light('九码头钟楼边灯','#8d688f','#ba88be',.96),
    low:light('九码头淡金木肋与舷光','#b9b17d','#edce89',.92),
  };
  const grade=context.pathY+.07;
  terminal(solid,draw,mats,1002203068,grade,lamps);
  terminal(solid,draw,mats,1002203069,grade,lamps);
  terminal(solid,draw,mats,1551918388,grade-3.1,lamps);
  clockTower(solid,draw,mats,lamps,grade);
  quay(solid,mats,lamps,context);
  draw.flush();
  batchStatic(solid);
  return dusk=>{
    for (const [material,strength] of lit) material.emissiveIntensity=strength*(1-.85*dusk);
  };
}
