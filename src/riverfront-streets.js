import * as THREE from 'three';
import { footprintTop, group } from './geometry.js';

const streets = [
  {width:16,points:[[-90.2,-89],[-83.7,-93.8],[19.4,-238.5],[74.6,-317.9]],divider:true}, // 西陵一路
  {width:9.3,points:[[64.2,-10.4],[67,-21.5],[79.2,-75.8],[107,-200.9]]},
  {width:11.5,points:[[174,17],[179.9,2.2],[224.1,-104.3],[248.7,-165.8],[287.8,-263.4]],divider:true}, // 献福路
  {width:12,points:[[19.4,-238.5],[40.7,-225.4],[78.5,-210.9],[120.3,-197.6],[248.7,-165.8],[359.1,-137.7],[458.3,-124]]}, // 民主路
  {width:5.8,points:[[79.2,-75.8],[37.9,-94.3],[13.8,-108.3],[9.2,-114.5],[8,-124.7],[12,-134.3],[39.7,-173.9]]},
];

function ribbon(points,halfWidth) {
  function edge(side) {
    return points.map(([x,z],i)=>{
      const a=points[Math.max(0,i-1)], b=points[Math.min(points.length-1,i+1)];
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      return [x+side*halfWidth*(b[1]-a[1])/length,z-side*halfWidth*(b[0]-a[0])/length];
    });
  }
  return [...edge(-1),...edge(1).reverse()];
}

export function buildRiverfrontStreets(parent,mat,base) {
  const block=group(parent,'镇江阁沿街入口与街巷');
  const asphalt=mat('镇江阁后街沥青','#535758',{surface:'asphalt',roughness:.91});
  const paving=mat('沿江建筑门前铺地','#9c978c',{surface:'pavers',roughness:.87});
  const stone=mat('沿街台阶与路缘石','#ada79b',{surface:'ashlar',roughness:.9});
  const line=mat('后街道路白线','#b6b1a4',{roughness:.9});
  for(const {points,width,divider} of streets){
    const half=width*.5;
    footprintTop(block,ribbon(points,half+1.55),base+.005,paving);
    footprintTop(block,ribbon(points,half),base+.021,asphalt);
    if(!divider)continue;
    const from=new THREE.Vector2(), to=new THREE.Vector2();
    for(let i=0;i<points.length-1;i++){
      from.set(...points[i]); to.set(...points[i+1]);
      const distance=from.distanceTo(to);
      for(let d=4;d<distance-7;d+=10.4){
        const start=from.clone().lerp(to,d/distance).toArray();
        const end=from.clone().lerp(to,(d+3.8)/distance).toArray();
        footprintTop(block,ribbon([start,end],.062),base+.035,line);
      }
    }
  }
  for(const outline of [
    [[-126.4,-156.7],[-111.7,-138.7],[-76.5,-119.2],[-65.6,-136.4],[-75.9,-167.4],[-113.1,-169.1]],
    [[-51.5,-92],[-21.8,-68.2],[13.2,-50.5],[49.3,-41.4],[49.3,-51.3],[-6.9,-77.9],[-33.9,-107.5]],
    [[86,-28.9],[105,-23.1],[102.4,-13.8],[82.5,-18.0]],
    [[104.4,-83.0],[126.9,-79.1],[136.4,-106.9],[116.8,-112.8]],
  ]){
    footprintTop(block,outline,base+.018,stone);
  }
}
