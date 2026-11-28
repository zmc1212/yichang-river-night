import * as THREE from 'three';
import { batchStatic, beam, box, cylinder, group, instances, mesh, randomFrom, texture } from './geometry.js';
import map from './map.json';

const left = map.north[0][0];
const step = map.north[1][0] - left;
const max = map.north.at(-1)[0];

function bank(line, x) {
  const sample = (THREE.MathUtils.clamp(x, left, max - .001) - left) / step;
  const index = Math.floor(sample);
  return THREE.MathUtils.lerp(line[index][1], line[index + 1][1], sample - index);
}

export const north = x => bank(map.north, x);
export const south = x => bank(map.south, x);
export const park = x => north(x) - 50 - 21 * Math.exp(-Math.pow(x/220, 2));
export const pathY = 9.32;
export const road = x => park(x) - 40 - 23 * Math.exp(-Math.pow(x/185, 2));

function strip(parent, material, first, last, sample, stride = 8) {
  const positions = [], uv = [], indices = [];
  const count = Math.ceil((last - first) / stride);
  for (let i = 0; i <= count; i++) {
    const x = first + (last - first) * i / count;
    const [a,b] = sample(x);
    positions.push(x, a[0], a[1], x, b[0], b[1]);
    uv.push(x / 3.5, 0, x / 3.5, Math.hypot(a[0] - b[0], a[1] - b[1]) / 3.5);
    if (i) {
      const n = i * 2;
      indices.push(n-2, n-1, n, n-1, n+1, n);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return mesh(parent, g, material);
}

function hill(x, z) {
  const setback = z-south(x);
  const crest = 152 * Math.exp(-Math.pow((x-1840)/620,2))
    + 111*Math.exp(-Math.pow((x-2780)/490,2)) + 50*Math.exp(-Math.pow((x-800)/420,2));
  const nearer = crest * Math.exp(-Math.pow((setback-325)/228,2)) * Math.min(1, Math.max(0,setback)/110);
  const layered = Math.min(1, Math.max(0,setback)/800) * (86 + 26*Math.sin(x*.005+z*.0019) + 15*Math.cos(x*.014-z*.006));
  const texture = Math.min(1, Math.max(0,setback)/130) * (5*Math.sin(x*.046+z*.019) + 3*Math.sin(z*.051));
  return -.4 + nearer + layered + texture;
}

function makeTerrain(parent, mat) {
  const land = group(parent, '磨基山及江南坡地');
  const geometry = new THREE.PlaneGeometry(1,1,190,62);
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  for (let i=0; i<positions.count; i++) {
    const x = -1750+(positions.getX(i)+.5)*6810;
    const z = south(x)+2+(.5-positions.getY(i))*2200;
    const y = hill(x,z);
    positions.setXYZ(i,x,y,z);
    const variation = .70 + .18*Math.sin(x*.021+z*.062)+.09*Math.cos(x*.031-z*.12);
    colors.set([variation*.84,variation,variation*.93],i*3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const slope=new THREE.MeshLambertMaterial({color:'#314840', vertexColors:true,side:THREE.DoubleSide});
  slope.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 hillside;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nhillside=position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 hillside;')
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        vec2 p=hillside.xz;
        float hillGlow=exp(-dot((p-vec2(1760.,980.))/vec2(248.,154.),(p-vec2(1760.,980.))/vec2(248.,154.)));
        float second=exp(-dot((p-vec2(1985.,895.))/vec2(201.,110.),(p-vec2(1985.,895.))/vec2(201.,110.)));
        float ripple=pow(.61+.39*sin(p.x*.032+p.y*.021+sin(p.y*.046)),3.0);
        float seams=.61+.39*sin(p.y*.137+p.x*.151);
        totalEmissiveRadiance+=hillGlow*ripple*seams*vec3(.017,.050,.044)
          +second*(.44+.56*ripple)*vec3(.009,.025,.044);
      `);
  };
  mesh(land, geometry, slope);
  strip(land, mat('江南浅滩','#464640',{surface:'rock',side:THREE.DoubleSide}), left, max,
    x => [[-.48,south(x)-2],[Math.max(1.15,hill(x,south(x)+28)),south(x)+28]],16);

  // Amber and teal hillside illumination is concentrated in small patches.
  const pools = [];
  const random = randomFrom(217);
  for (let i=0; i<120; i++) {
    const x = 1000 + random()*1940, z = south(x) + 36 + random()*490;
    if (Math.sin(x*.012+z*.07)<-.1) continue;
    pools.push({pos:[x,hill(x,z)+.2,z],scale:[.48,.39,.48],
      color:new THREE.Color(i%6 === 0?'#c6ad84':i%3 === 0?'#5e9c97':'#285661').multiplyScalar(.85+random()*2.3)});
  }
  instances(land,new THREE.SphereGeometry(1,6,4),new THREE.MeshBasicMaterial({color:'#ffffff'}),pools);

  const hillsides=new THREE.BufferGeometry();
  const ridge=[], triangles=[];
  for(let i=0;i<=130;i++) {
    const x=-8200+i*155;
    const height=118+43*Math.sin(x*.0017+.38)+24*Math.sin(x*.0041+2.1)+15*Math.cos(x*.0083);
    const z=-2800-0.16*x+250*Math.sin(x*.00132+.7);
    ridge.push(x,0,z+400,x,height,z,x,0,z-620);
    if(i){
      const j=i*3;
      triangles.push(j-3,j,j-2,j-2,j,j+1,j-2,j+1,j-1,j-1,j+1,j+2);
    }
  }
  hillsides.setAttribute('position',new THREE.Float32BufferAttribute(ridge,3));
  hillsides.setIndex(triangles);
  hillsides.computeVertexNormals();
  mesh(land,hillsides,mat('城区背后的远山','#364451',{side:THREE.DoubleSide}));
}

function foliage(parent) {
  const rnd = randomFrom(73);
  const leaves = [], fringe = [], trunks = [];
  const palette = ['#223a26','#354427','#435030','#27382f','#53604a','#515437','#314236'];
  function tree(x,z,ground,size,lit) {
    const height = size*(.88+rnd()*.32);
    const drift = (rnd()-.5)*.76;
    trunks.push({pos:[x,ground+height*.33,z],scale:[height*.032,height*.66,height*.030],rotation:[drift*.17,0,drift*.24]});
    for (let k=0;k<(size>5?20:12);k++) {
      const angle = rnd()*Math.PI*2, r = rnd()*height*.34, spread = height*(.108+rnd()*.12);
      const tint = new THREE.Color(palette[Math.floor(rnd()*palette.length)]);
      if (lit) tint.lerp(new THREE.Color('#8c844b'),rnd()*.24);
      leaves.push({
        pos:[x+Math.cos(angle)*r,ground+height*.65+rnd()*height*.37,z+Math.sin(angle)*r],
        scale:[spread*(.85+rnd()*.40),spread*(.90+rnd()*.48),spread*(.88+rnd()*.40)],
        rotation:[rnd(),angle,rnd()],color:tint,
      });
      if (Math.abs(x)<265 || (x>2300 && x<2780)) {
        const leafTint = new THREE.Color('#c6c3a8').lerp(tint,.28);
        for(const turn of [angle,angle+Math.PI*.49]) fringe.push({
          pos:[x+Math.cos(angle)*r,ground+height*.73+(k%6)*height*.054,z+Math.sin(angle)*r],
          scale:[spread*3.2,spread*2.75,1],
          rotation:[(rnd()-.5)*.87,turn,(rnd()-.5)*.61],
          color:leafTint,
        });
      }
    }
  }
  for (let x=left+25;x<max-30;x+=6.2+11*rnd()) {
    const z=park(x)-12-rnd()*18;
    if (x<-33 || x>26) tree(x,z,pathY-.08,4.1+rnd()*6.2,x>-75 && x<75);
    if (rnd()>.20 && (x<-30 || x>48)) tree(x+3.4,park(x)-36-rnd()*12,pathY,3.5+rnd()*7.2,rnd()>.8);
    if (rnd()>.45) tree(x,park(x)+11+rnd()*24,4.2,2.7+rnd()*4.7,false);
  }
  for (let i=0;i<1250;i++) {
    const x=-1310+rnd()*6180, z=south(x)+22+rnd()*1050;
    tree(x,z,hill(x,z)-.6,3.2+rnd()*6.4,i%8===0);
  }
  const crown = new THREE.IcosahedronGeometry(1,1);
  const positions = crown.attributes.position;
  for (let i=0;i<positions.count;i++) {
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const shape=1+.32*Math.sin(x*9.1+z*10.5+y*20.5)*Math.cos(z*17+y*5);
    positions.setXYZ(i,x*shape,y*shape,z*shape);
  }
  const normals=crown.getAttribute('normal');
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i), y=positions.getY(i), z=positions.getZ(i);
    const length=Math.hypot(x,y,z);
    normals.setXYZ(i,x/length,y/length,z/length);
  }
  instances(parent,crown,new THREE.MeshLambertMaterial({color:'#ffffff'}),leaves);
  const foliageMap=texture(256,256,(ctx,w,h)=>{
    const rand=randomFrom(89);
    for(let i=0;i<670;i++){
      const a=rand()*Math.PI*2, r=Math.pow(rand(),.55);
      const x=w*.5+Math.cos(a)*r*(w*.47), y=h*.50+Math.sin(a)*r*(h*.45);
      const width=2+rand()*8, height=1.0+rand()*4.2;
      const colors=['#374e30','#51683b','#5d7242','#293e2d','#6a7650','#4d623c','#87906b'];
      ctx.fillStyle=colors[i%colors.length];
      ctx.beginPath();
      ctx.ellipse(x,y,width,height,rand()*Math.PI,0,Math.PI*2);
      ctx.fill();
    }
  });
  instances(parent,new THREE.PlaneGeometry(1,1),new THREE.MeshLambertMaterial({
    color:'#ffffff',map:foliageMap,alphaTest:.44,side:THREE.DoubleSide,
  }),fringe);
  instances(parent,new THREE.CylinderGeometry(.46,1,1,7),new THREE.MeshLambertMaterial({color:'#423731'}),trunks);
}

function facadeAtlas(variant) {
  const rnd = randomFrom(931+variant*983);
  const w = 512, h = 768, pitchX = 64, pitchY = 48;
  const base = ['#404b55','#595147','#3d4750','#4a5354','#4d545e','#5c554c','#364450'][variant];
  const wall = document.createElement('canvas');
  const lights = document.createElement('canvas');
  wall.width = lights.width = w;
  wall.height = lights.height = h;
  const c = wall.getContext('2d'), l = lights.getContext('2d');
  c.fillStyle = base;
  c.fillRect(0,0,w,h);
  l.fillStyle = '#000';
  l.fillRect(0,0,w,h);
  for (let i=0;i<17500;i++) {
    c.fillStyle = i%2 ? 'rgba(190,180,171,.073)' : 'rgba(14,21,27,.078)';
    c.fillRect(rnd()*w,rnd()*h,.65+rnd()*2.7,1+rnd()*5.1);
  }
  for (let floor=0;floor<16;floor++) {
    const y = floor*pitchY;
    c.fillStyle = 'rgba(13,21,32,.64)';
    c.fillRect(0,y+38,w,3.8);
    c.fillStyle = 'rgba(214,210,204,.20)';
    c.fillRect(0,y+41.8,w,2.1);
    for (let bay=0;bay<8;bay++) {
      const x=bay*pitchX;
      const on=rnd()<(.33+variant*.03);
      const lit=['#ffc680','#eac7a2','#ffd9a9','#a9c9d6','#ffac65','#ffffe2','#95b4d0'][Math.floor(rnd()*7)];
      const wide=variant===6 || variant===3;
      c.fillStyle = 'rgba(133,145,154,.23)';
      c.fillRect(x+1,y,2.5,pitchY);
      c.fillStyle = 'rgba(12,18,31,.31)';
      c.fillRect(x+4,y,.9,pitchY);
      c.fillStyle='#252b36';
      c.fillRect(x+8,y+3,wide?50:49,34);
      c.fillStyle=on ? '#89755b' : ['#172534','#2c3641','#263444'][bay%3];
      c.fillRect(x+12,y+7,wide?44:38,26);
      if (on) {
        l.fillStyle=lit;
        l.globalAlpha=.28+rnd()*.72;
        l.fillRect(x+12,y+7,wide?44:38,26);
        l.globalAlpha=1;
        l.fillStyle=variant%2?'#8b7158':'#746352';
        l.fillRect(x+13+(rnd()>.5?25:0),y+7,10+rnd()*8,25);
        l.fillStyle='#1c2329';
        l.fillRect(x+28,y+7,2,28);
        l.fillRect(x+10,y+28,48,1.5);
      }
      c.fillStyle='rgba(9,17,27,.76)';
      c.fillRect(x+27,y+6,2,30);
      c.fillRect(x+11,y+26,44,1.5);
      if (variant%3!==0) {
        c.fillStyle='rgba(180,178,168,.27)';
        c.fillRect(x+7,y+36,50,2.8);
        c.fillStyle='rgba(12,20,30,.45)';
        c.fillRect(x+5,y+28,2,11);
        c.fillRect(x+55,y+28,1.5,11);
      }
    }
  }
  function mapFor(canvas) {
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace=THREE.SRGBColorSpace;
    result.wrapS=result.wrapT=THREE.RepeatWrapping;
    result.anisotropy=8;
    return result;
  }
  return new THREE.MeshStandardMaterial({
    map:mapFor(wall),emissiveMap:mapFor(lights),emissive:'#e5d6c9',emissiveIntensity:.86,
    color:'#dedbe0',roughness:.79,side:THREE.DoubleSide,
  });
}

function facade(parent, material, roofMaterial, footprint, height, floor, variant) {
  const positions=[], uv=[], indices=[];
  let offset = variant * .169;
  for (let i=0;i<footprint.length;i++) {
    const [x,z]=footprint[i], [a,b]=footprint[(i+1)%footprint.length];
    const start=positions.length/3, end=offset+Math.hypot(a-x,b-z)/(variant===6?24:32);
    positions.push(x,floor,z,a,floor,b,a,floor+height,b,x,floor+height,z);
    uv.push(offset,.04,end,.04,end,.04+height/51.2,offset,.04+height/51.2);
    indices.push(start,start+1,start+2,start,start+2,start+3);
    offset=end;
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  mesh(parent,geo,material);
  const shape = new THREE.Shape(footprint.map(([x,z])=>new THREE.Vector2(x,-z)));
  const lid = new THREE.ShapeGeometry(shape);
  lid.rotateX(-Math.PI/2);
  mesh(parent,lid,roofMaterial,0,floor+height,0);
}

function skyline(parent, mat) {
  const city=group(parent,'沿江大道与层叠街区');
  const walls=Array.from({length:7},(_,i)=>facadeAtlas(i));
  const cap=mat('城市屋面','#363843',{side:THREE.DoubleSide});
  const crown=['#ffc17b','#a8d3f7','#d4a774'].map(color=>mat(color,color,{emissive:color,emissiveIntensity:1.35}));
  const rnd=randomFrom(30);
  const roofs=[];

  for (const [footprint,height,variant] of map.buildings) {
    const x=footprint.reduce((sum,p)=>sum+p[0],0)/footprint.length;
    const z=footprint.reduce((sum,p)=>sum+p[1],0)/footprint.length;
    if (x>-70 && x<155 && z>-158 && z<-52 && height>38) continue;
    const floor=pathY+.016*Math.max(0,north(x)-z-210);
    facade(city,walls[variant],cap,footprint,height,floor,variant);
    if(height>33 && rnd()>.54) {
      roofs.push({pos:[x,floor+height+1.12,z],scale:[4+rnd()*6,1.9,4+rnd()*7]});
      if (rnd()>.38) for (let i=0;i<footprint.length;i++) {
        const [xx,zz]=footprint[i], [a,b]=footprint[(i+1)%footprint.length];
        if (Math.hypot(xx-a,zz-b)>7) beam(city,crown[variant%3],[xx,floor+height+.02,zz],[a,floor+height+.02,b],.17,.24);
      }
    }
  }

  // The close skyline deliberately keeps the pavilion readable against its
  // blue, concave-crowned glass neighbour and warmer apartment slabs.
  const fronts=[
    [-146,-144,34,30,88,4],[-99,-119,29,24,116,0],[-58,-142,34,27,97,4],
    [28,-106,33,27,93,6],[77,-126,30,29,122,1],[133,-117,35,26,99,5],
    [169,-116,24,23,74,2],[221,-84,32,26,85,0],[296,-106,28,27,111,4],
    [358,-97,27,31,104,2],[420,-119,33,25,81,1],
  ];
  for (const [x,z,w,d,h,variant] of fronts) {
    const yaw=-.22+.46*rnd(), cos=Math.cos(yaw), sin=Math.sin(yaw);
    const corner=(xx,zz)=>[x+xx*cos+zz*sin,z-xx*sin+zz*cos];
    const ring=[corner(-w/2,-d/2),corner(w/2,-d/2),corner(w/2,d/2),corner(-w/2,d/2)];
    facade(city,walls[variant],cap,ring,h,pathY,variant);
    if (variant===6) {
      const ice = mat('玻璃幕墙竖向媒体灯','#6da4d1',{emissive:'#3782c6',emissiveIntensity:1.22});
      for(let i=0;i<=18;i++){
        const u=i/18;
        const [xx,zz]=corner((u-.5)*w,d/2+.12);
        const top=pathY+h-3.4+6.8*Math.pow((u-.5)*2,2);
        beam(city,ice,[xx,pathY+6.,zz],[xx+(u-.5)*1.0,top,zz],.115,.17);
      }
      box(city,cap,x,pathY+h+.42,z,10,.9,15);
      continue;
    }
    for(let i=0;i<4;i++){
      const a=ring[i],b=ring[(i+1)%4];
      beam(city,crown[variant%3],[a[0],pathY+h+.20,a[1]],[b[0],pathY+h+.20,b[1]],.31,.49);
      if(variant===4 || variant===1) for(let j=1;j<3;j++){
        const y=pathY+h-j*3.4;
        beam(city,crown[variant%3],[a[0],y,a[1]],[b[0],y,b[1]],.13,.20);
      }
    }
    box(city,cap,x,pathY+h+1.3,z,w*.62,2.6,d*.42).rotation.y=yaw;
  }
  instances(city,new THREE.BoxGeometry(),cap,roofs);
  batchStatic(city);
}

function waterfront(parent, mat) {
  const shore=group(parent,'滨江公园防洪岸线和沿江大道');
  const stone=mat('江岸护坡石','#766759',{surface:'revetment',side:THREE.DoubleSide});
  const gravel=mat('季节性露滩','#6b6559',{surface:'rock',side:THREE.DoubleSide});
  const walk=mat('江滩步道花岗岩','#9e9280',{surface:'tile',side:THREE.DoubleSide});
  const parkStone=mat('滨江广场','#938775',{surface:'tile',side:THREE.DoubleSide});
  const parkGround=mat('沿江公园地被','#303b2c',{surface:'rock',side:THREE.DoubleSide});
  const asphalt=mat('沿江大道沥青','#292f37',{surface:'rock',side:THREE.DoubleSide});
  const rail=mat('栏杆铁件','#494845',{metalness:.25});
  const rim=mat('沿江扶手暖光','#a28669',{emissive:'#ad6933',emissiveIntensity:.38});
  const warm=mat('滨江路灯','#fff1cf',{emissive:'#ffb76f',emissiveIntensity:3.4});
  const led=mat('步道侧光','#edb777',{emissive:'#ff8f35',emissiveIntensity:1.4});

  strip(shore,gravel,left,max,x=>[[-.7,north(x)+1],[1.6,north(x)-7]]);
  strip(shore,walk,left,max,x=>[[1.60,north(x)-7],[1.64,north(x)-12.4]]);
  strip(shore,stone,left,max,x=>[[1.64,north(x)-12.4],[pathY-.13,park(x)+5]]);
  strip(shore,parkStone,left,max,x=>[[pathY-.13,park(x)+5],[pathY-.12,park(x)-7]]);
  strip(shore,parkGround,left,max,x=>[[pathY-.13,park(x)-7],[pathY-.16,road(x)+13]]);
  strip(shore,asphalt,left,max,x=>[[pathY-.17,road(x)+12.9],[pathY-.16,road(x)-13.2]]);
  strip(shore,parkStone,left,max,x=>[[pathY-.13,road(x)-13],[pathY-.14,road(x)-18]]);
  strip(shore,parkGround,left,max,x=>[[pathY-.16,road(x)-18],[pathY-.37,-3900]],20);
  const poles=[], lamps=[], markers=[], balusters=[];
  const glowMap=texture(96,96,(c,w,h)=>{
    const glow=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    glow.addColorStop(0,'rgba(255,194,115,.85)');
    glow.addColorStop(.26,'rgba(246,157,72,.46)');
    glow.addColorStop(.70,'rgba(231,112,39,.11)');
    glow.addColorStop(1,'rgba(225,101,23,0)');
    c.fillStyle=glow;
    c.fillRect(0,0,w,h);
  });
  const glowMaterial=new THREE.MeshBasicMaterial({map:glowMap,transparent:true,opacity:.34,
    depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  const glowGeometry=new THREE.PlaneGeometry(1,1);
  const glowInstances=[];
  for(let x=left+9;x<max-10;x+=4.0){
    const z=park(x)+4.25;
    balusters.push({pos:[x,pathY+.44,z],scale:[.10,1.08,.10]});
    if (Math.round((x-left-9)/4)%2===0) {
      beam(shore,rim,[x,pathY+.97,z],[x+8,pathY+.97,park(x+8)+4.25],.055,.07);
      beam(shore,rail,[x,pathY+.27,z],[x+8,pathY+.27,park(x+8)+4.25],.040,.06);
    }
  }
  for(let x=left+15;x<max-15;x+=23.5) {
    const z=park(x)-3.9;
    poles.push({pos:[x,pathY+2.22,z],scale:[.095,4.40,.095]});
    lamps.push({pos:[x,pathY+4.45,z-.16],scale:[.19,.12,.58]});
    if(x>-170 && x<290) {
      box(shore,rail,x,pathY+.16,z,.30,.56,.30);
      beam(shore,rail,[x,pathY+3.94,z],[x,pathY+4.45,z-.43],.064);
    }
    const lane=road(x)+.27, laneNext=road(x+6)+.27;
    beam(shore,rim,[x,pathY-.121,lane],[x+6,pathY-.121,laneNext],.065,.076);
    const edge=park(x)+4.88;
    markers.push({pos:[x,pathY-.06,edge],scale:[1.1,.075,.063]});
    glowInstances.push({pos:[x,pathY+.015,z+1.4],scale:[9.2,8.2,1],rotation:[-Math.PI/2,0,0]});
  }
  instances(shore,new THREE.CylinderGeometry(.72,1,1,8),rail,poles);
  instances(shore,new THREE.BoxGeometry(),rail,balusters);
  instances(shore,new THREE.BoxGeometry(),warm,lamps);
  instances(shore,new THREE.BoxGeometry(),led,markers);
  instances(shore,glowGeometry,glowMaterial,glowInstances);
  for (const x of [-32,-23,-14,-4,6,15,24]) {
    const z=park(x)+5.55;
    const u=park(x+4)+5.55;
    beam(shore,led,[x,pathY-.045,z],[x+4,pathY-.045,u],.08,.13);
  }
  for(const x of [-75,-31,35,80,173,2330,2380,2460,2580]) {
    const z=park(x)+.55;
    const yaw=-Math.atan((park(x+1)-park(x-1))/2);
    for (const zz of [-.38,-.14,.12]) box(shore,mat('步道木椅','#644733',{surface:'wood'}),x,pathY+.43,z+zz,2.25,.09,.17).rotation.y=yaw;
    for(const xx of [-.77,.77])box(shore,rail,x+xx,pathY+.21,z,.093,.44,.59).rotation.y=yaw;
    box(shore,mat('步道木椅','#644733',{surface:'wood'}),x,pathY+.71,z-.45,2.25,.16,.10).rotation.y=yaw;
  }
  for(const x of [-132,68,2454,2653]){
    for(let j=0;j<17;j++){
      const z=park(x)+5+j*1.50;
      box(shore,parkStone,x,(pathY-.18)-j*.391-.165,z,9.3,.37,1.55);
    }
  }
  batchStatic(shore);
}

export function buildCity(root, mat) {
  makeTerrain(root, mat);
  waterfront(root, mat);
  skyline(root, mat);
  foliage(root);
}
