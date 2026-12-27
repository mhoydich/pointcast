/* little painted films, pointcast.xyz/films/
 * Every picture on the wall is a link to its film, so the page works without this. With it, the lights go down, the film plays where you are, and "send it" hands over the film itself.
 * Painted, moved and given their sounds by Antigravity; the wall and the lettering are by Claude. December 27, 2026. Nothing here is stored, and nothing is sent anywhere until somebody picks who gets it. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),show=$('#show'),stage=$('#stage'),pic=stage.querySelector('img'),v=stage.querySelector('video'),does=$('#does'),langs=$('#langs'),send=$('#send'),sound=$('#sound'),told=$('#told')
const say=show.dataset,names=JSON.parse(say.names),here=say.lang,films=new Map()
// a day that's been goes to the end of its wall, and stops saying when it is
const today=new Date(),date=[today.getFullYear(),today.getMonth()+1,today.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
for(const li of document.querySelectorAll('[data-until]'))if(li.dataset.until<date){li.querySelector('p').remove();li.parentNode.append(li)}
// and the week it comes, it hangs by the door
for(const li of document.querySelectorAll('[data-soon]')){const [from,to]=li.dataset.soon.split(' ');if(date>=from&&date<=to){$('#soon ul').append(li);$('#soon').hidden=false;li.querySelector('img').loading='eager'}}
const wall=[...document.querySelectorAll('.wall a')]
if(!show.showModal)return // the links still play them
const phone=Boolean(navigator.canShare&&navigator.share)&&matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion: reduce)')
let at=-1,lang=here,turn=0,loud=true,pushed=false,ready=null
const name=()=>`${wall[at].dataset.id}-${lang}.mp4`
// what the file's called when it gets there: good-morning-zh-hans.mp4 is good morning.mp4
const title=n=>{const l=Object.keys(names).filter(k=>n.endsWith(`-${k}.mp4`)).sort((a,b)=>b.length-a.length)[0];return n.slice(0,-5-l.length).replaceAll('-',' ')+'.mp4'}
// the whole film comes first: an iPhone won't play one that arrives in one piece from its address, and it's what gets sent
function get(n){
 if(!films.has(n)){
  const p=fetch('/films/'+n).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const blob=new Blob([b],{type:'video/mp4'});return{file:new File([blob],title(n),{type:'video/mp4'}),url:URL.createObjectURL(blob)}})
  p.catch(()=>films.delete(n)); films.set(n,p)
 }
 return films.get(n)
}
function hush(on){loud=on;v.muted=!on;sound.setAttribute('aria-pressed',on);sound.setAttribute('aria-label',on?say.on:say.off)}
function roll(){
 v.muted=!loud
 v.play().catch(e=>{if(e.name==='NotAllowedError'&&loud){hush(false);v.play().catch(()=>{})}})
}
async function load(){
 const mine=++turn,n=name();ready=null;told.textContent='';send.textContent=phone?say.send:say.save
 stage.classList.remove('on');v.pause()
 const slow=setTimeout(()=>{if(mine===turn)told.textContent=say.wait},900)
 try{const f=await get(n);if(mine!==turn)return;ready=f;v.src=f.url;roll()}
 catch{if(mine===turn)told.textContent=say.fail;return}
 finally{clearTimeout(slow)}
 told.textContent=''
}
v.onplaying=()=>{if(show.open)stage.classList.add('on')}
function hang(i,x=here){ // which film is up, and in which language
 at=(i+wall.length)%wall.length;const a=wall[at],p=a.querySelector('img'),l=(a.dataset.langs||'').split(' ').filter(Boolean)
 lang=x;stage.style.setProperty('--r',a.classList.contains('tall')?'9/16':'4/5');stage.style.setProperty('--w',a.classList.contains('tall')?.5625:.8)
 pic.src=p.currentSrc||p.src;const s=a.getAttribute('aria-label');stage.setAttribute('role','img');stage.setAttribute('aria-label',s);does.textContent=s.slice(s.search(/[.?]\s/)+2)
 langs.replaceChildren(...l.map(x=>{const b=document.createElement('button');b.type='button';if(x!=='all')b.lang=x;b.dir='auto';b.textContent=names[x];b.setAttribute('aria-pressed',x===lang);b.onclick=()=>{if(x===lang)return;lang=x;for(const o of langs.children)o.setAttribute('aria-pressed',o===b);b.scrollIntoView({inline:'center',block:'nearest'});load()};return b}))
 langs.scrollLeft=0;if(x!==here)requestAnimationFrame(()=>langs.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'center',block:'nearest'}))
}
function grow(a,back){ // from its place on the wall to the middle of the room, and home again
 const t=a.getBoundingClientRect(),s=stage.getBoundingClientRect();if(calm.matches||!t.width||!s.width||t.bottom<-200||t.top>innerHeight+200)return Promise.resolve()
 const k=t.width/s.width,full=s.height*k,cut=Math.max(0,full-t.height),y=+getComputedStyle(a).getPropertyValue('--y')||0 // a tall one can hang cut to the shape of the others
 const small={transform:`translate(${t.left+t.width/2-s.left-s.width/2}px,${t.top-cut*y+full/2-s.top-s.height/2}px) scale(${k})`,clipPath:`inset(${cut*y/k}px 0 ${cut*(1-y)/k}px)`},big={transform:'none',clipPath:'inset(0 0 0)'}
 return stage.animate(back?[big,small]:[small,big],{duration:back?300:430,easing:'cubic-bezier(.2,.75,.2,1)',fill:back?'forwards':'none'}).finished.catch(()=>{})
}
function open(i,quiet,x){
 if(show.open)return
 hang(i,x);hush(!quiet);v.load() // inside the tap, so the sound is allowed when the film gets here
 show.showModal();show.focus();requestAnimationFrame(()=>show.classList.add('lit'))
 const a=wall[at];grow(a);a.classList.add('gone');load()
}
let going=false
async function shut(){
 if(!show.open||going)return
 going=true;turn++;v.pause();stage.classList.remove('on');show.classList.remove('lit')
 for(const a of wall)a.classList.remove('gone')
 const a=wall[at];a.classList.add('gone');if(a.getBoundingClientRect().bottom<0||a.getBoundingClientRect().top>innerHeight)a.scrollIntoView({block:'center'})
 await grow(a,true)
 show.close();for(const m of stage.getAnimations())m.cancel();a.classList.remove('gone');v.removeAttribute('src');v.load();a.focus({preventScroll:true});going=false
}
const leave=()=>{if(pushed){pushed=false;history.back()}else{history.replaceState(null,'',location.pathname);shut()}}
function move(by){
 if(going)return
 wall[at].classList.remove('gone');hang(at+by);wall[at].classList.add('gone');history.replaceState(history.state,'','#'+wall[at].dataset.id);load()
 if(!calm.matches)stage.animate([{transform:`translateX(${by*26}px)`,opacity:.2},{transform:'none',opacity:1}],{duration:240,easing:'ease-out'})
}
wall.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();history.pushState({film:1},'','#'+a.dataset.id);pushed=true;open(i)}))
// one by the door has room beside it for the languages it comes in
const door=$('#soon ul');if(door.children.length===1){
 const li=door.firstElementChild,a=li.querySelector('a'),also=document.createElement('div');also.className='also';door.classList.add('one')
 for(const x of (a.dataset.langs||'').split(' ').filter(x=>x&&x!==here)){const b=document.createElement('button');b.type='button';if(x!=='all')b.lang=x;b.dir='auto';b.textContent=names[x];b.onclick=()=>{history.pushState({film:1},'','#'+a.dataset.id);pushed=true;open(wall.indexOf(a),false,x)};also.append(b)}
 if(also.children.length)li.append(also)
}
const fromLink=()=>{const i=wall.findIndex(a=>'#'+a.dataset.id===location.hash);if(i<0){pushed=false;shut()}else if(!show.open)open(i,true);else if(i!==at){wall[at].classList.remove('gone');hang(i);load()}}
addEventListener('popstate',fromLink)
addEventListener('hashchange',fromLink)
show.addEventListener('cancel',e=>{e.preventDefault();leave()})
$('#shut').onclick=leave
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
show.addEventListener('keydown',e=>{if(e.target.closest('#langs'))return;if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)})
show.addEventListener('click',e=>{if(e.target===show)leave()})
sound.onclick=()=>{hush(!loud);if(v.paused&&ready)roll()}
let from=null
stage.addEventListener('pointerdown',e=>{from=[e.clientX,e.clientY]})
stage.addEventListener('pointerup',e=>{
 if(!from)return;const x=e.clientX-from[0],y=e.clientY-from[1];from=null
 if(Math.abs(x)>44&&Math.abs(x)>1.4*Math.abs(y))return move(x<0?1:-1)
 if(Math.hypot(x,y)<9){if(!ready)load();else if(v.paused)roll();else v.pause()}
})
stage.addEventListener('pointercancel',()=>{from=null})
GIFT.nap(()=>v.pause(),()=>{if(show.open&&ready)roll()})
// The film itself. Phones only open the share sheet for a fresh tap, so if it took too long to arrive it asks for one more.
send.onclick=async()=>{
 const mine=turn,n=name();let f=ready;told.textContent=''
 if(!f){send.textContent=say.wait;try{f=await get(n)}catch{told.textContent=say.fail}if(mine!==turn)return;send.textContent=phone?say.send:say.save;if(!f)return;if(!ready){ready=f;v.src=f.url;roll()}}
 if(phone&&navigator.canShare({files:[f.file]})){try{await navigator.share({files:[f.file]})}catch(e){if(e?.name==='NotAllowedError')told.textContent=say.again}return}
 const a=document.createElement('a');a.href=phone?'/films/'+n:f.url;a.download=f.file.name;document.body.append(a);a.click();a.remove()
}
if(location.hash)fromLink()
})()
