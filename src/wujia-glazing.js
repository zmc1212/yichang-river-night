import { AdditiveBlending, Color, DataTexture, LinearFilter, ShaderMaterial, SRGBColorSpace, Vector2 } from 'three';
import { randomFrom, texture } from './geometry.js';
import { skyRadianceGLSL } from './river.js';
import fields from './wharf-light-zones.json';
import map from './map.json';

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
  {ceiling:'#82958e', wall:'#435957', light:'#cfdfd7'},
  {ceiling:'#918d7f', wall:'#4b4d48', light:'#dfdec9'},
  {ceiling:'#8a7258', wall:'#5c4b3b', light:'#ecc69b'},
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
  const tenantBands=Array.from({length:Math.ceil(levels/3)},()=>({
    activity:.42+1.53*Math.pow(random(),1.28),
    tone:random(),
    suite:2+Math.floor(random()*5),
  }));
  return Array.from({length:levels},(_,level)=>{
    if(level>=hotelFloor) return roomWindows(count,random,.10+.055*random());
    const row=Array(count).fill(dark);
    const band=tenantBands[Math.floor(level/3)];
    const chance=usage*band.activity*(.51+.95*random());
    for(let start=0;start<count;) {
      const end=Math.min(count,start+Math.max(1,band.suite+Math.floor(random()*3)-1));
      if(random()<chance) {
        const tone=band.tone*.65+random()*.35, tile=tone<.26?1:tone<.66?2:3;
        const room=random()<.46?tile:tile+12;
        for(let column=start;column<end;column++) {
          const shade=random();
          row[column]=shade<.54?room:shade<.86?tile+3:dark;
        }
      } else if(random()<usage*.35) {
        row[end-1]=7;
      }
      start=end;
    }
    return row;
  });
}

function facadeLights(dusk,clock,wharfLook) {
  const {columns,rows,ids,rgba}=fields;
  const atlas=new DataTexture(Uint8Array.from(atob(rgba),c=>c.charCodeAt(0)),columns*ids.length,rows*2);
  atlas.colorSpace=SRGBColorSpace;
  atlas.magFilter=atlas.minFilter=LinearFilter;
  atlas.needsUpdate=true;
  return new Map(ids.map((id,index)=>{
    const hotel=id===1002203064,ifc=id===1013100018;
    const xs=map.wujia.buildings[id].map(([x])=>x);
    const material=mediaFacade({
      dusk,clock,wharfLook,atlas:{value:atlas},building:{value:index},
      bounds:{value:new Vector2(Math.min(...xs),Math.max(...xs))},
      stripWidth:{value:hotel?.18:ifc?.24:.20},strength:{value:hotel?2.4:ifc?3.95:2.6},
      stripsAround:{value:78},
    });
    material.name=hotel?'皇冠假日临江窗间柱灯':ifc?'宜昌国际广场竖向媒体灯带':'万达写字楼竖向媒体灯带 '+(index+1);
    return [id,material];
  }));
}

function mediaFacade(uniforms) {
  return new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      varying vec2 led;
      varying vec3 worldPoint;
      void main() {
        led=uv;
        vec4 world=modelMatrix*vec4(position,1.);
        worldPoint=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }
    `,
    fragmentShader:`
      uniform float dusk;
      uniform float clock;
      uniform float stripsAround;
      uniform float stripWidth;
      uniform float strength;
      uniform float wharfLook;
      uniform float building;
      uniform vec2 bounds;
      uniform sampler2D atlas;
      varying vec2 led;
      varying vec3 worldPoint;
      float litWidth(float x) {
        return floor(x)*stripWidth+clamp(fract(x)-(.5-stripWidth*.5),0.,stripWidth);
      }
      void main() {
        // Average each strip over the pixel footprint to keep far-off strips from sparkling.
        float width=max(.035,fwidth(led.x));
        float coverage=(litWidth(led.x+width*.5)-litWidth(led.x-width*.5))/width;
        // Each cell measures light colour and peak intensity; the glass in between stays unlit.
        vec2 position=clamp(vec2((worldPoint.x-bounds.x)/(bounds.y-bounds.x),led.y),0.,1.);
        vec2 uv=(vec2(building*${fields.columns}.+.5,.5)+position*vec2(${fields.columns-1}.,${fields.rows-1}.))
          /vec2(${fields.columns*fields.ids.length}.,${fields.rows*2}.);
        vec4 front=texture2D(atlas,uv),oblique=texture2D(atlas,uv+vec2(0.,.5));
        vec3 light=mix(pow(front.rgb,vec3(1.35))*pow(front.a,2.),oblique.rgb*pow(oblique.a,2.),wharfLook);
        float azimuth=6.2831853*led.x/stripsAround;
        float ripple=.95+.05*cos(7.8*led.y-azimuth-clock*.18);
        float lane=.91+.09*cos(floor(led.x)*1.798+.47);
        float falloff=exp(-length(worldPoint-cameraPosition)*.00018);
        // A little spill on the adjacent pane carries the photographed colour across
        // subpixel strips. The hotel window recesses are much darker in the oblique view.
        float shoulder=mix(.103,.018,wharfLook);
        float hotelFade=mix(1.,.32,wharfLook*step(2.9,building)*(1.-step(3.1,building)));
        float outputLevel=(coverage+(1.-coverage)*shoulder)*lane*falloff*hotelFade*(1.-.989*dusk);
        gl_FragColor=vec4(light*ripple*strength,outputLevel);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function wujiaGlazing(glow, skyPhoto, horizon, skyEvening) {
  const windows=texture(tileSize*atlasWidth,tileSize*atlasHeight,drawWindowAtlas);
  const dusk={value:0};
  const clock={value:0};
  const wharfLook={value:0};

  function pane(name, color, reflection, roughness, strength, nightReflection=1) {
    const material=glow(name,color,'#ffffff',strength,{
      emissiveMap:windows,metalness:.12,roughness,envMapIntensity:.46,
    });
    material.customProgramCacheKey=()=> 'wujia-curtain-wall';
    material.onBeforeCompile=shader=>{
      shader.uniforms.facadeDusk=dusk;
      shader.uniforms.bridgeEvening=skyEvening;
      shader.uniforms.facadeTint={value:new Color(reflection)};
      shader.uniforms.facadeNightReflection={value:nightReflection};
      shader.uniforms.facadeSky={value:skyPhoto};
      shader.uniforms.facadeHorizon={value:horizon.texture};
      shader.uniforms.facadeProbeEdges={value:Float32Array.from(horizon.edges)};
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 facadePosition;')
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
          facadePosition=(modelMatrix * vec4(transformed,1.0)).xyz;
        `);
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 facadePosition;
          uniform float facadeDusk;
          uniform float bridgeEvening;
          uniform vec3 facadeTint;
          uniform float facadeNightReflection;
          uniform sampler2D facadeSky;
          uniform sampler2D facadeHorizon;
          uniform float facadeProbeEdges[${horizon.edges.length}];
          ${skyRadianceGLSL}
          float skyVisibility(vec3 ray) {
            float probe=0.0;
            for(int i=0;i<${horizon.edges.length};i++) probe+=step(facadeProbeEdges[i],facadePosition.x);
            float level=clamp(facadePosition.y/${horizon.heightStep.toFixed(1)},0.0,${(horizon.heightLevels-1).toFixed(1)});
            float row=(probe*${horizon.heightLevels.toFixed(1)}+level+.5)/${horizon.rows.toFixed(1)};
            float direction=atan(ray.z,ray.x)*.15915494+.5;
            float silhouette=mix(${horizon.minSlope.toFixed(2)},${horizon.maxSlope.toFixed(2)},
              texture2D(facadeHorizon,vec2(direction,row)).r);
            float raySlope=ray.y/max(.001,length(ray.xz));
            return smoothstep(-.034,.046,raySlope-silhouette);
          }
        `)
        .replace('#include <emissivemap_fragment>', `
          vec3 eye=normalize(cameraPosition-facadePosition);
          vec3 glassNormal=inverseTransformDirection(normal,viewMatrix);
          float headOn=clamp(dot(eye,glassNormal),0.0,1.0);
          float fresnel=.045+.955*pow(1.0-headOn,5.0);
          vec3 along=normalize(cross(glassNormal,vec3(0.0,1.0,0.0)));
          vec2 tile=vEmissiveMapUv*vec2(${atlasWidth.toFixed(1)},${atlasHeight.toFixed(1)});
          vec2 tileIndex=floor(tile);
          vec2 paneUv=fract(tile);
          // Adjacent units have small differences in angle and between-pane reflection.
          float panelAlong=dot(facadePosition,along);
          vec2 unit=floor(vec2(panelAlong*.61,facadePosition.y*.283));
          float bow=sin(dot(unit,vec2(2.31,4.52)));
          vec3 curvedNormal=normalize(glassNormal+along*((paneUv.x-.5)*.013+bow*.0035)
            +vec3(0.0,(paneUv.y-.5)*.008+bow*.0018,0.0));
          vec3 mirrorRay=reflect(-eye,curvedNormal);
          // Shift the room seen behind each pane without sampling its neighbors.
          vec2 offset=vec2(dot(eye,along)*.135,eye.y*.091)/max(.39,headOn);
          vec2 roomUv=(tileIndex+clamp(paneUv-offset,.036,.964))
            /vec2(${atlasWidth.toFixed(1)},${atlasHeight.toFixed(1)});
          float occupied=tileIndex.x==0.0&&tileIndex.y==${(atlasHeight-1).toFixed(1)}?0.0:1.0;
          float transmission=(.58+.42*headOn)*(1.0-.51*fresnel)*(.83+.17*smoothstep(-.7,.75,bow));
          totalEmissiveRadiance*=textureGrad(emissiveMap,roomUv,dFdx(vEmissiveMapUv),dFdy(vEmissiveMapUv)).rgb
            *occupied*transmission;
        `)
        .replace('#include <opaque_fragment>', `
          // The same sky and cloud photograph light the visible sky and the glass.
          vec3 skyRay=normalize(vec3(mirrorRay.x,max(.004,mirrorRay.y),mirrorRay.z));
          vec3 skySample=skyRadiance(skyRay,facadeDusk,facadeSky,bridgeEvening);
          float skyLuminance=dot(skySample,vec3(.2126,.7152,.0722));
          float skyExposure=clamp(skyLuminance/mix(.050,.109,facadeDusk),.45,1.72);
          vec3 skyTint=clamp(skySample/max(.012,skyLuminance),vec3(.59),vec3(1.44));
          float airglow=1.0-smoothstep(-.015,.35,mirrorRay.y);
          float openSky=skyVisibility(mirrorRay);
          float skyStrength=(.23+.43*airglow)*mix(.34,1.0,openSky)*(.53+.55*skyExposure);
          float paneVariation=.95+.063*bow+.12*sin(panelAlong*.11+facadePosition.y*.085);
          float reflectionStrength=mix(facadeNightReflection,1.45+.31*facadeNightReflection,facadeDusk);
          vec3 reflectedSky=facadeTint*mix(vec3(1.0),skyTint,.40)*skyStrength
            *(.206+fresnel*.48)*reflectionStrength*paneVariation;
          float cityHorizon=smoothstep(-.28,-.09,mirrorRay.y)*(1.0-smoothstep(-.09,.075,mirrorRay.y));
          float lowGlass=1.0-smoothstep(20.0,111.0,facadePosition.y);
          float across=facadePosition.x+175.*mirrorRay.x;
          float street=pow(.5+.5*sin(across*.031)+.0001,3.0);
          float nearby=1.0-smoothstep(-.14,.04,mirrorRay.y);
          vec3 reflectedCity=vec3(.015,.021,.027)*cityHorizon*(1.0-.53*openSky)
            +vec3(.072,.036,.017)*street*lowGlass*nearby*(1.0-.73*facadeDusk);
          outgoingLight+=reflectedSky+reflectedCity;
          #include <opaque_fragment>
        `);
    };
    return material;
  }

  return {
    wanda:pane('万达银灰自洁玻璃','#354551','#879ba7',.33,2.28,1.42),
    wandaSide:pane('万达烟灰侧向玻璃','#293b47','#738795',.37,1.53,1.23),
    wandaSpandrel:pane('万达背漆层间玻璃','#202d34','#5c7485',.46,.75,1.20),
    wandaSash:pane('万达开启扇玻璃','#304049','#8c9e9f',.28,1.13,1.57),
    hotel:pane('皇冠假日客房玻璃','#222c32','#75828a',.32,2.58,.98),
    ifc:pane('国际广场低辐射蓝灰玻璃','#192b38','#7494aa',.24,1.38,1.18),
    ifcCurve:pane('国际广场圆角蓝灰玻璃','#1b3042','#97b4d2',.25,1.65,1.78),
    ifcSide:pane('国际广场塔身深蓝侧向玻璃','#14232e','#597b97',.25,1.48,1.00),
    ifcSpandrel:pane('国际广场深蓝层间玻璃','#152632','#577a9c',.36,.80,1.08),
    ifcBalcony:pane('国际广场住宅阳台后窗','#263640','#68869e',.31,1.46,1.10),
    media:facadeLights(dusk,clock,wharfLook),
    update(duskValue,time,appearance) { dusk.value=duskValue; clock.value=time; wharfLook.value=appearance; },
  };
}
