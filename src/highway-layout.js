import survey from './avenue.json';

// The two-point OSM axis follows the western carriageway. Offsets below
// refer to the centre of the 30 m deck and heights to the site's water datum.
const [[x,z],[endX,endZ]]=survey.axes.g50;
const length=Math.hypot(endX-x,endZ-z);
export const highway={
  direction:[(endX-x)/length,(endZ-z)/length],offset:-6.1,width:30,run:1221,
  surface:37.74,top:117,north:128,south:1088,
  lampStart:13,lampStep:35,lampHeight:8.30,lampInset:2.57,
};

export function highwayPoint(s,y,offset=0) {
  const [dx,dz]=highway.direction,side=offset+highway.offset;
  return [x+s*dx-dz*side,y,z+s*dz+dx*side];
}
