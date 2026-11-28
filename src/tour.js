import * as THREE from 'three';
import { boatPose } from './boat.js';
import { north, park, pathY } from './city.js';

export const stops = [
  {title:'镇江阁', sub:'从江面看四层飞檐和沿江灯火。', mark:0, boatX:-62, channel:.026},
  {title:'滨江步道', sub:'顺着石栏往前走，听江水拍岸。', mark:.24, boatX:96, channel:.155},
  {title:'长江夜航', sub:'上船，顺着水纹看向点军一侧的磨基山。', mark:.51, boatX:1628, channel:.37},
  {title:'夷陵长江大桥', sub:'三座倒 Y 形桥塔，把城市两岸连在一起。', mark:.78, boatX:2638, channel:.50},
];

const lerp=THREE.MathUtils.lerp;
const clamp=THREE.MathUtils.clamp;
export const wrap=(value,period)=>THREE.MathUtils.euclideanModulo(value,period);
const vector=(a,b,t)=>a.map((value,i)=>lerp(value,b[i],t));
const smooth=(x)=>x*x*(3-2*x);
const aim=(eye,target,fov=48)=>({eye,target,fov});

function blend(a,b,t) {
  return aim(vector(a.eye,b.eye,t),vector(a.target,b.target,t),lerp(a.fov,b.fov,t));
}

export function station(progress) {
  return Math.max(0,stops.findLastIndex(stop=>progress>=stop.mark-1e-6));
}

const tracks=[
  [aim([-54,22.8,169],[-13,21.5,4],43),aim([-37,23.8,164],[-5,22,4],43)],
  [aim([42,11.08,park(42)-1],[-4,19,-1],59),aim([36,11.1,park(36)-1],[-4,19,-1],58)],
  [aim([1470,28,302],[1651,23,397],53),aim([1541,32,316],[1821,22,432],53)],
  [aim([2110,81,195],[2745,42,44],51),aim([2250,68,166],[2758,44,51],53)],
];

export function tourView(progress) {
  const index=station(progress);
  const stop=stops[index], end=stops[index+1]?.mark??1;
  const amount=smooth(clamp((progress-stop.mark)/(end-stop.mark),0,1));
  if (index===3 && progress>=.86) {
    const start=progress<.945?.86:.945;
    const end=progress<.945?.945:1;
    const shot=progress<.945?filmShots.crossing:filmShots.closing;
    return {...blend(shot.a,shot.b,smooth((progress-start)/(end-start))),index};
  }
  const [start,finish]=tracks[index];
  return {...blend(start,finish,amount), index};
}

export function routeState(progress, time) {
  const s=stops[station(progress)];
  const start=s.mark;
  const next=stops[stops.indexOf(s)+1]?.mark??1;
  const u=clamp((progress-start)/(next-start),0,1);
  const shot=progress>=.945?filmShots.closing:progress>=.86?filmShots.crossing:null;
  return {
    time,
    boatX:shot?shot.boatX+24*u:s.boatX+u*[54,87,202,120][stops.indexOf(s)]+.62*(time%100),
    channel:shot?.channel??s.channel,
  };
}

export function boatView(x, time, channel, angle=0) {
  const pose=boatPose(x,time,channel);
  const dx=Math.cos(pose.angle), dz=Math.sin(pose.angle);
  const eye=[x+dx*14.7,pose.y+12.12,pose.z+dz*14.7];
  const heading=pose.angle + angle - .53;
  return aim(eye,[eye[0]+Math.cos(heading)*110,eye[1]+3.2,eye[2]+Math.sin(heading)*110],62);
}

export function bankView(x, angle=0) {
  const z=park(x)-1.8;
  const tangent=Math.atan2(park(x+1)-park(x-1),2);
  const heading=tangent+angle-.20;
  return aim([x,pathY+1.71,z],[x+Math.cos(heading)*37,pathY+3.3,z+Math.sin(heading)*37],62);
}

export function aerialView(progress) {
  const base=tourView(progress);
  const [x,y,z]=base.eye;
  return aim([x-60,y+82,z+72],[base.target[0],base.target[1]-14,base.target[2]],51);
}

export const filmShots = {
  opening: {progress:.043, a:tracks[0][0], b:tracks[0][1], boatX:-62, channel:.026},
  pavilion: {progress:.11, a:aim([40,22,83],[-6,24,7],49), b:aim([31,20,69],[-5,24,5],48), boatX:71, channel:.10},
  shore: {progress:.29, a:aim([46,11.04,park(46)-3.1],[-5,17,-1],62), b:aim([35,11.40,park(35)-2.6],[-4,18,-1],62), boatX:117, channel:.13},
  wake: {progress:.59,a:aim([1428,23,302],[1543,14,396],51),b:aim([1473,25,307],[1563,13,392],52),boatX:1530,channel:.388, speed:5},
  bridge: {progress:.81,a:tracks[3][0],b:tracks[3][1],boatX:2567,channel:.54, speed:5.4},
  crossing: {progress:.88,a:aim([2714,12,278],[2754,30,111],66),b:aim([2845,13,254],[2932,27,15],64),boatX:2765,channel:.58, speed:4.4},
  closing: {progress:.972,a:aim([2220,159,423],[2690,32,-20],52),b:aim([2242,181,457],[2696,27,-21],54),boatX:2852,channel:.54, speed:4.1},
};

export function filmView(shot, fraction, elapsed) {
  return {
    ...blend(shot.a,shot.b,smooth(fraction)),
    progress:shot.progress,
    time:elapsed,
    boatX:shot.boatX+(shot.speed??2.4)*elapsed,
    channel:shot.channel,
  };
}

export function navigate(x, delta, min=-1170, max=4330) {
  const next=clamp(x+delta,min,max);
  return Number.isFinite(north(next))?next:x;
}
