import * as THREE from 'three';
import data from './avenue.json';
import {across,avenueSection,fromWater} from './avenue-layout.js';
import {canalGap,reachStart,reachEnd} from './zhongnan-layout.js';
import {buildPlayground} from './zhongnan-playground.js';
import {batchStatic,beam,box,cylinder,fixLocalTransforms,grid,group,instances,instancesByCell,lettering,mesh,orb,randomFrom,TAU,texture,tube} from './geometry.js';

const {clamp,lerp}=THREE.MathUtils;
const floor=9.35;
const pavingUV={texture:([x,,z])=>[x*.27,z*.27]};
function path(node,material,points,width,y=floor+.14){
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    if(length<.01)continue;
    grid(node,material,1,1,(u,v)=>[a[0]+dx*u-dz/length*(v-.5)*width,y,a[1]+dz*u+dx/length*(v-.5)*width],pavingUV);
    if(i<points.length-1)cylinder(node,material,b[0],y-.018,b[1],width*.5,width*.5,.034,18);
  }
}

function wandaGarden(node,m){
  // The spiral and three crescent seat edges occupy the lawn below Wanda Road.
  const spiral=Array.from({length:75},(_,i)=>{
    const u=i/74,a=-Math.PI*.32+TAU*1.23*u,r=1.15+11.5*u;
    return [3761+Math.cos(a)*r, -642+Math.sin(a)*r*.78];
  });
  path(node,m.stone,[...spiral,[3778,-644],[3786,-646],[3799,-651],[3819,-657]],2.16,9.50);
  for(let i=0;i<3;i++){
    const arc=u=>{const a=Math.PI*(1.07+.72*u);return [3815+Math.cos(a)*(12+i*2.2),-623+Math.sin(a)*(7+i*1.46)];};
    const coords=Array.from({length:36},(_,j)=>arc(j/35));
    path(node,m.stone,coords,1.45,9.48+i*.17);
    tube(node,m.ivory,coords.map(([x,z])=>[x,9.51+i*.17,z-.63]),.072);
  }
}

function canal(node,m){
  const p=group(node,'运河入江口 · 斜砌护岸和沿江大道车桥');
  const ends=canalGap.map(avenueSection);
  // Left and right top edges, digitised at the bridge abutments and the flared outlet.
  const banks=[[-891,4490,4516],[-829,4494,4523],[-781,4497,4528],[-755,4499.7,4525.6],
    [-746,4499.8,4526.5],[-739,4497.0,4529.3],[-736.5,4495.9,4530.5],[-729,4492.8,4534.3],[-716,4486.1,4541.3],[-711,4484,4544]];
  const topAt=z=>floor+.06-9.67*clamp((z+737)/25.6,0,1);
  for(const side of [0,1]){
    const edge=ends[side];
    const outerAt=z=>edge.x-edge.tz/edge.tx*(z-edge.z);
    for(let i=1;i<banks.length;i++){
      const a=banks[i-1],b=banks[i],direction=side?-1:1;
      const at=u=>[lerp(a[side+1],b[side+1],u),lerp(a[0],b[0],u)];
      const foreground=a[0]>=-739;
      grid(p,foreground?(a[0]<-736.5?m.paving:m.bank):m.grass,6,8,(u,v)=>{
        const [x,z]=at(u);
        // At each end meet the existing promenade and revetment at the same elevation.
        const q=lerp(x,outerAt(z),v);
        const toe=lerp(-719.3,-721.6,clamp((q-4438)/122,0,1)),back=toe-z;
        const apron=back>=15.4?floor+.03:back>=8.2?lerp(4.64,8.99,(back-8.2)/7.2):
          back>=5.9?4.64:lerp(.5,4.64,clamp((back-.4)/5.5,0,1));
        return [q,lerp(topAt(z)-.055,apron,v),z];
      },{texture:([x,y,z])=>[x*.22,(z+y*.35)*.32]});
      grid(p,m.bank,8,5,(u,v)=>{
        const [x,z]=at(u),h=topAt(z);
        return [x+direction*(1-v)*(3.4+h*.17),lerp(-.37,h,v),z];
      },{texture:([x,y,z])=>[(z+x*.12)*.28,y*.37]});
      grid(p,m.ivory,8,1,(u,v)=>{
        const [x,z]=at(u);return [x-direction*v*.62,topAt(z)+.026,z];
      },pavingUV);
    }
  }
  const road=avenueSection(7696),deck=group(p,'万寿桥路面边梁');
  deck.position.set(...across(road,0,floor-.72));deck.rotation.y=-Math.atan2(road.tz,road.tx);
  box(deck,m.curb,0,0,0,43,1.36,36.55);
  for(const x of [-18.6,18.6])box(deck,m.stone,x,-3.89,0,2.4,7.9,36.4);
  for(const z of [-17.6,17.6])box(deck,m.ivory,0,-.07,z,43.6,1.59,1.37);
  for(const z of [-11,-5,1,7,13])box(deck,m.metal,0,-.81,z,39,.84,.41);

  const bridge=group(p,'太平桥 · 双弯人行桥与交错钢拱');
  bridge.position.set(4505.4,0,-750.2);bridge.rotation.y=.322;
  const deckAt=(u,side,v)=>{
    const x=lerp(-31,31,u),eye=Math.max(0,1-(x/17.5)**2);
    const inner=eye*4.0,outer=2.7+eye*4.35;
    return [x,floor+.21+.77*Math.sin(u*Math.PI)**2,side*lerp(inner,outer,v)];
  };
  for(const side of [-1,1]){
    grid(bridge,m.stone,72,4,(u,v)=>deckAt(u,side,v),pavingUV);
    for(const v of [0,1]){
      const start=v===0?.219:0,end=v===0?.781:1;
      const curve=(t,height)=>{const [x,y,z]=deckAt(lerp(start,end,t),side,v);return [x,y+height,z];};
      grid(bridge,m.ivory,54,1,(u,t)=>curve(u,-.57*t));
      const points=h=>Array.from({length:57},(_,i)=>curve(i/56,h));
      tube(bridge,m.ivory,points(1.04),.085);
      tube(bridge,m.led,points(.91),.032);
      for(let k=0;k<=Math.round((end-start)*47);k++){
        const t=k/Math.round((end-start)*47);
        beam(bridge,m.ivory,curve(t,.03),curve(t,.99),.056,.086);
      }
    }
    // Each arch lands on opposite sides of the opening.
    const rib=t=>[lerp(-16.7,16.7,t),floor+.92+6.08*Math.sin(Math.PI*t)**.83,
      side*(4.36*Math.cos(Math.PI*t)+1.9*Math.sin(TAU*t))];
    tube(bridge,m.ivory,Array.from({length:35},(_,i)=>rib(i/34)),.23,10);
    for(let i=2;i<13;i++){
      const u=i/14,a=rib(u),b=deckAt((a[0]+31)/62,side,.88);
      beam(bridge,m.steel,b,a,.039);
    }
    for(const x of [-28,28])box(bridge,m.curb,x,floor-.97,side*1.84,3.4,2.36,2.35);
  }
  path(p,m.paving,[[4442,-747],[4455,-749],[4468,-756],[4479,-768],[4484,-779]],1.9);
  path(p,m.paving,[[4529,-778],[4536,-769],[4548,-765],[4565,-766]],2.05);
  // Lower maintenance steps flank the opening; their stone bands continue onto the main embankment.
  for(const side of [-1,1]){
    const center=side<0?4483.4:4550.2;
    for(let j=0;j<22;j++){
      const t=j/22,z=-737.1+24*t;
      box(p,m.stone,center+side*4*t,9.43-.21-8.96*t,z,3.6,.42,1.16);
    }
  }
}

function quay(node,m){
  const dock=group(node,'杨岔路上游旧码头 · 双引桥与趸台');
  dock.position.set(5077,0,-683);dock.rotation.y=.052;
  box(dock,m.dark,0,1.01,0,129,2.32,14.4);
  box(dock,m.stone,0,2.29,0,130,.36,14.7);
  for(const side of [-1,1])box(dock,m.curb,0,2.43,side*7.20,130,.19,.39);
  box(dock,m.metal,0,1.80,7.37,129,.22,.18);
  for(let x=-59;x<60;x+=8.5)box(dock,m.inlay,x,2.478,0,.049,.014,14.05);
  for(const x of [-60.5,59.6]){
    const span=x<0?41:47;
    grid(dock,m.stone,2,8,(u,v)=>[x+(u-.5)*6.35,lerp(2.40,9.48,v),-5-span*v],pavingUV);
    for(const side of [-1,1]){
      const px=x+3.08*side;
      beam(dock,m.metal,[px,3.31,-5],[px,10.39,-5-span],.082);
      beam(dock,m.steel,[px,2.51,-5],[px,9.59,-5-span],.16,.23);
      beam(dock,m.curb,[px,2.12,-5],[px,9.20,-5-span],.26,.36);
      for(let j=0;j<=12;j++)box(dock,m.metal,px,2.89+7.08*j/12,-5-span*j/12,.068,.91,.068);
    }
  }
  const fender=new THREE.TorusGeometry(.49,.16,6,14);
  for(let x=-60;x<65;x+=11.2){
    cylinder(dock,m.dark,x,2.69,5.18,.20,.31,.55,10);
    box(dock,m.wood,x,1.29,7.32,1.76,1.18,.31);
    mesh(dock,fender,m.dark,x,1.34,7.57);
    for(const side of [-1,1])beam(dock,m.metal,[x+side*.48,2.30,7.43],[x+side*.26,1.64,7.59],.058);
  }
  // The park building behind the quay has a long flat roof and a rounded upstream end.
  const hall=group(node,'旧码头后方的临江低层建筑');hall.position.set(5110,9.49,-763);hall.rotation.y=.092;
  const ring=[[-33,-16.9],[50,-16.9],[50,16.9],[-33,16.9]];
  for(let i=1;i<24;i++){const a=Math.PI/2+i*Math.PI/24;ring.push([-33+16.9*Math.cos(a),16.9*Math.sin(a)]);}
  const rng=randomFrom(5110);
  for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length];
    const edge=(u,y,k=1)=>[lerp(a[0],b[0],u)*k,y,lerp(a[1],b[1],u)*k];
    grid(hall,m.seaGlass,1,1,(u,v)=>edge(u,.33+5.65*v));
    grid(hall,m.ivory,1,1,(u,v)=>edge(u,5.9+v*.59,1.025));
    grid(hall,m.wood,1,1,(u,v)=>edge(u,.20+v*.45,1.012));
    const count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3.25);
    for(let j=0;j<count;j++){
      beam(hall,m.steel,edge(j/count,.63,1.005),edge(j/count,5.9,1.005),.12);
      if(rng()<.52){
        const low=1.02+rng()*.25,high=4.63+rng()*.4;
        grid(hall,rng()<.7?m.shop:m.belly,1,1,(u,v)=>edge((j+.06+.87*u)/count,lerp(low,high,v),1.007));
        beam(hall,m.steel,edge((j+.52)/count,low,1.011),edge((j+.52)/count,high,1.011),.068);
      }
    }
    if(i%3!==0||count>4)beam(hall,m.led,edge(0,5.8,1.016),edge(.98,5.8,1.016),.053);
  }
  const outline=new THREE.Shape(ring.map(([x,z])=>new THREE.Vector2(x*1.023,-z*1.023)));
  const roof=new THREE.ShapeGeometry(outline);roof.rotateX(-Math.PI/2);mesh(hall,roof,m.stone,0,6.48,0);
  for(const x of [-12,7,23]){cylinder(hall,m.metal,x,7.19,-4,2.6,2.8,1.44,18);cylinder(hall,m.steel,x,7.94,-4,2.39,2.55,.14,18);}
}

function grovePlazas(node,m){
  const leaves=[],trunks=[],branches=[],shadows=[],rng=randomFrom(5272);
  function tree(x,z,h,r){
    shadows.push({pos:[x,9.605,z],scale:[r*2.65,r*1.93,1],rotation:[-Math.PI/2,0,rng()*.43]});
    trunks.push({pos:[x,floor+h*.28,z],scale:[h*.044,h*.56,h*.044]});
    for(let j=0;j<10;j++){
      const a=j*2.4+rng()*.6,s=1-j/12,dx=Math.cos(a)*r*s,dz=Math.sin(a)*r*s;
      const base=new THREE.Vector3(x,floor+h*.38,z),tip=new THREE.Vector3(x+dx,floor+h*(.67+.28*j/10),z+dz);
      const branch=tip.clone().sub(base);
      branches.push({pos:base.lerp(tip,.5).toArray(),scale:[.10,branch.length(),.10],
        quaternion:new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),branch.normalize())});
      const tint=new THREE.Color().setHSL(.19+rng()*.07,.25+rng()*.15,.61+rng()*.21);
      for(let k=0;k<17;k++){
        const b=k*2.40,t=rng()*2-1,w=r*.43;
        leaves.push({pos:[tip.x+Math.cos(b)*w*Math.sqrt(1-t*t),tip.y+t*w*.72,tip.z+Math.sin(b)*w*Math.sqrt(1-t*t)],
          scale:[w*(1+rng()*.55),w*(.93+rng()*.47),1],rotation:[rng()*1.8-.90,b,rng()-.5],color:tint});
      }
    }
  }
  const circle=(parent,material,x,y,z,rx,rz,h=.09)=>{
    const disk=cylinder(parent,material,x,y-h*.5,z,1,1,h,64);
    disk.scale.set(rx,1,rz);
    if(material.map){
      // Match the stone modules on the adjoining paths across disks of different diameters.
      const {position,normal,uv}=disk.geometry.attributes;
      for(let i=0;i<uv.count;i++)if(normal.getY(i)>.9){
        uv.setXY(i,(x+position.getX(i)*rx)*.27,(z+position.getZ(i)*rz)*.27);
      }
    }
    return disk;
  };
  for(const [x,z,rx,rz,grove] of [[5272,-793,24.5,25.6,true],[5895,-802,13.8,9,false]]){
    circle(node,m.stone,x,9.57,z,rx,rz,.15);
    for(let i=0;i<(grove?14:8);i++){
      const a=i*TAU/(grove?14:8);
      if(grove){
        grid(node,m.inlay,1,1,(u,v)=>[x+Math.cos(a)*lerp(7,rx-.37,u)-Math.sin(a)*(v-.5)*.48,
          9.582,z+Math.sin(a)*lerp(7,rz-.37,u)+Math.cos(a)*(v-.5)*.48],pavingUV);
      }else{
        beam(node,m.inlay,[x+Math.cos(a)*4,9.585,z+Math.sin(a)*4],
          [x+Math.cos(a)*(rx-.37),9.585,z+Math.sin(a)*(rz-.37)],.10,.14);
      }
    }
    if(grove){
      // The satellite plan leaves the street entrance open. Nine trees wrap around the
      // other three sides of the stone medallion, with a wider opening towards the river.
      for(const [dx,dz] of [[-12.8,-14.2],[-17.8,-5],[-17,3.3],[-11.5,10.8],[-4.2,16],
        [5.1,14.5],[14,10.5],[17,2],[16,-7.5]]){
        const tx=x+dx,tz=z+dz;
        circle(node,m.curb,tx,9.72,tz,2.09,2.09,.21);
        circle(node,m.grass,tx,9.74,tz,1.82,1.82);
        tree(tx,tz,6.2+rng()*1.5,2.9);
      }
      for(const [inner,outer] of [[.72,.78],[.963,1]])grid(node,m.roseGranite,72,2,(u,v)=>{
        const a=u*TAU,r=lerp(inner,outer,v);
        return [x+rx*r*Math.cos(a),9.595,z+rz*r*Math.sin(a)];
      },pavingUV);
      path(node,m.stone,[[5271,-834],[5272,-817]],4.8,9.55);
      path(node,m.stone,[[5272,-769],[5273,-751]],5.3,9.55);
    }
    circle(node,grove?m.roseGranite:m.inlay,x,grove?9.601:9.59,z,grove?7.1:4.8,grove?7.1:4.8);
    circle(node,m.stone,x,grove?9.611:9.92,z,grove?5.64:4.32,grove?5.64:4.32,grove?.06:.38);
    if(!grove){circle(node,m.grass,x,9.94,z,1.59,1.59);tree(x,z,4.6,1.76);}
    const scattered=grove?[[31,-6],[-29,-8],[32,12],[-32,12]]:[[-22,-1],[-25,7],[18,4],[28,-3]];
    for(const [dx,dz] of scattered)tree(x+dx,z+dz,6+rng()*2.6,3.4);
  }
  // Existing broad clearings separate the greenway from the road rows around the playground.
  for(const [x,z] of [[3750,-651],[3789,-639],[3829,-646],[4027,-686],[4064,-684],[4161,-706],
    [4280,-724],[4303,-735],[4324,-730],[4364,-740],[4402,-749],[4449,-753],[4462,-772],[4554,-784],
    [4629,-785],[4644,-798],[4656,-773],[4699,-810],[4750,-821],
    [4771,-802],[4777,-815],[4794,-826],[4861,-830],[4907,-809],[4944,-787],[5232,-802],
    [5296,-823],[5361,-806],[5580,-781],[5665,-780],[5786,-798],[5850,-794],[5929,-803]]){
    tree(x,z,5.5+rng()*2.4,2.4+rng());
  }
  const stem=new THREE.CylinderGeometry(.72,1,1,8);
  instances(node,stem,m.bark,trunks);instances(node,stem,m.bark,branches);
  // The groves span two kilometres. Cull their alpha-tested leaves in street-sized groups
  // for both the main camera and the reflected camera.
  const foliage=new THREE.PlaneGeometry();
  instancesByCell(node,foliage,m.sprigs,leaves,180);
  const contact=texture(64,64,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    g.addColorStop(0,'rgba(17,21,17,.53)');g.addColorStop(.45,'rgba(23,28,22,.22)');g.addColorStop(1,'rgba(23,28,22,0)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const shade=new THREE.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false});
  instances(node,new THREE.PlaneGeometry(),shade,shadows);

  const shrubs=[];
  for(const [x,z,rx,rz] of [[4240,-725,24,3.3],[4392,-750,18,4.4],[4460,-761,12,3.6],[4560,-778,13,3.7],
    [4670,-784,8,3.6],[4753,-801,10,4.2],[5219,-805,15,4.1],[5317,-793,11,4.6],
    [5433,-776,12,3.4],[5813,-788,32,3.6],[5866,-788,17,5.1],[5923,-792,15,4.6]]){
    for(let i=0;i<rx*rz*1.32;i++){
      const a=rng()*TAU,r=Math.sqrt(rng()),px=x+Math.cos(a)*rx*r,pz=z+Math.sin(a)*rz*r;
      const h=.42+.65*(1-r*r)+rng()*.36;
      shrubs.push({pos:[px,9.43+h*.40,pz],scale:[1.0+rng()*.73,h*1.24,1],rotation:[rng()*.68-.34,a,rng()*.28-.14],
        color:new THREE.Color().setHSL(.17+rng()*.1,.25+rng()*.17,.56+rng()*.24)});
    }
  }
  instancesByCell(node,foliage,m.sprigs,shrubs,180);
}

function muhlyAndSteps(node,m){
  const map=texture(128,144,(c,w,h)=>{
    const r=randomFrom(363);
    for(let i=0;i<54;i++){
      const foot=w*(.32+r()*.32),tx=w*(.03+r()*.94),ty=h*(.025+r()*.55),bend=(tx-foot)*.54;
      c.beginPath();c.moveTo(foot,h);c.quadraticCurveTo(foot+bend,h*.52,tx,ty);
      c.strokeStyle=i%3?'#657249':'#889063';c.lineWidth=.75+r()*.8;c.stroke();
      const cx=lerp(foot,tx,.76),cy=ty+(h-ty)*.25;
      for(let j=0;j<26;j++){
        const t=r(),breadth=Math.sin(t*Math.PI)*4.1;
        c.fillStyle=['#b58999','#d4a8b4','#d7b5b7','#b47f95','#ba928e'][Math.floor(r()*5)];
        c.globalAlpha=.42+r()*.50;
        c.fillRect(lerp(tx,cx,t)+(r()-.5)*breadth*2,lerp(ty,cy,t)+(r()-.5)*2,1.4+r(),1.15+r()*1.4);
      }
      c.globalAlpha=1;
    }
  });
  const head=new THREE.MeshStandardMaterial({map,alphaTest:.20,side:THREE.DoubleSide,roughness:.94,
    emissiveMap:map,emissive:'#bc9498',emissiveIntensity:.48});
  const cells=[],rnd=randomFrom(9092);
  // Planting bands leave the cross-park stairs and the paved promenade clear.
  const bedZ=x=>-760.0-(x-5570)*.034-.9*Math.sin((x-5590)*.021);
  const bands=[[5560,5702],[5708,5809],[5814,5888],[5907,5958]];
  function chainage(x){
    let s=reachEnd+x-5898;
    for(let i=0;i<3;i++){const section=avenueSection(s);s+=(x-section.x)/section.tx;}
    return s;
  }
  for(const [a,b] of bands){
    const start=chainage(a),end=chainage(b);
    for(let row=0;row<3;row++){
      const bed=(u,v)=>{
        if(row===0){
          const s=avenueSection(lerp(start,end,u));
          const back=12.9+(v-.5)*4.3*Math.sin(Math.PI*u)**.48;
          return across(s,fromWater(s,back),lerp(4.64,8.99,(back-8.2)/7.2)+.064);
        }
        const x=lerp(a,b,u),width=.38+2.17*Math.sin(u*Math.PI)**.48;
        const z=bedZ(x)-row*3.05-width*.5+v*width;
        return [x,9.46+.11*row+.27*Math.sin(Math.PI*v),z];
      };
      grid(node,m.bed,44,6,bed,pavingUV);
      for(let i=0;i<(b-a)*4.5;i++){
        const u=rnd(),v=rnd(),[x,y,z]=bed(u,v);
        const h=.81+rnd()*.77+.13*row,w=1.0+rnd()*.92;
        const color=new THREE.Color().setHSL(.92+rnd()*.05,.07+rnd()*.15,.72+rnd()*.20);
        for(const yaw of [0,Math.PI*.49])cells.push({pos:[x,y+h*.44,z],rotation:[.05,yaw+rnd()*.27-.13,.04],
          scale:[w,h,1],color});
      }
    }
  }
  instancesByCell(node,new THREE.PlaneGeometry(),head,cells,85);
  path(node,m.stone,[[5895,-797],[5897.1,-789.4],[5898.1,-767.2]],4.15,9.77);
  const z0=-767.2,z1=-752.1;
  for(let j=0;j<32;j++){
    const u=j/32,y=lerp(9.70,.36,u),z=lerp(z0,z1,u);
    box(node,m.stone,5898.1,y-.19,z,6.3,.38,.56);
    if(j%4===1)for(const side of [-1,1])box(node,m.led,5898.1+side*2.77,y-.11,z+.275,.21,.061,.037);
  }
  for(const side of [-1,1]){
    const x=5898.1+side*3.09;
    beam(node,m.steel,[x,10.64,z0],[x,1.43,z1],.069);
    for(let j=0;j<=8;j++)box(node,m.steel,x,lerp(10.15,.94,j/8),lerp(z0,z1,j/8),.052,.95,.052);
  }
  return head;
}

function bankLighting(node,m){
  const mask=texture(96,96,(c,w,h)=>{
    const pixel=c.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const depth=1-y/(h-1),width=.17+.74*depth;
      const side=(2*x/(w-1)-1)/width;
      const level=Math.exp(-2.9*side*side)*(1-depth)**1.42*Math.min(1,(1-depth)*17);
      const i=(y*w+x)*4;pixel.data[i]=255;pixel.data[i+1]=201;pixel.data[i+2]=139;pixel.data[i+3]=Math.round(220*level);
    }
    c.putImageData(pixel,0,0);
  });
  const wash=new THREE.MeshBasicMaterial({map:mask,color:'#f5d5a9',blending:THREE.AdditiveBlending,
    transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:.47});
  const fixtures=[],rng=randomFrom(8416);
  for(const [start,end,gap] of [[7480,7647,31],[7752,7992,28],[8034,8163,32],[8380,8590,37],[8766,9110,23]]){
    for(let s=start;s<end;s+=gap+2.7*rng()){
      const sec=avenueSection(s),size=9.0+rng()*4.0;
      fixtures.push({pos:across(sec,fromWater(sec,15.53),9.29),scale:[.38,.11,.16],rotation:[0,-Math.atan2(sec.tz,sec.tx),0]});
      grid(node,wash,6,5,(u,v)=>{
        const section=avenueSection(s+(u-.5)*size);
        return across(section,fromWater(section,lerp(8.23,15.40,v)),lerp(4.74,9.09,v));
      },{texture:(_,u,v)=>[u,1-v]});
    }
  }
  instances(node,new THREE.BoxGeometry(),m.led,fixtures);
  return wash;
}

function parkLights(node,m){
  const glows=[],posts=[],lamps=[];
  const points=[[4483,-743],[4534,-763],[4684,-776],[4712,-767],[4735,-790],[4749,-768],
    [5061,-734],[5139,-744],[5253,-774],[5288,-779],[5887,-790],[5906,-791]];
  for(let x=5574;x<=5940;x+=19.4)points.push([x,-755.8-(x-5570)*.034]);
  for(const [x,z] of points){
    posts.push({pos:[x,9.83,z],scale:[.15,.93,.15]});lamps.push({pos:[x,10.21,z],scale:[.17,.13,.17]});
    glows.push({pos:[x,9.66,z],scale:[7.9,5.3,1],rotation:[-Math.PI/2,0,0]});
  }
  const cube=new THREE.BoxGeometry();
  instances(node,cube,m.metal,posts);instances(node,cube,m.led,lamps);instances(node,new THREE.PlaneGeometry(),m.pool,glows);
  for(const [s,label] of [[7536,'港窑路'],[7841,'亚栈路'],[8476,'杨岔路'],[9092,'中南路']]){
    const sec=avenueSection(s-11),n=group(node,'滨江街道路名牌');
    n.position.set(...across(sec,14.1,floor));n.rotation.y=-Math.atan2(sec.tz,sec.tx);
    cylinder(n,m.steel,0,2.58,0,.085,.12,5.15);
    box(n,m.steel,1.5,4.82,0,3.13,.80,.12);
    lettering(n,label,1.48,4.82,.072,3.06,.73,{backing:'#28587a',ink:'#f4f5e9',glow:.36});
  }
}

export function buildZhongnan(parent,mat,avenue) {
  const node=group(parent,'万达到中南路 · 运河、旧港与花坡');
  const surface=(label,color,options={})=>mat(label,color,{side:THREE.DoubleSide,roughness:.76,...options});
  const m={...avenue,
    stone:surface('园路浅灰石材','#c6c1b3',{surface:'pavers'}),ivory:surface('太平桥象牙白钢材','#dddcd2',{metalness:.22,roughness:.48,emissive:'#aaa08b',emissiveIntensity:.30}),
    roseGranite:surface('杨岔路广场浅红花岗石嵌带','#bba091',{surface:'pavers',emissive:'#978477',emissiveIntensity:.18}),
    led:surface('滨水步道暖白灯','#ffedcc',{emissive:'#ffdc98',emissiveIntensity:1.85}),
    steel:surface('戏水与桥栏拉丝钢','#c0cbcc',{metalness:.40,roughness:.24,emissive:'#5e6d72',emissiveIntensity:.22}),
    seaGlass:surface('宜港园区水绿色玻璃','#457a77',{metalness:.37,roughness:.26,emissive:'#376760',emissiveIntensity:.35}),
    inlay:surface('广场深灰石嵌条','#797971'),dark:surface('码头深灰钢','#40484a',{metalness:.40}),
    wood:surface('码头耐候木板','#897360',{surface:'wood'}),bed:surface('护坡乱子草根丛','#827461',{surface:'grass'}),
    blue:surface('江豚蓝色外壳','#258cc2',{metalness:.25,roughness:.35,emissive:'#176596',emissiveIntensity:.60}),
    blueLight:surface('江豚蓝色折面','#4da6d0',{metalness:.20,roughness:.34,emissive:'#2778a1',emissiveIntensity:.55}),
    belly:surface('江豚银白腹板','#c7d5d6',{metalness:.23,roughness:.39,emissive:'#88969c',emissiveIntensity:.31}),
    shop:surface('临江低楼暖色内窗','#a99878',{emissive:'#c6a376',emissiveIntensity:.78}),
    perforation:surface('江豚腹板圆孔','#55696f'),poolBed:surface('戏水池浅碧色水面','#8fbfc1',
      {metalness:.21,roughness:.23,emissive:'#577f82',emissiveIntensity:.36}),
    waterCurtain:surface('江豚尾部水帘','#acdae0',{transparent:true,opacity:.31,depthWrite:false,emissive:'#739eac',emissiveIntensity:.33}),
    foam:surface('水帘溅水','#d1ded9',{roughness:.31})};
  const p=data.parkPaths;
  path(node,m.paving,p[1464359030].filter(([x])=>x>=3860),4.2);
  path(node,m.paving,p[1392915376],4.5);path(node,m.paving,p[1392915375],4.2);
  for(const id of [1392915377,1392915378,1392915384,1392915374,1392915369])path(node,m.stone,p[id],id===1392915384?3.6:2.55);
  path(node,m.paving,[[5599.1,-753.4],[5640,-758],[5744,-761],[5830,-764],[5898,-767.2],[5950,-769]],4.1);
  wandaGarden(node,m);canal(node,m);const waterTime=buildPlayground(node,m);
  quay(node,m);grovePlazas(node,m);const heads=muhlyAndSteps(node,m);parkLights(node,m);
  const wash=bankLighting(node,m);
  batchStatic(node,260);
  const playLight=new THREE.SpotLight('#fae8c5',398,43,.80,.90,2);
  playLight.position.set(4725,18.4,-765);playLight.target.position.set(4720,12.8,-779);
  node.add(playLight,playLight.target);
  fixLocalTransforms(node);
  return (distance,dusk,time,aerial)=>{
    node.visible=aerial||(distance>reachStart-850&&distance<reachEnd+1100);
    m.led.emissiveIntensity=1.85-1.51*dusk;m.ivory.emissiveIntensity=.30-.22*dusk;
    heads.emissiveIntensity=.48-.39*dusk;wash.opacity=.47-.43*dusk;
    m.shop.emissiveIntensity=.78-.58*dusk;waterTime.value=time;
    playLight.intensity=398*(1-.90*dusk);playLight.visible=aerial||Math.abs(distance-7906)<350;
  };
}
