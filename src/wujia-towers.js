import { outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { beam, box, footprintTop, randomFrom } from './geometry.js';
import { glazingUV, officeWindows, roomWindows } from './wujia-glazing.js';
import { wujiaHorizon } from './wujia-horizon.js';
import { facadeSign } from './wujia-waterfront.js';
import data from './map.json';

const footprints=data.wujia.buildings;
const wandaOffices=[
  {id:1002203065,height:114,floors:24,occupancy:.19,west:.76,east:.34},
  {id:1002203066,height:116,floors:24,occupancy:.123,west:.45,east:.63},
  {id:1002203067,height:120,floors:25,occupancy:.168,west:.83,east:.78},
];
const crownePlaza={id:1002203064,height:109,floors:21,hotel:true};
const ifcTower={id:1013100018,height:230};
const ifcApartments=[1021459141,1021459142].map(id=>({id,height:170.85,floors:47,twins:true}));
const wharfHousing=[
  {id:1101402441,height:96,floors:29,wharf:true},
  {id:1101402442,height:99,floors:30,wharf:true},
  {id:1101402443,height:104,floors:31,wharf:true},
  {id:1101402446,height:95,floors:29},
  {id:1551918393,height:96,floors:29},
];
const eastHousing=[
  {id:1143943522,height:76,floors:23},
  {id:1143943523,height:70,floors:21},
  {id:1143943524,height:65,floors:20},
];

export function buildWujiaHorizon(ground,grade) {
  const glazed=[...wandaOffices,crownePlaza,ifcTower,...ifcApartments];
  const plan=({id,height})=>({id,outline:footprints[id],top:grade+height});
  const towers=glazed.map(plan);
  const neighbors=[...towers,...wharfHousing.map(plan),...eastHousing.map(plan)];
  return wujiaHorizon(ground,towers,neighbors);
}

function inset(plan, amount) {
  const [x,z]=plan.reduce(([x,z],[a,b])=>[x+a/plan.length,z+b/plan.length],[0,0]);
  return plan.map(([a,b])=>[x+(a-x)*amount,z+(b-z)*amount]);
}

function roundedCorners(plan, radius) {
  function toward([x,z],[a,b]) {
    const distance=Math.hypot(a-x,b-z);
    const t=Math.min(.24,radius/distance);
    return [x+(a-x)*t,z+(b-z)*t];
  }
  return plan.flatMap(([x,z],i)=>{
    const [a,b]=toward(plan[i],plan[(i+plan.length-1)%plan.length]);
    const [c,d]=toward(plan[i],plan[(i+1)%plan.length]);
    return [0,1/3,2/3,1].map(t=>{
      const u=1-t;
      return [u*u*a+2*u*t*x+t*t*c,u*u*b+2*u*t*z+t*t*d];
    });
  });
}

function grille(draw,face,mat,left,bottom,right,top,spacing,depth) {
  const teeth=Math.max(1,Math.round((right-left)/spacing));
  const step=(right-left)/teeth;
  for(let i=0;i<teeth;i++) {
    const x=left+i*step;
    draw.band(face,mat,x,bottom,x+step*.27,top,depth-.12,depth);
  }
}

function capEquipment(solid,draw,plan,top,mats) {
  footprintTop(solid,plan,top,mats.roof);
  const room=inset(plan,.43);
  for(const face of walls(room)) draw.panel(face,mats.equipment,0,top,face.length,top+1.35);
  footprintTop(solid,room,top+1.35,mats.roof);
}

function hotelEntrance(solid,draw,face,grade,mats) {
  const half=Math.min(face.length*.29,17.2);
  const center=face.length*.51, left=center-half, right=center+half;
  const entry=grade+5.24;
  draw.band(face,mats.hotelStone,0,grade,face.length,grade+6.2,-.20,.22);
  draw.panel(face,mats.hotelLobby,left,grade+.33,right,entry,.234,roomUV(14));
  for(let i=0;i<7;i++) {
    const x=left+2.0+i*((right-left-4.0)/6);
    draw.band(face,mats.hotelStone,x-.27,grade,x+.27,grade+5.10,.26,.58);
    if(i%2===0) beam(solid,mats.hotelRib,face.point(x,grade+13.1,.42),face.point(x,grade+6.68,4.86),.12);
    if(i>0) draw.panel(face,mats.warmTrim,x-.83,grade+4.74,x-.41,grade+5.0,.614);
  }
  const span=right-left;
  for(let i=0;i<8;i++){
    const a=left+i*span/8,b=left+(i+1)*span/8;
    draw.quad(mats.canopy,face.point(a,grade+6.74,.13),face.point(b,grade+6.74,.13),
      face.point(b,grade+6.49,5.32),face.point(a,grade+6.49,5.32));
    beam(solid,mats.hotelRib,face.point(a,grade+6.67,.09),face.point(a,grade+6.44,5.36),.104);
  }
  beam(solid,mats.hotelRib,face.point(left,grade+6.43,5.38),face.point(right,grade+6.43,5.38),.36,.17);
  draw.band(face,mats.warmTrim,left+.26,grade+6.40,right-.26,grade+6.48,5.16,5.44);
  draw.band(face,mats.hotelStone,left-.9,grade+.05,right+.9,grade+.24,.15,3.65);
  facadeSign(draw,face,'CROWNE PLAZA',center,grade+5.77,Math.min(right-left-2,22),1.18,'#fff2db',5.44);
}

function wandaSlab(solid,draw,mats,glazing,{id,height,floors,hotel=false,occupancy,west,east},grade) {
  const plan=outwardOutline(footprints[id]);
  const top=grade+height;
  const crown=top-(hotel?5.4:1.52);
  const base=grade+(hotel?6.35:19.33);
  const course=(crown-base)/floors;
  const lights=glazing.media.get(id);
  let firstStrip=(id%8)*3;
  for(const [index,face] of walls(plan).entries()) {
    const count=Math.max(1,Math.round(face.length/(hotel&&face.riverFacing?4.18:hotel?2.07:1.95)));
    const span=face.length/count;
    const ribs=Array.from({length:count+1},(_,col)=>hotel?(face.riverFacing?.58:.22)
      :col===0||col===count?1.22:col%5===0?.42:.174);
    const frame=hotel?mats.hotelRib:face.riverFacing?mats.officeFrame:mats.officeSideFrame;
    const pane=hotel?glazing.hotel:face.riverFacing?glazing.wanda:glazing.wandaSide;
    const rng=randomFrom(id+index*401);
    const guestBays=hotel?Array.from({length:count},()=>.10+rng()*.22):[];
    const rooms=hotel?Array.from({length:floors},(_,row)=>guestBays.map(chance=>
      rng()<chance*(row<4?.70:row>floors-5?1.27:1)?8+Math.floor(rng()*4):0))
      :officeWindows(count,floors,rng,occupancy*(face.riverFacing?1:.64));
    const glassDepth=hotel?-.235:-.142;
    draw.panel(face,mats.crownShadow,0,base,face.length,top,-.36);
    grille(draw,face,frame,0,crown,face.length,top,hotel?.65:1.02,.41);
    const sideNormal=face.point(0,0,1)[0]-face.point(0,0,0)[0];
    if(face.riverFacing||(!hotel&&Math.abs(sideNormal)>.55)) {
      // On the hotel the light runs on the stone mullions, aligned with the bay boundaries.
      const phase=hotel?.5:0;
      draw.panel(face,lights,0,base+.06,face.length,top-.20,hotel?.451:.435,
        [firstStrip+phase,0,firstStrip+count+phase,1]);
      if(hotel)draw.panel(face,mats.hotelCrown,0,top-.81,face.length,top-.18,.454);
    }
    firstStrip+=count;
    if(face.riverFacing) {
      const wash=hotel?mats.hotelWash:mats.officeCrownWash;
      draw.panel(face,wash,.17,crown+.09,face.length-.17,top-.28,-.27,
        [0,0,Math.max(2,Math.round(face.length/(hotel?7.2:5.4))),1]);
    }
    if(!hotel&&face.riverFacing) {
      draw.panel(face,mats.wandaEdgeLight,.25,top-.76,face.length-.34,top-.38,.44);
      for(const [x,strength] of [[.26,east],[face.length-.53,west]]) {
        draw.band(face,mats.officeEdge,x-.075,base+.31,x+.38,top-.47,.12,.31);
        const start=top-(top-base)*strength;
        draw.panel(face,mats.wandaEdgeMuted,x,start+.055,x+.28,top-.50,.334);
        if(strength>.7) draw.panel(face,mats.wandaEdgeLight,x+.015,start+.085,x+.204,top-.49,.342);
      }
    }

    for(let col=0;col<=count;col++) {
      const edge=col===0||col===count;
      const rib=ribs[col];
      const a=Math.max(0,col*span-rib*.5), b=Math.min(face.length,col*span+rib*.5);
      const front=hotel?.39:edge?.265:.151;
      const facing=hotel?mats.hotelStone:rib>.25?mats.officeStone:frame;
      draw.band(face,facing,a,base,b,crown,glassDepth-.08,front);
      if (!edge&&hotel&&face.riverFacing) draw.panel(face,frame,a+.06,base,b-.09,crown,front+.03);
      if(hotel&&face.riverFacing&&!edge&&col%4!==1) {
        const reach=course*(col%3===0?5.8:3.2);
        draw.panel(face,mats.hotelWash,a+.04,crown-reach,b-.04,crown-.08,front+.043,[.22,0,.78,1]);
      }
    }

    for(let row=0;row<floors;row++) {
      const lower=base+row*course;
      const sill=hotel&&row<5?1.15:hotel?.86:.65;
      if(hotel) draw.band(face,mats.hotelStone,0,lower,face.length,lower+sill,-.33,.055);
      else draw.band(face,mats.officeStone,.38,lower+sill-.038,face.length-.38,lower+sill+.079,glassDepth,-.016);
      for(let col=0;col<count;col++) {
        const a=col*span+ribs[col]*.57, b=(col+1)*span-ribs[col+1]*.57;
        const left=a+.024,right=b-.027;
        const room=rooms[row][col];
        const y=lower+sill+.037, u=lower+course-.041;
        draw.panel(face,pane,left,y,right,u,glassDepth,glazingUV(room));
        if(!hotel) {
          draw.panel(face,glazing.wandaSpandrel,left,lower+.025,right,lower+sill-.044,glassDepth,glazingUV());
        }
        if(hotel&&face.riverFacing) {
          const mid=left+(right-left)*.47;
          draw.panel(face,mats.crownShadow,mid-.055,y,mid+.055,u,-.20);
          draw.panel(face,frame,left,y+(u-y)*.72,right,y+(u-y)*.72+.062,-.19);
        } else if(!hotel&&room===0&&rng()<.095) {
          // Top-hung ventilation sash catches light at a different angle.
          const t=y+(u-y)*.51;
          draw.quad(glazing.wandaSash,face.point(left,y,.046),face.point(right,y,.046),
            face.point(right,t,glassDepth+.025),face.point(left,t,glassDepth+.025),glazingUV());
        }
      }
    }
    if(hotel&&face.riverFacing) hotelEntrance(solid,draw,face,grade,mats);
    if(hotel&&!face.riverFacing) draw.band(face,mats.hotelStone,0,grade,face.length,base,-.15,.12);
  }
  capEquipment(solid,draw,plan,top-1.4,mats);
  if(hotel) {
    const front=walls(plan).find(face=>face.riverFacing);
    facadeSign(draw,front,'CROWNE PLAZA',front.length*.56,top+.15,21.8,1.78,'#ed7d78',.20);
  }
}

function ifcOffice(solid,draw,mats,glazing,grade) {
  const plan=outwardOutline(footprints[ifcTower.id]);
  const top=grade+ifcTower.height, deck=top-10.2, base=grade+13.8;
  const floors=42, course=(deck-base)/floors;
  const ventFloors=[3,12,21,30];
  const ventBottom=.30, ventTop=.85;
  const lightZones=[0,...ventFloors.flatMap(floor=>[floor+ventBottom,floor+ventTop]),floors];
  const lights=glazing.media.get(ifcTower.id);
  lights.uniforms.stripsAround.value=walls(plan).reduce(
    (total,face)=>total+Math.max(1,Math.round(face.length/1.65)),0);
  let ribbonStart=0;
  for(const [index,face] of walls(plan).entries()) {
    const {length}=face;
    const smoothCorner=length<4.0;
    const count=Math.max(1,Math.round(length/1.65));
    const span=length/count;
    const rng=randomFrom(71129+index*417);
    const pane=smoothCorner?glazing.ifcCurve:face.riverFacing?glazing.ifc:glazing.ifcSide;
    const rooms=officeWindows(count,floors,rng,face.riverFacing?.108:.069,31);
    draw.panel(face,mats.ifcShadow,0,grade,length,deck,-.10);

    for(let i=0;i<floors;i++) {
      const y=base+i*course;
      const mechanical=ventFloors.includes(i)&&!smoothCorner&&count>4;
      const serviceLit=mechanical&&face.riverFacing&&(i===12||i===21);
      if(mechanical) {
        const left=2*span+.02,right=(count-1)*span-.02;
        const lower=y+course*ventBottom, upper=y+course*ventTop;
        draw.panel(face,pane,left,y+.024,right,lower,.065,glazingUV());
        draw.panel(face,pane,left,upper,right,y+course-.025,.065,glazingUV());
        draw.panel(face,mats.vent,left,lower,right,upper,.116);
        for(let blade=0;blade<5;blade++) {
          const h=lower+.085+blade*(upper-lower-.15)/5;
          draw.band(face,mats.ventBlade,left,h,right,h+.11,.12,.24);
        }
      }
      for(let j=0;j<count;j++) {
        const a=j*span+.022,b=(j+1)*span-.021;
        if(mechanical&&j>1&&j<count-1) continue;
        let room=smoothCorner?0:rooms[i][j];
        if(serviceLit&&j<2) room=j===0?6:3;
        draw.panel(face,pane,a,y+.57,b,y+course-.035,.06,glazingUV(room));
        draw.panel(face,glazing.ifcSpandrel,a,y+.031,b,y+.533,.06,glazingUV());
      }
    }
    const ribbonEnd=ribbonStart+count;
    // The outer filaments pass in front of the recessed mechanical louvres.
    draw.panel(face,lights,0,base+.15,length,deck,.255,[ribbonStart,0,ribbonEnd,(deck-base)/(top-base)]);
    if(length>10) {
      for(let b=2;b<count;b+=3) {
        const x=b*span;
        for(let k=0;k<lightZones.length;k+=2) {
          const bottom=base+lightZones[k]*course+.16, top=base+lightZones[k+1]*course-.15;
          draw.panel(face,mats.ifcLine,x-.055,bottom,x+.055,top,.105);
        }
      }
    }

    // The screen above the mechanical deck dips slightly in the middle of the broad faces.
    const crest=u=>top-(smoothCorner?0:Math.sin(u*Math.PI)*3.0);
    for(let j=0;j<count;j++) {
      const a=j*span,b=(j+1)*span;
      const ya=crest(j/count),yb=crest((j+1)/count);
      draw.quad(pane,face.point(a,deck,.067),face.point(b,deck,.067),face.point(b,yb,.067),face.point(a,ya,.067),glazingUV());
      draw.quad(mats.ifcFrame,face.point(a,deck,.10),face.point(a+.07,deck,.10),
        face.point(a+.07,ya-.02,.10),face.point(a,ya-.02,.10));
      draw.quad(mats.ifcLine,face.point(a,ya-.30,.125),face.point(b,yb-.30,.125),face.point(b,yb-.025,.125),face.point(a,ya-.025,.125));
      draw.quad(lights,face.point(a,deck,.255),face.point(b,deck,.255),
        face.point(b,yb-.16,.255),face.point(a,ya-.16,.255),[ribbonStart+j,(deck-base)/(top-base),ribbonStart+j+1,1]);
    }
    if(length>10) {
      draw.panel(face,mats.ifcFrame,.02,grade+10.7,length-.02,grade+11.0,.11);
      const bays=Math.max(3,Math.round(length/3.2));
      for(let j=0;j<bays;j++) {
        const a=j*length/bays,b=(j+1)*length/bays;
        draw.panel(face,j%5===2?mats.ifcShadow:mats.ifcLobby,a+.12,grade+.40,b-.13,base-.52,.10,roomUV(j%2?13:14));
      }
    }
    ribbonStart=ribbonEnd;
  }
  capEquipment(solid,draw,inset(plan,.95),deck-.19,mats);
}

function ifcTerraces(solid,draw,mats,grade) {
  const terraces=[
    {x:3965,z:-752,width:22,depth:13,height:5.4},
    {x:3996,z:-747,width:25,depth:12,height:6.5},
    {x:4032,z:-755,width:20,depth:13,height:4.3},
  ];
  const yaw=-.16, dx=Math.cos(yaw), dz=Math.sin(yaw), base=grade+15.16;
  for(const {x,z,width,depth,height} of terraces) {
    const rect=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>
      [x+a*dx*width/2-b*dz*depth/2,z+a*dz*width/2+b*dx*depth/2]);
    const top=base+height, plan=roundedCorners(rect,3.2);
    for(const face of walls(plan)) {
      draw.panel(face,mats.ifcPodiumGlazing,0,base,face.length,top-.27,.03,roomUV(13));
      draw.band(face,mats.podiumCoping,0,top-.30,face.length,top,-.055,.15);
      draw.panel(face,mats.ifcEdge,0,top-.52,face.length,top-.40,.156);
      draw.panel(face,mats.ifcEdge,0,base+.76,face.length,base+.86,.158);
      grille(draw,face,mats.ifcFrame,0,base+.13,face.length,top-.33,1.5,.12);
    }
    footprintTop(solid,plan,top,mats.roof);
  }
}

function balconySlab(draw,outer,inner,edge,y,mats,stone=mats.slabStone,glass=mats.balcony) {
  const next=(edge+1)%outer.length, face=outer[edge], inside=inner[edge];
  draw.panel(face,stone,0,y-.22,face.length,y+.11,.016);
  draw.quad(stone,face.point(0,y+.108,0),face.point(face.length,y+.108,0),
    inside.point(inside.length,y+.108,0),inside.point(0,y+.108,0));
  draw.panel(face,glass,0,y+.13,face.length,y+1.01,.021);
  draw.panel(face,stone,.012,y+.994,face.length-.011,y+1.043,.034);
  if (outer[next].length>5&&face.length>5) draw.panel(face,mats.ifcFrame,.07,y+.13,.14,y+1.047,.05);
}

function apartments(solid,draw,mats,glazing,{id,height,floors,twins=false,pale=false,wharf=false},grade) {
  const footprint=outwardOutline(footprints[id]);
  const plan=twins||wharf?roundedCorners(footprint,twins?2.4:1.65):footprint;
  const outer=walls(plan), shell=inset(plan,twins?.88:wharf?.90:.93), inner=walls(shell);
  const base=grade+(twins?17.0:pale?3.6:4.9), top=grade+height;
  const crown=top-(twins?8.0:pale?4.3:2.42);
  const course=(crown-base)/floors;
  const riverEnd=Math.max(...plan.map(([,z])=>z));
  const wall=pale?mats.paleStone:twins?mats.twinGrille:wharf?mats.wharfWall:mats.slabStone;
  for(const [edge,face] of inner.entries()) {
    const frontage=outer[edge];
    const onWall=frontage.point(0,0,0), outside=frontage.point(0,0,1);
    const endZ=frontage.point(frontage.length,0,0)[2],dz=endZ-onWall[2];
    const wharfReturn=wharf&&Math.max(onWall[2],endZ)>riverEnd-19;
    const cut=Math.abs(dz)<.001?0:Math.max(0,Math.min(1,(riverEnd-19-onWall[2])/dz))*frontage.length;
    const lampLeft=dz>0?cut:0, lampRight=dz<0?cut:frontage.length;
    const balcony=frontage.riverFacing||wharfReturn||((twins||wharf)&&frontage.length<2.9);
    const count=Math.max(1,Math.round(face.length/(twins?3.75:3.12)));
    const span=face.length/count;
    const rng=randomFrom(id+edge*233);
    const suites=Array.from({length:Math.ceil(count/2)},()=>({activity:.55+.84*rng(),warm:rng()>.29}));
    draw.panel(face,balcony?mats.recess:wall,0,grade,face.length,top,-.076);
    if (!twins) draw.band(face,wall,0,grade,face.length,base,-.06,.11);
    for(let i=0;i<floors;i++) {
      const y=base+i*course;
      if(balcony) balconySlab(draw,outer,inner,edge,y,mats,twins?mats.twinGrille:wharf?mats.wharfSlab:undefined,
        twins?mats.twinGlass:undefined);
      if(twins&&frontage.riverFacing&&i>1) {
        draw.panel(frontage,mats.twinTrace,.035,y-.20,frontage.length-.035,y+.071,.043);
      }
      if(wharfReturn&&lampRight-lampLeft>.35&&i>1) {
        const high=i>=floors-5;
        const lamp=high?mats.wharfIndigo:mats.wharfAmber;
        draw.panel(frontage,lamp,lampLeft+.04,y-.22,lampRight-.04,y+.12,.055);
        if(high&&frontage.riverFacing)
          draw.panel(frontage,mats.wharfCrownGlass,lampLeft+.05,y+.32,lampRight-.05,y+1.0,.041);
      }
      if(face.length<1.44) continue;
      draw.panel(face,balcony?mats.recess:wall,0,y+.03,face.length,y+.26,.075);
      const rooms=twins?roomWindows(count,rng,balcony?.064:.057):null;
      const occupiedSuites=rooms?null:suites.map(unit=>rng()<unit.activity*(wharf?.27:.34));
      for(let j=0;j<count;j++) {
        const l=j*span+(pale?.44:.23),r=(j+1)*span-.21;
        const sill=balcony?.31:.55;
        if(rooms) {
          draw.panel(face,glazing.ifcBalcony,l,y+sill,r,y+course-.23,.074,glazingUV(rooms[j]));
        } else {
          const suite=Math.floor(j/2);
          const occupied=occupiedSuites[suite]&&rng()>(j%2?.43:.14);
          const room=occupied?(suites[suite].warm?4:8)+Math.floor(rng()*4):2;
          const blueCrown=wharfReturn&&i>=floors-5&&face.point((l+r)*.5,0,0)[2]>riverEnd-20;
          const glass=blueCrown?mats.wharfCrownGlass:wharf?mats.wharfGlass:mats.residenceGlass;
          const lit=blueCrown?mats.wharfCrownWindow:mats.homeRooms;
          draw.panel(face,occupied?lit:glass,l,y+sill,r,y+course-.23,.074,roomUV(room));
        }
        if (pale||balcony) draw.panel(face,wall,l+(r-l)*.58,y+sill,l+(r-l)*.58+.053,y+course-.23,.121);
      }
    }
    if(wharfReturn&&frontage.riverFacing&&frontage.length>7) {
      for(const x of [.27,frontage.length-.91])
        draw.panel(frontage,mats.wharfAmber,x,base+course*2,x+.61,crown,.082);
    }
  }

  for(const face of outer) {
    draw.panel(face,twins?mats.crownGlass:wall,0,crown,face.length,top-.08,.055);
    if(twins) {
      draw.panel(face,mats.twinTrace,0,crown+.36,face.length,crown+.73,.095);
      draw.panel(face,mats.ifcCrown,0,top-.54,face.length,top-.16,.143);
      if(face.length>2) {
        grille(draw,face,mats.twinGrille,0,crown+.12,face.length,top-.20,.92,.12);
        grille(draw,face,mats.ifcCrown,0,crown+2.65,face.length,top-.56,1.29,.137);
      }
    }
  }
  capEquipment(solid,draw,plan,top-(twins?3.4:1.03),mats);
  if(!twins) {
    const front=outer.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
    if(wharf) {
      const roofRoom=inset(footprint,.57);
      for(const face of walls(roofRoom)) {
        draw.panel(face,mats.crownGlass,0,top-.33,face.length,top+2.38);
        draw.band(face,mats.wharfSlab,0,top+2.32,face.length,top+2.72,-.10,.25);
        if(face.riverFacing)draw.panel(face,mats.wharfAmber,0,top+2.34,face.length,top+2.61,.265);
      }
      footprintTop(solid,roofRoom,top+2.72,mats.roof);
      draw.panel(front,mats.wharfSlab,.10,top-.30,front.length-.10,top-.09,.086);
    } else box(solid,mats.crownGlass,...front.point(front.length*.24,top+.40,-5.2),5.3,2.1,3.4);
  }
}

export function buildWujiaTowers(solid,draw,mats,glazing,grade) {
  for(const entry of wandaOffices) wandaSlab(solid,draw,mats,glazing,entry,grade);
  wandaSlab(solid,draw,mats,glazing,crownePlaza,grade);
  ifcOffice(solid,draw,mats,glazing,grade);
  ifcTerraces(solid,draw,mats,grade);
  for(const entry of ifcApartments) apartments(solid,draw,mats,glazing,entry,grade);
  for(const entry of wharfHousing) apartments(solid,draw,mats,glazing,entry,grade);
  for(const entry of eastHousing) apartments(solid,draw,mats,glazing,{...entry,pale:true},grade);
}
