import * as THREE from 'three';
import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, beam, box, cylinder, footprintTop, grid, group, lettering, randomFrom, texture } from './geometry.js';
import data from './map.json';
import { accessRails, stairway } from './walk-access.js';
import { walkZ } from './walk-layout.js';

export function facadeSign(draw,face,label,center,y,width,height,color,offset=.22) {
  const vertical=label.includes('\n');
  const single=[...label].length===1;
  const map=texture(vertical||single?128:512,vertical?768:112,(ctx,w,h)=>{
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
  const plan=outwardOutline(data.wujia.buildings[id]);
  const faces=walls(plan);
  const riverFace=faces.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
  const main=id===1002203068;
  const top=grade+(main?13.55:7.4);
  const frontage=riverFace.length;
  const overhang=main?4.65:3.15;
  const depth=Math.min(...faces.map(face=>face.length))+2*overhang;
  const eave=u=>top+(main?(1.36*Math.sin(u*Math.PI*1.25)-.54*Math.sin(u*Math.PI*3.15)):Math.sin(u*Math.PI)*.65);
  const roofPoint=(u,v,dy)=>{
    const ridge=main?.46+.10*Math.sin(u*3.8):.52;
    const slope=v<ridge?v/ridge:(1-v)/(1-ridge);
    const pitch=(main?2.48+.53*Math.cos(u*7.8):1.15)*Math.pow(Math.max(0,slope),1.06);
    return riverFace.point(u*(frontage+2*overhang)-overhang,eave(u)+pitch+dy,overhang-v*depth);
  };
  for(const [edge,face] of faces.entries()) {
    const width=face.length;
    const long=width>30;
    draw.band(face,mats.terminalConcrete,0,grade-3.75,width,grade+.32,-.07,.19);
    draw.band(face,mats.darkRoof,0,top-.49,width,top+.16,-.19,.20);
    const bays=Math.max(2,Math.round(width/(main?3.44:3.13)));
    const step=width/bays;
    const random=randomFrom(id+edge);
    const floorLevels=main?[grade+.36,grade+4.08,grade+8.16,top-.44]:[grade+.36,grade+3.63,top-.67];
    for(let i=0;i<bays;i++) {
      const x=i*step;
      const closed=!long&&i%3===1;
      for(let floor=0;floor<floorLevels.length-1;floor++) {
        const y=floorLevels[floor], ceiling=floorLevels[floor+1];
        if(closed) {
          draw.panel(face,mats.terminalConcrete,x,y-.045,x+step,ceiling,.10);
          continue;
        }
        const on=random()>(floor===0?.16:.43);
        const room=on?5+Math.floor(random()*11):2;
        draw.panel(face,on?mats.concourse:mats.lobbyShadow,x+.085,y+.15,x+step-.08,ceiling-.23,-1.41,roomUV(room));
        draw.band(face,mats.darkRoof,x,y-.12,x+step,y+.13,-1.53,.105,mats.frame);
        draw.band(face,mats.frame,x+.031,y+.12,x+.167,ceiling-.15,-.18,.17);
        draw.band(face,mats.frame,x+step*.54,y+.13,x+step*.54+.059,ceiling-.14,-.13,.128);
        draw.panel(face,mats.terminalGlass,x+.084,y+.15,x+step-.09,ceiling-.23,.073);
        if(on&&floor>0) {
          draw.panel(face,portLights.low,x+.19,ceiling-.37,x+step-.27,ceiling-.308,-.49);
          draw.band(face,mats.frame,x+.18,y+1.15,x+step-.12,y+1.20,-.61,-.43);
        }
        if(floor===0&&on&&i%3===0) draw.panel(face,portLights.directory,x+.20,ceiling-.55,x+step-.35,ceiling-.35,.17);
      }
      if(main&&!long) draw.band(face,mats.terminalConcrete,x+.05,grade-.03,x+step-.08,grade+.23,-.07,1.1);
    }
    if(long||main) {
      const pairCount=Math.max(2,Math.round(width/(main?7.55:6.24)));
      const spacing=width/pairCount;
      for(let i=0;i<pairCount;i++) {
        const center=(i+.5)*spacing;
        const foot=face.point(center,grade+(main?.10:.24),main?1.92:1.04);
        for(const sign of [-1,1]) {
          const x=center+sign*spacing*.40;
          const y=top+(.31+.7*Math.sin(x/width*Math.PI));
          const head=face.point(x,y,main?2.96:1.83);
          beam(solid,mats.timber,foot,head,main?.34:.25,main?.43:.26);
          const lightPoint=t=>face.point(THREE.MathUtils.lerp(center,x,t),THREE.MathUtils.lerp(foot[1],y,t),
            THREE.MathUtils.lerp(main?1.92:1.04,main?2.96:1.83,t)+.245);
          if(i%5!==3) beam(solid,portLights.low,lightPoint(.043),lightPoint(.92),.045,.069);
          box(solid,mats.frame,...head,.49,.13,.50);
        }
        box(solid,mats.frame,...foot,.67,.23,.59);
      }
    }
    draw.panel(face,portLights.amber,.15,top-.259,width-.15,top-.177,.231);
  }
  grid(solid,mats.darkRoof,38,15,(u,v)=>roofPoint(u,v,.40),{texture:(_,u,v)=>[u*18,v*4.5]});
  grid(solid,mats.roofSoffit,38,15,(u,v)=>roofPoint(u,v,.012),{texture:(_,u,v)=>[u*31,v*7.7]});
  for(const v of [0,1]) {
    for(let i=0;i<30;i++) {
      beam(solid,mats.darkRoof,roofPoint(i/30,v,.223),roofPoint((i+1)/30,v,.223),.47,.33);
      beam(solid,portLights.low,roofPoint(i/30,v,.043),roofPoint((i+1)/30,v,.043),.047,.066);
    }
  }
  for(const u of [0,1]) for(let i=0;i<12;i++) {
    beam(solid,mats.darkRoof,roofPoint(u,i/12,.218),roofPoint(u,(i+1)/12,.218),.39,.32);
  }
  const ribs=main?69:26;
  for(let rafter=1;rafter<ribs;rafter++) {
    const u=rafter/ribs;
    for(const [a,b] of [[.003,.18],[.18,.45],[.45,.68],[.68,.997]]) {
      beam(solid,mats.timber,roofPoint(u,a,-.064),roofPoint(u,b,-.064),.084,.117);
      beam(solid,mats.standingSeam,roofPoint(u,a,.412),roofPoint(u,b,.412),.035,.044);
    }
  }
  footprintTop(solid,plan,grade+.23,mats.terminalConcrete);
  if(main) facadeSign(draw,riverFace,'三峡游客中心',frontage*.61,grade+8.55,15.3,1.04,'#e8eff0',.44);
}

function clockTower(solid,draw,mats,portLights,grade) {
  const [x,z]=[3488.1,-580.0];
  const width=6.2, depth=7.1, height=35.7;
  const plan=[[x-width/2,z-depth/2],[x+width/2,z-depth/2],[x+width/2,z+depth/2],[x-width/2,z+depth/2]];
  const dialMap=texture(128,128,(ctx,w,h)=>{
    ctx.translate(w/2,h/2);
    ctx.fillStyle='#8faaa3';
    ctx.beginPath(); ctx.arc(0,0,59,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#eaf2dc';
    ctx.beginPath(); ctx.arc(0,0,53,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#46625f'; ctx.lineWidth=2.6;
    for(let tick=0;tick<12;tick++) {
      ctx.beginPath(); ctx.moveTo(0,-51); ctx.lineTo(0,-43); ctx.stroke();
      ctx.rotate(Math.PI/6);
    }
    ctx.lineWidth=4.2;
    ctx.beginPath(); ctx.moveTo(-29,7); ctx.lineTo(0,0); ctx.lineTo(17,-34); ctx.stroke();
  });
  const clockFace=new THREE.MeshBasicMaterial({map:dialMap,transparent:true,depthWrite:false});
  for(const [index,face] of walls(plan).entries()) {
    draw.panel(face,mats.towerStone,0,grade,face.length,grade+height);
    const center=face.length*.52;
    const main=index===1;
    if(main) {
      draw.band(face,mats.frame,.48,grade+3.02,face.length-.48,grade+height-.63,.035,.18);
      draw.panel(face,mats.clockPanel,.68,grade+3.23,face.length-.68,grade+height-.85,.208,[0,0,1,1]);
      facadeSign(draw,face,'三\n峡\n游\n客\n中\n心',center,grade+5.35,2.55,21.25,'#d9f8ff',.262);
      draw.panel(face,clockFace,center-1.49,grade+29.00,center+1.49,grade+31.98,.271,[1,0,0,1]);
    } else {
      draw.panel(face,mats.towerWash,.04,grade+2.02,face.length-.04,grade+height-.75,.06,[0,0,1,1]);
      for(let floor=0;floor<4;floor++) {
        const y=grade+21.31+floor*3.15;
        draw.band(face,mats.frame,center-1.12,y,center+1.12,y+.49,-.028,.111);
      }
    }
    for(const u of [.13,face.length-.21]) {
      draw.band(face,mats.frame,u,grade+2.06,u+.093,grade+height-.13,.018,.241);
      draw.panel(face,index===1?portLights.amber:portLights.purple,u+.032,grade+2.07,u+.068,grade+height-.57,.249);
    }
    draw.band(face,mats.darkRoof,0,grade+height-.68,face.length,grade+height+.22,-.046,.29);
  }
  footprintTop(solid,plan,grade+height,mats.darkRoof);
  box(solid,mats.darkRoof,x,grade+height+.46,z,3.84,.90,4.36);
  for(const ox of [-2.44,2.44]) for(const oz of [-2.91,2.91]) {
    cylinder(solid,mats.frame,x+ox,grade+height+.69,z+oz,.037,.048,1.43,8);
  }
  for(const y of [.57,1.25]) for(const [a,b] of [[plan[0],plan[1]],[plan[1],plan[2]],[plan[2],plan[3]],[plan[3],plan[0]]]) {
    beam(solid,mats.frame,[x+(a[0]-x)*.80,grade+height+y,z+(a[1]-z)*.82],
      [x+(b[0]-x)*.80,grade+height+y,z+(b[1]-z)*.82],.051,.053);
  }
  cylinder(solid,mats.frame,x-.84,grade+height+2.06,z,.033,.043,2.5,7);
  cylinder(solid,portLights.purple,x-.84,grade+height+3.36,z,.066,.066,.10,8);
}

const pavingUV={texture:([x,,z])=>[x*.41,z*.41]};

function quayStairs(solid,mats,lights,context,x,width) {
  const {park,road,walkGround}=context;
  const inland=walkZ(x)-5.69, upper=park(x)+2.88;
  const center=t=>{
    const z=THREE.MathUtils.lerp(upper,inland,t);
    return [x-.71*Math.sin(t*Math.PI),walkGround(x,z)+.094,z];
  };
  stairway(solid,mats,center,width,23);
  accessRails(solid,mats,center,width,8);
  grid(solid,mats.tread,18,25,(u,v)=>{
    const px=x+(u-.5)*(width+16*(1-v)**2);
    const end=x===3703?road(px)+20.3:park(px)-13.85;
    const z=THREE.MathUtils.lerp(end,park(px)+2.92,v);
    return [px,walkGround(px,z)+.040,z];
  },pavingUV);
  for(const side of [-1,1]) {
    for(const t of [.10,.35,.64,.88]) {
      const [px,y,z]=center(t);
      const along=px+side*(width*.50+.37);
      box(solid,mats.riser,along,y+.23,z,.58,.55,.66);
      box(solid,lights.low,along-side*.295,y+.292,z,.041,.072,.29);
    }
  }
}

function gangway(solid,mats,lights,head,foot) {
  const center=t=>head.map((value,i)=>THREE.MathUtils.lerp(value,foot[i],t));
  const nx=foot[2]-head[2], nz=head[0]-foot[0], length=Math.hypot(nx,nz);
  const edge=(u,v,h)=>{
    const [x,y,z]=center(v);
    return [x+u*nx/length,y+h,z+u*nz/length];
  };
  grid(solid,mats.ramp,4,16,(u,v)=>edge((u-.5)*3.22,v,.019),pavingUV);
  accessRails(solid,mats,center,3.25,Math.ceil(length/2.5));
  for(const side of [-1,1]) {
    beam(solid,mats.frame,edge(side*1.47,0,-.205),edge(side*1.47,1,-.205),.22,.33);
    for(let rib=0;rib<9;rib++) {
      const v=.063+rib*.106;
      beam(solid,mats.pierPost,edge(side*1.48,v,-.19),edge(side*1.48,v+.048,-.39),.095,.088);
      if((rib+(side+1)/2)%2===0) {
        beam(solid,lights.low,edge(side*1.50,v,.115),edge(side*1.50,v+.024,.115),.035,.082);
      }
    }
  }
}

function quay(solid,mats,portLights,context) {
  const {north,walkGround}=context;
  const random=randomFrom(202605);
  const locations=[[3311,55,-23],[3390,65,26],[3484,71,-24],[3553,46,15]];
  for(const [x,width] of [[3460,8.55],[3568,9.2],[3703,9.8]]) quayStairs(solid,mats,portLights,context,x,width);
  for(const [index,[x,length,along]] of locations.entries()) {
    const z=north(x)+21+(index%2)*7;
    const angle=Math.atan2(north(x+10)-north(x-10),20);
    const pose=group(solid,'九码头浮趸与引桥');
    pose.position.set(x,0,z);
    pose.rotation.y=-angle;
    box(pose,mats.hull,0,.31,0,length,1.17,10.4);
    box(pose,mats.ramp,0,1.16,0,length+1.0,.39,10.83);
    box(pose,mats.darkRoof,-length*.035,4.3,-.25,length*.82,.32,6.8);
    box(pose,mats.hull,0,1.85,-.24,length*.85,1.02,6.15);
    for(const side of [-1,1]) {
      box(pose,portLights[side>0&&index%2===0?'low':'amber'],0,4.13,side*3.43,length*.82,.078,.12);
      const span=side>0?[[-length*.5,length*.5]]:[[-length*.5,along-1.87],[along+1.87,length*.5]];
      for(const [left,right] of span) {
        if(right-left<.10) continue;
        box(pose,mats.frame,(left+right)*.5,2.15,side*5.11,right-left,.065,.07);
      }
      for(let v=-length*.39;v<length*.37;v+=2.34) {
        const window=random()>.33?(random()>.53?portLights.cabinCool:portLights.cabinWarm):mats.frame;
        box(pose,window,v,3.02,side*3.03,1.97,1.33,.16);
        box(pose,mats.pierPost,v-.064,3.007,side*3.115,.041,1.32,.064);
        box(pose,mats.pierPost,v,2.96,side*3.09,.12,2.12,.13);
        if(side>0||Math.abs(v-along)>1.87) box(pose,mats.pierPost,v,1.72,side*5.12,.07,.90,.073);
      }
      for(let v=-length*.44;v<length*.47;v+=6.6) {
        box(pose,mats.rubber,v,.59,side*5.29,.36,.69,.31);
        box(pose,mats.frame,v,1.43,side*4.78,.28,.17,.22);
      }
    }
    const shoreX=x+along;
    const landZ=walkZ(shoreX)+2.53;
    const shoreZ=Math.max(north(shoreX)-9.64,landZ+1.04);
    const head=[shoreX,walkGround(shoreX,shoreZ)+.24,shoreZ];
    box(solid,mats.riser,shoreX,head[1]-.26,shoreZ-.32,4.05,.54,1.71);
    const landing=t=>{
      const z=THREE.MathUtils.lerp(landZ,shoreZ,t);
      return [shoreX,THREE.MathUtils.lerp(walkGround(shoreX,landZ)+.055,head[1],t),z];
    };
    stairway(solid,mats,landing,4.50,Math.max(3,Math.ceil((landing(0)[1]-head[1])/.16)));
    accessRails(solid,mats,landing,4.54,Math.max(2,Math.ceil((shoreZ-landZ)/2.2)));
    pose.updateMatrix();
    const foot=new THREE.Vector3(along,1.355,-5.26).applyMatrix4(pose.matrix).toArray();
    gangway(solid,mats,portLights,head,foot);
    if(index>=2) {
      const [px,py,pz]=landing(.21);
      box(solid,mats.frame,px-2.86,py+.67,pz,.096,1.26,.102);
      box(solid,mats.frame,px-2.86,py+1.17,pz,1.08,.39,.11);
      lettering(solid,'九码头',px-2.86,py+1.167,pz+.057,1.01,.34,
        {backing:'#2b3d40',ink:'#eeeece',glow:.25});
    }
  }
}

export function buildNineWharf(parent,mat,shared,context) {
  const pier=group(parent,'三峡游客中心及九码头');
  const solid=group(pier,'屋面、钟楼与浮动码头');
  const draw=facadeMesh(pier);
  const glass=mat('九码头旅客大厅玻璃','#647d80',{
    transparent:true,opacity:.31,depthWrite:false,roughness:.29,metalness:.21,envMapIntensity:1.21,
  });
  const lit=[];
  const light=(name,color,emissive,intensity,extra={})=>{
    const m=mat(name,color,{emissive,emissiveIntensity:intensity,...extra});
    lit.push([m,intensity]);
    return m;
  };
  const wash=(upper,center,base)=>texture(32,256,(ctx,w,h)=>{
    const light=ctx.createLinearGradient(0,0,0,h);
    light.addColorStop(0,upper); light.addColorStop(.56,center); light.addColorStop(1,base);
    ctx.fillStyle=light; ctx.fillRect(0,0,w,h);
  });
  const clockFaceWash=wash('#282e39','#3f474b','#ce8749');
  const clockReturnWash=wash('#363344','#74618f','#ae704b');
  const mats={
    terminalConcrete:mat('三峡游客中心桥台石材','#877f6f',{surface:'concrete'}),
    terminalGlass:glass,
    lobbyShadow:mat('港站较暗的室内与背墙','#657170',{map:shared.rooms.map,roughness:.58}),
    concourse:light('港站内部暖光','#bba17c','#ffcf8a',2.22,{map:shared.rooms.map,emissiveMap:shared.rooms.map}),
    darkRoof:mat('九码头深灰金属屋面','#394147',{surface:'concrete',side:THREE.DoubleSide}),
    standingSeam:mat('九码头钛灰屋面立边','#4b5354',{roughness:.43,metalness:.40}),
    roofSoffit:light('九码头挑檐木格栅','#705440','#e3a15e',.50,{surface:'wood',side:THREE.DoubleSide}),
    timber:light('港站木肋暖反光','#987456','#eb9852',.71),
    frame:mat('港站黑灰窗框与引桥栏杆','#343947',{metalness:.39}),
    towerStone:mat('九码头钟楼板缝石材','#767168',{surface:'concrete',roughness:.87}),
    clockPanel:light('钟楼临街深底及暖光','#aea2a0','#fff4e6',.89,{map:clockFaceWash,emissiveMap:clockFaceWash}),
    towerWash:light('钟楼转角淡紫及底部暖光','#b1a5a6','#f8ecff',.92,{map:clockReturnWash,emissiveMap:clockReturnWash}),
    pierPost:mat('九码头临水栏杆','#5a605d',{metalness:.32}),
    hull:mat('码头浮趸吃水漆','#314b57',{roughness:.69}),
    tread:mat('港站广场和踏步磨面花岗岩','#938c7d',{surface:'pavers',roughness:.87,side:THREE.DoubleSide}),
    riser:mat('九码头阶梯挡墙','#746f65',{surface:'ashlar',roughness:.91}),
    ramp:mat('码头引桥防滑钢板和浮桥面','#666d68',{surface:'concrete',roughness:.82,metalness:.22,side:THREE.DoubleSide}),
    rubber:mat('浮趸橡胶靠舷护块','#262d2e',{roughness:.93}),
  };
  mats.post=mats.pierPost;
  mats.rail=mats.frame;
  const lamps={
    amber:light('港站檐口与坡道暖光','#dcae77','#ffce84',2.26),
    cabinWarm:light('九码头舱窗暖光','#b8aa92','#efcda6',.76),
    cabinCool:light('九码头舱窗冷光','#a1b1b7','#e4e9e9',.58),
    purple:light('九码头钟楼边灯','#8d688f','#ba88be',.96),
    low:light('九码头淡金木肋与舷光','#b9b17d','#f3c982',1.36),
    directory:light('九码头小型导视灯箱','#d4cfac','#ece4bf',.97),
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
