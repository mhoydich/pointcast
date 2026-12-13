'use strict';
const $=id=>document.getElementById(id);
const date=new Date(), local=opt=>date.toLocaleDateString('en-US',{...opt,timeZone:'America/Los_Angeles'});
const day=local({year:'numeric',month:'numeric',day:'numeric'});
const [m,d,y]=day.split('/').map(Number), seed=Math.floor(Date.UTC(y,m-1,d)/86400000);
$('date').textContent=local({weekday:'short',month:'short',day:'numeric'}).toUpperCase()+'\nEL SEGUNDO';
const ctx=$('scene').getContext('2d');
const ink='#191632',mint='#a5f5c3',yellow='#ffdd75',rose='#ff7667';
function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function line(x,y,u,v,c,w=1){
 const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
 for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,c);
}
let state=17;
const rnd=n=>{state=(state*16807)%2147483647;return state%n};
function palm(x,y,h){
 for(let i=0;i<h;i++)box(x+Math.sin(i/h*3)*h*.07,y-i,Math.ceil(h/17),1,ink);
 for(const sign of [-1,1])for(const [width,rise] of [[.29,.14],[.39,.07],[.24,-.03],[.13,.24]]){
 for(let j=0;j<width*h;j++){
 const q=j/(h*width);
 box(x+sign*j,y-h-4*rise*h*q*(1-q)+q*q*h*.1,2,Math.ceil((1-q)*h*.066)+rnd(3),ink);
 }}
}
function art(){
 state=17;
 ['#443597','#6947b3','#9a53b1','#ca5da4','#ef6e8e','#ff8b70','#ffaf67','#ffcc72'].forEach((c,i)=>box(0,i*12,320,12,c));
 for(let j=0;j<49;j++)box(rnd(320),rnd(40),1,1,'#ffe5bc');
 for(let i=-28;i<=28;i++){
 const r=Math.floor(Math.sqrt(784-i*i));
 if(i<6||i%5>0)box(75-r,63+i,2*r,1,'#fff29b');
 }
 for(let j=0;j<22;j++)box(rnd(320),39+rnd(44),7+rnd(34),1,'#ffb77e');
 box(0,88,320,58,'#5356a6');
 for(let i=0;i<160;i++)box(rnd(320),88+rnd(55),2+rnd(24),1,'#9473c5');
 for(let i=0;i<48;i++)box(56+rnd(28),88+rnd(46),4+rnd(16),1,'#ffba79');
 for(let i=0;i<320;i++)box(i,137-Math.floor(i*.086),1,44,ink);
 for(let x=175;x<315;x+=22)box(x,97,6,31,ink);
 box(99,110,211,6,ink);box(100,106,210,4,rose);
 box(127,60,144,46,ink);box(130,63,138,42,'#863f6a');
 for(let i=0;i<10;i++)box(130,64+i*4,137,1,'#532f60');
 for(let j=0;j<17;j++)box(116+j*2,48-j,166-4*j,1,ink);
 box(112,49,174,12,ink);box(115,51,168,4,rose);box(117,55,164,2,yellow);
 box(216,12,2,28,ink);box(206,19,22,2,ink);box(211,14,12,2,ink);box(215,9,4,4,rose);
 for(let x of [201,231]){line(x,12,x+(x<216?-4:4),18,mint);line(x,24,x+(x<216?-4:4),18,mint)}
 box(171,29,42,19,ink);box(173,31,38,15,'#ca4267');
 ['01001110111','11000010101','01001110101','01000010101','11101110111'].forEach((row,j)=>[...row].forEach((v,i)=>{if(+v)box(176+i*3,33+j*2,2,2,yellow)}));
 for(let i=0;i<4;i++){
 const x=136+i*33;
 box(x,66,26,34,ink);box(x+3,69,20,27,[rose,mint,'#bba6ff',yellow][i]);
 box(x+12,69,2,27,ink);box(x+3,80,20,2,ink);
 box(x+5,71,2,7,'#fff3cd');
 }
 for(let x of [119,276])box(x,59,4,48,ink);
 for(let i=0;i<5;i++)box(180-i*3,108+i*4,36+i*6,2,rose);
 palm(26,140,94);palm(51,139,48);palm(291,132,102);
 for(let i=0;i<3;i++){const x=80+i*12,y=25-(i%2)*6;line(x,y,x+4,y+3,ink);line(x+4,y+3,x+8,y,ink)}
}
art();
let sound=true,audio,serial=0,posting=false;
function tone(i){
 if(!sound)return;
 try{
 audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
 const t=audio.currentTime;
 for(const [factor,level] of [[1,.145],[2.01,.032]]){
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=[330,392,494,587][i]*factor;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.74);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.76);
 }
 }catch{$('mute').textContent='Visual only'}
}
$('mute').onclick=()=>{sound=!sound;$('mute').textContent=sound?'Sound on':'Sound off';$('mute').setAttribute('aria-pressed',String(sound));tone(2)};
const panels=['bell','light','park'];
function openDoor(panel,title,tag){
 serial++;
 for(const p of panels)$(p+'Panel').hidden=p!==panel;
 $('title').textContent=title;$('label').textContent=tag;
 $('door').showModal();$('door').scrollTop=0;
}
function closeDoor(){if(!posting)$('door').close()}
$('close').onclick=$('skip').onclick=closeDoor;
$('door').oncancel=e=>{if(posting)e.preventDefault()};
$('door').onclose=()=>{serial++;pads.forEach(p=>p.classList.remove('lit'))};
function saved(key){try{return localStorage.getItem('club130:'+key)}catch{return null}}
function save(key,value){try{localStorage.setItem('club130:'+key,value)}catch{}}
const hello='Ding dong! A hello for the next caller at Club 130. https://pointcast.xyz/shortwave/club/';
let rang=saved('bell')===day;
$('message').textContent=hello;
let random=seed;
const tune=Array.from({length:7},()=>{random=random*16807%2147483647;return Math.floor(random/8192)%4});
$('ring').onclick=()=>{
 $('host').textContent='You found me! Try Porch Lights. The first two notes are the start of my tune.';
 openDoor('bell','Ding dong!','PIP · DOOR BOT');
 const run=serial;
 $('post').disabled=rang;
 $('receipt').textContent=rang?'You already posted a hello today.':'';
 $('title').textContent='Ding dong!  '+(tune[0]+1);
 tone(tune[0]);
 tune.slice(1,4).forEach((v,i)=>setTimeout(()=>{
 if(serial===run){tone(v);$('title').textContent+=' '+(v+1)}
 },350*(i+1)));
};
let recent;
$('post').onclick=async()=>{
 if(posting||rang)return;
 posting=true;$('post').disabled=$('close').disabled=$('skip').disabled=true;
 $('receipt').textContent='Sending…';
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);
 try{
 const res=await fetch('/api/shortwave',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:hello,via:'page'}),signal:ctrl.signal});
 const data=await res.json();
 if(!res.ok||!data.ok||!data.post)throw Error();
 recent=data.post;rang=true;save('bell',day);$('receipt').textContent='Hello posted. Thanks for ringing!';$('skip').textContent='Done';refresh();
 }catch{$('receipt').textContent='Post unconfirmed. Check Shortwave before trying again.'}
 finally{clearTimeout(timer);posting=false;$('post').disabled=rang;$('skip').disabled=$('close').disabled=false}
};
const pads=Array.from($('pads').children);
let round=2,index=0,ready=false,clues=false,best=Number(saved('score'+day))||0;
function enable(on){ready=on;pads.forEach(p=>p.disabled=!on)}
function light(i){
 const pad=pads[i],stamp=String(performance.now());
 pad.dataset.stamp=stamp;pad.classList.add('lit');tone(i);
 setTimeout(()=>{if(pad.dataset.stamp===stamp)pad.classList.remove('lit')},370);
}
function promptTurn(){
 $('progress').textContent='Your turn · '+index+' of '+round+(clues?' · '+tune.slice(0,round).map(n=>n+1).join(' '):'');
}
function begin(){
 const run=++serial;index=0;enable(false);$('start').disabled=true;
 $('start').textContent='Watch…';
 $('progress').textContent='Remember '+round+' lights.';
 light(tune[0]);
 for(let i=1;i<round;i++)setTimeout(()=>{if(serial===run)light(tune[i])},i*650);
 setTimeout(()=>{if(serial!==run)return;enable(true);promptTurn();$('start').disabled=false;$('start').textContent='Replay pattern';pads[0].focus({preventScroll:true})},round*650);
}
$('lights').onclick=()=>{
 openDoor('light','Porch Lights','DOOR 01 · BEST '+best+'/7');
 round=2;enable(false);$('progress').textContent='You can play with sound off.';$('start').disabled=false;$('start').textContent='Start game';
};
$('start').onclick=begin;
$('hint').onclick=()=>{clues=!clues;$('hint').textContent=clues?'Hide number clues':'Show number clues';if(ready)promptTurn();else if(!$('start').disabled)$('progress').textContent=clues?'Numbers will appear on your turn.':'Clues off.'};
pads.forEach((p,i)=>p.onclick=()=>{
 if(!ready)return;
 light(i);
 if(i!==tune[index]){
 enable(false);$('progress').textContent='That one was '+(tune[index]+1)+'. Try the same round again.';$('start').textContent='Try again';
 }else if(++index===round){
 enable(false);best=Math.max(best,round);save('score'+day,best);$('label').textContent='DOOR 01 · BEST '+best+'/7';
 if(round===7){$('host').textContent='Seven lights! You’ve got the keys to the club. Come back tomorrow for a new tune.';$('progress').textContent='All seven! The clubhouse is yours.';$('start').textContent='Play again';round=2}
 else{$('progress').textContent=round+' lights! Ready for one more?';round++;$('start').textContent='Play '+round+' lights'}
 }else return promptTurn();
 $('start').focus({preventScroll:true});
});
document.addEventListener('keydown',e=>{
 if($('door').open&&!$('lightPanel').hidden&&ready&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[1-4]$/.test(e.key))pads[Number(e.key)-1].click();
});

const parks=[
 [1,'Acacia Park','My name is a flowering tree. Find me in the 600 block of West Acacia.'],
 [3,'Candy Cane Park','I sound like a peppermint treat. My street is Whiting.'],
 [6,"Clutter’s Park",'Look up for planes near Imperial and Sheldon. My name sounds like a messy room.'],
 [7,'Constitution Park','I share a name with a founding document. Find me between Sycamore and Maple.'],
 [8,'El Segundo Dog Park','My guests have four paws. There’s even a water fountain just for them.'],
 [9,'Freedom Park','My name is another word for liberty. I sit on Illinois Street.'],
 [12,'Hilltop Park','My name puts you above the valley. Look for a seasonal pool by Maryland and Grand.'],
 [13,'Holly Valley Park','Two little swings near West Holly and Valley. The street signs give me away.'],
 [14,'Imperial Strip & Memory Tree Row','I’m a long ribbon of green with a row of trees along Imperial.'],
 [15,'Independence Park','My name comes before Day on the Fourth of July. Look along Washington near Walnut.'],
 [17,'Kansas Park','I share a name with the Sunflower State. You’ll find me at Holly and my namesake street.'],
 [18,'Library Park','Books and a gazebo are your clues. Look on the 600 block of Main Street.'],
 [19,'Recreation Park','Try a pickleball game at 401 Sheldon Street. My friends call me Rec.'],
 [23,'Sycamore Park','My tree has mottled bark. I share my name with a street at California Street.'],
 [26,'Washington Park','I’m named like the first US president. Look between Maple and Mariposa.']
];
const answer=parks[seed%parks.length];
$('quiz').onclick=()=>{
 openDoor('park','Mystery Park','DOOR 02 · EL SEGUNDO');
 $('clue').textContent=answer[2];$('listen').hidden=true;$('result').textContent='';$('choices').replaceChildren();
 const opts=[answer,parks[(seed+4)%15],parks[(seed+11)%15]];
 for(let i=0;i<3;i++){
 const park=opts[(i+tune[0]+tune[1])%3],b=document.createElement('button');
 b.textContent=park[1];
 b.onclick=()=>{
 b.disabled=true;
 if(park!==answer){tone(0);$('result').textContent='Try another. Read the clue once more.';return}
 tone(3);b.classList.add('right');for(const c of $('choices').children)c.disabled=true;
 $('result').textContent='Yes! '+answer[1]+' is today’s mystery park.';
 $('listen').href='/shortwave/park-radio/?park='+answer[0];$('listen').hidden=false;
 $('host').textContent='Today’s secret is '+answer[1]+'. See if a friend can guess it too.';
 };
 $('choices').append(b);
 }
};
let lastLoad=0;
async function refresh(){
 const id=++lastLoad;
 $('status').textContent='Checking Shortwave…';
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),9500);
 try{
 const r=await fetch('/api/shortwave?limit=40',{cache:'no-store',signal:ctrl.signal});
 const data=await r.json();if(id!==lastLoad)return;
 if(!r.ok||!data.ok||!Array.isArray(data.posts))throw Error();
 const posts=data.posts.filter(p=>typeof p?.text==='string'&&Number.isFinite(Date.parse(p.at)));
 if(recent&&!posts.some(p=>p.id===recent.id))posts.unshift(recent);
 const cards=posts.slice(0,5).map(p=>{
 const el=document.createElement('article'),meta=document.createElement('div'),body=document.createElement('p');
 const source=p.via==='agent'?'BOT':p.via==='air'?'STATION':p.attribution==='card'?'CARD':'GUEST';
 meta.className='meta';
 meta.textContent=source+' · '+String(p.who||'visitor').slice(0,40)+' · '+new Date(p.at).toLocaleString('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+' PT';
 const text=p.text===hello?'🔔 A hello for the next caller!':p.text;
 body.textContent=text.length>110?text.slice(0,106)+'…':text;
 el.append(meta,body);
 if(text.length>110){
 const details=document.createElement('details'),summary=document.createElement('summary'),full=document.createElement('p');
 summary.textContent='Read full post';full.textContent=text;details.append(summary,full);el.append(details);
 details.ontoggle=()=>body.hidden=details.open;
 }
 if(p.text===hello){const a=document.createElement('a');a.href='/shortwave/yo/#yo';a.textContent='Open Yo! →';el.append(a)}
 return el;
 });
 $('feed').replaceChildren(...cards);
 $('status').textContent=cards.length?'Recent Shortwave posts · Names may be self-reported.':'Quiet for now. Leave the next caller a hello.';
 }catch{if(id===lastLoad)$('status').textContent='Couldn’t refresh. Try the town board below.'}
 finally{clearTimeout(timer)}
}
$('refresh').onclick=refresh;refresh();
