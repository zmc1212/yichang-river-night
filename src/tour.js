import * as THREE from 'three';
import { boatPose } from './boat.js';
import { north, park, pathY, walkGround } from './city.js';
import { walkStation, walkStops, walkX, walkZ } from './walk-layout.js';
import {bridgePoint,yilingPierDetail} from './bridge-layout.js';
export {homeBridgeView} from './bridge-layout.js';

export const stops = [
  {title:'镇江阁', sub:'从江面看四层金檐，点「阁灯」近看楼体光影。', mark:0, boatX:-62, channel:.026},
  {title:'滨江步道', sub:'从灯下走过花境和亲水台阶。', mark:.24, boatX:96, channel:.155},
  {title:'长江夜航', sub:'选「两岸」在江心转头看楼灯，也可单独看磨基山。', mark:.51, boatX:1628, channel:.37},
  {title:'夷陵长江大桥', sub:'选「北岸」看九码头与万达，选「南岸」隔江看点军。', mark:.78, boatX:2638, channel:.50},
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

const track=[
  {mark:0, view:aim([-76,17.6,158],[-24,22.4,8],38), boat:-62, channel:.026},
  {mark:.105, view:aim([-24,16.6,148],[-2,24.4,5],45), boat:-29, channel:.038},
  {mark:.176, view:aim([44,15.2,park(44)+23],[-2,19.5,4],56), boat:38, channel:.097},
  {mark:.24, view:aim([127,11.6,park(127)+1.4],[68,15.7,park(68)-2],57), boat:96, channel:.155},
  {mark:.32, view:aim([157,13.2,park(157)+5],[92,16.1,park(92)-2],61), boat:208, channel:.181},
  {mark:.403, view:aim([531,47,274],[821,31,508],57), boat:702, channel:.274},
  {mark:.51, view:aim([1442,24,321],[1749,22,576],56), boat:1628, channel:.37},
  {mark:.618, view:aim([1695,34,351],[2035,26,566],55), boat:1864, channel:.43},
  {mark:.70, view:aim([1855,57,290],[2340,40,72],53), boat:2185, channel:.47},
  {mark:.78, view:aim([2110,81,195],[2745,42,44],51), boat:2638, channel:.50},
  {mark:.843, view:aim([2485,37,249],[2770,35,117],55), boat:2702, channel:.56},
  {mark:.924, view:aim([2824,12,258],[2858,25,105],62), boat:2788, channel:.58},
  {mark:1, view:aim([3132,129,423],[2709,42,46],53), boat:2890, channel:.57},
];

function routeInterval(progress) {
  const index=Math.min(track.length-2,track.findLastIndex(key=>key.mark<=progress));
  const a=track[Math.max(0,index)], b=track[Math.max(0,index)+1];
  return {a,b,u:clamp((progress-a.mark)/(b.mark-a.mark),0,1)};
}

export function tourView(progress,aspect=16/9) {
  const {a,b,u}=routeInterval(progress);
  const view=blend(a.view,b.view,smooth(u));
  // At the quay a portrait crop otherwise loses the bow and one edge of the pavilion.
  const portrait=(1-THREE.MathUtils.smoothstep(aspect,.48,.96))*(1-THREE.MathUtils.smoothstep(progress,.04,.176));
  const framed=portrait>0?blend(view,aim([-77,24.5,246],[-32.5,22.5,30],56),portrait):view;
  return {...framed,index:station(progress)};
}

export function routeState(progress, time) {
  const {a,b,u}=routeInterval(progress);
  return {
    time,
    boatX:lerp(a.boat,b.boat,u)+31*(1-Math.exp(-time*.026)),
    channel:lerp(a.channel,b.channel,u),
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

export function waterfrontWalkView(distance,aspect) {
  const x=walkX(distance), z=walkZ(x);
  const eye=[x,walkGround(x,z)+1.68,z];
  const nextX=x-27, nextZ=walkZ(nextX);
  const stop=walkStation(distance);
  const index=walkStops.indexOf(stop);
  const neighbor=walkStops[index+(distance<stop.distance?-1:1)];
  const reach=neighbor?Math.min(82,Math.abs(neighbor.distance-stop.distance)*.5):82;
  const scenic=1-THREE.MathUtils.smoothstep(Math.abs(distance-stop.distance),8,reach);
  const walkingDirection=new THREE.Vector3(nextX-x,walkGround(nextX,nextZ)+2.48-eye[1],nextZ-z).normalize();
  const [lookX,lookY,lookZ]=(aspect<.84?stop.narrowLook:null)??stop.look;
  const scenicDirection=new THREE.Vector3(lookX-x,lookY-eye[1],lookZ-z).normalize();
  const target=walkingDirection.lerp(scenicDirection,scenic).multiplyScalar(40).add(new THREE.Vector3(...eye));
  return {...aim(eye,target.toArray(),lerp(56,stop.fov??60,scenic)),near:.13,fogDensity:.00038};
}


export function detailView(detail,aspect) {
  const wide=THREE.MathUtils.smoothstep(aspect,.48,1.70);
  return {eye:detail.eye,target:detail.look,horizontalFov:lerp(detail.narrowWidth??detail.width,detail.width,wide),
    near:.13,fogDensity:.00038,yilingRiver:detail.yilingRiver??0};
}

export function pierView(aspect) {
  return detailView(yilingPierDetail,aspect);
}

export function pavilionView(aspect) {
  const wide=clamp((aspect-.50)/.94,0,1);
  return {
    eye:vector([35,10.1,231],[116,11,278],wide),
    target:vector([-8.5,17.1,20],[-36,13,28],wide),
    horizontalFov:lerp(14.8,28.9,wide),near:3,fogDensity:.00034,
  };
}

export function southBankView(aspect) {
  const wide=clamp((aspect-.82)/.89,0,1);
  const halfWidth=Math.tan(THREE.MathUtils.degToRad(lerp(23.4,42.78,wide))*.5);
  return {
    eye:vector([3480,274,-1285],[3630,278,-940],wide),
    target:vector([2861,111,-222],[2762,118,-127],wide),
    horizontalFov:THREE.MathUtils.radToDeg(2*Math.atan(halfWidth*Math.max(1,aspect/(16/9)))),
    fogDensity:.000164,
  };
}

export function northBankView(aspect) {
  const wide=clamp((aspect-.46)/1.23,0,1);
  const halfWidth=Math.tan(THREE.MathUtils.degToRad(lerp(38,45.4,wide))*.5);
  return {
    eye:vector([4820,101,-175],[4520,105,98],wide),
    target:[3835,lerp(99,76,wide),lerp(-700,-687,wide)],
    horizontalFov:THREE.MathUtils.radToDeg(2*Math.atan(halfWidth*Math.max(1,aspect/(16/9)))),
    // The river view has no close geometry, so a farther near plane preserves facade depth precision.
    near:18,
    fogDensity:.000255,
  };
}

export function riverbanksView(aspect, turn, time) {
  const wide=THREE.MathUtils.smoothstep(aspect,.50,1.72);
  const blend=smooth(turn);
  const eye=[3610,13.4,42];
  const northTarget=vector([3760,23,-670],[3716,37,-652],wide);
  const southTarget=vector([2227,29,1110],[2245,50,1070],wide);
  const bearing=p=>Math.atan2(p[2]-eye[2],p[0]-eye[0]);
  const tilt=p=>Math.atan2(p[1]-eye[1],Math.hypot(p[0]-eye[0],p[2]-eye[2]));
  const from=bearing(northTarget);
  const sweep=wrap(bearing(southTarget)-from+Math.PI,2*Math.PI)-Math.PI;
  const heading=from+blend*sweep;
  return {
    eye,target:[eye[0]+100*Math.cos(heading),eye[1]+100*Math.tan(lerp(tilt(northTarget),tilt(southTarget),blend)),eye[2]+100*Math.sin(heading)],
    horizontalFov:lerp(lerp(35.5,60,wide),lerp(14.6,31,wide),blend),
    near:2,fogDensity:lerp(.000245,.000215,blend),
    boatX:3140+wrap(483+time*3.0,1450),channel:.36,
  };
}

export function mojiView(aspect) {
  const wide=clamp((aspect-.46)/1.12,0,1);
  return {
    eye:vector([2420,49,-41],[2440,34,-114],wide),
    target:vector([2088,69,766],[2040,64,764],wide),
    horizontalFov:lerp(41,56,wide),
    near:8,
    fogDensity:.000205,
  };
}

export function aerialView(progress, aspect) {
  if(station(progress)===0) {
    const landscape=aim([-161,84,253],[61,45,-63],48);
    const portrait=aim([-105,124,535],[17,54,-68],55);
    return blend(portrait,landscape,clamp((aspect-.50)/.43,0,1));
  }
  if(station(progress)===3 && progress<.88) {
    return aim(bridgePoint(563,125,-114),bridgePoint(285,53,2),45);
  }
  const base=tourView(progress);
  const [x,y,z]=base.eye;
  return aim([x-60,y+82,z+72],[base.target[0],base.target[1]-14,base.target[2]],51);
}

export const filmShots = {
  opening: {progress:.043, a:aim([-54,22.8,169],[-13,21.5,4],43), b:aim([-37,23.8,164],[-5,22,4],43), boatX:-62, channel:.026},
  pavilion: {progress:.11, a:aim([40,22,83],[-6,24,7],49), b:aim([31,20,69],[-5,24,5],48), boatX:71, channel:.10},
  shore: {progress:.29, a:aim([46,11.04,park(46)-3.1],[-5,17,-1],62), b:aim([35,11.40,park(35)-2.6],[-4,18,-1],62), boatX:117, channel:.13},
  wake: {progress:.59,a:aim([1428,23,302],[1543,14,396],51),b:aim([1473,25,307],[1563,13,392],52),boatX:1530,channel:.388, speed:5},
  bridge: {progress:.81,a:aim([2110,81,195],[2745,42,44],51),b:aim([2250,68,166],[2758,44,51],53),boatX:2567,channel:.54, speed:5.4},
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
