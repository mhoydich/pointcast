'use strict';
const $=id=>document.getElementById(id);
const home='https://pointcast.xyz/shortwave/yo/';
const spots={1:'Acacia Park',3:'Candy Cane Park',6:"Clutter’s Park",7:'Constitution Park',8:'El Segundo Dog Park',9:'Freedom Park',12:'Hilltop Park',13:'Holly Valley Park',14:'Imperial Strip & Memory Tree Row',15:'Independence Park',17:'Kansas Park',18:'Library Park',19:'Recreation Park',23:'Sycamore Park',26:'Washington Park'};
const words=new Map([
 ['yo',['Yo!','Thinking of you!']],
 ['coffee',['Coffee?','Meet for coffee on Main Street?']],
 ['walk',['Walk?','Take a lap around Recreation Park with me?']],
 ['back',['Yo back!','Good to hear from you!']]
]);
const notes={yo:[392,523],coffee:[330,494,659],walk:[294,330,392],draw:[523,659],park:[392,330,523],back:[523,392]};
let ctx,audible=true,current,received=false,frozen=false,sending=false;
function play(key){
 if(!audible)return;
 try{
 ctx??=new AudioContext();
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 notes[key].forEach((freq,i)=>{
 const t=ctx.currentTime+.106*i,o=ctx.createOscillator(),g=ctx.createGain();
 o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.105,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.42);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.43);
 });
 }catch{$('sound').textContent='No audio'}
}
$('sound').onclick=()=>{audible=!audible;$('sound').setAttribute('aria-pressed',String(audible));$('sound').textContent=audible?'Sound on':'Sound off';if(audible)play('yo')};
function parse(token){
 if(words.has(token))return {key:token};
 if(/^park-[1-9]\d?$/.test(token)&&spots[token.slice(5)])return {key:'park',park:+token.slice(5)};
 if(/^draw-[01]{25}$/.test(token)&&token.includes('1'))return {key:'draw',bits:token.slice(5)};
 return null;
}
function token(c){return c.key+(c.park?'-'+c.park:c.bits?'-'+c.bits:'')}
function lines(c){
 if(c.key==='draw')return ['Tiny drawing','A little picture from El Segundo.'];
 if(c.key==='park')return ['Park date?','Meet at '+spots[c.park]+'?'];
 return words.get(c.key);
}
function message(c){return lines(c).join(' ')+' '+home+'#'+token(c)}
function randomPark(){
 const choices=Object.keys(spots).map(Number).filter(v=>v!==current?.park);
 return choices[Math.floor(Math.random()*choices.length)];
}
function lock(yes){
 frozen=yes;
 $('actions').hidden=yes||received;$('confirm').hidden=!yes;$('received').hidden=!received;
 $('roll').hidden=$('erase').hidden=yes||received;
 for(const b of $('pixels').children)b.disabled=yes||received;
}
function paint(){
 const blank=!current.bits.includes('1');
 $('public').disabled=$('send').disabled=blank;
 Array.from($('pixels').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(current.bits[i]==='1')));
}
for(let i=0;i<25;i++){
 const b=document.createElement('button');
 b.setAttribute('aria-label','Row '+(Math.floor(i/5)+1)+', column '+(i%5+1));
 b.onclick=()=>{
 if(frozen||received)return;
 const a=current.bits.split('');a[i]=a[i]==='0'?'1':'0';current.bits=a.join('');
 $('link').hidden=true;$('feedback').textContent='';paint();
 };
 $('pixels').append(b);
}
function present(c,incoming=false){
 current=c;received=incoming;
 $('public').disabled=$('send').disabled=false;
 const [title,body]=lines(c);
 $('kind').textContent=received?'El Segundo · Card':'Preview';
 $('title').textContent=title;
 $('copy').textContent=c.bits&&!received?'Tap squares to draw. Tap again to erase.':body;
 $('drawing').hidden=!c.bits;$('destination').hidden=!c.park;
 if(c.park)$('radio').href='/shortwave/park-radio/?park='+c.park;
 if(c.bits)paint();
 $('link').hidden=true;$('feedback').textContent='';
 lock(false);
 if(!$('card').open)$('card').showModal();
 $('card').scrollTop=0;
}
for(const b of document.querySelectorAll('[data-key]'))b.onclick=()=>{
 const key=b.dataset.key;play(key);
 present(key==='park'?{key,park:randomPark()}:key==='draw'?{key,bits:'0101011111111110111000100'}:{key});
};
$('erase').onclick=()=>{current.bits='0'.repeat(25);$('link').hidden=true;$('feedback').textContent='';paint()};
$('roll').onclick=()=>{play('park');present({key:'park',park:randomPark()})};
$('close').onclick=()=>$('card').close();
$('card').onclose=()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search)};
$('reply').onclick=()=>{play('back');present({key:'back'});$('send').focus()};
$('send').textContent=navigator.share?'Share with a friend':'Copy card link';
$('send').onclick=async()=>{
 const c=current,url=home+'#'+token(c);
 if(navigator.share){
 try{await navigator.share({title:'Yo, Gundo!',text:lines(c).join(' '),url});return}
 catch(e){if(e.name==='AbortError')return}
 }
 if(current!==c)return;
 try{await navigator.clipboard.writeText(url);$('feedback').textContent='Link copied. Paste it into a message.'}
 catch{$('link').hidden=false;$('link').value=url;$('link').select();$('feedback').textContent='Copy this link into a message.'}
};
$('public').onclick=()=>{lock(true);$('feedback').textContent='';$('link').hidden=true;$('back').focus()};
$('back').onclick=()=>{lock(false);$('public').focus()};
$('publish').onclick=async()=>{
 if(!frozen||received||sending)return;
 sending=true;$('publish').disabled=$('back').disabled=$('close').disabled=true;
 $('feedback').textContent='Posting…';
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),10000);
 try{
 const res=await fetch('/api/shortwave',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:message(current),via:'page'}),signal:ctrl.signal});
 const data=await res.json();
 if(!res.ok||!data.ok||!data.post)throw Error(res.status===429?'Please wait before posting again.':'Check Shortwave before retrying.');
 $('card').close();play('back');load(data.post);
 $('board').scrollIntoView();$('refresh').focus({preventScroll:true});
 }catch(e){$('feedback').textContent=e.message.startsWith('Please wait')?e.message:'Post unconfirmed. Check Shortwave before retrying.'}
 finally{clearTimeout(timeout);sending=false;$('publish').disabled=$('back').disabled=$('close').disabled=false}
};
$('card').oncancel=e=>{if(sending)e.preventDefault()};
let recent=null,request=0;
async function load(post){
 const id=++request;
 if(post)recent=post;
 $('status').textContent='Checking for cards…';
 try{
 const res=await fetch('/api/shortwave?limit=40',{cache:'no-store'});
 const data=await res.json();
 if(id!==request)return;
 if(!res.ok||!data.ok||!Array.isArray(data.posts))throw Error();
 const rows=[];
 const feed=data.posts.slice();
 if(recent&&!feed.some(p=>p.id===recent.id))feed.unshift(recent);
 for(const p of feed){
 if(p.via!=='page'||typeof p.text!=='string'||!p.text.includes(home+'#'))continue;
 const c=parse(p.text.split(home+'#').pop());
 if(!c||message(c)!==p.text||!Number.isFinite(Date.parse(p.at)))continue;
 const b=document.createElement('button'),s=document.createElement('small'),a=document.createElement('strong');
 s.textContent=(p.who||'visitor')+' · '+new Date(p.at).toLocaleString('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+' PT';
 a.textContent=c.park?lines(c)[1]:lines(c)[0];b.append(a,s);
 b.onclick=()=>{play(c.key);present(c,true)};
 rows.push(b);if(rows.length===8)break;
 }
 $('posts').replaceChildren(...rows);
 $('status').textContent=(post?'Posted. ':'')+(rows.length?'Latest cards from Shortwave. Tap to open.':'No recent cards. Leave a hello for the next caller.');
 }catch{if(id===request)$('status').textContent=(post?'Posted. ':'')+'Couldn’t refresh the board. Try again.'}
}
$('refresh').onclick=()=>load();
function route(){if(sending)return;const c=parse(location.hash.slice(1));if(c)present(c,true)}
window.addEventListener('hashchange',route);route();load();
