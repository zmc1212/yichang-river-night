import { batchStatic, beam, box, cylinder, group } from './geometry.js';
import data from './avenue.json';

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

function suspension(node,m,axis,lo,hi,height,top,width) {
  for(const s of [lo,hi]) {
    for(const side of [-1,1]){
      beam(node,m.pier,axis(s,-1,width*.52*side),axis(s,top,width*.41*side),3.8,4.35);
      beam(node,m.trim,axis(s,height+5,width*.52*side),axis(s,top,width*.41*side),.47,4.46);
    }
    for(const h of [height-3,top-3])beam(node,m.pier,axis(s,h,-width*.46),axis(s,h,width*.46),3.72,4.07);
  }
  for(const side of [-1,1]){
    const offset=width*side*.415,span=hi-lo;
    for(const [a,b,tail] of [[lo-span*.24,lo,-1],[lo,hi,0],[hi,hi+span*.24,1]]){
      const count=tail?12:48;
      const cable=u=>{
        const sag=tail?Math.pow(tail<0?u:1-u,1.5):(2*u-1)**2;
        return axis(a+(b-a)*u,height+4+(top-height-4)*sag,offset);
      };
      for(let i=0;i<count;i++){
        const u=i/count,p=cable(u);
        beam(node,m.cable,p,cable((i+1)/count),.60,.65);
        if(i>0)beam(node,m.rope,axis(a+(b-a)*u,height+1,offset),p,.16,.16);
      }
    }
  }
}

function stayTowers(node,m,axis) {
  for(const [s,rise] of [[1740,75],[1950,53]]) {
    beam(node,m.pier,axis(s,-2,-7.2),axis(s,42,0),3.1,3.2);
    beam(node,m.pier,axis(s,-2,7.2),axis(s,42,0),3.1,3.2);
    beam(node,m.pier,axis(s,36),axis(s,25+rise),2.6,3.1);
    for(const side of [-1,1])for(let i=1;i<=11;i++){
      beam(node,m.rope,axis(s,25+rise*.60+i*rise*.035),axis(s+side*(8+i*8),26),.27,.27);
    }
  }
}

function railway(node,m,axis) {
  for(const a of [604,879]) for(const side of [-1,1]){
    const arch=u=>axis(a+275*u,24.5+48*4*u*(1-u),side*5.7);
    for(let i=0;i<26;i++) {
      const u=i/26,p=arch(u),q=arch((i+1)/26);
      beam(node,m.arch,p,q,1.02,1.15);
      if(i%2===0&&i>0){
        beam(node,m.rope,axis(a+275*u,25.3,side*5.7),p,.22,.24);
        if(side===1)beam(node,m.arch,p,axis(a+275*u,p[1],-5.7),.48,.51);
      }
    }
  }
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
      for(let u=4;u<run;u+=35)box(site,m.light,...axis(u,17.2,side*(half+1)),.47,.63,.47);
    }
    for(const u of [6,run-7]){
      for(const side of [-1,1]) {
        const outer=axis(u,8,side*half),middle=axis(u+half*.32,8);
        levelBeam(site,m.hoist,outer,middle,1.15,13.3);
        const [x,,z]=axis(u,17.2,side*(half+4.5));
        box(site,m.trim,x,17.2,z,8.2,4.1,4.8);
        box(site,m.rail,x,19.6,z,8.75,.47,5.33);
      }
    }
  }
  batchStatic(site);
}

export function buildAvenueBridges(parent,mat) {
  const m={
    pier:mat('延伸段实心混凝土桥构','#afafa5',{surface:'concrete'}),
    girder:mat('沿江桥梁箱梁下缘','#697174',{surface:'concrete'}),
    rail:mat('桥面外护栏','#838c89',{roughness:.64}),
    trim:mat('塔柱迎光面','#d0c5ae',{roughness:.72}),
    rope:mat('悬索桥吊杆与斜拉索','#a4a9aa',{roughness:.64}),
    cable:mat('主缆浅灰蓝涂装','#a0aeb3',{roughness:.69}),
    arch:mat('宜万铁路钢拱肋','#a05748',{roughness:.68}),
    hoist:mat('坝顶门机','#b46743',{roughness:.66}),
    light:mat('桥面间隔轮廓灯','#f3dbbd',{emissive:'#e5c395',emissiveIntensity:1.7}),
  };
  damWall(parent,m);
  for(const [key,run,height,width,piers] of [
    ['zhixi',2200,25,31,[98,1303,1380,1460,1550,1650,2040,2113,2188]],
    ['rail',2055,24,13,[45,108,184,263,340,419,504,604,879,1154,1283,1370,1460,1550,1640,1730,1820,1910,2010]],
    ['wujia',1760,49,30,[50,118,212,1545,1650,1730]],
    ['g50',1221,43,26,[26,1175,1215]],
  ]){
    const axis=bridgeAxis(data.axes[key]),node=group(parent,key+' 江桥');
    deck(node,m,axis,run,height,width,piers);
    if(key==='zhixi') {suspension(node,m,axis,165,1003,height,120,width);stayTowers(node,m,axis);}
    if(key==='rail') railway(node,m,axis);
    if(key==='wujia') suspension(node,m,axis,290,1450,height,152,width);
    if(key==='g50') suspension(node,m,axis,128,1088,height,117,width);
    batchStatic(node);
  }
  return dusk=>m.light.emissiveIntensity=1.7*(1-dusk*.92);
}
