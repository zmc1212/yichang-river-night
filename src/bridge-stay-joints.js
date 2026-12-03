import * as THREE from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {instances} from './geometry.js';
import {bridgeGrainShader} from './bridge-finishes.js';
import {deckHeightAt} from './bridge-layout.js';

// Profiles run along the cable in metres. Radii are scaled to the individual
// stay. The tower photographs show the same outer housing on successive rows.
const enamel=['#d9d9cf',.11,.66], edge=['#b4b7ac',.25,.53], dark=['#363a38',.18,.77];
const steel=['#b4bec3',.77,.29], rolled=['#cbd0cd',.70,.33], zinc=['#b5a98a',.58,.42];
const up=new THREE.Vector3(0,1,0);
const rootRadius=.197;

function finish(geometry,[tint,metal,rough]) {
  const surface=geometry.index?geometry.toNonIndexed():geometry;
  surface.deleteAttribute('uv');
  const count=surface.attributes.position.count, color=new THREE.Color(tint);
  const colors=new Float32Array(count*3), properties=new Float32Array(count*2);
  for(let i=0;i<count;i++) {
    color.toArray(colors,i*3);
    properties[i*2]=metal; properties[i*2+1]=rough;
  }
  surface.setAttribute('color',new THREE.BufferAttribute(colors,3));
  surface.setAttribute('jointFinish',new THREE.BufferAttribute(properties,2));
  return surface;
}

function turned(profile,paint,segments=24) {
  return finish(new THREE.LatheGeometry(profile.map(([y,r])=>new THREE.Vector2(r,y)),segments),paint);
}

function rib(profile,angle,paint) {
  const outline=new THREE.Shape();
  profile.forEach(([y,r],i)=>i?outline.lineTo(r,y):outline.moveTo(r,y));
  outline.closePath();
  const geometry=new THREE.ExtrudeGeometry(outline,{depth:.025,bevelEnabled:false});
  geometry.translate(0,0,-.0125);
  geometry.rotateY(angle);
  return finish(geometry,paint);
}

function boredDeckFlange() {
  const rim=new THREE.Shape();
  for(let i=0;i<64;i++) {
    const angle=i*Math.PI/32, x=.314*Math.cos(angle), y=.314*Math.sin(angle);
    if(i) rim.lineTo(x,y); else rim.moveTo(x,y);
  }
  rim.closePath();
  const bore=(x,y,r)=>{
    const hole=new THREE.Path();
    hole.absarc(x,y,r,0,Math.PI*2,true);
    rim.holes.push(hole);
  };
  bore(0,0,.208);
  for(let i=0;i<8;i++) {
    const angle=Math.PI*2*i/8+Math.PI/8;
    bore(.279*Math.cos(angle),.279*Math.sin(angle),.017);
  }
  const geometry=new THREE.ExtrudeGeometry(rim,{depth:.041,bevelEnabled:false,curveSegments:8});
  const surface=finish(geometry,enamel);
  const {position,normal,color}=surface.attributes;
  const inside=new THREE.Color('#55594e');
  for(let i=0;i<position.count;i++) {
    const radius=Math.hypot(position.getX(i),position.getY(i));
    if(radius>.25&&radius<.30&&Math.abs(normal.getZ(i))<.1)
      color.setXYZ(i,inside.r,inside.g,inside.b);
  }
  surface.rotateX(-Math.PI/2);
  surface.translate(0,.398,0);
  return surface;
}

function jointGeometry(tower) {
  const base=[],detail=[];
  if(tower) {
    base.push(
      turned([[-1.48,rootRadius],[.25,rootRadius],[.57,.243],[.63,.243]],enamel),
      turned([[.55,.239],[.56,.275],[.584,.278],[.59,.251],[.604,.251],[.608,.279],[.636,.279],[.647,.246]],edge),
      turned([[.629,.246],[.70,.244],[1.09,.190],[1.15,.180],[1.17,.173],[1.17,.135]],enamel),
      turned([[1.145,.136],[1.162,.138],[1.162,.105],[1.22,.105]],dark),
      turned([[1.18,.106],[1.20,.121],[1.34,.122],[1.36,.124]],zinc),
      turned([[1.34,.121],[1.35,.139],[1.40,.139],[1.43,.114],[1.43,.096]],rolled)
    );
    // The Dianjun close-up resolves three ribs on the near side and two flange
    // edges at the seam. Eight equally spaced ribs around the shell is an
    // estimate shared by all three towers (see the photo comparison in README).
    for(let i=0;i<8;i++) {
      const angle=i*Math.PI/4;
      detail.push(rib([[.05,.193],[.15,.215],[.55,.280],[.55,.232]],angle,enamel),
        rib([[.645,.239],[.645,.281],[1.04,.221],[1.15,.183],[1.01,.187]],angle,enamel));
    }
  } else {
    // The lower white barrel intersects the median paving at the cable angle.
    base.push(
      turned([[-2.32,.216],[-.24,.216],[.29,.232],[.411,.233]],enamel),
      turned([[.391,.231],[.401,.254],[.431,.254],[.437,.233]],edge),
      turned([[.435,.229],[.47,.240],[.54,.239],[.64,.228],[.78,.194],[.90,.151],[.966,.145]],enamel),
      turned([[.958,.144],[.965,.149],[.978,.149],[.983,.146]],edge),
      turned([[.971,.144],[.992,.151],[1.05,.151],[1.07,.148],[5.13,.148],[5.17,.144]],steel,32),
      turned([[5.12,.146],[5.14,.155],[5.19,.155],[5.21,.139],[5.21,.106]],rolled),
      turned([[5.19,.107],[5.22,.111],[5.245,.107],[5.245,.097]],dark)
    );
    detail.push(boredDeckFlange());
    for(let i=0;i<6;i++) detail.push(rib([[-.31,.213],[-.22,.224],[.367,.282],[.398,.282],[.398,.223]],i*Math.PI/3,enamel));
    for(const y of [1.55,3.38]) detail.push(turned([[y,.147],[y+.005,.152],[y+.019,.152],[y+.025,.147]],rolled,32));
  }
  const distant=tower?[
    turned([[-1.48,rootRadius],[.52,.240],[.57,.272],[.64,.272],[1.16,.17]],enamel,10),
    turned([[1.15,.15],[1.27,.12],[1.41,.12],[1.43,.097]],zinc,10),
  ]:[
    turned([[-2.32,.216],[.38,.228],[.40,.307],[.44,.307],[.45,.235],[.64,.228],[.97,.145]],enamel,12),
    turned([[.97,.148],[5.16,.148],[5.22,.10]],steel,12),
  ];
  return {near:mergeVertices(mergeGeometries([...base,...detail])),far:mergeVertices(mergeGeometries(distant))};
}

function jointMaterial(night,violetWash) {
  const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1});
  material.onBeforeCompile=shader=>{
    shader.uniforms.jointNight=night;
    shader.uniforms.violetWash=violetWash;
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec2 jointFinish;
        varying vec2 vFinish;
        varying vec3 vJointPoint;
        varying float pavementHeight;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vFinish=jointFinish; vJointPoint=position;
        pavementHeight=instanceMatrix[1].y>0.? .489+(mat3(instanceMatrix)*position).y : 8.;`);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        uniform float jointNight, violetWash;
        varying vec2 vFinish;
        varying vec3 vJointPoint;
        varying float pavementHeight;
        ${bridgeGrainShader}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=vFinish.y;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vFinish.x;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        vec3 ray=reflect(-normalize(vViewPosition),normal);
        float sky=dot(ray,viewMatrix[1].xyz);
        float metal=smoothstep(.52,.75,vFinish.x);
        float close=1.-smoothstep(14.,70.,1./gl_FragCoord.w);
        if(close>.0) {
          vec2 surface=vec2(vJointPoint.x+.59*vJointPoint.z,vJointPoint.y);
          float grain=bridgeGrain(surface*vec2(35.,12.));
          float dust=(1.-smoothstep(.01,.27,pavementHeight))*(.28+.12*grain);
          diffuseColor.rgb*=1.+close*((grain-.5)*.066-dust);
        }
        // Broad sky and darker bank reflections describe the rolled steel even at dusk.
        vec3 reflectedSky=mix(vec3(.023,.029,.032),vec3(.23,.31,.39),smoothstep(-.12,.44,sky));
        reflectedSky+=vec3(.18,.19,.18)*exp(-15.*abs(sky+.13));
        float sleeve=metal*close;
        float seam=1.-smoothstep(.003,.008+fwidth(vJointPoint.z),abs(vJointPoint.z));
        diffuseColor.rgb*=1.-.16*sleeve*seam;
        totalEmissiveRadiance+=sleeve*reflectedSky*(.69-.27*jointNight);
        totalEmissiveRadiance+=diffuseColor.rgb*jointNight*(.10+.12*max(dot(normal,viewMatrix[1].xyz),0.)
          +violetWash*vec3(.44,.24,.48));`);
  };
  return material;
}

// Trace the actual cable axis. At the fork the lowest pair passes behind the
// longitudinal face and seats against the underside of the opening.
export function towerFaceSampler(node) {
  const shell=new THREE.Mesh(node.geometry,node.material);
  const ray=new THREE.Raycaster(), hits=[];
  return ({head,foot})=>{
    ray.ray.origin.fromArray(foot).sub(node.position);
    ray.ray.direction.fromArray(head).sub(node.position).sub(ray.ray.origin).normalize();
    hits.length=0;
    ray.intersectObject(shell,false,hits);
    const hit=hits[0];
    if(!hit) throw new Error(`Stay axis misses tower at ${head.join(', ')}`);
    return {head:hit.point.add(node.position).toArray(),normal:hit.face.normal};
  };
}

export function jointPose(point,direction,radius) {
  const scale=radius/.10;
  return {pos:point,scale:[scale,1,scale],quaternion:new THREE.Quaternion().setFromUnitVectors(up,direction)};
}

function contactEllipse(point,outward,normal,radius,lift) {
  const incidence=outward.dot(normal);
  const long=outward.clone().addScaledVector(normal,-incidence).normalize();
  const wide=new THREE.Vector3().crossVectors(long,normal);
  const basis=new THREE.Matrix4().makeBasis(wide,long,normal);
  return {pos:point.addScaledVector(normal,lift).toArray(),
    scale:[radius,radius/incidence,radius],quaternion:new THREE.Quaternion().setFromRotationMatrix(basis)};
}

export function towerSeatPose(head,outward,normal,radius) {
  return contactEllipse(new THREE.Vector3(...head),outward,normal,rootRadius*radius/.10,.008);
}

function pavementContact(items) {
  const geometry=new THREE.RingGeometry(.84,1.62,32,7);
  const positions=geometry.attributes.position, colors=[];
  for(let i=0;i<positions.count;i++) {
    const radius=Math.hypot(positions.getX(i),positions.getY(i));
    const value=.39+.61*THREE.MathUtils.smoothstep(radius,.92,1.62);
    colors.push(value,value,value);
  }
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,
    blending:THREE.MultiplyBlending,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1});
  const poses=items.map(item=>{
    const [x,y,z]=item.pos;
    const slope=deckHeightAt(x+.5,z)-deckHeightAt(x-.5,z);
    const normal=new THREE.Vector3(-slope,1,.015*Math.sign(z)).normalize();
    const axis=up.clone().applyQuaternion(item.quaternion);
    const above=y-deckHeightAt(x,z)-.181;
    const centre=new THREE.Vector3(x,y,z).addScaledVector(axis,-above*normal.y/axis.dot(normal));
    return contactEllipse(centre,axis,normal,.216*item.scale[0],.005);
  });
  return {geometry,material,poses};
}

function placeJoints(parent,name,items,shapes,material,contact) {
  const buckets=new Map();
  items.forEach((item,index)=>{
    const key=Math.round(item.pos[0]/48);
    if(!buckets.has(key))buckets.set(key,[]);
    buckets.get(key).push(index);
  });
  for(const indices of buckets.values()) {
    const origin=new THREE.Vector3();
    for(const index of indices)origin.add(new THREE.Vector3(...items[index].pos));
    origin.divideScalar(indices.length);
    const local=poses=>indices.map(index=>{
      const item=poses[index];
      return {...item,pos:item.pos.map((v,i)=>v-origin.getComponent(i))};
    });
    const lod=new THREE.LOD();
    lod.name=name; lod.position.copy(origin);
    parent.add(lod);
    const near=new THREE.Group(), poses=local(items);
    instances(near,shapes.near,material,poses);
    instances(near,contact.geometry,contact.material,local(contact.poses));
    lod.addLevel(near,0);
    lod.addLevel(instances(lod,shapes.far,material,poses),85,.08);
  }
}

export function addStayJoints(parent,deckItems,towerItems,seats,night,violetWash) {
  const material=jointMaterial(night,violetWash);
  placeJoints(parent,'桥面锚头与银灰护套',deckItems,jointGeometry(false),material,pavementContact(deckItems));
  placeJoints(parent,'塔面双列索口',towerItems,jointGeometry(true),material,{
    geometry:finish(new THREE.TorusGeometry(1,.043,5,28),edge),material,poses:seats,
  });
}
