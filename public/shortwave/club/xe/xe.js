'use strict';
const $=id=>document.getElementById(id);
const screenCanvas=$('crt'),g=screenCanvas.getContext('2d'),sheet=new Image();
const cells=new Uint8Array(960),atlas=document.createElement('canvas');
atlas.width=atlas.height=256;
let loaded=false,ascii=false,mode='menu',audio,sound=true,seq=0,pos=0,start=0,page=0,posts=[],best=null,lines=[];
try{const t=Number(localStorage.getItem('ds38'));if(t>0&&Number.isFinite(t))best=t}catch{}
const blue='#193990',white='#e2f4ff';
function paint(length=960){
 g.fillStyle=blue;g.fillRect(0,0,640,384);
 for(let i=0;i<length;i++){
 const c=cells[i],x=i%40*16,y=Math.floor(i/40)*16;
 if(loaded)g.drawImage(atlas,c%16*16,(c>>4)*16,16,16,x,y,16,16);
 else{g.fillStyle=white;g.font='bold 16px monospace';g.fillText(c>=128?'#':c<32?'*':String.fromCharCode(c),x+2,y+14)}
 }
}
sheet.onload=()=>{
 const a=atlas.getContext('2d');a.drawImage(sheet,0,0);
 const img=a.getImageData(0,0,256,256),px=img.data,source=px.slice();
 for(let i=0;i<65536;i++){
 const inverse=i>=32768,ink=source[(i%32768)*4]<128;
 px.set(inverse!==ink?[226,244,255,255]:[25,57,144,255],i*4);
 }
 a.putImageData(img,0,0);loaded=true;paint();
};
sheet.src='/images/atari-bbs/atascii.gif';
function reset(){cells.fill(32);lines=[]}
function put(x,y,v){if(x>=0&&x<40&&y>=0&&y<24)cells[y*40+x]=ascii?(v<32||v>126?35:v):v}
function text(x,y,s,inverse=false){
 for(let i=0;i<s.length&&i+x<40;i++){
 const v=s.charCodeAt(i);put(x+i,y,(v>=32&&v<=122?v:63)+(inverse&&!ascii?128:0));
 }
 lines.push(s.trim());
}
function mid(y,s,rev=false){text(Math.floor((40-s.length)/2),y,s,rev)}
function bar(y,s){mid(y,' '.repeat(Math.floor((40-s.length)/2))+s+' '.repeat(Math.ceil((40-s.length)/2)),true)}
function finish(msg){paint();$('copy').textContent=lines.join('\n');$('say').textContent=msg}
function beep(f,d=.08,delay=0,vol=.055,type='square'){
 if(!sound)return;
 try{
 audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
 const t=audio.currentTime+delay,o=audio.createOscillator(),v=audio.createGain();
 o.frequency.value=f;o.type=type;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(vol,t+.009);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+d+.01);
 }catch{$('audio').textContent='Silent'}
}
$('audio').onclick=()=>{sound=!sound;$('audio').textContent=sound?'Sound on':'Sound off';$('audio').setAttribute('aria-pressed',String(sound));if(sound)beep(740);else if(audio){audio.close().catch(()=>{});audio=null}};
function enter(name,keys){
 if(mode==='art'&&name!=='art')exitDesk();
 seq++;mode=name;reset();
 $('signal').textContent=name==='off'?'○ OFFLINE':name==='dial'?'◉ CALLING':'● LOCAL';
 $('dial').textContent=name==='dial'?'Skip':'Dial in';
 $('keys').className=name==='run'?'dash':'';
 $('keys').replaceChildren(...keys.map(([k,label])=>{
 const b=document.createElement('button'),n=document.createElement('b');
 n.textContent=k;b.dataset.key=k;b.append(n,label);
 b.onclick=()=>command(k);
 return b;
 }));
}
const alphabet={D:'65556',E:'74747',A:'25755',T:'72222',H:'55755',S:'74717',R:'65655'};
function splash(){
 bar(0,'FoReM XE  /  CLUB 130  /  TRIBUTE');
 for(const [i,c] of [...'DEATH STAR'].entries()){
 if(c===' ')continue;
 const x=2+i*4-(i>5?3:0);
 for(let y=0;y<5;y++)for(let j=0;j<3;j++)if(+alphabet[c][y]&(4>>j))put(x+j,y+2,160);
 }
 lines.push('DEATH STAR BBS');
 mid(8,'+  B U L L E T I N   B O A R D  +');
 for(let x=0;x<40;x++){
 const h=Math.floor(4*Math.abs(Math.sin((x+3)*.175))+.8*Math.sin(x*1.4));
 for(let j=0;j<h;j++)put(x,14-j,j===h-1?(x%3?8:10):160);
 put(x,15,18);
 }
 for(const [x,y] of [[1,9],[5,10],[12,11],[16,9],[26,10],[32,9],[38,10]])put(x,y,42);
 for(let y=0;y<5;y++)for(let x=0;x<7;x++){
 if(((x-3)/3.6)**2+((y-3)/3.4)**2<1)put(x+17,y+10,y===3?13:160);
 }
 mid(16,' SYSOPS  OVERLORD + FREDDIE ',true);
 text(2,18,'[1] 38-COL DASH');text(22,18,'[2] ARCHERY');
 text(2,19,'[R] READ POSTS');text(22,19,'[E] ENTER NOTE');
 text(2,20,'[D] DOWNLOAD');text(22,20,'[G] GOODBYE');
 text(2,22,'[A] '+(ascii?'ATASCII':'ASCII')+'    [*] HISTORY   [Y] YELL');
 text(2,23,'[B] ART DESK    COMMAND? ');put(27,23,160);
}
function menu(){
 enter('menu',[['1','Dash'],['2','Archery'],['R','Read'],['E','Write'],['D','Download'],['G','Goodbye'],['A',ascii?'ATASCII':'ASCII'],['*','History'],['Y','Yell']]);
 splash();finish('Press a key or tap a command. Dial in for the modem sound.');
}
function dial(){
 enter('dial',[['M','Skip']]);const run=seq;
 mid(6,'ATDT 130-XE');mid(9,'CALLING DEATH STAR BBS...');mid(13,'SIMULATED LOCAL CONNECTION');
 finish('Dialing locally. No phone call is made.');
 [[697,1209],[697,1477],[941,1336],[770,1336],[852,1209]].forEach((pair,i)=>pair.forEach(f=>beep(f,.18,i*.16,.082,'sine')));
 beep(2100,.7,.86,.045,'sine');
 for(let i=0;i<13;i++)beep(i%3?1070:1270,.09,1.5+i*.052,.035);
 setTimeout(()=>{
 if(run!==seq)return;
 mid(16,' CONNECT 300 ',true);finish('Connected at simulated 300 baud.');
 },1500);
 setTimeout(()=>{
 if(run!==seq)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){menu();return}
 reset();splash();
 const t=performance.now();
 function reveal(now){
 if(seq!==run)return;
 const n=Math.floor((now-t)*.5);
 if(n>=960){menu();return}
 paint(n);requestAnimationFrame(reveal);
 }
 requestAnimationFrame(reveal);
 },2250);
}
$('dial').onclick=()=>mode==='dial'?menu():dial();
function dash(){
 enter('run',[['J','Left'],['K','Right'],['0','Reset'],['M','Menu']]);pos=0;start=0;
 drawRun();
}
function drawRun(elapsed=0,wrong=false){
 reset();const key=pos%2?'K':'J',done=pos===38;
 bar(0,'DEATH STAR BBS / GAME 01');
 mid(3,' 38-COLUMN DASH ',true);
 mid(5,'ALTERNATE J AND K. START WITH J.');
 mid(7,'01                                38');
 for(let x=0;x<40;x++){put(x,9,18);put(x,13,18)}
 for(let y=10;y<=12;y++){put(0,y,124);put(39,y,124)}
 for(let x=1;x<=38;x++){
 put(x,11,x===pos?20:x<pos?160:46);
 if(x===pos){put(x,10,17);put(x,12,17)}
 }
 mid(15,'COLUMN '+String(pos).padStart(2,'0')+' / 38    '+elapsed.toFixed(2)+' SEC');
 mid(17,done?' FINISH! ':wrong?' SAME KEY! TRY '+key+' ':' NEXT KEY  '+key+' ',true);
 mid(19,'PERSONAL BEST   '+(best?best.toFixed(2)+' SEC':'--'));
 mid(22,done?'[0] RUN AGAIN    [M] MENU':'[0] RESET    [M] MENU');
 document.querySelectorAll('#keys button').forEach(b=>b.classList.toggle('next',!done&&b.dataset.key===key));
 finish(done?'Finished in '+elapsed.toFixed(2)+' seconds. Press 0 to race again.':pos?'Column '+pos+' of 38. Next key '+key+'.':'Tap J to start, then K. Use the two buttons or your keyboard.');
}
function step(k){
 if(pos>=38)return;
 const t=performance.now();
 if(k!==(pos%2?'K':'J')){drawRun(start?(t-start)/1000:0,true);return}
 if(!pos)start=t;
 pos++;const elapsed=(t-start)/1000;
 beep(200+pos*12,.082,0,.04);
 if(pos===38){
 if(!best||elapsed<best){best=elapsed;try{localStorage.setItem('ds38',best)}catch{}}
 [523,659,784,1047].forEach((f,i)=>beep(f,.32,.12*i));
 }
 drawRun(elapsed);
}

function download(){
 // Convert printable and inverse ATASCII cells to ANTIC screen codes for Graphics 0.
 const bytes=cells.map(v=>{const low=v&127;return (v&128)+(low<32?low+64:low<96?low-32:low)});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));
 a.download='CLUB130.GRA';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 $('say').textContent='CLUB130.GRA · 960 raw Graphics 0 screen bytes. No header. Artwork only.';
}
async function read(){
 enter('read',[['N','Next'],['P','Previous'],['M','Menu']]);
 const run=seq;
 mid(10,'SCANNING SHORTWAVE...');finish('Loading the public board.');
 try{
 const r=await fetch('/api/shortwave?limit=40',{cache:'no-store',signal:AbortSignal.timeout(9000)});
 const data=await r.json();if(seq!==run)return;
 if(!r.ok||!data.ok||!Array.isArray(data.posts))throw Error();
 posts=data.posts.filter(p=>typeof p?.text==='string').slice(0,40);page=0;readPage();
 }catch{if(seq===run){reset();mid(11,'BOARD UNAVAILABLE. [M] MENU');finish('Shortwave did not respond. M returns to the menu.')}}
}
function readPage(){
 if(!posts.length){reset();mid(10,'NO POSTS. [M] MENU');finish('No posts available.');return}
 reset();const p=posts[page];
 bar(0,'SHORTWAVE / '+(page+1)+' OF '+posts.length);
 const safe=s=>String(s).replace(/[^ -z]/g,'?');
 text(1,2,'FROM '+safe(p.who||'visitor').slice(0,32));
 text(1,3,'VIA '+safe(p.via||'guest').slice(0,25).toUpperCase());
 let s=safe(p.text).slice(0,280),y=5;
 while(s&&y<21){
 let end=s.length<=38?s.length:s.lastIndexOf(' ',38);
 if(end<18&&s.length>38)end=38;
 text(1,y++,s.slice(0,end));s=s.slice(end).trimStart();
 }
 mid(22,'[P] PREV   [N] NEXT   [M] MENU');
 finish('Public Shortwave post. Names may be self-reported.');
 $('copy').textContent=String(p.who||'visitor')+'\n'+p.text;
}
function info(k){
 enter('info',[['M','Menu']]);
 const history=k==='*';
 bar(0,history?'DATABASE 01 / LOG-ON BULLETIN':'YELL FOR SYSOP');
 const content=history?['DEATH STAR BBS','OVERLORD + FREDDIE','', '1987 / 300 BAUD / ATARI 130XE','LESS THAN ONE MEGABYTE OF STORAGE','','FoReM = FRIENDS OF RICK E. MOOSE','FREDDIE REMEMBERS CUSTOM CODE,','A DASH, ARCHERY AND A PROGRAM','THAT TYPED BACK LIKE A PERSON.','','THIS IS A NEW SHORTWAVE TRIBUTE.','SEE THE NOTES BELOW FOR SOURCES.']:['PAGING THE SYSOPS...','','PIP / LOCAL BOT','THE ORIGINAL OPERATORS ARE AWAY.','I CAN KEEP THE LINE WARM.','','TRY THE 38-COLUMN DASH.','J K J K J K ...','','NO MESSAGE HAS BEEN SENT.'];
 content.forEach((s,i)=>mid(3+i,s));mid(21,' [M] MAIN MENU ',true);finish(history?'Launch details follow Mike’s account.':'Pip is a scripted local host. Nobody was contacted.');
}
function command(k){
 if(mode==='run'&&(k==='J'||k==='K'))return step(k);
 beep(540,.09);
 if(k==='M')return menu();
 if(mode==='off')return dial();
 if(mode==='run'&&k==='0')return dash();
 if(mode==='read'&&posts.length){page=(page+(k==='N'?1:-1)+posts.length)%posts.length;return readPage()}
 if(mode!=='menu')return;
 if(k==='1')dash();
 if(k==='2')location.href='/atari-bbs/death-star/';
 if(k==='R')read();
 if(k==='E')location.href='/shortwave/yo/';
 if(k==='A'){ascii=!ascii;menu()}
 if(k==='D')download();
 if(k==='*'||k==='Y')info(k);
 if(k==='G'){
 enter('off',[['C','Call again']]);
 mid(8,'THANKS FOR CALLING DEATH STAR BBS');mid(12,' NO CARRIER ',true);mid(16,'[C] CALL AGAIN');finish('Disconnected locally. Tap C to call again.');beep(250,.3,.16);
 }
}
document.addEventListener('keydown',e=>{
 if(mode==='art'||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 const k=e.key.toUpperCase();
 if(k==='B'&&mode==='menu'){openDesk();return}
 if(e.key==='Escape'&&mode!=='menu'){menu();return}
 if(Array.from($('keys').children).some(b=>b.dataset.key===k)){
 e.preventDefault();command(k);
 }
});
$('race').onclick=()=>{dash();document.querySelector('.case').scrollIntoView();$('keys').firstChild.focus({preventScroll:true})};
menu();
