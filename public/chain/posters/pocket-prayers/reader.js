'use strict';
const pages=[
  {
    "id": "01",
    "title": "Rest",
    "text": "May I rest before I’ve earned it.",
    "alt": "An apricot moon leaves a path of light on still water."
  },
  {
    "id": "02",
    "title": "Company",
    "text": "May someone always save you a seat.",
    "alt": "Two empty beach chairs face the last light of day."
  },
  {
    "id": "03",
    "title": "Making",
    "text": "May what we make surprise us both.",
    "alt": "Two currents of red and turquoise light weave together above the clouds."
  },
  {
    "id": "04",
    "title": "Freedom",
    "text": "May I love a thing and leave it free.",
    "alt": "A blue whale swims through luminous clouds."
  },
  {
    "id": "05",
    "title": "Neighbors",
    "text": "May I learn the name of the one who bakes my bread.",
    "alt": "Windows of a corner bakery glow above a wet sidewalk."
  },
  {
    "id": "06",
    "title": "Generosity",
    "text": "May the good that came to me keep going.",
    "alt": "A folded paper boat drifts along a glowing river."
  },
  {
    "id": "07",
    "title": "Attention",
    "text": "May I give my eyes time to find the stars.",
    "alt": "Stars shine between the silhouettes of Joshua trees."
  },
  {
    "id": "08",
    "title": "Tomorrow",
    "text": "May we both be here when the fruit is ripe.",
    "alt": "Ripe mandarins hang above a sunlit orchard."
  }
];
const by=id=>document.getElementById(id);
const index=by('index'), art=by('art'), viewer=by('viewer'), stage=by('stage'),save=by('save');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const palette=['#243456','#423042','#2a2c51','#1c3b4c','#223c46','#1e4246','#312859','#173f38'];
let i=0,mode='poster',audio=null,bus=null,music=false,voice=null;
const scale=[261.63,329.63,392,440,293.66,392,329.63,523.25];
const pad=n=>String(n).padStart(2,'0');
for(const [n,p] of pages.entries()){
 const b=document.createElement('button');
 b.title=p.title;b.setAttribute('aria-label',pad(n+1)+' · '+p.title);b.onclick=()=>show(n);
 index.appendChild(b);
}
function chime(){
 if(!music||!audio)return;
 const t=audio.currentTime+0.01;
 if(voice){voice.gain.setTargetAtTime(0,t,0.12)}
 const v=voice=audio.createGain();v.connect(bus);
 // Tuned, gently detuned partials, each with its own attack and decay.
 for(const [ratio,vol,decay,delay] of [[1,.18,4.8,0],[1.002,.06,4.2,.01],[2.01,.044,2.4,.006],[2.72,.014,1.6,.003],[4.13,.009,.85,.003],[1.5,.026,3.8,.095]]){
  const osc=audio.createOscillator(),env=audio.createGain(),t0=t+delay;
  osc.frequency.value=scale[i]*ratio;
  env.gain.setValueAtTime(0,t0);
  env.gain.linearRampToValueAtTime(vol,t0+.018);
  env.gain.exponentialRampToValueAtTime(.00001,t0+decay);
  osc.connect(env);env.connect(v);osc.start(t0);osc.stop(t0+decay+.03);
  osc.onended=()=>{osc.disconnect();env.disconnect()};
 }
 setTimeout(()=>v.disconnect(),5400);
}
by('sound').onclick=async()=>{
 try{
  if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();bus=audio.createGain();bus.connect(audio.destination);bus.gain.value=0}
  const on=!music;music=on;
  if(on)await audio.resume();
  bus.gain.setTargetAtTime(music ? .7 : 0,audio.currentTime,.017);
  chime();
  by('sound').setAttribute('aria-pressed',String(music));by('sound').title=music?'Mute bells':'Turn on bells';
 }catch{music=false;by('sound').hidden=true}
};
function show(n,animate=true){
 const last=i;
 i=(n+pages.length)%pages.length;
 const p=pages[i];
 document.documentElement.style.setProperty('--light',palette[i]);
 for(const b of ['poster','note'])by(b).setAttribute('aria-pressed',String(mode===b));
 by('title').textContent=p.title;
 by('counter').textContent=pad(i+1)+' / '+pad(pages.length);
 art.alt=p.title+'. '+p.text+' '+p.alt;
 art.setAttribute('aria-label','Enlarge '+mode+'. '+art.alt);
 const base='PP'+p.id;
 art.src='./screen/'+base+'-'+mode+'.webp';
 save.href='./'+(mode==='poster'?'art':'note')+'/'+base+'.png';
 save.download='Pocket-Prayers-'+p.id+'-'+mode+'.png';
 save.setAttribute('aria-label','Save '+p.title+' '+mode+' as original PNG');
 const hash='#'+p.id+(mode==='note'?'-note':'');
 if(animate && location.hash!==hash)history.replaceState(null,'',hash);
 Array.from(index.children).forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 if(animate&&!reduce.matches&&art.animate)art.animate([{opacity:.56,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:290,easing:'ease-out'});
 if(last!==i)chime();
}
by('prev').onclick=()=>show(i-1);
by('next').onclick=()=>show(i+1);
for(const m of ['poster','note'])by(m).onclick=()=>{if(m!==mode){mode=m;show(i)}};
let start=null,ignoreUntil=0;
stage.addEventListener('pointerdown',e=>{
 if(!e.isPrimary){start=null;return}
 start={x:e.clientX,y:e.clientY,id:e.pointerId};
});
stage.addEventListener('pointercancel',()=>{start=null});
window.addEventListener('pointerup',e=>{
 if(!start||start.id!==e.pointerId)return;
 const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
 if(Math.abs(dx)>43&&Math.abs(dx)>Math.abs(dy)*1.45){
  ignoreUntil=performance.now()+360;
  show(i+(dx<0?1:-1));
 }
});
function enlarge(){
 const zoom=by('zoom'), wrap=by('zoomwrap');
 zoom.src=art.src;zoom.alt=art.alt;
 zoom.style.width=Math.ceil(art.clientWidth*(mode==='note'?1.44:1.48))+'px';
 viewer.showModal();
 requestAnimationFrame(()=>{wrap.scrollLeft=mode==='note'?0:(wrap.scrollWidth-wrap.clientWidth)/2;wrap.scrollTop=0});
}
art.onclick=()=>{if(performance.now()>ignoreUntil)enlarge()};
by('close').onclick=by('zoom').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===by('zoomwrap'))viewer.close()});
window.addEventListener('keydown',e=>{
 if(viewer.open||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='ArrowRight')show(i+1);
 else if(e.key==='ArrowLeft')show(i-1);
 else if(e.key==='Home')show(0);
 else if(e.key==='End')show(pages.length-1);
 else if((e.key==='Enter'||e.key===' ')&&e.target===art)enlarge();
 else return;
 e.preventDefault();
});
function readLink(){
 const match=/^#(0[1-8])(-note)?$/.exec(location.hash);
 if(viewer.open)viewer.close();
 mode=match && match[2]?'note':'poster';
 show(match?Number(match[1])-1:0,false);
}
window.addEventListener('hashchange',readLink);
readLink();
