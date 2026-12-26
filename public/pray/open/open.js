(() => {
  'use strict';
  const DURATION=120;
  // Twelve samples a second from the master. The flower keeps its timing even
  // with sound off, without routing a phone's audio through a second decoder.
  const amplitude=[56,105,155,177,179,174,167,155,138,121,105,95,100,129,169,190,186,170,149,128,111,93,78,66,61,66,91,126,141,134,119,105,91,78,68,69,95,135,156,146,123,104,95,90,83,75,70,69,73,81,89,92,88,80,69,60,56,59,69,81,89,90,89,89,87,79,67,55,48,43,39,39,42,50,67,97,121,126,116,100,86,75,69,66,66,66,64,61,64,84,117,140,149,146,133,117,102,86,78,94,128,147,146,136,124,114,114,137,186,226,239,242,239,226,202,170,138,114,99,90,85,81,79,81,86,86,77,65,69,89,104,107,105,101,94,86,78,74,74,76,78,79,81,88,92,87,82,95,126,152,162,158,145,129,115,100,85,73,65,64,79,106,121,118,109,97,86,79,87,118,155,168,162,152,142,132,123,114,107,102,99,97,94,91,86,78,69,61,56,62,96,142,160,148,127,108,94,83,74,71,79,93,103,102,95,87,82,80,79,75,69,62,52,42,38,47,81,125,143,138,126,110,92,78,71,69,67,63,59,54,51,51,52,61,91,133,153,158,158,150,133,113,100,112,144,165,165,155,143,129,112,96,83,76,77,81,84,85,82,76,68,65,78,105,125,125,112,97,85,73,62,52,49,50,51,53,64,82,95,100,100,99,98,98,95,93,98,122,174,231,245,226,202,176,150,130,120,131,160,187,192,178,162,151,140,128,114,101,95,96,101,106,115,132,152,158,152,141,127,110,96,85,77,69,63,65,86,125,151,150,136,120,108,98,88,79,74,70,67,65,64,63,61,58,59,72,92,100,94,83,74,71,69,63,56,51,48,47,53,71,94,108,123,152,182,195,193,179,157,135,115,99,87,81,81,81,80,81,94,126,158,171,165,150,135,126,130,153,182,200,208,205,193,179,163,147,149,178,202,197,177,157,134,112,98,90,86,85,90,103,124,143,155,161,162,156,144,129,116,108,105,99,93,89,84,79,76,72,67,61,60,67,91,134,168,177,167,149,124,100,85,87,108,127,133,130,122,109,95,92,121,171,199,200,188,169,150,135,121,104,88,77,68,61,58,56,53,55,73,103,124,123,112,103,97,91,82,72,63,58,57,58,63,71,77,78,75,70,65,61,59,61,70,82,85,80,74,69,65,61,58,53,50,52,59,64,66,81,118,158,178,179,170,159,146,136,125,113,102,95,102,123,141,142,135,128,118,108,114,136,156,159,150,137,126,118,122,155,204,228,232,235,230,216,192,161,133,116,108,99,90,83,78,75,76,82,102,144,182,180,158,137,116,98,87,84,86,92,94,94,91,86,77,70,74,105,159,201,218,222,217,204,185,164,145,129,115,103,94,91,95,103,118,148,180,187,169,145,124,110,103,100,98,96,95,100,119,147,160,150,131,118,110,109,123,156,192,204,194,178,161,144,126,106,88,75,70,68,67,64,59,57,60,68,88,128,167,186,195,197,191,184,179,173,162,152,149,157,183,224,249,241,221,203,190,176,158,142,132,141,167,180,173,160,149,140,136,147,168,176,164,145,126,108,99,100,100,96,93,93,97,103,104,100,104,127,161,184,185,175,165,153,137,117,103,104,124,158,180,176,164,159,157,149,135,120,111,112,123,139,146,145,148,151,147,135,119,103,94,99,107,107,104,109,133,169,189,193,195,193,184,169,151,130,112,101,96,100,115,135,143,138,131,125,116,105,105,122,145,156,157,151,139,125,113,107,104,101,103,119,147,170,175,168,157,146,135,125,117,109,109,119,133,142,140,132,135,153,169,165,152,139,124,113,109,110,110,102,89,76,72,93,144,194,209,200,185,168,151,137,120,101,88,83,79,74,71,80,110,145,162,158,146,133,126,121,121,136,164,181,181,175,163,147,132,121,112,104,95,87,80,75,75,88,124,169,190,183,167,155,152,158,165,170,176,177,169,159,156,162,178,192,191,181,167,147,123,99,80,67,62,62,66,83,128,183,201,182,156,134,116,108,125,168,212,234,240,236,221,199,177,166,169,177,181,180,176,165,150,138,138,155,194,231,230,200,169,148,134,123,132,163,186,183,172,164,156,148,141,140,144,146,138,123,110,100,93,92,99,107,114,127,150,164,157,142,124,106,96,93,91,85,80,74,68,70,98,158,218,244,248,243,226,201,174,149,129,120,120,119,123,136,149,157,156,146,130,118,123,147,167,166,154,142,133,125,120,131,154,172,176,172,162,151,145,153,173,181,172,159,147,137,127,115,101,94,94,93,90,90,94,108,139,176,192,185,170,161,160,161,161,162,161,160,157,154,156,176,223,255,255,239,229,221,205,183,168,174,196,209,199,178,158,142,130,127,144,176,193,183,161,144,136,130,131,140,146,146,145,143,139,138,161,208,250,255,253,224,189,157,137,128,123,120,119,121,127,145,171,191,200,202,195,175,148,122,107,106,117,137,153,155,149,140,133,127,120,112,107,111,127,145,156,158,153,143,137,134,130,121,112,107,110,127,160,197,215,207,180,145,123,122,140,168,189,198,196,183,162,138,120,116,121,127,142,188,250,255,255,255,255,255,228,199,173,152,138,127,120,119,128,142,162,184,188,173,159,151,144,137,132,129,127,127,129,139,152,157,148,133,125,129,141,156,159,146,126,111,102,99,106,127,156,176,168,148,134,127,118,111,117,145,179,190,184,175,161,145,135,130,124,119,118,118,114,122,163,220,250,255,255,255,251,216,181,152,131,118,117,124,126,122,120,124,133,152,174,182,176,171,167,159,146,136,135,145,157,160,150,134,117,104,93,88,100,134,178,205,207,198,185,163,132,104,93,98,123,160,186,194,197,194,182,161,135,111,94,90,108,143,172,184,187,187,180,162,142,129,125,123,122,118,112,110,109,102,95,101,122,138,138,126,111,99,93,87,76,64,57,58,64,71,74,79,86,93,95,91,84,75,71,75,80,75,63,57,72,108,146,165,166,163,159,148,129,109,94,86,87,93,104,129,165,187,186,169,147,125,107,93,83,76,72,68,67,72,87,104,106,98,87,77,68,61,56,52,50,51,50,45,43,54,76,95,100,94,82,67,53,44,41,41,42,44,46,50,53,54,52,46,38,30,26,25,25,26,27,27,27,24,20,16,12,10,8,7,7,8,7,6,4,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  const phrases=[
    [1,8,'Touch the light,','or simply listen.'],
    [10,19,'Let your shoulders','grow heavy.'],
    [24,32,'Soften the space','behind your eyes.'],
    [36,45,'Let your breath','find its own way.'],
    [54,65,'Where I’m holding on,','make a little room.'],
    [72,81,'Where I’ve closed up,','let the light in.'],
    [88,99,'May what’s tangled','come loose.'],
    [108,123,'May I carry this ease','into the next moment.']
  ];
  const $=id=>document.getElementById(id);
  const room=$('room'),flower=$('flower'),c=flower.getContext('2d'),music=$('music');
  const player=$('player'),play=$('play'),pause=$('pause'),words=$('words'),label=$('label');
  const sound=$('sound'),motion=$('motion'),mql=matchMedia('(prefers-reduced-motion: reduce)');
  let mode='ready',stamp=0,time=0,drift=0,lastDraw=-100,frame=0,lastLine,redraw=true;
  let still=mql.matches,muted=false,offline=false,quality=1,lag=0,w=1,h=1,watchdog,lock;
  let context,voice,previous=-1,latestNote=-1,held=null,stopNote;
  let alertTimer,quietTimer,attempt=0;
  const pull={x:0,y:0,strength:0,energy:0},goal={x:0,y:0};
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const ease=t=>{let p=clamp(t,0,1);return p*p*(3-2*p);};
  function flash(message){
    $('notice').textContent=message;clearTimeout(alertTimer);
    alertTimer=setTimeout(()=>{$('notice').textContent='';},3900);
  }
  function activity(){
    clearTimeout(quietTimer);room.classList.remove('quiet');
    quietTimer=setTimeout(()=>room.classList.add('quiet'),3500);
  }
  function size(){
    const r=room.getBoundingClientRect();
    const d=Math.min(devicePixelRatio||1,2.2,Math.sqrt(1540000/(r.width*r.height)))*quality;
    w=flower.width=Math.max(1,Math.round(r.width*d));
    h=flower.height=Math.max(1,Math.round(r.height*d));
    redraw=true;request();
  }
  function request(){
    if(!frame&&window.PrayQuiet.active)frame=requestAnimationFrame(tick);
  }
  function icon(btn,on,title){
    btn.setAttribute('aria-pressed',String(on));btn.title=title;
  }
  function updateIcons(){
    icon(sound,!muted,muted?'Turn sound on':'Mute');
    icon(motion,!still,still?'Animate the flower':'Still image');
  }
  function changeMotion(value){
    still=value;redraw=true;updateIcons();request();
  }
  function setWords(line){
    if(lastLine===line)return;
    lastLine=line;
    if(!line){words.replaceChildren();return;}
    const second=document.createElement('em');second.textContent=line[3];
    words.replaceChildren(document.createTextNode(line[2]+' '),second);
  }
  function display(){
    if(mode==='ready'){setWords(null);words.style.opacity='0';return;}
    if(mode==='paused'){
      const left=clock(Math.ceil(DURATION-time));
      if(words.dataset.paused!==left||!lastLine?.paused){
        const row=[0,0,'A quiet pause.',left+' remaining'];row.paused=true;
        words.dataset.paused=left;setWords(row);
      }
      words.style.opacity='1';return;
    }
    let row=phrases.find(p=>p[0]<=time&&time<p[1]);setWords(row);
    words.style.opacity=row?(still?'1':String(ease(Math.min(time-row[0],row[1]-time)/1.55))):'0';
    const remain=clock(Math.max(0,Math.ceil(DURATION-time)));
    if($('left').textContent!==remain)$('left').textContent=remain;
    $('arc').setAttribute('stroke-dashoffset',String(DURATION-time));
  }
  function clock(sec){return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
  function draw(dt){
    const blend=1-Math.exp(-Math.min(dt,.15)*5.1);
    for(const a of ['x','y'])pull[a]+=((held!==null?goal[a]:0)-pull[a])*blend;
    pull.strength+=((held!==null?1:0)-pull.strength)*blend;
    const t=clamp(time*12,0,amplitude.length-1),i=Math.floor(t);
    pull.energy=mode==='ready'?.45:(amplitude[i]+((amplitude[i+1]??amplitude[i])-amplitude[i])*(t-i))/255;
    c.clearRect(0,0,w,h);
    const ready=mode==='ready';
    const phase=ready?drift:drift+time;
    OpenSilk(c,w,h,still?2:phase,still?0:time,still||ready?1:1-ease(time/6),still?{}:pull,quality);
    redraw=false;
  }
  function tick(now){
    frame=0;
    if(!window.PrayQuiet.active)return;
    let dt=stamp?Math.max(0,(now-stamp)/1000):0;stamp=now;
    if(mode==='playing'){
      time=offline?Math.min(DURATION,time+dt):Math.min(DURATION,music.currentTime);
      if(time>=DURATION||(!offline&&music.ended)){end();return;}
    }
    if(mode==='ready'&&!still)drift+=Math.min(dt,.08);
    const advancing=mode==='playing'||mode==='ready';
    if(redraw||now-lastDraw>=(still?95:32)){
      const before=performance.now(),step=clamp((now-lastDraw)/1000,0,.18);
      if(!still&&advancing||redraw)draw(step);
      lastDraw=now;display();
      if(performance.now()-before>31&&quality>.72&&++lag>10){quality=.72;size();}
    }
    if(mode==='playing'||mode==='ready'&&!still)request();
  }
  // The score is a single performance. Touch adds a small bell in its key.
  function prime(){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio||muted)return;
    try{
      if(!context){
        context=new Audio();voice=context.createGain();voice.gain.value=.85;voice.connect(context.destination);
      }
      context.resume().catch(()=>{});
      voice.gain.setTargetAtTime(.85,context.currentTime,.04);
    }catch{}
  }
  function soften(){
    if(!voice)return;
    voice.gain.setTargetAtTime(0,context.currentTime,.028);
    clearTimeout(stopNote);
    stopNote=setTimeout(()=>{if(muted||mode!=='playing')context.suspend().catch(()=>{});},260);
  }
  function chime(x,y){
    if(muted||!context||!voice||context.state!=='running')return;
    const now=context.currentTime,index=clamp(Math.floor((x+1)*3),0,5);
    if(now-latestNote<.43||index===previous)return;
    const note=[68,70,73,75,77,80][index];
    const hz=440*2**((note-69)/12);
    const pan=context.createStereoPanner?.();
    if(pan){pan.pan.value=x*.52;pan.connect(voice);}
    for(const [ratio,amp,decay] of [[1,1,2.6],[2.005,.18,1.6],[3.01,.055,.86]]){
      const osc=context.createOscillator(),env=context.createGain();
      osc.frequency.value=ratio*hz;
      env.gain.setValueAtTime(0,now);
      env.gain.linearRampToValueAtTime(.036*amp*(1-y*.25)*ease((120-time)/3),now+.076);
      env.gain.setTargetAtTime(0,now+.08,decay/6);
      osc.connect(env);env.connect(pan||voice);osc.start();osc.stop(now+decay+.22);
    }
    latestNote=now;previous=index;
  }
  async function illuminate(){
    if(!navigator.wakeLock||!window.PrayQuiet.active||mode!=='playing'||lock)return;
    try{
      const next=await navigator.wakeLock.request('screen');
      if(mode!=='playing'||!window.PrayQuiet.active||lock)await next.release();
      else {lock=next;next.addEventListener('release',()=>{if(lock===next)lock=null;});}
    }catch{}
  }
  function unlock(){lock?.release().catch(()=>{});lock=null;}
  function state(next){
    mode=next;room.dataset.mode=mode;
    const running=mode==='playing';
    player.hidden=running;$('inplay').hidden=!running;
    $('done').hidden=mode!=='ended';
    label.textContent=mode==='paused'?'Resume':mode==='ended'?'Begin again':'Begin';
    if(running)illuminate();
    else {unlock();clearTimeout(watchdog);held=null;soften();}
    display();activity();redraw=true;stamp=performance.now();request();
  }
  function silentFallback(id){
    if(attempt!==id||mode!=='playing'||offline)return;
    offline=true;music.pause();stamp=performance.now();
    flash('Music unavailable. The prayer will continue quietly.');
  }
  function follow(id){
    clearTimeout(watchdog);
    const at=music.currentTime;
    watchdog=setTimeout(()=>{
      if(id!==attempt||mode!=='playing'||offline)return;
      if(music.currentTime<=at+.01)silentFallback(id);else follow(id);
    },5500);
  }
  function start(){
    if(mode==='playing')return;
    if(mode!=='paused'){
      time=0;offline=false;
      try{music.currentTime=0;}catch{}
    }
    const id=++attempt;
    music.muted=muted;state('playing');
    if(!offline){
      try{music.play()?.catch(()=>silentFallback(id));follow(id);}catch{silentFallback(id);}
    }
    prime();
  }
  function stop(){
    if(mode!=='playing')return;
    ++attempt;
    if(!offline)time=Math.min(DURATION,music.currentTime);
    music.pause();state('paused');
  }
  function end(){
    ++attempt;music.pause();time=DURATION;state('ended');
    if(document.activeElement===pause||document.activeElement===document.body)play.focus({preventScroll:true});
  }
  function place(e){
    goal.x=clamp(e.clientX/room.clientWidth*2-1,-1,1);
    goal.y=clamp(e.clientY/room.clientHeight*2-1,-1,1);
    chime(goal.x,goal.y);
  }
  play.onclick=()=>{start();if(play.matches(':focus-visible'))pause.focus({preventScroll:true});};
  pause.onclick=()=>{stop();play.focus({preventScroll:true});};
  motion.onclick=()=>{changeMotion(!still);flash(still?'Still image':'Motion on');};
  sound.onclick=()=>{
    muted=!muted;music.muted=muted;
    if(muted)soften();else if(mode==='playing')prime();
    updateIcons();flash(muted?'Sound off':offline?'Touch the light to play a note.':'Sound on');
  };
  room.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('a,button,header,#inplay')||held!==null)return;
    if(mode==='ready')start();
    if(mode!=='playing')return;
    activity();prime();held=e.pointerId;previous=-1;place(e);
    try{room.setPointerCapture(held);}catch{}
  });
  room.addEventListener('pointermove',e=>{if(e.pointerId===held)place(e);});
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    room.addEventListener(name,e=>{if(e.pointerId===held)held=null;});
  }
  document.addEventListener('keydown',e=>{
    if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape'&&mode==='playing'){stop();play.focus();return;}
    if(e.target===document.body&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();mode==='playing'?stop():start();}
  });
  document.addEventListener('pray:visibility',()=>{
    if(!window.PrayQuiet.active){stop();cancelAnimationFrame(frame);frame=0;}
    else {redraw=true;request();}
  });
  window.addEventListener('pagehide',stop);
  music.addEventListener('ended',()=>{if(mode==='playing'&&!offline)end();});
  music.addEventListener('pause',()=>{if(mode==='playing'&&!offline&&!music.ended&&music.paused)stop();});
  window.addEventListener('resize',size);
  mql.addEventListener?.('change',e=>changeMotion(e.matches));
  updateIcons();size();
})();
