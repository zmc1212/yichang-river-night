import {Source} from 'three';

function localPhotographs(signal) {
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    function finish(callback,value) {
      signal.removeEventListener('abort',cancel);
      script.remove();
      callback(value);
    }
    const cancel=()=>finish(reject,signal.reason);
    signal.addEventListener('abort',cancel,{once:true});
    script.addEventListener('photographs',event=>finish(resolve,event.detail),{once:true});
    script.onerror=()=>finish(reject,new Error('天然塔近景图片未能读取'));
    script.src='assets/tianran-detail.js';
    document.head.append(script);
  });
}

async function photographSources(signal) {
  const local=location.protocol==='file:';
  const urls=local?await localPhotographs(signal):['brick','portal'].map(part=>'assets/materials/tianran-'+part+'.webp');
  return Promise.all(urls.map(async url=>{
    if(!local) {
      const response=await fetch(url,{signal});
      if(!response.ok)throw new Error('天然塔图片 '+response.status);
      url=URL.createObjectURL(await response.blob());
    }
    try {
      signal.throwIfAborted();
      const image=new Image();
      image.src=url;
      await image.decode();
      return new Source(image);
    } finally {
      if(!local)URL.revokeObjectURL(url);
    }
  }));
}

export function pagodaDetail(renderer,maps,station) {
  const textures=[maps.pagodaBrick,maps.pagodaPortal],base=textures.map(t=>t.source);
  let state='base',pending=null,lastNear=0,nextRetry=0;
  function install(sources) {
    textures.forEach((texture,index)=>{
      // Resizing immutable WebGL storage requires releasing the old allocation.
      texture.dispose();
      texture.source=sources[index];
      texture.needsUpdate=true;
      renderer.initTexture(texture);
    });
  }
  function request() {
    state='loading';
    const controller=pending=new AbortController();
    photographSources(controller.signal).then(sources=>{
      if(pending!==controller)return;
      install(sources);
      state='ready';
    }).catch(()=>{
      if(pending!==controller)return;
      controller.abort();
      state='base';
      nextRetry=performance.now()+4000;
    }).finally(()=>{if(pending===controller)pending=null;});
  }
  return {
    get state(){return state;},
    update(distance) {
      const range=distance==null?Infinity:Math.abs(distance-station),now=performance.now();
      if(range<=1400) {
        lastNear=now;
        if(state==='base'&&now>=nextRetry)request();
      } else if(range>=1900) {
        if(pending) {
          const old=pending;
          pending=null;
          old.abort();
          state='base';
        } else if(state==='ready'&&now-lastNear>=30000) {
          install(base);
          state='base';
        }
      } else if(state==='ready')lastNear=now;
    },
  };
}
