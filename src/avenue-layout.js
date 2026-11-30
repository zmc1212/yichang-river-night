import * as THREE from 'three';
import data from './avenue.json';
import {craneSite,reachView,waterfrontFov} from './zhongnan-layout.js';

export const avenueLength=data.length;
const {clamp,lerp,smoothstep}=THREE.MathUtils;
const tangents=data.route.map((_,index)=>{
  const before=data.route[Math.max(0,index-1)], after=data.route[Math.min(data.route.length-1,index+1)];
  const dx=after[0]-before[0], dz=after[1]-before[1], length=Math.hypot(dx,dz);
  return [dx/length,dz/length];
});

// Distance is measured along the road. The positive normal always faces the Yangtze,
// including the upstream bend where longitude alone would reverse the route.
export function avenueSection(distance) {
  const s=clamp(distance,0,avenueLength);
  const i=Math.min(Math.floor(s/data.step),data.route.length-2);
  const a=data.route[i],b=data.route[i+1];
  const fraction=(s-i*data.step)/Math.min(data.step,avenueLength-i*data.step);
  const ta=tangents[i],tb=tangents[i+1];
  const dx=lerp(ta[0],tb[0],fraction),dz=lerp(ta[1],tb[1],fraction),length=Math.hypot(dx,dz);
  return {x:lerp(a[0],b[0],fraction),z:lerp(a[1],b[1],fraction),tx:dx/length,tz:dz/length,
    bank:lerp(a[2],b[2],fraction),riverX:lerp(a[3],b[3],fraction),riverZ:lerp(a[4],b[4],fraction)};
}

export const across=(section,offset,y)=>[section.x-section.tz*offset,y,section.z+section.tx*offset];
// Keep the terraces inside the mapped bank on the narrow upstream bends.
export function fromWater(section,back) {
  const bank=clamp(section.bank,23,250);
  const atFlowerSlope=smoothstep(section.x,5520,5610)*(1-smoothstep(section.x,5940,6030));
  // Here the upper promenade is roughly eleven metres behind the surveyed waterline.
  return bank-back*clamp((bank-18.4)/28,.16,1)*(1-.30*atFlowerSlope);
}
export const coreStart=2460,coreEnd=7450;
export const cityShoreLimits=[avenueSection(coreStart).x,avenueSection(coreEnd).x];

export const avenueStops=[
  {key:'gezhouba',short:'葛洲坝',title:'葛洲坝 · 三江下游引航道',distance:0,
    look:[-1786,14,-2990],note:'顺着两道导墙向上游望，近处是二号船闸闸首，更远处的一排闸孔横过水面。',fov:19},
  {key:'zhixi',short:'至喜桥',title:'至喜长江大桥 · 三江桥',distance:1600,
    look:[-943,44,-877],note:'三江桥的两座红塔一高一低，白色斜索从桥面中央展开。桥后是西坝岛。',fov:34},
  {key:'xiling',short:'西陵一路',title:'西陵一路 · 江豚广场',distance:2948,
    look:[-104.8,10.65,-48.7],note:'观江台的两架望远镜面向江道，向下游就是镇江阁。',
    aerialNote:'沿老城的江湾看镇江阁和建行大厦，沿江大道顺着楼群转向下游。',fov:52},
  {key:'peace',short:'和平公园',title:'世界和平公园 · 友谊林',distance:6180,
    look:[2918.6,11.18,-426],note:'草坪和奇石间栖着汉白玉和平鸽，身后是一弧旗列，从扇形广场可望向长江。',fov:55},
  {key:'wharf',short:'九码头',title:'九码头 · 三峡游客中心',distance:6680,
    look:[3498,24,-563],note:'沿码头看向游客中心，木格栅挑檐后面露出钟楼，临水侧的引桥通向浮趸。',
    aerialNote:'从江面上空沿岸看九码头、万达广场和宜昌国际广场。',fov:47},
  {key:'crane',short:'宜港吊机',title:'原宜港集装箱码头 · 龙门吊',distance:7980,
    look:[craneSite.x,20,craneSite.z],note:'黄色龙门吊立在宜港旧码头的钢轨上，蓝色江豚乐园在上游。',fov:47},
  {key:'tower',short:'天然塔',title:'古塔公园 · 天然塔',distance:9569,
    marker:1058306288,aimY:27.8,note:'从石台基到覆钵塔顶，七层八角砖檐逐层收分，拱形门窗隔层错开。',fov:44},
  {key:'rail',short:'铁路桥',title:'宜万铁路宜昌长江大桥',distance:10415,
    look:[7408,38,-486],note:'两跨钢管拱在同一座桥墩上相接，拱肋间的斜腹杆和竖吊杆在天空前显出轮廓。',fov:43},
  {key:'bailin',short:'柏临河口',title:'柏临河入江口',distance:15144,
    look:[11902,7,-755],note:'从河口西岸回看沿江大道桥，柏临河穿过两侧的草坡和块石护岸，在这里汇入长江。',fov:51},
  {key:'wujia',short:'伍家岗桥',title:'伍家岗长江大桥 · 桥下公园',distance:15986,
    look:[12807,68,-735],note:'北岸高塔顶端的百合花格下开着一道拱，主缆从暖白塔冠落向江心。',fov:48},
  {key:'lighthouse',short:'灯塔广场',title:'磨盘溪码头 · 灯塔广场',distance:20469,
    marker:9776555283,aimY:22,note:'白色塔身、深色灯室和旧码头传送架沿江并列。',fov:46},
  {key:'end',short:'公路大桥',title:'宜昌长江公路大桥 · 大道下游',distance:avenueLength,
    look:[19001,53,697],note:'红色门形桥塔有上下两道横梁，红色主缆和一排浅色吊杆顺着桥面横过江面。',fov:56},
];

export function avenueStop(distance,stops=avenueStops) {
  return stops.reduce((a,b)=>Math.abs(distance-a.distance)<Math.abs(distance-b.distance)?a:b);
}

// Use an overlook on the same stretch of shore. Interpolate its chainage all
// the way to the next stop so walking into a bridge view never doubles back.
const viewpoints={
  gezhouba:{land:[-1344,15,-2742],boat:[-1584,7.1,-2835],waterAim:[-1762,13,-3003],waterFov:29,width:[29,43]},
  zhixi:{land:[-770,14,-1260],boat:[-891,7.1,-1194],waterAim:[-944,45,-879],waterFov:38,width:[39,49]},
  xiling:{land:[-115,11.35,-55],boat:[-141,7.1,72],waterAim:[-11,23,1],waterFov:39,width:[38,40]},
  peace:{along:-112,land:[2908.4,11.65,-436.6],boat:[2936,7.1,-317],waterAim:[2937,12,-438],waterFov:32,width:[55,48]},
  wharf:{along:45,land:[3556,12.2,-619],boat:[3552,7.1,-394],waterAim:[3501,21,-554],waterFov:35,width:[46,49]},
  crane:{land:[4787,12.2,-755],boat:[4897,7.1,-675],waterFov:30,width:[39,28]},
  tower:{along:-42,land:[6348,12.4,-782],boat:[6477,7.1,-680],waterFov:26,width:[22,20]},
  rail:{along:-120,waterAlong:-310,land:[7092,12.4,-811],boat:[6909,7.1,-462],waterAim:[7408,33,-487],waterFov:40,width:[52,62]},
  bailin:{along:-65,land:[11851.7,10.95,-713],boat:[11874,7.1,-616],waterAim:[11909,7,-792],waterFov:33,width:[47,43]},
  wujia:{waterAlong:-115,land:[12713,12.8,-933],boat:[12678,7.1,-437],waterAim:[12802,65,-738],waterFov:34,width:[28,29]},
  lighthouse:{along:-17,land:[17097,11.9,-505],boat:[17162,7.1,-337],waterAim:[17147,22,-456],waterFov:32,width:[43,42]},
  end:{waterAlong:-185,land:[19099,12.4,602],boat:[18765,7.1,894],waterAim:[18988,49,704],waterFov:37,width:[35,33]},
};
function offsetAt(stop,water){
  const view=viewpoints[stop.key];
  return (water?view.waterAlong:undefined)??view.along??0;
}
function track(distance,water){
  let i=1;
  while(i<avenueStops.length-1&&avenueStops[i].distance<distance)i++;
  const a=avenueStops[i-1],b=avenueStops[i];
  return avenueSection(distance+lerp(offsetAt(a,water),offsetAt(b,water),smoothstep(distance,a.distance,b.distance)));
}

// Wide views of the city keep the shore on a diagonal. These offsets are blended
// into the same mapped river track used between landmarks.
const aerialAims=[
  {distance:0,look:[-1625,16,-2823],radius:460,lead:0},
  {distance:1600,look:[-828,29,-1050],radius:520,lead:-240,lift:32},
  {distance:2948,look:[149,30,-64],radius:620,lead:85},
  {distance:6180,look:[3018,27,-505],radius:500,lead:-200},
  {distance:6680,look:[3800,49,-716],radius:500,lead:-235},
  {distance:6900,look:[3850,46,-738],radius:330,lead:-252},
  {distance:7760,look:[4680,29,-848],radius:450,lead:-190},
  {distance:9092,look:[5865,32,-854],radius:440,lead:-190},
  {distance:9569,look:[6448,27,-838],radius:350,lead:-205},
  {distance:10415,look:[7390,23,-506],radius:610,lead:-520},
  {distance:15144,look:[11931,13,-764],radius:440,lead:-150},
  {distance:15986,look:[12825,35,-654],radius:650,lead:-470},
  {distance:20469,look:[17086,23,-491],radius:640,lead:215},
  {distance:avenueLength,look:[18996,26,740],radius:620,lead:-430},
];

function aerialSample(distance) {
  const channel=avenueSection(distance);
  const dx=channel.riverX-channel.x,dz=channel.riverZ-channel.z;
  const setback=Math.hypot(dx,dz);
  // A narrow canal already has a short shore-to-camera vector in the survey.
  const room=clamp(setback-channel.bank,0,180);
  const reach=1+(1.22-.32*(1-smoothstep(room,100,175)))*room/Math.max(1,setback);
  const height=lerp(78,159,smoothstep(room,35,180));
  return [channel.x+dx*reach,height,channel.z+dz*reach];
}

function avenueAerialView(distance,aspect) {
  const shot=avenueStop(distance,aerialAims), index=aerialAims.indexOf(shot);
  const neighbor=aerialAims[index+(distance<shot.distance?-1:1)];
  const radius=neighbor?Math.min(shot.radius,Math.abs(shot.distance-neighbor.distance)*.5):shot.radius;
  const weight=1-smoothstep(Math.abs(distance-shot.distance),0,radius);
  const chainage=distance+lerp(-140,shot.lead,weight);
  // At the tributary mouths, consecutive road cross-sections can hit different banks.
  // Average the resulting river positions so a small scrub doesn't jump across the channel.
  const eye=[0,0,0], halfWindow=10;
  for(let i=-halfWindow;i<=halfWindow;i++) {
    const sample=aerialSample(chainage+i*data.step);
    const influence=halfWindow+1-Math.abs(i);
    for(let axis=0;axis<3;axis++) eye[axis]+=sample[axis]*influence;
  }
  const sum=(halfWindow+1)**2;
  for(let axis=0;axis<3;axis++) eye[axis]/=sum;
  eye[1]+=weight*(shot.lift??0);
  const target=across(avenueSection(distance+245),-43,28);
  // Portrait uses a closer crop while keeping the bank and the reflections below it.
  const portrait=1-smoothstep(aspect,.46,1.2);
  const aim=target.map((value,i)=>lerp(value,shot.look[i],weight));
  aim[1]-=portrait*9;
  const horizontalFov=Math.max(waterfrontFov(aspect,38,0),lerp(62,47,portrait));
  return {eye,target:aim,fov:38,horizontalFov,near:2,fogDensity:.00034,aerial:true};
}

export function avenueView(distance,aspect,side='land',local=false) {
  if(side==='aerial') return avenueAerialView(distance,aspect);
  const fromRiver=side==='river';
  if(local)return reachView(distance,avenueSection(distance),fromRiver,aspect);
  const stop=avenueStop(distance),view=viewpoints[stop.key],s=track(distance,fromRiver);
  const anchor=avenueSection(stop.distance+offsetAt(stop,fromRiver));
  const delta=Math.abs(distance-stop.distance);
  const weight=1-smoothstep(delta,14,170);
  const narrow=1-smoothstep(aspect,.7,1.5);
  const focus=stop.look??[data.marks[stop.marker][0],stop.aimY,data.marks[stop.marker][1]];
  if(fromRiver){
    const influence=1-smoothstep(delta,16,290);
    const eye=[s.riverX+influence*(view.boat[0]-anchor.riverX),view.boat[1],s.riverZ+influence*(view.boat[2]-anchor.riverZ)];
    const target=across(s,-37,22),featured=view.waterAim??focus;
    const fov=lerp(46,view.waterFov,influence);
    return {eye,target:target.map((v,i)=>lerp(v,featured[i],influence)),fov,
      horizontalFov:waterfrontFov(aspect,fov,lerp(27,view.width[1],influence)),near:.45,fogDensity:.00040};
  }
  const eye=across(s,Math.min(17,s.bank*.42),lerp(12.8,view.land[1],weight)+.24*narrow);
  const origin=across(anchor,Math.min(17,anchor.bank*.42),0);
  eye[0]+=weight*(view.land[0]-origin[0]);eye[2]+=weight*(view.land[2]-origin[2]);
  const freeway=distance<800||distance>avenueLength-450;
  const ahead=across(track(Math.min(avenueLength,distance+64),false),19,12.8);
  const dir=new THREE.Vector3(...ahead).sub(new THREE.Vector3(...eye)).normalize();
  if(focus&&weight>0) dir.lerp(new THREE.Vector3(...focus).sub(new THREE.Vector3(...eye)).normalize(),weight).normalize();
  const fov=lerp(57,stop.fov,weight);
  return {eye,target:dir.multiplyScalar(60).add(new THREE.Vector3(...eye)).toArray(),fov,
    horizontalFov:waterfrontFov(aspect,fov,lerp(30,view.width[0],weight)),near:.4,fogDensity:freeway?.00039:.00049};
}
