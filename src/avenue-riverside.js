import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, grid, group, instances, randomFrom } from './geometry.js';
import { across, avenueSection, coreEnd, coreStart, fromWater } from './avenue-layout.js';
import data from './avenue.json';
import bailinBanks from './bailin-banks.json';
import {craneSite} from './zhongnan-layout.js';
import {harborVessel} from './boat.js';

const floor=9.35;

function tributary(parent,m,mat,ground) {
  const creek=group(parent,'柏临河两岸护坡与河口桥');
  const rng=randomFrom(15144),reeds=[];
  const silt=mat('柏临河消落草滩','#676b49',{surface:'grass',side:THREE.DoubleSide,roughness:.98});
  const levee=mat('柏临河堤路磨旧铺面','#797366',{surface:'pavers',side:THREE.DoubleSide,roughness:.95});
  const edges=[15100,15190].map(avenueSection);
  const toes=edges.map(s=>across(s,s.bank,0));
  function riverbankHeight(x,z){
    const u=THREE.MathUtils.clamp((x-toes[0][0])/(toes[1][0]-toes[0][0]),0,1);
    const back=THREE.MathUtils.lerp(toes[0][2],toes[1][2],u)-z;
    if(back<=.4)return Math.max(-.75,1.0+(back-.4)*.43);
    if(back<5.9)return THREE.MathUtils.lerp(1,4.62,(back-.4)/5.5);
    if(back<8.2)return 4.62+(back-5.9)*.01;
    if(back<15.4)return THREE.MathUtils.lerp(4.64,8.99,(back-8.2)/7.2);
    return Math.min(9.35,8.99+(back-15.4)*.62);
  }
  // World Imagery, 2025-03-26. Each section gives the two wetted edges and
  // the two paths in site metres. The asymmetric grassy shelves widen downstream.
  for(const side of [-1,1]){
    const bank=side<0?1:2,path=bank+2;
    for(let i=1;i<bailinBanks.length;i++){
      const a=bailinBanks[i-1],b=bailinBanks[i],length=b[0]-a[0];
      function section(row) {
        const [z]=row,wet=row[bank],outer=row[path];
        const pathWidth=1.65*(1-THREE.MathUtils.smoothstep(z,-813,-785));
        const rise=1-.73*THREE.MathUtils.smoothstep(z,-770,-674);
        const join=outer+side*42;
        return [[wet-side*1.6,-.52],[wet+side*3.6,.89*rise],
          [THREE.MathUtils.lerp(wet,outer,.66),3.9*rise],[outer-side*pathWidth,6.65*rise],
          [outer+side*pathWidth,6.68*rise],[outer+side*7,7.35*rise],[join,ground(join,z,true)+.66]];
      }
      const first=section(a),last=section(b);
      function edge(u,index,v) {
        const z=THREE.MathUtils.lerp(a[0],b[0],u);
        const coordinate=k=>THREE.MathUtils.lerp(THREE.MathUtils.lerp(first[index][k],last[index][k],u),
          THREE.MathUtils.lerp(first[index+1][k],last[index+1][k],u),v);
        const x=coordinate(0);
        return [x,Math.min(coordinate(1),riverbankHeight(x,z)),z];
      }
      const strips=[m.lower,silt,silt,levee,m.grass,m.grass];
      for(const [index,material] of strips.entries()){
        if(index===3&&first[3][0]===first[4][0]&&last[3][0]===last[4][0])continue;
        grid(creek,material,Math.ceil(length/5),2,(u,v)=>edge(u,index,side>0?v:1-v),
          {texture:([x,y,z])=>[(x+z)*.22,(y+z*.4)*.37]});
      }
      for(let j=0;j<length*.53;j++){
        const u=rng(),k=.70+rng()*.65,pos=edge(u,1,rng()*.52);
        if(pos[1]>.02)reeds.push({pos,rotation:[0,rng()*6.28,0],scale:[k,k,k]});
      }
    }
  }
  const s=avenueSection(15144);
  const node=group(creek,'柏临河桥面边梁');node.position.set(...across(s,0,floor-1));node.rotation.y=-Math.atan2(s.tz,s.tx);
  box(node,m.curb,0,0,0,89,1.75,36.8);
  for(const x of [-29.7,29.7]){
    for(const z of [-8.2,8.2])cylinder(node,m.curb,x,-4.87,z,1.42,1.71,8.85,12);
    box(node,m.curb,x,-1.22,0,3.1,1.08,21.4);
  }
  for(const z of [-18.3,18.3]){
    box(node,m.curb,0,.01,z,90.2,1.96,.74);
    for(const h of [1.48,2.03])beam(node,m.metal,[-45,h,z],[45,h,z],.092);
    for(let x=-45;x<=45;x+=3)beam(node,m.metal,[x,.95,z],[x,2.06,z],.085);
  }
  for(let z=-15;z<=16;z+=5)box(node,m.curb,0,-1.10,z,85,.89,.78);
  for(const x of [-43,43])box(node,m.curb,x,-3.55,0,2.1,7.51,36.8);
  const stems=new THREE.BufferGeometry(),blades=[];
  for(let i=0;i<9;i++){
    const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a),r=.25+.29*(i%3);
    blades.push(dx*.14-dz*.11,0,dz*.14+dx*.11,dx*.14+dz*.11,0,dz*.14-dx*.11,dx*r,1.07+(i%4)*.16,dz*r);
  }
  stems.setAttribute('position',new THREE.Float32BufferAttribute(blades,3));stems.computeVertexNormals();
  instances(creek,stems,m.grass,reeds);
  batchStatic(creek);
}

function portGarden(parent,m,mat) {
  const rnd=randomFrom(791),sedges=[],blooms=[];
  const pink=mat('宜港花境小花','#b27b77',{roughness:.95});
  const grass=mat('滨江芒草与地被','#9ba879',{roughness:.91,side:THREE.DoubleSide});
  const soil=mat('宜港花境褐土','#655d4b',{surface:'grass',side:THREE.DoubleSide});
  const curve=x=>27+6.2*Math.sin(x*.057)+3.25*Math.cos(x*.122);
  const surface=(u,v,offset,width,y)=>{
    const x=-84+u*168;
    return [x,y,curve(x)+offset+width*v];
  };
  const uv={texture:([x,,z])=>[x*.36,z*.36]};
  grid(parent,m.paving,112,4,(u,v)=>surface(u,v,0,4.4,.103),uv);
  for(const z of [-.16,4.4]) grid(parent,m.curb,112,1,(u,v)=>surface(u,v,z,.16,.12),uv);
  for(const [a,b,off] of [[-79,-32,6.1],[-26,-4,6.0],[9,42,-4.1],[49,77,6.2]]){
    grid(parent,soil,40,3,(u,v)=>{
      const x=a+(b-a)*u,w=(.2+Math.sin(u*Math.PI))*2.45;
      return [x,.115,curve(x)+off+(v-.5)*w];
    },uv);
    for(let i=0;i<(b-a)*22;i++){
      const u=rnd(),x=a+(b-a)*u,w=(.2+Math.sin(u*Math.PI))*2.45;
      const z=curve(x)+off+(rnd()-.5)*w,k=.51+rnd()*.68;
      const color=new THREE.Color().setHSL(.14+rnd()*.10,.25+rnd()*.20,.32+rnd()*.25);
      sedges.push({pos:[x,.13,z],scale:[k,k,k],rotation:[0,rnd()*6.28,0],color});
      if(i%4===0)blooms.push({pos:[x,.18+.26*k,z],scale:[.078*k,.095*k,.095*k]});
    }
  }
  const leaf=new THREE.BufferGeometry(),blades=[];
  for(let i=0;i<7;i++){
    const a=i*2.40,r=.22+i*.029,x=Math.cos(a)*r,z=Math.sin(a)*r;
    blades.push(-z*.23,0,x*.23,z*.23,0,-x*.23,x,.24+(i%3)*.1,z);
  }
  leaf.setAttribute('position',new THREE.Float32BufferAttribute(blades,3));leaf.computeVertexNormals();
  instances(parent,leaf,grass,sedges);instances(parent,new THREE.IcosahedronGeometry(1,0),pink,blooms);
  for(let x=-72;x<80;x+=18){
    const z=curve(x)+5.40;
    cylinder(parent,m.metal,x,.53,z,.086,.13,1.02,10);
    cylinder(parent,m.lamp,x,1.01,z,.102,.102,.13,10);
    cylinder(parent,m.metal,x,1.105,z,.15,.14,.085,10);
  }
}

function parkEntrances(parent,m,mat) {
  const groupNode=group(parent,'码头与游园入口铺装');
  for(const [distance,position,half,span] of [[craneSite.distance,[craneSite.x,craneSite.z],5.4,35],
    [9609,data.marks[1058306288],5.4,33],[20528,data.marks[9776555283],9.1,88]]){
    const s=avenueSection(distance),[mx,mz]=position;
    if(distance===craneSite.distance){
      const garden=group(groupNode,'宜港临水花带');
      garden.position.set(mx,floor+.11,mz);garden.rotation.y=-Math.atan2(s.tz,s.tx);
      portGarden(garden,m,mat);
      continue;
    }
    const start=across(s,17.6,floor+.14),end=[mx,floor+.14,mz];
    const point=(u,v)=>{
      const width=half+3.2*(2*u-1)**4;
      return [THREE.MathUtils.lerp(start[0],end[0],u)+s.tx*(v-.5)*2*width,
        floor+.141,THREE.MathUtils.lerp(start[2],end[2],u)+s.tz*(v-.5)*2*width];
    };
    grid(groupNode,m.paving,18,8,point,{texture:([x,,z])=>[x*.30,z*.30]});
    for(const v of [.02,.968])grid(groupNode,m.curb,18,1,(u,f)=>{
      const [x,y,z]=point(u,v+f*.012);return [x,y+.014,z];
    });
    const terrace=group(groupNode,'休息座沿');terrace.position.set(mx,floor+.11,mz);terrace.rotation.y=-Math.atan2(s.tz,s.tx);
    for(const side of [-1,1]) for(const dz of [-8,5]){
      const px=side*(span*.5+1.7);
      box(terrace,m.curb,px,.24,dz,1.09,.45,4.2);
      for(let bar=0;bar<5;bar++)box(terrace,m.bark,px-.4+bar*.20,.51,dz,.175,.09,4.13);
    }
  }
  batchStatic(groupNode,480);
}

function junctions(parent,m) {
  const node=group(parent,'沿江大道支路口、人行横道与等候区');
  const crossings=[];
  for(const [distance,,points] of data.junctions) {
    if(distance>coreStart&&distance<coreEnd)continue;
    const s=avenueSection(distance);
    const first=across(s,-12.58,floor);
    const polyline=[[first[0],first[2]],...points.slice(1)];
    for(let i=1;i<polyline.length;i++){
      const [ax,az]=polyline[i-1],[bx,bz]=polyline[i],dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
      if(len<.2)continue;
      grid(node,m.road,1,1,(u,v)=>[ax+dx*u-(v-.5)*10.3*dz/len,floor+.17,az+dz*u+(v-.5)*10.3*dx/len],
        {texture:([x,,z])=>[x*.33,z*.33]});
    }
    if(crossings.some(d=>Math.abs(d-distance)<42))continue;
    crossings.push(distance);
    const at=avenueSection(distance+13),cross=group(node,'过街安全岛');
    cross.position.set(...across(at,0,floor+.035));cross.rotation.y=-Math.atan2(at.tz,at.tx);
    for(let j=-10;j<=10;j++)box(cross,m.white,0,0,j*1.12,4.3,.034,.49);
    for(const side of [-1,1]){
      const z=side*13.46;
      cylinder(cross,m.metal,4.6,2.35,z,.059,.106,4.67,9);
      box(cross,m.metal,4.6,4.42,z,.31,.64,.25);
      box(cross,m.white,4.6,4.51,z-side*.142,.16,.14,.043);
    }
  }
  batchStatic(node,640);
}

function riverSteps(parent,m) {
  const banks=group(parent,'临江公园踏步、缓台与平台栏杆');
  for(const [center,width] of [[1240,6],[7824,7.2],[8045,5.1],[9612,9],[16060,8],[20497,25],[20680,9]]){
    const s=avenueSection(center),bank=group(banks,'临水石阶');
    bank.position.set(...across(s,0,0));bank.rotation.y=-Math.atan2(s.tz,s.tx);
    for(const [start,end,top,bottom] of [[16,8.2,9.42,4.72],[5.9,.4,4.72,1.10]]){
      const count=Math.ceil((top-bottom)/.27);
      const a=fromWater(s,start),b=fromWater(s,end);
      for(let i=0;i<count;i++){
        const z=THREE.MathUtils.lerp(a,b,(i+.5)/count),y=THREE.MathUtils.lerp(top,bottom,i/count);
        box(bank,m.curb,0,y-.23,z,width,.45,(b-a)/count+.045);
        if(i%4===0&&i>0)for(const sign of [-1,1])box(bank,m.lamp,sign*(width*.5-.5),y-.11,z+(b-a)/count*.49,.31,.07,.083);
      }
      for(const sign of [-1,1]){
        const x=sign*(width*.5-.21);
        beam(bank,m.metal,[x,top+.85,a],[x,bottom+.85,b],.063);
        for(let i=0;i<=4;i++){
          const y=THREE.MathUtils.lerp(top,bottom,i/4);
          cylinder(bank,m.metal,x,y+.43,THREE.MathUtils.lerp(a,b,i/4),.035,.044,.89,8);
        }
      }
    }
    for(const direction of [-1,1]){
      for(let along=4;along<63;along+=3){
        const at=avenueSection(center+direction*(width*.5+along)),next=avenueSection(center+direction*(width*.5+along+3));
        const offset=fromWater(at,16.35),end=fromWater(next,16.35);
        for(const h of [.50,1.06])beam(banks,m.metal,across(at,offset,floor+h),across(next,end,floor+h),.073);
        cylinder(banks,m.metal,...across(at,offset,floor+.56),.050,.061,1.12,8);
      }
    }
  }
  batchStatic(banks,480);
}

function riverTraffic(parent,mat,m) {
  const hull=mat('江运货轮墨绿钢壳','#3f5250',{roughness:.68,metalness:.23,side:THREE.DoubleSide});
  const rust=mat('水线铁锈红','#794a3b',{roughness:.88,side:THREE.DoubleSide});
  const lid=mat('散货舱波纹盖板','#71736b',{roughness:.75,side:THREE.DoubleSide});
  const glass=mat('货轮驾驶室窗','#3a525e',{emissive:'#466276',emissiveIntensity:.27});
  const body=new THREE.Group();
  body.name='驳船钢壳与货舱';
  const frames=[[-38,3.7],[-33,5.30],[-23,5.42],[22,5.42],[31,4.90],[38,2.3],[41,.16]];
  for(let i=1;i<frames.length;i++) {
    const [a,wa]=frames[i-1],[b,wb]=frames[i];
    for(const side of [-1,1])for(const [strip,material] of [[0,rust],[1,hull]]){
      grid(body,material,1,1,(u,v)=>{
        const y=strip ? .36+v*2.46 : -.6+v*.97;
        const expand=.79+.21*THREE.MathUtils.clamp((y+.6)/3.4,0,1);
        return [THREE.MathUtils.lerp(a,b,u),y,side*THREE.MathUtils.lerp(wa,wb,u)*expand];
      });
    }
    grid(body,lid,1,1,(u,v)=>[THREE.MathUtils.lerp(a,b,u),2.83,(v*2-1)*THREE.MathUtils.lerp(wa,wb,u)]);
  }
  for(let i=0;i<4;i++){
    const x=-9.6+i*8.62;
    box(body,lid,x,3.10,0,8.32,.54,8.55);
    for(let j=0;j<5;j++)box(body,hull,x-3.2+j*1.62,3.43,0,.082,.12,8.45);
  }
  box(body,m.curb,-26.3,4.55,0,9.4,3.44,8.53);
  box(body,m.curb,-25.5,6.98,0,7.7,1.9,7.08);
  for(const side of [-1,1])for(let i=0;i<4;i++){
    box(body,glass,-28.1+i*1.78,7.19,side*3.57,1.40,.82,.045);
    if(i%2===0)box(body,m.lamp,-28.1+i*1.78,5.03,side*4.28,.57,.37,.047);
  }
  box(body,m.metal,-25.5,8.05,0,8.38,.18,7.88);
  for(const x of [-32,27,36])box(body,m.lamp,x,3.26,3.35,.27,.21,.27);
  batchStatic(body);
  const vessels=[];
  function place(distance,offset,scale,sign,anchored=false) {
    const s=avenueSection(distance),vessel=group(parent,anchored?'磨盘港锚地货轮':'江上货轮');
    vessel.position.set(...across(s,s.bank+offset,.03));
    vessel.rotation.y=-Math.atan2(s.tz,s.tx)+(sign<0?Math.PI:0);
    vessel.scale.setScalar(scale);
    vessel.add(body.clone());
    vessels.push({vessel,s,origin:vessel.position.clone(),sign,anchored});
  }
  const passing=[[470,198,.67],[8325,224,.87],[11460,207,1.02],[19960,275,.91],[20680,188,.77],[21410,322,1.08]];
  passing.forEach(([distance,offset,scale],i)=>place(distance,offset,scale,i%2?-1:1));
  // The waiting freighters in the photographs lie at different distances from
  // the bank. They share the river model and only heave lightly at anchor.
  for (const [distance,offset,scale] of [[20155,425,.97],[20318,284,1.10],[20445,497,.83],
    [20532,336,1.08],[20636,554,.94],[20770,398,1.12]]) place(distance,offset,scale,-1,true);
  return time=>vessels.forEach(({vessel,s,origin,sign,anchored},i)=>{
    const drift=anchored?0:Math.sin(time*.008+i*.73)*25*sign;
    vessel.position.set(origin.x+drift*s.tx,.09+Math.sin(time*.77+i)*.046,origin.z+drift*s.tz);
  });
}

function upstreamCruise(parent,mat,boat) {
  const vessel=boat.clone();
  vessel.name='葛洲坝库面夜游船';
  vessel.matrixAutoUpdate=true;
  parent.add(vessel);
  const blue=mat('闸前游船钴蓝舷灯','#6388dd',{emissive:'#284bff',emissiveIntensity:3.45});
  const amber=mat('闸前游船琥珀色甲板灯','#e0b150',{emissive:'#ffc34e',emissiveIntensity:1.65});
  const canvas=mat('闸前游船暖黄顶篷','#cf9839',{roughness:.91,emissive:'#ffbb46',emissiveIntensity:.43,side:THREE.DoubleSide});
  const beacon=mat('闸前游船顶层青绿灯','#a4ded0',{emissive:'#53ffd3',emissiveIntensity:2.65});
  const power={value:1};
  let originalCanopy;
  vessel.traverse(node=>{
    if(!node.isMesh)return;
    const name=node.material.name;
    if(name==='游轮层间冷色轮廓灯')node.material=blue;
    if(name==='游轮甲板铜色灯线')node.material=amber;
    if(name==='甲板酒红篷布')originalCanopy=node;
    if(name==='水线以上喷涂船板') {
      node.material=node.material.clone();
      node.material.onBeforeCompile=shader=>{
        shader.uniforms.cruiseNight=power;
        shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 hullXY;')
          .replace('#include <begin_vertex>','#include <begin_vertex>\nhullXY=position.xy;');
        shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
          '#include <common>\nvarying vec2 hullXY; uniform float cruiseNight;')
          .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
            float bow=pow(max(0.,hullXY.x)/27.62,4.);
            float dy=hullXY.y-2.42-.83*bow;
            totalEmissiveRadiance+=cruiseNight*vec3(.033,.115,1.61)*exp(-dy*dy/.29);
          `);
      };
    }
  });
  originalCanopy?.removeFromParent();
  for(let i=0;i<3;i++){
    grid(vessel,canvas,8,8,(u,v)=>{
      const side=2*v-1,end=2*u-1;
      const crown=1-Math.max(Math.abs(side),Math.abs(end));
      return [-19.6+i*5.86+5.47*u,10.26+1.60*crown+.26*(1-end*end),side*3.04];
    });
  }
  for(const side of [-1,1])box(vessel,beacon,13.6,11.27,side*2.52,.38,.27,.4);
  const wake={pose:new THREE.Vector4(),scale:new THREE.Vector2(1,1)},vx=-.72,vz=-Math.sqrt(1-vx*vx);
  const lamps=[blue,amber,canvas,beacon].map(m=>[m,m.emissiveIntensity]);
  let departure;
  return (time,distance,dusk,entering)=>{
    if(distance>750)departure=undefined;
    else if(entering||departure===undefined||time<departure)departure=time;
    const travel=departure===undefined?Infinity:(time-departure)*1.55;
    vessel.visible=travel<530;
    if(!vessel.visible)return null;
    const x=-2018+vx*travel,z=-3666+vz*travel;
    vessel.position.set(x,.07+.043*Math.sin(time*.81),z);
    vessel.rotation.set(.007*Math.sin(time*.51),-Math.atan2(vz,vx),.004*Math.cos(time*.64));
    power.value=1-dusk;
    for(const [m,level] of lamps)m.emissiveIntensity=level*(1-.95*dusk);
    wake.pose.set(x,z,vx,vz);
    return wake;
  };
}

function passingCruise(parent,boat,{look,name,scale,from,to,origin,vz,run}) {
  const {vessel,setDusk}=harborVessel(boat,look);
  vessel.name=name;
  parent.add(vessel);
  vessel.scale.set(...scale);
  const wake={pose:new THREE.Vector4(),scale:new THREE.Vector2(scale[0],scale[2])};
  const vx=-Math.sqrt(1-vz*vz);
  let departure;
  return (time,distance,dusk,entering)=>{
    if(distance<from||distance>to)departure=undefined;
    else if(entering||departure===undefined||time<departure)departure=time;
    const travelled=departure===undefined?Infinity:(time-departure)*1.65;
    vessel.visible=travelled<run;
    if(!vessel.visible)return null;
    const x=origin[0]+vx*travelled,z=origin[1]+vz*travelled;
    vessel.position.set(x,.18+.07*Math.sin(time*.72),z);
    vessel.rotation.set(.004*Math.sin(time*.6),-Math.atan2(vz,vx),.003*Math.cos(time*.76));
    setDusk(dusk);
    wake.pose.set(x,z,vx,vz);
    return wake;
  };
}

export function buildRiverside(parent,mat,m,boat,ground) {
  tributary(parent,m,mat,ground);parkEntrances(parent,m,mat);junctions(parent,m);riverSteps(parent,m);
  const freight=riverTraffic(parent,mat,m),cruise=upstreamCruise(parent,mat,boat);
  const crossing=passingCruise(parent,boat,{look:'crossing',name:'长江三峡1',from:6020,to:7740,
    origin:[3936,-87.3],vz:.085,run:1050,scale:[100/54.72,1.37,16.3/11.68]});
  const railCruise=passingCruise(parent,boat,{look:'rail',name:'宜万铁路桥前夜游船',from:10110,to:11100,
    origin:[7068,-401],vz:-.030,run:580,scale:[1.57,1.28,1.35]});
  return (time,distance,dusk,entering)=>{
    freight(time);
    const reservoirWake=cruise(time,distance,dusk,entering);
    const wandaWake=crossing(time,distance,dusk,entering);
    return railCruise(time,distance,dusk,entering)??wandaWake??reservoirWake;
  };
}
