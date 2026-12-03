import {BufferGeometry, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, MathUtils, Path, PlaneGeometry, Shape} from 'three';
import {beam, box, grid, group, mesh, texture} from './geometry.js';

function crown(node,m,top) {
  // Four pendant openings and the smaller reverse openings share an arched
  // lower chord. Both sides of the casting remain visible from the river.
  const half=14.55,bay=half/2,edge=x=>-14.6-6.7*(x/half)**2;
  const face=new Shape();
  face.moveTo(-half,0).lineTo(half,0).lineTo(half,edge(half));
  face.quadraticCurveTo(0,-7.9,-half,edge(-half)).closePath();
  for(let i=0;i<4;i++) {
    const x=-half+(i+.5)*bay,tip=edge(x)+1.62;
    const hole=new Path().moveTo(x,-1.85);
    hole.bezierCurveTo(x-bay*.17,-3.10,x-bay*.41,-4.50,x-bay*.40,-6.45);
    hole.bezierCurveTo(x-bay*.38,-8.50,x-bay*.10,tip+1.55,x,tip);
    hole.bezierCurveTo(x+bay*.10,tip+1.55,x+bay*.38,-8.5,x+bay*.40,-6.45);
    hole.bezierCurveTo(x+bay*.41,-4.5,x+bay*.17,-3.10,x,-1.85).closePath();
    face.holes.push(hole);
  }
  for(const i of [-2,-1,0,1,2]) {
    const x=i*bay,left=Math.max(x-bay*.31,-half+.28),right=Math.min(x+bay*.31,half-.28);
    const middle=MathUtils.clamp(x,left+.13,right-.13);
    const lower=new Path().moveTo(left,edge(left)+1.04);
    lower.lineTo(right,edge(right)+1.04).quadraticCurveTo(middle+.42,-10.6,middle,-7.75)
      .quadraticCurveTo(middle-.40,-10.6,left,edge(left)+1.04).closePath();
    face.holes.push(lower);
    if(Math.abs(i)===2)continue;
    const upper=new Path().moveTo(x-bay*.35,-.50);
    upper.lineTo(x+bay*.35,-.50).lineTo(x,-3.82).closePath();
    face.holes.push(upper);
  }
  const casting=new ExtrudeGeometry(face,{depth:3.30,bevelEnabled:true,
    bevelSegments:1,bevelSize:.10,bevelThickness:.10,curveSegments:10});
  mesh(node,casting,m.flower,0,top-8.1,-1.65);
  box(node,m.lily,0,top-5.40,0,half*2+1.5,5.65,5.85);
  box(node,m.petals,0,top-2.64,0,half*2+1.65,.31,6.08);
  for(const side of [-1,1]) {
    const name=mesh(node,new PlaneGeometry(24.0,3.28),m.bridgeName,0,top-5.32,side*2.96);
    if(side<0)name.rotation.y=Math.PI;
  }
}

function pylon(node,m,side,height,top,width) {
  const centre=y=>side*MathUtils.lerp(width*.67,width*.51,y/top);
  const rim=[[-1,-.77],[-1,.77],[-.73,1],[.73,1],[1,.77],[1,-.77],[.73,-1],[-.73,-1]];
  const profiles=[[-1.4,4.55,5.75],[height-8.0,4.24,5.1],[height-7.3,3.94,4.74],
    [height+1.5,3.82,4.56],[top-9.4,3.04,3.75],[top-.30,2.91,3.58]];
  for(let j=1;j<profiles.length;j++) {
    const [low,high]=[profiles[j-1],profiles[j]];
    const material=j<=2?m.socket:m.lily;
    for(let i=0;i<rim.length;i++) {
      const a=rim[i],b=rim[(i+1)%rim.length];
      grid(node,material,1,1,(u,v)=>{
        const y=MathUtils.lerp(low[0],high[0],v);
        return [centre(y)+MathUtils.lerp(low[1],high[1],v)*MathUtils.lerp(a[0],b[0],u),
          y,MathUtils.lerp(low[2],high[2],v)*MathUtils.lerp(a[1],b[1],u)];
      },{texture:(_,u,v)=>[u*1.6,v*(high[0]-low[0])*.13]});
    }
    if(j<3)continue;
    for(const front of [-1,1])for(const lateral of [-.60,.60]) {
      const rib=p=>[centre(p[0])+lateral*p[1],p[0],front*(p[2]+.07)];
      beam(node,m.petals,rib(low),rib(high),.37,.26);
    }
  }
  box(node,m.lily,centre(top),top-.19,0,5.86,1.08,7.12);
  box(node,m.petals,centre(top),top+.45,0,5.39,.26,6.65);
}

export function wujiaMaterials(mat) {
  const letters=texture(768,104,(ctx,w,h)=>{
    ctx.fillStyle='#963c26';ctx.font='bold 76px KaiTi, STKaiti, SimSun, serif';
    ctx.textAlign='center';ctx.textBaseline='middle';
    [...'伍家岗长江大桥'].forEach((character,i)=>ctx.fillText(character,(i+.5)*w/7,h*.53));
  });
  return {
    socket:mat('伍家岗索塔浅灰混凝土柱座','#b9b6a8',{surface:'concrete',emissive:'#bfac8b',emissiveIntensity:.21}),
    flower:mat('伍家岗百合花冠橙金钢面','#d89b51',{roughness:.66,metalness:.16,emissive:'#eda956',emissiveIntensity:.85}),
    petals:mat('伍家岗塔柱成对的浅橙装饰条','#dfa958',{roughness:.79,emissive:'#f1ba68',emissiveIntensity:.61}),
    bridgeName:mat('伍家岗桥名红字','#e3c1a9',{map:letters,transparent:true,alphaTest:.20,
      emissive:'#a65a32',emissiveMap:letters,emissiveIntensity:.27}),
    stripe:mat('伍家岗桥面车道白线','#d6d5c8',{emissive:'#c8c2ae',emissiveIntensity:.16,side:DoubleSide}),
    median:mat('伍家岗桥中央窄植带','#555f40',{roughness:.94}),
  };
}

export function buildWujiaTower(parent,m,axis,s,height,top,width) {
  const node=group(parent,'伍家岗桥 · 百合水纹塔冠'),p=axis(s,0),q=axis(s,0,1);
  node.position.set(...p);
  node.rotation.y=-Math.atan2(q[2]-p[2],q[0]-p[0]);
  for(const side of [-1,1])pylon(node,m,side,height,top,width);
  box(node,m.socket,0,height-3.45,0,width*1.30,5.1,7.0);
  crown(node,m,top);
}

export function wujiaRoadMarkings(node,m,axis,length,height) {
  const surface=height+1.32;
  const vertices=Math.ceil(length/20);
  const positions=[],uvs=[],indices=[];
  const strip=(offset,width,material,y=surface)=>grid(node,material,vertices,1,
    (u,v)=>axis(u*length,y,offset+width*(.5-v)));
  for(const sign of [-1,1]) {
    strip(sign*.83,.16,m.stripe);
    strip(sign*12.17,.17,m.stripe);
    for(const lane of [4.60,8.30]) {
      for(let s=0;s<length-4.5;s+=12) {
        const start=positions.length/3;
        for(const [u,v] of [[0,0],[1,0],[0,1],[1,1]]) {
          positions.push(...axis(s+u*4.5,surface,sign*lane+.145*(.5-v)));
          uvs.push(u,v);
        }
        indices.push(start,start+1,start+2,start+1,start+3,start+2);
      }
    }
    // Raised concrete edging contains the continuous narrow planted median.
    grid(node,m.rail,vertices,1,(u,v)=>axis(u*length,surface+.40*v,sign*.59));
  }
  strip(0,1.18,m.median,surface+.40);
  const dashes=new BufferGeometry();
  dashes.setAttribute('position',new Float32BufferAttribute(positions,3));
  dashes.setAttribute('uv',new Float32BufferAttribute(uvs,2));
  dashes.setIndex(indices);
  dashes.computeVertexNormals();
  mesh(node,dashes,m.stripe);
}
