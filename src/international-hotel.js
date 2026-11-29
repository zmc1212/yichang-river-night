import * as THREE from 'three';
import { facadeMesh, outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { batchStatic, beam, box, cylinder, footprintTop, grid, group, instances, randomFrom, texture } from './geometry.js';
import { facadeSign } from './wujia-waterfront.js';

// The mapped podium sets the build line. The three river-facing fins are
// reconstructed from the elevation photographs, in frontage/depth metres.
const angle=-.217, cos=Math.cos(angle), sin=Math.sin(angle);
const entry=[2259.0,-312.93];
const position=(u,z)=>[entry[0]+u*cos-z*sin,entry[1]+u*sin+z*cos];
const front={length:50,point:(u,y,z)=>{
  const [x,d]=position(-u,z);
  return [x,y,d];
}};
const floorHeight=3.06;
const frontContour=[
  [-17.8,-14.4,'corner'],[-15.3,-11.8,'glass'],[-7.1,-11.8,'bay'],[-5.5,-9.65,'spandrel'],
  [-4.36,-10.02,'blade'],[-3.08,-11.66,'blade'],[-1.64,-10.29,'blade'],[0,-8.85,'blade'],
  [1.64,-10.29,'blade'],[3.08,-11.66,'blade'],[4.36,-10.02,'spandrel'],[5.5,-9.65,'bay'],
  [7.1,-11.8,'glass'],[15.3,-11.8,'corner'],[17.8,-14.4,'return'],
];

function lightingMaterials(mat,shared) {
  const granite=texture(1024,1024,(ctx,w,h)=>{
    const random=randomFrom(7149), step=64;
    for(let y=0;y<h;y+=step) for(let x=0;x<w;x+=step) {
      const t=Math.floor(random()*22), offset=(y/step)%2*32;
      ctx.fillStyle=`rgb(${186+t},${172+t},${157+t})`;
      ctx.fillRect(x-offset,y,step-1,step-1);
      if(!x&&offset) ctx.fillRect(w-offset,y,offset-1,step-1);
    }
    for(let i=0;i<39000;i++) {
      const t=random()>.43?240:87;
      ctx.fillStyle=`rgba(${t},${t},${t},${random()*.22})`;
      ctx.fillRect(random()*w,random()*h,1+random()*2.8,1+random()*3);
    }
  });
  granite.wrapS=granite.wrapT=THREE.RepeatWrapping;
  const glass=['#33534f','#42665e','#3e605c','#365b58','#44665f','#3c5758'].map((color,i)=>
    mat(`国酒幕墙 ${i+1}`,color,{metalness:.33,roughness:.26+i*.027,envMapIntensity:1.27,
      emissive:'#59756f',emissiveIntensity:.11}));
  const room=shared.rooms.clone();
  room.color.set('#acb4a2');
  const light=(label,color,power)=>mat(label,color,{emissive:color,emissiveIntensity:power});
  return {
    glass,room,
    stone:mat('国酒浅米灰石材','#e0d6ca',{surface:'concrete',roughness:.70}),
    stoneShadow:mat('国酒石材侧口','#a19a8d',{surface:'concrete',roughness:.76}),
    podium:mat('国酒裙房方格花岗岩','#d2c5b6',{map:granite,bumpMap:granite,bumpScale:.016,roughness:.81}),
    dark:mat('国酒楼冠底口及凹槽','#263733',{roughness:.58,metalness:.23}),
    nickel:mat('国酒幕墙银绿分缝','#8d9d95',{roughness:.41,metalness:.54}),
    steel:mat('国酒旋转厅磨砂金属檐口','#c2c2bb',{roughness:.44,metalness:.43,envMapIntensity:.80}),
    canopy:mat('国酒门厅朱红雨棚','#87362e',{surface:'concrete',roughness:.55,metalness:.11,
      emissive:'#902925',emissiveIntensity:.17}),
    collar:mat('国酒基座黑花岗岩','#4e5149',{surface:'ashlar',roughness:.64}),
    forecourt:mat('国酒落客区浅灰方砖','#a8a299',{map:granite,bumpMap:granite,bumpScale:.013,
      roughness:.87,side:THREE.DoubleSide}),
    leaf:['#424b37','#51573d','#374039'].map((color,i)=>mat(`国酒雨棚花坛叶簇 ${i+1}`,color,{
      roughness:.86,side:THREE.DoubleSide,
    })),
    verdigris:light('国酒青绿立面导线','#74cbb7',1.69),
    edgeLight:light('国酒顶层青绿檐线','#a8d5c5',.85),
    pixel:light('国酒蓝白立面点灯','#8cbdcc',.98),
    warm:light('国酒客堂暖光','#f1ce96',1.04),
  };
}

function towerShaft(draw,solid,mats,shared,base) {
  const shaftBottom=base+13.1, shaftTop=shaftBottom+22*floorHeight;
  const perimeter=[...frontContour,[17.8,-39.1,'back'],[15.5,-41.7,'back'],[-15.5,-41.7,'back'],[-17.8,-39.1,'return']].reverse();
  const outline=perimeter.map(([u,z])=>position(u,z));
  const faces=walls(outwardOutline(outline));
  // Each face faces outwards. Determine its band from the same ordered points.
  const styles=perimeter.map((_,i)=>perimeter[(i+1)%perimeter.length][2]);
  const bulbs=[];
  for(const [edge,face] of faces.entries()) {
    const {length}=face, kind=styles[edge];
    const projecting=kind==='bay'||kind==='spandrel';
    const fin=kind==='blade';
    const frontGlass=kind==='glass'||kind==='corner';
    const bays=Math.max(1,Math.round(length/(frontGlass?1.04:fin?.69:1.55)));
    const bay=length/bays;
    const random=randomFrom(12690+edge*765);
    draw.panel(face,mats.dark,0,shaftBottom,length,shaftTop,-.11);
    for(let f=0;f<22;f++) {
      const y=shaftBottom+f*floorHeight;
      const sill=projecting?.59:.12;
      const head=floorHeight-(projecting?.56:.12);
      if(projecting) {
        draw.band(face,mats.stone,0,y-.035,length,y+sill,-.06,.14,mats.stoneShadow);
        draw.band(face,mats.stone,0,y+head,length,y+floorHeight,-.055,.14,mats.stoneShadow);
      } else if(fin) draw.panel(face,mats.nickel,0,y+.067,length,y+.111,.044);
      else draw.panel(face,mats.nickel,0,y+.068,length,y+.107,.050);
      for(let col=0;col<bays;col++) {
        const left=col*bay, right=left+bay;
        const green=mats.glass[fin?0:Math.floor(random()*mats.glass.length)];
        const inward=projecting?-.094:.006;
        draw.panel(face,green,left+.022,y+sill,right-.022,y+head,inward);
        const occupied=frontGlass?.13+.047*Math.sin(f*.77):.16+.061*Math.sin(f*.59+edge);
        if(!fin&&random()<occupied) {
          const choice=5+Math.floor(random()*10);
          draw.panel(face,mats.room,left+.067,y+sill+.085,right-.056,y+head-.12,inward+.013,roomUV(choice));
        }
        if(frontGlass) {
          draw.panel(face,mats.nickel,left,y+1.48,right,y+1.513,.041);
          for(const h of [.61,1.99]) bulbs.push({pos:face.point(left+bay*.66,y+h,.065),scale:[.072,.072,.072]});
        }
        if(col>0) draw.panel(face,mats.nickel,left-.016,y+.04,left+.016,y+floorHeight-.015,.048);
      }
    }
    if(kind==='bay'||kind==='spandrel'||fin&&edge%2===0||kind==='corner') {
      const width=fin?.080:.112;
      draw.band(face,mats.nickel,0,shaftBottom,width+.12,shaftTop,-.045,.166);
      beam(solid,mats.verdigris,face.point(width*.61,shaftBottom+.15,.207),
        face.point(width*.61,shaftTop-.059,.207),width,.053);
    }
  }
  instances(solid,new THREE.SphereGeometry(.65,6,4),mats.pixel,bulbs);

  // The upper stone shoulders rise in three levels underneath the centered drum.
  const tiers=[
    {half:17.77,front:-12.7,back:-40.65,y:shaftTop,top:base+83.65},
    {half:14.70,front:-14.1,back:-38.2,y:base+83.65,top:base+87.01},
    {half:11.54,front:-15.0,back:-35.60,y:base+87.01,top:base+89.20},
  ];
  for(const [level,tier] of tiers.entries()) {
    const {half,front:near,back,y,top}=tier;
    const plan=outwardOutline([
      [-half,near-1.07],[-half+1.37,near],[-5.38,near],[-4.08,near+1.52],[-2.1,near+.93],
      [0,near+2.34],[2.1,near+.93],[4.08,near+1.52],[5.38,near],[half-1.37,near],[half,near-1.07],
      [half,back+1.60],[half-1.5,back],[-half+1.5,back],[-half,back+1.60],
    ].map(([x,z])=>position(x,z)));
    for(const face of walls(plan)) {
      const {length}=face, count=Math.max(1,Math.round(length/(level===2?4.6:3.50)));
      draw.panel(face,mats.stone,0,y-.031,length,top);
      draw.band(face,mats.steel,0,top-.16,length,top+.12,-.04,.095);
      draw.panel(face,mats.edgeLight,.035,top-.078,length-.038,top-.027,.102);
      for(let i=0;i<count;i++) {
        const x=i*length/count, w=length/count;
        draw.panel(face,mats.dark,x+w*.23,y+.58,x+w*.81,top-.55,.016);
        draw.panel(face,i%3===0&&level===0?mats.room:mats.glass[(level+i)%6],x+w*.25,y+.66,x+w*.79,top-.62,.023,roomUV(12+(i%4)));
      }
    }
    footprintTop(solid,plan,top+.015,shared.roof);
  }
}

function roofRestaurant(solid,draw,mats,base) {
  const [cx,cz]=position(0,-23.37);
  const ring=(lo,hi,top,bottom,material)=>cylinder(solid,material,cx,base+(hi+lo)*.5,cz,top,bottom,hi-lo,80);
  ring(88.75,90.4,9.24,8.64,mats.dark);
  ring(90.4,91.32,11.43,10.95,mats.steel);
  ring(91.32,92.18,12.00,11.44,mats.steel);
  ring(92.18,95.36,11.91,11.91,mats.glass[1]);
  ring(95.36,95.77,12.04,12.04,mats.steel);
  ring(95.77,99.31,11.94,12.01,mats.steel);
  ring(99.31,99.82,11.84,11.94,mats.steel);
  ring(99.82,100.35,10.89,11.05,mats.dark);
  const perimeter=Array.from({length:80},(_,i)=>{
    const angle=i*Math.PI/40;
    return [cx+Math.cos(angle)*12.055,cz+Math.sin(angle)*12.055];
  });
  for(const [i,face] of walls(perimeter).entries()) {
    const {length}=face;
    draw.panel(face,mats.dark,.020,base+92.25,length-.023,base+95.28,-.119);
    const dining=i%11!==4&&i%11!==8&&i%11!==9;
    const lite=dining?mats.room:mats.glass[i%3];
    draw.panel(face,lite,.025,base+92.33,length-.027,base+95.18,-.038,roomUV((i*7)%4+12));
    if(dining) draw.panel(face,mats.warm,.10,base+94.7,length-.11,base+94.79,-.018);
    draw.panel(face,mats.warm,.018,base+92.33,length-.019,base+92.42,-.008);
    draw.panel(face,mats.steel,0,base+92.16,.041,base+95.35,-.013);
  }
  for(const [i,character] of [...'宜昌国际大酒店'].entries()) {
    const middle=Math.PI/2+angle+(3-i)*.227;
    const face=walls([middle-.104,middle+.104].map(a=>[cx+12.1*Math.cos(a),cz+12.1*Math.sin(a)]))[0];
    facadeSign(draw,face,character,face.length*.5,base+96.44,face.length*.88,2.09,'#ef8279',.035);
  }
}

function hotelForecourt(solid,draw,mats,base) {
  const walk=(u,z)=>front.point(u,base+.039-(z/10)*.071,z);
  grid(solid,mats.forecourt,45,16,(u,v)=>walk((u-.5)*(43+2*v),.19+9.36*v),
    {texture:(_,u,v)=>[u*4.63,v*.96]});
  for(const [a,b] of [[-21.4,-7.9],[8.1,21.4]]) {
    beam(solid,mats.collar,front.point(a,base+.066,9.54),front.point(b,base+.066,9.54),.146,.26);
    beam(solid,mats.stoneShadow,front.point(a,base+.147,9.54),front.point(b,base+.147,9.54),.041,.285);
  }
  for(const u of [-17.10,-12.48,12.48,17.10]) {
    const [x,z]=position(u,2.31);
    cylinder(solid,mats.collar,x,base+.312,z,.538,.395,.686,16);
    cylinder(solid,mats.stoneShadow,x,base+.653,z,.551,.551,.09,16);
    cylinder(solid,mats.collar,x,base+.895,z,.087,.146,.53,8);
    const random=randomFrom(Math.round(u*16+957));
    for(let layer=0;layer<2;layer++) for(let i=0;i<11;i++) {
      const angle=i*Math.PI*2/11+random()*.37, reach=.46+random()*.19+layer*.10;
      grid(solid,mats.leaf[(i+layer)%3],6,1,(t,v)=>{
        const distance=t*reach, width=(v-.5)*.145*Math.sin(t*Math.PI);
        return [x+Math.cos(angle)*distance+Math.sin(angle)*width,
          base+1.075-layer*.06+(.40-layer*.13)*Math.sin(t*Math.PI)-t*t*.22,
          z+Math.sin(angle)*distance-Math.cos(angle)*width];
      });
    }
  }
  draw.band(front,mats.collar,-5.15,base+.01,5.15,base+.51,7.30,8.43);
  facadeSign(draw,front,'国 际 大 酒 店',0,base+.098,5.48,.31,'#c4a575',8.442);
  const flags=['#467a8d','#b74a42','#58778d'];
  for(const [i,u] of [-3.3,0,3.3].entries()) {
    const [x,z]=position(u,7.73), height=i===1?11.3:10.55;
    cylinder(solid,mats.steel,x,base+.50+height*.5,z,.042,.068,height,12);
    cylinder(solid,mats.collar,x,base+.568,z,.27,.33,.22,12);
    const cloth=new THREE.MeshStandardMaterial({color:flags[i],roughness:.81,side:THREE.DoubleSide});
    grid(solid,cloth,10,6,(s,t)=>front.point(-u+.047+1.65*s,
      base+height-.56+1.06*t-.092*s*s,7.73+Math.sin(s*6.9+t)*s*.19));
  }
  const lights=[];
  for(const u of [-8.7,3.13,8.7]) {
    const power=u===3.13?38:53;
    const lamp=new THREE.SpotLight('#ffdfb7',power,9,.68,.89,2);
    lamp.position.set(...front.point(u,base+4.94,4.65));
    lamp.target.position.set(...front.point(u*.87,base-.03,3.16));
    solid.add(lamp,lamp.target);
    lights.push([lamp,power]);
  }
  return lights;
}

function hotelEntrance(solid,draw,shared,mats,podium,base) {
  const top=base+14.28;
  for(const face of walls(outwardOutline(podium))) {
    const {length}=face;
    draw.panel(face,mats.podium,0,base-.21,length,top,0,[0,0,length/16,(top-base)/16]);
    draw.band(face,mats.stoneShadow,0,base+.08,length,base+.48,-.03,.11);
    draw.band(face,mats.stone,0,base+7.51,length,base+7.79,-.05,.10);
    draw.band(face,mats.steel,0,top-.21,length,top+.12,-.07,.185);
  }
  footprintTop(solid,podium,top,shared.roof);
  for(const [width,lo,hi] of [[10.1,9.15,10.82],[16.2,10.82,12.45],[22.4,12.45,14.29]]) {
    const columns=Math.round(width/1.7), span=width/columns;
    draw.band(front,mats.nickel,-width*.5,base+lo,width*.5,base+hi,.032,.118);
    for(let n=0;n<columns;n++) {
      const x=n*span-width*.5;
      draw.panel(front,mats.glass[(n+3)%6],x+.019,base+lo+.020,x+span-.02,base+hi-.023,.146);
    }
  }
  facadeSign(draw,front,'國 際 大 酒 店',0,base+13.66,18.6,1.96,'#f9db85',.186);
  facadeSign(draw,front,'INTERNATIONAL HOTEL',0,base+12.55,18.2,.81,'#e1c897',.186);

  for(const [from,to] of [[-17.2,-13.2],[14.5,27.2]]) {
    draw.band(front,mats.stoneShadow,from-.13,base+6.30,to+.12,base+8.27,.02,.092);
    draw.panel(front,mats.dark,from,base+6.47,to,base+8.07,.132);
    const count=Math.max(2,Math.round((to-from)/1.41));
    for(let i=0;i<count;i++) {
      const x=THREE.MathUtils.lerp(from,to,i/count), w=(to-from)/count;
      draw.panel(front,i%5===2?mats.room:mats.glass[i%6],x+.058,base+6.74,x+w-.056,base+7.91,.151,roomUV(7+i%9));
    }
  }

  draw.band(front,mats.dark,-11.55,base+.13,11.55,base+6.42,.06,.13);
  for(let i=-6;i<6;i++) {
    const x=i*1.78;
    draw.panel(front,i%4===0?mats.glass[0]:mats.room,x+.055,base+.38,x+1.72,base+4.93,.196,roomUV(i%2===0?12:11));
    draw.panel(front,mats.nickel,x+.07,base+2.74,x+1.68,base+2.81,.225);
  }
  draw.band(front,mats.dark,-8.37,base+4.75,8.37,base+5.21,.08,.271);
  facadeSign(draw,front,'宜昌国际大酒店',0,base+4.83,10.5,.30,'#da5543',.281);
  const canopy=[[-13.8,.02],[13.8,.02],[13.8,4.10],[12.52,5.8],[-12.48,5.8],[-13.8,4.10]];
  const roof=outwardOutline(canopy.map(([x,z])=>position(x,z)));
  footprintTop(solid,roof,base+6.05,mats.canopy);
  for(const face of walls(roof)) {
    draw.panel(face,mats.canopy,0,base+5.05,face.length,base+6.05);
    draw.panel(face,mats.dark,.06,base+5.08,face.length-.06,base+5.13,.027);
  }
  for(let x=-12.15;x<13;x+=1.51) {
    beam(solid,mats.canopy,front.point(x,base+5.22,.16),front.point(x,base+5.22,5.45),.13,.21);
    if(Math.abs(x)<10.3) beam(solid,mats.warm,front.point(x,base+5.21,3.65),front.point(x+.42,base+5.21,3.65),.055,.043);
  }
  for(const u of [-10.1,-4.9,4.9,10.1]) {
    const [x,z]=position(u,2.73);
    cylinder(solid,mats.canopy,x,base+2.72,z,.27,.35,5.42,18);
    cylinder(solid,mats.collar,x,base+.28,z,.33,.44,.42,18);
  }
}

export function buildInternationalHotel(parent,mat,shared,podium,base) {
  const solid=group(parent,'胜利四路 · 宜昌国际大酒店');
  const draw=facadeMesh(solid), mats=lightingMaterials(mat,shared);
  hotelEntrance(solid,draw,shared,mats,podium,base);
  const entryLights=hotelForecourt(solid,draw,mats,base);
  towerShaft(draw,solid,mats,shared,base);
  roofRestaurant(solid,draw,mats,base);
  batchStatic(solid);
  draw.flush();
  const lights=[mats.verdigris,mats.pixel,mats.edgeLight,mats.warm,mats.room,mats.canopy]
    .map(material=>[material,material.emissiveIntensity]);
  return dusk=>{
    for(const [light,power] of lights) light.emissiveIntensity=power*(1-.91*dusk);
    for(const glass of mats.glass) glass.emissiveIntensity=.11*(1-.84*dusk);
    for(const [lamp,power] of entryLights) lamp.intensity=power*(1-.92*dusk);
  };
}
