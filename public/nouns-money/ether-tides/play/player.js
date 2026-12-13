(() => {
  const n=Number(document.body.dataset.index),button=document.querySelector('button'),stage=document.querySelector('main');
  const lens=TideLens(document.querySelector('canvas')),audio=TideAudio;
  lens.set(n);
  let on=false,serial=0;
  function paint(state){
    on=state;button.setAttribute('aria-pressed',String(state));
    button.querySelector('b').textContent=state?'Sound on':'Sound off';
  }
  function stop(){serial++;paint(false);audio.stop();lens.rest();}
  button.onclick=async()=>{
    if(on){stop();return;}
    const ticket=++serial;paint(true);
    try{await audio.start(n)}catch{if(ticket===serial){stop();button.querySelector('b').textContent='Try sound again';}}
  };
  function move(e){
    if(!e.isPrimary ||button.contains(e.target))return;
    const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    lens.move(x,y);if(on)audio.touch(x,y);
  }
  stage.onpointerdown=e=>{if(button.contains(e.target)||!e.isPrimary)return;stage.setPointerCapture(e.pointerId);move(e);if(on)audio.chime()};
  stage.onpointermove=move;
  stage.onpointerleave=stage.onpointercancel=()=>lens.rest();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop);
})();
