/* A cassette with eight seconds of a song on it. Side A is the sender’s, side B is empty. Nothing is recorded from a microphone, only which of six keys was pressed and when: pointcast.xyz/tape/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),K=$('select'),L=$('input'),I=$('#insert'),P=$('#play'),R=$('#rec'),U=$('#undo'),W=$('#rew'),F=$('#film'),B=$('#flip'),A=$('#send'),Y=$('#state'),info=$('#status'),box=$('#link')
const {min,max,sin,cos,exp,abs,round,PI}=Math,cl=x=>max(0,min(1,x)),E=x=>cl(x)**2*(3-2*cl(x)),now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion:reduce)')
const kits=['cocina','playa','lluvia en la ventana','garaje'],pads=['bombo','mano','agita','madera','grave','agudo']
kits.forEach(s=>K.add(new Option(s)))
let data,k,side,tape,hits,ac,run,zero,pos,rec,begin,back,wind,born,put,owner,busy,file,movie,raf,lit=[]
function ink(c,s){
 c.save();c.translate(138,28);c.rotate(-.035)
 let blue='#193468'
 if(/^[a-z0-9 !'.?-]+$/i.test(s)){
 let a='05234313164653465675 05224020061636544322153565 05143353433313263665 052343131646537060566675 052543322316265665 05315030162909145665 052343131646534909083755 052240201616235354465665 0523263665/2121 05333919093655/3131 05224020161623434315274665 0522402016264565 05131616234346465373768695 051316162343465665 0523431316465333344565 05232923335356362565 0523431316465349593665 0523224333364665 05143333453616155665 053121263655/0343 051316265353566675 0513263653433465 05131636535676838595 05134665/5306 05131636534929093765 05135316265639193765'.split(' ')
 let x=0,p=new Path2D()
 for(let u of s){
 let w=4,h=a[u.toLowerCase().charCodeAt()-97]||"204053563606031020 122126/0646 02104153060656 011050532353562605 400464/4146 5000032354562605 502004163656532315 0000505016 23005023065623 1653502010133342 3014/1616 2012 1616 0120422324/2626 0343".split(' ')["0123456789!'.?-".indexOf(u)]
 for(let b of (h||'').split('/')){
 let q=[]
 for(let i=0;i<b.length;i+=2){
 let j=+b[i],l=+b[i+1]
 if(/[A-Z]/.test(u))l=6+(l-6)*1.35
 w=max(w,j);q.push([x+j-.22*l,l+.29*sin(x)])
 }
 if(q.length)p.moveTo(...q[0])
 q.forEach(([j,l],i)=>{let [r,t]=q[i+1]||q[i];p.quadraticCurveTo(j,l,(j+r)/2,(t+l)/2)})
 }
 x+=w
 }
 c.scale(min(3,184/x),3);c.translate(-x/2,-4);c.lineCap='round';c.strokeStyle=blue;c.lineWidth=.67;c.stroke(p)
 }else{
 c.fillStyle=blue;c.direction=G.way(s);c.font='italic 22px Jost,cursive';c.fillText(s,0,6,187)
 }
 c.restore()
}
function art(c,w,h,t,d,p,on,live=false){
 let z=min(w/360,h/380),[shell,col,bar]=['352d29 e9562e ffb42d','126d77 f4a338 16a5ac','324459 368fc2 9ccacc','171a1e 995c96 f44536'][k].split(' ').map(x=>'#'+x)
 let black='#191b1c',cream='#ffefcd',gray='#aba899',red='#fa4526'
 function rect(x,y,w,h,f,r=2){
 c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function grad(y,h,...a){
 let g=c.createLinearGradient(0,y,0,y+h)
 a.forEach((u,i)=>g.addColorStop(i/(a.length-1),u));return g
 }
 function text(s,x,y,n,f=black){c.fillStyle=f;c.font='600 '+n+'px Jost,system-ui';c.fillText(s,x,y)}
 let levels=pads.map((_,i)=>live?cl(1-(now()-lit[i])*5)||0:0)
 if(on)for(let a of hits){
 let r=p-(a/6|0)/500
 if(r>=0)levels[a%6]=max(levels[a%6],cl(1-r*5))
 }
 c.save();c.clearRect(0,0,w,h)
 if(!live)rect(0,0,w,h,grad(0,h,'#435755','#152127'))
 c.translate(w/2-180*z,h/2-190*z);c.scale(z,z);c.textAlign='center'
 c.save();c.translate(0,480*(1-E(d/.44)))
 c.shadowColor='#06080599';c.shadowBlur=15*z;c.shadowOffsetY=10*z
 rect(13,13,334,353,'#514d43',21)
 c.shadowColor='transparent'
 rect(13,7,334,351,grad(7,351,'#fcf6dd','#b4b3aa','#e0d9c4'),21)
 rect(19,14,322,337,'#867f70',15)
 rect(20,15,320,334,grad(15,334,'#ddd9c8','#b6af9d'),14)
 for(let i=0;i<165;i++)rect(25,20+2*i,310,.5,i%2?'#fff2':'#20170511')
 for(let j=0;j<2;j++){
 let x=72+j*87
 rect(x-42,28,84,54,black,6)
 rect(x-38,32,76,45,grad(32,45,'#986436','#ffd78b','#ffecbb'),3)
 for(let i=-10;i<=10;i++){
 c.save();c.translate(x,82);c.rotate(i*.078)
 rect(-.6,-43,1.2,i%5?4:8,i>5?'#bd3219':black)
 c.restore()
 }
 text('VU',x,63,8)
 c.save();c.translate(x,76);c.rotate(-.81+1.51*max(...levels.slice(j*3,j*3+3))+(on?.13:0))
 rect(-.8,-37,1.6,37,black);c.restore();dot(x,74,4,black)
 }
 for(let i=0;i<14;i++){
 rect(211+i*8,30,6,30,'#fff9',3)
 rect(210+i*8,29,6,30,grad(29,30,'#0b0c0c','#484640'),3)
 }
 rect(210,63,110,18,black)
 text('0'+(p|0)+' : '+String((p*100|0)%100).padStart(2,'0'),265,77,12,live&&rec?red:on?'#bcff95':cream)
 rect(28,90,304,185,black,12)
 rect(35,98,290,168,'#353638',8)
 rect(28,282,304,61,'#34322e',7)
 for(let i=0;i<6;i++){
 let x=32+i*50,l=levels[i]
 rect(x,288,46,51,'#100f0e',5)
 rect(x,285+l*4,46,49,grad(285,48,'#88847b','#3a3b3a','#292a2a'),4)
 if(l>.1){c.shadowColor='#ffcd51';c.shadowBlur=z*12}
 rect(x+7,291+l*4,32,6,l>.1?'#fffbb5':[red,'#ef8943','#efb74a','#79c297','#69bacd','#9296d7'][i])
 c.shadowColor='transparent'
 text(pads[i],x+23,321+l*4,11,cream)
 }
 c.restore();c.save()
 let fall=live?(calm.matches?1:t-born):t
 let e=1-E(d/.77),b=sin(PI*cl(d/.77)),r=1+.19*e+.15*e*(1-E(fall/.24))
 c.translate(180,181-28*b+e*(-50+50*E(fall/.24)+6*sin(fall*28)*exp(-6*fall)))
 c.rotate(-.083*e);c.scale(r,r);c.translate(-133,-83)
 c.shadowColor='#000a';c.shadowBlur=(4+10*e)*z;c.shadowOffsetY=(4+9*e)*z
 rect(0,0,266,166,shell,10);c.shadowColor='transparent'
 rect(2,2,262,162,'#ffffff36',8);rect(3,4,260,159,shell,8)
 for(let i=0;i<42;i++)rect(5+i*6,3,2,5,'#ffffff24')
 rect(11,12,244,113,['#ffefcd','#fff1b7','#e0e7ef','#e4dbca'][k],6)
 rect(11,44,244,70,col,0);rect(11,97,244,13,bar,0)
 for(let i=0;i<=k;i++)rect(12,48+i*5,242,2,bar)
 rect(47,40,184,.6,'#53413077')
 text(side?'B':'A',28,36,21)
 ink(c,tape[0]||kits[k])
 c.save()
 rect(42,54,182,55,'#fff7',27)
 rect(42,52,182,55,black,27);c.clip()
 rect(104,65,58,30,'#776756')
 for(let j=0;j<2;j++){
 let x=71+124*j
 for(let i=0;i<9;i++)dot(x,79,36+18*(j?p/8:1-p/8)-1.4*i,i%2?'#221a16':'#302321')
 dot(x,79,23,'#0a0a09');dot(x,79,19,cream);dot(x,79,13,black)
 for(let i=0;i<6;i++){
 c.save();c.translate(x,79);c.rotate(i*PI/3+(live&&calm.matches?0:p)*(j?4:3.7))
 rect(-2,-15,4,6,cream);c.restore()
 }
 }
 c.restore()
 for(let i=0;i<7;i++)rect(115+i*6,76,1,i%3?5:9,'#fbe4ad88')
 text(kits[k].toUpperCase()+'    •    08',133,122,9)
 rect(46,131,174,32,'#ffffff14')
 for(let x of [8,258])for(let y of [8,158]){
 dot(x,y,4,'#101010')
 if(x==8&&y==158)continue
 dot(x,y,3.5,grad(y-4,8,'#fff','#e6dac9','#56493e'))
 c.save();c.translate(x,y);c.rotate(x*y)
 rect(-3,-.7,6,1.4,black);rect(-.7,-3,1.4,6,black);c.restore()
 }
 for(let x of [65,92,174,201])dot(x,149,6,black)
 c.restore()
 if(d>.6){
 let a=cl((d-.6)*3)
 c.globalAlpha=a;c.translate(0,(-27+27*a)+sin(a*PI*3)*5)
 rect(30,91,300,181,'#ffffff09',10)
 c.fillStyle='#ffffff14';c.fill(new Path2D('M129 95H183L96 266H42ZM192 95H204L117 266H105Z'))
 rect(35,93,290,3,'#ffffffe0')
 rect(37,267,286,3,'#858881')
 if(live&&rec){c.shadowColor=red;c.shadowBlur=12*z}
 dot(315,253,6,live&&rec?red:'#521b14')
 }
 c.restore()
}
const rate=24000,buffer=(r,n)=>new AudioBuffer({length:round(r*n),sampleRate:r,numberOfChannels:1})
function noise(){
 let s=41
 return ()=>(s=s*16807%2147483647)/1073741824-1
}
function voice(i,k){
 let a=buffer(rate,[.53,.47,.25,.35,1.24,1,.43,.24,.5][i]),d=a.getChannelData(0),random=noise(),lo=0,f=[146.83,130.81,110,164.81][k]
 for(let j=0;j<d.length;j++){
 let t=j/rate,n=random(),x=2*PI*f*t+.024*sin(33*t),y
 lo+=(.14+k*.1)*(n-lo)
 if(i===0)y=.67*sin(x*.42+5*(1-exp(-57*t)))*exp(-9*t)
 if(i===1)y=(.38*sin(x*1.5+1.4*(1-exp(-60*t)))+.22*sin(x*(2.13+k*.05))+.24*lo)*exp(-12*t)
 if(i===2)y=(n-lo)*.19*(exp(-32*t)+.55*exp(-48*abs(t-.053-k*.01)))
 if(i===3)y=(.3*sin(x*(4+k))+.17*sin(x*(8.5-k))+.3*lo)*exp(-24*t)
 if(i===4||i===5){
 let p=x*(i==4?1:[2,1.5,2.5,3][k])
 y=(sin(p)+.27*sin(2.005*p)+.18*sin((3+k*.5)*p))*exp(-t*(3+k*.45))*.32
 }
 if(i==6||i==7){
 let u=t-(i==6?.058:.022)
 y=(.32*n+.45*sin(t*1130))*exp(-94*t)
 if(u>0)y+=(.74*lo+.6*sin(u*(i==6?489:1100))+.19*sin(2440*u))*exp(-25*u)
 }
 if(i==8)y=.12*sin(4750*t+70*sin(49*t))*(.6+.4*sin(32*t))+.09*lo
 if(i<6){
 if(!k)y+=.042*sin(8200*t)*exp(-31*t)
 if(k==1)y+=.22*(d[j-1660]||0)
 if(k==2)y=y*.32+.68*(d[j-1]||0)+lo*.04*exp(-9*t)
 if(k==3)y=Math.tanh(3*y)*.53
 }
 d[j]=Math.tanh(y)*cl(t*900)*cl((d.length-j)/240)
 }
 return a
}
const banks=kits.map((_,k)=>Array.from({length:9},(_,i)=>voice(i,k)))
function mix(r,film){
 let a=buffer(r,film?11:8),d=a.getChannelData(0),random=noise()
 for(let j=0;j<8*r;j++)d[j+(film?2*r:0)]=random()*.008
 function add(i,t){
 let b=banks[k][i].getChannelData(0),s=round(r*t)
 for(let j=0;j<b.length*r/rate;j++)if(film||own()||s+j<d.length)d[film?s+j:(s+j)%d.length]+=b[j*rate/r|0]
 }
 if(film){add(7,.23);add(7,1.32);add(6,1.94)}
 for(let a of hits)add(a%6,(film?2:0)+(a/6|0)/500)
 for(let j=0;j<d.length;j++)d[j]=Math.tanh(d[j])
 return a
}
function wake(){
 ac??=new AudioContext({latencyHint:'interactive'})
 if(ac.state!='running')ac.resume().catch(()=>{})
 ac.onstatechange=()=>{if(ac?.state==='interrupted'){if(rec)finish(true);stop();G.close(ac);ac=null;ui('en pausa')}}
}
function sound(b,loop=false,p=0){
 let a=ac.createBufferSource()
 a.buffer=b;a.loop=loop;a.connect(ac.destination);a.start(0,p)
 return a
}
const hit=i=>sound(banks[k][i]),own=()=>side===owner,time=()=>run?(ac.currentTime-zero)%8:pos
function stop(){
 pos=time();run?.stop();run=null;wind?.stop();wind=null
}
function roll(p=0){
 stop()
 let b=mix(rate,false)
 zero=ac.currentTime-p;run=sound(b,own(),p)
}
function fresh(){
 file=null;box.hidden=true;info.textContent='';F.textContent='en video'
}
const pack=a=>a.map(x=>x.toString(36).padStart(3,'0')).join('')
function unpack(s){
 return (s.match(/.../g)||[]).map(x=>parseInt(x,36))
}
function sync(){
 tape=data[side+1];hits=tape.slice(1).flatMap(unpack)
 L.value=tape[0];K.selectedIndex=k;fresh()
}
function ui(msg=''){
 if(!rec)$('footer').style.minHeight=''
 let a=own(),out=!put,has=hits.length>0
 $('#side').textContent=kits[k]+'  /  lado '+(side?'b':'a')
 $('#edit').hidden=!a||out
 K.disabled=side||rec||has
 L.disabled=!!rec
 $('#pads').hidden=out||!a
 C.setAttribute('aria-label',(tape[0]||kits[k])+', lado '+(side?'b':'a'))
 I.hidden=!out
 W.hidden=P.hidden=out||!has||!!rec
 P.textContent=run?'pausa':'empezar'
 R.hidden=out||!a||tape.length>2||!!rec
 R.textContent=has?'añadir capa':'grabar'
 U.hidden=out||!has||!a||!!rec
 B.hidden=out||owner===0||!!rec
 A.textContent=owner<0?'enviar ambos':'enviar'
 A.hidden=F.hidden=out||!has||!!rec||(!a&&owner===1)
 Y.textContent=msg||(out?'':rec?'grabando':a?has?'capa '+(tape.length-1)+' de 2':'toca las seis teclas. graba ocho segundos.':run?'en marcha':'')
 draw()
}
function finish(pause=false){
 if(rec.length)tape.push(pack(rec))
 rec=null;sync()
 if(hits.length&&!pause)roll((begin-zero)%8)
 else stop()
 ui()
}
function tap(i){
 if(!put||busy||wind||!own()||!ac)return
 hit(i);lit[i]=now()
 if(rec){
 let t=time()
 if(ac.currentTime-begin>=8)return
 if(rec.length<160)rec.push(min(3999,round(500*(.88*t+.12*round(t*8)/8)))*6+i)
 else Y.textContent='esa capa ya se llenó'
 }
 cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)
}
function draw(){
 cancelAnimationFrame(raf)
 if(busy||document.hidden)return
 let t=now(),still=calm.matches,r=time()
 if(rec&&ac.currentTime-begin>=8)return finish()
 if(wind){
 r=pos=max(0,pos-(t-back)*4);back=t
 if(!r)return release()
 }
 let d=put?t-put:-1,u=t-born
 if(!own()&&run&&ac.currentTime-zero>=8){stop();pos=8;hit(7);ui(owner===1?'el lado b es tuyo':'fin del lado '+(side?'b':'a'));return}
 let c=C.getContext('2d')
 art(c,C.width,C.height,t,still&&put?2:d,r,!!run&&!still,true)
 if(rec){
 let s=rec.length>=160?'esa capa ya se llenó':'grabando · '+Math.ceil(8-ac.currentTime+begin)
 if(Y.textContent!==s)Y.textContent=s
 }
 if(run||wind||d>=0&&d<1.2||u<1||lit.some(x=>t-x<.3))raf=requestAnimationFrame(draw)
}
pads.forEach((name,i)=>{
 let b=document.createElement('button')
 b.setAttribute('aria-label',name);$('#pads').append(b)
 b.ontouchstart=e=>{if(ac?.state==='running'){e.preventDefault();tap(i)}else b.cold=true}
 b.ontouchend=()=>{if(b.cold){b.cold=false;wake();tap(i)}}
 b.ontouchcancel=()=>b.cold=false
 b.onpointerdown=e=>{if(e.pointerType!='touch'){wake();tap(i)}}
 b.onclick=e=>{if(!e.detail){wake();tap(i)}}
})
I.onclick=()=>{
 wake();put=now();ui()
 let at=put
 P.disabled=W.disabled=B.disabled=A.disabled=F.disabled=true
 setTimeout(()=>{
 if(at!==put)return
 P.disabled=W.disabled=B.disabled=A.disabled=F.disabled=false
 if(!busy&&ac?.state=='running'&&!document.hidden){hit(7);roll();ui()}
 },calm.matches?0:770)
}
C.onclick=()=>{if(!put)I.click()}
P.onclick=()=>{
 wake();hit(6)
 if(run)stop();else roll(pos>=8?0:pos)
 ui()
}
R.onclick=()=>{
 wake();fresh()
 L.blur();if(!run)roll()
 $('footer').style.minHeight=$('footer').offsetHeight+'px'
 begin=ac.currentTime;rec=[];ui()
}
U.onclick=()=>{
 stop();pos=0;tape.pop();sync();ui()
}
B.onclick=()=>{
 wake();stop();pos=0;hit(7)
 side=1-side;data[side+1]??=[''];sync()
 if(!calm.matches)C.animate([{transform:'rotateY(90deg)'},{transform:'none'}],380)
 ui()
}
L.oncompositionend=L.oninput=e=>{
 if(e.isComposing)return
 L.value=tape[0]=G.letters(L.value.slice(0,400)).slice(0,24).join('')
 fresh();draw()
}
K.onchange=()=>{k=data[0]=K.selectedIndex;fresh();ui()}
function rewind(){
 if(wind)return
 stop();if(!pos)return
 wake();back=now();wind=sound(banks[k][8],true);ui('rebobinando')
}
function release(){
 if(wind){stop();ui()}
}
let finger,down
 W.onpointerdown=e=>{
 if(!e.isPrimary||e.button||finger!=null)return
 finger=e.pointerId;down=now();W.setPointerCapture(finger)
 if(ac?.state=='running')rewind()
 }
W.onblur=()=>{finger=null;release()}
 W.onpointercancel=W.onpointerup=W.onlostpointercapture=e=>{
 if(e.pointerId!==finger)return
 finger=null
 if(e.type=='pointerup'&&(!wind||now()-down<.25)){wake();stop();pos=0;hit(7);ui()}
 else release()
 }
W.onkeydown=e=>{if(e.key===' '){e.preventDefault();rewind()}}
W.onkeyup=release
W.onclick=e=>{if(!e.detail){wake();stop();pos=0;hit(7);ui()}}
A.onclick=()=>{
 let s=G.write(data)
 if(s.length>4096){info.textContent='una etiqueta más corta, por favor';return}
 G.send(location.origin+'/es/tape/you/#'+s,{info,box})
}
window.TAPE={
 seconds:11,
 draw(c,t,w,h){art(c,w,h,t,t-.57,8*cl((t-2)/8),t>=2&&t<10)},
 async sound(rate){return mix(rate,true)}
}
const opts={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>movie=(await m.canFilm({...opts,sound:true})).ok?m:false).catch(()=>movie=false)
F.onclick=async()=>{
 if(file){
 try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a')
 a.download=file.name;a.href=URL.createObjectURL(file);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 if(!movie){info.textContent=movie===false?'aquí no hay video. el enlace sigue funcionando.':'espera un momento y prueba otra vez';return}
 stop();ui();fresh()
 let id=busy=new AbortController()
 $('footer').inert=true;F.textContent='0%'
 try{
 let made=await movie.film({...opts,seconds:11,sound:mix(48000,true),signal:id.signal,draw:(c,t)=>TAPE.draw(c,t,1080,1350),onProgress:p=>{if(busy===id)F.textContent=round(100*p)+'%'}})
 if(busy===id){file=new File([made.blob],'tape.mp4',{type:'video/mp4'});F.textContent='enviar el video'}
 }catch{if(busy===id){fresh();info.textContent='prueba con el enlace.'}}
 finally{if(busy===id){busy=null;$('footer').inert=false;draw()}}
}
function load(){
 busy?.abort();busy=rec=null;$('footer').inert=false;stop()
 born=now();pos=0;lit=[];side=owner=0;put=born-2||1
 data=[0,[''],null]
 let msg=''
 if(location.hash||location.pathname.includes('/you/')){
 try{
 let a=G.read()
 if(!Array.isArray(a)||a.length!==3||![0,1,2,3].includes(a[0]))throw 0
 for(let t of a.slice(1)){
 if(t===null)continue
 if(!Array.isArray(t)||t.length<2||t.length>3||typeof t[0]!='string'||t[0].length>400||G.letters(t[0]).length>24)throw 0
 for(let s of t.slice(1))if(typeof s!='string'||!/^([0-9a-z]{3}){1,160}$/.test(s)||unpack(s).some(x=>x>=24000))throw 0
 }
 if(!a[1])throw 0
 data=a
 }catch{
 data=[0,['para jo',pack(Array.from({length:32},(_,i)=>750*i+[0,2,4,3,1,2,5,2][i%8]))],null]
 msg="falta parte del enlace. igual hay regalo."
 }
 side=+!!data[2];owner=side?-1:1;put=0
 }
 k=data[0];P.disabled=W.disabled=B.disabled=A.disabled=F.disabled=false;sync();ui(msg)
}
G.nap(()=>{
 if(rec)finish(true)
 stop();G.close(ac);ac=null;cancelAnimationFrame(raf)
},()=>ui())
onhashchange=load;load()
document.fonts.load('600 16px Jost').then(draw,()=>{})
})()
