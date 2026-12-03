import map from './map.json';
import {yilingDeckDetail} from './bridge-layout.js';

export const walkStart=3728;
export const walkEnd=48;
export const greenwayEdges={inland:-5.65,river:2.62};
export const pavilionGreenwayEnd=210;
export const pavilionLookout={start:52,end:77,drop:.51};
export const quyuanChairRow={start:83,end:110};
export const atPavilionGreenway=x=>x>=28&&x<pavilionGreenwayEnd;
export const orangeSite=[1016,78];
export const teaSite=[516,112.5];
export const twinSquareX=1090;
// Centre X and paved width of the flights from the port plaza to the greenway.
export const wharfUpperStairs=[[3460,8.55],[3568,9.2],[3703,9.8]];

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
  {key:'wanda',x:walkStart,title:'万达广场',short:'万达',note:'从万达对面的江边出发，向上游走。',look:[3608,31,-645],
    detail:{key:'front',button:'看临江 1 号门',title:'万达广场 · 临江 1 号门',note:'从三峡游客中心一侧看挑高玻璃门厅、石阶和沿江裙楼。',
      eye:[3554.6,11.02,-619.9],look:[3558.0,19.0,-683.6],width:61,narrowWidth:39}},
  {key:'wharf',x:3584,title:'九码头',short:'九码头',note:'沿游客中心木构挑檐下的步道，可经台阶和引桥走到浮趸。',look:[3505,14,-544]},
  {key:'peace',x:3095,title:'世界和平公园',short:'和平公园',note:'十八株友谊树分列草坡两翼，园路从树间通向临江平台。',look:[3041,11,-434]},
  {key:'bridge',x:2643,title:'夷陵大桥北桥头',short:'夷陵桥',note:'沿江穿过桥底，石砌护坡上的步道逐层下到江边。',look:[2690,9.3,-296],narrowLook:[2662,9.3,-310],detail:yilingDeckDetail},
  {key:'memorial',x:2615,title:'宜昌大撤退纪念园',short:'纪念园',note:'石壁上的镂刻日期、船队浮雕与蓝色船锚。',look:[2586,13.5,-330]},
  {key:'hotel',x:2282,title:'宜昌国际大酒店',short:'胜利四路',note:'从江边看国酒的折面幕墙和圆形旋转餐厅。',look:[2253,48,-328],
    detail:{key:'entry',button:'看门厅',title:'国酒门厅',note:'从沿江大道对面看朱红雨棚、旗杆和石铺落客区。',
      eye:[2253.5,11.13,-269.4],look:[2258.0,14.75,-310.6],width:53}},
  {key:'yima',x:1836,title:'一马路江边',short:'一马路',note:'砖红铺地和树池从江边接到一马路口。',look:[1800.5,11.4,-111.7],fov:51},
  {key:'ermalu',x:1219,title:'二马路老街口',short:'二马路',note:'隔着沿江大道看二马路街口的灰砖、窗台和临街铺面。',look:[1211,14.0,-15],fov:45,
    detail:{key:'street',button:'看街口',title:'二马路街口',note:'过街口正对老街，灰砖立面和石板路沿巷口展开。',
      eye:[1216.0,11.07,28.7],look:[1208.8,13.55,-29],width:52}},
  {key:'pavilions',x:1147,title:'双亭广场',short:'双亭广场',note:'云集路石牌坊、凤纹石铺和临江双亭沿广场排开。',look:[1090,13.2,100],narrowLook:[1090,14,109],
    detail:{key:'orange',button:'看橘屋',title:'橘 · 元宇宙',note:'架空石基托起玻璃厅，橘色旋梯通向屋顶。',
      eye:[1038,10.99,113.9],look:[orangeSite[0],13.65,orangeSite[1]],width:46}},
  {key:'college',x:548,title:'学院街宜红茶室',short:'学院街',note:'宜红茶室的镜面玻璃映着树色，屋檐像展开的羽翼。',look:[teaSite[0],12.17,teaSite[1]],fov:49},
  {key:'quyuan',x:88,title:'屈原广场',short:'屈原广场',note:'石柱上的屈原手持《离骚》，广场边是木桨灯和石栏。',look:[72.7,13.43,39],fov:48},
  {key:'pavilion',x:walkEnd,title:'镇江阁',short:'镇江阁',note:'到达西陵一路江边，可进广场近看镇江阁。',look:[-4,22,5],
    detail:{key:'show',button:'进广场看阁灯',title:'镇江阁前广场',note:'从牌楼旁看朱柱、回廊和格扇上的流动山水。',
      eye:[-25,11.12,-34],look:[-4,20.2,10],width:77,narrowWidth:39}},
].map(stop=>({...stop,distance:walkingDistance(stop.x)}));

export function walkStation(distance) {
  const index=walkStops.findIndex(stop=>stop.distance>=distance);
  if(index<=0) return walkStops[index===0?0:walkStops.length-1];
  const ahead=walkStops[index], behind=walkStops[index-1];
  return distance-behind.distance<ahead.distance-distance?behind:ahead;
}
