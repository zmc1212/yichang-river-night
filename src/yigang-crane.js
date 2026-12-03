import * as THREE from 'three';
import {batchStatic, beam, box, cylinder, footprintTop, grid, group, mesh, orb, randomFrom, texture, tube} from './geometry.js';

function porpoise(crane, m, enamel) {
  const body = group(crane,'跃出龙门的折面江豚');
  body.position.set(.3,19.0,-2.05);
  body.rotation.y=-.24;
  const sections = [
    [-4.65,1.96,.08,.10],[-4.37,2.00,1.02,1.13],[-3.51,2.12,1.73,1.72],
    [-1.75,2.17,2.09,1.97],[.29,2.11,1.94,1.84],[2.39,2.08,1.44,1.35],
    [3.97,2.24,.93,.84],[5.14,2.94,.57,.61],[6.04,4.14,.36,.48],[6.48,5.16,.25,.31],
  ];
  const positions=[], colors=[], random=randomFrom(207);
  const blue=new THREE.Color('#079ddb'), underside=new THREE.Color('#b3d9d8');
  function triangle(a,b,c,belly=0) {
    const tint=blue.clone().lerp(underside,belly).multiplyScalar(.75+random()*.48);
    positions.push(...a,...b,...c);
    for (let i=0;i<3;i++) colors.push(tint.r,tint.g,tint.b);
  }
  const rings = sections.map(([z,y,rx,ry],i)=>Array.from({length:14},(_,j)=>{
    const angle=(j+.42*(i%2))*Math.PI/7;
    return [rx*Math.cos(angle),y+ry*Math.sin(angle),z];
  }));
  for (let i=1;i<rings.length;i++) for (let j=0;j<14;j++) {
    const k=(j+1)%14, a=rings[i-1], b=rings[i];
    const belly = i<7 ? .78*THREE.MathUtils.smoothstep(-Math.sin((j+.7)*Math.PI/7),.60,.95) : 0;
    triangle(a[j],a[k],b[j],belly);
    triangle(a[k],b[k],b[j],belly);
  }
  for (let j=0;j<14;j++) triangle([0,1.96,-4.67],rings[0][(j+1)%14],rings[0][j]);

  // The photographs show broad plate fins and two swept flukes, with a high,
  // narrow tail stock. Both sides have solid thickness even when seen from below.
  function fin(outline,top,bottom) {
    for (let i=0;i<outline.length;i++) {
      const a=outline[i], b=outline[(i+1)%outline.length];
      triangle(a,b,top);
      triangle(b,a,bottom,.12);
    }
  }
  for (const sign of [-1,1]) {
    fin([[1.36,1.47,-2.47],[3.13,1.39,-3.43],[5.70,1.18,-3.13],[5.15,1.22,-2.16],
      [3.44,1.37,-1.38],[1.36,1.58,-1.20]].map(([x,y,z])=>[sign*x,y,z]),
      [sign*3.08,1.85,-2.62],[sign*3.08,1.03,-2.62]);
    fin([[0,5.09,6.25],[1.04,5.34,6.01],[2.55,5.69,6.34],[3.05,6.00,6.82],
      [2.16,5.73,7.34],[.64,5.22,7.16],[0,5.13,6.85]].map(([x,y,z])=>[sign*x,y,z]),
      [sign*1.24,5.63,6.68],[sign*1.24,5.13,6.71]);
    const eye=orb(body,m.dark,sign*1.48,2.13,-3.79,.17,.17,.13);
    eye.rotation.y=sign*.47;
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  mesh(body,geometry,enamel);
}

function companion(crane, pink) {
  const rabbit=group(crane,'坐在临江梁端的陪伴兔');
  rabbit.position.set(9.15,18.88,-5.29);
  orb(rabbit,pink,0,.54,0,1.0,.72,.82);
  const torso=orb(rabbit,pink,.06,1.61,.08,.80,1.34,.65);
  torso.rotation.z=-.10;
  orb(rabbit,pink,.16,3.35,.03,1.13,1.24,.98);
  for (const side of [-1,1]) orb(rabbit,pink,.16+side*1.07,3.51,.04,.31,.56,.58);
  tube(rabbit,pink,[[-.96,3.55,0],[-.77,4.23,.05],[.18,4.62,.10],[1.03,4.23,.05],[1.25,3.55,0]],.075,8);
  orb(rabbit,pink,.67,5.93,.17,.42,1.63,.34).rotation.z=-.09;
  orb(rabbit,pink,-.44,5.30,.12,.39,1.05,.32).rotation.z=.34;
  orb(rabbit,pink,-1.03,5.95,-.01,.76,.31,.33).rotation.z=.16;
  const limbs=[
    [[.63,2.23,0],[1.40,1.27,-.16],[2.37,.32,-.66]],
    [[-.60,2.38,0],[-1.66,1.82,-.12],[-3.32,1.24,-.20]],
    [[.53,.42,0],[.78,.03,-.96],[.82,-1.2,-1.48],[.90,-12.51,-1.54]],
    [[-.54,.45,0],[-1.57,.49,-1.10],[-1.28,-.60,-1.68],[-.93,-2.26,-1.72]],
  ];
  for (const [i,points] of limbs.entries()) {
    tube(rabbit,pink,points,i<2?.21:.30,10);
    const [x,y,z]=points.at(-1);
    if (i<2) orb(rabbit,pink,x,y,z,.32,.28,.29);
    else {
      orb(rabbit,pink,x,y+.12,z,.42,.36,.43);
      orb(rabbit,pink,x,y-.34,z-.32,.52,.43,.83);
    }
  }
}

function girderLettering(crane) {
  const lettering=texture(768,104,(ctx,w,h)=>{
    ctx.fillStyle='#e8e0bd';
    ctx.font='bold 84px "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    [...'兴港昌宜'].forEach((character,i)=>ctx.fillText(character,w*(i+.5)/4,h*.54));
    const wear=randomFrom(193);
    ctx.globalCompositeOperation='destination-out';
    for (let i=0;i<950;i++) ctx.fillRect(wear()*w,wear()*h,1+wear()*2,.6+wear()*1.8);
  });
  const paint=new THREE.MeshStandardMaterial({name:'龙门吊梁上留存的旧漆字',map:lettering,
    roughness:.90,transparent:true,opacity:.78,depthWrite:false});
  mesh(crane,new THREE.PlaneGeometry(14.5,1.65),paint,2.30,17.68,-5.206).rotation.y=Math.PI;
}

function fallingWater(parent, m) {
  const crane=group(parent,'下游梁下的水幕与接水槽');
  crane.position.z=-5.45;
  const streaks=texture(384,256,(ctx,w,h)=>{
    const random=randomFrom(623);
    ctx.clearRect(0,0,w,h);
    // Spray between individual rivulets catches the blue light as a continuous,
    // translucent veil. Keep the rest transparent so the real backdrop shows through.
    for (let x=0;x<w;x++) {
      const alpha=.12+.11*Math.cos(x*.051)**2+.12*random();
      ctx.fillStyle=`rgba(255,255,255,${alpha})`;
      ctx.fillRect(x,0,1,h);
    }
    for (let i=0;i<1250;i++) {
      const x=random()*w, top=random()*h, length=2+random()**2*45;
      const alpha=.11+random()*.63;
      for (const y of [top,top-h]) {
        const shine=ctx.createLinearGradient(0,y,0,y+length);
        shine.addColorStop(0,'rgba(255,255,255,0)');
        shine.addColorStop(.65,`rgba(255,255,255,${alpha})`);
        shine.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=shine;ctx.fillRect(x,y,.4+alpha,length);
      }
    }
  });
  streaks.wrapS=streaks.wrapT=THREE.RepeatWrapping;
  streaks.repeat.set(2.5,2.0);
  const water=new THREE.MeshBasicMaterial({name:'夜间蓝青水幕',map:streaks,vertexColors:true,
    transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  water.forceSinglePass=true;
  const spill=new THREE.MeshBasicMaterial({name:'水槽和地面受光',vertexColors:true,transparent:true,
    blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const cyan=new THREE.Color('#40ffe3'),blue=new THREE.Color('#386eff');
  function illuminate(surface, strength) {
    const uv=surface.geometry.attributes.uv, colors=[];
    for (let i=0;i<uv.count;i++) {
      const u=uv.getX(i),v=uv.getY(i);
      const edge=Math.min(1,16*u,16*(1-u));
      const c=blue.clone().lerp(cyan,THREE.MathUtils.smoothstep(u,.18,.94));
      c.multiplyScalar(strength(u,v)*edge);
      colors.push(c.r,c.g,c.b);
    }
    surface.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  }
  const headerY=14.48;
  for (const x of [-10,-3.4,3.4,10]) {
    beam(crane,m.yellow,[x,16.45,.3],[x,headerY,.3],.16,.14);
  }
  box(crane,m.dark,0,headerY,.3,20.7,.24,.44);
  box(crane,m.lime,0,.15,.3,22.2,.14,3.15);
  box(crane,m.dark,0,.237,.3,21.75,.07,2.77);
  const curtain=grid(crane,water,56,5,(u,v)=>[(u-.5)*20,.29+v*(headerY-.42),.30+.22*(1-v)*Math.sin(u*55)]);
  illuminate(curtain,(u,v)=>.85+1.15*v+.73*Math.cos((u-.12)*20)**4);
  const pool=grid(crane,spill,48,14,(u,v)=>[(u-.5)*23.3,.295,(v-.5)*7.9+.3]);
  illuminate(pool,(u,v)=>2.2*Math.exp(-Math.abs(v-.5)*7));
  for (const z of [-1.08,1.68]) {
    const edge=grid(crane,spill,30,1,(u,v)=>[(u-.5)*21.7,.18+.12*v,z]);
    illuminate(edge,()=>1.0);
  }
  return {water,spill,streaks};
}

export function buildYigangCrane(crane, m, mat) {
  const enamel=mat('塔架江豚蓝漆折板','#ffffff',{vertexColors:true,roughness:.34,metalness:.18,
    side:THREE.DoubleSide,emissive:'#499ac4'});
  const pink=mat('陪伴兔玫红漆面','#de5587',{roughness:.24,metalness:.24,emissive:'#f25587'});
  const cab=mat('吊机机房旧黄漆','#c29a54',{roughness:.70,metalness:.22});
  const lawn=mat('宜港码头临水草坪','#929663',{surface:'grass',roughness:.97});
  const apron=footprintTop(crane,[[-28,1],[-27,-18],[-29,-45],[-31,-80],[-29,-100],[-20,-109],
    [-9,-112],[0,-109],[10,-101],[19,-90],[26,-79],[29,-66],[32,-52],[33,-34],[33,-19],[31,-7],[27,1]],-.055,lawn);
  const uv=apron.geometry.attributes.uv;
  for (let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.28,uv.getY(i)*.28);
  for (const x of [-17.45,17.45]) {
    box(crane,m.pavers,x,.035,0,.70,.095,21.3);
    box(crane,m.steel,x,.13,0,.16,.13,21.0);
    for (const sign of [-1,1]) {
      const z=5.88*sign;
      box(crane,m.dark,x,.59,z,1.40,.91,3.05);
      for (const dz of [-.96,.96]) cylinder(crane,m.steel,x,.51,z+dz,.46,.46,1.34,14).rotation.z=Math.PI/2;
      beam(crane,m.yellow,[x,1.0,z],[x,17.90,sign*4.45],1.68,1.27);
      beam(crane,m.yellow,[x,14.22,z*.84],[x-Math.sign(x)*2.15,17.07,sign*4.45],.66,.76);
    }
    box(crane,m.yellow,x,18.0,0,1.78,1.38,10.0);
  }
  for (const z of [-4.55,4.55]) {
    box(crane,m.yellow,0,17.65,z,40.3,2.34,1.28);
    box(crane,m.ochre,0,16.45,z,40.50,.13,1.49);
    box(crane,m.yellow,0,18.87,z,40.58,.15,1.56);
    box(crane,m.steel,0,18.99,z,39.86,.085,.61);
    for (let x=-19.5;x<=19.5;x+=1.5) box(crane,m.yellow,x,19.44,z+Math.sign(z)*.67,.054,.94,.054);
    for (const y of [19.40,19.90]) box(crane,m.yellow,0,y,z+Math.sign(z)*.67,39.1,.058,.064);
    for (let x=-18;x<=18;x+=2) box(crane,m.ochre,x,17.71,z-Math.sign(z)*.656,.09,2.12,.09);
  }
  for (const x of [-3.6,.3,4.2,-14.3]) box(crane,m.yellow,x,18.83,0,.40,.40,8.9);
  box(crane,cab,-14.10,20.13,.36,4.95,2.43,4.45);
  box(crane,m.ochre,-14.10,21.40,.36,5.24,.16,4.73);
  for (const x of [-15.40,-13.25]) {
    box(crane,m.lime,x,20.27,-1.88,.95,.98,.061);
    box(crane,m.glass,x,20.27,-1.92,.79,.82,.043);
  }
  for (let i=0;i<19;i++) box(crane,m.steel,-18.32,1.0+i*.89,5.80-i*.072,.12,.076,.75);
  for (const dz of [-.40,.40]) beam(crane,m.steel,[-18.32,.92,5.80+dz],[-18.32,17.25,4.46+dz],.063);
  porpoise(crane,m,enamel);
  companion(crane,pink);
  girderLettering(crane);
  const {water,spill,streaks}=fallingWater(crane,m);
  for (const x of [-17.4,17.4]) for (const z of [-4.45,4.45]) box(crane,m.glow,x,16.30,z,1.04,.095,.44);
  batchStatic(crane);
  return {
    updateLighting(dusk) {
      const night=1-dusk;
      water.opacity=.016+.94*night;
      spill.opacity=.016+.72*night;
      enamel.emissiveIntensity=.025+.38*night;
      pink.emissiveIntensity=.025+.27*night;
    },
    updateTime(time) { streaks.offset.y=(time*.71)%1; },
  };
}
