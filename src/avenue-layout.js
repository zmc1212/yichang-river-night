import * as THREE from 'three';
import data from './avenue.json';
import {craneSite,reachView} from './zhongnan-layout.js';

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

export const avenueStops=[
  {key:'gezhouba',short:'葛洲坝',title:'葛洲坝 · 大道上游',distance:0,
    look:[-1777,17,-3014],note:'从大道上游的岸边顺引航道望去，可以看到葛洲坝船闸。',fov:37},
  {key:'zhixi',short:'至喜桥',title:'至喜长江大桥 · 三江桥',distance:1600,
    look:[-865,44,-756],note:'岸边先看到三江桥，西坝岛将它和大江主桥分开。',fov:53},
  {key:'xiling',short:'西陵一路',title:'西陵一路 · 江豚广场',distance:2948,
    look:[-106,10.66,-49.5],note:'观江台的两架望远镜面向江道，向下游就是镇江阁。',fov:46},
  {key:'peace',short:'和平公园',title:'世界和平公园 · 友谊林',distance:6180,
    look:[3060,14.6,-476],note:'十八株友谊树分列园内两翼，浅石步道从草坡间穿过。',fov:58},
  {key:'wharf',short:'九码头',title:'九码头 · 三峡游客中心',distance:6680,
    look:[3506,15.7,-532],note:'沿街向江边看，候船厅的木格栅、挑檐和钟楼依次展开。',fov:52},
  {key:'crane',short:'宜港吊机',title:'原宜港集装箱码头 · 龙门吊',distance:7980,
    look:[craneSite.x,20,craneSite.z],note:'黄色龙门吊立在宜港旧码头的钢轨上，蓝色江豚乐园在上游。',fov:47},
  {key:'tower',short:'天然塔',title:'古塔公园 · 天然塔',distance:9569,
    marker:1058306288,aimY:29,note:'八棱七层砖塔逐层收分，各层拱券错位，叠涩砖檐下悬有风铎。',fov:48},
  {key:'rail',short:'铁路桥',title:'宜万铁路宜昌长江大桥',distance:10415,
    look:[7408,41,-480],note:'铁路从公园上方跨江，两跨钢管拱肋从混凝土主梁上拱起。',fov:51},
  {key:'bailin',short:'柏临河口',title:'柏临河入江口',distance:15144,
    look:[11902,4,-641],note:'柏临河从大道桥下流向长江，河口把两侧的绿地分开。',fov:54},
  {key:'wujia',short:'伍家岗桥',title:'伍家岗长江大桥 · 桥下公园',distance:15986,
    look:[12797,28,-703],note:'球场紧邻大桥北岸引桥，向临水一侧转头可以看到主跨。',fov:62},
  {key:'lighthouse',short:'灯塔广场',title:'磨盘溪码头 · 灯塔广场',distance:20469,
    marker:9776555283,aimY:22,note:'白色塔身、深色灯室和旧码头传送架沿江并列。',fov:46},
  {key:'end',short:'公路大桥',title:'宜昌长江公路大桥 · 大道下游',distance:avenueLength,
    look:[18945,52,829],note:'沿江大道延伸段在公路大桥北端收束，悬索桥横过江面。',fov:62},
];

export function avenueStop(distance,stops=avenueStops) {
  return stops.reduce((a,b)=>Math.abs(distance-a.distance)<Math.abs(distance-b.distance)?a:b);
}

// At the marked viewpoints the path turns onto the river terrace. This avoids
// sight lines through the intervening row of street trees or under a tree crown.
const viewpoints={
  gezhouba:{shore:1,height:16},zhixi:{shore:1,height:15.3},xiling:{offset:42,height:11.4},
  peace:{offset:15,height:12.2},wharf:{offset:-13,height:12.8},crane:{shore:1,height:14.5},
  tower:{shore:1,height:12.6},rail:{shore:1,height:14},bailin:{offset:17.7,height:13.3},
  wujia:{offset:31,height:13.8},lighthouse:{offset:65,height:12.5},end:{retreat:197,shore:1,height:14.7},
};

const riverAims={
  gezhouba:[-1780,16,-2980],zhixi:[-852,44,-928],xiling:[-10,24,4],peace:[3038,15,-471],wharf:[3506,23,-547],
  rail:[7407,37,-772],bailin:[11903,10,-761],wujia:[12809,57,-843],end:[19005,45,687],
};

export function avenueView(distance,aspect,fromRiver=false,local=false) {
  const s=avenueSection(distance),stop=avenueStop(distance);
  if(local)return reachView(distance,s,fromRiver,aspect);
  const delta=Math.abs(distance-stop.distance);
  const weight=1-smoothstep(delta,14,170);
  const narrow=1-smoothstep(aspect,.7,1.5);
  const focus=stop.look??[data.marks[stop.marker][0],stop.aimY,data.marks[stop.marker][1]];
  if(fromRiver){
    const eye=[s.riverX,7.1,s.riverZ];
    const target=across(s,-37,22),featured=riverAims[stop.key]??focus;
    const influence=1-smoothstep(delta,16,290);
    return {eye,target:target.map((v,i)=>lerp(v,featured[i],influence)),fov:lerp(46,39,influence),
      near:.45,fogDensity:.00040};
  }
  const view=viewpoints[stop.key],spot=view.retreat?avenueSection(distance-view.retreat*weight):s;
  const offset=view.shore?fromWater(spot,18):view.offset;
  const eye=across(spot,lerp(Math.min(17,s.bank*.42),offset,weight),lerp(12.8,view.height,weight)+.50*narrow);
  const freeway=distance<800||distance>avenueLength-450;
  const ahead=across(avenueSection(Math.min(avenueLength,distance+64)),19,12.8);
  const dir=new THREE.Vector3(...ahead).sub(new THREE.Vector3(...eye)).normalize();
  if(focus&&weight>0) dir.lerp(new THREE.Vector3(...focus).sub(new THREE.Vector3(...eye)).normalize(),weight).normalize();
  return {eye,target:dir.multiplyScalar(60).add(new THREE.Vector3(...eye)).toArray(),
    fov:lerp(57,stop.fov,weight),near:.4,fogDensity:freeway?.00039:.00049};
}
