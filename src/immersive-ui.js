export function createImmersiveUI(stage, {home, recording}) {
  const hud=stage.querySelector('#hud');
  const canvas=stage.querySelector('#view');
  const menu=stage.querySelector('#viewpoint-menu');
  const homeTrigger=stage.querySelector('#home-viewpoint-trigger');
  const sceneTrigger=stage.querySelector('#viewpoint-trigger');
  const homeClose=stage.querySelector('#home-viewpoint-close');
  const sceneClose=stage.querySelector('#scene-viewpoint-close');
  const pressedPointers=new Set();
  let ready=false, timer, touch;
  let homeMenuOpen=!matchMedia('(max-width: 700px)').matches, sceneMenuOpen=false;

  function updateMenu() {
    const open=home?homeMenuOpen:sceneMenuOpen;
    stage.dataset.viewpoints=open?'expanded':'collapsed';
    menu.hidden=!open;
    homeTrigger.hidden=!home||open;
    sceneTrigger.hidden=home||open||recording;
    homeTrigger.setAttribute('aria-expanded',String(home&&open));
    sceneTrigger.setAttribute('aria-expanded',String(!home&&open));
  }

  function hideControls() {
    if(home||recording)return;
    clearTimeout(timer);
    stage.dataset.controls='hidden';
    if(hud.contains(document.activeElement))canvas.focus({preventScroll:true});
    sceneMenuOpen=false;
    updateMenu();
  }

  function scheduleHide() {
    clearTimeout(timer);
    if(!ready||home||recording||sceneMenuOpen||pressedPointers.size||stage.dataset.controls==='hidden')return;
    timer=setTimeout(()=>{
      if(!hud.querySelector(':focus-visible, button:hover, a:hover, input:hover')&&!document.querySelector('dialog[open]'))hideControls();
    },3000);
  }

  function showControls() {
    if(!ready||home||recording)return;
    stage.dataset.controls='visible';
    scheduleHide();
  }

  function closePicker(restoreFocus=false) {
    if(menu.hidden)return false;
    if(home)homeMenuOpen=false;
    else sceneMenuOpen=false;
    updateMenu();
    if(restoreFocus)(home?homeTrigger:sceneTrigger).focus({preventScroll:true});
    scheduleHide();
    return true;
  }

  function openPicker(trigger) {
    if(home)homeMenuOpen=true;
    else sceneMenuOpen=true;
    updateMenu();
    if(trigger.matches(':focus-visible')) {
      const first=menu.querySelector('[aria-current]')??menu.querySelector('[data-viewpoint]');
      first.focus({preventScroll:true});
    }
    scheduleHide();
  }

  homeTrigger.addEventListener('click',()=>openPicker(homeTrigger));
  sceneTrigger.addEventListener('click',()=>openPicker(sceneTrigger));
  homeClose.addEventListener('click',()=>closePicker(true));
  sceneClose.addEventListener('click',()=>closePicker(true));

  stage.addEventListener('pointerdown',event=>{
    if(!ready||home||recording)return;
    pressedPointers.add(event.pointerId);
    clearTimeout(timer);
    if(sceneMenuOpen&&!menu.contains(event.target)&&!sceneTrigger.contains(event.target))closePicker();
  });
  function releasePointer(event) {
    if(pressedPointers.delete(event.pointerId))scheduleHide();
  }
  addEventListener('pointerup',releasePointer);
  addEventListener('pointercancel',releasePointer);
  addEventListener('blur',()=>{
    pressedPointers.clear();
    touch=null;
    scheduleHide();
  });
  stage.addEventListener('pointermove',event=>{
    if(event.pointerType==='mouse'&&!pressedPointers.size)showControls();
  });
  hud.addEventListener('focusout',scheduleHide);
  hud.addEventListener('pointerout',scheduleHide);

  canvas.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch'&&event.isPrimary)touch={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
  });
  canvas.addEventListener('pointermove',event=>{
    if(touch?.id===event.pointerId&&Math.hypot(event.clientX-touch.x,event.clientY-touch.y)>8)touch.moved=true;
  });
  canvas.addEventListener('pointerup',event=>{
    if(touch?.id!==event.pointerId)return;
    if(!touch.moved&&!home&&!recording) {
      if(stage.dataset.controls==='hidden')showControls();
      else hideControls();
    }
    touch=null;
  });
  canvas.addEventListener('pointercancel',()=>touch=null);

  stage.dataset.page=home?'home':'scene';
  stage.dataset.controls=home||recording?'visible':'hidden';
  updateMenu();

  return {
    get home(){return home;},
    get pickerOpen(){return !menu.hidden;},
    get scenePickerOpen(){return sceneMenuOpen;},
    setReady(value){ready=value;scheduleHide();},
    showControls,
    hideControls,
    closePicker,
    enterScene(){
      if(recording)return;
      home=false;
      stage.dataset.page='scene';
      hideControls();
    },
    showHome(){
      if(recording)return;
      clearTimeout(timer);
      home=true;
      sceneMenuOpen=false;
      stage.dataset.page='home';
      stage.dataset.controls='visible';
      updateMenu();
    },
  };
}
