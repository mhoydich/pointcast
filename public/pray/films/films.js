/* pick a moon, watch a film. Nothing loads until somebody picks one. */
(function(){
'use strict';
var $=function(q){return document.querySelector(q);},all=function(q){return [].slice.call(document.querySelectorAll(q));};
var DAY=[ // Sunday first, like the clock on the wall. The time is when that one first went up.
['oRG0x0Fnozk','crown','A thousand petals. Every one is there. You can count.','2026-12-27'],
['GLctfIRNQMU','root','Four petals, the red of a lotus. The square in the middle is earth.','2026-12-28'],
['pz7Yg3bXY4w','sacral','Six petals, vermilion. The moon in the middle is water.','2026-12-29'],
['aIy_uTV22hs','navel','Ten petals the color of a rain cloud, with a fire inside.','2026-12-23'],
['tK82_Ou-Yg8','heart','Twelve petals. Two triangles, and the air between them.','2026-12-24'],
['QLm5c0qxjio','throat','Sixteen petals, one for every vowel. The circle is open sky.','2026-12-25'],
['-B05L6JlWbc','brow','Two petals, white as the moon.','2026-12-26']];
var up=function(d){return Date.now()>=Date.parse(d[3]+'T07:02:00-08:00');};
var q=/[?&]day=([0-6])\b/.exec(location.search),dow=q?+q[1]:new Date().getDay(),today=null;
for(var i=0;i<7&&!today;i++){var d=DAY[(dow+7-i)%7];if(up(d))today={d:d,late:i};}
var NAMES=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var F={
'old-clock':{id:'s1UHDr7F2rY',name:'one day by the old clock',line:'every point plays a note. the higher it sits, the higher the note.'},
'tune-up':{id:'BOQ-nlCbdzk',name:'chakra tune-up',line:'headphones, if you have them.'},
'108-bells':{id:'2ilcNI6yTX8',name:'108 bells',line:'the last one lands at midnight.'},
'12-good-mornings':{id:'ea40kiBbGZQ',name:'12 good mornings',line:'up for in, down for out.'},
'snow':{src:'./media/snow.mp4',name:'snow on the pond',line:'one minute. wait for the hat.'},
'affirmations':{src:'./media/affirmations.mp4',name:'affirmations, more or less',line:'you say these. he’ll just sit here.'},
'all-the-poses':{src:'./media/all-the-poses.mp4',name:'eighty-two poses',line:'a bell when he gets there. the taller he is, the higher it rings.'},
'rain':{id:'s9q22S_GIs8',name:'ten minutes of rain',line:'big leaves play low, small leaves play high.'},
'places-on-you':{src:'./media/places-on-you.mp4',name:'places on you',line:'press when he does. just your fingers.'},
'both-sides':{src:'./media/both-sides.mp4',name:'both sides',line:'down one side, and back up the other.'},
'long-tune-up':{src:'./media/long-tune-up.mp4',name:'the long tune-up',line:'when he moves, you move.'},
'when-you-blink':{src:'./media/when-you-blink.mp4',name:'when you blink',line:'in for four, out for six, blink.'},
'six-moons':{src:'./media/six-moons.mp4',name:'six moons',line:'stay in each one until its moon goes down.'}};
if(today){
  F.flower={id:today.d[0],name:today.d[1]+', three breaths',line:'in while it opens, out while it closes.',tall:true};
  all('[data-film=flower]').forEach(function(a){a.href='https://www.youtube.com/shorts/'+today.d[0];});
  var im=$('#f-flower img');im.src='./media/'+today.d[1]+'.webp';im.alt='The frog sitting under the '+today.d[1]+' lotus';
  $('#todayText').textContent=(today.late?'The latest one is':'It’s '+NAMES[dow]+', so it’s')+' the '+today.d[1]+'. '+today.d[2]+' Three breaths: in while it opens, out while it closes.';
}else{
  $('#todayText').textContent='The first one opens at seven in the morning, Pacific time. After that there’s one a day, root on Monday through to crown on Sunday.';
}
var show=$('#show'),frame=$('#frame'),from=null,stop=null,kept=null;
/* A film plays from ./play/, where it comes in slices (src/lib/server/film-slices.ts). If that fails, fetch the whole file and play it from memory. */
function whole(v,f){
  if(!v.isConnected)return;
  var p=document.createElement('p'),say=document.createElement('span'),n=document.createElement('span'),c=stop=new AbortController();
  p.className='fill';say.setAttribute('role','status');n.setAttribute('aria-hidden','true');p.appendChild(say);p.appendChild(n);frame.appendChild(p);
  say.textContent='one moment. the pond is filling.';
  var sorry=function(){if(c.signal.aborted)return;n.textContent='';say.textContent='it didn’t load. close it and try once more.';frame.appendChild(p);};
  fetch(f.src,{signal:c.signal}).then(function(r){
    if(!r.ok||!r.body)throw 0;var all=+r.headers.get('content-length')||0,got=0,parts=[],rd=r.body.getReader();
    return (function more(){return rd.read().then(function(x){if(x.done)return new Blob(parts,{type:r.headers.get('content-type')||'video/mp4'});parts.push(x.value);got+=x.value.length;if(all)n.textContent=' '+Math.min(99,Math.round(got/all*100))+'%';return more();});})();
  }).then(function(b){if(c.signal.aborted)return;p.remove();kept=URL.createObjectURL(b);v.addEventListener('error',sorry,{once:true});v.src=kept;v.play().catch(function(){});},sorry);}
function open(k,el){
  var f=F[k];if(!f||!window.PrayQuiet.active)return false;shut(false);from=el||null;frame.textContent='';
  var v;
  if(f.src){v=document.createElement('video');v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='auto';v.poster=f.src.replace('.mp4','.webp');v.addEventListener('error',function(){whole(v,f);},{once:true});v.src=f.src.replace('/media/','/play/').replace('.mp4','');v.setAttribute('aria-label',f.name);}
  else{v=document.createElement('iframe');v.src='https://www.youtube-nocookie.com/embed/'+f.id+'?autoplay=1&rel=0&playsinline=1'+(f.tall?'&loop=1&playlist='+f.id:'');v.title=f.name;v.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';v.allowFullscreen=true;v.referrerPolicy='strict-origin-when-cross-origin';}
  frame.appendChild(v);if(f.src)v.play().catch(function(){});show.classList.toggle('tall',!!f.tall);$('#showName').textContent=f.name;$('#showLine').textContent=f.line;show.hidden=false;$('#ask').inert=true;
  $('#stage').scrollIntoView({block:'start',behavior:'auto'});$('#close').focus({preventScroll:true});
  if(location.hash!=='#'+k)history.pushState(null,'','#'+k);return true;}
function shut(back){if(show.hidden)return;var p=frame.querySelector('video');frame.textContent='';if(stop){stop.abort();stop=null;}if(p){p.pause();p.removeAttribute('src');p.load();}if(kept){URL.revokeObjectURL(kept);kept=null;}show.hidden=true;$('#ask').inert=false;if(back&&location.hash)history.pushState(null,'',location.pathname+location.search);if(from&&from.isConnected)from.focus({preventScroll:true});from=null;}
all('[data-film]').forEach(function(a){a.addEventListener('click',function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;var k=a.getAttribute('data-film');
  if(k==='flower'&&!today){e.preventDefault();$('.hint').textContent='today’s flower opens at seven. try another moon.';return;}
  if(open(k,a))e.preventDefault();});});
$('#close').addEventListener('click',function(){shut(true);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')shut(true);});
function route(){var k=location.hash.slice(1);if(F[k])open(k);else shut(false);}
window.PrayQuiet.onSleep(function(){shut(false);});
window.addEventListener('popstate',route);if(F[location.hash.slice(1)])route();
})();
