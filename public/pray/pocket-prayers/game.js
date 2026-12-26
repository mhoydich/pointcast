'use strict';
const $=id=>document.getElementById(id), sound=window.PrayerSound, reduced=matchMedia('(prefers-reduced-motion:reduce)');
const reels=[...document.querySelectorAll('.reel')],names=['Moon','Heart','Boat','Sun','Lotus','Star','Dove','Orange'];
const scales=[1.03,1.04,.98,.87,.85,.92,.92,.93],held=[];
let face=[0,1,2],busy=false,currentNote=null,objectURL='',ticket=0,toastTimer=0;
const stateKey='pocketPrayers.v1',soundKey='pocketChimes';
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}
function valid(k){return Array.isArray(k)&&k.length===3&&k.every(v=>Number.isInteger(v)&&v>=0&&v<8)}
let collection=[];try{collection=JSON.parse(get(stateKey)||'[]').filter(valid)}catch{}
let music=get(soundKey)!=='off';
const matches=(a,b)=>a.join('')===b.join('');
const stored=ids=>collection.some(row=>matches(row,ids));
const same=ids=>ids[0]===ids[1]&&ids[1]===ids[2];
function lines(ids){
 const [a,b,c]=ids;
 if(!same(ids))return [poems.a[a],poems.b[b],poems.c[c]];
 const t=poems.triples[a].split(' ');let n=1;
 for(let i=1;i<t.length;i++)if(Math.abs(t.slice(0,i).join(' ').length-poems.triples[a].length/2)<Math.abs(t.slice(0,n).join(' ').length-poems.triples[a].length/2))n=i;
 return [t.slice(0,n).join(' '),t.slice(n).join(' ')]
}
const words=ids=>lines(ids).join(' ');
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').classList.add('shown');toastTimer=setTimeout(()=>$('toast').classList.remove('shown'),2300)}
function announceMusic(){
 $('sound').setAttribute('aria-pressed',String(music));$('sound').title=music?'Mute sound':'Turn on sound';
 $('sound').querySelector('use').setAttribute('href',music?'#sound-on':'#sound-off')
}
function listen(){
 if(music&&!sound.enable()){music=false;announceMusic();toast('Sound is unavailable in this browser.')}
}
$('sound').onclick=()=>{music=!music;if(music){listen();sound.preview(face[1])}else {stopSong();sound.mute(true)}set(soundKey,music?'on':'off');announceMusic()};
function symbol(v){
 const cell=document.createElement('span'),el=document.createElement('span');
 cell.className='cell';el.className='symbol';
 el.style.backgroundPosition=(v%4)*100/3+'% '+(v>3?100:0)+'%';
 el.style.setProperty('--size',scales[v]);cell.append(el);return cell;
}
const colors=['#a294ff','#ff407a','#0de1f4','#ff9626','#ff71cf','#ffda43','#86c4ff','#ff6526'];
const sky=[...$('aurora').children],bars=[...document.querySelectorAll('.spectrum b')];
let song=[],playing=false;
function tint(i,v){
 const color=colors[v];
 sky[i].style.backgroundColor=color;
 bars[i].style.backgroundColor=color;
 reels[i].style.setProperty('--hue',color);
}
function glow(i){
 if(!reduced.matches){
  sky[i].animate([{opacity:.34,transform:'scale(.93)'},{opacity:.88,transform:'scale(1.26)',offset:.25},{opacity:.34,transform:'scale(1)'}],{duration:1580});
  bars[i].animate([{transform:'scaleY(1)'},{transform:'scaleY(1.8)'},{transform:'scaleY(1)'}],{duration:720});
  reels[i].animate([{boxShadow:'none'},{boxShadow:'inset 0 0 5cqw 1cqw '+colors[face[i]]},{boxShadow:'none'}],{duration:900});
 }
}
function stopSong(){
 song.forEach(clearTimeout);song=[];playing=false;
 $('play').setAttribute('aria-pressed','false');$('play').lastElementChild.textContent='Play colors';
}
$('play').onclick=()=>{
 if(playing){stopSong();return}
 if(busy)return;
 music=true;listen();announceMusic();if(!music)return;
 set(soundKey,'on');playing=true;
 $('play').setAttribute('aria-pressed','true');$('play').lastElementChild.textContent='Stop';
 const phrase=[0,1,2,1,0,2,1,2];
 phrase.forEach((i,k)=>song.push(setTimeout(()=>{glow(i);sound.color(face[i],i,k%4===3)},k*475)));
 song.push(setTimeout(()=>{face.forEach((v,i)=>{sound.color(v,i,true);glow(i)})},4030));
 song.push(setTimeout(stopSong,5530));
};
document.addEventListener('pray:visibility',()=>{if(!window.PrayQuiet.active)stopSong()});
function renderReel(i){
 tint(i,face[i]);
 const reel=reels[i],v=face[i],on=held.includes(i);
 reel.firstElementChild.replaceChildren(symbol(v));
 reel.setAttribute('aria-pressed',String(on));
 const label=(on?'Release ':'Hold ')+names[v].toLowerCase()+' on reel '+(i+1);
 reel.setAttribute('aria-label',label);reel.title=label;
}
function showWish(){
 const copy=lines(face),end=document.createElement('em');
 end.textContent=copy.pop();$('wish').replaceChildren(copy.join(' ')+' ',end);
 $('guide').textContent=same(face)?'Three '+names[face[0]].toLowerCase()+(face[0]===4?'es':'s')+'. A special wish.':held.length?'Tap a held charm to release it.':'Spin for a wish. Tap a charm to hold it.';
 $('wish').setAttribute('aria-label',words(face));
 updateSaved();notePaper.warm(face);
}
function updateSaved(){
 const count=collection.length,has=stored(face);
 $('count').textContent=count;$('count').hidden=!count;
 $('keep').classList.toggle('is-kept',has);$('keep').lastElementChild.textContent=has?'View note':'Keep note';
 if(currentNote){const kept=stored(currentNote);$('saveNote').classList.toggle('is-kept',kept);$('saveNote').lastElementChild.textContent=kept?'Kept':'Keep';$('saveNote').setAttribute('aria-label',kept?'Remove from my notes':'Keep in my notes')}
}
function hold(i){
 if(busy)return;
 listen();sound.hold(face[i]);glow(i);
 const n=held.indexOf(i);
 if(n>=0)held.splice(n,1);
 else if(held.length<2)held.push(i);
 else {toast('Release a charm first. One reel needs to turn.');return}
 renderReel(i);showWish();
}
reels.forEach((r,i)=>{renderReel(i);r.onclick=()=>hold(i)});
const pick=n=>Math.floor(Math.random()*n);
function draw(){
 const out=face.slice(),free=[0,1,2].filter(i=>!held.includes(i));
 do{free.forEach(i=>out[i]=pick(8))}while(matches(out,face));
 return out
}
function roll(i,v,duration){
 const reel=reels[i],band=reel.firstElementChild,end=8+3*i;
 reel.classList.remove('hit');
 return new Promise(resolve=>{
  const done=()=>{
   try{face[i]=v;renderReel(i);reel.classList.add('hit');sound.land(i,v);glow(i);burst(reel,7)}
   finally{resolve()}
  };
  if(reduced.matches||!band.animate){setTimeout(done,100+90*i);return}
  const track=document.createDocumentFragment();
  for(let k=1;k<=end;k++){const c=symbol(k===end?v:(v+end-k)%8);c.style.top=(-100*k)+'%';track.append(c)}
  band.append(track);
  const move=band.animate([{transform:'translateY(0)'},{transform:'translateY('+end*100+'%)'}],{duration,easing:'cubic-bezier(.24,.02,.18,1)'});
  move.finished.then(done,done)
 })
}
async function spin(){
 if(busy||$('drawer').open)return;
 stopSong();busy=true;listen();sound.spin();
 const machine=$('instrument'),next=draw();
 const keys=[...reels,$('play'),$('spin'),$('keep'),$('give'),$('album')];
 keys.forEach(b=>b.disabled=true);machine.classList.add('rolling');
 if(!reduced.matches)document.querySelector('.arm').animate([{transform:'rotateX(0)'},{transform:'rotateX(124deg)',offset:.38},{transform:'rotateX(-7deg)',offset:.8},{transform:'rotateX(0)'}],{duration:640,easing:'ease-in-out'});
 const moving=[0,1,2].filter(i=>!held.includes(i));
 try{
  await Promise.all(moving.map((i,j)=>roll(i,next[i],1090+j*375)));
  showWish();sound.reveal(face);burst(machine,same(face)?74:24);
 }finally{
  busy=false;machine.classList.remove('rolling');keys.forEach(b=>b.disabled=false)
 }
}
$('spin').onclick=spin;
let startY=null,pulled=false;
const lever=$('lever'),arm=lever.querySelector('.arm');
lever.onpointerdown=e=>{if(busy)return;listen();startY=e.clientY;pulled=false;lever.setPointerCapture(e.pointerId)};
lever.onpointermove=e=>{
 if(startY===null||busy)return;
 const u=Math.max(0,Math.min(1,(e.clientY-startY)/(lever.clientHeight*.58)));
 arm.style.transition='none';arm.style.setProperty('--pull',u*115+'deg');
 if(u>.75){pulled=true;stopDrag();spin()}
};
function stopDrag(){startY=null;arm.style.removeProperty('--pull');arm.style.removeProperty('transition')}
lever.onpointerup=lever.onpointercancel=stopDrag;
lever.onclick=e=>{if(e.detail===0||!pulled)spin();pulled=false};
window.addEventListener('keydown',e=>{
 if($('drawer').open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(['1','2','3'].includes(e.key)){hold(Number(e.key)-1);return}
 if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();spin()}
});
const drawer=$('drawer');
function keep(ids){
 if(!stored(ids))collection.unshift([...ids]);
 else collection=collection.filter(e=>!matches(e,ids));
 const ok=set(stateKey,JSON.stringify(collection));updateSaved();return ok;
}
function clearURL(){
 if(objectURL)URL.revokeObjectURL(objectURL);
 objectURL='';
}
function openPanel(label,detail){stopSong();
 $('heading').textContent=label;$('list').hidden=detail;$('detail').hidden=!detail;
 if(!drawer.open)drawer.showModal();
 drawer.scrollTop=0
}
$('closeDrawer').onclick=()=>drawer.close();
drawer.addEventListener('click',e=>{if(e.target===drawer)drawer.close()});
drawer.addEventListener('close',()=>{ticket++;clearURL();currentNote=null});
async function showNote(ids,save=false){
 const n=++ticket;
 clearURL();currentNote=[...ids];listen();sound.paper();
 let persistent=true;
 if(save&&!stored(ids))persistent=keep(ids);
 const text=words(ids);
 const info=persistent?(stored(ids)?'Kept on this device.':'Save this note or pass it along.'):'Saved for this visit. Download it to keep it.';
 openPanel('Pocket Prayer '+notePaper.number(ids),true);
 $('preview').textContent='Printing your note…';
 $('download').removeAttribute('href');$('download').style.opacity=.4;
 $('fine').textContent=info;updateSaved();
 try{
   const file=await notePaper.print(ids,lines(ids));
   if(n!==ticket)return;
   objectURL=URL.createObjectURL(file);
   const picture=new Image();picture.alt=text;picture.src=objectURL;
   $('preview').replaceChildren(picture);
   $('download').href=objectURL;$('download').download=file.name;$('download').style.opacity=1
 }catch(e){if(n!==ticket)return;$('preview').textContent=text;$('fine').textContent='Couldn’t print. Reopen this note to try again.'}
}
$('keep').onclick=()=>showNote(face,true);
$('saveNote').onclick=()=>{
 const ok=keep(currentNote);sound.paper();
 $('fine').textContent=!ok?'Changes last for this visit.':stored(currentNote)?'Kept on this device.':'Removed from my notes.'
};
$('copy').onclick=async()=>{
 const text=words(currentNote);
 try{await navigator.clipboard.writeText(text);$('fine').textContent='Wish copied.'}
 catch{
  const t=document.createElement('textarea');t.value=text;t.readOnly=true;
  $('fine').replaceChildren(t);t.focus();t.select();
  try{if(document.execCommand('copy'))$('fine').textContent='Wish copied.'}catch{}
 }
};
$('album').onclick=()=>{
 const list=$('list');list.replaceChildren();
 if(!collection.length){
  const p=document.createElement('p');p.className='empty';p.textContent='A place for the wishes you keep. Tap “Keep note” under a wish to put it here.';list.append(p)
 }
 for(const ids of collection){
  const b=document.createElement('button'),image=new Image();
  image.src='media/art/noun-'+notePaper.subject(ids).id+'.png';image.alt='';
  b.append(image,words(ids));b.onclick=()=>showNote(ids);list.append(b)
 }
 openPanel('My notes',false);
};
$('give').onclick=async()=>{
 const ids=face.slice();
 if(navigator.share){
   try{
    const file=await notePaper.print(ids,lines(ids));
    const data={title:'Pocket Prayers · Nouns Money',text:words(ids)};
    if(navigator.canShare?.({files:[file]}))data.files=[file];
    await navigator.share(data);return
   }catch(e){if(e.name==='AbortError')return}
 }
 showNote(ids)
};
const canvas=$('dust'),ctx=canvas.getContext('2d');
let motes=[],sparks=[],vw=0,vh=0,raf=0;
function resize(){
 const r=Math.min(devicePixelRatio||1,2);
 vw=canvas.clientWidth;vh=canvas.clientHeight;
 canvas.width=vw*r;canvas.height=vh*r;ctx.setTransform(r,0,0,r,0,0);
 motes=Array.from({length:Math.min(120,Math.round(vw/9))},()=>({x:Math.random()*vw,y:Math.random()*vh,r:.4+Math.random()*1.25,p:Math.random()*7,d:.3+Math.random()*.7}));
}
function burst(el,n){
 if(reduced.matches)return;
 const box=el.getBoundingClientRect();
 for(let k=0;k<n;k++){
  const a=Math.random()*Math.PI*2,g=.7+Math.random()*.33;
  sparks.push({x:box.left+box.width*(.5+.49*Math.cos(a)*g),y:box.top+box.height*(.5+.49*Math.sin(a)*g),a,born:performance.now(),v:50+Math.random()*100})
 }
}
function frame(t){
 if(!window.PrayQuiet.active||reduced.matches)return;
 const s=t/1000;
 ctx.clearRect(0,0,vw,vh);
 for(const m of motes){
  const x=m.x+Math.sin(s*m.d+m.p)*9,y=m.y+Math.cos(s*.6*m.d+m.p)*16;
  ctx.globalAlpha=.13+.66*(.5+.5*Math.cos(s*m.d*1.75+m.p));
  ctx.shadowBlur=m.r*4;ctx.shadowColor='#ffac47';ctx.fillStyle='#ffdfa0';
  ctx.beginPath();ctx.arc(x,y,m.r,0,Math.PI*2);ctx.fill()
 }
 sparks=sparks.filter(m=>t-m.born<1390);
 for(const m of sparks){
   const u=(t-m.born)/1390,x=m.x+Math.cos(m.a)*m.v*u,y=m.y+Math.sin(m.a)*m.v*u-u*55,a=4*(1-u);
   ctx.globalAlpha=1-u;ctx.fillStyle='#ffe490';ctx.beginPath();ctx.moveTo(x-a,y);ctx.lineTo(x-a*.24,y-a*.23);ctx.lineTo(x,y-1.45*a);ctx.lineTo(x+a*.24,y-a*.23);ctx.lineTo(x+a,y);ctx.lineTo(x+a*.24,y+a*.23);ctx.lineTo(x,y+1.45*a);ctx.lineTo(x-a*.24,y+a*.23);ctx.closePath();ctx.fill()
 }
 raf=requestAnimationFrame(frame)
}
function animate(){cancelAnimationFrame(raf);resize();raf=requestAnimationFrame(frame)}
addEventListener('resize',resize);document.addEventListener('pray:visibility',animate);reduced.addEventListener?.('change',animate);
announceMusic();showWish();animate();
