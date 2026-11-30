import * as THREE from 'three';
import { group, instancesByCell, randomFrom, texture } from './geometry.js';
import { mojiLightingGLSL } from './moji-lighting.js';
import { atPavilionGreenway, greenwayEdges, pavilionLookout, walkEnd, walkStart, walkZ, wharfUpperStairs } from './walk-layout.js';
import { gardenReaches, gardenZ } from './avenue-gardens.js';
import { onFriendshipLawn } from './peace-park.js';

const UP=new THREE.Vector3(0,1,0);
const TURN=Math.PI*(3-Math.sqrt(5));

function branches(start,end,radius) {
  const a=new THREE.Vector3(...start), b=new THREE.Vector3(...end);
  const direction=b.clone().sub(a);
  return {
    pos:a.lerp(b,.5).toArray(),scale:[radius,direction.length(),radius],
    quaternion:new THREE.Quaternion().setFromUnitVectors(UP,direction.normalize()),
  };
}

export function buildVegetation(parent, mat, maps, land) {
  const {left,max,south,hill,park,road,pathY,bankHeight,mojiLighting}=land;
  const parkway=group(parent,'滨江林带与细枝叶冠');
  const random=randomFrom(78192);
  const bark=mat('滨江乔木树皮','#6c5e4f',{surface:'wood',normalMap:maps.woodNormal,
    normalScale:new THREE.Vector2(.65,.65),roughness:.98});
  const leaves=new THREE.MeshStandardMaterial({
    name:'香樟、栾树与乌桕的扫描叶簇',
    map:maps.sprig,color:'#ffffff',side:THREE.DoubleSide,alphaTest:.42,
    roughness:.87,emissive:'#25342a',emissiveIntensity:.28,
  });
  const clock={value:0};
  leaves.onBeforeCompile=shader=>{
    shader.uniforms.leafClock=clock;
    Object.assign(shader.uniforms,mojiLighting);
    shader.vertexShader=shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float leafClock;\nvarying vec3 mojiLeaf;')
      .replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vec4 leaf=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          vec2 rootXZ=instanceMatrix[3].xz;
          float phase=dot(rootXZ,vec2(.13,.37));
          float gust=sin(leafClock*.98+phase)+.38*sin(leafClock*2.8+phase*1.73);
          transformed.x+=gust*.037*(position.y+.48);
          transformed.z+=gust*.062*(position.y+.52);
          leaf=instanceMatrix*vec4(transformed,1.0);
        #endif
        mojiLeaf=(modelMatrix*leaf).xyz;
      `);
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>
        varying vec3 mojiLeaf;
        ${mojiLightingGLSL}
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        vec2 lit=mojiLight(mojiLeaf);
        float leafTone=dot(diffuseColor.rgb,vec3(.24,.64,.12));
        float lightThroughLeaves=sqrt(clamp(leafTone*3.4,0.,1.));
        totalEmissiveRadiance+=mojiColor(mojiLeaf,leafTone,lit.g)*lit.r*mix(.25,.75,lightThroughLeaves);
      `);
  };
  const stems=[], limbs=[], cards=[], shadows=[];
  const tints=['#d2d5a8','#bdc79b','#c8caa5','#a9bd94','#b7c6a1','#d6bd8f'];

  function tuft(center,width,height,depth,count,tint,visible=true) {
    for(let i=0;i<count;i++) {
      const angle=i*TURN+random()*.79, level=random()*2-1;
      const reach=Math.sqrt(1-level*level)*Math.cbrt(random());
      const scale=width*(.64+random()*.64);
      const hue=tint.clone().multiplyScalar(.70+random()*.52);
      const leaf={
        pos:[center[0]+Math.cos(angle)*width*reach,center[1]+level*height,center[2]+Math.sin(angle)*depth*reach],
        scale:[scale,Math.min(scale*1.28,height*1.73),1],
        rotation:[(random()-.5)*2.23,random()*Math.PI*2,(random()-.5)*1.78],
        color:hue,
      };
      if(visible) cards.push(leaf);
    }
  }

  function tree(x,z,y,height,near,index,visible=true) {
    const kind=index%7;
    const lean=(random()-.5)*height*.11;
    const windward=(random()-.5)*height*.09;
    const crownWidth=height*(kind===0?.32:kind===3?.48:.39);
    const tint=new THREE.Color(tints[kind%tints.length]);
    const pathSide=park(x)-z;
    if(pathSide>0&&pathSide<11) tint.lerp(new THREE.Color('#f2d49c'),.22);
    const root=[x,y-.078,z];
    const fork=[x+lean*.48,y+height*.49,z+windward*.32];
    const top=[x+lean,y+height*.79,z+windward];
    const strength=height*(kind===5?.033:.026);
    if(visible) {
      stems.push(branches(root,fork,strength));
      limbs.push(branches(fork,top,strength*.56));
    }
    for(let branch=0;branch<(near?15:9);branch++) {
      const a=branch*TURN+random()*.73;
      const level=branch/(near?14:8);
      const section=Math.pow(Math.sin((.14+level*.85)*Math.PI),.65);
      const step=crownWidth*section*(.56+random()*.43);
      const shoulder=[x+lean*level,y+height*(.29+level*.40),z+windward*level];
      const end=[shoulder[0]+Math.cos(a)*step,y+height*(.47+.47*level)+(random()-.5)*height*.09,
        shoulder[2]+Math.sin(a)*step];
      const width=crownWidth*(.25+random()*.19)*(.64+.36*section);
      if(visible&&(near||branch<4)) {
        const elbow=[(shoulder[0]+end[0])*.50,shoulder[1]+(end[1]-shoulder[1])*.41,(shoulder[2]+end[2])*.50];
        limbs.push(branches(shoulder,elbow,strength*(.46-level*.24)));
        limbs.push(branches(elbow,end,strength*(.24-level*.13)));
      }
      tuft(end,width,width*(.75+.34*random()),width*(.83+.30*random()),near?22:12,tint,visible);
    }
    if(visible&&near&&pathSide>1&&pathSide<37) shadows.push({
      pos:[x+.40,y+.019,z+.30],scale:[height*.97,height*.81,1],rotation:[-Math.PI/2,0,0],
    });
  }

  let index=0;
  for(let x=left+24;x<max-27;x+=5+random()*8){
    const close=(x>-310&&x<515)||(x>2290&&x<2940);
    const upper=park(x)-12-random()*10;
    const behind=road(x)-15-random()*17;
    const path=walkZ(x);
    const openSight=(x>2247&&x<2300)||(x>2558&&x<2619)||(x>1777&&x<1848)||
      (x>1203&&x<1274)||(x>1000&&x<1133)||(x>501&&x<559)||(x>54&&x<95);
    const side=x>walkEnd-20&&x<walkStart+20&&Math.abs(upper-path)<5.1?path-8.3:upper;
    const denseCanopy=THREE.MathUtils.smoothstep(x,3750,3840)*(1-THREE.MathUtils.smoothstep(x,4130,4240));
    if((x<-30||x>29)&&!openSight&&!onFriendshipLawn(x,side))
      tree(x,side,bankHeight(x,side)-.071,(close?5.2:4.3)+random()*5.7+2.7*denseCanopy,close,index++);
    const streetTree=x+3.3;
    const hotelForecourt=streetTree>2242&&streetTree<2274;
    // Leave the paved approach and stair flight in front of Wanda Gate 1 open.
    const wandaForecourt=streetTree>3538&&streetTree<3579.3;
    if((x<-34||x>41)&&random()>.11&&!hotelForecourt)
      tree(streetTree,behind,pathY-.14,6.2+random()*6.5,close,index++,!wandaForecourt);
    if(random()>.39) {
      const z=park(x)+9+random()*8, y=bankHeight(x,z);
      const clear=wharfUpperStairs.every(([center,width])=>Math.abs(x-center)>width*.5+2.8)&&
        (x<pavilionLookout.start-3||x>pavilionLookout.end+3);
      if(close) tuft([x,y+.58,z],1.49,.72,1.14,22,new THREE.Color('#acbc91'),clear);
      else tuft([x,y+.59,z],1.67,.89,1.40,10,new THREE.Color('#a6b98a'),clear);
    }
  }
  // The lower bank uses smaller shrubs. Tree trunks start at the actual revetment or terrace height.
  for(let i=0;i<110;i++){
    const x=-225+random()*590;
    const bank=park(x)-6.8-random()*14;
    const z=atPavilionGreenway(x)?Math.min(bank,walkZ(x)+greenwayEdges.inland-2.5):bank;
    if(Math.abs(x)<22&&z>2)continue;
    tuft([x,bankHeight(x,z)+.49,z],.72+random()*1.05,.46+random()*.24,.80,16,new THREE.Color(tints[i%3]));
  }
  for(let x=-197;x<275;x+=1.94+random()*1.14){
    if(Math.abs(x)<39||Math.abs(x+132)<7||Math.abs(x-68)<8||Math.sin(x*.061)>.64)continue;
    const z=park(x)+11.7+random()*3.1;
    const r=.74+random()*.88;
    const clear=x<pavilionLookout.start-3||x>pavilionLookout.end+3;
    tuft([x,bankHeight(x,z)+.31+r*.19,z],r,.65+r*.23,r*.83,19,new THREE.Color(tints[index++%4]),clear);
  }
  for(let i=0;i<2520;i++){
    const x=-1370+random()*6240;
    const z=south(x)+18+random()*1120;
    if(Math.sin(x*.071+z*.023)*Math.cos(z*.088)<-.52)continue;
    const height=hill(x,z)-.14;
    const width=2.4+random()*3.2;
    tuft([x,height+width*.42,z],width,width*.77,width*.91,7,
      new THREE.Color(tints[i%4]).multiplyScalar(.66+random()*.46));
  }
  for(let i=0;i<670;i++){
    const x=1060+random()*1710;
    const setback=29+random()*581;
    const z=south(x)+setback;
    if(Math.sin(x*.057+setback*.082)+Math.sin(setback*.022-x*.043)<-.56)continue;
    const width=2.35+random()*3.25;
    tuft([x,hill(x,z)+width*.37,z],width,width*.75,width*.93,8,
      new THREE.Color(tints[i%4]).multiplyScalar(.61+random()*.41));
  }

  const woodland=[];
  const woodlandTints=['#75896d','#899672','#64765d','#a09b73','#7c8863'].map(color=>new THREE.Color(color));
  for(let row=0;row<50;row++)for(let col=0;col<165;col++){
    const x=1000+col*10.8+random()*9.5;
    const setback=34+row*11.2+random()*9;
    const z=south(x)+setback;
    const gaps=.58+.36*Math.sin(x*.019+z*.022)*Math.cos(z*.036);
    if(random()>gaps) continue;
    const width=6.4+random()*5.1, height=width*(.65+random()*.23);
    const rootY=hill(x,z);
    const tip=rootY+height*.46;
    const shade=woodlandTints[Math.floor(random()*woodlandTints.length)].clone().multiplyScalar(.7+random()*.42);
    const angle=random()*Math.PI;
    woodland.push({pos:[x,tip,z],scale:[width,height,1],rotation:[-.12,angle,.11],color:shade});
    woodland.push({pos:[x+.86,tip+.28,z-.83],scale:[width*.87,height*.98,1],rotation:[.18,angle+Math.PI/2,-.17],color:shade});
    woodland.push({pos:[x-.33,tip+height*.24,z+.44],scale:[width*.81,height*.79,1],
      rotation:[-.93,angle-.61,.36],color:shade});
  }
  instancesByCell(parkway,new THREE.PlaneGeometry(1,1),leaves,woodland,460);

  const paleBases=[];
  for(const [start,end] of gardenReaches) for(let x=start+25;x<end-22;x+=12.4+random()*3.5) {
    const z=gardenZ(x,road)-3.1-random()*.95,y=bankHeight(x,z);
    if(onFriendshipLawn(x,z))continue;
    const height=6.5+random()*2.4;
    tree(x,z,y,height,false,index++);
    paleBases.push({pos:[x,y+.47,z],scale:[height*.031,.95,height*.031]});
  }
  for(const wing of [-1,1]) for(let i=0;i<9;i++) {
    const x=3034+wing*(10+i*6.55),z=walkZ(x)-12.2-3*Math.sin((i+1)*.33),y=bankHeight(x,z);
    tree(x,z,y,7.9+random()*1.9,true,index++);
    paleBases.push({pos:[x,y+.50,z],scale:[.27,1.02,.27]});
  }
  instancesByCell(parkway,new THREE.CylinderGeometry(.81,1,1,8),
    mat('林荫道树干下部石灰白','#bdb9a8',{roughness:.96}),paleBases,400);
  const stemGeo=new THREE.CylinderGeometry(.48,1,1,9,1);
  const limbGeo=new THREE.CylinderGeometry(.44,1,1,6,1);
  for(const [geometry,material,items] of [[stemGeo,bark,stems],[limbGeo,bark,limbs],[new THREE.PlaneGeometry(),leaves,cards]]) {
    for(const stand of instancesByCell(parkway,geometry,material,items,400)) stand.castShadow=stand.receiveShadow=true;
  }

  const ao=texture(96,96,(ctx,w,h)=>{
    const dark=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
    dark.addColorStop(0,'rgba(7,10,8,.46)');
    dark.addColorStop(.55,'rgba(7,10,8,.28)');
    dark.addColorStop(1,'rgba(7,10,8,0)');
    ctx.fillStyle=dark;
    ctx.fillRect(0,0,w,h);
  });
  instancesByCell(parkway,new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:ao,transparent:true,
    depthWrite:false,opacity:.82,polygonOffset:true,polygonOffsetFactor:-2}),shadows,400);
  return clock;
}
