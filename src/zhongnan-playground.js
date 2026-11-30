import * as THREE from 'three';
import {beam,box,cylinder,grid,group,instances,mesh,orb,randomFrom,TAU,tube} from './geometry.js';

const lerp=THREE.MathUtils.lerp;

function ovalDeck(parent,m,x,z,rx,rz,y) {
  const point=(u,inner,dy=0)=>[(rx-inner)*Math.cos(TAU*u)+x,y+dy,(rz-inner)*Math.sin(TAU*u)+z];
  grid(parent,m.stone,72,2,(u,v)=>point(u,v*2.8));
  for(const inset of [0,2.8]){
    grid(parent,m.ivory,72,1,(u,v)=>point(u,inset,-.39*v));
    grid(parent,m.seaGlass,72,1,(u,v)=>point(u,inset,.12+.91*v));
    for(let i=0;i<48;i++) {
      const p=point(i/48,inset);
      beam(parent,m.steel,p,[p[0],y+1.08,p[2]],.052);
    }
    tube(parent,m.steel,Array.from({length:73},(_,i)=>point(i/72,inset,1.08)),.048);
  }
  for(let i=0;i<12;i++){
    const [px,,pz]=point(i/12,1.2);cylinder(parent,m.ivory,px,y*.5,pz,.20,.24,y,10);
  }
}

function porpoise(parent,m) {
  const node=group(parent,'江豚滑梯 · 蓝色分板壳、尾鳍水帘与不锈钢滑道');
  node.position.set(4723,9.61,-778);node.rotation.y=-.48;
  // Sections run tail to nose. The low, round forehead and raised flukes follow park photographs.
  const sections=[[-7.1,5.82,.50,.44],[-6.1,3.75,.80,.77],[-4.7,2.45,1.24,1.06],
    [-2.3,2.34,1.88,1.42],[.4,2.78,2.04,1.72],[2.74,3.42,1.86,1.85],
    [4.31,3.44,1.42,1.52],[5.14,3.01,.90,1.07],[5.44,2.91,.37,.49]];
  for(let i=1;i<sections.length;i++){
    const a=sections[i-1],b=sections[i];
    for(let j=0;j<14;j++){
      const angle=TAU*(j+.5)/14,belly=Math.sin(angle)<-.40;
      const surface=belly?m.belly:(i+j)%5===0?m.blueLight:m.blue;
      grid(node,surface,1,1,(u,v)=>{
        const ang=TAU*(j+v)/14;
        return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)+Math.sin(ang)*lerp(a[3],b[3],u),
          Math.cos(ang)*lerp(a[2],b[2],u)];
      });
    }
  }
  orb(node,m.blue,5.39,2.92,0,.17,.49,.36);
  const plinth=cylinder(node,m.blue,0,.51,0,1,1.09,1.12,22);plinth.scale.set(3.9,1,1.40);
  // Small panel fixings follow the upper shoulders of the shell.
  for(const [x,y,rz,ry] of sections.slice(2,-1))for(const side of [-1,1])
    orb(node,m.steel,x,y+ry*.52,side*rz*.855,.041,.041,.029);
  const holes=[];
  for(const side of [-1,1]) {
    // The two broad lobes meet at the high crotch of the tail.
    const shape=new THREE.Shape().moveTo(-6.64,side*.05)
      .quadraticCurveTo(-7.80,side*2.28,-10.3,side*3.74)
      .quadraticCurveTo(-9.51,side*1.36,-8.58,side*.33)
      .lineTo(-7.77,0).closePath();
    const fluke=new THREE.ExtrudeGeometry(shape,{depth:.32,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:1,curveSegments:6});
    fluke.rotateX(Math.PI*.5);
    const coords=fluke.attributes.position;
    for(let k=0;k<coords.count;k++)coords.setY(k,coords.getY(k)+6.19+(-6.70-coords.getX(k))*.40+Math.abs(coords.getZ(k))*.12);
    fluke.computeVertexNormals();mesh(node,fluke,m.blueLight);
    const eye=orb(node,m.dark,4.10,3.92,side*1.46,.19,.16,.06);eye.rotation.y=.30*side;
    orb(node,m.ivory,4.16,3.97,side*1.51,.052,.049,.027);
    const fin=orb(node,m.blueLight,-.05,1.77,side*1.87,1.31,.18,.59);fin.rotation.y=side*.58;
    for(let i=3;i<6;i++)for(let j=0;j<5;j++)for(let k=0;k<9;k++){
      const a=sections[i],b=sections[i+1],u=(k+.25)/9,angle=-.52-j*.105;
      const x=lerp(a[0],b[0],u),y=lerp(a[1],b[1],u)+Math.sin(angle)*lerp(a[3],b[3],u);
      const z=side*(Math.cos(angle)*lerp(a[2],b[2],u)+.012);
      holes.push({pos:[x,y,z],scale:[.044,.034,.026]});
    }
  }
  instances(node,new THREE.SphereGeometry(1,8,4),m.perforation,holes);
  const opening=new THREE.Shape().moveTo(-.84,0).lineTo(.84,0).lineTo(.84,1.18)
    .quadraticCurveTo(.83,1.79,.29,1.86).lineTo(-.33,1.86)
    .quadraticCurveTo(-.83,1.78,-.84,1.23).closePath();
  mesh(node,new THREE.ShapeGeometry(opening,10),m.dark,2.95,2.57,1.90);
  const lip=opening.getPoints(9).map(v=>[2.95+v.x,2.57+v.y,1.915]);
  tube(node,m.blueLight,lip,.052);
  const mouth=new THREE.CatmullRomCurve3([[3,2.63,1.78],[3.29,2.18,2.53],[4.13,1.01,3.61],[5.50,.43,4.35],[6.07,.38,4.71]].map(p=>new THREE.Vector3(...p)));
  const slidePoint=(u,v)=>{
    const q=mouth.getPoint(u),t=mouth.getTangent(u),len=Math.hypot(t.x,t.z);
    const across=v*2-1,half=.85-u*.14;
    return [q.x+t.z/len*across*half,q.y+.45*across**2,q.z-t.x/len*across*half];
  };
  grid(node,m.steel,28,12,slidePoint);
  for(const edge of [0,1]){
    tube(node,m.steel,Array.from({length:25},(_,j)=>slidePoint(j/24,edge)),.052);
    const rail=t=>{const p=slidePoint(.38*t,edge);p[1]+=.54*(1-t)+.08;return p;};
    tube(node,m.steel,Array.from({length:10},(_,j)=>rail(j/9)),.040);
    for(let k=0;k<5;k++)beam(node,m.steel,slidePoint(k/5*.38,edge),rail(k/5),.031);
  }
  for(let i=0;i<10;i++)box(node,m.wood,-3.70+i*.26,.16+i*.22,-2.53+i*.16,1.19,.15,.41);
  for(const side of [-1,1])beam(node,m.steel,[-3.7+side*.63,.96,-2.52],[-1.24+side*.63,3.02,-1.03],.055);
  for(const z of [-.65,.65])cylinder(node,m.steel,.1,.69,z,.11,.15,1.38);
  grid(node,m.waterCurtain,24,10,(u,v)=>{
    const z=(u-.5)*5.03,x=-7.43-.28*Math.abs(z);
    return [x+.17*(1-v)*Math.cos(u*14),.15+v*(6.13+.37*Math.abs(z)),z];
  });
  for(let i=0;i<17;i++){
    const z=(i-8)*.276,x=-7.37-.26*Math.abs(z);
    const top=6.20+.35*Math.abs(z);
    const stream=new THREE.CylinderGeometry(.016+(i%5)*.0025,.028,top-.19,4);
    mesh(node,stream,m.waterCurtain,x,top*.5+.095,z);
    if(i%3===0)orb(node,m.foam,x,.14,z,.22,.026,.14);
  }
}

function splashPool(parent,m) {
  const pool=group(parent,'戏水池、沙洲与提水螺旋');pool.position.set(4721,9.56,-778);
  const edge=(a,scale=1)=>{
    const lobe=1+.15*Math.cos(3*a-.8)+.11*Math.cos(2*a+1.7);
    return [Math.cos(a)*16.3*lobe*scale,Math.sin(a)*10.1*lobe*scale];
  };
  grid(pool,m.stone,80,8,(u,v)=>{const [x,z]=edge(u*TAU,v*1.61);return [x,-.031,z];}, {texture:([x,,z])=>[x*.31,z*.31]});
  grid(pool,m.poolBed,80,8,(u,v)=>{const [x,z]=edge(u*TAU,v);return [x,.016,z];});
  grid(pool,m.stone,80,2,(u,v)=>{const [x,z]=edge(u*TAU,1+v*.17);return [x,.08+v*.04,z];});
  for(const [x,z,rx,rz] of [[6,3,2.0,1],[-7.7,-1.6,2.3,1.3],[10,-2.5,1.4,.96]]){
    orb(pool,m.stone,x,.10,z,rx,.12,rz);
  }
  for(const [x,z,rot] of [[10,4,-.51],[13,-2,.76]]){
    const pump=group(pool,'手摇螺旋提水器');pump.position.set(x,.09,z);pump.rotation.y=rot;
    const line=u=>[-1.2+2.2*u,.25+1.16*u,0];
    beam(pump,m.steel,line(0),line(1),.19);
    grid(pump,m.steel,72,2,(u,v)=>{
      const [px,y]=line(u),a=TAU*4.25*u,r=.083+.254*v;
      return [px-.466*Math.cos(a)*r,y+.885*Math.cos(a)*r,r*Math.sin(a)];
    });
    beam(pump,m.steel,[.75,.07,0],[.75,1.23,0],.115);
    const wheel=mesh(pump,new THREE.TorusGeometry(.36,.039,6,18),m.steel,1.13,1.53,0);
    wheel.rotation.y=Math.PI/2;
  }
}

function gardenIslands(parent,m){
  const foliage=[],rnd=randomFrom(4724);
  for(const [x,z,rx,rz,h] of [[4705,-768.8,9.4,4.5,1.34],[4742,-783.8,7.9,4.2,1.17],
    [4705,-795.5,6.3,4.7,1.41],[4681,-773.8,9.6,4.9,.99],[4749,-793,5.5,3.5,.84]]){
    const mound=(u,v)=>{
      const a=u*TAU,r=v*(1+.055*Math.sin(a*3));
      return [x+Math.cos(a)*r*rx,9.51+h*(1-v*v)**1.5,z+Math.sin(a)*r*rz];
    };
    grid(parent,m.grass,48,12,mound,{texture:([x,,z])=>[x*.38,z*.38]});
    cylinder(parent,m.bark,x,12.1+h,z,.103,.16,5.2,9);
    for(let j=0;j<3;j++){
      const a=j*TAU/3+.21;
      beam(parent,m.wood,[x+1.78*Math.cos(a),9.71+h*.79,z+1.78*Math.sin(a)],[x,12.53+h,z],.083);
    }
    for(let j=0;j<9;j++){
      const a=2.4*j+rnd()*.65,r=1.5*(1-j/12);
      const tx=x+Math.cos(a)*r,ty=13.4+h+j*.19,tz=z+Math.sin(a)*r;
      beam(parent,m.bark,[x,12.40+h,z],[tx,ty,tz],.069);
      for(let k=0;k<17;k++){
        const ang=k*2.4+j*.60+rnd()*.42,s=rnd()*2-1,w=.85+rnd()*.48;
        foliage.push({pos:[tx+Math.cos(ang)*Math.sqrt(1-s*s),ty+s*.86,tz+Math.sin(ang)*Math.sqrt(1-s*s)],
          scale:[w,w,1],rotation:[rnd()-.5,ang,rnd()-.5],color:new THREE.Color().setHSL(.20+rnd()*.06,.34,.65+rnd()*.22)});
      }
    }
  }
  instances(parent,new THREE.PlaneGeometry(),m.sprigs,foliage);
}

function runningWater(m){
  const clock={value:0};
  for(const [material,curtain] of [[m.poolBed,false],[m.waterCurtain,true]]){
    material.onBeforeCompile=shader=>{
      shader.uniforms.playClock=clock;
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 splashPosition;')
        .replace('#include <project_vertex>','#include <project_vertex>\nsplashPosition=(modelMatrix*vec4(transformed,1.0)).xyz;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform float playClock;varying vec3 splashPosition;')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+(curtain?`
          float streak=sin(splashPosition.z*48.+sin(splashPosition.y*3.+playClock*5.)*.77);
          float beads=sin(splashPosition.y*34.+playClock*13.+splashPosition.z*38.);
          diffuseColor.a*=.30+.60*smoothstep(-.4,.9,streak+beads*.61);
          totalEmissiveRadiance+=vec3(.28,.39,.40)*smoothstep(.46,1.4,streak+beads*.73);
        `:`
          vec2 p=splashPosition.xz-vec2(4721.,-778.);
          float train=sin(p.x*2.2+p.y*6.5+playClock*1.93+1.7*sin(p.x*.72-p.y*.38));
          float rings=sin(10.*length(p-vec2(-5.,-2.))+playClock*-3.1);
          float crest=smoothstep(.78,.99,train*.68+.32*rings);
          totalEmissiveRadiance+=vec3(.11,.21,.22)*crest+vec3(.027,.059,.063)*(.5+.5*rings);
          diffuseColor.rgb*=.81+.12*train;
        `));
    };
    material.customProgramCacheKey=()=>curtain?'play-screen':'play-pool';
  }
  return clock;
}

export function buildPlayground(parent,m) {
  const ring=group(parent,'戏水乐园环形连廊');ring.position.set(4687,9.5,-792);
  ring.rotation.y=.27;
  const shell=cylinder(ring,m.seaGlass,0,1.93,0,1,1,3.8,56);shell.scale.set(13.5,1,8.6);
  ovalDeck(ring,m,0,0,16.8,11.7,3.92);
  const roof=cylinder(ring,m.stone,0,4.02,0,1,1,.20,54);roof.scale.set(13.7,1,8.8);
  for(let i=0;i<30;i++){
    const a=i*TAU/30;
    box(ring,m.steel,13.55*Math.cos(a),1.90,8.67*Math.sin(a),.14,3.8,.14);
  }
  splashPool(parent,m);porpoise(parent,m);gardenIslands(parent,m);
  return runningWater(m);
}
