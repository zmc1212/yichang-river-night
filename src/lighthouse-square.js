import * as THREE from 'three';
import {batchStatic, beam, box, cylinder, footprintTop, grid, group, orb} from './geometry.js';
import {plantLandmarkTrees} from './avenue-gardens.js';

const halfCircle = Math.PI / 2;
const fanRadius = 44;
const stepWidth = 3.05;
const stepHeight = .38;
const apronY = .13;
const pavingUV = {texture:([x,,z])=>[x*.31,-z*.31]};
const polar = (angle,r,y) => [Math.sin(angle)*r,y,-Math.cos(angle)*r];

function terraces(square,m) {
  const continueAt = 1.06;
  // Outside the central fan the same grass tiers follow the downstream bend.
  // Each section is [distance downstream, offset from the river, remaining tier width].
  const bankCurve=[[60,-6.9,1.36],[73,-.9,1.40],[90,1.4,1.42],[111,-5.6,1.34],
    [129,-13.3,1.30],[139,-14.2,1.28],[159,-11.8,1.32],[179,-6.8,1.51],[200,-4.9,1.49],
    [209,-5.6,1.34],[226,-11.8,.89],[234,-16.7,.49]];
  function tierCurve(radius,y) {
    const offset=radius-fanRadius;
    const [x,,z]=polar(continueAt,radius,y);
    const points=[[x,y,z],...bankCurve.map(([u,v,spread],i)=>
      [u,y*(1-.62*i/(bankCurve.length-1)),v-offset*spread])];
    return new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  }
  function band(material,r0,r1,y0,y1) {
    for (const upstream of [true,false]) grid(square,material,36,1,(u,v)=>{
      const r=THREE.MathUtils.lerp(r0,r1,v),gap=Math.asin(4.3/r);
      const theta=upstream?THREE.MathUtils.lerp(-halfCircle,-gap,u):THREE.MathUtils.lerp(gap,continueAt,u);
      return polar(theta,r,THREE.MathUtils.lerp(y0,y1,v));
    },pavingUV);
    const inside=tierCurve(r0,y0),outside=tierCurve(r1,y1);
    grid(square,material,50,1,(u,v)=>inside.getPoint(u).lerp(outside.getPoint(u),v).toArray(),pavingUV);
  }
  grid(square,m.pavers,72,4,(u,v)=>polar((u-.5)*Math.PI,fanRadius*v,apronY),pavingUV);
  band(m.pavers,fanRadius-6.5,fanRadius,apronY-.025,apronY-.025);
  for (const angle of [-1.26,-.76,-.29,.29,.76,1.26]) {
    grid(square,m.palePaving,1,1,(u,v)=>{
      const r=13+v*(fanRadius-13);
      return polar(angle+(u-.5)*1.53/r,r,apronY+.025);
    },pavingUV);
  }
  const corners=[-halfCircle,-1.26,-.76,-.29,.29,.76,1.26,halfCircle];
  for (let i=1;i<corners.length;i++) {
    grid(square,m.palePaving,1,1,(u,v)=>{
      const r=31.4+v*1.26;
      const a=polar(corners[i-1],r,apronY+.031),b=polar(corners[i],r,apronY+.031);
      return [THREE.MathUtils.lerp(a[0],b[0],u),a[1],THREE.MathUtils.lerp(a[2],b[2],u)];
    },pavingUV);
  }
  for (let level=0;level<6;level++) {
    const r=fanRadius+level*stepWidth, y=apronY+level*stepHeight;
    band(m.palePaving,r,r+.04,y,y+stepHeight);
    band(m.palePaving,r,r+.55,y+stepHeight,y+stepHeight);
    band(m.lawn,r+.55,r+stepWidth,y+stepHeight,y+stepHeight);
    for (let j=0;j<2;j++) {
      const inner=r+j*stepWidth/2,top=y+(j+1)*stepHeight/2;
      grid(square,m.palePaving,8,1,(u,v)=>{
        const radius=inner+v*stepWidth/2;
        return polar((u*2-1)*Math.asin(4.3/radius),radius,top);
      },pavingUV);
      grid(square,m.stone,8,1,(u,v)=>polar((2*u-1)*Math.asin(4.3/inner),inner,top-v*stepHeight/2));
    }
  }
  const outer=fanRadius+6*stepWidth,top=apronY+6*stepHeight;
  band(m.lawn,outer,outer+4.0,top,.035);
  grid(square,m.palePaving,8,8,(u,v)=>{
    const x=(u*2-1)*4.3;
    return [x,THREE.MathUtils.lerp(top,.057,THREE.MathUtils.smoothstep(v,.20,1)),
      -Math.sqrt(outer**2-x**2)-19*v];
  },pavingUV);
  for (const [x,z] of [[-39,-4],[-34,-9],[-29,-3],[29,-3],[34,-9],[40,-4]]) {
    cylinder(square,m.stone,x,.19,z,1.65,1.75,.12,24);
    orb(square,m.shrub,x,.43,z,1.65,.44,1.49);
  }
  for (let j=0;j<4;j++) {
    const radius=15.6-j*.51, y=apronY+(j+1)*.13;
    grid(square,m.palePaving,50,2,(u,v)=>polar((u-.5)*Math.PI,radius*v,y),pavingUV);
    grid(square,m.stone,50,1,(u,v)=>polar((u-.5)*Math.PI,radius,y-v*.136));
  }
  box(square,m.lawn,0,.37,4.7,28,.52,9.4);
}

function parkPaths(square,m,mat,park) {
  const lawn=footprintTop(square,[[-156,-67],[-155,-82],[-90,-87],[0,-87],[55,-85],[110,-81],
    [165,-74],[215,-64],[270,-53],[315,-42],[315,-6],[260,0],[201,-1],[160,-6],[123,-6],
    [81,2],[40,-1],[12,-6],[-32,-5],[-63,-2],[-102,-1],[-137,-7],[-148,-21]],-.052,m.lawn);
  const uv=lawn.geometry.attributes.uv;
  for (let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.28,uv.getY(i)*.28);
  // The inner path runs beneath the steel bents. The green path bends around
  // the planted island on the road side of the amphitheatre.
  const red=mat('磨盘港红色园路','#a25a51',{surface:'asphalt',roughness:.93,side:THREE.DoubleSide});
  const green=mat('磨盘港绿色园路','#528d78',{surface:'asphalt',roughness:.93,side:THREE.DoubleSide});
  for(const [material,width,coords] of [
    [green,3.45,[[-155,-58],[-124,-64],[-90,-77],[-52,-83],[-23,-85],[-1,-86],[25,-79],
      [44,-65],[66,-48],[91,-39],[109,-41],[128,-47],[149,-56],[165,-58],[184,-57],[202,-52],
      [225,-44],[250,-33],[273,-24],[292,-17],[313,-18]]],
    [red,3.30,[[-72,-61],[-57,-61],[-41,-67],[-21,-71],[-6,-71],[18,-69],[36,-58],[51,-41],
      [66,-32],[86,-30],[98,-27],[115,-32],[129,-38],[144,-40],[160,-39],[185,-36],
      [212,-30],[234,-24],[252,-14],[267,-8],[278,-9],[293,-17]]],
  ]) {
    const path=new THREE.CatmullRomCurve3(coords.map(([x,z])=>new THREE.Vector3(x,0,z)));
    function strip(surface,half,y,shoulder=false) {
      grid(square,surface,110,shoulder?10:1,(u,v)=>{
        const p=path.getPoint(u),t=path.getTangent(u),side=(v*2-1)*half;
        const slope=material===red?THREE.MathUtils.smoothstep(p.x,44,76)*(1-THREE.MathUtils.smoothstep(p.x,214,261)):0;
        const top=(2.52-1.32*THREE.MathUtils.clamp((p.x-60)/174,0,1))*slope;
        const height=shoulder?top*(1-THREE.MathUtils.smoothstep(Math.abs(side),width/2+.2,half)):top;
        return [p.x-t.z*side,y+height,p.z+t.x*side];
      },pavingUV);
    }
    if(material===red)strip(m.lawn,width/2+4.2,.021,true);
    strip(m.palePaving,width/2+.13,.034);
    strip(material,width/2,.052);
  }
  plantLandmarkTrees(square,park,[[-136,-77,7.5],[-123,-79,6.9],[-80,-83,5.7],[-52,-75,5.4],
    [-32,-77,4.7],[-23,-76,4.9],[55,-79,6.9],[66,-65,5.5],[74,-60,6.1],[81,-71,7.2],
    [89,-63,6.5],[97,-60,5.8],[104,-68,6.9],[114,-64,5.6],[122,-59,5.3],[131,-75,6.2],
    [138,-63,6.1],[147,-68,7.1],[155,-65,5.9],[147,-46,4.7],[138,-44,4.3],[204,-63,6.3],
    [213,-61,6.4],[218,-58,5.9],[237,-57,6.3],[244,-52,5.8],[254,-50,6.4],[252,-45,5.3],
    [230,-36,5.5],[219,-38,4.9],[267,-24,4.6],[272,-21,4.2]],20528);
}

function lantern(square,m) {
  const shaftBase=.65;
  cylinder(square,m.ivory,0,shaftBase+10.80,0,2.97,3.70,21.60,64);
  // The ground photographs show one narrow run of rectangular openings on
  // the inland flank. The long river face is uninterrupted white render.
  const flank=group(square,'陆侧竖窗');
  flank.rotation.y=-2.45;
  for (let i=0;i<4;i++) {
    const y=4.6+3.80*i, front=3.70-(y-shaftBase)*.73/21.6;
    box(flank,m.stone,0,y,front-.01,.58,1.51,.082);
    box(flank,m.glass,0,y,front+.04,.39,1.30,.056);
    box(flank,m.dark,0,y-.04,front+.078,.39,.052,.035);
  }
  const turn=(material,y,top,bottom,h)=>cylinder(square,material,0,y,0,top,bottom,h,56);
  turn(m.dark,22.54,4.04,3.04,.63);
  turn(m.steel,22.91,4.11,4.11,.19);
  turn(m.drum,23.77,2.98,2.96,1.66);
  turn(m.dark,24.73,3.26,3.08,.31);
  turn(m.steel,24.96,3.23,3.32,.17);
  function rail(radius,base,start,angle,count) {
    for (let i=0;i<=count;i++) {
      const theta=start+angle*i/count,x=radius*Math.sin(theta),z=radius*Math.cos(theta);
      cylinder(square,m.steel,x,base+.43,z,.038,.044,.87,6);
      if (i===count) continue;
      const next=theta+angle/count;
      for (const h of [.39,.85]) beam(square,m.steel,[x,base+h,z],
        [radius*Math.sin(next),base+h,radius*Math.cos(next)],.049);
    }
  }
  rail(4.0,23.01,0,2*Math.PI,44);
  const r=2.77,floor=25.04,ceiling=28.02;
  // The lantern has a glazed watch room and a roofed, open river balcony.
  for (let i=0;i<16;i++) {
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8;
    const x=r*Math.sin(a),z=r*Math.cos(a),bx=r*Math.sin(b),bz=r*Math.cos(b);
    if (Math.cos((a+b)/2)>.38) {
      if (i%2===0) beam(square,m.dark,[x,floor,z],[x,ceiling,z],.13);
      continue;
    }
    grid(square,m.watchGlass,1,1,(u,v)=>[THREE.MathUtils.lerp(x,bx,u),
      THREE.MathUtils.lerp(floor,ceiling,v),THREE.MathUtils.lerp(z,bz,u)]);
    beam(square,m.dark,[x,floor,z],[x,ceiling,z],.104);
    for (const y of [25.89,27.32]) beam(square,m.steel,[x,y,z],[bx,y,bz],.063);
  }
  rail(2.89,floor,-Math.PI*.375,Math.PI*.75,14);
  turn(m.drum,25.84,.57,.68,1.60);
  turn(m.beacon,26.94,.56,.56,.61);
  turn(m.dark,28.01,3.15,3.24,.18);
  turn(m.drum,29.07,.16,3.23,1.98);
  turn(m.dark,30.15,.14,.20,.28);
  orb(square,m.dark,0,30.48,0,.29,.34,.29);
  turn(m.steel,31.20,.022,.049,.94);
}

function exhibitionHall(square,m) {
  const hall=group(square,'旧库房展厅与白色人字屋架');
  hall.position.set(-98,.15,-31);
  const halfSpan=11.9,eave=6.0,ridge=8.7;
  box(hall,m.pavers,0,0,0,61,.35,26);
  box(hall,m.drum,-7.4,2.74,0,41.5,5.46,22.5);
  for (let x=-29;x<=29;x+=5.8) {
    for (const sign of [-1,1]) {
      beam(hall,m.whiteFrame,[x,.12,sign*halfSpan],[x,eave,sign*halfSpan],.52,.60);
      beam(hall,m.whiteFrame,[x,eave,sign*halfSpan],[x,ridge,0],.52,.65);
    }
  }
  for (const sign of [-1,1]) {
    for (const z of [0,7.0,halfSpan]) {
      const y=ridge+(eave-ridge)*z/halfSpan;
      beam(hall,m.whiteFrame,[-29,y,sign*z],[29,y,sign*z],.25,.23);
    }
    grid(hall,m.whiteFrame,1,1,(u,v)=>[-29+41.5*u,ridge+(eave-ridge)*v+.12,sign*halfSpan*v]);
    for (let i=0;i<6;i++) box(hall,m.glass,-25+i*6.3,ridge-.26,sign*1.9,4.8,.14,2.10);
  }
}

function conveyor(square,m) {
  const gantry=group(square,'磨盘港老传送架');
  // Two overhead views put the hall upstream and the conveyor well downstream
  // of the tower. Its bents stand on the inland side of the winding grass steps.
  gantry.position.set(129,.04,-32.5);
  gantry.rotation.y=-.045;
  const spacing=10.65, spans=9, deck=10.8, half=1.57;
  for (let i=0;i<=spans;i++) {
    const x=i*spacing;
    for (const z of [-half,half]) {
      box(gantry,m.stone,x,.26,z,1.05,.49,.91);
      box(gantry,m.conveyor,x,deck*.5,z,.42,deck,.40);
      if (i===spans) continue;
      for (const y of [deck,deck+1.03]) box(gantry,m.conveyor,x+spacing/2,y,z,spacing,.16,.16);
      for (let j=0;j<4;j++) beam(gantry,m.conveyor,
        [x+j*spacing/4,deck+(j%2)*1.03,z],[x+(j+1)*spacing/4,deck+((j+1)%2)*1.03,z],.095);
    }
    for (const y of [deck,deck*.53]) box(gantry,m.conveyor,x,y,0,.22,.24,2*half+.23);
    for (const z of [-half,half]) beam(gantry,m.conveyor,[x,.45,z],[x,deck*.53,-z],.13);
    if (i<spans) box(gantry,m.dark,x+spacing/2,deck+.055,0,spacing,.20,2.40);
  }
  box(gantry,m.conveyor,0,deck+1.72,0,3.82,.28,3.56);
  cylinder(gantry,m.conveyor,0,deck+2.58,0,1.51,.69,1.55,4).rotation.y=Math.PI/4;
}

export function buildLighthouseSquare(square,m,mat,park) {
  m.palePaving=mat('磨盘港浅灰石铺分带','#c8c6bc',{surface:'pavers',side:THREE.DoubleSide});
  m.lawn=mat('灯塔草阶','#708754',{surface:'grass',side:THREE.DoubleSide});
  m.shrub=mat('灯塔广场红叶灌木','#833d35',{surface:'grass'});
  m.drum=mat('灯塔灰色外壁和锌屋面','#707573',{roughness:.65,metalness:.24});
  m.watchGlass=mat('瞭望室分格玻璃','#58747b',{side:THREE.DoubleSide,metalness:.32,
    roughness:.27,emissive:'#a9bcb9'});
  m.whiteFrame=mat('展厅白色钢屋架','#e0dfd8',{roughness:.68,side:THREE.DoubleSide});
  parkPaths(square,m,mat,park);
  terraces(square,m);
  const tower=group(square,'磨盘溪白色灯塔');
  tower.scale.y=.95;
  lantern(tower,m);
  exhibitionHall(square,m);
  conveyor(square,m);
  batchStatic(square,64);
}
