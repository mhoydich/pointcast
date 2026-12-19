(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const works=window.works, audio=window.TideAudio, lens=window.TideLens($('lens'));
  const stage=$('stage'), art=$('art'), rail=$('rail'), expand=$('expand');
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');
  const linkBase=document.querySelector('link[rel=canonical]').href;
  let active=-1,muted=true,serial=0,toast=0,hold=null;
  const num=i=>String(i+1).padStart(2,'0');
  function say(message) {
    clearTimeout(toast);
    $('notice').textContent=message; $('notice').hidden=false;
    toast=setTimeout(()=>$('notice').hidden=true,2400);
  }
  function hint() {
    $('hint').textContent=muted?(quiet.matches?'Sound unlocks the instrument':'Drag across the glass to move the light'):'Glide across the artwork to play notes';
  }
  function soundState(on){
    muted=!on;
    $('sound').setAttribute('aria-pressed',String(on));
    $('state').textContent=on?'Sound on':'Sound off';
    $('sound').title=on?'Mute sound':'Play sound';
    hint();
  }
  $('sound').onclick=async()=>{
    const ticket=++serial;
    if(!muted){audio.stop();soundState(false);return;}
    soundState(true);
    try {await audio.start(active);}
    catch {if(ticket===serial){soundState(false);say('Sound unavailable in this browser');}}
  };
  function hush(){
    if(!muted){serial++;audio.stop();soundState(false);}
    lens.rest();hold=null;
  }
  window.addEventListener('pagehide',hush);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
  quiet.addEventListener?.('change',hint);
  $('copy').onclick=async()=>{
    const at=active, href=linkBase+'#'+works[active].slug;
    try {await navigator.clipboard.writeText(href);if(at===active)say('Link copied');}
    catch {
      if(at!==active)return;
      const field=$('manual');field.hidden=false;field.value=href;field.focus();field.select();field.setSelectionRange(0,href.length);
    }
  };
  $('manual').onblur=()=>{$('manual').hidden=true;};
  const buttons=works.map((w,i)=>{
    const a=document.createElement('a'),img=document.createElement('img');
    a.href='#'+w.slug;a.title=w.title;a.setAttribute('aria-label',num(i)+' · '+w.title);
    img.src='thumbs/'+w.slug+'.webp';img.alt='';img.draggable=false;a.append(img);rail.append(a);
    a.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
      e.preventDefault();go(i);
    };
    return a;
  });
  function go(index,save=true){
    const i=(index+works.length)%works.length;
    if(i===active)return;
    const w=works[i];active=i;
    if(save&&location.hash!==buttons[i].hash){
      try{history.replaceState(null,'',buttons[i].hash)}catch{location.hash=buttons[i].hash}
    }
    $('manual').hidden=true;
    buttons.forEach((a,n)=>n===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    document.documentElement.style.setProperty('--ice',w.color);
    document.documentElement.style.setProperty('--progress',((i+1)*100/works.length)+'%');
    document.title=w.title+' · Ether Tides 2027 · PointCast';
    $('current').textContent=num(i);
    for(const id of ['title','description','material','light','theme'])$(id).textContent=w[id];
    stage.style.setProperty('--preview','url("thumbs/'+w.slug+'.webp")');
    art.style.opacity='0';
    art.alt=w.title+'. '+w.description;
    art.onload=()=>{if(active===i)art.style.opacity='1';};
    art.onerror=()=>{if(active===i)say('Showing a smaller preview');};
    art.src='art/'+w.slug+'.png';
    lens.set(i);lens.rest();audio.select(i);
  }
  function fromURL(){go(Math.max(0,works.findIndex(w=>'#'+w.slug===location.hash.toLowerCase())),false);}
  window.addEventListener('hashchange',fromURL);
  $('prev').onclick=()=>go(active-1);$('next').onclick=()=>go(active+1);
  function full(on){
    document.body.classList.toggle('immersive',on);
    expand.setAttribute('aria-pressed',String(on));
    expand.title=on?'Show artwork details':'Full view';
    expand.setAttribute('aria-label',expand.title);
    expand.querySelector('path').setAttribute('d',on?'M3 12h18M12 3v18':'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6');
    lens.rest();hold=null;
  }
  expand.onclick=()=>full(!document.body.classList.contains('immersive'));
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Escape'){$('manual').hidden=true;full(false);return;}
    if(e.target===$('manual'))return;
    if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
      e.preventDefault();
      go(e.key==='Home'?0:e.key==='End'?works.length-1:active+(e.key==='ArrowLeft'?-1:1));
      if(rail.contains(document.activeElement))buttons[active].focus({preventScroll:true});
    }
  });
  function move(e){
    if(!e.isPrimary||(!hold&&e.pointerType==='touch'))return;
    const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    lens.move(x,y);
    if(!muted)audio.touch(x,y);
  }
  stage.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    hold=[e.clientX,e.clientY,performance.now()];stage.setPointerCapture(e.pointerId);
    move(e);
  };
  stage.onpointermove=move;
  stage.onpointerup=e=>{
    if(!e.isPrimary||!hold)return;
    const dx=e.clientX-hold[0],dy=e.clientY-hold[1],elapsed=performance.now()-hold[2];hold=null;
    if(e.pointerType==='touch'&&elapsed<410&&Math.abs(dx)>stage.clientWidth*.25&&Math.abs(dx)>Math.abs(dy)*2)go(active+(dx<0?1:-1));
    else if(!muted&&Math.abs(dx)+Math.abs(dy)<8)audio.chime();
    if(e.pointerType!=='mouse')lens.rest();
  };
  stage.onpointercancel=()=>{hold=null;lens.rest()};
  stage.onpointerleave=()=>{if(!hold)lens.rest()};
  full(window.self!==window.top||Math.abs(innerWidth/innerHeight-1)<.10&&innerWidth<680);
  soundState(false);fromURL();
})();
