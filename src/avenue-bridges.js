import { batchStatic, beam, box, cylinder, grid, group } from './geometry.js';
import data from './avenue.json';
import context from './avenue-context.json';

function bridgeAxis(points) {
  const lengths=[0];
  for(let i=1;i<points.length;i++) lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  return (s,y,offset=0)=>{
    let i=1;
    while(i<points.length-1&&lengths[i]<s)i++;
    const a=points[i-1],b=points[i],length=lengths[i]-lengths[i-1];
    const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
    return [a[0]+(s-lengths[i-1])*dx-dz*offset,y,a[1]+(s-lengths[i-1])*dz+dx*offset];
  };
}

function levelBeam(node,material,a,b,width,height) {
  const dx=b[0]-a[0],dz=b[2]-a[2];
  const block=box(node,material,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,
    Math.hypot(dx,dz)+.02,height,width);
  block.rotation.y=-Math.atan2(dz,dx);
}

function deck(node,m,axis,length,height,width,piers) {
  for(let s=0;s<length;s+=22){
    const end=Math.min(s+22,length);
    levelBeam(node,m.girder,axis(s,height,0),axis(end,height,0),width,2.5);
    for(const side of [-1,1]) {
      beam(node,m.rail,axis(s,height+1.6,width*side*.48),axis(end,height+1.6,width*side*.48),.30,.56);
      if((s/22)%2===0)box(node,m.light,...axis(s,height+1.9,width*side*.48),.44,.26,.44);
    }
  }
  for(const s of piers) {
    const [x,,z]=axis(s,0);
    cylinder(node,m.pier,x,(height-2)*.5-1,z,2.7,3.1,height,10);
    beam(node,m.pier,axis(s,height-2.1,-width*.37),axis(s,height-2.1,width*.37),2.3,2.1);
  }
}

// The G50 portal has two straight crossheads. The Wujia tower opens into a
// curved lily crown with a pierced lattice, visible from either bank.
function suspensionTower(node,m,axis,s,height,top,width,style) {
  const lily=style==='lily',red=style==='red',body=lily?m.lily:red?m.red:m.hoist;
  const base=width*(lily?.67:.55),head=width*(lily?.51:.51);
  for(const side of [-1,1]){
    const foot=side*base,tip=side*head;
    levelBeam(node,m.pier,axis(s-5.8,1.2,foot),axis(s+5.8,1.2,foot),8.8,5.6);
    beam(node,body,axis(s,1,foot),axis(s,top,tip),lily?6.3:4.8,lily?7.4:5.9);
    for(const face of [-1,1]) beam(node,lily?m.cream:m.seam,
      axis(s+face*(lily?3.65:2.85),height+1,foot+(tip-foot)*height/top),
      axis(s+face*(lily?3.65:2.85),top-1.1,tip),.74,.46);
    levelBeam(node,body,axis(s-3.3,top+.55,tip),axis(s+3.3,top+.55,tip),lily?6.7:5.1,1.9);
  }
  const cross=(y,depth,thick,material)=>levelBeam(node,material,axis(s,y,-head),axis(s,y,head),depth,thick);
  cross(height-3.4,7,5.0,body);
  cross(top-2.4,6.1,4.2,body);
  if(!lily){
    if(red)cross(height+(top-height)*.52,5.3,3.8,body);
    return;
  }
  const spring=top-28;
  const curve=u=>axis(s,spring+11*Math.sqrt(Math.max(0,1-u*u)),head*u);
  for(let i=0;i<20;i++) beam(node,m.lily,curve(i/10-1),curve((i+1)/10-1),2.5,5.0);
  for(let i=0;i<4;i++){
    const u=-1+i*.5,v=u+.5,peak=axis(s,top-4.0,(u+.25)*head);
    beam(node,m.cream,curve(u),peak,1.28,2.65);
    beam(node,m.cream,peak,curve(v),1.28,2.65);
  }
}

function suspension(node,m,axis,lo,hi,height,top,width,style) {
  for(const s of [lo,hi]) {
    suspensionTower(node,m,axis,s,height,top,width,style);
  }
  for(const side of [-1,1]){
    const offset=width*side*.51,span=hi-lo;
    for(const [a,b,tail] of [[lo-span*.24,lo,-1],[lo,hi,0],[hi,hi+span*.24,1]]){
      const count=tail?12:48;
      const cable=u=>{
        const sag=tail?Math.pow(tail<0?u:1-u,1.5):(2*u-1)**2;
        return axis(a+(b-a)*u,height+4+(top-height-4)*sag,offset);
      };
      for(let i=0;i<count;i++){
        const u=i/count,p=cable(u);
        beam(node,style==='red'?m.redCable:m.cable,p,cable((i+1)/count),.96,1.02);
        if(i>0)beam(node,m.rope,axis(a+(b-a)*u,height+1,offset),p,.26,.28);
      }
    }
  }
}

function stayTowers(node,m,axis) {
  for(const [s,rise] of [[1740,75],[1950,53]]) {
    beam(node,m.pier,axis(s,-2,-7.2),axis(s,42,0),3.1,3.2);
    beam(node,m.pier,axis(s,-2,7.2),axis(s,42,0),3.1,3.2);
    for(const [ds,h,wide] of [[-2.7,rise*.88,2.6],[0,rise,3.1],[2.7,rise*.93,2.7]]){
      const y=25+h;
      levelBeam(node,m.red,axis(s+ds-wide*.5,(y+25)/2),axis(s+ds+wide*.5,(y+25)/2),4.15,y-25);
    }
    for(const side of [-1,1])for(let i=1;i<=12;i++){
      beam(node,m.rope,axis(s,25+rise*(.46+i*.039)),axis(s+side*(6+i*7.85),26),.34,.37);
    }
  }
}

function zhixiRamps(node,m,ground) {
  const ramps=group(node,'至喜三江桥北岸的环形匝道');
  // Elevations tie the mapped ramps to the avenue surface and the bridge deck.
  const profiles=[
    [431940509,25,21.6,8.4],[431940511,10.2,21.6,8.4],
    [723783694,21.6,10.2,8.4],[723783695,21.6,25,8.4],
    [970562944,10.2,25,8.4],[1016020434,25,13.8,8.4],
    [1119912867,25,25,14],[1171876567,13.8,10.2,8.4],
  ];
  for(const [id,start,end,width] of profiles) {
    const path=context.zhixiRamps[id],axis=bridgeAxis(path);
    const length=path.slice(1).reduce((sum,[x,z],i)=>sum+Math.hypot(x-path[i][0],z-path[i][1]),0);
    const height=u=>start+(end-start)*u*u*(3-2*u);
    const parts=Math.ceil(length/5),half=width*.5;
    grid(ramps,m.rampAsphalt,parts,1,(u,v)=>axis(u*length,height(u)+1.28,half-width*v));
    grid(ramps,m.girder,parts,1,(u,v)=>axis(u*length,height(u)-1.05,width*v-half));
    for(const side of [-1,1]) {
      const edge=side*half;
      const face=v=>side>0?v:1-v;
      grid(ramps,m.girder,parts,1,(u,v)=>axis(u*length,height(u)-1.05+2.3*face(v),edge));
      grid(ramps,m.rail,parts,1,(u,v)=>axis(u*length,height(u)+1.2+1.02*face(v),edge));
      for(let s=9;s<length-2;s+=26) {
        box(ramps,m.rampLight,...axis(s,height(s/length)+2.19,edge),.40,.19,.54);
        beam(ramps,m.rampReflector,axis(s-5,height((s-5)/length)+1.31,edge-side*.45),
          axis(s+3,height((s+3)/length)+1.31,edge-side*.45),.23,.07);
      }
    }
    for(let s=22;s<length-10;s+=43) {
      const [x,y,z]=axis(s,height(s/length)-1.08);
      const floor=ground(x,z)-.30;
      if(y-floor>2.8) cylinder(ramps,m.pier,x,(y+floor)*.5,z,1.3,1.58,y-floor,10);
    }
  }
}

function railway(node,m,axis) {
  for(const a of [604,879]) for(const side of [-1,1]){
    const rib=(u,chord)=>axis(a+275*u,24.5+48*4*u*(1-u)+(chord?3.5:0),side*(chord?6.15:5.7));
    for(let i=0;i<36;i++) {
      const u=i/36,v=(i+1)/36,p=rib(u,0),q=rib(v,0);
      for(const chord of [0,1])beam(node,m.arch,rib(u,chord),rib(v,chord),.92,1.06);
      beam(node,m.arch,i%2?p:rib(u,1),i%2?rib(v,1):q,.40,.50);
      if(i%2===0&&i>0){
        beam(node,m.rope,axis(a+275*u,25.3,side*5.7),p,.27,.29);
        if(side===1){
          beam(node,m.arch,rib(u,1),axis(a+275*u,p[1]+3.5,-6.15),.55,.64);
          beam(node,m.arch,rib(u,1),axis(a+275*v,q[1]+3.5,-6.15),.31,.42);
        }
      }
    }
  }
  for(const s of [604,879,1154]){
    levelBeam(node,m.pier,axis(s-4.9,10),axis(s+4.9,10),11,22);
    levelBeam(node,m.trim,axis(s-7.9,21),axis(s+7.9,21),13.8,3.2);
  }
  // The lit deck edge ties the two spans together in the night aerial photograph.
  for(let s=604;s<1154;s+=8.5) for(const side of [-1,1])
    beam(node,m.railWash,axis(s,24.35,side*6.58),axis(Math.min(s+8.35,1154),24.35,side*6.58),.27,.31);
  for(const side of [-1,1])
    levelBeam(node,m.railPierLight,axis(879+side*4.98,11,-5.40),axis(879+side*4.98,11,5.40),.18,15.2);
  for(let s=10;s<2030;s+=48){
    beam(node,m.rail,axis(s,25.1,-5.2),axis(s,32.9,-5.2),.20,.21);
    beam(node,m.rail,axis(s,32.75,-5.2),axis(s,32.75,4.6),.14,.15);
  }
}

function damWall(parent,m) {
  const outline=data.axes.dam;
  let a=outline[0],b=a,max=0;
  for(const p of outline)for(const q of outline){
    const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d>max){max=d;a=p;b=q;}
  }
  const axis=bridgeAxis([a,b]);
  const site=group(parent,'葛洲坝 · 远望混凝土闸坝');
  levelBeam(site,m.pier,axis(0,9),axis(max,9),40,20);
  levelBeam(site,m.girder,axis(0,20),axis(max,20),38,2.1);
  for(let s=14;s<max;s+=18){
    beam(site,m.pier,axis(s,-1,17),axis(s,23,11),4.0,6.4);
    beam(site,m.trim,axis(s,22,-14),axis(s,22,14),3.4,2.5);
  }
  for(const s of [max*.22,max*.69]){
    for(const v of [-12,12])for(const u of [-9,9])beam(site,m.hoist,axis(s+u,21,v),axis(s+u,37,v),1.2,1.4);
    levelBeam(site,m.hoist,axis(s-12,37,0),axis(s+12,37,0),27,3.6);
  }
  for(const [index,points] of data.axes.locks.entries()){
    const [a,b]=points,axis=bridgeAxis(points),run=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const half=index===0?17:9;
    for(const side of [-1,1]){
      levelBeam(site,m.pier,axis(-22,7,side*(half+2)),axis(run+30,7,side*(half+2)),4.3,17);
      levelBeam(site,m.trim,axis(-22,15.8,side*(half+2)),axis(run+30,15.8,side*(half+2)),4.44,.62);
      for(let u=4;u<run;u+=35){
        beam(site,m.rail,axis(u,16,side*(half+1)),axis(u,20.1,side*(half+1)),.22);
        box(site,m.light,...axis(u,20.2,side*(half+1)),.69,.46,.70);
      }
      if(!index){
        const tip=run+(side<0?71:111);
        levelBeam(site,m.pier,axis(run+27,4.1,side*(half+2)),axis(tip,4.1,side*(half+9)),3.4,10.6);
        levelBeam(site,m.trim,axis(run+27,9.6,side*(half+2)),axis(tip,9.6,side*(half+9)),3.65,.55);
        for(let s=run-31;s<run+28;s+=8.4){
          levelBeam(site,m.girder,axis(s,7.1,side*(half-.18)),axis(s+.19,7.1,side*(half-.18)),.28,14.4);
        }
      }
    }
    for(const u of [6,run-7]){
      for(const side of [-1,1]) {
        const outer=axis(u,8,side*half),middle=axis(u+half*.32,8);
        levelBeam(site,m.gate,outer,middle,1.15,13.3);
        for(const h of [3.4,6.1,8.8,11.5,14.45]){
          levelBeam(site,m.rail,axis(u+.66,h,side*half),axis(u+half*.32+.66,h),.38,.27);
        }
        for(let j=0;j<=5;j++){
          const off=side*half*j/5,s=u+half*.32*(1-j/5)+.68;
          beam(site,m.girder,axis(s,1.45,off),axis(s,14.53,off),.26,.47);
        }
      }
    }
  }
  // The six smaller openings lie on the dam line between the upstream lock heads.
  const [left,right]=data.axes.locks.map(lock=>lock[0]);
  const bays=bridgeAxis([left,right]),gap=Math.hypot(right[0]-left[0],right[1]-left[1]);
  const first=gap*.37,last=gap*.83;
  levelBeam(site,m.girder,bays(first,18.7),bays(last,18.7),14,2.6);
  for(let i=0;i<=6;i++){
    const s=first+(last-first)*i/6;
    levelBeam(site,m.trim,bays(s-2.5,8.1),bays(s+2.5,8.1),18.0,19.2);
    if(i<6)levelBeam(site,m.gate,bays(s+2.6,8.2),bays(s+(last-first)/6-2.6,8.2),1.0,13.9);
  }
  const trolley=first+12;
  for(const ds of [-8.6,8.6])for(const v of [-4.7,4.7]){
    beam(site,m.hoist,bays(trolley+ds,19.9,v),bays(trolley+ds*.89,31.3,v*.88),1.25,1.31);
  }
  for(const v of [-4.2,4.2])levelBeam(site,m.hoist,bays(trolley-10,31.4,v),bays(trolley+10,31.4,v),1.93,2.38);
  batchStatic(site);
}

export function buildAvenueBridges(parent,mat,ground) {
  const m={
    pier:mat('延伸段实心混凝土桥构','#afafa5',{surface:'concrete'}),
    girder:mat('沿江桥梁箱梁下缘','#697174',{surface:'concrete'}),
    rail:mat('桥面外护栏','#838c89',{roughness:.64}),
    trim:mat('桥闸浅色混凝土檐口','#d0c5ae',{roughness:.72,emissive:'#999079',emissiveIntensity:.20}),
    gate:mat('闸孔内侧钢板','#556965',{roughness:.79,emissive:'#65776d',emissiveIntensity:.26}),
    rope:mat('悬索桥吊杆与斜拉索','#c5c9c9',{roughness:.64,emissive:'#acb4bc',emissiveIntensity:.33}),
    cable:mat('主缆浅灰蓝涂装','#a0aeb3',{roughness:.69,emissive:'#9eabb0',emissiveIntensity:.30}),
    red:mat('公路大桥红门架与三江桥红塔','#b64239',{roughness:.71,emissive:'#d5543d',emissiveIntensity:.44}),
    redCable:mat('公路大桥暗红主缆','#a85447',{roughness:.72,emissive:'#b45d50',emissiveIntensity:.32}),
    seam:mat('桥塔红色棱线','#d4634d',{roughness:.78,emissive:'#c95e46',emissiveIntensity:.35}),
    lily:mat('伍家岗桥暖白花冠索塔','#e3d2ac',{surface:'concrete',emissive:'#dfb477',emissiveIntensity:.45}),
    cream:mat('花冠波纹与透空花格','#efe3c2',{roughness:.82,emissive:'#efcfa0',emissiveIntensity:.53}),
    arch:mat('宜万铁路钢管拱肋','#a0a1ab',{roughness:.68,emissive:'#a6abc5',emissiveIntensity:.41}),
    railWash:mat('宜万铁路桥临江蓝白灯线','#c9dbea',{emissive:'#71cafa',emissiveIntensity:2.15}),
    railPierLight:mat('宜万铁路桥共用桥墩淡紫受光','#727685',{emissive:'#bb75a0',emissiveIntensity:.56}),
    rampAsphalt:mat('至喜桥匝道路面','#54575a',{surface:'asphalt',roughness:.78,emissive:'#796e5d',emissiveIntensity:.12}),
    rampLight:mat('至喜桥匝道暖白灯','#eadaca',{emissive:'#fff0cf',emissiveIntensity:1.75}),
    rampReflector:mat('至喜桥匝道路缘反光','#b3a58c',{emissive:'#f4c88b',emissiveIntensity:.62}),
    hoist:mat('坝顶门机与大江桥暖色涂装','#c28546',{roughness:.66,emissive:'#b77942',emissiveIntensity:.35}),
    light:mat('桥面间隔轮廓灯','#f3dbbd',{emissive:'#e5c395',emissiveIntensity:1.7}),
  };
  damWall(parent,m);
  for(const [key,run,height,width,piers] of [
    ['zhixi',2200,25,31,[98,1303,1380,1460,1550,1650,2040,2113,2188]],
    ['rail',2055,24,13,[45,108,184,263,340,419,504,604,879,1154,1283,1370,1460,1550,1640,1730,1820,1910,2010]],
    ['wujia',1760,49,30,[50,118,212,310,1650,1730]],
    ['g50',1221,43,26,[26,1175,1215]],
  ]){
    const axis=bridgeAxis(data.axes[key]),node=group(parent,key+' 江桥');
    deck(node,m,axis,run,height,width,piers);
    if(key==='zhixi') {
      suspension(node,m,axis,165,1003,height,120,width,'ochre');
      stayTowers(node,m,axis);
      zhixiRamps(node,m,ground);
    }
    if(key==='rail') railway(node,m,axis);
    if(key==='wujia') suspension(node,m,axis,402,1562,height,157,width,'lily');
    if(key==='g50') suspension(node,m,axis,128,1088,height,117,width,'red');
    batchStatic(node);
  }
  const lit=Object.values(m).filter(material=>material.emissive?.getHex()>0)
    .map(material=>[material,material.emissiveIntensity]);
  return dusk=>{for(const [material,night] of lit)material.emissiveIntensity=night*(1-dusk*.92);};
}
