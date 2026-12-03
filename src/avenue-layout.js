import * as THREE from 'three';
import data from './avenue.json';
import {craneSite,reachView,waterfrontFov} from './zhongnan-layout.js';
import {bridgePoint,homeBridgeView,yilingDeckDetail,yilingPierDetail,yilingTowerDetail} from './bridge-layout.js';
import {highway,highwayPoint} from './highway-layout.js';

export const avenueLength=data.length;
export const avenueGrade=9.35;
const {clamp,lerp,smoothstep}=THREE.MathUtils;
const [northPortal,southPortal]=[highway.north,highway.south].map(station=>highwayPoint(station,highway.top));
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

export const yilingStop={
  key:'yiling',short:'夷陵大桥',title:'夷陵长江大桥 · 三塔斜拉桥',distance:5820,
  look:[2775,67,-188],note:'从北岸步道望出去，近处是北塔，顺着桥面向右可见江心的中塔。',fov:54,
  riverNote:'从上游江面望向点军，青蓝色的中塔在左，橙红色的南塔在右，两片索影之间映着紫光。',
  aerialNote:'从南跨沿桥面望向江北，中塔和北塔前后展开。暖色车道灯贴着桥面，粉紫色斜索映入暗水。',
  detail:yilingDeckDetail,riverDetail:yilingPierDetail,aerialDetail:yilingTowerDetail,
};

export const avenueStops=[
  {key:'gezhouba',short:'葛洲坝',title:'葛洲坝 · 三江船闸',distance:0,
    look:[-1786,14,-2990],note:'扩能施工前的三江船闸。顺着导墙向上游望，近处是二号船闸闸首，远处一排闸孔横过水面。',
    aerialNote:'从库面回看扩能施工前的夜景。两组浅色闸首之间是蓝白横灯，暖色岸灯在两旁映入水面。',fov:19},
  {key:'zhixi',short:'至喜桥',title:'至喜长江大桥 · 三江桥',distance:1600,
    look:[-943,44,-877],note:'三江桥的两座红塔一高一低，白色斜索从桥面中央展开。桥后是西坝岛。',
    aerialNote:'从江北回望西坝岛，近处是回环匝道，沿着车灯可依次找到三江桥红塔和远处的大江桥。',fov:34},
  {key:'xiling',short:'西陵一路',title:'西陵一路 · 江豚广场',distance:2948,
    look:[-104.8,10.65,-48.7],note:'观江台的两架望远镜面向江道，向下游就是镇江阁。',
    aerialNote:'从下游回望，镇江阁的金檐贴着近岸，后面是蓝色建行大厦。沿弯曲的江岸向左看，可以找到至喜桥的斜索。',fov:52},
  yilingStop,
  {key:'peace',short:'和平公园',title:'世界和平公园 · 友谊林',distance:6180,
    look:[2918.6,11.18,-426],note:'草坪和奇石间栖着汉白玉和平鸽，身后是一弧旗列，从扇形广场可望向长江。',fov:55},
  {key:'wharf',short:'九码头',title:'九码头 · 三峡游客中心',distance:6680,
    look:[3498,24,-563],note:'沿码头看向游客中心，木格栅挑檐后面露出钟楼，临水侧的引桥通向浮趸。',
    aerialNote:'游客中心的青色檐口下停着三艘游船，后方三栋住宅的金色阳台一直亮到蓝色楼冠。',fov:47},
  {key:'crane',short:'宜港吊机',title:'原宜港集装箱码头 · 龙门吊',distance:7980,
    look:[craneSite.x,21.7,craneSite.z],note:'蓝色江豚越过旧吊机，粉色陪伴兔坐在临江的梁端。入夜后，梁下的水幕落进长槽。',fov:43},
  {key:'tower',short:'天然塔',title:'古塔公园 · 天然塔',distance:9569,
    marker:1058306288,aimY:26.6,note:'浅石券洞里是朱红双扇门，黑石门额从右向左刻着「天然塔」。顺着旧砖往上数，可以看到七层出檐。',fov:51,
    detail:{key:'portal',button:'近看西门',title:'天然塔 · 西门',note:'石匾和门扇都在券洞深处。抬头可见门额上方与八角转角相接的旧砖。',
      eye:[6408.6,11.85,-804.1],look:[6414,12.25,-810.6],width:59,narrowWidth:39}},
  {key:'rail',short:'铁路桥',title:'宜万铁路宜昌长江大桥',distance:10415,
    look:[7408,61,-486],note:'两跨钢管拱在江中相接。沿蓝白色桥梁往中间看，梁底渐渐加深，落在亮着粉光的共用桥墩上。',
    aerialNote:'双拱脚下，粉色墩身映进江水。前景的夜游船向上游驶出，远处的红色点灯属于伍家岗桥。',fov:43},
  {key:'bailin',short:'柏临河口',title:'柏临河入江口',distance:15144,
    look:[11902,7,-755],note:'从河口西岸回看沿江大道桥，柏临河穿过两侧的草坡和块石护岸，在这里汇入长江。',
    aerialNote:'从江上回望，沿江大道横过河口。桥前的两片浅滩向长江张开，桥后的水道贴着草岸弯向城里。',fov:51},
  {key:'wujia',short:'伍家岗桥',title:'伍家岗长江大桥 · 桥下公园',distance:15986,
    look:[12807,68,-735],note:'北岸的橙色桥塔顶端开着百合花格，主缆从塔冠落向江心。',
    aerialNote:'从北岸斜看，两座橙金色索塔之间是 1160 米主跨。顺着主缆的红色点灯，可以看到桥面延伸到南岸。',fov:48,
    detail:{key:'deck',button:'从桥面看塔冠',title:'伍家岗桥 · 桥面中线',note:'沿中央绿带望向南塔，能看见桥名下的四个水滴形透孔，主缆在两侧升向塔顶。',
      eye:[12757.8,69,36.4],look:[12734.95,35.2,419.11],width:65,narrowWidth:42}},
  {key:'lighthouse',short:'灯塔广场',title:'磨盘溪码头 · 灯塔广场',distance:20469,
    marker:9776555283,aimY:21.6,note:'弧形草阶向江边的白塔展开。上游旧库房留着白色人字屋架，下游是磨盘港的传送架。',fov:47},
  {key:'end',short:'公路大桥',title:'宜昌长江公路大桥 · 大道下游',distance:avenueLength,
    look:[19001,53,697],note:'两座红色门形桥塔托起主缆，暖金色点灯沿缆线弧垂排开，浅色吊杆一直落到桥面。',
    aerialNote:'从上游斜看全桥，南塔在右，北塔在左。金色缆灯勾出 960 米主跨，塔脚的粉白投光落在暗江上。',fov:56},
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
  // The two crowns and their waterlines register the boat to the April 2025 night photograph.
  yiling:{along:-160,waterAlong:-480,land:[2545,10.95,-293.6],boat:bridgePoint(217.6,7.1,-448.2),
    waterAim:bridgePoint(-167.1,43.2,-113.5),narrowWaterAim:bridgePoint(-100,43.2,-48),
    waterFov:36,width:[80,41]},
  peace:{along:-112,land:[2908.4,11.65,-436.6],boat:[2936,7.1,-317],waterAim:[2937,12,-438],waterFov:32,width:[55,48]},
  wharf:{along:45,land:[3556,12.2,-619],boat:[3552,7.1,-394],waterAim:[3501,21,-554],waterFov:35,width:[46,49]},
  crane:{land:[4888,11.55,-801],boat:[4904,7.1,-704],waterFov:29,width:[47,29]},
  tower:{along:-42,land:[6381.5,11.85,-772],boat:[6477,7.1,-680],waterFov:26,width:[30,20]},
  rail:{along:-120,waterAlong:-310,land:[7092,12.4,-811],boat:[6909,7.1,-462],waterAim:[7408,56,-487],waterFov:40,width:[52,62]},
  bailin:{along:-65,land:[11851.7,10.95,-713],boat:[11874,7.1,-616],waterAim:[11909,7,-792],waterFov:33,width:[47,43]},
  wujia:{waterAlong:-115,land:[12713,12.8,-933],boat:[12678,7.1,-437],waterAim:[12802,65,-738],waterFov:34,width:[28,29]},
  lighthouse:{along:-17,land:[17176,13.45,-518],boat:[17130,7.1,-303],waterAim:[17167,20,-463],waterFov:31,width:[44,44]},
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

// Turn from the shoreline to the south bank without pulling the look target through the boat.
function yilingRiverTarget(section,eye,shore,boat,look,weight) {
  const dx=look[0]-boat[0],dz=look[2]-boat[2];
  const sx=shore[0]-section.riverX,sz=shore[2]-section.riverZ;
  const bearing=Math.atan2(sz,sx)+weight*Math.atan2(sx*dz-sz*dx,sx*dx+sz*dz);
  const slope=lerp((shore[1]-eye[1])/Math.hypot(sx,sz),(look[1]-boat[1])/Math.hypot(dx,dz),weight);
  return [eye[0]+100*Math.cos(bearing),eye[1]+100*slope,eye[2]+100*Math.sin(bearing)];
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
  {distance:20469,look:[17192,15,-476],radius:470,lead:195},
  {distance:avenueLength,look:[18996,26,740],radius:620,lead:-430},
];

// The railway bridge shot is registered to the shared pier, two arch crests
// and the distant Wujia suspension tower in the October 2026 photo set.
const landmarkFlights=[
  {distance:0,radius:650,eye:[-2100,47.2,-3840],look:[-1825.5,-11,-3253.7],fov:29.4,width:32,orbit:'upstream'},
  {distance:1600,radius:390,eye:[-500,61,-1196],look:[-868.5,22,-967.3],fov:30.5,width:35,orbit:true},
  // Near pavilion, CCB crown and distant Zhixi fan in Zhou Xingliang's upstream view.
  {distance:2948,radius:455,eye:[16.9,45.6,98.1],look:[-167.8,17.5,-256],fov:51,width:54,travel:[.13,0,.055],fog:.00024,pavilion:true},
  {distance:5820,radius:475,homeBridge:true,travel:[.27,.018,.08]},
  // Nine Wharf's terminal and three housing blocks lead into the frontal Wanda view.
  {distance:6680,radius:385,eye:[3258.5,37.82,184.8],look:[3494.33,66.59,-558.14],fov:33.13,width:40.5,fog:.00020,quay:true,
    // Allow room above the IFC crown and below the moving hull for the desktop controls.
    end:{distance:6900,eye:[3978.6,48.27,185],look:[3851.6,50.04,-584.6],fov:28.6,width:34.7}},
  {distance:7995,radius:130,eye:[4960,55,-674],look:[4832,24,-803],fov:18,width:29},
  {distance:9569,radius:220,eye:[6288,65,-653],look:[6425,25,-826],fov:29,width:38},
  {distance:10415,radius:450,eye:[6311,116.8,-296.5],look:[7291.7,43.4,-477.8],fov:14.92,width:26.22,narrowWidth:33,fog:.00017,railway:true},
  {distance:15144,radius:438,eye:[11815,110,-460],look:[11927,7,-848],fov:36,width:63,narrowWidth:42,travel:[.20,.012,.048],fog:.00025},
  // Both lily crowns, the north abutment and the far deck in Nanpu's bridge survey.
  {distance:15986,radius:810,eye:[13124.2,179.5,-1035.5],look:[12880.9,134,-720.6],fov:40,width:68,narrowWidth:56,travel:[.23,.018,.13],fog:.00022,
    // Cross above midspan, then round the north tower on its downstream side.
    bends:[[280,380],[395,130]],tower:[12800,95,-685]},
  {distance:20469,radius:340,eye:[17258,112,-191],look:[17214,14,-479],fov:39,width:65},
  // The same two portals reverse their near/far order as the camera flies upstream of the span.
  {distance:22250,radius:1440,eye:[18142,35,66],look:[18554,68,518.8],fov:30,width:48,fog:.00015,highway:true,
    end:{distance:avenueLength,eye:[18063.4,83.3,1567.8],look:[18752.4,91,1271.8],fov:32.6,width:51}},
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

// Average fixed survey sections, then interpolate the smoothed track. A moving
// sampling window used to wobble every 20 metres where two mapped banks meet.
const aerialSamples=data.route.map((_,i)=>aerialSample(i*data.step));
const aerialTrack=aerialSamples.map((_,index)=>[0,1,2].map(axis=>{
  let sum=0;
  for(let j=-10;j<=10;j++)sum+=aerialSamples[clamp(index+j,0,aerialSamples.length-1)][axis]*(11-Math.abs(j));
  return sum/121;
}));
function riverCamera(distance) {
  const s=clamp(distance,0,avenueLength),last=aerialTrack.length-1;
  const i=Math.min(last-1,Math.floor(s/data.step));
  const t=(s-i*data.step)/Math.min(data.step,avenueLength-i*data.step);
  const a=aerialTrack[i],b=aerialTrack[i+1],prev=aerialTrack[Math.max(0,i-1)],next=aerialTrack[Math.min(last,i+2)];
  return a.map((v,k)=>lerp(v,b[k],t*t*(3-2*t))+.5*t*(1-t)*((1-t)*(b[k]-prev[k])-t*(next[k]-v)));
}

function avenueAerialView(distance,aspect) {
  const shot=avenueStop(distance,aerialAims), index=aerialAims.indexOf(shot);
  const neighbor=aerialAims[index+(distance<shot.distance?-1:1)];
  const radius=neighbor?Math.min(shot.radius,Math.abs(shot.distance-neighbor.distance)*.5):shot.radius;
  const weight=1-smoothstep(Math.abs(distance-shot.distance),0,radius);
  const chainage=distance+lerp(-140,shot.lead,weight);
  const eye=riverCamera(chainage);
  eye[1]+=weight*(shot.lift??0);
  const target=across(avenueSection(distance+245),-43,28);
  // Portrait uses a closer crop while keeping the bank and the reflections below it.
  const portrait=1-smoothstep(aspect,.46,1.2);
  const aim=target.map((value,i)=>lerp(value,shot.look[i],weight));
  aim[1]-=portrait*9;
  let fov=38,fogDensity=.00034,horizontalFov=Math.max(waterfrontFov(aspect,fov,0),lerp(62,47,portrait));
  let quayNight=0,bridgeEvening=0,pavilionNight=0,highwayNight=0,railNight=0;
  for(const flight of landmarkFlights) {
    const nearest=clamp(distance,flight.distance,flight.end?.distance??flight.distance);
    if(Math.abs(distance-nearest)>=flight.radius)continue;
    const mix=1-smoothstep(Math.abs(distance-nearest),18,flight.radius);
    if(flight.pavilion)pavilionNight=mix;
    if(flight.railway)railNight=mix;
    let framing=flight;
    if(flight.homeBridge) {
      const home=homeBridgeView(aspect);
      framing={eye:home.eye,look:home.target,fov:38,horizontal:home.horizontalFov,fog:home.fogDensity};
      bridgeEvening=mix;
    } else if(flight.end) {
      const t=smoothstep(distance,flight.distance,flight.end.distance);
      const along=key=>flight[key].map((value,i)=>lerp(value,flight.end[key][i],t));
      framing={eye:along('eye'),look:along('look'),fov:lerp(flight.fov,flight.end.fov,t),
        width:lerp(flight.width,flight.end.width,t)};
      if(flight.quay) {
        const crop=.070*portrait*(1-t);
        const dx=framing.look[0]-framing.eye[0],dz=framing.look[2]-framing.eye[2];
        framing.look[0]-=dz*crop;
        framing.look[2]+=dx*crop;
        quayNight=mix;
      }
      if(flight.highway) {
        highwayNight=mix;
        // Bow upstream at midspan. Track the angle between the two crowns,
        // which is widest halfway through this crossing of the river.
        const bow=16*t*t*(1-t)*(1-t);
        framing.eye[0]-=344*bow;framing.eye[2]-=138*bow;
        const [x,,z]=framing.eye;
        const north=Math.atan2(northPortal[0]-x,northPortal[2]-z),south=Math.atan2(southPortal[0]-x,southPortal[2]-z);
        const bearing=lerp(north,south,.532);
        framing.look[0]=x+750*Math.sin(bearing);
        framing.look[2]=z+750*Math.cos(bearing);
        const span=Math.tan((north-south)*.5);
        const width=THREE.MathUtils.radToDeg(2*Math.atan(span/lerp(.73,.70,portrait)));
        framing.horizontal=waterfrontFov(aspect,27,width);
      }
    }
    if(flight.orbit) {
      // These photographs look back along the route. Going around the subject
      // keeps it in front of the camera while the visitor scrubs past the stop.
      const oldX=eye[0]-aim[0],oldZ=eye[2]-aim[2];
      const newX=flight.eye[0]-flight.look[0],newZ=flight.eye[2]-flight.look[2];
      const bearing=Math.atan2(oldZ,oldX);
      let turn=Math.atan2(oldX*newZ-oldZ*newX,oldX*newX+oldZ*newZ);
      // At the reservoir the two bearings pass through opposition. Follow
      // the waterside arc on both sides of it when dragging the route.
      if(flight.orbit==='upstream'&&turn<0)turn+=2*Math.PI;
      const radius=lerp(Math.hypot(oldX,oldZ),Math.hypot(newX,newZ),mix);
      for(let axis=0;axis<3;axis++)aim[axis]=lerp(aim[axis],flight.look[axis],mix);
      eye[0]=aim[0]+Math.cos(bearing+turn*mix)*radius;
      eye[2]=aim[2]+Math.sin(bearing+turn*mix)*radius;
      eye[1]=lerp(eye[1],flight.eye[1],mix);
    } else {
      for(let axis=0;axis<3;axis++) {
        const drift=flight.travel?(distance-flight.distance)*flight.travel[axis]:0;
        eye[axis]=lerp(eye[axis],framing.eye[axis]+drift,mix);
        aim[axis]=lerp(aim[axis],framing.look[axis],mix);
      }
    }
    if(flight.bends) {
      const phase=Math.abs(distance-flight.distance)/flight.radius;
      const bend=16*phase*phase*(1-phase)*(1-phase);
      const [dx,dz]=flight.bends[distance<flight.distance?0:1];
      eye[0]+=bend*dx;eye[2]+=bend*dz;
      for(let axis=0;axis<3;axis++)aim[axis]=lerp(aim[axis],flight.tower[axis],.84*bend);
    }
    fov=lerp(fov,framing.fov,mix);
    fogDensity=lerp(fogDensity,framing.fog??flight.fog??fogDensity,mix);
    const width=flight.narrowWidth?lerp(framing.width,flight.narrowWidth,portrait):framing.width;
    horizontalFov=lerp(horizontalFov,framing.horizontal??waterfrontFov(aspect,framing.fov,width),mix);
  }
  return {eye,target:aim,fov,horizontalFov,near:2,fogDensity,aerial:true,quayNight,bridgeEvening,pavilionNight,highwayNight,railNight};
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
    const neighbor=avenueStops[avenueStops.indexOf(stop)+(distance<stop.distance?-1:1)];
    const radius=neighbor?Math.min(290,Math.abs(neighbor.distance-stop.distance)*.5):290;
    const influence=1-smoothstep(delta,16,radius);
    const eye=[s.riverX+influence*(view.boat[0]-anchor.riverX),view.boat[1],s.riverZ+influence*(view.boat[2]-anchor.riverZ)];
    const target=across(s,-37,22),featured=view.waterAim??focus;
    const fov=lerp(46,view.waterFov,influence);
    const aim=view.narrowWaterAim?featured.map((value,i)=>lerp(value,view.narrowWaterAim[i],narrow)):featured;
    const sight=stop===yilingStop?yilingRiverTarget(s,eye,target,view.boat,aim,influence):target.map((v,i)=>lerp(v,aim[i],influence));
    return {eye,target:sight,fov,yilingRiver:stop===yilingStop?influence:0,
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
