'use strict';
const $=s=>document.querySelector(s),canvas=$('canvas'),g=canvas.getContext('2d'),stage=$('#stage');
const names=['clouds','gems','coins'], title=['Cloud Choir','Prism Song','Lucky Penny'];
const hints=['Hold the cloud to grow a chord','Slide across the jewel to play','Tap the coin to flip it'];
const wishes=[
 ['May the day feel a little lighter.','May the sky leave a window open.','May you have time to watch it drift.','May the rain find your garden.','May a long breath bring you home.'],
 ['May you catch the light just right.','May an old idea turn a new color.','May someone see what you see.','May the cracks let the music in.','May you find a little blue in the violet.'],
 ['May your luck rub off on someone.','May you find a friend in the change.','May the next coffee be on a stranger.','May you spend the afternoon slowly.','May the good you give come round again.']];
const palettes=[['#13265b','#568ecb','#ffaa96','#442d67','#100f37'],['#0f082b','#342179','#b34dba','#501f70','#100627'],['#220f32','#8f3248','#ff944d','#9a4138','#230e27']];
const noun=new Image();noun.src='../pocket-prayers/media/art/noun-01.png';
const tau=Math.PI*2,{sin,cos,abs}=Math,reduce=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,x,y,r,d,m=0,started=-10000,down=false,key=-1,clock=0,muted=false,turn=0,last=-1000;
let audio,master,echo,active=[],ticker,finish,press;
function listen(){
 if(muted)return;
 try{
 if(!audio){
  audio=new (window.AudioContext||window.webkitAudioContext)();
  master=audio.createGain();master.gain.value=.68;master.connect(audio.destination);
  echo=audio.createDelay();echo.delayTime.value=.344;
  const tail=audio.createGain(),low=audio.createBiquadFilter();
  low.frequency.value=2400;tail.gain.value=.34;echo.connect(low);low.connect(tail);tail.connect(master);tail.connect(echo);
 }
 audio.resume().catch(()=>{});
 }catch{muted=true;label()}
}
function note(f,len,amp,attack=.012,hold=false){
 if(!audio||muted)return;
 const t=audio.currentTime;
 const env=audio.createGain();env.gain.setValueAtTime(.00001,t);
 env.gain.exponentialRampToValueAtTime(amp,t+attack);
 if(!hold)env.gain.exponentialRampToValueAtTime(.00001,t+len);
 env.connect(master);env.connect(echo);
 const tones=m===0?[[1,1],[1.003,.38],[2,.14]]:m===1?[[1,1],[2.002,.33],[3.01,.16]]:[[1,1],[2.71,.32],[4.17,.08]];
 for(const [ratio,vol] of tones){
  const o=audio.createOscillator(),a=audio.createGain();a.gain.value=vol;o.frequency.value=f*ratio;o.connect(a);a.connect(env);o.start(t);o.stop(t+len+.1);
  if(hold)active.push({o,env})
 }
}
function release(){
 down=false;press=null;clearInterval(ticker);
 for(const {o,env} of active){
  const t=audio.currentTime,level=env.gain.value;env.gain.cancelScheduledValues(t);env.gain.setValueAtTime(level,t);env.gain.setTargetAtTime(0,t,.22);o.stop(t+1.4)
 }
 active=[];
}
function label(){
 $('#sound').textContent=muted?'Sound off':'Sound on';$('#sound').setAttribute('aria-pressed',String(!muted));
}
$('#sound').onclick=()=>{
 muted=!muted;label();release();
 if(!muted)listen();
 if(master)master.gain.setTargetAtTime(muted?0:.68,audio.currentTime,.025);
 if(!muted)note(523,1,.1)
};
function wish(){turn=(turn+1)%5;$('p').textContent=wishes[m][turn]}
function pluck(clientX){
 const k=Math.min(7,Math.max(0,Math.floor(4+(clientX-x)*3.55/r)));
 if(key===k||performance.now()-last<42)return;
 queue();key=k;last=performance.now();note([293.66,329.63,369.99,440,493.88,587.33,659.26,739.99][k],2.8,.12);
 spark(x+(k-3.5)*r/3.55,y,12)
}
function begin(clientX){
 if(down||m===2&&performance.now()-started<1450)return;
 queue();listen();down=true;started=performance.now();key=-1;
 if(m===0){
  let n=0;
  const swell=()=>{
   if(n<5)note([146.83,220,293.66,369.99,493.88][n++],30,.055,.42,true);
   else note([440,587.33,739.99,880,659.26,493.88][n++%6],3,.042,.27);
   spark(x+(.5-Math.random())*r,y,6);
   if(n===32)release()
  };
  swell();ticker=setInterval(swell,530);wish()
 }else if(m===1){pluck(clientX);wish()}
 else{
  note(987.77,1.6,.11);note(1479.98,1,.042);
  finish=setTimeout(()=>{wish();spark(x,y,45);note(659.26,2,.13);note(987.77,2.4,.06)},1180)
 }
}
stage.onpointerdown=e=>{if(down)return;stage.setPointerCapture(e.pointerId);press=e.pointerId;begin(e.clientX)};
stage.onpointermove=e=>{if(e.pointerId===press&&down&&m===1)pluck(e.clientX)};
stage.onlostpointercapture=e=>{if(e.pointerId===press)release()};
stage.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)begin(x)}else if(m===1&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();listen();pluck(x+(((key<0?3:key)+(e.key==='ArrowRight'?1:7))%8-3.5)*r/3.55)}};
stage.onkeyup=release;stage.onblur=release;
stage.onclick=e=>{if(e.detail===0&&!down){begin(x);setTimeout(release,1200)}};
document.onvisibilitychange=()=>{if(!window.PrayQuiet.active){release();clearTimeout(finish);audio?.suspend()}};
let seed=7;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const stars=Array.from({length:135},()=>[rand(),rand(),rand()]);
let dust=[];
function spark(a,b,count){
 if(reduce.matches)return;
 for(let j=0;j<count;j++){
  const t=rand()*tau,v=(.2+rand())*r;
  dust.push([a,b,v*cos(t),v*sin(t),performance.now()])
 }
}
function disc(c,a,b,size,color){
 c.fillStyle=color;c.beginPath();c.arc(a,b,size,0,tau);c.fill()
}
function line(c,a,b,end,colors){
 const fill=c.createLinearGradient(a,b,a,end);
 colors.forEach((s,i)=>fill.addColorStop(i/(colors.length-1),s));return fill
}
function halo(c,a,b,size,col){
 const f=c.createRadialGradient(a,b,0,a,b,size);f.addColorStop(0,col);f.addColorStop(1,col.slice(0,7)+'00');disc(c,a,b,size,f)
}
function twinkle(a,b,z){
 g.save();g.translate(a,b);g.scale(z,z);g.fillStyle='#fffbd5';g.beginPath();g.moveTo(0,-1.5);
 for(let j=0;j<4;j++){g.quadraticCurveTo(0,0,1.5,0);g.rotate(tau/4)}
 g.fill();g.restore()
}
// Paint cottony cloud banks once, from backlit clusters of smaller puffs.
function cloud(){
 const art=document.createElement('canvas');art.width=960;art.height=610;
 const c=art.getContext('2d');c.translate(480,350);
 for(const [a,b,s] of [[-302,35,98],[250,15,132],[-184,-30,135],[28,-75,196],[161,51,116],[-98,61,121],[-253,86,65],[46,110,81]]){
  const balls=[[a,b,s]];
  for(let i=0;i<110;i++){
   const t=rand()*tau,rad=rand()**.45*s;
   balls.push([a+rad*cos(t),b+rad*sin(t)*.92,s*(.04+rand()*.24)])
  }
  balls.sort((l,u)=>l[2]-u[2]);
  for(const [cx,cy,z] of balls){
   const f=c.createRadialGradient(cx-.16*z,cy+.36*z,.1*z,cx,cy,z*1.03);
   const light=Math.max(0,Math.min(1,.42+(b-cy)/s*.59));
   f.addColorStop(0,'hsla('+(244+light*120)+',80%,'+(74+light*22)+'%,.93)');
   f.addColorStop(.68,'hsla('+(280+light*107)+',95%,'+(84+light*13)+'%,.95)');
   f.addColorStop(.9,'rgba(255,235,203,.85)');f.addColorStop(1,'rgba(255,223,199,0)');disc(c,cx,cy,z,f)
  }
 }
 return art
}
const puff=cloud();
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;d=Math.min(2,devicePixelRatio||1);canvas.width=w*d;canvas.height=h*d;
 const box=stage.getBoundingClientRect();x=w/2;y=box.top+scrollY+box.height/2;r=Math.min(w*.33,box.height*.37,240)
}
new ResizeObserver(resize).observe(document.body);
function sun(t){
 const s=down?Math.min(1,(performance.now()-started)/2300):0;
 g.save();g.translate(0,-r*.26);g.rotate(t*.07);g.fillStyle='#fff4bf';
 for(let i=0;i<48;i++){g.rotate(tau/48);g.fillRect(-.004*r,.71*r,.008*r,r*((i%2?.13:.32)+s*.16))}
 g.rotate(-t*.07);
 halo(g,0,0,r*1.65,'#fff5a0');disc(g,0,0,r*.64,line(g,0,-r*.64,r*.64,['#fffde0','#ffbf54','#ff8360']));
 g.restore();const size=r*(2.47+s*.18);
 g.drawImage(puff,-size/2,-size*.22,size,size*.635);
}
function jewel(t){
 const hue=key<0?330:key*38+172,angle=t*.25+(key<0?0:key*.26);
 const pts=(n,size,high,offset)=>Array.from({length:n},(_,i)=>{
  const a=angle+tau*i/n+offset;
  return [cos(a)*size*r,(high+sin(a)*size*.26)*r,sin(a)*size]
 });
 const top=pts(10,.55,-.64,0),belt=pts(10,1,-.23,.314),base=[0,.97*r,0],faces=[];
 for(let i=0;i<10;i++){
  let j=(i+1)%10;
  faces.push([belt[i],belt[j],base],[top[i],top[j],belt[i]],[top[j],belt[i],belt[j]])
 }
 const depth=f=>f.reduce((a,p)=>a+p[2],0);
 faces.sort((a,b)=>depth(a)-depth(b));faces.push(top);
 for(const [i,f] of faces.entries()){
  const a=f[0],b=f[2],v=sin(i*83+angle*2);
  const col=g.createLinearGradient(a[0],a[1],b[0],b[1]);
  col.addColorStop(0,'hsl('+(hue+v*39)+' 100% '+(53+v*32)+'%)');
  col.addColorStop(.55,'hsl('+(hue+v*28)+' 96% '+(45+sin(i*171)*25)+'%)');
  col.addColorStop(1,'hsl('+(hue+30)+' 100% '+(i%2?87:55)+'%)');
  g.fillStyle=col;g.strokeStyle='#ffefed88';g.lineWidth=.9;g.beginPath();f.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill();g.stroke()
 }
 for(const i of [2,6,9]){const [a,b]=belt[i];twinkle(a,b,r*(.07+.06*sin(i+t*2)))}
}
function coin(t){
 const u=Math.min(1,(performance.now()-started)/1180);
 const flip=reduce.matches?0:tau*3*(1-(1-u)**1.5);
 g.translate(0,reduce.matches?0:-sin(u*Math.PI)*r*.39);g.rotate(-.17+.075*sin(t));
 g.scale(r/150,r/150);
 const k=Math.max(.025,abs(cos(flip+.28*sin(t))));
 for(let j=13;j>=0;j--){
  g.save();g.translate(0,j);g.scale(1,k);
  disc(g,0,0,150,j?j%3?'#a54b13':'#d57719':line(g,0,-150,150,['#fffed3','#fba824','#fff8af','#ffbf35']));g.restore()
 }
 g.scale(1,k);
 for(let i=0;i<120;i++){g.rotate(tau/120);g.fillStyle='#b6570a';g.fillRect(-1,134,2,10)}
 disc(g,0,0,131,'#8c3b09');disc(g,0,1,129,line(g,0,-130,130,['#ffbc2f','#ffeb87','#e4840d']));
 disc(g,0,0,96,'#cd6719');disc(g,0,1,94,'#ffdb70');
 if(noun.naturalWidth){g.imageSmoothingEnabled=false;g.drawImage(noun,-66,-66,132,132)}
 g.fillStyle='#81370c';g.font='bold 16px serif';g.textAlign='center';
 for(const [label,z] of [['N O U N S   M O N E Y',1],['G O O D   L U C K',-1]]){
  Array.from(label).forEach((letter,i)=>{g.save();g.rotate(z*(i-(label.length-1)/2)*.112);g.fillText(letter,0,6-112*z);g.restore()})
 }
 twinkle(-103,-102,17);twinkle(115,82,10)
}
function draw(now){
 const t=reduce.matches?0:now/1000;
 g.setTransform(d,0,0,d,0,0);g.fillStyle=line(g,0,0,h,palettes[m]);g.fillRect(0,0,w,h);
 for(const [a,b,v] of stars){
  g.globalAlpha=.55+.4*sin(t*1.6+a*125);if(v>.94)twinkle(a*w,b*h,4);else disc(g,a*w,b*h,v*1.5,'#fff8da')
 }
 g.globalAlpha=1;
 for(let i=0;i<8;i++){
  const size=(.64+i*.11)*Math.min(w,900),edge=i%2?w:0;
  g.globalAlpha=.14+i*.032;
  g.drawImage(puff,edge-size*(i%2?.32:.68)+sin(i+t*.13)*size*.056,h*(.47+i*.062)-size*.25,size,size*.5)
 }
 g.globalAlpha=1;g.fillStyle=line(g,0,h*.5,h,['#0b0a2500','#0b0a2590','#0b0a25db']);g.fillRect(0,h*.5,w,h*.5);
 g.save();g.translate(x,y+sin(t*1.45)*r*.043);
 halo(g,0,0,r*1.85,['#ffce8fbd','#ff61eac2','#ffcc4aad'][m]);
 g.strokeStyle='#fff2c559';g.lineWidth=.8;
 for(const scale of [1.21,1.26]){g.beginPath();g.arc(0,0,scale*r,0,tau);g.stroke()}
 for(let j=0;j<12;j++){const a=t*.08+j*tau/12;twinkle(1.235*r*cos(a),1.235*r*sin(a),j%3?3:7)}
 ;[sun,jewel,coin][m](t);g.restore();
 dust=dust.filter(([a,b,v,z,born])=>{
  const age=(now-born)/1400;if(age>=1)return false;
  twinkle(a+age*v,b+age*z-age*r*.5,6*(1-age));return true
 });
 if(!reduce.matches||m===2&&now-started<1350)queue()
}
let frame;
function queue(){if(!frame)frame=requestAnimationFrame(t=>{frame=0;draw(t)})}
function mode(){
 release();clearTimeout(finish);started=-10000;key=-1;turn=0;dust=[];
 m=Math.max(0,names.indexOf(location.hash.slice(1)));
 document.querySelectorAll('nav a').forEach((a,i)=>i===m?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('h1').textContent=title[m];$('p').textContent=wishes[m][0];$('#tip').textContent=hints[m];stage.setAttribute('aria-label',hints[m]);
 resize();queue()
}
onhashchange=mode;noun.onload=queue;reduce.onchange=queue;
new ResizeObserver(queue).observe(document.body);mode()
