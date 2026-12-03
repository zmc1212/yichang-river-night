import {MathUtils} from 'three';
import survey from './map.json';

// Scene dimensions in meters. Span and section data follow the bridge design
// and inspection papers cited in README. The deck's centerline is 24 m above
// the scene's water datum. Tower rises above that line are read from Fig. 3.
export const mainEnd = 468;
export const deckWidth = 23;
export const boxDepth = 3;
export const boxBottomWidth = 5;
export const approachEnd = 1120;
export const spanLengths = [120,348,348,120];
export const supportStations = [391.5,430,468];
export const approachPiers = [510,570,630,705,780,855,935,1010];
// Scaled against the deck in the daytime oblique and the April river photograph.
// Heights use the scene's water datum; the lamp row follows the tower shoulder.
export const pierGuardTop = 9.4;
export const pierLampRow = {spacing:1.5,halfCount:10,deckOffset:-6.98};

export function bridgePoint(along,y,across) {
  const [[x,z],yaw]=survey.bridge;
  return [x+Math.cos(yaw)*along+Math.sin(yaw)*across,y,z-Math.sin(yaw)*along+Math.cos(yaw)*across];
}

// Shared by the opening frame and the flight past the north bridge approach.
export function homeBridgeView(aspect) {
  const {smoothstep,lerp,degToRad,radToDeg}=MathUtils;
  const wide=smoothstep(aspect,.50,1.68);
  const eye=bridgePoint(-290,87,95);
  const target=bridgePoint(110,lerp(77,57,wide),lerp(-13,-30,wide));
  const width=degToRad(lerp(30,61,wide));
  return {eye,target,horizontalFov:radToDeg(2*Math.atan(Math.tan(width/2)*Math.max(1,aspect/(16/9)))),
    near:2,fogDensity:.00026,bridgeEvening:true,avenueDistance:5820,avenueFromRiver:true};
}

const deckDatum = 24;
const curveRadius = 18725.9;
const edgeDrop = x=>x*x/(curveRadius+Math.sqrt(curveRadius*curveRadius-x*x));
const bankDeck = deckDatum-edgeDrop(mainEnd);

export function deckHeightAt(x,z=0) {
  const reach = Math.abs(x);
  const center = reach<=mainEnd
    ? deckDatum-edgeDrop(reach)
    : 9.75+(bankDeck-9.75)*Math.exp(-(reach-mainEnd)/336);
  return center-.015*Math.abs(z);
}

// The reopening photograph looks north between the last pairs of stays in the main span.
const firstStayStation=14, mainStaySpacing=8;
const deckCameraStation=348-firstStayStation-16*mainStaySpacing-2.8;
export const yilingDeckDetail={
  key:'stays',button:'从桥面看拉索',title:'夷陵大桥 · 桥面拉索',
  note:'沿中央分隔带望向江北，两根拉索从头顶伸向北塔。脚下的钢护套、白色锚头和红栏杆分列两旁。',
  eye:bridgePoint(deckCameraStation,deckHeightAt(deckCameraStation)+1.82,0),
  look:bridgePoint(348,52,0),width:90,narrowWidth:48,
};

export const yilingPierDetail={
  key:'pier',button:'近看中墩',title:'夷陵大桥 · 江心中墩',
  note:'从上游看塔肩下的一排投光灯。顺着斜梯往下，可以看到浅色围护和露出水面的钢护圈。',
  eye:bridgePoint(-34,13.8,-41),look:bridgePoint(0,10.7,-1.8),width:75,narrowWidth:46,yilingRiver:1,
};

// Each stay station has two parallel cables 1.2 m apart at the median.
// The long main-span layout is shared by the two adjacent towers with an 8 m
// station interval through the middle of the 348 m span.
export const cableOffset = .60;
// Estimated heights where each cable axis crosses the nominal longitudinal
// face, bottom to top. Relative spacing follows the half elevation (fig. 3).
// Photos register the second row just above the fork lip. The first axis
// continues through the opening until it meets the underside of the concrete.
const edgeRows=[36.8,41.0,43.5,45.6,47.6,49.4,51.3,53.2,55.0,
  56.7,58.5,60.3,62.0,63.7,65.4,67.1,68.8,70.5];
const middleRows=[35.0,41.1,44.9,47.9,50.5,52.8,55.0,57.2,59.2,61.3,63.2,65.2,
  67.1,69.1,71.0,72.9,74.8,76.7,78.5,80.4,82.3,84.1,86.0];
export const towerSpecs = [
  {x:-348, rise:76.2, baseDepth:30.3, crownHalf:1.72, lengthAtHead:5.5, lengthAtBase:15.4,
    halfAtBase:7.6, halfAtShoulder:16.65, split:49.6, opening:39.6, rows:edgeRows},
  {x:0, rise:93.0, baseDepth:33.0, crownHalf:1.79, lengthAtHead:7, lengthAtBase:13.8,
    halfAtBase:7.3, halfAtShoulder:17.0, split:47.7, opening:39.9, rows:middleRows},
  {x:348, rise:76.2, baseDepth:30.3, crownHalf:1.72, lengthAtHead:5.5, lengthAtBase:15.4,
    halfAtBase:7.6, halfAtShoulder:16.65, split:49.6, opening:39.6, rows:edgeRows},
];

// The close-ups use the same north tower and paired stays as the deck overview.
const northTower=towerSpecs[2];
const anchorStation=northTower.x-firstStayStation-3*mainStaySpacing;
const pavement=deckHeightAt(anchorStation);
const towerRow=deckHeightAt(northTower.x)+northTower.rows[13];
export const yilingDeckAnchor={
  key:'deck-anchor',title:'夷陵大桥 · 桥面锚头',
  note:'两根拉索并排落在中央分隔带。顺着银灰护套往下看，白色钟形过渡和带孔法兰收进铺装。',
  eye:bridgePoint(anchorStation+3.12,pavement+2.65,-1.63),
  look:bridgePoint(anchorStation-.35,pavement+.67,.04),width:65,narrowWidth:51,
};
export const yilingTowerDetail={
  key:'tower-sockets',button:'近看塔端索口',title:'夷陵大桥 · 塔端索口',
  note:'北塔模型的索口外壳参照点军边塔近照。纵肋分段接到环箍两侧，两道凸缘之间留有一条窄缝。',
  eye:bridgePoint(northTower.x+9.2,towerRow+2.05,6.0),
  look:bridgePoint(northTower.x+3.6,towerRow-.25,.05),width:62,narrowWidth:43,
};

// Keep lens, eye height and distance to the fork the same when comparing towers.
// At either bank look back towards the tower from the shorter, shoreward span.
function towerComparison(tower,key,title,note) {
  const facing=Math.sign(tower.x)||1, fork=deckHeightAt(tower.x)+tower.opening;
  return {key,title,note,
    eye:bridgePoint(tower.x+facing*23,fork-6,facing*13),
    look:bridgePoint(tower.x+facing*2.8,fork+3.8,0),width:65,narrowWidth:43};
}
const towerComparisons=[
  towerComparison(towerSpecs[1],'middle-sockets','夷陵大桥 · 江心中塔',
    '每侧 23 层，最低一对退入塔叉，折边上方比边塔疏。中塔的肋数和环箍双缘待核。模型暂用点军环箍，整圈八肋为估算。'),
  towerComparison(northTower,'north-sockets','夷陵大桥 · 北边塔',
    '从江北引桥一侧看，18 层成对索口沿塔壁向上收紧。靠城区的边跨较短，上层长索比主跨侧更陡。'),
  towerComparison(towerSpecs[0],'south-sockets','夷陵大桥 · 南边塔',
    '点军边塔有 18 层成对索口，朝山岸的上层长索更陡。吊篮旁的单个索口近侧至少有三道纵肋，环箍的两道凸缘之间有窄缝。'),
];
export const yilingTowerViews=[yilingTowerDetail,...towerComparisons];
export const yilingStayViews=[yilingDeckDetail,yilingDeckAnchor,...yilingTowerViews];

export function towerLengthAt(tower,y) {
  if(y>=tower.split) return tower.lengthAtHead;
  const portion=(y+tower.baseDepth)/(tower.baseDepth+tower.split);
  return tower.lengthAtBase+(tower.lengthAtHead-tower.lengthAtBase)*Math.max(0,portion);
}

export function staysForTower(tower) {
  const stays=[];
  for(const direction of [-1,1]) {
    const sideSpan=tower.x!==0 && Math.sign(tower.x)===direction;
    for(const [row,y] of tower.rows.entries()){
      // On a shore span only the fourteen outer intervals tighten to 5.5 m.
      const outer=sideSpan?Math.max(0,row-3):0;
      const distance=firstStayStation+(row-outer)*mainStaySpacing+outer*5.5;
      const x=tower.x+direction*distance;
      for(const z of [-cableOffset,cableOffset]){
        stays.push({direction,span:sideSpan?'side':'main',
          head:[tower.x+direction*towerLengthAt(tower,y)/2,deckHeightAt(tower.x)+y,z],
          foot:[x,deckHeightAt(x,z)+.67,z]});
      }
    }
  }
  return stays;
}
