import {MathUtils,Vector3} from 'three';
import {avenueView} from './avenue-layout.js';

// The slider measures road chainage. A metre of road can correspond to a
// short drift, a wide orbit or a lens change, each needing a different pace.
export function flightTimeline(start,end,aspect,stops) {
  const intervals=Math.ceil((end-start)/10),step=(end-start)/intervals;
  const speeds=new Float64Array(intervals),times=new Float64Array(intervals+1);
  const eye=new Vector3(),lastEye=new Vector3(),direction=new Vector3(),lastDirection=new Vector3();
  let lastWidth;
  for(let i=0;i<=intervals;i++) {
    const distance=start+i*step,view=avenueView(distance,aspect,'aerial');
    eye.fromArray(view.eye);
    direction.fromArray(view.target).sub(eye).normalize();
    if(i) {
      const nearest=Math.min(...stops.map(stop=>Math.abs(distance-step*.5-stop.distance)));
      const pace=MathUtils.lerp(38,240,MathUtils.smoothstep(nearest,35,420));
      const seconds=Math.max(step/pace,eye.distanceTo(lastEye)/100,
        MathUtils.radToDeg(direction.angleTo(lastDirection))/12,Math.abs(view.horizontalFov-lastWidth)/9);
      speeds[i-1]=step/seconds;
    }
    lastEye.copy(eye);lastDirection.copy(direction);lastWidth=view.horizontalFov;
  }
  // Ease into a slower shot before the bend and accelerate out of it afterwards.
  const accelerate=speed=>Math.sqrt(speed*speed+2*42*step);
  for(let i=1;i<intervals;i++)speeds[i]=Math.min(speeds[i],accelerate(speeds[i-1]));
  for(let i=intervals-2;i>=0;i--)speeds[i]=Math.min(speeds[i],accelerate(speeds[i+1]));
  for(let i=0;i<intervals;i++)times[i+1]=times[i]+step/speeds[i];
  return {
    duration:times[intervals],
    timeAt(distance) {
      const offset=MathUtils.clamp(distance-start,0,end-start);
      const i=Math.min(intervals-1,Math.floor(offset/step));
      return times[i]+(offset-i*step)/speeds[i];
    },
    distanceAt(time) {
      if(time<=0)return start;
      if(time>=times[intervals])return end;
      let lo=0,hi=intervals;
      while(hi-lo>1) {
        const mid=(lo+hi)>>1;
        if(times[mid]<=time)lo=mid;else hi=mid;
      }
      return start+lo*step+(time-times[lo])*speeds[lo];
    },
  };
}
