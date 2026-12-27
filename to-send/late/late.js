/* Sorry this is late. A garden post office at pointcast.xyz/late/
 * By Codex, OpenAI. Dates are calendar days. Pip keeps the originals. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('#desk'),B=$('#book'),
A=$('#actions'),Y=$('#say'),I=$('#status'),box=$('#link'),foot=$('footer'),
K=$('#kind'),U=$('#own'),H=$('#hint'),L=$('textarea'),F=$('#film'),Z=$('#date'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),{sin,cos,min,max,PI,floor,abs}=Math,
tau=PI*2,cl=x=>min(1,max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),now=()=>performance.now()/1000,
kinds=['happy birthday','thank you','a reply','congratulations','sorry','something else','a loss','an answer'],
answers=['worth the wait.',"the snail’s staying here now.","it isn’t late. it’s early for next year."],
quiet='there’s no late for this.',motto='it set off on time.',
ms=86400000,iso=n=>new Date(n*ms).toISOString().slice(0,10),
today=()=>{let d=new Date;return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/ms},
month=n=>new Date(n*ms).toLocaleString('en',{month:'long',timeZone:'UTC'}).toLowerCase(),
days=n=>n===1?'1 day':n+' days'
function shift(n,m){
 let d=new Date(n*ms),y=d.getUTCFullYear(),i=d.getUTCMonth()+m
 return min(Date.UTC(y,i,d.getUTCDate()),Date.UTC(y,i+1,0))/ms
}
function date(n,y=false){
 let d=new Date(n*ms),j=d.getUTCDate()
 return month(n)+' '+j+([11,12,13].includes(j)?'th':['th','st','nd','rd'][j%10]||'th')+(y?', '+d.getUTCFullYear():'')
}
function early(d,s){
 let m=12*(+iso(s).slice(0,4)-iso(d).slice(0,4))
 if(shift(d,m)<=s)m+=12
 return shift(d,m)-s
}
function clean(s,n){
 if(typeof s!='string'||s.length>1200||/[\x00-\x1f\x7f\u2028-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s))return ''
 return G.letters(s.trim()).slice(0,n).join('')
}
function valid(a){
 if(!Array.isArray(a)||a.length!==7)return false
 let [to,from,k,u,d,s,l]=a
 return Number.isInteger(k)&&k>=0&&k<=7&&[to,from,u,l].every((v,i)=>
 typeof v=='string'&&(i===2&&k!==5?v==='':v===clean(v,[32,32,16,90][i])&&/[^\s\p{Cf}]/u.test(v)))&&
 [d,s].every(Number.isSafeInteger)&&s>=0&&s<=today()+2&&d<=s&&d>=shift(s,-120)&&(k<6||s===d)
}
const loss=a=>a[2]===6,eta=s=>'should be there by about '+month(shift(s,3))+'.',
tag=a=>a[3]||kinds[a[2]],who=a=>'for \u2068'+a[0]+'\u2069',
note=a=>[who(a),loss(a)?'':tag(a),a[6],'from \u2068'+a[1]+'\u2069'].filter(Boolean).join('\n')
let a,stage,t,last,raf,away=false,job,file,movie,leaves=[],pointer,boost,seed
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
let bookFor
function log(){
 bookFor=a
 let [,,,,d,s]=a,n=s-d,long=n>=365,ol=$('ol')
 seed=1+(s*31+d*79)%999983
 ol.replaceChildren()
 function entry(i,line){
  let li=document.createElement('li'),b=document.createElement('span')
  b.textContent=month(d+i).slice(0,3)+' '+new Date((d+i)*ms).getUTCDate()+(long?'\n'+iso(d+i).slice(0,4):'')
  li.append(b,line);ol.append(li)
 }
 let pool=['rain. excellent.','a very nice view of a drainpipe.','overtaken by a tortoise. no hard feelings.',
 'followed a silver trail. it was mine.','crossed a crack in the path. both ends of me are across now.',
 'met a worm. shook what i took to be its hand.','a long tunnel. somebody put the watering can upright.',
 'waited for a gate to open. went underneath.','checked the address. still yours.',
 'the stamp got damp. dried it in the sun. damp again.','saw the sea. on closer inspection, a spoon.',
 'a daisy opened over my head. stayed for the shade.']
 entry(0,n?'left the garden gate. good speed.':'set off. arrived. checked both dates twice.')
 let m=n<3?0:n<7?1:n<15?2:n<40?4:n<150?6:long?12:8
 for(let i=1;i<=m;i++){
  let j=floor(n*i/(m+1))
  entry(j,i===1?'one leaf. delicious. two days.':
   long&&i===5?'chapter two. spent a winter inside a flowerpot.':
   i===3?new Date((d+j)*ms).toLocaleString('en',{weekday:'long',timeZone:'UTC'}).toLowerCase()+'. asked a sprinkler for directions.':
   pool.splice(floor(rnd()*pool.length),1)[0])
 }
 if(n)entry(n,'your door. i knew it as soon as i saw it.')
 $('#card').hidden=!long
 $('#card p').textContent='dear '+a[0]+',\nthe room is round. it fits me exactly.\nlove, pip'
 $('#signed').textContent=(n?'i had the letter on time. the delay was entirely mine.':'i appear to be on time. i shall have to sit down.')+'\n— pip, the snail'
}
let c,garden,dark
const ink='#232f32',cream='#fff4ce',red='#b33926'
function at(x,y,r=0,w=1,h=w){c.save();c.translate(x,y);c.rotate(r);c.scale(w,h)}
function end(){c.restore()}
function path(f,d,w){
 let p=new Path2D('M'+d)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,tau);c.fill()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function grad(y,h,...fs){
 let g=c.createLinearGradient(0,y,0,h);fs.forEach((s,i)=>g.addColorStop(i/(fs.length-1),s));return g
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');o(g,x,y,r)
}
function text(s,x,y,n,f,w=320,serif=false){
 c.font=serif?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function spark(x,y,s){
 at(x,y,0,s);path('#ffffeb','0 -8Q0 0 6 0Q0 0 0 8Q0 0 -6 0Q0 0 0 -8');end()
}
function dew(x,y,r){
 o('#12382d66',x+1,y+2,r,r*.83)
 o(grad(y-r,y+r,'#316f6480','#aee9d2b0','#ffffdc'),x,y,r,r*.92)
 o('white',x-r*.37,y-r*.41,r*.26,r*.19,-.6)
}
function leaf(x,y,r,s,f){
 at(x,y,r,s)
 path(f,'0 0Q-38 -31 0 -83Q28 -31 0 0')
 path('#faff912b','0 -1Q-3 -31 0 -83Q28 -31 0 -1')
 path('#f6ecac8c','0 0Q-4 -37 0 -77M-2 -23L10 -41M-2 -36L-12 -49',1)
 end()
}
function meadow(q){
 garden=document.createElement('canvas');garden.width=1200;garden.height=1500
 c=garden.getContext('2d');c.scale(3,3);seed=172;dark=q
 rect(q?grad(0,350,'#343355','#9a7a94','#ffb990','#3b5355'):grad(0,341,'#97bf66','#fff3b2','#ffdd83','#659438','#214d32'),0,0,400,500)
 glow(239,101,159,q?'#ffd8ad88':'#fffcea')
 for(let i=0;i<135;i++)o(i%3?'#fff8b526':'#29563415',rnd()*400,rnd()*299,3+rnd()**2*43)
 for(let i=0;i<6;i++)path('#fffccd23',(249+i*41)+' 0l-211 347h44l189 -347')
 for(let i=0;i<88;i++){
  let x=rnd()*410
  leaf(x,336,rnd()*1.5-.76,(.36+rnd())*(.67+abs(x-200)/120),['#496f41','#8ca442','#274d39','#bbbc51'][i%4])
 }
 for(let i=0;i<34;i++){
  let x=i%2?rnd()*82:400-rnd()*82
  leaf(x,-25,PI+sin(i*8)*1.2,.66+rnd(),i%3?'#326045':'#184439')
 }
 for(let i=0;i<13;i++){
  let x=i%2?rnd()*67:400-rnd()*60,y=176+rnd()*156
  path('#728344',x+' '+y+'q-20 35 -10 150',2)
  at(x,y,i,.36+rnd()*.72)
  for(let j=0;j<8;j++){c.rotate(PI/4);o(cream,0,7,3,6)}
  o('#ffa827',0,0,4);end()
 }
 rect(grad(340,506,'#b79852','#edd194','#ba9053','#314737'),0,340,400,160)
 for(let i=0;i<2600;i++){
  let x=rnd()*400,y=320+rnd()*180
  if(y<357||y>448+sin(x/50)*14||x<23||x>385)
   o(['#54752d','#889e36','#254d36','#bac455'][i%4],x,y,1+rnd()*6)
  else o(i%2?'#6d421c45':'#fff4be69',x,y,rnd()**3*7,1+rnd())
 }
 for(let i=0;i<36;i++){
  let x=rnd()*440-20,h=.43+abs(x-200)/250
  leaf(x,524,rnd()*2-1,h*(.5+rnd()),i%3?'#22523e':'#537832')
 }
 for(let [x,y,r] of [[35,392,8],[21,399,3],[375,338,6],[320,441,5],[92,463,9],[105,470,4]])dew(x,y,r)
 for(let i=0;i<18000;i++)rect(i%2?'#fffddb12':'#324a3812',rnd()*400,rnd()*500,1,1)
 if(q)rect(grad(0,500,'#251c51a3','#45234c45','#151941bd'),0,0,400,500)
}
function mail(){
 at(-56,-106,-.23)
 rect('#60321b55',-51,-28,111,71)
 rect(grad(-36,36,'#fffde1','#f7db9b'),-55,-35,110,70)
 path('#d59754','-54 34L0 -10L54 34',1)
 path('#b57946','-55 -34L0 17L55 -34')
 path(cream,'-55 -35L0 13L55 -35')
 path('#b8864154','-55 8Q-50 11 -45 22Q-28 21 -23 35H-55')
 o('#94241d',0,9,11);o('#d54528',0,7,10)
 path('#ffcf78','-5 9Q-6 2 5 2Q5 12 -5 9',1.4)
 dew(-45,25,3);end()
}
function shell(){
 at(-39,-45)
 o('#68332a',0,0,94,91)
 o(grad(-90,90,'#ffd28a','#ed883e','#a64123','#612035'),0,-2,91,89)
 for(let i=0;i<87;i++){
  at(0,0,i*tau/87)
  path(i%4?'#ffe08850':'#83301bd1','0 -88Q-17 -62 -5 -38',i%4?1.4:6)
  end()
 }
 for(let [f,w] of [['#762b20',14],['#ffb65b',8],['#ffe79c',2]]){
  c.beginPath()
  for(let j=0;j<176;j++){
   let r=3+j*j/402,u=j*.083
   c.lineTo(cos(u)*r-4,sin(u)*r+3)
  }
  c.strokeStyle=f;c.lineWidth=w;c.stroke()
 }
 path('#fff2ad98','33 -80Q67 -63 74 -33',6)
 path('#482c2a','-91 -6Q-11 -36 62 -65',12)
 path('#8b492a','-91 -8Q-11 -38 62 -67',8)
 path('#ffcd77','-91 -10Q-11 -40 62 -69',1)
 dew(-54,29,5);dew(-61,35,2)
 end()
}
function snail(t,q,turn,open,surprise,reach){
 let v=cos(turn*PI),side=v<0?-1:1,z=abs(v),bob=sin(t*3)
 o('#39251e40',0,47,159,17);o('#34212255',0,44,136,10)
 at(-24*v,0,0,side*(.59+.41*z),1)
 path(grad(-25,51,'#b3b852','#90a649','#d3c963'),' -155 41Q-161 33 -132 33Q-69 23 -49 -1L110 -32Q106 0 137 24Q173 49 116 48Q-53 59 -155 41')
 path('#f3dc8d','-144 41Q0 58 133 42',4)
 for(let i=0;i<29;i++)o('#808333',-113+i*8,34+4*sin(2*i+t*3),3,1.7)
 end()
 at(39-39*v,2*bob,-.04*v)
 shell();end()
 if(open<1){
  at(39-39*v,-open*60,-open*.1)
  c.globalAlpha=1-open;mail()
  path('#65331d','-107 -72Q-62 -81 -4 -98',7)
  path('#ca7c40','-107 -73Q-62 -82 -4 -99',3);end()
 }
 at(93*v,-4+bob*2,0,1,1)
 let skin=grad(-105,40,'#eddd88','#bfcb63','#8caa47')
 path(skin,'-53 24Q-30 5 -42 -34C-78 -121 75 -120 47 -37Q29 -2 46 28Q0 54 -53 24')
 for(let j of [-1,1]){
  let x=j*(35+5*sin(t*1.6+j))+(j===1?reach:0),y=-140-7*j*v+7*cos(t*1.8+j)-surprise*13
  for(let [f,w] of [['#658241',12],['#ced570',9]])path(f,18*j+' -72Q'+x+' -99 '+x+' '+y,w)
  let lid=cl(1-abs((t+j*.06)%4.1-2.7)*8),look=sin(t*.92+j*.15)
  at(x,y,j*.13)
  o('#768d40',0,0,21,24);o('#d4d66b',0,-1,20,23)
  at(0,0,0,1,1-lid*.95)
  o('#fff9da',0,0,17,20)
  at(6*look-2*j,surprise?1:4*cos(t*2+j))
  o(ink,0,0,8-surprise*3,11-surprise*3);o('white',2,-4,2.8);end()
  if(!q&&!surprise)path('#b5c35b','-17 -7Q-1 -38 17 -6Q0 -2 -17 -7')
  end()
  if(lid>.8)path(ink,'-13 -1Q0 6 13 -1',2)
  end()
  o('#ee966eac',29*j,-46,10,6)
  for(let m=-1;m<2;m++)o('#856736',j*30+5*m,-48+m*m*3,1.3)
 }
 if(surprise)o(ink,2,-37,6,8)
 else path(ink,q?'-7 -39Q0 -36 7 -39':'-12 -39Q3 -25 17 -43',2.6)
 if(!q){
  at(0,-88,-.16)
  path('#183346','-28 4Q-48 -23 -14 -26Q44 -28 25 -4L21 6Z')
  path('#47717a','-30 -8Q-46 -24 0 -24L24 -15Q-2 -21 -30 -8')
  path('#e89a3a','-27 -3Q0 -9 26 -5',4)
  o('#122a38',7,3,36,6);o('#ffca55',0,-12,6);end()
 }
 end()
}
function scene(g,v,t,u,r,h,still=false,film=false){
 let q=loss(v),same=!q&&v[2]!==7&&v[4]===v[5]
 if(!garden||dark!==q)meadow(q)
 c=g;at(0,0,0,c.canvas.width/400);c.lineJoin=c.lineCap='round'
 c.drawImage(garden,0,0,400,500)
 let x=-194+394*ease(u),b=still?1.7:t
 for(let i=0;i<25;i++){
  let y=117+((i*41-b*5)%190+190)%190
  glow(i*47%400,y,6,'#fff4ab9a');o('#fffbcf',i*47%400,y,1)
 }
 at(x,369);c.globalAlpha=1-h
 path('#c8e8df91','-539 52C-397 7 -308 99 -177 39Q-130 21 -66 46',14)
 path('#f6ffff','-539 49C-397 4 -308 96 -177 36Q-130 18 -66 43',2)
 end()
 if(!film)for(let [x,y] of leaves){
  at(x,y,.4)
  for(let j=-2;j<=2;j++)o(j%2?'#95c232':'#bed941',j*5,-5+abs(j)*2,7,7)
  path(cream,'-12 -1L12 1M-5 0L-1 -5M2 1L7 -4',1);end()
 }
 if(h){
  at(0,0);c.globalAlpha=h
  for(let [f,w] of [['#cceff4ad',12],['#ffffed',2]])
   path(f,'-4 417C88 376 208 473 344 417C422 385 332 374 288 390Q212 422 159 416',w)
  spark(260,401,.9);spark(347,415,.65);end()
 }
 at(x-86*h,329+70*h,0,1-.49*h)
 snail(b,q,r,h,same&&u>.78?1:0,31*(1-ease((u-.19)/.18)))
 end()
 if(u>.97&&!h)for(let i=0;i<3;i++)spark(34+i*50,379+sin(i+1)*4,.7+.25*sin(b+i))
 let f=q?cream:'#244632'
 if(h<1&&(!film||t>4)){
  at(200,87);c.globalAlpha=(film?ease(t-4):1)*(1-h)
  text(who(v),0,0,35,f,287,true)
  if(film)text(q?quiet:motto,0,33,22,f)
  end()
 }
 if(h){
  at(200,145+(1-h)*94,-.025)
  c.globalAlpha=h
  rect('#34232738',-170,-119,354,259)
  rect(grad(-125,125,'#fffbee','#fff0ce'),-176,-126,352,252)
  for(let j of [-1,1])rect('#bc9958',-159,110*j,318,1)
  text(who(v),0,-82,19,'#84522e')
  text(q?quiet:tag(v),0,-47,27,q?ink:red,304,true)
  let lines=G.fold(v[6],23,4),n=min(24,102/lines.length)
  lines.forEach((s,i)=>text(s,0,19+n*(.34+1.12*(i-(lines.length-1)/2)),n,ink,305))
  text('from '+v[1],0,98,18,'#79512d',296)
  end()
  if(film&&!q){
   at(275,339,0,h)
   rect(cream,-101,-23,202,44)
   text(motto,0,6,22,ink,184,true);end()
  }
 }
 end()
}
function sound(rate,n,events){
 let buffer=new AudioBuffer({length:Math.ceil(rate*n),sampleRate:rate,numberOfChannels:1}),x=buffer.getChannelData(0),s=43
 for(let [start,hz] of events){
  let j=floor(rate*start),low=0
  for(let i=0;i<rate*1.3&&j+i<x.length;i++){
   let t=i/rate,w=t*tau*hz
   low=.64*low+.36*((s=s*16807%2147483647)/1073741824-1)
   x[j+i]+=min(1,100*t)*(hz?.13*Math.exp(-5*t)*(sin(w)+.32*sin(w*2.01)+.15*sin(w*4.2)):
    .24*low*Math.exp(-8*t)*(.55+.45*cos(100*t)))
  }
 }
 return buffer
}
let ac,muted=false,asked=false,idle
function hush(){clearTimeout(idle);G.close(ac);ac=null;G.loud(false)}
function ping(hz){
 if(muted||away||loss(a)||D.open)return
 try{
  if(!ac){
   if(asked)G.loud(true)
   ac=new (window.AudioContext||window.webkitAudioContext)()
  }
  let ctx=ac,s=ctx.createBufferSource()
  let check=()=>{if(ac===ctx&&ctx.state!=='running')mute(true)}
  ctx.resume().catch(check);s.buffer=sound(24000,1.4,[[0,hz]]);s.connect(ctx.destination);s.start()
  setTimeout(check,700);clearTimeout(idle);idle=setTimeout(hush,1700)
 }catch{mute(true)}
}
function mute(m){
 muted=m;asked=!m;hush()
 $('#sound').textContent=m?'sound off':'sound on'
 $('#sound').setAttribute('aria-pressed',!m)
 if(!m)ping(660)
}
$('#sound').onclick=()=>mute(!muted)
function clear(){$('#problem')?.remove();I.replaceChildren();box.hidden=true;box.value=''}
function btn(s,f,main=false){
 let b=document.createElement('button');b.textContent=s;b.onclick=f
 if(main)b.className='go'
 A.append(b);return b
}
function send(v){
 if(!valid(v)||G.write(v).length>4096){I.textContent='a little shorter for the link, please.';return}
 G.send(location.origin+'/late/you/#'+G.write(v),{info:I,box})
}
function journey(){
 let [,,k,,d,s]=a,n=s-d
 if(k===6)return ''
 if(k===7)return eta(s)
 if(!n)return 'on time. this has never happened before.'
 return 'left on '+date(d,n>=365)+'. arrived '+(s===today()?'today':'on '+date(s,n>=365))+'. '+days(n).replace(' ','\u00a0')+'.'
}
function panel(m){
 let move=A.contains(document.activeElement)
 stage=m;A.replaceChildren();clear()
 let q=loss(a),answer=a[2]===7
 $('h1').className=q&&(m==='open'||m==='read')?'spoken':''
 $('h1').textContent=q?quiet:answer?'on the way back':m==='open'?'delivered.':m==='turn'?'turning round…':m==='take'?'for you.':m==='read'?'send a word back':a[4]===a[5]?'right on time.':motto
 Y.className=''
 Y.textContent=m==='open'?'':journey()
 if(m==='walk'){
  if(!q&&!answer){
   btn('the logbook',()=>{t=max(t,6.5);paint();ping(0);log();B.showModal();B.scrollTop=0},true)
   btn('lay down lettuce',()=>{for(let x=35;x<390;x+=26)lettuce(x,386+6*sin(x/40));ping(523)})
  }else btn('take the envelope',()=>go('turn'),true)
 }else if(m==='turn'){
  if(!q)Y.textContent='one moment.'
  btn('open now',()=>go('open'),true)
 }else if(m==='take')btn('take the envelope',()=>go('open'),true)
 else if(m==='open'){
  Y.textContent=note(a)
  Y.className='spoken'
  btn('large letters',()=>G.bigger(note(a)))
  if(!answer)btn('answer',()=>panel('read'),true)
  if(!q&&!answer)btn('logbook',()=>{log();B.showModal();B.scrollTop=0})
  btn('again',reset)
 }else{
  t=1;paint();Y.textContent=''
  let s=today(),d=a[4],list=q?['thank you for thinking of me.']:answers.slice(0,2)
  if(!q&&a[5]>d&&s>=d){
   let n=early(d,s)
   let next=iso(s+n).slice(0,4)>iso(s).slice(0,4)
   if(a[2]===0||next)list.push(answers[2].replace('next year',next?'next year':'my next birthday')+' '+days(n)+' early.')
  }
  for(let line of list)btn(line,()=>{
   let stamp=today()
   Y.textContent=q?'':eta(stamp)
   send([a[1],a[0],q?6:7,'',stamp,stamp,line])
  })
  btn('back',()=>panel('open'))
 }
 if(move)A.querySelector('button').focus()
}
function paint(){
 if(away||job)return
 let still=calm.matches,u=stage==='walk'&&!still?.19+t/8:1,
 r=stage==='walk'?0:stage==='turn'&&!still?ease(t/2.6):1,
 h=stage==='open'&&!still?ease(t/.68):stage==='open'||stage==='read'?1:0
 scene(C.getContext('2d'),a,t,u,r,h,still)
}
function frame(){
 cancelAnimationFrame(raf)
 if(away||D.open||B.open||job)return
 let cur=now()
 t+=min(.1,cur-last)*(boost>cur&&stage==='walk'?1.28:1);last=cur
 if(stage==='turn'&&(calm.matches||t>=2.6)){t=3.3;panel('take')}
 paint()
 if(!calm.matches&&t<(stage==='walk'?10:stage==='open'?1:2.6))raf=requestAnimationFrame(frame)
}
function wake(){last=now();frame()}
function go(m){
 leaves=[];pointer=null;t=0;ping(m==='open'?0:392);panel(m);wake()
}
$('#on').onclick=()=>B.close()
B.onclose=()=>{if(a!==bookFor||B.open)return;if(stage==='walk')go('turn');else wake()}
function lettuce(x,y){
 let p=leaves[leaves.length-1]
 if(p&&Math.hypot(p[0]-x,p[1]-y)<13)return
 leaves.push([x,y]);if(leaves.length>65)leaves.shift()
 boost=now()+1.8;paint()
}
function finger(e){
 let r=C.getBoundingClientRect()
 lettuce(400*(e.clientX-r.left)/r.width,500*(e.clientY-r.top)/r.height)
}
C.onpointerdown=e=>{
 if(e.button||!e.isPrimary||stage!=='walk'||a[2]>=6)return
 pointer=e.pointerId;C.setPointerCapture(pointer);finger(e)
}
C.onpointermove=e=>{if(pointer===e.pointerId)finger(e)}
C.onlostpointercapture=C.onpointercancel=C.onpointerup=e=>{if(e.pointerId===pointer)pointer=null}
C.onclick=()=>{
 if(stage==='open'||stage==='read')G.bigger(note(a))
 else if(stage==='take'||stage==='turn')go('open')
 else if(a[2]>=6)go('turn')
 else ping(523)
}
function reset(){
 t=boost=0;leaves=[];pointer=null;Y.className=''
 document.body.classList.toggle('dusk',loss(a))
 $('#sound').hidden=loss(a)
 $('#make').textContent=loss(a)?'write a letter':'send a snail'
 C.setAttribute('aria-label',who(a)+'. '+(loss(a)?'a snail brings an envelope at dusk.':'a snail in a cap, with an envelope strapped to its shell. a silver trail through the grass.'))
 panel('walk');wake()
}
function load(){
 hush();job?.abort()
 if(D.open)D.close()
 if(B.open)B.close()
 let s=today()
 a=['sam','jo',0,'',s-23,s,'i saved you the corner with the most icing.']
 $('#bad').textContent=''
 if(location.hash||location.pathname.includes('/you/'))try{
  let v=G.read()
  if(!valid(v))throw 0
  a=v
 }catch{$('#bad').textContent="part of this link is missing. here's one anyway."}
 reset()
}
kinds.slice(0,7).forEach(s=>K.add(new Option(s)))
function change(){
 let k=K.selectedIndex,s=today(),d=Z.valueAsNumber/ms
 file=null;F.textContent='as a video';clear()
 Z.max=iso(s);Z.min=iso(shift(s,-120))
 U.parentNode.hidden=k!==5;Z.parentNode.hidden=k===6
 H.textContent=k===6?quiet:!(d<=s&&d>=shift(s,-120))?'choose a date in the last ten years, up to today.':
 (s===d?'on time. pip has checked twice. ':days(s-d)+' on the road. ')+(k===0?days(early(d,s))+' early for the next birthday.':'')
}
function draft(){
 let k=K.selectedIndex,s=today(),d=k===6?s:Z.valueAsNumber/ms
 function fail(x,msg){
  clear();let p=document.createElement('small');p.id='problem';p.setAttribute('role','alert')
  x.before(p);p.textContent=msg;x.focus();x.scrollIntoView({block:'center'})
 }
 let v=[]
 for(let [x,n] of [[$('#to'),32],[$('#from'),32],[U,16],[L,90]]){
  if(x===U&&k!==5){v.push('');continue}
  let w=x.value.trim().replace(/\s+/gu,' ')
  if(!/[^\s\p{Cf}]/u.test(w)||clean(w,n)!==w)return fail(x,'a few words, up to '+n+' letters.')
  v.push(w)
 }
 if(!(d<=s&&d>=shift(s,-120)))return fail(Z,'choose a date from the last ten years, up to today.')
 return [v[0],v[1],k,v[2],d,s,v[3]]
}
G.fit(D)
$('fieldset').oninput=change
$('#make').onclick=()=>{
 hush();cancelAnimationFrame(raf);pointer=null
 if(!Z.value)Z.value=iso(today())
 if(loss(a))K.selectedIndex=6
 D.append(foot);change();D.showModal();D.scrollTop=0
}
$('#back').onclick=()=>D.close()
D.onclose=()=>{job?.abort();$('section').append(foot);clear();wake()}
$('#send').onclick=()=>{let v=draft();if(v)send(v)}
async function save(){
 let files=[file]
 try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name==='AbortError')return}
 let b=document.createElement('a')
 b.href=URL.createObjectURL(file);b.download=file.name;document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
F.onclick=async()=>{
 if(job)return job.abort()
 let v=draft()
 if(!v)return
 let key=G.write(v)
 if(file?.key===key)return save()
 let work=job=new AbortController(),size={width:960,height:1200,fps:30}
 clear();$('fieldset').disabled=true;F.textContent='cancel · 0%'
 try{
  movie??=await import('/weightless/movie.js')
  let music=loss(v)?null:sound(48000,14,[[1.3,440],[2.2,523],[4.2,660],[5.3,0],[6.4,392],[7.2,523],[8,0],[8.4,784]])
  if(!(await movie.canFilm({...size,sound:music})).ok||work.signal.aborted)throw 0
  await document.fonts?.ready
  let out=await movie.film({...size,seconds:14,sound:music,signal:work.signal,
   draw:(g,t)=>scene(g,v,t,(t-.6)/4.9,ease((t-5.5)/2.5),ease((t-8)/.7),false,true),
   onProgress:p=>F.textContent='cancel · '+Math.round(p*100)+'%'})
  if(!work.signal.aborted){
   file=new File([out.blob],'letter.mp4',{type:'video/mp4'});file.key=key
  }
 }catch{if(!work.signal.aborted)I.textContent='no video this time. try the link.'}
 finally{
  job=null;$('fieldset').disabled=false;F.textContent=file?.key===key?'send or save':'as a video';wake()
 }
}
G.nap(()=>{away=true;pointer=null;hush();cancelAnimationFrame(raf);job?.abort()},()=>{away=false;wake()})
calm.onchange=wake
addEventListener('hashchange',load)
document.fonts?.load('500 22px Jost').then(paint,paint)
load()
})()
