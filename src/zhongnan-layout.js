import * as THREE from 'three';
import data from './avenue.json';

const {lerp,smoothstep}=THREE.MathUtils;
export const craneSite={x:4833,z:-803,distance:8016};
export const canalGap=[7651,7744];
export const reachStops=[
  {key:'wanda',short:'万达',title:'万达广场 · 临江起点',distance:6900,
    eye:[3738,12,-603],look:[3657,28,-698],riverLook:[3740,39,-713],offshore:199,
    note:'从万达临江广场出发，顺长江往下游走到中南路口。'},
  {key:'gangyao',short:'港窑路',title:'港窑路口 · 运河上游',distance:7536,
    eye:[4339,12.1,-719.5],look:[4391,11.8,-730],riverLook:[4341,29,-796],offshore:163,
    note:'大道在左，绿道沿斜向岸线前行，前方的白色步桥横过运河。'},
  {key:'taiping',short:'太平桥',title:'太平桥 · 运河入江口',distance:7667,
    eye:[4483,11.53,-740.3],look:[4511,13.2,-752.1],riverLook:[4511,14.3,-754],offshore:98,
    note:'沿江步道在河口分成两弯，从白色钢拱下跨过运河。大道车桥在它后方。'},
  {key:'playground',short:'江豚乐园',title:'宜港滨江公园 · 江豚乐园',distance:7906,
    eye:[4718.5,11.43,-756.8],look:[4721.4,12.63,-779],riverLook:[4724,16,-788],offshore:98,
    note:'水帘从蓝色尾鳍落进浅池，江豚头部的开口接着银色滑梯。草坡后是环形连廊。'},
  {key:'crane',short:'宜港吊机',title:'宜港旧码头 · 龙门吊',distance:8009,
    eye:[4799,12.3,-768],look:[craneSite.x,20,craneSite.z],riverLook:[4823,23,-810],offshore:126,
    note:'过乐园后，黄色龙门吊立在草坪边。两道钢轨、驾驶室和吊梁是旧码头留下的轮廓。'},
  {key:'yangcha',short:'杨岔路',title:'杨岔路 · 滨江林荫广场',distance:8476,
    eye:[5291,12.3,-770],look:[5268,10.9,-794],riverLook:[5176,19,-803],offshore:159,
    note:'石铺广场由树池围成一圈。往上游看，两座窄引桥接到伸入江面的旧码头平台。'},
  {key:'zhongnan',short:'中南路',title:'中南路口 · 滨江花坡',distance:9092,
    eye:[5882.5,11.29,-766.8],look:[5895.6,11.37,-797.4],riverLook:[5821,28,-835],offshore:172,
    note:'粉黛乱子草沿护坡铺开，临水踏步正对中南路口的小广场，三栋临街高楼映在江面。'},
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

export function reachView(distance,section,fromRiver,aspect) {
  const x=section.x,z=pathAt(x);
  const near=reachStops.reduce((a,b)=>Math.abs(distance-a.distance)<Math.abs(distance-b.distance)?a:b);
  const i=reachStops.indexOf(near),delta=distance-near.distance;
  const next=reachStops[i+(delta<0?-1:1)];
  const radius=next?Math.min(200,Math.abs(next.distance-near.distance)*.5):180;
  const w=1-smoothstep(Math.abs(delta),0,radius);
  const horizontal=(vertical,minWidth)=>{
    const usual=THREE.MathUtils.radToDeg(2*Math.atan(aspect*Math.tan(THREE.MathUtils.degToRad(vertical+(aspect<.84?8:0))*.5)));
    return Math.max(usual,minWidth);
  };
  if(fromRiver){
    const offset=section.bank+lerp(151,near.offshore,w);
    const eye=[x-section.tz*offset,7.6,section.z+section.tx*offset];
    const target=[x+section.tz*33,25,section.z-section.tx*33];
    const fov=lerp(43,39,w),width=near.key==='zhongnan'?56:near.key==='wanda'?54:41;
    return {eye,target:target.map((v,k)=>lerp(v,near.riverLook[k],w)),fov,
      horizontalFov:horizontal(fov,lerp(38,width,w)),near:.36,fogDensity:.00038};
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
  const fov=lerp(58,52,w);
  return {eye:camera,target:[camera[0]+Math.sin(angle)*Math.cos(pitch)*48,camera[1]+Math.sin(pitch)*48,
    camera[2]+Math.cos(angle)*Math.cos(pitch)*48],fov,horizontalFov:horizontal(fov,lerp(41,53,w)),near:.20,fogDensity:.00039};
}
