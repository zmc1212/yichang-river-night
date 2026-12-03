import * as THREE from 'three';
import {group} from './geometry.js';
import {avenueSection} from './avenue-layout.js';
import {craneSite} from './zhongnan-layout.js';
import {buildTianranPagoda} from './tianran-pagoda.js';
import {buildLighthouseSquare} from './lighthouse-square.js';
import {buildYigangCrane} from './yigang-crane.js';
import data from './avenue.json';

function site(parent,id,name,distance) {
  const node=group(parent,name),[x,z]=data.marks[id],s=avenueSection(distance);
  node.position.set(x,9.48,z);
  node.rotation.y=-Math.atan2(s.tz,s.tx);
  return node;
}

export function buildAvenueLandmarks(parent,mat,park,maps) {
  const m={};
  for (const [key,label,color,kind] of [
    ['pavers','广场石铺','#a9a59b','pavers'],['lime','浅色石线脚','#c3bbab','concrete'],
    ['stone','灰花岗岩','#918b80','ashlar'],['tile','灰瓦檐','#625f59','tile'],
    ['ivory','灯塔白色抹面','#e9e5da','concrete'],['dark','灯室深灰金属','#343c40'],
    ['recess','拱洞阴影','#282724'],['glass','蓝灰玻璃','#546971'],['steel','旧码头钢构','#687778'],
    ['copper','铜塔刹','#85795c'],['conveyor','磨盘溪码头灰蓝钢架','#697e82'],
    ['yellow','龙门吊工程黄','#e8ad26'],['ochre','龙门吊旧钢板','#ab7729'],
  ]) m[key]=mat(label,color,{surface:kind,roughness:kind ? .84 : .53});
  m.glow=mat('广场向下暖灯','#ffdeaa',{emissive:'#ffcd81',emissiveIntensity:1.8});
  m.beacon=mat('瞭望室内灯','#ffefd1',{emissive:'#ffe0a4',emissiveIntensity:1.4});

  const tower=site(parent,1058306288,'天然塔 · 八棱七层砖塔',9609);
  buildTianranPagoda(tower,m,mat,park,maps);
  const beacon=site(parent,9776555283,'磨盘港 · 灯塔广场',20528);
  buildLighthouseSquare(beacon,m,mat,park);
  const crane=group(parent,'原宜港集装箱码头龙门吊');
  crane.position.set(craneSite.x,9.48,craneSite.z);
  crane.rotation.y=-1.46;
  const show=buildYigangCrane(crane,m,mat);

  const litSites=[[9609,tower,15,17,720],[craneSite.distance,crane,19,16,980],[20528,beacon,17,18,840]];
  const wash=litSites.map(([distance,node,offset,height,power])=>{
    const spots=[0,1].map(i=>{
      const tint=node===tower?(i?'#ffe4b8':'#fff2dc'):(i?'#ffd496':'#f2e1bf');
      const spot=new THREE.SpotLight(tint,power,100,.56,.64,2);
      spot.position.copy(node.position).add(new THREE.Vector3(i?offset:-offset,.86,i?9:-12));
      spot.target.position.copy(node.position).add(new THREE.Vector3(0,height,0));
      parent.add(spot,spot.target);
      return spot;
    });
    return {distance,power,spots};
  });
  return {
    updateLighting(dusk,distance,alongWater,aerial) {
      for (const site of wash) for (const spot of site.spots) {
        spot.visible=alongWater||Math.abs(site.distance-distance)<520;
        spot.intensity=site.power*(1-dusk*.93);
      }
      const night=1-dusk;
      m.brick.emissiveIntensity=(aerial?2.28:1.60)*night;
      m.cornice.emissiveIntensity=.025+.76*night;
      m.portal.emissiveIntensity=.035+.43*night;
      m.lime.emissive.setRGB(.075,.055,.031).multiplyScalar(1-dusk*.91);
      m.ivory.emissive.setRGB(.15,.131,.10).multiplyScalar(1-dusk*.94);
      m.watchGlass.emissiveIntensity=.025+.32*night;
      m.conveyor.emissive.setRGB(.027,.047,.057).multiplyScalar(1-dusk*.90);
      m.yellow.emissive.setRGB(.17,.085,.012).multiplyScalar(1-dusk*.94);
      m.glow.emissiveIntensity=1.8*(1-dusk*.90);
      m.beacon.emissiveIntensity=.12+1.28*night;
      show.updateLighting(dusk);
    },
    updateTime:show.updateTime,
  };
}
