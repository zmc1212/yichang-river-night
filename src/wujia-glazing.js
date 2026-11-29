import { Color } from 'three';
import { randomFrom, texture } from './geometry.js';
import { skyRadianceGLSL } from './river.js';

const tileSize=128;
const atlasWidth=4;
const atlasHeight=4;
const dark=0;
const roomStyles=[
  null,
  {ceiling:'#c0c9be', wall:'#6e7a77', light:'#f4fff3'},
  {ceiling:'#babbab', wall:'#71716a', light:'#fffbe3'},
  {ceiling:'#bab09a', wall:'#7a6a58', light:'#ffe6bd'},
  {ceiling:'#879599', wall:'#3b494b', light:'#bccbcd', blind:'#67787d'},
  {ceiling:'#89928b', wall:'#414c4c', light:'#bfcac0', blind:'#6f7675'},
  {ceiling:'#918570', wall:'#4d483f', light:'#c7b699', blind:'#8b806e'},
  {ceiling:'#494e52', wall:'#333a3e', light:'#a4aaa5'},
  {ceiling:'#8e7358', wall:'#5e4836', light:'#ffd2a1', curtain:'#a68664'},
  {ceiling:'#a08466', wall:'#695c47', light:'#ffe5b8', curtain:'#b49f7a'},
  {ceiling:'#aaa295', wall:'#64584b', light:'#f5e2cd', curtain:'#929084'},
  {ceiling:'#665548', wall:'#433934', light:'#b39a80', curtain:'#746657'},
  {ceiling:'#686d66', wall:'#3d4847', light:'#bcd4cd', curtain:'#777e77'},
];

function drawWindowAtlas(ctx) {
  ctx.fillStyle='#000';
  ctx.fillRect(0,0,tileSize*atlasWidth,tileSize*atlasHeight);
  for(const [index,room] of roomStyles.entries()) {
    if(!room) continue;
    const rand=randomFrom(2387+index*137);
    ctx.save();
    ctx.translate((index%atlasWidth)*tileSize,Math.floor(index/atlasWidth)*tileSize);
    const roomLight=ctx.createLinearGradient(0,8,7,118);
    roomLight.addColorStop(0,room.ceiling);
    if(!room.curtain) roomLight.addColorStop(.14,room.ceiling);
    roomLight.addColorStop(room.curtain?.43:.53,room.wall);
    roomLight.addColorStop(1,'#10161b');
    ctx.fillStyle=roomLight;
    ctx.fillRect(0,0,128,128);
    if(room.curtain) {
      const split=38+Math.floor(rand()*40), start=index%2?0:split, end=index%2?split:128;
      const lampX=index%2?94:34;
      const lamp=ctx.createRadialGradient(lampX,59,1,lampX,59,39);
      lamp.addColorStop(0,room.light);
      lamp.addColorStop(.24,room.ceiling);
      lamp.addColorStop(1,'transparent');
      ctx.fillStyle=lamp;
      ctx.fillRect(0,10,128,116);
      for(let x=start;x<end;x+=4) {
        ctx.globalAlpha=.66+rand()*.28;
        ctx.fillStyle=room.curtain;
        ctx.fillRect(x,0,Math.min(4,end-x),119);
      }
    } else {
      ctx.fillStyle='rgba(15,23,27,.55)';
      ctx.fillRect(6+Math.floor(rand()*84),36,4,79);
      ctx.fillRect(23+Math.floor(rand()*30),89,54,30);
      const y=15+index%3*4;
      const fixture=ctx.createLinearGradient(0,y,0,y+14);
      fixture.addColorStop(0,'transparent');
      fixture.addColorStop(.36,room.light);
      fixture.addColorStop(.58,room.light);
      fixture.addColorStop(1,'transparent');
      ctx.fillStyle=fixture;
      ctx.fillRect(10,y,71+(index%4)*8,14);
      if(room.blind) {
        const drop=40+Math.floor(rand()*61);
        ctx.fillStyle=room.blind;
        ctx.fillRect(0,0,128,drop);
        ctx.fillStyle='rgba(18,23,27,.23)';
        for(let y=2;y<drop;y+=5) ctx.fillRect(0,y,128,1);
      }
    }
    ctx.globalAlpha=1;
    const shadow=ctx.createLinearGradient(0,0,128,0);
    shadow.addColorStop(0,'rgba(0,0,0,.72)');
    shadow.addColorStop(.19,'transparent');
    shadow.addColorStop(.81,'transparent');
    shadow.addColorStop(1,'rgba(0,0,0,.65)');
    ctx.fillStyle=shadow;
    ctx.fillRect(0,0,128,128);
    ctx.restore();
  }
}

export function glazingUV(index=dark) {
  const left=index%atlasWidth, bottom=atlasHeight-1-Math.floor(index/atlasWidth);
  return [(left+.075)/atlasWidth,(bottom+.075)/atlasHeight,
    (left+.925)/atlasWidth,(bottom+.925)/atlasHeight];
}

export function roomWindows(count, random, usage) {
  return Array.from({length:count},()=>random()<usage?8+Math.floor(random()*5):dark);
}

export function officeWindows(count, levels, random, usage, hotelFloor=Infinity) {
  return Array.from({length:levels},(_,level)=>{
    if(level>=hotelFloor) return roomWindows(count,random,.12);
    const row=Array(count).fill(dark);
    const chance=usage*(.31+1.47*Math.pow(random(),1.6));
    for(let start=0;start<count;) {
      const end=Math.min(count,start+2+Math.floor(random()*4));
      if(random()<chance) {
        const tone=random(), tile=tone<.24?1:tone<.79?2:3;
        for(let column=start;column<end;column++) {
          const shade=random();
          row[column]=shade<.74?tile:shade<.93?tile+3:dark;
        }
      } else if(random()<usage*.35) {
        row[end-1]=7;
      }
      start=end;
    }
    return row;
  });
}

export function wujiaGlazing(glow, skyPhoto) {
  const windows=texture(tileSize*atlasWidth,tileSize*atlasHeight,drawWindowAtlas);
  const dusk={value:0};

  function pane(name, color, reflection, roughness, strength, nightReflection=1) {
    const material=glow(name,color,'#ffffff',strength,{
      emissiveMap:windows,metalness:.12,roughness,envMapIntensity:.46,
    });
    material.customProgramCacheKey=()=> 'wujia-curtain-wall';
    material.onBeforeCompile=shader=>{
      shader.uniforms.facadeDusk=dusk;
      shader.uniforms.facadeTint={value:new Color(reflection)};
      shader.uniforms.facadeNightReflection={value:nightReflection};
      shader.uniforms.facadeSky={value:skyPhoto};
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 facadePosition;')
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
          facadePosition=(modelMatrix * vec4(transformed,1.0)).xyz;
        `);
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 facadePosition;
          uniform float facadeDusk;
          uniform vec3 facadeTint;
          uniform float facadeNightReflection;
          uniform sampler2D facadeSky;
          ${skyRadianceGLSL}
        `)
        .replace('#include <emissivemap_fragment>', `
          vec3 eye=normalize(cameraPosition-facadePosition);
          vec3 glassNormal=inverseTransformDirection(normal,viewMatrix);
          vec3 mirrorRay=reflect(-eye,glassNormal);
          float headOn=clamp(dot(eye,glassNormal),0.0,1.0);
          float fresnel=.045+.955*pow(1.0-headOn,5.0);
          // Shift the room seen behind each pane without sampling its neighbors.
          vec3 along=normalize(cross(glassNormal,vec3(0.0,1.0,0.0)));
          vec2 offset=vec2(dot(eye,along),eye.y)*(.079/max(.42,headOn));
          vec2 tile=vEmissiveMapUv*vec2(${atlasWidth.toFixed(1)},${atlasHeight.toFixed(1)});
          vec2 tileIndex=floor(tile);
          vec2 roomUv=(tileIndex+clamp(fract(tile)-offset,.036,.964))
            /vec2(${atlasWidth.toFixed(1)},${atlasHeight.toFixed(1)});
          float occupied=tileIndex.x==0.0&&tileIndex.y==${(atlasHeight-1).toFixed(1)}?0.0:1.0;
          totalEmissiveRadiance*=textureGrad(emissiveMap,roomUv,dFdx(vEmissiveMapUv),dFdy(vEmissiveMapUv)).rgb
            *occupied*(.52+.48*headOn);
        `)
        .replace('#include <opaque_fragment>', `
          // The same sky and cloud photograph light the visible sky and the glass.
          vec3 skyRay=normalize(vec3(mirrorRay.x,max(.004,mirrorRay.y),mirrorRay.z));
          vec3 skySample=skyRadiance(skyRay,facadeDusk,facadeSky);
          float skyLuminance=dot(skySample,vec3(.2126,.7152,.0722));
          float skyExposure=clamp(skyLuminance/mix(.050,.109,facadeDusk),.45,1.72);
          vec3 skyTint=clamp(skySample/max(.012,skyLuminance),vec3(.59),vec3(1.44));
          float airglow=1.0-smoothstep(-.015,.35,mirrorRay.y);
          float skyline=smoothstep(-.17,.09,mirrorRay.y);
          float skyStrength=(.23+.45*airglow)*mix(.32,1.0,skyline)*(.57+.51*skyExposure);
          float reflectionStrength=mix(facadeNightReflection,1.45+.31*facadeNightReflection,facadeDusk);
          vec3 reflectedSky=facadeTint*mix(vec3(1.0),skyTint,.40)*skyStrength
            *(.245+fresnel*.48)*reflectionStrength;
          float cityHorizon=smoothstep(-.19,-.07,mirrorRay.y)*(1.0-smoothstep(-.07,.065,mirrorRay.y));
          float streetBounce=1.0-smoothstep(19.0,96.0,facadePosition.y);
          vec3 reflectedCity=(vec3(.012,.009,.006)+streetBounce*vec3(.013,.007,.003))
            *cityHorizon*(.71+fresnel);
          outgoingLight+=reflectedSky+reflectedCity;
          #include <opaque_fragment>
        `);
    };
    return material;
  }

  return {
    wanda:pane('万达银灰自洁玻璃','#2b3d47','#8eabb8',.29,2.15,2.03),
    wandaSide:pane('万达烟灰侧向玻璃','#23323b','#788e9e',.34,1.88,1.74),
    wandaSpandrel:pane('万达背漆层间玻璃','#202d34','#5c7485',.46,.75,1.46),
    wandaSash:pane('万达开启扇玻璃','#36444a','#96a9a8',.28,1.13,1.52),
    hotel:pane('皇冠假日客房玻璃','#263034','#727d84',.33,1.59,1.16),
    ifc:pane('国际广场低辐射蓝灰玻璃','#1a2e3e','#81a5c8',.22,1.65,1.43),
    ifcCurve:pane('国际广场圆角蓝灰玻璃','#1b3042','#97b4d2',.25,1.65,1.87),
    ifcSide:pane('国际广场塔身深蓝侧向玻璃','#14232e','#52789f',.24,1.48,1.12),
    ifcSpandrel:pane('国际广场深蓝层间玻璃','#152632','#577a9c',.36,.80,1.20),
    ifcBalcony:pane('国际广场住宅阳台后窗','#263640','#68869e',.31,1.46,1.10),
    setDusk(value) { dusk.value=value; },
  };
}
