// Allow a paint between synchronous geometry / GPU batches, including when a tab
// goes into the background between scheduling the frame and running it.
export function nextPaint() {
  return new Promise(resolve=>{
    if(document.hidden) { setTimeout(resolve,0); return; }
    const timeout=setTimeout(finish,80);
    const frame=requestAnimationFrame(()=>setTimeout(finish,0));
    function finish() {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      resolve();
    }
  });
}

export function sceneLoader(stage) {
  const panel=document.getElementById('loading'), bar=document.getElementById('loadProgress');
  const status=document.getElementById('loadStatus'), value=document.getElementById('loadValue');
  const detail=document.getElementById('loadDetail');
  function update(percent,label,units='') {
    if(panel.dataset.state==='error') return;
    const progress=Math.round(percent);
    if(bar.value!==progress||!bar.hasAttribute('value')) {
      bar.value=progress;
      value.textContent=progress+'%';
    }
    if(status.textContent!==label) status.textContent=label;
    if(detail.textContent!==units) detail.textContent=units;
  }
  function open() {
    panel.hidden=false;
    panel.dataset.state='loading';
    stage.inert=true;
    stage.setAttribute('aria-busy','true');
  }
  function hide() {
    panel.hidden=true;
    stage.inert=false;
    stage.setAttribute('aria-busy','false');
  }
  function fail(message) {
    open();
    panel.dataset.state='error';
    status.textContent=message;
    stage.setAttribute('aria-busy','false');
  }
  async function step(percent,label,units) {
    update(percent,label,units);
    await nextPaint();
  }
  return {open,hide,fail,update,step};
}
