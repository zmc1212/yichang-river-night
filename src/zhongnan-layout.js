import * as THREE from 'three';
import data from './avenue.json';

const {lerp,smoothstep}=THREE.MathUtils;
export const craneSite={x:4833,z:-803,distance:8016};
export const canalGap=[7651,7744];
export const reachStops=[
  {key:'wanda',short:'万达',title:'万达广场 · 临江起点',distance:6900,
    eye:[3794,12,-616],look:[3679,38,-701],riverLook:[3709,42,-709],offshore:224,landFov:57,waterWidth:54,
    note:'从万达临江广场出发，顺长江往下游走到中南路口。',
    aerialNote:'三座万达写字楼依次亮青、蓝紫和粉紫光。右侧最高的是宜昌国际广场主塔，旁边两栋住宅亮着横向檐灯。'},
  {key:'gangyao',short:'港窑路',title:'港窑路口 · 运河上游',distance:7536,
    eye:[4366,11.5,-737],look:[4345,14,-767],riverLook:[4447,17,-763],offshore:101,along:-38,waterFov:35,
    note:'港窑路的两幅车道在这里接上沿江大道，从街口转向下游就是运河与白色步桥。'},
  {key:'taiping',short:'太平桥',title:'太平桥 · 运河入江口',distance:7667,
    eye:[4483,11.53,-740.3],look:[4511,13.2,-752.1],riverLook:[4506,13,-752],offshore:64,along:63,waterFov:30,
    note:'沿江步道在河口分成两弯，从白色钢拱下跨过运河。大道车桥在它后方。'},
  {key:'fujiang',short:'福江铭座',title:'福江铭座 · 廊桥水岸',distance:7760,
    eye:[4636,11.42,-752],look:[4611,65,-869],riverLook:[4725,65,-870],offshore:252,along:67,landFov:59,waterWidth:65,
    note:'江上能看到福江铭座的弧形幕墙，以及下游廊桥水岸的连排阳台。'},
  {key:'playground',short:'江豚乐园',title:'宜港滨江公园 · 江豚乐园',distance:7906,
    eye:[4718.5,11.43,-756.8],look:[4721.4,12.63,-779],riverLook:[4722,13.5,-780],offshore:18,along:13,waterFov:25,
    note:'水帘从蓝色尾鳍落进浅池，江豚头部的开口接着银色滑梯。草坡后是环形连廊。'},
  {key:'crane',short:'宜港吊机',title:'宜港旧码头 · 龙门吊',distance:8009,
    eye:[4875,11.45,-782],look:[craneSite.x,21.6,craneSite.z],riverLook:[4833,22,-803],offshore:57,along:56,waterFov:31,
    note:'从草坪回看吊机，江豚高高翘起的尾鳍后面就是上游的乐园。临江梁端坐着一只长腿粉兔。'},
  {key:'yangcha',short:'杨岔路',title:'杨岔路 · 滨江林荫广场',distance:8476,
    eye:[5277.5,11.45,-815.4],look:[5270,10.28,-790],riverLook:[5079,11,-704],offshore:179,along:-138,waterFov:40,landFov:56,waterWidth:66,
    note:'在街口看圆形广场的放射状石带，树阵向路口敞开。切到江上，两条引桥分头接上游的长趸台。'},
  {key:'zhongnan',short:'中南路',title:'中南路口 · 滨江花坡',distance:9092,
    eye:[5918.5,11.35,-773],look:[5871,10.5,-766],riverLook:[5821,28,-835],offshore:172,landFov:54,waterWidth:56,
    note:'粉黛花坡对面，从上游到下游依次是首信财富中心、泰江金悦府和九州方园。'},
];
export const reachStart=reachStops[0].distance,reachEnd=reachStops.at(-1).distance;

// The pedestrian path crosses the arc on the river side of the bridge opening.
const p=data.parkPaths;
const track=[...p[1464359030], [4490,-744],[4503,-745.6],[4513,-747.3],[4524,-752.5],
  p[1392915383][0],[4554,-758],...p[1392915376],...p[1392915375].slice(1),
  [5640,-758],[5744,-761],[5830,-764],[5898,-767.2],[5950,-769]];
function pathAt(x){
  const index=track.findIndex(a=>a[0]>=x);
  if(index<1)return index===0?track[0][1]:track.at(-1)[1];
  const [a,b]=[track[index-1],track[index]];
  return lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]));
}

export function waterfrontFov(aspect,vertical,minWidth){
  const halfHeight=THREE.MathUtils.degToRad(vertical+(aspect<.84?8:0))*.5;
  return Math.max(THREE.MathUtils.radToDeg(2*Math.atan(aspect*Math.tan(halfHeight))),minWidth);
}

export function reachView(distance,section,fromRiver,aspect) {
  const x=section.x,z=pathAt(x);
  const near=reachStops.reduce((a,b)=>Math.abs(distance-a.distance)<Math.abs(distance-b.distance)?a:b);
  const i=reachStops.indexOf(near),delta=distance-near.distance;
  const next=reachStops[i+(delta<0?-1:1)];
  const radius=next?Math.min(200,Math.abs(next.distance-near.distance)*.5):180;
  const w=1-smoothstep(Math.abs(delta),0,radius);
  if(fromRiver){
    const offset=section.bank+lerp(151,near.offshore,w);
    const along=(near.along??0)*w;
    const eye=[x-section.tz*offset+section.tx*along,7.6,section.z+section.tx*offset+section.tz*along];
    const target=[x+section.tz*33,25,section.z-section.tx*33];
    const fov=lerp(43,near.waterFov??39,w),width=near.waterWidth??41;
    return {eye,target:target.map((v,k)=>lerp(v,near.riverLook[k],w)),fov,
      horizontalFov:waterfrontFov(aspect,fov,lerp(38,width,w)),near:.36,fogDensity:.00038};
  }
  const bridgeRise=1.22*Math.max(0,1-((x-4508)/28)**2);
  const eye=[x,11.32+bridgeRise,z];
  const target=[x+44,11.5,pathAt(x+44)];
  const eyeFromPath=new THREE.Vector3(...eye);
  const dir=new THREE.Vector3(...target).sub(eyeFromPath).normalize();
  const featured=new THREE.Vector3(...near.look).sub(new THREE.Vector3(...near.eye)).normalize();
  // Interpolate yaw on the shorter arc, including at the Wanda turn back towards the mall.
  const a=Math.atan2(dir.x,dir.z),b=Math.atan2(featured.x,featured.z);
  const angle=a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*w;
  const pitch=lerp(Math.asin(dir.y),Math.asin(featured.y),w);
  const anchor=x-delta*section.tx;
  const camera=[x+w*(near.eye[0]-anchor),lerp(eye[1],near.eye[1],w),z+w*(near.eye[2]-pathAt(anchor))];
  const fov=lerp(58,near.landFov??52,w);
  return {eye:camera,target:[camera[0]+Math.sin(angle)*Math.cos(pitch)*48,camera[1]+Math.sin(pitch)*48,
    camera[2]+Math.cos(angle)*Math.cos(pitch)*48],fov,horizontalFov:waterfrontFov(aspect,fov,lerp(41,53,w)),near:.20,fogDensity:.00039};
}
