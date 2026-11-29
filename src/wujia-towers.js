import { outwardOutline, walls } from './facade-geometry.js';
import { roomUV } from './facade-materials.js';
import { beam, box, footprintTop, randomFrom } from './geometry.js';
import { facadeSign } from './wujia-waterfront.js';
import data from './map.json';

const footprints=data.wujia.buildings;
const wandaOffices=[
  {id:1002203065,height:114,floors:24},
  {id:1002203066,height:116,floors:24},
  {id:1002203067,height:120,floors:25},
];
const wharfHousing=[
  {id:1101402441,height:96,floors:29},
  {id:1101402442,height:99,floors:30},
  {id:1101402443,height:104,floors:31},
  {id:1101402446,height:95,floors:29},
  {id:1551918393,height:96,floors:29},
];
const eastHousing=[
  {id:1143943522,height:76,floors:23},
  {id:1143943523,height:70,floors:21},
  {id:1143943524,height:65,floors:20},
];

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
  facadeSign(draw,face,'CROWNE PLAZA',center,grade+5.77,Math.min(right-left-2,22),1.18,'#fff2db',5.44);
}

function wandaSlab(solid,draw,mats,{id,height,floors,hotel=false},grade) {
  const plan=outwardOutline(footprints[id]);
  const top=grade+height;
  const crown=top-(hotel?5.4:3.65);
  const base=grade+(hotel?6.35:19.33);
  const course=(crown-base)/floors;
  for(const [index,face] of walls(plan).entries()) {
    const count=Math.max(1,Math.round(face.length/(hotel&&face.riverFacing?4.18:hotel?2.07:1.95)));
    const span=face.length/count;
    const rib=hotel&&face.riverFacing?.63:hotel?.23:.20;
    const frame=hotel?mats.hotelRib:mats.officeFrame;
    const pane=hotel?mats.hotelGlass:face.riverFacing?mats.officeGlass:mats.officeReturn;
    const rng=randomFrom(id+index*401);
    draw.panel(face,pane,0,base,face.length,top,-.57);
    draw.panel(face,mats.crownShadow,0,crown,face.length,top,-.38);
    grille(draw,face,frame,0,crown,face.length,top,hotel?.65:1.02,.41);
    if(!hotel&&face.riverFacing) {
      draw.panel(face,mats.wandaEdgeLight,.13,top-.47,face.length-.13,top-.24,.44);
      for(const x of [.16,face.length-.36]) {
        draw.panel(face,mats.wandaEdgeLight,x,base+.6,x+.20,top-.40,.67);
      }
    }

    for(let col=0;col<=count;col++) {
      const edge=col===0||col===count;
      const a=Math.max(0,col*span-rib*.5), b=Math.min(face.length,col*span+rib*.5);
      draw.band(face,hotel?mats.hotelStone:frame,a,base,b,crown,-.49,edge?.65:.46);
      if (!edge&&hotel&&face.riverFacing) draw.panel(face,frame,a+.06,base,b-.09,crown,.49);
      if (edge&&!hotel) draw.panel(face,mats.officeEdge,a+.012,base+.33,b-.012,top-.27,.66);
    }

    for(let row=0;row<floors;row++) {
      const lower=base+row*course;
      const bankLit=rng();
      const sill=hotel&&row<5?1.15:hotel?.86:.53;
      draw.band(face,hotel?mats.hotelStone:mats.officeSpandrel,0,lower,face.length,lower+sill,-.51,hotel?.055:-.04);
      for(let col=0;col<count;col++) {
        const a=col*span+rib*.57, b=(col+1)*span-rib*.57;
        const left=a+.041,right=b-.055;
        const lit=rng()<(hotel?.23:.12)+(bankLit>.81?.23:0);
        const room=lit?4+Math.floor(rng()*9):Math.floor(rng()*4);
        const glass=lit?(hotel?mats.hotelRooms:mats.officeRooms):rng()>.55?pane:mats.cloudGlass;
        const y=lower+sill+.06, u=lower+course-.22;
        draw.panel(face,glass,left,y,right,u,-.33,roomUV(room));
        if(hotel&&face.riverFacing) {
          const mid=left+(right-left)*.47;
          draw.panel(face,mats.crownShadow,mid-.055,y,mid+.055,u,-.20);
          draw.panel(face,frame,left,y+(u-y)*.72,right,y+(u-y)*.72+.062,-.19);
        } else if(!hotel&&rng()<.19) {
          // Top-hung ventilation sash catches light at a different angle.
          const t=y+(u-y)*.49;
          draw.quad(mats.sashGlass,face.point(left,y,-.04),face.point(right,y,-.04),
            face.point(right,t,-.27),face.point(left,t,-.27));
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

function ifcOffice(solid,draw,mats,grade) {
  const plan=outwardOutline(footprints[1013100018]);
  const top=grade+230, deck=top-10.2, base=grade+13.8;
  const floors=42, course=(deck-base)/floors;
  const ventFloors=new Set([3,12,21,30]);
  for(const [index,face] of walls(plan).entries()) {
    const {length}=face;
    const smoothCorner=length<4.0;
    const count=Math.max(1,Math.round(length/1.65));
    const span=length/count;
    const rng=randomFrom(71129+index*417);
    const deepGlass=face.riverFacing?mats.ifcShadow:mats.ifcReturn;
    draw.panel(face,smoothCorner?mats.ifcCurve:deepGlass,0,grade,length,deck,-.22);

    for(let i=0;i<floors;i++) {
      const y=base+i*course;
      const levelLit=rng();
      const mechanical=ventFloors.has(i)&&!smoothCorner&&count>4;
      if(mechanical) {
        const left=2*span+.02,right=(count-1)*span-.02;
        draw.panel(face,mats.vent,left,y+.43,right,y+course-.82,.116);
        for(let blade=0;blade<5;blade++) {
          const h=y+.60+blade*(course-1.45)/5;
          draw.band(face,mats.ventBlade,left,h,right,h+.11,.12,.24);
        }
      }
      for(let j=0;j<count;j++) {
        const a=j*span+.049,b=(j+1)*span-.045;
        if(mechanical&&j>1&&j<count-1) continue;
        const source=(i>29?.087:.053)+levelLit*.049;
        const lit=!smoothCorner&&rng()<source;
        const room=lit?(i>29?4+Math.floor(rng()*5):8+Math.floor(rng()*5)):2;
        const plate=smoothCorner?mats.ifcCurve:face.riverFacing&&rng()>.38?mats.ifcPane:deepGlass;
        draw.panel(face,lit?(i>29?mats.hotelRooms:mats.officeRooms):plate,a,y+.19,b,y+course-.19,.068,roomUV(room));
        if((j+index)%2===0&&!smoothCorner) {
          draw.panel(face,mats.ifcLine,a-.010,y+.06,a+.141,y+course-.08,.143);
        }
      }
      if(!smoothCorner) draw.panel(face,mats.ifcFrame,.012,y-.036,length-.01,y+.073,.085);
    }

    // The screen above the mechanical deck dips slightly in the middle of the broad faces.
    const crest=u=>top-(smoothCorner?0:Math.sin(u*Math.PI)*4.2);
    for(let j=0;j<count;j++) {
      const a=j*span,b=(j+1)*span;
      const ya=crest(j/count),yb=crest((j+1)/count);
      draw.quad(mats.crownGlass,face.point(a,deck,.067),face.point(b,deck,.067),face.point(b,yb,.067),face.point(a,ya,.067));
      draw.quad(mats.ifcFrame,face.point(a,deck,.10),face.point(a+.07,deck,.10),
        face.point(a+.07,ya-.02,.10),face.point(a,ya-.02,.10));
      draw.quad(mats.ifcLine,face.point(a,ya-.30,.125),face.point(b,yb-.30,.125),face.point(b,yb-.025,.125),face.point(a,ya-.025,.125));
    }
    if(length>10) {
      draw.panel(face,mats.ifcFrame,.02,grade+10.7,length-.02,grade+11.0,.11);
      const bays=Math.max(3,Math.round(length/3.2));
      for(let j=0;j<bays;j++) {
        const a=j*length/bays,b=(j+1)*length/bays;
        draw.panel(face,j%5===2?mats.ifcShadow:mats.ifcLobby,a+.12,grade+.40,b-.13,base-.52,.10,roomUV(j%2?13:14));
      }
    }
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
      grille(draw,face,mats.ifcFrame,0,base+.13,face.length,top-.33,1.5,.12);
    }
    footprintTop(solid,plan,top,mats.roof);
  }
}

function balconySlab(draw,outer,inner,edge,y,mats,light) {
  const next=(edge+1)%outer.length, face=outer[edge], inside=inner[edge];
  draw.panel(face,mats.slabStone,0,y-.22,face.length,y+.11,.016);
  draw.quad(mats.slabStone,face.point(0,y+.108,0),face.point(face.length,y+.108,0),
    inside.point(inside.length,y+.108,0),inside.point(0,y+.108,0));
  draw.panel(face,mats.balcony,0,y+.13,face.length,y+1.01,.021);
  draw.panel(face,light,.012,y+.94,face.length-.011,y+1.070,.034);
  if (outer[next].length>5&&face.length>5) draw.panel(face,mats.ifcFrame,.07,y+.13,.14,y+1.047,.05);
}

function apartments(solid,draw,mats,{id,height,floors,twins=false,pale=false},grade) {
  const footprint=outwardOutline(footprints[id]);
  const plan=twins?roundedCorners(footprint,2.4):footprint;
  const outer=walls(plan), shell=inset(plan,twins?.88:.93), inner=walls(shell);
  const base=grade+(twins?17.0:pale?3.6:4.9), top=grade+height;
  const crown=top-(twins?8.0:pale?4.3:2.42);
  const course=(crown-base)/floors;
  const wall=pale?mats.paleStone:twins?mats.twinGrille:mats.slabStone;
  for(const [edge,face] of inner.entries()) {
    const balcony=outer[edge].riverFacing||(twins&&outer[edge].length<2.7);
    const count=Math.max(1,Math.round(face.length/(twins?3.75:3.12)));
    const span=face.length/count;
    const rng=randomFrom(id+edge*233);
    draw.panel(face,balcony?mats.recess:wall,0,grade,face.length,top,-.076);
    if (!twins) draw.band(face,wall,0,grade,face.length,base,-.06,.11);
    for(let i=0;i<floors;i++) {
      const y=base+i*course;
      const edgeLight=twins&&i%2===0?mats.twinTrace:mats.slabStone;
      if(balcony) balconySlab(draw,outer,inner,edge,y,mats,edgeLight);
      if(face.length<1.44) continue;
      draw.panel(face,balcony?mats.recess:wall,0,y+.03,face.length,y+.26,.075);
      for(let j=0;j<count;j++) {
        const l=j*span+(pale?.44:.23),r=(j+1)*span-.21;
        const occupied=rng()<(twins?.14:.22);
        const room=occupied?4+Math.floor(rng()*9):2;
        const sill=balcony?.31:.55;
        draw.panel(face,occupied?mats.homeRooms:mats.residenceGlass,l,y+sill,r,y+course-.23,.074,roomUV(room));
        if (pale||balcony) draw.panel(face,wall,l+(r-l)*.58,y+sill,l+(r-l)*.58+.053,y+course-.23,.121);
      }
    }
  }

  for(const face of outer) {
    draw.panel(face,twins?mats.crownGlass:wall,0,crown,face.length,top-.08,.055);
    if(twins) {
      draw.panel(face,mats.twinTrace,0,crown+.49,face.length,crown+.78,.095);
      draw.panel(face,mats.ifcCrown,0,top-.35,face.length,top-.17,.093);
      if(face.length>2) grille(draw,face,mats.twinGrille,0,crown+.12,face.length,top-.20,.92,.12);
    }
  }
  capEquipment(solid,draw,plan,top-(twins?3.4:1.03),mats);
  if(!twins) {
    const front=outer.filter(face=>face.riverFacing).sort((a,b)=>b.length-a.length)[0];
    box(solid,mats.crownGlass,...front.point(front.length*.24,top+.40,-5.2),5.3,2.1,3.4);
  }
}

export function buildWujiaTowers(solid,draw,mats,grade) {
  for(const entry of wandaOffices) wandaSlab(solid,draw,mats,entry,grade);
  wandaSlab(solid,draw,mats,{id:1002203064,height:109,floors:21,hotel:true},grade);
  ifcOffice(solid,draw,mats,grade);
  ifcTerraces(solid,draw,mats,grade);
  for(const id of [1021459141,1021459142]) apartments(solid,draw,mats,{id,height:170.85,floors:47,twins:true},grade);
  for(const entry of wharfHousing) apartments(solid,draw,mats,entry,grade);
  for(const entry of eastHousing) apartments(solid,draw,mats,{...entry,pale:true},grade);
}
