import { AdditiveBlending, BufferGeometry, DoubleSide, Float32BufferAttribute, Points, ShaderMaterial, Vector4 } from 'three';
import { batchStatic, beam, box, cylinder, grid, group, tube } from './geometry.js';
import { upperBridgeMaterials } from './upper-avenue-lights.js';
import { highway, highwayPoint } from './highway-layout.js';
import {buildRailway, railDeckY, railwayMaterials} from './railway-bridge.js';
import {buildWujiaTower, wujiaMaterials, wujiaRoadMarkings} from './wujiagang-bridge.js';
import data from './avenue.json';
import context from './avenue-context.json';

const zhixiSplit=1980;
const pathLength=path=>path.slice(1).reduce((sum,[x,z],i)=>sum+Math.hypot(x-path[i][0],z-path[i][1]),0);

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

function suspensionTower(node,m,axis,s,height,top,width,style) {
  if(style==='lily')return buildWujiaTower(node,m,axis,s,height,top,width);
  const red=style==='red',body=red?m.red:m.zhixiPortal;
  const base=width*.55,head=width*.51;
  for(const side of [-1,1]){
    const foot=side*base,tip=side*head;
    levelBeam(node,red?body:m.pier,axis(s-5.8,1.2,foot),axis(s+5.8,1.2,foot),8.8,5.6);
    beam(node,body,axis(s,1,foot),axis(s,top,tip),4.8,5.9);
    if(!red)for(const face of [-1,1]) beam(node,m.seam,
      axis(s+face*2.85,height+1,foot+(tip-foot)*height/top),
      axis(s+face*2.85,top-1.1,tip),.74,.46);
    levelBeam(node,body,axis(s-3.3,top+.55,tip),axis(s+3.3,top+.55,tip),5.1,1.9);
  }
  const cross=(y,depth,thick,material)=>levelBeam(node,material,axis(s,y,-head),axis(s,y,head),depth,thick);
  cross(height-3.4,7,5.0,body);
  cross(top-2.4,6.1,4.2,body);
  if(red)cross(height+(top-height)*.52,5.3,3.8,body);
}

function suspension(node,m,axis,lo,hi,height,top,width,style,deckEnd=Infinity,bulbs) {
  for(const s of [lo,hi]) {
    suspensionTower(node,m,axis,s,height,top,width,style);
  }
  for(const side of [-1,1]){
    const offset=width*side*.51,span=hi-lo;
    const start=style==='red'?0:lo-span*.24;
    for(const [a,b,tail] of [[start,lo,-1],[lo,hi,0],[hi,Math.min(hi+span*.24,deckEnd),1]]){
      const lily=style==='lily';
      const count=tail?12:lily?76:48;
      const low=lily&&tail?10:height+4;
      const cable=u=>{
        const sag=tail?Math.pow(tail<0?u:1-u,lily?1.04:1.5):(2*u-1)**2;
        return axis(a+(b-a)*u,low+(top-low)*sag,offset);
      };
      if(lily) {
        const strand=Array.from({length:count+1},(_,i)=>cable(i/count));
        tube(node,m.wujiaCable,strand,.46,10);
        for(const rail of [-1,1]) {
          const guide=strand.map((p,i)=>axis(a+(b-a)*i/count,p[1]+.82,offset+rail*.43));
          tube(node,m.wujiaHanger,guide,.038,5);
        }
      }
      for(let i=0;i<count;i++){
        const u=i/count,p=cable(u);
        if(!lily)beam(node,style==='ochre'?m.zhixiCable:m.redCable,p,cable((i+1)/count),.96,1.02);
        if(style==='ochre'&&i%2===0)box(node,m.light,...p,.61,.53,.62);
        if(i>0&&!(lily&&tail)) {
          const hanger=lily?m.wujiaHanger:style==='red'?m.highwayHanger:m.rope;
          for(const ds of (lily?[-.32,.32]:[0])) {
            const chainage=a+(b-a)*u+ds;
            beam(node,hanger,axis(chainage,height+1,offset),axis(chainage,p[1],offset),.26,.28);
          }
        }
      }
      if(bulbs) {
        const intervals=Math.round((b-a)/18);
        for(let i=0;i<intervals;i++) {
          const p=cable((i+.5)/intervals);
          p[1]+=.65;
          bulbs.push([...p,1.0]);
        }
      }
    }
  }
}

function highwayLights(node,m,axis,length,height,width,bulbs) {
  const surface=height+1.29,edge=width/2;
  grid(node,m.highwayAsphalt,Math.ceil(length/10),1,(u,v)=>axis(length*u,surface,(.5-v)*width),
    {texture:(_,u,v)=>[length*u,(v-.5)*width]});
  for(const side of [-1,1]) {
    for(let s=highway.lampStart;s<length;s+=highway.lampStep) {
      const p=(h,reach)=>axis(s,surface+h,side*(edge-.46-reach));
      beam(node,m.rail,p(0,0),p(7.05,0),.15,.16);
      beam(node,m.rail,p(7.05,0),p(8.0,.48),.13,.13);
      beam(node,m.rail,p(8.0,.48),p(8.35,1.95),.11,.13);
      const lens=axis(s,surface+highway.lampHeight,side*(edge-highway.lampInset));
      box(node,m.light,...lens,.51,.18,.68);
      bulbs.push([...lens,1.24]);
    }
  }
  return cableLights(node,bulbs);
}

function cableLights(node,bulbs,red=false) {
  // Subpixel cable lamps and road lanterns share a draw call. Their footprint
  // uses the current render target so the water's reflection pass sees them too.
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(bulbs.flatMap(p=>p.slice(0,3)),3));
  geometry.setAttribute('power',new Float32BufferAttribute(bulbs.map(p=>p[3]),1));
  const material=new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,
    uniforms:{night:{value:1},pixels:{value:700},red:{value:Number(red)}},
    vertexShader:`attribute float power; uniform float pixels; uniform float red; varying float lampPower;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        float scale=pixels*projectionMatrix[1][1]/max(-2.*eye.z,1.);
        gl_PointSize=clamp(mix(3.2,.43,red)*power*scale+mix(1.4,2.55,red),mix(1.8,2.55,red),mix(13.,8.,red));
        lampPower=power*exp(-pow(max(-eye.z,0.)*mix(.00028,.00015,red),2.))*min(1.,scale*2.5);
      }`,
    fragmentShader:`uniform float night; uniform float red; varying float lampPower;
      void main(){
        float d=dot(gl_PointCoord-.5,gl_PointCoord-.5)*4.;
        if(d>1.)discard;
        vec3 light=vec3(1.,.26,.028)*1.7*exp(-4.5*d)+vec3(1.,.66,.19)*3.9*exp(-16.*d);
        light=mix(light,vec3(1.,.024,.049)*5.*exp(-2.8*d)+vec3(1.,.20,.16)*4.6*exp(-13.*d),red);
        gl_FragColor=vec4(light*lampPower*night,1.);
      }`});
  const points=new Points(geometry,material),viewport=new Vector4();
  points.name=red?'伍家岗主缆红色点灯':'公路大桥主缆金灯与桥面路灯';
  points.onBeforeRender=renderer=>{material.uniforms.pixels.value=renderer.getCurrentViewport(viewport).w;};
  node.add(points);
  return material.uniforms.night;
}

function highwayApproaches(node,m,ground,deckAxis,run,surface,width) {
  const approaches=context.g50Approaches.map((path,i)=>{
    const length=pathLength(path),mapped=bridgeAxis(path),near=i===0?length:0;
    const joint=deckAxis(i===0?0:run,0),source=mapped(near,0,highway.offset);
    function position(s,offset=0) {
      const p=mapped(s,0,offset+highway.offset),u=Math.abs(s-near)/length;
      const blend=u*u*(3-2*u);
      p[0]+=(joint[0]-source[0])*(1-blend);
      p[2]+=(joint[2]-source[2])*(1-blend);
      p[1]=surface*(1-blend)+(ground(p[0],p[2])+.12)*blend;
      return p;
    }
    const parts=Math.ceil(length/7);
    grid(node,m.approachAsphalt,parts,1,(u,v)=>position(u*length,(.5-v)*width));
    for(const side of [-1,1]){
      grid(node,m.approachSlope,parts,2,(u,v)=>{
        const s=u*length,edge=position(s,side*width*.5);
        const h=Math.max(0,edge[1]-ground(edge[0],edge[2],true));
        const p=position(s,side*(width*.5+v*Math.min(22,h*1.4+.4)));
        p[1]=edge[1]*(1-v)+(ground(p[0],p[2],true)-.10)*v;
        return p;
      });
    }
    return {length,position};
  });
  const [north,south]=approaches;
  return {start:-north.length,end:run+south.length,position(s,offset) {
    if(s<0)return north.position(north.length+s,offset);
    if(s>run)return south.position(s-run,offset);
    return deckAxis(s,surface,offset);
  }};
}

function highwayTraffic(node,mat,addTraffic,road) {
  const vehicles=group(node,'公路大桥双向四车道');
  const length=road.end-road.start;
  const animate=addTraffic(vehicles,mat,46,(fraction,time,lane,index)=>{
    const direction=lane<2?1:-1,speed=16+(index%7)*.72;
    const s=road.start+((fraction*length+direction*time*speed)%length+length)%length;
    const across=direction*(lane%2?6.5:2.8);
    const p=road.position(s,across),q=road.position(s+direction,across);
    return [...p,-Math.atan2(q[2]-p[2],q[0]-p[0])];
  });
  return (time,distance)=>{
    vehicles.visible=distance>18800;
    if(vehicles.visible)animate(time);
  };
}

function stayTowers(node,m,axis) {
  for(const [s,rise] of [[1740,75],[1950,53]]) {
    beam(node,m.pier,axis(s,-2,-7.2),axis(s,42,0),3.1,3.2);
    beam(node,m.pier,axis(s,-2,7.2),axis(s,42,0),3.1,3.2);
    for(const [ds,h,wide] of [[-2.7,rise*.88,2.6],[0,rise,3.1],[2.7,rise*.93,2.7]]){
      const y=25+h;
      const mid=s+ds,start=mid-wide*.5,end=mid+wide*.5;
      levelBeam(node,m.stayFace,axis(start,(y+25)/2),axis(end,(y+25)/2),4.15,y-25);
      for(const side of [-1,1]) {
        grid(node,m.stayWash,1,1,(u,v)=>axis(start+u*wide,25+v*(y-25),side*2.095));
      }
      for(const endFace of [start-.025,end+.025])
        grid(node,m.stayWash,1,1,(u,v)=>axis(endFace,25+v*(y-25),4.15*(u-.5)));
    }
    for(const side of [-1,1])for(let i=1;i<=12;i++){
      const top=axis(s,25+rise*(.46+i*.039)),foot=axis(s+side*(6+i*7.85),26);
      const blend=foot.map((v,j)=>v+(top[j]-v)*.22);
      beam(node,m.stayFoot,foot,blend,.34,.37);
      beam(node,m.stayCable,blend,top,.34,.37);
    }
  }
}

function roadLighting(node,m,axis,start,length,level,width) {
  const parts=Math.ceil(length/6),half=width*.5;
  grid(node,m.zhixiRoad,parts,1,(u,v)=>axis(start+u*length,level(u)+1.29,half-width*v),
    {texture:(_,u,v)=>[u*length,2*v-1]});
  for(const side of [-1,1]) {
    const edge=side*(half-.14);
    grid(node,m.zhixiCoping,parts,1,(u,v)=>axis(start+u*length,level(u)+1.39+.59*v,edge),
      {texture:(_,u,v)=>[u*length,v]});
    for(let s=2.7;s<length;s+=6.75)
      box(node,m.rampLight,...axis(start+s,level(s/length)+1.92,edge),.30,.105,.33);
  }
}

function elevatedRoad(node,m,ground,axis,length,height,width) {
  const parts=Math.ceil(length/5),half=width*.5;
  roadLighting(node,m,axis,0,length,height,width);
  grid(node,m.girder,parts,1,(u,v)=>axis(u*length,height(u)-1.05,width*v-half));
  for(const side of [-1,1]) {
    const edge=side*half;
    const face=v=>side>0?v:1-v;
    grid(node,m.girder,parts,1,(u,v)=>axis(u*length,height(u)-1.05+2.3*face(v),edge));
    grid(node,m.rail,parts,1,(u,v)=>axis(u*length,height(u)+1.2+1.02*face(v),edge));
    for(let s=9;s<length-2;s+=26) {
      beam(node,m.rampReflector,axis(s-5,height((s-5)/length)+1.31,edge-side*.45),
        axis(s+3,height((s+3)/length)+1.31,edge-side*.45),.23,.07);
    }
  }
  for(let s=22;s<length-10;s+=43) {
    const [x,y,z]=axis(s,height(s/length)-1.08);
    const floor=ground(x,z)-.30;
    if(y-floor>2.8)cylinder(node,m.pier,x,(y+floor)*.5,z,1.3,1.58,y-floor,10);
  }
}

function cityApproaches(node,m,ground,main) {
  return context.zhixiApproaches.map((path,index)=>{
    const surveyed=bridgeAxis(path),length=pathLength(path);
    const joint=main(zhixiSplit,0,index===0?7.75:-7.75);
    const axis=(s,y,offset=0)=>{
      const point=surveyed(s,y,offset),u=Math.max(0,Math.min(1,s/76));
      const correction=1-u*u*(3-2*u);
      point[0]+=(joint[0]-path[0][0])*correction;
      point[2]+=(joint[2]-path[0][1])*correction;
      return point;
    };
    elevatedRoad(node,m,ground,axis,length,()=>25,15.5);
    return {axis,length};
  });
}

function xibaShore(node,m,ground) {
  const bank=group(node,'西坝路与西坝四路沿街灯光');
  for(const [index,path] of context.xibaFront.entries()){
    const axis=bridgeAxis(path),length=pathLength(path),width=index===0?13:9;
    const surface=(s,offset)=>{
      const p=axis(s,0,offset);
      p[1]=ground(p[0],p[2],true)+.81;
      return p;
    };
    grid(bank,m.xibaRoad,Math.ceil(length/4),1,(u,v)=>surface(u*length,(.5-v)*width),
      {texture:(_,u,v)=>[u*length,v]});
    for(let s=0;s<length;s+=32){
      const [x,y,z]=surface(s,width*.46);
      cylinder(bank,m.rail,x,y+3.1,z,.078,.12,6.2,6);
      box(bank,m.xibaLamp,x,y+6.19,z,.66,.28,.78);
    }
  }
  batchStatic(bank);
}

function zhixiRamps(node,m,ground) {
  const ramps=group(node,'至喜三江桥北岸的环形匝道');
  const roads=new Map();
  // Elevations tie the mapped ramps to the avenue surface and the bridge deck.
  const profiles=[
    [431940509,25,21.6,8.4],[431940511,10.2,21.6,8.4],
    [723783694,21.6,10.2,8.4],[723783695,21.6,25,8.4],
    [970562944,10.2,25,8.4],[1016020434,25,13.8,8.4],
    [1171876567,13.8,10.2,8.4],
  ];
  for(const [id,start,end,width] of profiles) {
    const path=context.zhixiRamps[id],axis=bridgeAxis(path);
    const length=pathLength(path);
    const height=u=>start+(end-start)*u*u*(3-2*u);
    roads.set(id,{axis,length,height});
    elevatedRoad(ramps,m,ground,axis,length,height,width);
  }
  return [[431940509,723783694],[431940511,723783695]].map(ids=>ids.map(id=>roads.get(id)));
}

function bridgeTraffic(node,mat,addTraffic,axis,approaches,ramps) {
  const vehicles=group(node,'至喜桥与北岸匝道车流');
  const loopLength=ramps.map(pair=>pair[0].length+pair[1].length);
  const animate=addTraffic(vehicles,mat,74,(fraction,time,lane,index)=>{
    const speed=9.7+(index%7)*.43;
    let road=axis,s,y=26.34,across,direction;
    if(index%5<2) {
      const branch=index%5;
      const pair=ramps[branch],length=loopLength[branch];
      const distance=(fraction*length+time*speed*.68)%length;
      const part=distance<pair[0].length?pair[0]:pair[1];
      s=part===pair[0]?distance:distance-pair[0].length;
      road=part.axis;y=part.height(s/part.length)+1.34;
      direction=1;across=lane%2?.98:-.98;
    } else {
      direction=lane<2?1:-1;
      const approach=approaches[direction>0?0:1],mainLength=zhixiSplit+approach.length;
      s=((fraction*mainLength+time*speed*direction)%mainLength+mainLength)%mainLength;
      across=direction*(lane%2?10.2:5.0);
      if(s>=zhixiSplit){s-=zhixiSplit;road=approach.axis;across-=direction*7.75;}
    }
    const p=road(s,y,across),ahead=road(s+1.2,y,across);
    return [...p,-Math.atan2(ahead[2]-p[2],ahead[0]-p[0])+(direction<0?Math.PI:0)];
  });
  return (time,distance)=>{
    vehicles.visible=distance<3500;
    if(vehicles.visible)animate(time);
  };
}

function damWall(parent,m) {
  const outline=data.axes.dam;
  let a=outline[0],b=a,max=0;
  for(const p of outline)for(const q of outline){
    const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d>max){max=d;a=p;b=q;}
  }
  const axis=bridgeAxis([a,b]);
  const site=group(parent,'葛洲坝 · 远望混凝土闸坝');
  for(const path of data.axes.upperQuays) {
    let along=0;
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[a,b]=path[i],length=Math.hypot(a-x,b-z);
      grid(site,m.lockQuay,1,1,(u,v)=>[x+(a-x)*u,-.45+5.8*v,z+(b-z)*u],
        {texture:(_,u,v)=>[along+u*length,v]});
      along+=length;
    }
  }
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
  levelBeam(site,m.lockBand,bays(first,16.95,-9.18),bays(last,16.95,-9.18),.42,.57);
  for(let i=0;i<=6;i++){
    const s=first+(last-first)*i/6;
    levelBeam(site,m.trim,bays(s-2.5,8.1),bays(s+2.5,8.1),18.0,19.2);
    if(i<6){
      const next=first+(last-first)*(i+1)/6;
      levelBeam(site,m.gate,bays(s+2.6,8.2),bays(next-2.6,8.2),1.0,13.9);
      // Blue spill and the narrow warm sill sit on the upstream face.
      grid(site,m.lockSpill,1,1,(u,v)=>bays(s+2.55+(next-s-5.1)*u,8.0+7.3*v,-.53));
      levelBeam(site,m.lockSill,bays(s,4.6,-9.13),bays(next,4.6,-9.13),.35,.60);
    }
    levelBeam(site,m.lockCool,bays(s-1.1,13.1,-9.08),bays(s+1.1,13.1,-9.08),.18,8.7);
  }
  for(const [i,lock] of data.axes.locks.entries()){
    const axis=bridgeAxis(lock),half=i===0?17:9;
    levelBeam(site,m.lockBeam,axis(1.4,20.3,-half-3.4),axis(1.4,20.3,half+3.4),3.1,1.8);
    for(const side of [-1,1])
      levelBeam(site,m.lockSill,axis(-21,8.6,side*(half+4.17)),axis(17,8.6,side*(half+4.17)),.26,.55);
  }
  const trolley=first+12;
  for(const ds of [-8.6,8.6])for(const v of [-4.7,4.7]){
    beam(site,m.hoist,bays(trolley+ds,19.9,v),bays(trolley+ds*.89,31.3,v*.88),1.25,1.31);
  }
  for(const v of [-4.2,4.2])levelBeam(site,m.hoist,bays(trolley-10,31.4,v),bays(trolley+10,31.4,v),1.93,2.38);
  batchStatic(site);
}

export function buildAvenueBridges(parent,mat,ground,addTraffic) {
  const m={
    ...upperBridgeMaterials(mat),
    ...railwayMaterials(mat),
    ...wujiaMaterials(mat),
    pier:mat('延伸段实心混凝土桥构','#afafa5',{surface:'concrete'}),
    girder:mat('沿江桥梁箱梁下缘','#697174',{surface:'concrete'}),
    rail:mat('桥面外护栏','#838c89',{roughness:.64}),
    trim:mat('桥闸浅色混凝土檐口','#d0c5ae',{roughness:.72,emissive:'#999079',emissiveIntensity:.20}),
    gate:mat('闸孔内侧钢板','#556965',{roughness:.79,emissive:'#65776d',emissiveIntensity:.26}),
    rope:mat('悬索桥吊杆与斜拉索','#c5c9c9',{roughness:.64,emissive:'#acb4bc',emissiveIntensity:.33}),
    wujiaCable:mat('伍家岗桥受侧光的主缆','#906b50',{roughness:.67,emissive:'#a95642',emissiveIntensity:.23}),
    wujiaHanger:mat('伍家岗吊索浅色护套','#b2b4b0',{roughness:.72,emissive:'#9faac2',emissiveIntensity:.14}),
    wujiaEdge:mat('伍家岗桥缘暖白灯带','#d2bd97',{emissive:'#ffe2a9',emissiveIntensity:1.70}),
    red:mat('公路大桥红塔分层投光','#a95450',{roughness:.77,emissive:'#f8c5d5',emissiveIntensity:.87}),
    redCable:mat('公路大桥主缆涂层','#805449',{roughness:.72}),
    highwayHanger:mat('公路大桥浅灰吊杆','#96928b',{roughness:.72,emissive:'#b2aba3',emissiveIntensity:.14}),
    highwayGirder:mat('公路大桥红色钢箱梁','#943f37',{roughness:.74,emissive:'#a34030',emissiveIntensity:.24}),
    highwayAsphalt:mat('公路大桥四车道路面','#353432',{roughness:.91,emissive:'#ffb35e',emissiveIntensity:.27}),
    approachAsphalt:mat('公路大桥接线路面','#4b4947',{roughness:.94}),
    approachSlope:mat('公路大桥两岸接线边坡','#5e644e',{roughness:.96,side:DoubleSide}),
    seam:mat('桥塔红色棱线','#d4634d',{roughness:.78,emissive:'#c95e46',emissiveIntensity:.35}),
    lily:mat('伍家岗桥蜜橘色索塔','#cd8a32',{surface:'concrete',emissive:'#f39b33',emissiveIntensity:.95}),
    rampLight:mat('至喜桥匝道暖白灯','#eadaca',{emissive:'#fff0cf',emissiveIntensity:1.75}),
    rampReflector:mat('至喜桥匝道路缘反光','#b3a58c',{emissive:'#f4c88b',emissiveIntensity:.62}),
    hoist:mat('坝顶门机与大江桥暖色涂装','#c28546',{roughness:.66,emissive:'#b77942',emissiveIntensity:.35}),
    light:mat('桥面间隔轮廓灯','#f3dbbd',{emissive:'#e5c395',emissiveIntensity:1.7}),
  };
  m.red.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float portalY;')
      .replace('#include <project_vertex>','#include <project_vertex>\nportalY=(modelMatrix*vec4(transformed,1.)).y;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float portalY;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec3 face=inverseTransformDirection(normal,viewMatrix);
        float exposure=.20+.80*abs(dot(face,normalize(vec3(.86,.10,.51))));
        float feet=1.30*exp(-pow((portalY-3.5)/6.2,2.));
        float road=.90*exp(-pow((portalY-38.)/8.,2.));
        float wash=.32+.52*exp(-max(portalY-39.,0.)/40.);
        vec3 paint=mix(vec3(1.,.42,.60),vec3(1.,.93,.95),min(1.,feet+road));
        totalEmissiveRadiance*=paint*exposure*(wash+feet+road);
      `);
  };
  m.highwayAsphalt.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 roadway;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nroadway=uv;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 roadway;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float bay=(fract((roadway.x-13.)/35.+.5)-.5)*35.;
        float crossRoad=(abs(roadway.y)-12.)/8.;
        totalEmissiveRadiance*=.06+.86*exp(-bay*bay/89.-crossRoad*crossRoad);
      `);
  };
  m.lily.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float towerHeight;')
      .replace('#include <project_vertex>','#include <project_vertex>\ntowerHeight=(modelMatrix*vec4(transformed,1.)).y;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float towerHeight;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec3 face=inverseTransformDirection(normal,viewMatrix);
        float flood=.18+.85*max(0.,dot(face,normalize(vec3(.93,.11,-.36))));
        float crown=smoothstep(132.,156.,towerHeight);
        float pier=.27+.91*exp(-pow((towerHeight-62.)/38.,2.))+.75*crown;
        totalEmissiveRadiance*=flood*pier*mix(vec3(1.,.78,.62),vec3(1.14,1.,.84),crown);
      `);
  };
  damWall(parent,m);
  xibaShore(parent,m,ground);
  let zhixiTraffic,lowerTraffic,highwayLamps,wujiaLamps;
  for(const [key,run,height,width,piers] of [
    ['zhixi',zhixiSplit,25,31,[98,1303,1380,1460,1550,1650]],
    ['rail',2055,railDeckY,13,[45,108,184,263,340,419,504,1283,1370,1460,1550,1640,1730,1820,1910,2010]],
    ['wujia',1760,49,31.5,[50,118,212,310,1650,1730]],
    ['g50',highway.run,highway.surface-1.29,highway.width,[26,1175,1215]],
  ]){
    const node=group(parent,key+' 江桥');
    const axis=key==='g50'?highwayPoint:bridgeAxis(data.axes[key]);
    deck(node,key==='g50'?{...m,girder:m.highwayGirder}:m,axis,run,height,width,piers);
    if(key==='zhixi') {
      roadLighting(node,m,axis,0,run,()=>height,width);
      suspension(node,m,axis,165,1003,height,120,width,'ochre');
      stayTowers(node,m,axis);
      const approaches=cityApproaches(node,m,ground,axis);
      const ramps=zhixiRamps(node,m,ground);
      zhixiTraffic=bridgeTraffic(node,mat,addTraffic,axis,approaches,ramps);
    }
    if(key==='rail') buildRailway(node,m,axis);
    if(key==='wujia') {
      const bulbs=[];
      suspension(node,m,axis,402,1562,height,157,width,'lily',run,bulbs);
      wujiaLamps=cableLights(node,bulbs,true);
      roadLighting(node,m,axis,0,run,()=>height,width);
      wujiaRoadMarkings(node,m,axis,run,height);
      // The low lighting sits in the railing, leaving the span free of lamp poles.
      for(const side of [-1,1]) {
        const edge=side*width*.5;
        grid(node,m.wujiaEdge,Math.ceil(run/18),1,(u,v)=>axis(u*run,height+.86+(side>0?v:1-v)*.52,edge));
      }
    }
    if(key==='g50') {
      const bulbs=[];
      suspension(node,m,axis,highway.north,highway.south,height,highway.top,width,'red',run,bulbs);
      highwayLamps=highwayLights(node,m,axis,run,height,width,bulbs);
      const road=highwayApproaches(node,m,ground,axis,run,height+1.30,width);
      lowerTraffic=highwayTraffic(node,mat,addTraffic,road);
    }
    batchStatic(node);
  }
  const lit=Object.values(m).filter(material=>material.emissive?.getHex()>0)
    .map(material=>[material,material.emissiveIntensity]);
  return {animate(time,distance){zhixiTraffic(time,distance);lowerTraffic(time,distance);},
    setDusk(dusk){
      for(const [material,night] of lit)material.emissiveIntensity=night*(1-dusk*.92);
      highwayLamps.value=1-dusk*.96;
      wujiaLamps.value=1-dusk*.96;
    }};
}
