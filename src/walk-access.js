import { beam, box, cylinder } from './geometry.js';

export function stairway(parent,materials,point,width,count) {
  for(let i=0;i<count;i++) {
    const a=point(i/count), b=point((i+1)/count);
    const yaw=Math.atan2(b[0]-a[0],b[2]-a[2]);
    const height=Math.abs(a[1]-b[1])+.18;
    const depth=Math.hypot(b[0]-a[0],b[2]-a[2]);
    const center=[(a[0]+b[0])*.5,Math.max(a[1],b[1]),(a[2]+b[2])*.5];
    const riser=box(parent,materials.riser,center[0],center[1]-height*.5,center[2],width,height,depth+.024);
    riser.rotation.y=yaw;
    const tread=box(parent,materials.tread,center[0],center[1]+.016,center[2],width+.092,.069,depth+.029);
    tread.rotation.y=yaw;
  }
}

export function accessRails(parent,materials,point,width,count) {
  const first=point(0), last=point(1);
  const length=Math.hypot(last[0]-first[0],last[2]-first[2]);
  const nx=(last[2]-first[2])/length, nz=(first[0]-last[0])/length;
  for(const side of [-1,1]) {
    let previous;
    for(let i=0;i<=count;i++) {
      const [cx,y,cz]=point(i/count), x=cx+side*nx*width*.47, z=cz+side*nz*width*.47;
      cylinder(parent,materials.post,x,y+.444,z,.032,.044,.87,10);
      const pos=[x,y+.917,z];
      if(previous) {
        beam(parent,materials.rail,previous,pos,.054,.057);
        beam(parent,materials.post,[previous[0],previous[1]-.48,previous[2]],[x,y+.437,z],.027,.031);
      }
      previous=pos;
    }
  }
}
