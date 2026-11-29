import map from './map.json';

export const walkStart=3728;
export const walkEnd=48;

function sample(line,key) {
  if(key<=line[0][0]) return line[0][1];
  if(key>=line.at(-1)[0]) return line.at(-1)[1];
  let left=0, right=line.length-1;
  while(right-left>1) {
    const middle=(left+right)>>1;
    if(key<line[middle][0]) right=middle;
    else left=middle;
  }
  const [start,from]=line[left], [end,to]=line[right];
  return from+(to-from)*(key-start)/(end-start);
}

// The paved foot lane follows the river side of the mapped Greenway.
export function walkZ(x) {
  const path=map.walk.path;
  const pierClearance=1.45*Math.exp(-Math.pow((x-2693)/15,2));
  return (sample(path,x-6)+2*sample(path,x)+sample(path,x+6))*.25+2.7-pierClearance;
}

const distanceToX=[[0,walkStart]];
const xToDistance=[[walkStart,0]];
let length=0, previousX=walkStart, previousZ=walkZ(walkStart);
for(let x=walkStart-4;x>=walkEnd;x-=4) {
  const z=walkZ(x);
  length+=Math.hypot(x-previousX,z-previousZ);
  distanceToX.push([length,x]);
  xToDistance.push([x,length]);
  previousX=x;
  previousZ=z;
}
xToDistance.reverse();
export const walkLength=length;
export const walkX=distance=>sample(distanceToX,distance);
export const walkingDistance=x=>sample(xToDistance,x);

export const walkStops=[
  {x:walkStart,title:'万达广场',short:'万达',note:'从万达对面的江边出发，向上游走。',look:[3608,31,-645]},
  {key:'wharf',x:3552,title:'九码头',short:'九码头',note:'经过三峡游客中心的木构挑檐和钟楼。',look:[3464,22,-576]},
  {x:3095,title:'世界和平公园',short:'和平公园',note:'沿开阔草坪和临水平台走向桥头。',look:[3027,13,-425]},
  {x:2715,title:'夷陵大桥北桥头',short:'夷陵桥',note:'沿江穿过桥底，旁边是看江的台阶。',look:[2659,13,-326]},
  {key:'memorial',x:2615,title:'宜昌大撤退纪念园',short:'纪念园',note:'石壁上的镂刻日期、船队浮雕与蓝色船锚。',look:[2586,13.5,-330]},
  {key:'hotel',x:2282,title:'宜昌国际大酒店',short:'胜利四路',note:'这里能看清国酒的折面幕墙、旋转餐厅和朱红雨棚。',look:[2253,48,-328]},
  {x:1840,title:'一马路江边',short:'一马路',note:'沿江大道在这里与一马路相接，临街是住宅和底商。',look:[1787,22,-168]},
  {x:1270,title:'二马路老街口',short:'二马路',note:'隔着沿江大道看老街的灰砖、窗台和临街铺面。',look:[1216,15,-13]},
  {key:'pavilions',x:1134,title:'双亭广场',short:'双亭广场',note:'云集路尽头的青瓦双亭和石牌坊临江而立。',look:[1092,13.7,109],narrowLook:[1092,15.4,123.8]},
  {x:586,title:'学院街江边',short:'学院街',note:'沿树荫下的石铺小路，走向镇江阁。',look:[530,14,116]},
  {x:walkEnd,title:'镇江阁',short:'镇江阁',note:'到达西陵一路江边，回望走过的滨江绿道。',look:[-4,22,5]},
].map(stop=>({...stop,distance:walkingDistance(stop.x)}));

export function walkStation(distance) {
  const index=walkStops.findIndex(stop=>stop.distance>=distance);
  if(index<=0) return walkStops[index===0?0:walkStops.length-1];
  const ahead=walkStops[index], behind=walkStops[index-1];
  return distance-behind.distance<ahead.distance-distance?behind:ahead;
}
