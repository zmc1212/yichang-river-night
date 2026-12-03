import * as THREE from 'three';
import map from './map.json';
import {bridgePoint} from './bridge-layout.js';
import {highway,highwayPoint} from './highway-layout.js';

const noise = `
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
    mix(hash(i+vec2(0,1)),hash(i+1.0),u.x),u.y);
}
`;

export const skyRadianceGLSL = `
vec3 skyRadiance(vec3 d, float dusk, sampler2D photograph, float bridgeEvening) {
  float elevation = max(d.y, 0.0);
  float west = pow(max(0.0, dot(normalize(vec2(d.x, d.z) + vec2(.0001)), vec2(-.97,.243))), 3.2);
  vec3 upper = mix(vec3(.014,.020,.046), vec3(.032,.058,.114), dusk);
  vec3 horizon = mix(vec3(.052,.065,.096), vec3(.113,.138,.202), dusk);
  vec3 sunset = mix(vec3(.049,.022,.010), vec3(.31,.111,.044), dusk);
  vec3 color = mix(horizon, upper, 1.0 - exp(-elevation * 4.5));
  color += sunset * west * exp(-elevation * 7.8);
  float cityGlow = smoothstep(.02,.88,d.x*.31-d.z*.61+.38) * exp(-elevation*7.5);
  color += vec3(.042,.024,.016) * cityGlow;
  vec2 azimuth = vec2(fract(atan(d.z,d.x)*.159155+.13),asin(clamp(d.y,-1.,1.))*.318310+.5);
  vec3 captured = texture2D(photograph,azimuth).rgb;
  float luma = dot(captured,vec3(.2126,.7152,.0722));
  vec3 clouds = captured/(.95+luma);
  vec3 tint = mix(vec3(.63,.76,1.06),vec3(.88,.91,1.00),dusk);
  vec3 radiance=mix(color,clouds*tint*mix(.081,.183,dusk),.74);
  if(bridgeEvening>0.) {
    float lowSky=exp(-elevation*5.4);
    float city=smoothstep(-.2,.9,-d.z);
    vec3 twilight=mix(vec3(.012,.037,.083),vec3(.060,.097,.144),lowSky);
    twilight+=city*lowSky*vec3(.031,.014,.006);
    float cloudLight=mix(.53,1.23,smoothstep(.35,1.38,luma));
    vec3 clearNight=mix(vec3(.0175,.0172,.0185),vec3(.031,.029,.030),lowSky);
    clearNight*=mix(.83,1.08,smoothstep(.36,1.45,luma));
    clearNight+=city*lowSky*vec3(.0024,.0015,.0012);
    vec3 bridgeSky=mix(clearNight,radiance*.96+twilight*mix(cloudLight,1.,lowSky*.53)*1.22,dusk);
    radiance=mix(radiance,bridgeSky,bridgeEvening);
  }
  return radiance;
}
`;

export function addSky(scene, photograph) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { dusk: { value: 0 }, aerialNight: { value:0 }, quayNight:{value:0}, railNight:{value:0}, bridgeEvening: { value:0 }, yilingRiver:{value:0},
      middleTower:{value:new THREE.Vector3(...bridgePoint(0,44,0))},southTower:{value:new THREE.Vector3(...bridgePoint(-348,39,0))},photograph: { value: photograph } },
    vertexShader: `
      varying vec3 skyPoint;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        p.xz += cameraPosition.xz * smoothstep(4500.,7600.,length(cameraPosition.xz));
        skyPoint = p.xyz;
        vec4 clip = projectionMatrix * viewMatrix * p;
        // The sky fills the far plane even when the camera sits off-centre.
        gl_Position = clip.xyww;
      }
    `,
    fragmentShader: `
      varying vec3 skyPoint;
      uniform float dusk;
      uniform float aerialNight;
      uniform float quayNight;
      uniform float railNight;
      uniform float bridgeEvening;
      uniform float yilingRiver;
      uniform vec3 middleTower,southTower;
      uniform sampler2D photograph;
      ${skyRadianceGLSL}
      void main() {
        vec3 d = normalize(skyPoint - cameraPosition);
        vec3 radiance=skyRadiance(d,dusk,photograph,bridgeEvening);
        float nightHorizon=exp(-max(d.y,0.)*13.);
        radiance=mix(radiance,radiance*.71+vec3(.030,.021,.015)*nightHorizon,aerialNight);
        // The two port photographs have a dark upper sky and a low glow towards the city.
        float upstream=1.-smoothstep(3280.,3970.,cameraPosition.x);
        vec3 quayGlow=mix(vec3(.0024,.0018,.0056),vec3(.011,.0034,.0014),upstream);
        radiance=mix(radiance,radiance*.21+quayGlow*exp(-max(d.y,0.)*7.8),quayNight);
        radiance=mix(radiance,radiance*vec3(.32,.49,.82)+vec3(.004,.012,.030)*nightHorizon,railNight);
        if(yilingRiver>0.) {
          vec3 blue=d-normalize(middleTower-cameraPosition),red=d-normalize(southTower-cameraPosition);
          vec3 haze=vec3(.011,.012,.016)+vec3(.008,.039,.074)*exp(-7.*dot(blue,blue))
            +vec3(.076,.014,.006)*exp(-9.*dot(red,red));
          radiance=mix(radiance,.16*radiance+haze,yilingRiver);
        }
        float upperPool=aerialNight*(1.-smoothstep(250.,770.,length(cameraPosition.xz-vec2(-2100.,-3840.))));
        if(upperPool>.001){
          float city=max(0.,dot(d.xz,vec2(.42,.907)));
          vec2 uv=vec2(fract(atan(d.z,d.x)*.159155+.13),asin(clamp(d.y,-1.,1.))*.318310+.5);
          float cloud=dot(texture2D(photograph,uv).rgb,vec3(.2126,.7152,.0722));
          float low=exp(-pow((max(0.,d.y)-.071)*6.8,2.));
          radiance+=upperPool*city*city*low*(.21+.83*smoothstep(.12,1.5,cloud))*vec3(.095,.040,.011);
        }
        gl_FragColor = vec4(radiance, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(10500, 36, 20), material);
  sky.position.x = 1050;
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);
  return {...material.uniforms,mesh:sky};
}

export function addRiver(scene, renderer, bridgeEvening, quayNight, railNight) {
  const [[bridgeX,bridgeZ],bridgeYaw]=map.bridge;
  const wujiaAvenue=map.wujia.avenue;
  const west=map.north.find(([x])=>x>=wujiaAvenue[0][0]);
  const east=map.north.find(([x])=>x>=wujiaAvenue.at(-1)[0]);
  const reflection = new THREE.WebGLRenderTarget(768, 432, {
    type: THREE.HalfFloatType,
    depthBuffer: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: true,
  });
  const mirrored = new THREE.PerspectiveCamera();
  const textureMatrix = new THREE.Matrix4();
  const [highwayX,,highwayZ]=highwayPoint(0,0);
  const driver = {
    clock: { value: 0 },
    dusk: { value: 0 },
    aerialNight: { value: 0 },
    bridgeEvening,quayNight,railNight,highwayNight:{value:0},
    highwayAxis:{value:new THREE.Vector4(highwayX,highwayZ,...highway.direction)},
    distortion: { value: 1 },
    reflected: { value: reflection.texture },
    reflectedTransform: { value: textureMatrix },
    texel: { value: new THREE.Vector2() },
    lensScale: { value: new THREE.Vector2() },
    boat: { value: new THREE.Vector4(-9999, 0, 1, 0) },
    wakeScale: {value:new THREE.Vector2(1,1)},
    wake: { value: 1 },
    bridgeLine: { value: new THREE.Vector4(bridgeX,bridgeZ,Math.sin(bridgeYaw),Math.cos(bridgeYaw)) },
    wujiaBank: { value: new THREE.Vector4(...west,...east) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms: driver,
    vertexShader: `
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      uniform mat4 reflectedTransform;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        positionOnRiver = world.xyz;
        mirrorUV = reflectedTransform * world;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform sampler2D reflected;
      uniform vec2 texel;
      uniform vec2 lensScale;
      uniform float clock;
      uniform float distortion;
      uniform float dusk;
      uniform float aerialNight;
      uniform float bridgeEvening;
      uniform float quayNight;
      uniform float highwayNight;
      uniform float railNight;
      uniform vec4 highwayAxis;
      uniform vec4 boat;
      uniform vec2 wakeScale;
      uniform float wake;
      uniform vec4 bridgeLine;
      uniform vec4 wujiaBank;
      uniform mat4 reflectedTransform;
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      ${noise}

      // Derivatives of several travelling gravity and capillary waves. Coordinate warping
      // distributes short waves across their crests instead of giving the river a repeating tile.
      vec2 surfaceSlope(vec2 p, float resolved, float footprint) {
        float swell=noise2(p*vec2(.067,.127));
        float shift=noise2(p*vec2(.21,.44)+vec2(21.,13.));
        vec2 bend=p+vec2(3.1,-4.5)*(swell-.5)+vec2(1.0,2.08)*(shift-.5);
        vec2 slope=vec2(.12,.39)*cos(dot(bend,vec2(.14,.47))+clock*.52);
        slope+=vec2(-.16,.35)*cos(dot(bend,vec2(-.44,.92))+clock*1.08+shift*2.2);
        slope+=vec2(.21,-.29)*cos(dot(bend,vec2(.71,-1.74))+clock*1.58+swell*2.0)
          *(1.0-smoothstep(.62,2.7,footprint));
        slope+=vec2(.20,.18)*cos(dot(bend,vec2(-1.83,-3.41))+clock*2.48+shift*4.0)*resolved;
        slope+=vec2(.24,-.15)*cos(dot(bend,vec2(3.8,-7.23))+clock*3.35+swell*5.0)*resolved;
        return slope*(1.-.71*smoothstep(3.6,13.,footprint));
      }

      vec2 bridgeSlope(vec2 p, float footprint) {
        float bend = noise2(p*vec2(.13,.26));
        float gust = noise2(p*vec2(.31,.49)+vec2(11.,39.));
        float rippleScale = 1.-smoothstep(.31,1.84,footprint);
        float wave = dot(p,vec2(.082,.64))+(bend-.5)*2.14;
        float wind = dot(p,vec2(-.158,1.18))+(gust-.5)*2.62;
        float ripples = dot(p,vec2(.34,3.26))+(gust-.5)*3.73;
        vec2 slope = vec2(.085,.39)*cos(wave)+vec2(-.065,.24)*cos(wind);
        slope += vec2(.054,.21)*cos(ripples)*rippleScale;
        return slope*(1.-.66*smoothstep(3.6,13.,footprint));
      }

      vec3 mirrorColor(vec2 uv, float mip) {
        return texture2DLodEXT(reflected,clamp(uv,.002,.998),mip).rgb;
      }

      // At this range the mirror mipmap loses subpixel road lanterns. Find the
      // actual nearest lantern on each rail at this bearing. The half-angle
      // between it and the eye selects the facets returning light to the lens.
      float highwayGlints(vec2 p,vec2 ray,float viewSlope,float footprint,float textureCrest){
        vec2 axis=highwayAxis.zw,across=vec2(-axis.y,axis.x),crossRay=vec2(-ray.y,ray.x);
        float denominator=dot(axis,crossRay);
        if(abs(denominator)<.10)return 0.;
        float sum=0.;
        for(int rail=0;rail<2;rail++){
          vec2 origin=highwayAxis.xy+across*((float(rail)*2.-1.)*${(highway.width/2-highway.lampInset).toFixed(2)});
          float station=dot(p-origin,crossRay)/denominator;
          float pole=${highway.lampStart.toFixed(1)}+${highway.lampStep.toFixed(1)}*floor((station-${highway.lampStart.toFixed(1)})/${highway.lampStep.toFixed(1)}+.5);
          if(pole<0.||pole>${highway.run.toFixed(1)})continue;
          vec2 toLight=origin+axis*pole-p;
          float reach=dot(toLight,ray);
          if(reach<45.)continue;
          float tilt=(${(highway.surface+highway.lampHeight).toFixed(2)}/reach-viewSlope)*.5;
          float breadth=.65+min(reach,1250.)*.0028+min(footprint,3.)*.35;
          float offset=dot(toLight,crossRay)/breadth;
          sum+=exp(-offset*offset-pow(tilt/.039,2.))/(1.+.00066*reach);
        }
        return sum*(.11+.72*textureCrest);
      }

      void main() {
        vec2 p = positionOnRiver.xz, current = p - vec2(clock * 1.11, clock * .14);
        vec3 eye = cameraPosition - positionOnRiver;
        float distanceToEye = length(eye);
        vec3 view = eye / distanceToEye;
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        float lateralFootprint=min(length(dFdx(p)),length(dFdy(p)));
        float fine=1.0-smoothstep(.085,.82,footprint);
        float broad=noise2(current*vec2(.044,.104));
        float flecks=noise2(current*vec2(1.3,3.7));
        vec2 fromBridge=p-bridgeLine.xy;
        float alongRiver=dot(fromBridge,bridgeLine.zw);
        float acrossRiver=dot(fromBridge,vec2(bridgeLine.w,-bridgeLine.z));
        float bridgeReach=1.-smoothstep(370.,860.,abs(alongRiver));
        float bridgeNight=bridgeEvening*(1.-dusk);
        float nearBridgeWater=bridgeReach*(1.-smoothstep(42.,238.,distanceToEye));
        float wujiaWater=smoothstep(wujiaBank.x-200.,wujiaBank.x+80.,p.x)
          *(1.-smoothstep(wujiaBank.z,wujiaBank.z+360.,p.x));
        float bankAlong=clamp((p.x-wujiaBank.x)/(wujiaBank.z-wujiaBank.x),0.,1.);
        float fromBank=p.y-mix(wujiaBank.y,wujiaBank.w,bankAlong);
        float bankCalm=wujiaWater*(1.-smoothstep(35.,395.,fromBank));
        // Quay and park lamps break into narrow bands along the sheltered lower promenade.
        float portReach=smoothstep(4100.,4440.,p.x)*(1.-smoothstep(5900.,6140.,p.x));
        float portBank=mix(-699.,-755.,clamp((p.x-4300.)/1600.,0.,1.));
        float parkWater=portReach*(1.-smoothstep(36.,362.,p.y-portBank));
        wujiaWater=max(wujiaWater,parkWater);
        bankCalm=max(bankCalm,parkWater*.81);
        float mojiWater=smoothstep(1020.,1430.,p.x)*(1.-smoothstep(2450.,2870.,p.x))
          *smoothstep(.36,.86,-view.z)*(1.-.70*dusk);

        vec2 fromBoat = p - boat.xy;
        float along=dot(fromBoat,boat.zw)/wakeScale.x;
        float behind=-along-25.;
        float across = dot(fromBoat, vec2(-boat.w, boat.z))/wakeScale.y;
        float stern=max(0.,behind), side=abs(across);
        float boundary=side-3.5-.236*stern;
        float wakeFade=smoothstep(0.,8.,behind)*(1.-smoothstep(42.,154.,behind))*wake;
        float hullWave=exp(-boundary*boundary/(1.45+.050*stern))*wakeFade;
        float innerWave=exp(-pow((boundary+3.5)/2.3,2.))*wakeFade*.32;
        float foam=hullWave*smoothstep(.35,.83,noise2(vec2(behind*.36,across*.81)-vec2(clock*.62,0.)));
        float wash=(1.-smoothstep(.8,3.8+.076*stern,side))*wakeFade*(1.-smoothstep(13.,77.,behind));
        wash*=.4+.6*flecks;
        float bowDistance=along-26.5;
        float bowCurl=side-(.85+.57*max(0.,-bowDistance)+.059*pow(max(0.,-bowDistance),1.40));
        float bowWash=exp(-pow(bowCurl/1.2,2.))*smoothstep(-15.,-8.,bowDistance)
          *(1.-smoothstep(.1,2.2,bowDistance))*wake;

        vec2 lightRipples=vec2(acrossRiver-clock*.078,alongRiver-clock*1.04);
        float crossRipple=noise2(lightRipples*vec2(.14,1.82)+vec2(19.1,4.3));
        vec2 riverSlope=bridgeSlope(lightRipples,footprint);
        vec2 alongBridge=vec2(bridgeLine.w,-bridgeLine.z);
        vec2 shoreAxis=normalize(wujiaBank.zw-wujiaBank.xy);
        vec2 crossAxis=vec2(-shoreAxis.y,shoreAxis.x);
        vec2 harbor=vec2(dot(current,shoreAxis),dot(current,crossAxis));
        float windPatch=noise2(harbor*vec2(.028,.068)+vec2(7.8,31.));
        // Wind streaks are anchored in metres along the river. Integrate the fine crests
        // over their pixel footprint so a distant shoal doesn't sparkle when the camera turns.
        float train=dot(harbor,vec2(.19,1.12))+3.4*windPatch+2.1*broad-clock*.39;
        float trainWidth=max(.001,fwidth(train));
        float crest=.5+.5*cos(train)*clamp(1.-trainWidth/5.8,0.,1.);
        vec2 cityCurrent=current+wujiaWater*(vec2(3.8,-4.4)*(broad-.5)+crossAxis*(windPatch-.5)*7.);
        vec2 slope=mix(surfaceSlope(cityCurrent,fine,footprint),
          alongBridge*riverSlope.x+bridgeLine.zw*riverSlope.y,bridgeReach*.27+nearBridgeWater*.65);
        slope*=1.+wujiaWater*(windPatch-.54)*(.27+.18*bankCalm);
        slope*=mix(vec2(1.),vec2(.72,1.08),mojiWater);
        slope+=crossAxis*((crest-.5)*(.22+.31*windPatch));
        // At the low port viewpoints the long swells are subdued. Short cross-ripples
        // break up the narrow LED reflections without spreading them across the whole river.
        float quayGrain=noise2(harbor*vec2(.59,1.42)+vec2(windPatch*2.7,broad*1.8));
        float resolved=1.-smoothstep(.45,2.35,lateralFootprint);
        slope=mix(slope,slope*.43+(vec2(quayGrain,flecks)-.5)*.72*resolved,quayNight);
        slope+=vec2(sign(across),-.37)*((hullWave-innerWave)*.37+bowWash*.38);
        float amplitude=(.019+view.y*.041)*distortion*(1.-nearBridgeWater*.11-bankCalm*.24);
        amplitude*=1.-.17*bridgeNight;
        vec3 normal=normalize(vec3(slope.x*amplitude,1.,slope.y*amplitude));
        vec3 ray=reflect(-view,normal);
        vec4 roughProjection=reflectedTransform*vec4(ray,0.);
        vec2 flatUV=mirrorUV.xy/max(.0001,mirrorUV.w);
        vec2 uv=roughProjection.xy/max(.0001,roughProjection.w);
        vec2 boundaryUV=min(flatUV,1.-flatUV);
        float foreground=1.-smoothstep(95.,780.,distanceToEye);
        float drift=noise2(harbor*vec2(.057,.085)+vec2(19.,31.))-.5;
        uv.x+=drift*(.003+.019*foreground)*lensScale.x*distortion*(1.-.54*quayNight);
        uv=mix(flatUV,uv,smoothstep(.002,.038,min(boundaryUV.x,boundaryUV.y)));
        // A grazing view covers metres of water in depth but can still separate two adjacent
        // window stacks across the river. Filter their vertical spread independently.
        float detailFootprint=min(footprint,.62+2.15*lateralFootprint);
        float mip=.45+min(2.55,detailFootprint*.42)+.58*broad-bridgeReach*.23+nearBridgeWater*.49-wujiaWater*(.28-.40*windPatch)
          -bankCalm*.38+mojiWater*.12+aerialNight*.31+.75*bridgeNight;
        float grazing=pow(1.-clamp(view.y,0.,1.),2.);
        vec2 roughness=vec2(.004+.008*windPatch+.014*foreground,
          .007+.0085*broad+.0056*grazing+.010*foreground);
        roughness*=vec2(1.-.22*bankCalm,1.-.16*bridgeReach-.12*mojiWater);
        roughness*=vec2(1.+.20*bridgeNight,1.+.40*bridgeNight);
        roughness*=vec2(1.+1.6*quayNight,1.+.53*quayNight);
        mip+=.62*quayNight;
        vec2 kernel=max(texel,roughness*lensScale)*distortion;
        vec3 sharp=mirrorColor(uv,mip);
        vec3 spread=mirrorColor(uv+vec2(0.,kernel.y*1.72),mip+1.22)*.20;
        spread+=mirrorColor(uv-vec2(0.,kernel.y*1.72),mip+1.22)*.20;
        spread+=mirrorColor(uv+kernel*vec2(.82,.58),mip+1.72)*.14;
        spread+=mirrorColor(uv+kernel*vec2(-.82,-.58),mip+1.72)*.14;
        spread+=mirrorColor(uv+vec2(kernel.x,0.),mip+1.35)*.09;
        spread+=mirrorColor(uv-vec2(kernel.x,0.),mip+1.35)*.09;
        spread+=mirrorColor(uv,mip+2.1)*.14;
        vec3 light=mix(spread,sharp,.47+.19*fine-foreground*.14-nearBridgeWater*.17+bankCalm*.13-mojiWater*.07);
        float source=max(sharp.r,max(sharp.g,sharp.b));
        float sourceMask=smoothstep(.07,.46,source)*(1.-.87*dusk)*distortion;
        vec3 brokenLight=max(sharp-.77*spread-vec3(.010),vec3(0.));
        float facet=smoothstep(.35,.85,crest*.72+broad*.28);
        light+=brokenLight*sourceMask*(.13+1.24*facet)*(.66+.34*grazing);
        light*=1.-sourceMask*(1.-facet)*.21;
        float fresnel=.027+.973*pow(1.-clamp(dot(view,normal),0.,1.),4.52);
        float ripple=clamp(.78+.32*broad+flecks*fine*.15,.65,1.15);
        float radiance=max(light.r,max(light.g,light.b));
        float pool=smoothstep(.16,.63,radiance)*bridgeReach;
        float bands=smoothstep(.21,.81,mix(crossRipple,broad,smoothstep(.54,2.45,footprint)));
        ripple*=1.+pool*(bands*.49-.21);
        light+=spread*pool*(.14+.31*fresnel)*(1.-.58*dusk)*(1.-.30*nearBridgeWater);
        // Preserve the highlights of individual lights without lifting the darker water between them.
        float cityPeak=smoothstep(.105,.54,max(sharp.r,max(sharp.g,sharp.b)))*wujiaWater;
        float cityCrests=noise2(harbor*vec2(.15,1.16)+vec2(23.+windPatch*1.81,5.));
        float resolvedGlints=1.-smoothstep(1.4,4.8,footprint);
        float cityBands=mix(.46,smoothstep(.34,.79,cityCrests),.83*resolvedGlints);
        vec3 highlights=max(sharp-(.73+.12*windPatch)*spread,vec3(0.));
        light+=highlights*cityPeak*(.14+(.64+.71*bankCalm)*cityBands)*(1.-.73*dusk);
        float warmGlint=smoothstep(.018,.20,sharp.r-sharp.b);
        light+=max(sharp-.59*spread,vec3(0.))*bankCalm*warmGlint
          *vec3(.44,.31,.18)*(.55+.45*cityBands)*(1.-.83*dusk);
        ripple*=1.+wujiaWater*(.28*(windPatch-.50)-cityPeak*.32*(1.-cityBands));

        // Reflected hillside lights collect on long wave crests and break up in the darker troughs.
        vec2 shoreCurrent=current+vec2(3.9,-4.3)*(broad-.5);
        float waveCrests=noise2(shoreCurrent*vec2(.079,1.19));
        float brightCrests=mix(.46,smoothstep(.31,.78,waveCrests),1.-smoothstep(1.6,6.3,footprint));
        float reach=smoothstep(128.,348.,distanceToEye);
        vec3 hillGlints=max(sharp-.76*spread-vec3(.014),vec3(0.));
        light+=hillGlints*mojiWater*(.07+.36*brightCrests)*(.32+.68*reach);
        ripple*=1.-mojiWater*(.29*(1.-reach)+.15*(1.-brightCrests));
        // Aerial distance integrates many small ripples across each tower light.
        light=mix(light,spread,.55*bridgeNight*smoothstep(.07,.50,radiance));
        light=mix(light,spread,.66*quayNight);
        vec3 hue=light/max(.001,max(light.r,max(light.g,light.b)));
        light*=mix(vec3(1.),(.88+.48*(quayGrain-.5)*resolved)*sqrt(hue),quayNight);
        vec3 darkWater=mix(vec3(.004,.009,.014),vec3(.018,.029,.044),dusk);
        darkWater=mix(darkWater,vec3(.003,.0055,.010),aerialNight);
        // Only twilight supplies broad blue fill. At night the open channel
        // reflects the dark sky between the streaks from the actual fixtures.
        float channelLight=.87+.14*windPatch+.10*broad+(crest-.5)*(.24+.21*windPatch);
        darkWater+=bridgeEvening*dusk*vec3(.011,.023,.030)*channelLight;
        darkWater=mix(darkWater,vec3(.0168,.0176,.0156)*channelLight,bridgeNight);
        float reflectance=mix(.45+.60*fresnel,.24+.74*fresnel,nearBridgeWater);
        reflectance*=1.-aerialNight*.11;
        reflectance+=bridgeEvening*(.10+.18*facet)*smoothstep(.04,.40,radiance);
        float lampStreak=smoothstep(.055,.48,radiance);
        float nightReflectance=mix(.22+.46*fresnel,.33+.07*facet+.10*fresnel,lampStreak);
        reflectance=mix(reflectance,nightReflectance,bridgeNight);
        vec3 color=darkWater + light*reflectance*ripple*vec3(1.043,.99,.966);
        if(railNight>.001) {
          // Blue foreground and green water beyond the shared pier in the registered night view.
          float beforeBridge=1.-smoothstep(7310.,7480.,positionOnRiver.x);
          float nearBank=1.-smoothstep(-710.,-475.,positionOnRiver.z);
          vec3 beyond=mix(vec3(.003,.013,.047),vec3(.002,.038,.042),nearBank);
          vec3 washColor=mix(beyond,vec3(.006,.035,.126),beforeBridge);
          color+=railNight*washColor*(.22+.75*broad+.40*windPatch+.48*brightCrests);
        }
        if(highwayNight>.001){
          vec2 sight=-view.xz/max(length(view.xz),.001);
          float currentPatch=noise2(harbor*vec2(.006,.013)+vec2(3.2,8.1));
          float textureCrest=smoothstep(.39,.79,.68*cityCrests+.32*windPatch);
          float fleck=highwayGlints(p,sight,view.y/max(length(view.xz),.001),lateralFootprint,textureCrest);
          color+=vec3(.33,.112,.018)*fleck*highwayNight*(.22+.93*smoothstep(.23,.75,currentPatch));
        }
        color+=vec3(.065,.084,.093)*(foam*.53+wash*.44+bowWash*fine*.41);
        float fog=1.-exp(-distanceToEye*.00020);
        vec3 waterHaze=mix(vec3(.027,.033,.048),vec3(.072,.089,.121),dusk);
        color=mix(color,mix(waterHaze,vec3(.025,.024,.024),bridgeNight),fog*.71);
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(56000, 36000), material);
  surface.rotation.x = -Math.PI / 2;
  surface.position.x = 1350;
  scene.add(surface);
  const direction = new THREE.Vector3();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const waterPlane = new THREE.Plane();
  const clip = new THREE.Vector4(), q = new THREE.Vector4();
  const lastEye = new THREE.Vector3(), lastRotation = new THREE.Quaternion(), lastProjection = new THREE.Matrix4();
  const maxTurn = Math.cos(THREE.MathUtils.degToRad(3) / 2);
  let lastCapture = -Infinity, lastDusk, previousFrame = 0, averageFrame = 1000 / 60;
  let movingUntil = 0, hadMargin = false;

  function invalidate() {
    lastCapture = -Infinity;
    movingUntil = 0;
  }

  function resize(width, height, scale) {
    const w = Math.max(256, Math.round(width * scale));
    const h = Math.max(144, Math.round(height * scale));
    reflection.setSize(w, h);
    driver.texel.value.set(1 / w, 1 / h);
    invalidate();
  }

  function reflect(camera, exact = false) {
    const now = performance.now();
    const elapsed = now - previousFrame;
    previousFrame = now;
    if (elapsed > 0 && elapsed < 120) averageFrame += (elapsed - averageFrame) * .10;
    // Waves still run at the display rate. Reproject the last shoreline capture
    // for nearby frames, keeping its texture and matrix together.
    const distanceSq = lastEye.distanceToSquared(camera.position);
    const rotationDot = Math.abs(lastRotation.dot(camera.quaternion));
    if (Number.isFinite(lastCapture) && (distanceSq > .000001 || rotationDot < .99999999)) movingUntil = now + 100;
    const margin = !exact && now < movingUntil;
    const interval = Math.max(1000 / 24, Math.min(100, averageFrame * 2));
    if (!exact && margin === hadMargin && now - lastCapture < interval && lastDusk === driver.dusk.value &&
        distanceSq < 4 && rotationDot > maxTurn &&
        lastProjection.equals(camera.projectionMatrix)) return;
    lastCapture = exact ? -Infinity : now;
    lastDusk = driver.dusk.value;
    lastEye.copy(camera.position);
    lastRotation.copy(camera.quaternion);
    lastProjection.copy(camera.projectionMatrix);
    hadMargin = margin;
    camera.getWorldDirection(direction);
    mirrored.position.copy(camera.position);
    mirrored.position.y *= -1;
    direction.y *= -1;
    mirrored.up.set(0, -1, 0);
    mirrored.lookAt(direction.add(mirrored.position));
    mirrored.updateMatrixWorld();
    mirrored.projectionMatrix.copy(camera.projectionMatrix);
    if (margin) {
      mirrored.projectionMatrix.elements[0] /= 1.10;
      mirrored.projectionMatrix.elements[5] /= 1.10;
    }
    driver.lensScale.value.set(mirrored.projectionMatrix.elements[0]*.5,mirrored.projectionMatrix.elements[5]*.5);
    textureMatrix.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
    textureMatrix.multiply(mirrored.projectionMatrix).multiply(mirrored.matrixWorldInverse);

    waterPlane.copy(plane).applyMatrix4(mirrored.matrixWorldInverse);
    clip.set(waterPlane.normal.x, waterPlane.normal.y, waterPlane.normal.z, waterPlane.constant);
    const p = mirrored.projectionMatrix.elements;
    q.set((Math.sign(clip.x)+p[8])/p[0], (Math.sign(clip.y)+p[9])/p[5], -1, (1+p[10])/p[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    p[2] = clip.x;
    p[6] = clip.y;
    p[10] = clip.z + 1 - .002;
    p[14] = clip.w;
    surface.visible = false;
    const target = renderer.getRenderTarget();
    renderer.setRenderTarget(reflection);
    renderer.render(scene, mirrored);
    renderer.setRenderTarget(target);
    surface.visible = true;
  }

  return { driver, resize, reflect, invalidate };
}
