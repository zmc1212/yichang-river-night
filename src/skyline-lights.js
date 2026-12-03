import * as THREE from 'three';

// Change the lamp's white point in linear light, keeping the measured radiance
// of the occupied room, its curtains and its dark mullions.
export const windowColorGLSL=`
  vec3 northBankWindow(vec3 source,float temperature,float night) {
    if(temperature==0.||night==0.)return source;
    const vec3 luma=vec3(.2126,.7152,.0722);
    vec3 white=mix(vec3(1.24,.99,.77),vec3(.96,1.03,.94),smoothstep(.12,.52,temperature));
    white=mix(white,vec3(.74,1.04,1.30),smoothstep(.53,.99,temperature));
    float amount=.95*night*smoothstep(.0,.23,temperature);
    return mix(source,dot(source,luma)*white/dot(white,luma),amount);
  }`;

// North bank in Fu Beibei's bridge load-test aerial. Facades are the mapped faces
// along the sightlines from the two pylons. The photograph doesn't identify tenants.
// OSM way, edge, fraction along edge, elevation, width and height (m), tint, output,
// then the measured brightness along the long axis (0–f, left–right or top–bottom).
const sources=[
  [1053319638,1,.669,39.6,24,2.7,'#c9e9ed',2.3,'08d9fdcefdbd41012cba'],
  [1077196991,1,.469,23.8,4.3,4.4,'#ff6743',2.7,'01196432aff67'],
  [1077196991,1,.189,23.3,12.4,2.8,'#ff4a24',3.8,'0002bfbdbcebfe41000',.71],
  [1050233782,4,.616,111.1,10,3.2,'#dfd9fc',3.1,'01ddc5cfa0'],
  [1050233761,0,.480,80.5,5.4,14.8,'#ff542e',4.9,'015bbcfffefefeda2100'],
  [1050746015,3,.50,24.0,6.8,1.9,'#a9d5ff',3.0,'047689efed'],
  [1050746015,5,.50,25.6,13.4,2.0,'#91baff',2.6,'ed8588637322'],
  [1050746016,3,.545,49.5,5.5,26,'#ffdb24',4.8,'2feeefeeeeeeeeeeeb11'],
  [1050746016,4,.318,62.9,16.2,2.8,'#e1e8ff',3.4,'66fbeeeeefeeefe400'],
  [1050746016,4,.922,37.9,1.5,26.5,'#ef9051',1.0,'46f55586422324555665'],
  [1050745935,1,.974,51.6,4.6,19.3,'#476fff',5.0,'1121bfa17f923cf21de12d91170000'],
  [1067072054,2,.269,38.3,8.5,2.9,'#ed9a4d',1.1,'0001234bfc7e64661001'],
  [1067072054,1,.944,10.6,9.2,2.5,'#ff502b',3.6,'00139dcdeefffecc8310'],
];

export function addNorthBankLights(parent,facades) {
  const tile=32, data=new Uint8Array(tile*tile*sources.length*4);
  const positions=[],uv=[],colors=[],indices=[];
  for(const [row,[id,edge,along,elevation,width,height,tint,power,profile,mount=.12]] of sources.entries()) {
    const building=facades.get(id);
    if(!building)continue;
    const {outline,base,top}=building;
    const [x,z]=outline[edge], [endX,endZ]=outline[(edge+1)%outline.length];
    const length=Math.hypot(endX-x,endZ-z), tx=(endX-x)/length, tz=(endZ-z)/length;
    const area=outline.reduce((sum,[a,b],i)=>{
      const [c,d]=outline[(i+1)%outline.length];
      return sum+a*d-b*c;
    },0);
    const halfW=Math.min(width,length-.4)*.5, halfH=Math.min(height,top-base-.4)*.5;
    const offset=THREE.MathUtils.clamp(along*length,halfW+.15,length-halfW-.15);
    const y=THREE.MathUtils.clamp(elevation,base+halfH+.15,top-halfH-.15);
    const cx=x+tx*offset+mount*tz*Math.sign(area),cz=z+tz*offset-mount*tx*Math.sign(area);
    const color=new THREE.Color(tint),first=positions.length/3;
    const edgeFacesRight=tx*.81-tz*.59>0;
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]) {
      const across=(u*2-1)*halfW;
      positions.push(cx+tx*across,y+(v*2-1)*halfH,cz+tz*across);
      const horizontal=edgeFacesRight?u:1-u;
      uv.push((.5+horizontal*(tile-1))/tile,(row*tile+.5+v*(tile-1))/(tile*sources.length));
      colors.push(power,power,power);
    }
    indices.push(first,first+1,first+2,first,first+2,first+3);

    const levels=Array.from(profile,n=>parseInt(n,16)/15);
    for(let j=0;j<tile;j++)for(let i=0;i<tile;i++) {
      const u=(i+.5)/tile,v=(j+.5)/tile,vertical=height>width;
      const s=(vertical?1-v:u)*(levels.length-1),k=Math.floor(s);
      const line=THREE.MathUtils.lerp(levels[k],levels[Math.min(k+1,levels.length-1)],s-k);
      const d=((vertical?u:v)-.5)*2;
      const coverage=line*(.86*Math.exp(-4.8*d*d)+.14*Math.exp(-1.55*d*d));
      const at=((row*tile+j)*tile+i)*4;
      const core=.10*(1-color.g)*line*line*Math.exp(-18*d*d);
      data[at]=Math.round(255*THREE.MathUtils.lerp(color.r,1,core));
      data[at+1]=Math.round(255*THREE.MathUtils.lerp(color.g,1,core));
      data[at+2]=Math.round(255*THREE.MathUtils.lerp(color.b,1,core));
      data[at+3]=Math.round(255*coverage);
    }
  }
  const atlas=new THREE.DataTexture(data,tile,tile*sources.length,THREE.RGBAFormat);
  atlas.generateMipmaps=true;
  atlas.minFilter=THREE.LinearMipmapLinearFilter;
  atlas.magFilter=THREE.LinearFilter;
  atlas.needsUpdate=true;
  const material=new THREE.MeshBasicMaterial({map:atlas,vertexColors:true,transparent:true,
    blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true});
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  const lamps=new THREE.Mesh(geometry,material);
  lamps.name='江北楼面实拍灯色';
  parent.add(lamps);
  return material;
}
