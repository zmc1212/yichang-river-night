import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { addRiverHaze } from './atmosphere.js';
import { addRiver, addSky } from './river.js';
import { loadSurfaces } from './surfaces.js';
import { pagodaDetail } from './pagoda-detail.js';
import {nextPaint,sceneLoader} from './loading.js';
import {prepareRenderer,waitForFrame} from './prepare-renderer.js';
import { makeWorld } from './world.js';
import { aerialView, bankView, boatView, detailView, filmShots, filmView, homeBridgeView, mojiView, navigate, northBankView, pavilionView, pierView, riverbanksView, routeState, southBankView, station, stops, tourView, waterfrontWalkView } from './tour.js';
import { walkLength, walkStation, walkStops } from './walk-layout.js';
import { avenueLength, avenueStop, avenueStops, avenueView, yilingStop } from './avenue-layout.js';
import {flightTimeline} from './avenue-flight.js';
import {yilingStayViews,yilingTowerViews} from './bridge-layout.js';
import {reachStart,reachEnd,reachStops} from './zhongnan-layout.js';
import {createImmersiveUI} from './immersive-ui.js';

const $=id=>document.getElementById(id);
const canvas=$('view'), stage=$('stage');
const loading=sceneLoader(stage);
const query=new URLSearchParams(location.search);
const recording=query.has('film');
const stationViews={
  pavilion:{view:pavilionView,stop:0,title:'镇江阁 · 楼体光影',note:'从江面看金檐和山水光纹，切到黄昏可看屋瓦本色。'},
  banks:{view:riverbanksView,stop:2},
  north:{view:northBankView, stop:3, title:'江北主城', note:'九码头、万达广场与宜昌国际广场。'},
  south:{view:southBankView, stop:3, title:'点军南岸', note:'从江北高处看夷陵长江大桥、江面倒影和国华锦都。'},
  moji:{view:mojiView, stop:2, title:'磨基山', note:'隔江看山脊点光、山顶塔灯与临江观景台。'},
  pier:{view:pierView,stop:3,title:yilingStop.riverDetail.title,note:yilingStop.riverDetail.note},
};
const requestedView=query.get('view');
const openStation=!recording&&Object.prototype.hasOwnProperty.call(stationViews,requestedView)?stationViews[requestedView]:null;
const openAvenue=!recording&&requestedView==='avenue';
const openReach=openAvenue&&query.get('section')==='wanda-zhongnan';
const openWalk=!recording&&(requestedView==='walk'||openAvenue);
const openHome=!recording&&!openWalk&&!openStation&&requestedView!=='route';
const avenueSides=['land','river','aerial'];
const requestedSide=query.get('from');
const openAvenueSide=openAvenue&&avenueSides.includes(requestedSide)?requestedSide:'land';
const openWalkStop=openWalk?(openReach?reachStops:openAvenue?avenueStops:walkStops).find(stop=>stop.key===query.get('stop')):null;
function stopDetail(stop,side,key) {
  const first=side==='land'?stop?.detail:side==='river'?stop?.riverDetail:stop?.aerialDetail;
  if(key===undefined||first?.key===key)return first;
  if(yilingStayViews.includes(first))return yilingStayViews.find(view=>view.key===key);
}
const openWalkDetail=query.has('detail')?stopDetail(openWalkStop,openAvenueSide,query.get('detail'))??null:null;
const sceneButtons=[...document.querySelectorAll('[data-scene]')];
const viewpointButtons=[...document.querySelectorAll('[data-viewpoint]')];
const routeButtons=[...document.querySelectorAll('[data-stop]')];
const routeProgress=$('progress');
const stopProgress=[...stops.map(stop=>stop.mark),1];
const sliderMarks=[0,321,643,938,1000];
const modeButtons=[...document.querySelectorAll('[data-mode]')];
const avenueSideButtons=[...document.querySelectorAll('[data-avenue-side]')];
const mojiColorButtons=[...document.querySelectorAll('[data-moji-color]')];
const bankButtons=[...document.querySelectorAll('[data-bank]')];
const bankLabels={
  north:{title:'江心 · 伍家岗北岸',note:'九码头的暖灯往东接上万达楼群和国际广场的蓝色幕墙。'},
  south:{title:'江心 · 点军南岸',note:'顺着山脊看国华锦都的金色楼冠，桥灯映在右侧江面。'},
};
const clamp=THREE.MathUtils.clamp;

function interpolateProgress(value,from,to) {
  const index=Math.min(from.findLastIndex(mark=>mark<=value),from.length-2);
  const fraction=(value-from[index])/(from[index+1]-from[index]);
  return THREE.MathUtils.lerp(to[index],to[index+1],fraction);
}

const state={
  progress:openHome||openWalk?stops[3].mark:openStation?stops[openStation.stop].mark:0,
  mode:openHome?'home':openWalk?'walktour':openStation?requestedView:'route', playing:false, time:0, dusk:0,
  yaw:0, pitch:0, walkX:-47, walkDistance:openWalkStop?.distance??(openReach?reachStart:0), walkDetail:openWalkDetail, boatX:11,
  reach:openReach,
  avenue:openAvenue, avenueSide:openAvenueSide,
  bank:requestedView==='banks'&&query.get('bank')==='south'?'south':'north',
};

async function setup() {
  const ui=createImmersiveUI(stage,{home:openHome,recording});
  loading.open();
  await loading.step(1,'启动三维渲染');
  const scene=new THREE.Scene();
  scene.fog=new THREE.FogExp2('#48556c',.00048);
  const defaultNear=.18;
  const camera=new THREE.PerspectiveCamera(45,1,defaultNear,12000);
  const renderer=new THREE.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false,antialias:false});
  let generation=0,ready=false,initialized=false;
  function checkContext(ticket) {
    if(ticket!==generation||renderer.getContext().isContextLost()) throw new DOMException('WebGL context lost','AbortError');
  }
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    generation++;
    ready=false;
    ui.setReady(false);
    delete document.body.dataset.ready;
    loading.fail('图形设备已暂停，可重新加载场景。');
  });
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.16;
  const target=new THREE.WebGLRenderTarget(1,1,{type:THREE.HalfFloatType,depthBuffer:true});
  target.samples=4;
  const composer=new EffectComposer(renderer,target);
  const beauty=new RenderPass(scene,camera);
  const bloom=new UnrealBloomPass(new THREE.Vector2(1,1),.64,.67,.71);
  composer.addPass(beauty);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  await loading.step(3,'读取江岸纹理');
  const maps=await loadSurfaces((done,total)=>loading.update(3+17*done/total,'读取江岸纹理',`${done} / ${total} 张`));
  const pagoda=pagodaDetail(renderer,maps,avenueStops.find(stop=>stop.key==='tower').distance);
  if(openAvenue)pagoda.update(state.walkDistance);
  checkContext(0);
  await loading.step(20,'准备夜空与江面环境光');
  const {dusk:sky,aerialNight:skyNight,bridgeEvening:skyEvening,yilingRiver:skyBridgeRiver,quayNight:skyQuay,railNight:skyRail,mesh:skyMesh}=addSky(scene,maps.sky);
  const skyScene=new THREE.Scene();
  skyScene.add(skyMesh.clone());
  let environment;
  function prepareEnvironment() {
    const previousDusk=sky.value,previousNight=skyNight.value,previousEvening=skyEvening.value,previousQuay=skyQuay.value;
    const previousRail=skyRail.value,previousBridgeRiver=skyBridgeRiver.value;
    sky.value=skyNight.value=skyEvening.value=skyQuay.value=skyRail.value=skyBridgeRiver.value=0;
    const pmrem=new THREE.PMREMGenerator(renderer);
    try {
      environment?.dispose();
      environment=pmrem.fromScene(skyScene,.032,.1,18000);
      scene.environment=environment.texture;
    } finally {
      pmrem.dispose();
      sky.value=previousDusk;
      skyNight.value=previousNight;
      skyEvening.value=previousEvening;
      skyQuay.value=previousQuay;
      skyRail.value=previousRail;
      skyBridgeRiver.value=previousBridgeRiver;
    }
  }
  prepareEnvironment();
  const river=addRiver(scene,renderer,skyEvening,skyQuay,skyRail);
  const world=await makeWorld(scene,maps,recording?null:renderer,skyEvening,async(index,label)=>{
    checkContext(0);
    await loading.step(24+index*4,label);
  });
  addRiverHaze(scene);
  // The main view and the planar reflection share one update of the world transforms.
  scene.matrixAutoUpdate=false;
  scene.matrixWorldAutoUpdate=false;
  const direction=new THREE.Vector3(), forward=new THREE.Vector3(), euler=new THREE.Euler(0,0,0,'YXZ');
  const nightHaze=new THREE.Color('#313b50'), duskHaze=new THREE.Color('#606d82');
  const aerialHaze=new THREE.Color('#3d3d4a');
  const railHaze=new THREE.Color('#263c60');
  const quayHaze=new THREE.Color('#23202e');
  const bridgeHaze=new THREE.Color('#332f31');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch=matchMedia('(pointer:coarse)');
  let bankTurn=state.bank==='south'?1:0;
  const mojiColor=new THREE.Vector3(1,0,0), targetMojiColor=mojiColor.clone();
  const held=new Set();
  const walkProgress=$('walk-progress');
  const walkDetail=$('walk-detail');
  const stayViews=$('stay-views');
  const stayTower=$('stay-tower');
  const placeNote=$('place-note');
  const stayButtons=[...stayViews.querySelectorAll('button')];
  const routeStops=()=>state.reach?reachStops:state.avenue?avenueStops:walkStops;
  const routeStart=()=>state.reach?reachStart:0;
  const routeEnd=()=>state.reach?reachEnd:state.avenue?avenueLength:walkLength;
  const onFlightRoute=()=>state.mode==='walktour'&&state.avenue&&state.avenueSide==='aerial';
  const flightButton=$('flight-play');
  let flight=null,timetable=null;
  function showFlightState() {
    flightButton.setAttribute('aria-pressed',String(Boolean(flight)));
    flightButton.querySelector('use').setAttribute('href',flight?'#icon-pause':'#icon-play');
    flightButton.querySelector('span').textContent=flight?'暂停航线':'播放航线';
  }
  function pauseFlight() {
    if(!flight)return;
    flight=null;
    showFlightState();
  }
  function startFlight() {
    const start=routeStart(),end=routeEnd(),aspect=camera.aspect;
    if(!timetable||timetable.start!==start||timetable.end!==end||timetable.aspect!==aspect) {
      timetable={start,end,aspect,track:flightTimeline(start,end,aspect,routeStops())};
    }
    if(state.walkDistance>=end)setWalkDistance(start,true);
    held.clear();
    flight={time:timetable.track.timeAt(state.walkDistance),tick:performance.now()};
    showFlightState();
  }
  function toggleFlight() {
    if(flight)pauseFlight();else if(onFlightRoute())startFlight();
  }
  flightButton.addEventListener('click',toggleFlight);
  document.addEventListener('visibilitychange',()=>{if(flight)flight.tick=performance.now();});
  function currentWalkStop() {
    if(!state.avenue)return walkStation(state.walkDistance);
    return avenueStop(state.walkDistance,routeStops());
  }
  let walkButtons;
  let activeWalkStop, displayedWalkDistance;
  function setWalkControls() {
    const title=state.reach?'万达 → 中南路':state.avenue?'沿江大道全线':'万达 → 镇江阁';
    $('walk-title').textContent=title;
    $('walk-dock').setAttribute('aria-label',title+'路线');
    $('walk-dock').classList.toggle('short-reach',state.reach);
    $('walk-dock').classList.toggle('full-avenue',state.avenue&&!state.reach);
    $('walk-dock').classList.toggle('aerial-route',state.avenue&&state.avenueSide==='aerial');
    walkProgress.labels[0].textContent=state.avenueSide==='aerial'?'沿江航拍里程':state.avenue?'沿江大道里程':'滨江步行里程';
    walkProgress.min=routeStart();walkProgress.max=routeEnd();
    activeWalkStop=null; displayedWalkDistance=null;
    walkButtons=routeStops().map(stop=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=stop.short;
      button.title=stop.title;
      button.addEventListener('click',()=>setWalkDistance(stop.distance,true));
      return button;
    });
    $('walk-stops').replaceChildren(...walkButtons);
  }
  setWalkControls();
  let currentView, previous=performance.now(), pointer=null, toastTimer;

  function resize() {
    const width=stage.clientWidth, height=stage.clientHeight;
    const renderScale=recording?1:Math.min(1.45,window.devicePixelRatio||1,1800/width,1300/height);
    renderer.setPixelRatio(renderScale);
    renderer.setSize(width,height,false);
    composer.setPixelRatio(renderScale);
    composer.setSize(width,height);
    river.resize(width*renderScale,height*renderScale,touch.matches?.52:.66);
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    if(flight&&timetable.aspect!==camera.aspect)startFlight();
  }

  function prepareView(view, {yaw=0,pitch=0,distortion=1,wake=1}={}) {
    currentView=view;
    camera.position.set(...view.eye);
    if (camera.aspect<.84&&state.mode!=='walktour'&&state.mode!=='banks'&&state.mode!=='pier'&&!view.bridgeEvening) camera.position.z+=1.1;
    direction.set(...view.target).sub(camera.position).normalize();
    euler.set(clamp(Math.asin(direction.y)+pitch,-1.32,1.32),Math.atan2(-direction.x,-direction.z)+yaw,0,'YXZ');
    camera.rotation.copy(euler);
    camera.fov=view.horizontalFov
      ? THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(view.horizontalFov)*.5)/camera.aspect))
      : view.fov+(camera.aspect<.84?8:0);
    camera.near=view.near??defaultNear;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const dusk=view.dusk??state.dusk;
    const evening=Number(view.bridgeEvening??0);
    skyBridgeRiver.value=(view.yilingRiver??0)*(1-dusk);
    const aerialNight=view.aerial?(1-dusk)*(1-evening):0;
    const bridgeNight=Math.max(evening*(1-dusk),.80*skyBridgeRiver.value);
    skyQuay.value=Math.max(view.quayNight??0,.65*(view.pavilionNight??0),view.highwayNight??0)*(1-dusk);
    skyRail.value=(view.railNight??0)*(1-dusk);
    scene.fog.color.copy(view.aerial?aerialHaze:nightHaze).lerp(bridgeHaze,Math.max(evening,skyBridgeRiver.value)).lerp(quayHaze,skyQuay.value).lerp(railHaze,skyRail.value).lerp(duskHaze,dusk);
    scene.fog.density=(view.fogDensity??.00048)+.00034*bridgeNight;
    scene.environmentIntensity=.64-.43*bridgeNight;
    renderer.toneMappingExposure=1.20-dusk*.10-aerialNight*.08-.34*bridgeNight;
    bloom.strength=(state.mode==='walktour'?.53:.65)-dusk*.27+aerialNight*.14-.35*bridgeNight-.12*skyQuay.value;
    bloom.threshold=.70+dusk*.20+.23*bridgeNight+.15*skyQuay.value;
    bloom.radius=.67-.36*bridgeNight;
    sky.value=dusk;
    skyNight.value=river.driver.aerialNight.value=aerialNight;
    river.driver.highwayNight.value=Math.max(view.highwayNight??0,
      THREE.MathUtils.smoothstep(view.avenueDistance??0,21190,22250))*(1-dusk);
    skyEvening.value=evening;
    river.driver.clock.value=view.time;
    river.driver.dusk.value=dusk;
    river.driver.distortion.value=distortion;
    river.driver.wake.value=wake;
    const pavilionShow=state.mode==='pavilion'||(state.mode==='walktour'&&state.walkDetail?.key==='show');
    world.update({...view,dusk,mojiColors:state.mode==='moji'?mojiColor:null,pavilionShow,
      pavilionTime:reduced?0:view.time},river);
    scene.updateMatrixWorld();
    world.selectLights?.(camera.position,view.avenueDistance,dusk,pavilionShow);
  }

  function draw(view,options,forceReflection=recording) {
    pagoda.update(view.avenueDistance);
    prepareView(view,options);
    river.reflect(camera,forceReflection);
    composer.render();
  }

  let avenueCamera;
  function getView() {
    const route=routeState(state.progress,state.time);
    if(state.mode==='home') return {...route,...homeBridgeView(camera.aspect)};
    if(state.mode==='walktour') {
      const detail=state.walkDetail;
      if(detail) {
        return {...route,...detailView(detail,camera.aspect),avenueDistance:state.avenue?state.walkDistance:undefined,
          avenueFromRiver:state.avenue&&state.avenueSide==='river'};
      }
      if(state.avenue) {
        const {walkDistance:distance,avenueSide:side,reach}=state;
        const aspect=camera.aspect;
        if(!avenueCamera||avenueCamera.distance!==distance||avenueCamera.side!==side||
            avenueCamera.reach!==reach||avenueCamera.aspect!==aspect) {
          avenueCamera={distance,side,reach,aspect,view:avenueView(distance,aspect,side,reach)};
        }
        return {...route,...avenueCamera.view,avenueDistance:distance,avenueFromRiver:side==='river'};
      }
      return {...route,...waterfrontWalkView(state.walkDistance,camera.aspect)};
    }
    if(state.mode==='walk') return {...route,...bankView(state.walkX)};
    if(state.mode==='aerial') return {...route,...aerialView(state.progress,camera.aspect)};
    const shore=stationViews[state.mode];
    if(shore) return {...route,...shore.view(camera.aspect,bankTurn,state.time)};
    if(state.mode==='boat') return {...route,...boatView(state.boatX,state.time,route.channel),boatX:state.boatX};
    return {...route,...tourView(state.progress,camera.aspect)};
  }

  function refreshWalk() {
    const stop=currentWalkStop();
    if(stop!==activeWalkStop) {
      activeWalkStop=stop;
      walkButtons.forEach((button,index)=>{
        if(routeStops()[index]===stop) button.setAttribute('aria-current','location');
        else button.removeAttribute('aria-current');
      });
    }
    const place=state.walkDetail??stop;
    const note=(state.avenueSide==='aerial'?place.aerialNote:state.avenueSide==='river'?place.riverNote:null)??place.note;
    $('reach-link').hidden=!(state.avenue||stop.key==='wanda');
    $('reach-link').textContent=state.reach?'回到大道全线':'万达 → 中南路';
    if($('place').textContent!==place.title) $('place').textContent=place.title;
    if(placeNote.textContent!==note) placeNote.textContent=note;
    const side=state.avenue?state.avenueSide:'land';
    const nearby=Math.abs(state.walkDistance-stop.distance)<24?stopDetail(stop,side):null;
    walkDetail.hidden=!nearby;
    stayViews.hidden=!yilingStayViews.includes(state.walkDetail);
    stayTower.hidden=!yilingTowerViews.includes(state.walkDetail);
    placeNote.classList.toggle('tower-note',!stayTower.hidden);
    if(!stayTower.hidden&&stayTower.value!==state.walkDetail.key) stayTower.value=state.walkDetail.key;
    if(!stayViews.hidden) {
      const tab=stayTower.hidden?state.walkDetail.key:'tower-sockets';
      for(const button of stayButtons) button.setAttribute('aria-pressed',String(button.dataset.stayView===tab));
    }
    if(nearby) {
      const back=side==='river'?'回到江面':side==='aerial'?'回到航拍':state.avenue?'回到岸上':'回到江边';
      const label=state.walkDetail?back:nearby.button;
      if(walkDetail.textContent!==label) walkDetail.textContent=label;
    }
    const meters=Math.round(state.walkDistance-routeStart());
    if(meters!==displayedWalkDistance) {
      displayedWalkDistance=meters;
      $('walk-distance').value=`${((state.walkDistance-routeStart())/1000).toFixed(2)} / ${((routeEnd()-routeStart())/1000).toFixed(2)} 公里`;
      walkProgress.setAttribute('aria-valuetext',state.avenue?`沿线里程 ${meters} 米`:`已走 ${meters} 米`);
    }
    walkProgress.value=state.walkDistance;
  }

  let lastAvenueView;
  function rememberAvenueView() {
    if(state.mode==='walktour'&&state.avenue&&!state.reach) {
      lastAvenueView={distance:state.walkDistance,side:state.avenueSide};
    }
  }
  rememberAvenueView();

  function setWalkDistance(distance,resetLook=false,fromFlight=false) {
    if(!fromFlight)pauseFlight();
    state.walkDistance=clamp(distance,routeStart(),routeEnd());
    if(resetLook||state.walkDetail) {
      state.yaw=state.pitch=0;
      river.invalidate();
    }
    state.walkDetail=null;
    rememberAvenueView();
    refreshWalk();
  }

  let previousNightView;
  function rememberNightView() {
    if(ui.home||state.mode==='walktour')return;
    const {mode,progress,yaw,pitch}=state;
    previousNightView={mode,progress,yaw,pitch};
  }

  function currentScene() {
    if(state.mode!=='walktour') return 'night';
    return state.reach?'reach':state.avenue?'avenue':'walk';
  }

  function enterWalk(avenue=false,side='land',reach=false,at=0) {
    rememberNightView();
    state.avenue=avenue;
    state.reach=reach;
    state.avenueSide=side;
    setWalkControls();
    state.mode='walktour';
    state.playing=false;
    state.progress=stops[3].mark;
    held.clear();
    setWalkDistance(at,true);
    refresh();
  }

  function enterAvenue(reach,savedView) {
    const onAvenue=state.mode==='walktour'&&state.avenue;
    const inReach=onAvenue&&state.walkDistance>=reachStart&&state.walkDistance<=reachEnd;
    const distance=savedView?.distance??(inReach?state.walkDistance:reach?reachStart:0);
    const side=savedView?.side??(onAvenue?state.avenueSide:state.mode==='banks'?'river':'land');
    enterWalk(true,side,reach,distance);
  }

  function selectScene(scene) {
    if(scene===currentScene()&&!ui.home)return;
    if(scene==='night') {
      held.clear();
      if(previousNightView) {
        Object.assign(state,previousNightView);
        state.playing=false;
        refresh();
      } else {
        setStop(0);
      }
    } else if(scene==='walk') {
      enterWalk();
    } else if(scene==='avenue') {
      enterAvenue(false,lastAvenueView);
    } else {
      enterAvenue(true);
    }
    ui.enterScene();
  }

  function returnHome() {
    rememberNightView();
    held.clear();
    state.mode='home';
    state.progress=stops[3].mark;
    state.playing=false;
    state.yaw=state.pitch=0;
    ui.showHome();
    refresh();
    document.querySelector('.identity').focus({preventScroll:true});
  }

  function refresh() {
    river.invalidate();
    flightButton.hidden=!onFlightRoute();
    if(flightButton.hidden)pauseFlight();
    const i=station(state.progress);
    const stop=stops[i];
    const shore=state.mode==='home'?{title:'夷陵长江大桥',note:'从江南沿桥面望向江北城区。'}:
      state.mode==='banks'?bankLabels[state.bank]:stationViews[state.mode];
    const walking=state.mode==='walktour';
    if(walking) refreshWalk();
    else {
      activeWalkStop=null;
      stayViews.hidden=true;
      stayTower.hidden=true;
      placeNote.classList.remove('tower-note');
      walkDetail.hidden=state.mode!=='home'&&!(state.mode==='route'&&i===3&&!state.playing);
      if(!walkDetail.hidden)walkDetail.textContent=yilingStop.detail.button;
      $('reach-link').hidden=true;
      $('place').textContent=shore?.title??stop.title;
      placeNote.textContent=shore?.note??stop.sub;
    }
    updateRouteProgress();
    routeProgress.setAttribute('aria-valuetext',stop.title);
    $('play').setAttribute('aria-pressed',String(state.playing));
    const playLabel=state.playing?'暂停夜游':'自动夜游';
    if($('play-label').textContent!==playLabel) {
      $('play-label').textContent=playLabel;
      $('play-icon').setAttribute('href',state.playing?'#icon-pause':'#icon-play');
    }
    stage.dataset.mode=state.mode;
    stage.dataset.station=String(i);
    const scene=currentScene();
    sceneButtons.forEach(button=>{
      if(button.dataset.scene===scene) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
    viewpointButtons.forEach(button=>{
      if(button.dataset.viewpoint===state.mode) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
    $('movement').hidden=state.mode!=='walk'&&!walking;
    $('night-dock').hidden=walking;
    $('walk-dock').hidden=!walking;
    $('avenue-views').hidden=!walking||!state.avenue;
    for(const button of avenueSideButtons)
      button.setAttribute('aria-pressed',String(button.dataset.avenueSide===state.avenueSide));
    $('open-north-walk').hidden=state.mode!=='north';
    $('moji-colors').hidden=state.mode!=='moji';
    $('riverbanks').hidden=state.mode!=='banks';
    stage.querySelector('.location').classList.toggle('has-controls',walking||!walkDetail.hidden||['north','moji','banks'].includes(state.mode));
    bankButtons.forEach(button=>button.setAttribute('aria-pressed',String(state.bank===button.dataset.bank)));
    routeButtons.forEach((button,j)=>{
      if(i===j)button.setAttribute('aria-current','location');
      else button.removeAttribute('aria-current');
    });
    modeButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===state.mode)));
  }

  function updateRouteProgress() {
    const mark=Math.round(interpolateProgress(state.progress,stopProgress,sliderMarks)*2)/2;
    routeProgress.value=mark;
    const index=sliderMarks.indexOf(mark);
    routeProgress.parentElement.classList.toggle('at-stop',index>=0&&index<stops.length);
  }

  function setStop(index) {
    state.progress=stops[index].mark;
    state.mode='route';
    state.playing=false;
    state.yaw=state.pitch=0;
    refresh();
  }

  function setMode(mode,force=false) {
    if (state.mode===mode&&!force) {
      state.mode='route';
    } else {
      const i=station(state.progress);
      state.mode=mode;
      if(mode==='pavilion') setDusk(0);
      if(mode==='banks') bankTurn=state.bank==='south'?1:0;
      if(mode==='walk') {
        state.walkX=[41,34,1501,2548][i];
        state.yaw=i===0||i===1?Math.PI+.26:i===3?-.81:0;
      }
      if(mode==='boat') state.boatX=routeState(state.progress,state.time).boatX;
    }
    state.playing=false;
    state.pitch=0;
    if(mode!=='walk'||state.mode==='route') state.yaw=0;
    refresh();
  }

  function animate(now) {
    const elapsed=Math.max(0,(now-previous)/1000);
    const dt=Math.min(.050,elapsed);
    previous=now;
    if(ready&&!document.hidden&&!document.querySelector('dialog[open]')) {
      state.time+=dt;
      if(state.mode==='banks') {
        const target=state.bank==='south'?1:0;
        const step=elapsed/1.15;
        bankTurn=reduced?target:bankTurn+clamp(target-bankTurn,-step,step);
      }
      if(state.mode==='moji') mojiColor.lerp(targetMojiColor,reduced?1:1-Math.exp(-dt*6.3));
      if(flight) {
        flight.time+=clamp((now-flight.tick)/1000,0,.50);
        flight.tick=now;
        setWalkDistance(timetable.track.distanceAt(flight.time),false,true);
        if(flight.time>=timetable.track.duration)pauseFlight();
      }
      if(state.playing) {
        const was=station(state.progress);
        state.progress=Math.min(1,state.progress+dt/64);
        if(state.progress===1) {
          state.playing=false;
          refresh();
        } else if(was!==station(state.progress)) {
          state.yaw=state.pitch=0;
          refresh();
        } else {
          updateRouteProgress();
        }
      }
      if(state.mode==='boat') {
        const next=state.boatX+6.1*dt;
        if(next>4210) state.boatX=stops[station(state.progress)].boatX;
        else state.boatX=next;
      }
      if(state.mode==='walk'||state.mode==='walktour') {
        const move=Number(held.has('forward'))-Number(held.has('back'));
        if(move) {
          const delta=move*dt*4.6;
          if(state.mode==='walktour') setWalkDistance(state.walkDistance+delta);
          else state.walkX=navigate(state.walkX,delta);
        }
      }
      const turn=Number(held.has('right'))-Number(held.has('left'));
      state.yaw-=turn*dt*1.24;
      draw(getView(),state);
    } else if(flight)flight.tick=now;
    requestAnimationFrame(animate);
  }

  function togglePlay() {
    if(ui.home||state.progress>=1)state.progress=0;
    if(ui.home)ui.enterScene();
    state.mode='route';
    state.playing=!state.playing;
    state.yaw=state.pitch=0;
    refresh();
  }

  function toast(message) {
    clearTimeout(toastTimer);
    $('toast').textContent=message;
    $('toast').hidden=false;
    toastTimer=setTimeout(()=>$('toast').hidden=true,2100);
  }

  async function audioToggle() {
    const pressed=$('sound').getAttribute('aria-pressed')==='true';
    try{
      if(!ambientAudio) ambientAudio=createAudio();
      if(pressed) await ambientAudio.suspend();
      else await ambientAudio.resume();
      $('sound').setAttribute('aria-pressed',String(!pressed));
    }catch{
      toast('当前浏览器无法播放环境声');
    }
  }

  function takePhoto() {
    try{
      draw(recording?currentView:getView(),state,true);
      const link=document.createElement('a');
      const place=$('place').textContent;
      link.download=`宜昌夜航-${place}.png`;
      link.href=canvas.toDataURL('image/png');
      link.click();
      toast('已保存当前机位');
    }catch{
      toast('当前浏览器无法保存画面');
    }
  }

  $('play').addEventListener('click',togglePlay);
  $('return-home').addEventListener('click',returnHome);
  routeProgress.addEventListener('input',()=>{
    state.progress=interpolateProgress(routeProgress.valueAsNumber,sliderMarks,stopProgress);
    state.mode='route';
    state.playing=false;
    state.yaw=state.pitch=0;
    refresh();
  });
  routeProgress.addEventListener('change',()=>{if(ui.home)ui.enterScene();});
  for(const button of routeButtons) {
    const index=Number(button.dataset.stop);
    button.style.setProperty('--route-mark',`${sliderMarks[index]/10}%`);
    button.addEventListener('click',()=>{
      setStop(index);
      if(ui.home)ui.enterScene();
    });
  }
  modeButtons.forEach(button=>button.addEventListener('click',()=>{
    setMode(button.dataset.mode);
    if(ui.home)ui.enterScene();
  }));
  sceneButtons.forEach(button=>button.addEventListener('click',()=>selectScene(button.dataset.scene)));
  viewpointButtons.forEach(button=>button.addEventListener('click',()=>{
    const mode=button.dataset.viewpoint;
    state.progress=stops[stationViews[mode].stop].mark;
    held.clear();
    setMode(mode,true);
    ui.enterScene();
  }));
  bankButtons.forEach(button=>button.addEventListener('click',()=>{
    state.bank=button.dataset.bank;
    state.yaw=state.pitch=0;
    refresh();
  }));
  $('open-north-walk').addEventListener('click',()=>{
    enterWalk();
    walkButtons[0].focus({preventScroll:true});
  });
  document.querySelector('[data-open-avenue]').addEventListener('click',()=>{
    enterAvenue(false,lastAvenueView);
    $('walk-stops').querySelector('[aria-current="location"]').focus({preventScroll:true});
  });
  $('reach-link').addEventListener('click',()=>enterAvenue(!state.reach));
  for(const button of avenueSideButtons)button.addEventListener('click',()=>{
    if(state.avenueSide!==button.dataset.avenueSide)pauseFlight();
    state.walkDetail=null;
    state.avenueSide=button.dataset.avenueSide;
    setWalkControls();
    rememberAvenueView();
    held.clear();state.yaw=state.pitch=0;refresh();
  });
  walkProgress.addEventListener('pointerdown',pauseFlight);
  walkProgress.addEventListener('input',()=>setWalkDistance(Number(walkProgress.value),true));
  walkDetail.addEventListener('click',()=>{
    if(state.mode!=='walktour') {
      enterWalk(true,'land',false,yilingStop.distance);
      ui.enterScene();
    }
    pauseFlight();
    state.walkDetail=state.walkDetail?null:stopDetail(currentWalkStop(),state.avenue?state.avenueSide:'land');
    if(state.walkDetail?.key==='show') setDusk(0);
    state.yaw=state.pitch=0;
    refreshWalk();
  });
  function selectStayView(key) {
    state.walkDetail=stopDetail(currentWalkStop(),state.avenue?state.avenueSide:'land',key);
    state.yaw=state.pitch=0;
    river.invalidate();
    refreshWalk();
  }
  for(const button of stayButtons) button.addEventListener('click',()=>selectStayView(button.dataset.stayView));
  stayTower.addEventListener('change',()=>selectStayView(stayTower.value));
  $('leave-walk').addEventListener('click',()=>{
    held.clear();
    if(state.avenue) {
      setStop(0);
      document.querySelector('[data-scene="avenue"]').focus({preventScroll:true});
      return;
    }
    setMode('north');
    $('open-north-walk').focus({preventScroll:true});
  });
  function setDusk(dusk) {
    state.dusk=dusk;
    $('lights-label').textContent=state.dusk?'黄昏':'夜景';
    $('lights').setAttribute('aria-pressed',String(Boolean(state.dusk)));
  }
  $('lights').addEventListener('click',()=>setDusk(state.dusk?0:1));
  mojiColorButtons.forEach((button,index)=>{
    button.addEventListener('click',()=>{
      targetMojiColor.set(0,0,0).setComponent(index,1);
      mojiColorButtons.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
      setDusk(0);
    });
  });
  let ambientAudio;
  $('sound').addEventListener('click',audioToggle);
  $('photo').addEventListener('click',takePhoto);
  $('sources').addEventListener('click',()=>$('source-dialog').showModal());

  const player=$('film-player'), dialog=$('film-dialog');
  $('watch')?.addEventListener('click',()=>{
    if(!player.getAttribute('src'))player.src='../video-series/ep78-yichang-river-night.mp4';
    dialog.showModal();
    player.play().catch(()=>{});
  });
  player?.addEventListener('error',()=>$('film-status').hidden=false);
  dialog?.addEventListener('close',()=>player.pause());

  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0||pointer) return;
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(pointer.id);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!pointer||pointer.id!==event.pointerId)return;
    state.yaw+=(event.clientX-pointer.x)*.0044;
    state.pitch=clamp(state.pitch+(event.clientY-pointer.y)*.0037,-1.14,1.14);
    pointer.x=event.clientX;
    pointer.y=event.clientY;
  });
  canvas.addEventListener('lostpointercapture',()=>pointer=null);
  for(const [id,direction] of [['back','back'],['forward','forward']]){
    const button=$(id);
    let pressedAt=0;
    button.addEventListener('pointerdown',event=>{
      pressedAt=performance.now();
      button.setPointerCapture(event.pointerId);
      held.add(direction);
    });
    button.addEventListener('lostpointercapture',()=>held.delete(direction));
    button.addEventListener('click',event=>{
      const delta=direction==='forward'?2.5:-2.5;
      if(state.mode==='walktour') {
        if(event.detail===0||performance.now()-pressedAt<190) setWalkDistance(state.walkDistance+delta);
      } else if(event.detail===0) state.walkX=navigate(state.walkX,delta);
    });
  }
  const keys={w:'forward',s:'back',a:'left',d:'right'};
  addEventListener('keydown',event=>{
    if(!ready)return;
    const active=document.activeElement.tagName;
    if(document.querySelector('dialog[open]')||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.key==='Tab')ui.showControls();
    if(event.key==='Escape'&&ui.pickerOpen) {
      event.preventDefault();
      ui.closePicker(true);
      return;
    }
    if(active==='INPUT'||ui.scenePickerOpen)return;
    if(event.code==='Space'){
      if(active==='BUTTON'||active==='A'||(state.mode==='walktour'&&!onFlightRoute()))return;
      event.preventDefault();
      if(!event.repeat){if(onFlightRoute())toggleFlight();else togglePlay();}
    }else if(event.key==='Escape'&&state.mode==='walktour'&&state.walkDetail){
      event.preventDefault();
      setWalkDistance(state.walkDistance,true);
    }else if(event.key==='Escape'){
      ui.hideControls();
    }else if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      if(event.repeat)return;
      event.preventDefault();
      const step=event.key==='ArrowLeft'?-1:1;
      if(state.mode==='walktour') {
        const distance=state.walkDistance;
        const stops=routeStops();
        const stop=step===1?stops.find(stop=>stop.distance>distance+1):stops.filter(stop=>stop.distance<distance-1).at(-1);
        if(stop) setWalkDistance(stop.distance,true);
      } else {
        setStop((station(state.progress)+step+stops.length)%stops.length);
        if(ui.home)ui.enterScene();
      }
    }else if(keys[event.key.toLowerCase()]){
      held.add(keys[event.key.toLowerCase()]);
    }else if(state.mode!=='walktour'&&/^[1-4]$/.test(event.key)){
      setStop(Number(event.key)-1);
      if(ui.home)ui.enterScene();
    }
  });
  addEventListener('keyup',event=>held.delete(keys[event.key.toLowerCase()]));
  addEventListener('blur',()=>held.clear());
  addEventListener('resize',()=>{
    resize();
    if(recording&&ready)draw(currentView);
  });
  async function warmAvenueViews(check) {
    const tile=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:target.samples});
    const route=routeState(state.progress,state.time);
    const total=avenueSides.length*(avenueStops.length+reachStops.length);
    let done=0;
    try {
      for(const local of [false,true]) for(const stop of local?reachStops:avenueStops) {
        check();
        const previousTarget=renderer.getRenderTarget();
        try {
          renderer.setRenderTarget(tile);
          for(const side of avenueSides) {
            const view=avenueView(stop.distance,camera.aspect,side,local);
            prepareView({...route,...view,avenueDistance:stop.distance});
            // An expanded view also prepares the facades exposed by the first drag.
            camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(1.12)/camera.aspect));
            camera.updateProjectionMatrix();
            renderer.render(scene,camera);
            done++;
          }
        } finally { renderer.setRenderTarget(previousTarget); }
        await loading.step(83+14*done/total,'准备沿江机位',`${stop.short} · ${done} / ${total} 个视角`);
      }
    } finally { tile.dispose(); }
  }

  async function present(ticket,restore=false) {
    const check=()=>checkContext(ticket);
    check();
    resize();
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    const view=recording&&restore?currentView:getView();
    const look=recording?undefined:state;
    if(!recording) {
      await loading.step(54,'整理街区模型');
      check();
      prepareView(view,look);
      await prepareRenderer(renderer,scene,camera,composer.renderTarget1,maps,loading,check);
      await warmAvenueViews(check);
    }
    await loading.step(98,'绘制当前机位');
    check();
    draw(view,look,true);
    refresh();
    await waitForFrame(renderer,check);
    check();
    loading.update(100,'场景已就绪');
    await nextPaint();
    check();
    ready=true;
    previous=performance.now();
    document.body.dataset.ready='true';
    loading.hide();
    ui.setReady(true);
  }
  canvas.addEventListener('webglcontextrestored',async()=>{
    if(!initialized) return;
    const ticket=generation;
    loading.open();
    try {
      await loading.step(20,'恢复江面与环境光');
      checkContext(ticket);
      prepareEnvironment();
      await present(ticket,true);
    } catch(error) { handleLoadError(error); }
  });

  await present(0);
  initialized=true;

  if(!recording) requestAnimationFrame(animate);
  window.riverNight={
    film(shot,fraction=0,elapsed=0,{hud=false,dusk=0,distortion=1,wake=1,walk=false}={}){
      const view=filmView(filmShots[shot],clamp(fraction,0,1),elapsed);
      state.progress=view.progress;
      state.mode=walk?'walk':'route';
      if(!hud||shot!=='opening')state.playing=false;
      document.body.classList.toggle('film-clean',!hud);
      refresh();
      draw({...view,dusk},{distortion,wake},true);
    },
    frame(){
      const info=world.info;
      return {
        ready, pagodaDetail:pagoda.state, progress:state.progress, mode:state.mode, walkDistance:state.walkDistance,flightPlaying:Boolean(flight),
        avenue:state.mode==='walktour'&&state.avenue,
        avenueRiver:state.mode==='walktour'&&state.avenue&&state.avenueSide==='river',
        avenueSide:state.mode==='walktour'&&state.avenue?state.avenueSide:null,
        walkDetail:state.mode==='walktour'?state.walkDetail?.key??null:null,camera:camera.position.toArray(),
        direction:camera.getWorldDirection(forward).toArray(), verticalFov:camera.fov,
        boat:world.boat.position.toArray(),size:[canvas.width,canvas.height],
        bridge:{towers:info.towerLocations,span:info.mainSpan,spans:info.spanLengths,width:info.deckWidth,
          rises:info.towerRises,cables:info.cableCount,byTower:info.byTower,auxiliaryPiers:info.auxiliaryPiers,
          boxDepth:info.boxDepth,boxBottomWidth:info.boxBottomWidth},reduced,
      };
    },
  };
}

function createAudio() {
  const audio=new AudioContext();
  const seconds=6, length=audio.sampleRate*seconds;
  const buffer=audio.createBuffer(2,length,audio.sampleRate);
  for(let k=0;k<2;k++){
    const data=buffer.getChannelData(k);
    let slow=0, state=31+k*431;
    for(let i=0;i<length;i++){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      slow=.96*slow+.04*(state/2147483648-1);
      const t=i/audio.sampleRate;
      data[i]=(.44+.18*Math.sin(t*Math.PI)+.17*Math.cos(t*4*Math.PI/3+k))*slow;
    }
  }
  const noise=audio.createBufferSource(), filter=audio.createBiquadFilter(), volume=audio.createGain();
  noise.buffer=buffer;
  noise.loop=true;
  filter.type='lowpass';
  filter.frequency.value=610;
  volume.gain.value=.38;
  noise.connect(filter).connect(volume).connect(audio.destination);
  noise.start();
  return audio;
}

function handleLoadError(error) {
  if(error.name==='AbortError') return;
  console.error(error);
  loading.fail('场景加载失败。请检查场景文件，并确认浏览器已启用 WebGL 2。');
}

setup().catch(handleLoadError);
