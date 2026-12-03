import * as THREE from 'three';
import { mesh } from './geometry.js';

// Three groups that can be registered to the near and far bridges in the same
// aerial. Heights below are fractions of each mapped building, measured from
// its base. Unresolved neighbours keep just their windows.
const frontages=new Map([
  [1047680687,['uprights',.80]], [1047680677,['uprights',.81]],
  [1047680680,['uprights',.84]], [1047680685,['uprights',.79]],
  [1391351130,['balconies',.98]], [1391351128,['balconies',.98]], [1391351127,['balconies',.97]],
  [373775667,['amber',.60]], [373775668,['amber',.60]], [373775666,['amber',.61]],
]);

function lampTile(pattern,cap,floors,width,height) {
  const pixels=new Uint8Array(width*height*4),{smoothstep}=THREE.MathUtils;
  const white=new THREE.Color('#83d9fa'),pink=new THREE.Color('#daa8cb');
  const gold=new THREE.Color(pattern==='amber'?'#ff912e':'#f8c36a');
  const line=(distance,halfWidth,soft)=>1-smoothstep(Math.abs(distance),halfWidth,halfWidth+soft);
  for(let j=0;j<height;j++)for(let i=0;i<width;i++) {
    const u=(i+.5)/width,v=(j+.5)/height;
    const storey=Math.abs((v*floors+.5)%1-.5);
    const uprights=Math.min(Math.abs(u-.12),Math.abs(u-.87));
    const crown=line(v-cap,.004,.009)*smoothstep(u,.055,.14)*(1-smoothstep(u,.87,.96));
    const elevation=smoothstep(v,.04,.12)*(1-smoothstep(v,cap-.032,cap-.015));
    let cool=0,warm=0;
    if(pattern==='uprights') {
      cool=line(uprights,.020,.028)*(.16+.84*line(storey,.16,.13))*elevation;
      warm=.73*crown+.46*line(Math.min(Math.abs(u-.26),Math.abs(u-.71)),.016,.026)
        *smoothstep(v,cap-.52,cap-.23)*(1-smoothstep(v,cap-.038,cap-.019));
    } else if(pattern==='balconies') {
      const returns=1-.82*line(Math.abs(u-.57),.027,.035);
      cool=.66*line(storey,.095,.15)*elevation*returns*smoothstep(u,.035,.085)*(1-smoothstep(u,.93,.98));
      warm=.69*crown+.52*line(v-cap+.033,.012,.014)*(.12+.88*Math.sin(u*Math.PI*3.)**2);
    } else {
      const bays=Math.min(uprights,Math.abs(u-.51));
      warm=.72*crown+elevation*(.65*Math.exp(-((bays/.052)**2))
        +.13*Math.exp(-((bays/.15)**2)))*(.70+.30*line(storey,.17,.17));
    }
    const tone=pattern==='balconies'?pink:white,energy=Math.max(warm,cool);
    const at=(j*width+i)*4;
    if(energy<.003)continue;
    for(const [channel,component] of ['r','g','b'].entries())
      pixels[at+channel]=Math.round(255*Math.min(1,(warm*gold[component]+cool*tone[component])/energy));
    pixels[at+3]=Math.round(255*Math.min(1,energy));
  }
  return pixels;
}

export function railSkylineLighting() {
  const width=72,height=192,positions=[],uv=[],indices=[],tiles=[];
  function include(id,poly,base,top,floors) {
    const source=frontages.get(Number(id));
    if(!source)return;
    const [pattern,cap]=source,slot=tiles.length;
    tiles.push(lampTile(pattern,cap,floors,width,height));
    const cx=poly.reduce((sum,p)=>sum+p[0],0)/poly.length,cz=poly.reduce((sum,p)=>sum+p[1],0)/poly.length;
    const dx=6311-cx,dz=-296.5-cz,length=Math.hypot(dx,dz),vx=dx/length,vz=dz/length;
    const horizontal=poly.map(([x,z])=>(x-cx)*vz-(z-cz)*vx);
    const lo=Math.min(...horizontal),span=Math.max(...horizontal)-lo;
    const area=poly.reduce((sum,[a,b],i)=>{
      const [c,d]=poly[(i+1)%poly.length];return sum+a*d-b*c;
    },0);
    for(let i=0;i<poly.length;i++) {
      const j=(i+1)%poly.length,[a,b]=poly[i],[c,d]=poly[j],edge=Math.hypot(c-a,d-b);
      if(edge<.4)continue;
      const nx=Math.sign(area)*(d-b)/edge,nz=Math.sign(area)*(a-c)/edge;
      if(nx*vx+nz*vz<.20)continue;
      const first=positions.length/3;
      for(const [k,y,v] of [[i,base,0],[j,base,0],[j,top,1],[i,top,1]]) {
        positions.push(poly[k][0]+.12*nx,y,poly[k][1]+.12*nz);
        uv.push((.5+(horizontal[k]-lo)/span*(width-1))/width,slot*height+.5+v*(height-1));
      }
      indices.push(first,first+1,first+2,first,first+2,first+3);
    }
  }
  function finish(parent) {
    if(!tiles.length)return;
    const data=new Uint8Array(width*height*4*tiles.length);
    tiles.forEach((tile,i)=>data.set(tile,i*tile.length));
    const map=new THREE.DataTexture(data,width,height*tiles.length,THREE.RGBAFormat);
    map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;
    map.generateMipmaps=true;map.needsUpdate=true;
    const material=new THREE.MeshBasicMaterial({map,color:new THREE.Color(1.65,1.65,1.65),
      side:THREE.DoubleSide,forceSinglePass:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false});
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv.map((n,i)=>i%2?n/(height*tiles.length):n),2));
    geometry.setIndex(indices);
    const lights=mesh(parent,geometry,material);
    lights.name='铁路桥下游临江楼面夜灯';
    return material;
  }
  return {include,finish};
}
