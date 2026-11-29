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

// Each stay station has two parallel cables 1.2 m apart at the median.
// The long main-span layout is shared by the two adjacent towers with an 8 m
// station interval through the middle of the 348 m span.
export const cableOffset = .60;
export const towerSpecs = [
  {x:-348, rise:76.2, baseDepth:30.3, crownHalf:1.72, lengthAtHead:5.5, lengthAtBase:15.4,
    halfAtBase:7.6, halfAtShoulder:16.65, split:49.6, opening:39.6, cableStart:44.0, count:18, mainStart:12},
  {x:0, rise:93.0, baseDepth:33.0, crownHalf:1.79, lengthAtHead:7, lengthAtBase:13.8,
    halfAtBase:7.3, halfAtShoulder:17.0, split:47.7, opening:39.9, cableStart:49.7, count:23, mainStart:16},
  {x:348, rise:76.2, baseDepth:30.3, crownHalf:1.72, lengthAtHead:5.5, lengthAtBase:15.4,
    halfAtBase:7.6, halfAtShoulder:16.65, split:49.6, opening:39.6, cableStart:44.0, count:18, mainStart:12},
];

export function towerLengthAt(tower,y) {
  if(y>=tower.split) return tower.lengthAtHead;
  const portion=(y+tower.baseDepth)/(tower.baseDepth+tower.split);
  return tower.lengthAtBase+(tower.lengthAtHead-tower.lengthAtBase)*Math.max(0,portion);
}

export function staysForTower(tower) {
  const stays=[];
  for(const direction of [-1,1]) {
    const sideSpan=tower.x!==0 && Math.sign(tower.x)===direction;
    const spacing=sideSpan?5.5:8;
    const first=sideSpan?21:tower.mainStart;
    for(let i=0;i<tower.count;i++){
      const y=tower.cableStart+i*1.6;
      const x=tower.x+direction*(first+i*spacing);
      for(const z of [-cableOffset,cableOffset]){
        stays.push({direction,span:sideSpan?'side':'main',towerY:y,
          head:[tower.x+direction*towerLengthAt(tower,y)/2,deckHeightAt(tower.x)+y,z],
          foot:[x,deckHeightAt(x,z)+.67,z]});
      }
    }
  }
  return stays;
}
