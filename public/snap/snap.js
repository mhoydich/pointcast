/* Six quick either/ors answered by two people, and then both hands come down together. New pairs go at the end of the list, because links hold their numbers: pointcast.xyz/snap/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),el=$('canvas'),L=$('#l'),R=$('#r'),say=$('#say'),foot=$('footer'),who=$('#who'),send=$('#send'),film=$('#film'),hear=$('#hear'),again=$('#again'),info=$('#status'),box=$('#link'),
{PI,sin,cos,min,max,abs,round,exp}=Math,cl=x=>min(1,max(0,x)),ease=x=>1-(1-cl(x))**3,
ink='#312141',red='#f06243',gold='#ffcc62',milk='#fff2d9',art=PICTURES,
pairs=`0dog/2cat
7snow/8sun
10the boat/14the train
11window seat/12aisle
1rain on glass/3dawn chorus
9stay up/8get up early
17stay in/12get away
16camp out/17little cabin
15bike ride/44long walk
41treehouse/10houseboat
24the book/49the movie
37fold the slice/22cut it up
38soft serve/4fish and chips
33soup to dip in/36toast to dunk
36butter first/6honey straight on
34pick apples/39pick pumpkins
32frosting/38sprinkles
33grow tomatoes/40grow flowers
36bake bread/37toss dough
39pumpkin pie/32carrot cake
45pool/10lake
4snorkel/57fly a kite
8sunny spot/41in the shade
51bonfire/59stargaze
7snow day/1rainy day
42crunchy leaves/7fresh snow
40spring/42fall
16under canvas/59open sky
45jump right in/44walk in slowly
3birds at dawn/5rabbits at dusk
50wish you were here/49look at this
21wet paint/23charcoal
47know the words/48know the chords
20hang a shelf/21paint a wall
22paper chains/18paper boxes
24read in silence/47music on
50keep the letter/40press the flower
49pose for it/5caught mid-hop
48one guitar/47whole orchestra
24guess the ending/9let it surprise me
14sleeper train/13road trip
12pack early/58last minute
11fly there/13drive there
15two wheels/13four wheels
14ride the rails/10sail away
16deep woods/8seaside
41mountain trail/45coastal path
17front porch/40back garden
20tool shed/40greenhouse
19secret room/41secret garden
0dogs on the sofa/53dogs on the bed
5white rabbit/2black cat
3hear an owl/59see a meteor
4underwater/11above the clouds
0muddy walk/1rain at the window
6honey/34jam
4fish tank/40window box
3feed the birds/33water the plants
41climb it/42sit under it
7build a fort/57catch the wind
47live music/49movie night
48guitar solo/47drum solo
43play the game/46keep score
45last one out/8first to the towel
24one more page/53lights out
49cinema/53sofa
58set an alarm/3wake to birds
53sleep in/36early toast
51fireplace/8sunroom
1open window/53extra blanket
56unwrap slowly/22snip the bow
18keep the box/56keep the ribbon
50send a note/32bring cake
56surprise/58make a plan
23write in the margin/50leave a note
24dog-ear the page/42use a leaf
22cut the tape/18peel it off
49film it/50write it down
48campfire songs/51campfire tales
59shooting star/9full moon
54hat/1umbrella
7sled down/15coast down
17unpack tonight/12live out of it
30socks as a gift/24books as a gift
52warm from the dryer/8fresh off the line
30matching socks/2matching the cat
21paint the ceiling/40wallpaper the room
31hearts/59stars
40wildflowers/41evergreens
9moonlit walk/8sunrise walk
33red sauce/37white pizza
38two scoops/32cheesecake
36garlic bread/37extra cheese
34apple crisp/38ice cream
39carve it/21paint it
10row a boat/45float along
23make a list/12wing it
58five more minutes/3up with the birds
17kitchen table/53breakfast in bed
51warm glow/59fairy lights`.split('\n').map(s=>s.split('/').map(v=>[parseInt(v),v.replace(/^\d+/,'')])),
lines=["not one snap. no need to share the last slice.","one snap. let's do that one twice.","two snaps. four things to discuss.","three each way. a very tidy mess.","four snaps. now about the other two.","five snaps. one excellent argument.","six snaps. better order two of everything."],
times=[.3,1.88,3.29,4.54,5.65,6.65,7.6],seconds=10,
still=matchMedia('(prefers-reduced-motion:reduce)')
function picture(c,i,x,y,w){
 c.save();c.translate(x-w/2,y-w/2);c.scale(w/24,w/24)
 c.fillStyle=red;c.strokeStyle=ink;c.lineWidth=1.43;c.lineJoin=c.lineCap='round'
 c.fill(art[i][2]);c.stroke(art[i][3]);c.restore()
}
let ids,A,B,a,b,n,mode,time,then,raf,flight,bad,file,busy,ac,cloth,cache={},voices=new Set
const pair=i=>pairs[ids[i]],bit=(x,i)=>x>>i&1,same=i=>bit(A,i)==bit(B,i),
score=()=>ids.filter((_,i)=>same(i)).length,
url=x=>location.origin+'/snap/you/#'+GIFT.write(x),
clean=x=>GIFT.letters(x.slice(0,160).replace(/[\u0000-\u001f\u202a-\u202e]/g,'').trim()).slice(0,16).join(''),
valid=x=>Number.isInteger(x)&&x>=0&&x<64
function choose(){
 let pool=pairs.map((_,i)=>i).filter(i=>!ids?.includes(i)),out=[]
 while(out.length<6){
  let k=pool[Math.floor(Math.random()*pool.length)]
  out.push(k)
  pool=pool.filter(j=>pairs[j].every(([x])=>pairs[k].every(([y])=>x!=y)))
 }
 return out
}
function start(){
 stop();fresh();cache={};returned=bad=false;who.value=a=b='';A=null;B=n=0;ids=choose()
 try{
  let v=location.hash?GIFT.read():location.pathname.includes('/you/')?null:[]
  if(!Array.isArray(v)||![0,3,5].includes(v.length))throw 0
  if(v.length){
   let [p,x,s,y,t]=v
   if(!Array.isArray(p)||p.length!=6||!p.every(i=>Number.isInteger(i)&&pairs[i])||new Set(p.flatMap(i=>pairs[i].map(q=>q[0]))).size!=12)throw 0
   if(!valid(x)||typeof s!='string'||v.length==5&&(!valid(y)||typeof t!='string'))throw 0
   ids=p;A=x;a=clean(s)
   if(v.length==5){returned=true;B=A;b=a;A=y;a=clean(t);return reveal()}
  }
 }catch{bad=true}
 stage(0)
}
function noise(k,r){
 let z=72,d=new Float32Array(r*.32),f=0
 for(let i=0;i<d.length;i++){
  let t=i/r,x=(z=z*16807%2147483647)/1073741824-1
  f+=.32*(x-f)
  let y=t-[.035,.012,.17][k],h=max(0,y)
  d[i]=min(1,t*2200)*(f*.24*exp(-(k==2?12:24)*t)+(y>0?min(1,y*2600)*(
   (k==1?.75:.47)*(x-f)*exp(-(k==1?230:120)*h)+.28*sin(h*(k==1?10300:1370)*exp(-8*h))*exp(-68*h)+
   .48*f*exp(-32*h)+.16*sin(h*594)*exp(-35*h)):0))
 }
 return d
}
function sound(r=48000){
 let buf=new AudioBuffer({length:r*seconds,sampleRate:r,numberOfChannels:2}),d=noise(0,r),s=noise(1,r)
 ids.forEach((_,i)=>{
  let t=times[i],g=times[i+1]-t
  for(let j of [0,1]){
   let x=buf.getChannelData(j)
   function add(a,u,v){let k=round((t+u*g)*r);for(let y of a)x[k++]+=y*v}
   add(d,.27,j?.32:.83)
   add(d,.348,j?.83:.32)
   if(same(i))add(s,.49,.94)
  }
 })
 return buf
}
let slap=new AudioBuffer({length:14112,sampleRate:44100,numberOfChannels:1})
slap.copyToChannel(noise(2,44100),0)
function listen(){
 ac??=new AudioContext()
 ac.onstatechange=sync
 ac.resume().catch(()=>{})
}
function stop(){for(let v of voices)v.stop();voices.clear()}
function play(d,offset=0){
 if(!ac)return
 if(d==slap&&ac.state!='running'){
  let t=now()
  ac.resume().then(()=>{
   if(ac.state=='running'&&!document.hidden&&now()-t<.1)play(d)
  }).catch(()=>{})
  return
 }
 let s=ac.createBufferSource();s.buffer=d;s.connect(ac.destination);s.start(0,offset)
 voices.add(s);s.onended=()=>voices.delete(s)
}
function felt(w,h){
 if(cloth?.width==w&&cloth.height==h)return cloth
 if(cloth)cloth.width=0
 cloth=document.createElement('canvas');cloth.width=w;cloth.height=h
 let c=cloth.getContext('2d'),g=c.createRadialGradient(w*.18,h*.19,0,w*.38,h*.37,max(w,h)*.77),z=99,f=()=> (z=z*16807%2147483647)/2147483647
 g.addColorStop(0,'#368575');g.addColorStop(.6,'#15594e');g.addColorStop(1,'#082d2b')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<w*h/12;i++){
  c.fillStyle=i%2?'#fff2ce12':'#001b222a'
  c.fillRect(f()*w,f()*h,1+f()*3,1)
 }
 return cloth
}
const scale=(w,h)=>min(w/384,h/530,4)
function draw(c,t,w,h,m=2){
 let u=scale(w,h),p=m>=2
 c.save();c.imageSmoothingQuality='high';c.drawImage(felt(w,h),0,0);c.translate(w/2,h/2);c.scale(u,u)
 function text(s,x,y,z,color=milk,width=355,bold=500){
  c.font=bold+' '+z+'px Jost,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.direction=GIFT.way(s)
  c.fillText(s,x,y,width)
 }
 function line(x,y,a,b,f=gold,l=2){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=f;c.lineWidth=l;c.stroke()
 }
 function rays(x,y,r){
  for(let j=0;j<12;j++){
   let a=j*PI/6
   line(x+r*cos(a),y+r*sin(a),x+(r+15)*cos(a),y+(r+15)*sin(a),gold,4)
  }
 }
 function card(q,x,y,k=1,angle=0,flip=1,j=0){
  if(k<.005)return
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k*max(.03,abs(flip)),k)
  let back=!q||flip<0,key=back?'back':q[0]+'-'+j
  if(!cache[key]){
   let old=c,o=cache[key]=document.createElement('canvas')
   o.width=400;o.height=540;c=o.getContext('2d')
   c.scale(2.5,2.5);c.translate(80,108)
   let col=back?'#432857':milk,edge=back?'#ffb39c':j?'#ba4135':'#066557'
   function rect(d,f){
    c.beginPath();c.roundRect(d-80,d-108,160-2*d,216-2*d,max(1,14-d*.65))
    if(d){c.strokeStyle=f;c.lineWidth=d==7?2:1;c.stroke()}
    else{c.fillStyle=f;c.fill()}
   }
   rect(0,col);rect(7,edge)
   if(back){
    rect(11,edge)
    for(let r=-4;r<=4;r++)for(let l=-2;l<=2;l++){
     let a=l*25,b=r*20
     line(a-8,b,a,b-8,edge,1);line(a,b-8,a+8,b,edge,1)
     line(a+8,b,a,b+8,edge,1);line(a,b+8,a-8,b,edge,1)
    }
    c.beginPath();c.arc(0,0,38,0,PI*2);c.fillStyle=gold;c.fill()
    text('snap',0,-2,25,ink,68,700)
   }else{
    for(let d of [-1,1]){
     c.save();c.rotate(d<0?PI:0)
     text('✦',-56,-82,17,edge);c.restore()
    }
    picture(c,q[0],0,-19,94)
    let s=q[1],i=s.indexOf(' ',2)
    if(s.length>10&&i>0){
     text(s.slice(0,i),0,49,21,ink,133)
     text(s.slice(i+1),0,72,21,ink,133)
    }else text(s,0,60,23,ink,133)
   }
   c=old
  }
  c.shadowColor='#021813bb';c.shadowBlur=13*u*k;c.shadowOffsetY=11*u*k;c.shadowOffsetX=4*u*k
  c.drawImage(cache[key],-80,-104,160,216)
  c.shadowColor='transparent';c.fillStyle='#2b102d66'
  c.beginPath();c.roundRect(-80,-104,160,216,14);c.fill()
  c.drawImage(cache[key],-80,-108,160,216)
  c.restore()
 }
 if(!p){
  for(let d of [-1,1])for(let j=-1;j<=1;j++)line(94*d,-196+j*8,(114-abs(j)*6)*d,-196+j*15,gold,3)
  text('snap',2,-196,67,'#10332e',200,700)
  text('snap',0,-200,67,milk,200,700)
  text(bad&&!n?"part of this link is missing. here's one anyway.":m?'they pick before they see yours.':A==null?'which one?':(a||'they')+' already picked. your turn.',0,-135,18)
  if(m){
   for(let i=0;i<6;i++)card(null,(i-2.5)*34,15+abs(i-2.5)*10,.92,(i-2.5)*.16)
  }else{
   let f=flight&&!still.matches?cl(t/.19):1
   if(n<6)for(let j of [0,1]){
    let d=j*2-1
    for(let k=2;k;k--)card(null,d*(89+k*2),k*3,.97,d*(.045+k*.025))
    card(pair(n)[j],d*89,12*(1-ease(f)),.98,d*.048,1,j)
   }
   for(let i=0;i<n-(f<1);i++)card(null,(i-2)*7,164,.36,(i-2)*.08)
   if(f<1){
    let j=bit(B,n-1),d=j*2-1,e=f*f
    card(pair(n-1)[1-j],-d*(89+250*f),-60*f,.98,-d*(.05+f*.5),1,1-j)
    card(pair(n-1)[j],d*89*(1-e),164*e-30*sin(PI*f),.98-.62*e,d*.16*sin(PI*f),cos(PI*f),j)
   }
   if(!n)text('tap one from each pair',0,157,19,milk)
   for(let j=0;j<6;j++)text('◆',(j-2.5)*20,225,11,j<n?gold:'#fffa')
  }
 }else{
  text(a||'them',-114,-222,20,milk,130);text(b||'you',114,-222,20,milk,130)
  text('snap',0,-225,30,gold,87,700)
  for(let i=0;i<6;i++){
   let f=cl((t-times[i])/(times[i+1]-times[i]))
   if(!f)break
   if(still.matches&&m==3)f=1
   let k=ease((f-.69)/.31),x=(i%2-.5)*183*k,y=(Math.floor(i/2)-1)*116*k,z=1-.54*k,hit=same(i)
   if(i&&k<1){
    c.globalAlpha=.68*(1-k)*cl(f*6)
    let g=c.createLinearGradient(0,-205,0,205) // the table goes dim behind the next two, with no hard edge
    ;[0,1,1,0].forEach((o,j)=>g.addColorStop([0,.17,.83,1][j],o?'#052b26':'#052b2600'))
    c.fillStyle=g;c.fillRect(-w/u,-205,2*w/u,410);c.globalAlpha=1
   }
   if(hit&&f>.47&&f<.72)rays(0,0,122+70*(f-.47))
   for(let j of [0,1]){
    let d=2*j-1,e=ease((f-.075*j)/.31),s=hit?cl((f-.34)/.16):0
    card(pair(i)[bit(j?B:A,i)],x+d*z*(89+(w/u/2+60)*(1-e)-82*s),y+d*6*z-40*sin(e*PI),z*(1+.08*sin(s*PI)),d*(.09+(1-e)*.38),-cos(PI*e),j)
   }
  }
  if(t>=times[6]){
   text(score()+' of six',0,184,19,gold)
   let s=lines[score()],i=s.indexOf('.')+1
   text(s.slice(0,i),0,211,21);text(s.slice(i),0,235,19)
  }
 }
 c.restore()
}
window.SNAP={seconds,draw,sound}
const now=()=>performance.now()/1000
function paint(){
 if(busy||document.hidden)return
 draw(el.getContext('2d'),time,el.width,el.height,mode)
}
function size(){
 if(busy)return
 let w=el.clientWidth,h=el.clientHeight,d=min(2,devicePixelRatio),u=scale(w*d,h*d)/d
 el.width=round(w*d);el.height=round(h*d)
 ;[L,R].forEach((e,j)=>Object.assign(e.style,{left:w/2+(j*178-169)*u+'px',top:h/2-108*u+'px',width:160*u+'px',height:216*u+'px'}))
 paint()
}
function stage(m){
 hear.hidden=m!=3||!!ac
 mode=m;flight=false;time=m==4?seconds:0
 halt()
 foot.hidden=m!=1&&m!=4
 L.hidden=R.hidden=m!=0
 again.hidden=film.hidden=m==1
 who.hidden=send.hidden=m==4&&returned
 send.textContent=m==1?'send it to somebody':a?'tell '+a:'send results back'
 again.textContent='watch again'
 hear.textContent='restart with sound'
 if(!m)labels()
 el.tabIndex=m==4?0:-1
 if(m==4)say.textContent=summary()
 size()
}
function summary(){
 return (a||'them')+' / '+(b||'you')+'\n'+ids.map((_,i)=>pair(i)[bit(A,i)][1]+' / '+pair(i)[bit(B,i)][1]).join('\n')+'\n'+lines[score()]
}
el.onclick=()=>{if(mode==4)GIFT.bigger(summary())}
el.onkeydown=e=>{if(e.key=='Enter')el.click()}
function labels(){
 for(let j of [0,1])[L,R][j].setAttribute('aria-label',pair(n)[j][1])
 say.textContent=(n+1)+' of six. '+pair(n).map(x=>x[1]).join(' or ')
}
function tick(){
 if(busy||document.hidden)return
 time=now()-then
 if(flight&&time>=.19){
  flight=false
  if(n==6)return A==null?stage(1):reveal()
 }
 if(mode==3&&time>=times[6])return stage(4)
 if(still.matches){
  if(mode==3)paint()
  if(flight||mode==3)timer=setTimeout(tick,flight?200:1000*(times.find(t=>t>time)-time)+8)
 }else{
  paint()
  if(flight||mode==3)raf=requestAnimationFrame(tick)
 }
}
function halt(){cancelAnimationFrame(raf);clearTimeout(timer)}
function run(){
 halt();then=now();tick()
}
function pick(j){
 if(mode||n>=6)return
 listen();play(slap)
 B|=j<<n++
 if(n<6)labels()
 flight=true
 if(still.matches)time=.24,paint()
 run()
}
;[L,R].forEach((e,j)=>{
 let hand
 e.onpointerdown=p=>{hand=p.isPrimary&&(!flight||now()-then>.09)?n:-1}
 e.onclick=p=>{
  if(!p.detail||hand==n)pick(j)
 }
})
function reveal(){
 stage(3);stop()
 if(ac)play(sound())
 run()
}
hear.onclick=()=>{listen();GIFT.loud(true);frozen=false;reveal()}
again.onclick=()=>{listen();reveal()}
function fresh(){
 file=null;film.textContent='as a video';info.textContent='';box.hidden=true
}
who.oninput=()=>{
 let s=GIFT.letters(who.value)
 if(s.length>16)who.value=s.slice(0,16).join('')
 b=clean(who.value);fresh();paint()
}
send.onclick=()=>GIFT.send(url(A==null?[ids,B,b]:[ids,A,a,B,b]),{info,box})
$('#new').onclick=()=>{
 history.replaceState(null,'',url([]));start()
}
let timer,record,returned=false,opt={width:1080,height:1350,fps:30,bitrate:4e6}
import('/weightless/movie.js').then(async m=>{
 record=(await m.canFilm({...opt,sound:true})).ok?m.film:null
}).catch(()=>record=null)
film.onclick=async()=>{
 if(file){
  let x={files:[file]}
  if(navigator.canShare?.(x))return navigator.share(x).catch(()=>{})
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  return setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 if(!record)return info.textContent=record===null?'no video here. the link still works.':'one sec, then try again'
 stop()
 for(let [k,o] of Object.entries(cache)){
  if(k!='back'&&!ids.some((_,i)=>[A,B].some((x,j)=>k==pair(i)[bit(x,i)][0]+'-'+j))){
   o.width=0;delete cache[k]
  }
 }
 busy=foot.inert=true;info.textContent=''
 try{
  let m=await record({...opt,seconds,sound:sound(),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>film.textContent=round(100*p)+'%'})
  file=new File([m.blob],'snap.mp4',{type:'video/mp4'})
  film.textContent='send or save'
 }catch{film.textContent='as a video';info.textContent='try again with this tab open'}
 finally{busy=foot.inert=false;size()}
}
let away=false,frozen=false
function sync(){
 if(away||document.hidden||ac&&ac.state!='running'){
  stop()
  if(mode==3){halt();frozen=true;hear.hidden=false}
  if(!away&&!document.hidden)ac?.resume().catch(()=>{})
 }else if(frozen&&mode==3){
  frozen=false;hear.hidden=!!ac;then=now()-time;tick()
  if(ac&&mode==3){
   let d=sound(),from=seconds
   ids.forEach((_,i)=>{
    for(let f of same(i)?[.27,.348,.49]:[.27,.348]){
     let t=times[i]+f*(times[i+1]-times[i])
     if(t>=time)from=min(from,t)
    }
   })
   for(let j of [0,1])d.getChannelData(j).fill(0,0,round(from*d.sampleRate))
   play(d,time)
  }
 }
}
GIFT.nap(()=>{away=true;halt();sync()},g=>{
 away=false;then+=g;size();sync()
 if(flight)tick()
})
new ResizeObserver(size).observe($('main'))
function fit(){
 let v=window.visualViewport
 if(!v||v.scale>1.05)return
 document.body.style.height=v.height+'px'
 let e=document.activeElement
 if(e==who||e==box){
  let r=e.getBoundingClientRect()
  if(r.top<v.offsetTop||r.bottom>v.offsetTop+v.height)e.scrollIntoView({block:'center'})
 }
}
for(let k of ['resize','scroll'])window.visualViewport?.addEventListener(k,fit)
foot.addEventListener('focusin',()=>requestAnimationFrame(fit))
window.onhashchange=()=>location.reload()
document.fonts.load('500 22px Jost').then(()=>{cache={};size()})
start()
})()
