import * as THREE from 'three';
import { beam, box, cylinder, grid, group, mesh, randomFrom, texture, tube } from './geometry.js';

const figures=[
  [95,230,40,.35],[146,240,35,-.35],[193,249,44,.2],[260,264,47,-.6],[311,259,43,.2],
  [401,248,44,.44],[452,238,35,-.34],[584,259,49,.29],[629,267,64,-.19],[673,278,52,.4],
  [976,225,64,.25],[1014,253,52,-.47],[1072,268,64,.31],[1141,293,68,-.33],[1240,282,56,.2],
  [1293,285,64,-.60],[1373,330,98,.11],[1417,343,91,-.12],[1464,345,73,.11],
];

function stoneRelief() {
  const relief=texture(1536,640,(ctx,w,h)=>{
    const random=randomFrom(19381011);
    ctx.fillStyle='#818181';
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<27000;i++) {
      const gray=Math.round(97+random()*76);
      ctx.fillStyle=`rgba(${gray},${gray},${gray},.25)`;
      ctx.fillRect(random()*w,random()*h,1+random()*3,1+random()*3);
    }
    const line=(points,stroke,width)=>{
      ctx.beginPath();
      for(const [i,[x,y]] of points.entries()) {
        if(i===0) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=stroke; ctx.lineWidth=width; ctx.stroke();
    };
    ctx.lineCap='round'; ctx.lineJoin='round';
    for(let k=0;k<19;k++) {
      const x=k*83-50, y=66+(k%5)*18+random()*33;
      const peaks=Array.from({length:11},(_,i)=>[x+i*15,y-23*Math.sin(Math.PI*i/12)+random()*21]);
      line(peaks,'#9c9c9c',6.4);
      line(peaks.map(([x,y])=>[x+4,y+11]),'#686868',3.4);
    }
    for(const [x,y,s,tilt] of figures) {
      ctx.save(); ctx.translate(x,y); ctx.rotate(tilt); ctx.scale(s/55,s/55);
      ctx.fillStyle='#a8a8a8';
      ctx.beginPath(); ctx.ellipse(0,-30,11,13,.12,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#919191';
      ctx.beginPath(); ctx.moveTo(-5,-18); ctx.quadraticCurveTo(-22,-14,-22,4);
      ctx.lineTo(-18,35); ctx.lineTo(-13,57); ctx.lineTo(-17,91); ctx.lineTo(-5,94);
      ctx.lineTo(2,58); ctx.lineTo(12,91); ctx.lineTo(23,87); ctx.lineTo(18,38);
      ctx.lineTo(19,-4); ctx.quadraticCurveTo(11,-18,-5,-18); ctx.fill();
      line([[-12,-9],[-6,19],[-14,41],[-10,57]],'#b1b1b1',3.4);
      line([[12,-7],[24,11],[43,7],[48,10]],'#a9a9a9',8.2);
      line([[-11,-32],[1,-38],[10,-31]],'#6d6d6d',2.9);
      line([[0,13],[7,36],[2,51]],'#737373',3.6);
      ctx.restore();
    }
    for(const [x,y,s] of [[470,403,1.1],[769,332,.91],[884,389,1.07],[1030,413,.84],[177,369,.47]]) {
      ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
      line([[-81,-11],[-63,-1],[42,-1],[73,-11],[61,13],[-61,14],[-81,-11]],'#b2b2b2',7.4);
      line([[-57,-10],[-37,-26],[31,-26],[53,-9]],'#9c9c9c',7);
      line([[-21,-26],[-22,-43],[11,-43],[13,-27]],'#a0a0a0',5);
      line([[-29,-21],[-25,-18],[-5,-18],[10,-18],[30,-15]],'#727272',3.6);
      ctx.restore();
    }
    for(let stripe=0;stripe<4;stripe++) {
      const linework=Array.from({length:97},(_,i)=>{
        const x=i*16, y=473+stripe*20+24*Math.sin(x*.0092)+13*Math.sin(x*.0173+.5);
        return [x,y];
      });
      line(linework,'#636363',2.9);
      line(linework.map(([x,y])=>[x,y+5]),'#b5b5b5',5.0);
    }
  });
  relief.colorSpace=THREE.NoColorSpace;
  return relief;
}

// Contours were drawn against the published front photograph, and then scaled
// to the monument width published by the provincial cultural bureau.
const plates=[
  {outline:[[20,193],[141,220],[143,372],[19,369]],depth:.74},
  {outline:[[139,202],[216,202],[210,285],[177,285],[177,304],[207,319],[211,363],[143,363],[139,313],[154,314],[154,295],[136,293]],
    holes:[[[165,233],[177,233],[176,266],[162,266]]],depth:.85},
  {outline:[[206,181],[280,182],[281,213],[258,216],[258,237],[242,243],[241,261],[270,261],[269,288],[282,289],[282,343],[203,345],[199,292],[219,289],[219,277],[201,273],[202,238],[243,234],[244,214],[207,217]],depth:.98},
  {outline:[[279,213],[351,212],[353,369],[276,374],[276,294],[267,286],[269,257],[279,255]],
    holes:[[[304,245],[317,245],[317,274],[304,275]],[[304,307],[318,307],[318,335],[303,335]]],depth:.91},
  {outline:[[342,177],[412,164],[444,314],[362,332]],depth:1.09},
  {outline:[[414,165],[514,156],[528,304],[446,325]],
    holes:[[[470,194],[483,190],[494,275],[482,281]]],depth:1.19},
  {outline:[[494,208],[559,230],[552,357],[476,344]],depth:.87},
  {outline:[[562,228],[628,237],[633,375],[564,366]],depth:.89},
];

const xy=([x,y])=>[(x-325)*.0245,(397-y)*.0245+.20];
function slice(outline,holes=[]) {
  const [first,...points]=outline.map(xy);
  const shape=new THREE.Shape();
  shape.moveTo(...first);
  for(const point of points) shape.lineTo(...point);
  shape.closePath();
  for(const hole of holes) {
    const [start,...rest]=hole.map(xy);
    const path=new THREE.Path();
    path.moveTo(...start);
    for(const point of rest) path.lineTo(...point);
    path.closePath();
    shape.holes.push(path);
  }
  return shape;
}

function facadeUV(geometry) {
  const p=geometry.attributes.position, uv=geometry.attributes.uv;
  for(let i=0;i<p.count;i++) uv.setXY(i,(p.getX(i)+7.65)/15.3,(p.getY(i)-.28)/5.65);
  return geometry;
}

function castAnchor(node,mats) {
  const outline=[[206,83],[231,78],[256,93],[282,88],[519,141],[506,109],[486,89],[454,77],
    [436,57],[446,48],[471,51],[503,63],[527,84],[546,115],[562,147],[563,169],[548,194],[522,222],
    [490,213],[511,194],[528,170],[500,165],[273,112],[255,115],[236,103],[229,91],[219,92]];
  const casting=new THREE.ExtrudeGeometry(slice(outline),{depth:.27,bevelEnabled:true,bevelThickness:.079,bevelSize:.075,bevelSegments:2});
  mesh(node,casting,mats.anchor,0,0,-.58);
  const band=(dots,radius,material)=>tube(node,material,dots.map(dot=>[...xy(dot),-.231]),radius,8);
  band([[264,103],[326,116],[406,134],[495,153],[545,164]],.034,mats.rim);
  band([[459,60],[484,70],[510,92],[532,128],[544,153],[537,183],[516,207]],.052,mats.rim);
  const chainLink=new THREE.TorusGeometry(.24,.066,7,16);
  for(const [i,[px,py]] of [[220,89],[232,95],[240,101],[251,105],[261,107]].entries()) {
    const [x,y]=xy([px,py]);
    const link=mesh(node,chainLink,mats.anchor,x,y,-.15);
    link.scale.x=1.38;
    link.rotation.set(i%2===0?.29:1.17,.27,i*.23-.4);
  }
}

export function buildRetreatMemorial(parent,mat,paving,lamps,{walkGround}) {
  const x=2585.6,z=-329.8;
  const node=group(parent,'宜昌大撤退纪念园 · 1938.10.11');
  node.position.set(x,walkGround(x,z),z);
  node.rotation.y=.72;
  const relief=stoneRelief();
  const colorMap=texture(relief.image.width,relief.image.height,(ctx,w,h)=>{
    ctx.drawImage(relief.image,0,0);
    const image=ctx.getImageData(0,0,w,h), pixels=image.data, values=new Uint8Array(w*h);
    for(let i=0;i<values.length;i++) values[i]=pixels[i*4];
    for(let i=0;i<values.length;i++) {
      const above=values[Math.max(0,i-w)], below=values[Math.min(values.length-1,i+w)];
      const light=231+(.59*(values[i]-128))+.31*(above-below);
      const p=i*4;
      pixels[p]=light; pixels[p+1]=light-.92; pixels[p+2]=light-2.10;
    }
    ctx.putImageData(image,0,0);
  });
  const panels=['#b2a090','#bbaa96','#c0ad96','#a89281'].map((color,i)=>mat(`纪念碑红花岗岩浮雕 ${i+1}`,color,{
    map:colorMap,bumpMap:relief,bumpScale:.262,roughness:.87,emissive:'#9e7658',emissiveIntensity:.10,
  }));
  const mats={
    body:mat('纪念碑红砂岩砌体','#8e6d5a',{surface:'ashlar',roughness:.92}),
    bevel:mat('纪念碑厚板阴面','#806c60',{surface:'concrete',roughness:.86}),
    anchor:mat('纪念碑铸蓝铁锚','#22467a',{metalness:.51,roughness:.35,envMapIntensity:1.08,
      emissive:'#365b94',emissiveIntensity:.20}),
    rim:mat('铁锚铸造凸肋','#4e6f95',{metalness:.42,roughness:.45,emissive:'#395c7d',emissiveIntensity:.11}),
    fence:mat('纪念碑前深色栏杆','#423b36',{metalness:.25,roughness:.64}),
  };
  for(const [i,width,depth] of [[0,20.6,7.7],[1,19.7,7.15],[2,18.8,6.69]]) {
    box(node,paving.stone,0,.003+i*.14,0,width,.17,depth);
  }
  box(node,mats.body,0,1.59,-.87,15.02,2.74,2.14);
  box(node,mats.body,.02,2.63,-1.11,13.9,2.49,1.3);
  for(const [i,plate] of plates.entries()) {
    const {outline,holes,depth}=plate;
    const geometry=facadeUV(new THREE.ExtrudeGeometry(slice(outline,holes),{
      depth,bevelThickness:.033,bevelSize:.032,bevelSegments:2,bevelEnabled:true,
    }));
    mesh(node,geometry,[panels[i%panels.length],mats.bevel],0,0,-.56+.06*(i%3));
  }
  castAnchor(node,mats);

  grid(node,paving.stone,10,8,(u,v)=>[-10.6+21.2*u,.072,3.75+6.25*v],
    {texture:([x,,z])=>[x*.41,z*.41]});
  for(const x of [-8.50,-4.27,0,4.27,8.55]) {
    box(node,paving.riser,x,.079,6.88,.143,.035,6.16);
  }
  box(node,paving.riser,0,.081,8.07,21.0,.027,.18);
  for(let i=0;i<11;i++) cylinder(node,mats.fence,-9.05+i*1.81,.52,3.82,.045,.072,.89,8);
  for(const y of [.37,.83]) beam(node,mats.fence,[-9.05,y,3.82],[9.05,y,3.82],.035,.037);
  for(const [x,aim,power] of [[-5.6,-4.1,47],[-.15,.45,56],[5.7,4.87,44]]) {
    box(node,mats.fence,x,.20,2.78,.41,.19,.22);
    box(node,lamps.low,x,.30,2.72,.26,.031,.13);
    const light=new THREE.SpotLight('#f3d2a7',power,13,.65,.94,2);
    light.position.set(x,.80,3.64); light.target.position.set(aim,4.04,-.02);
    node.add(light,light.target);
    lamps.spots.push([light,power]);
  }
}
