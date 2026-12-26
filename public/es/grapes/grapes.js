/* Twelve grapes for midnight on New Year’s Eve, the way it’s done in Spain, Mexico, Peru and a lot of other places: one with each stroke of the clock, a wish on every one, and a hamster in a party hat who does the eating. The first bells are only the quarters, and somebody always starts on those. Nobody can lose. In the last ten minutes of December 31 it can wait for the real midnight, by the phone’s own clock: pointcast.xyz/grapes/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('canvas'),description=C.getAttribute('aria-label'),D=$('dialog'),Y=$('#say'),
A=$('#go'),M=$('#make'),F=$('#film'),I=$('#status'),B=$('#link'),R=$('#reply input'),
N=$('#name'),H=$('#wait'),V=$('#mute'),again=$('#again'),read=$('#read'),
{min,max,sin,cos,PI,exp,floor,abs,hypot}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
calm=matchMedia('(prefers-reduced-motion: reduce)'),
es=document.documentElement.lang=='es',
wishes=['un tren que te espere','una consulta médica aburridísima','estacionar enfrente, dos veces','que alguien más lave los platos',
'una fila entera para ti','la canción que dabas por perdida','un durazno y jugo hasta el codo','un sí antes de acabar de pedirlo',
'una sobremesa que se alarga','una llave que gire a la primera','tu gente en una misma mesa','otro año así'],
nums='ninguna|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce'.split('|'),
score=n=>'{on} a tiempo. {late} bajo el sofá.'.replace('{on}',nums[n]).replace('{late}',nums[12-n]),
hello='fefiz afo fuevo',early='todavía no. son los cuartos.',title='doce uvas',sub='doce deseos',
point=i=>[102+i%4*52+(i<4?-2:i<8?2:0),197+44*floor(i/4)+2*sin(7*i)],
order=[9,6,3,4,11,0,7,2,8,1,10,5],
word=(x,n=32)=>typeof x=='string'&&x.length<=310&&x.trim()&&!/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(x)&&G.letters(x).length<=n,
valid=a=>Array.isArray(a)&&a.length&&a.length<=9&&a.every(x=>typeof x=='number'||typeof x=='string'&&x.length<=310)&&G.write(a).length<=420&&
(a.length==2?Number.isInteger(a[0])&&a[0]>=0&&a[0]<=12&&word(a[1]):
a.length%2==1&&(a[0]===''||word(a[0],24))&&a.slice(1).every((x,j)=>j%2?word(x):
Number.isInteger(x)&&x>=0&&x<12&&a.indexOf(x)==j+1)),
plate=a=>{
 let list=wishes.slice(),first=[]
 if(a.length!=2)for(let i=1;i<a.length;i+=2){list[a[i]]=a[i+1];first.push(a[i])}
 return {list,first,name:a.length==2?'':a[0],reply:a.length==2?a:null}
}
let data=[''],bad=''
if(location.hash||location.pathname.includes('/you'))try{
 let a=G.read()
 if(!valid(a))throw 0
 data=a
}catch{bad="falta parte del enlace. igual hay regalo."}
let gift=plate(data),clip,file,movie,back=false
const ink='#171833',gold='#ffc454',cream='#fff3cb',red='#e64647',teal='#32b9b0'
let c
function at(x,y,q=0,s=1){c.save();c.translate(x,y);c.rotate(q);c.scale(s,s)}
function end(){c.restore()}
function b(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r)return c.fillRect(x,y,w,h)
 c.beginPath()
 if(c.roundRect)c.roundRect(x,y,w,h,r)
 else{
  r=min(r,w/2,h/2)
  c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)
 }
 c.fill()
}
function o(f,x,y,w,h=w,q=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,q,0,T);c.fill()}
function p(f,s,w){
 let l=new Path2D('M'+s)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(l)}else{c.fillStyle=f;c.fill(l)}
}
function color(g,a){a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
function grad(y,h,...a){return color(c.createLinearGradient(0,y,0,h),a)}
function sun(x,y,r,...a){return color(c.createRadialGradient(x,y,0,x,y,r),a)}
function glow(x,y,r){o(sun(x,y,r,'#ffca72a6','#ff934000'),x,y,r)}
function text(s,x,y,n,f=cream,w=310){
 c.font='500 '+n+'px Jost,system-ui';c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y,w)
}
function lines(s,x,y,n,w,l=15){
 let a=G.fold(s,l,3)
 a.forEach((v,i)=>text(v,x,y+n*(.34+1.08*(i-(a.length-1)/2)),n,cream,w))
}
function star(x,y,r,f=cream){
 at(x,y,0,r);p(f,'0 -1Q.06 -.1 .76 0Q.08 .06 0 1Q-.06 .1 -.76 0Q-.06 -.1 0 -1');end()
}
function square(t,beat,bang,fire,freeze){
 b(grad(0,165,'#080f30','#1d3977','#b96282','#ffaf69'),0,0,360,170)
 for(let i=0;i<90;i++)o('#fff2da99',i*41%360,i*i*13%137,.22+i%3*.23)
 for(let i=0;i<6;i++)star(29+59*i,18+i*57%80,3+sin(t+i),gold)
 glow(38,45,30);p(cream,'47 48A11 11 0 1 1 33 33Q29 47 47 48')
 if(fire>0)for(let j=0;j<7;j++){
  let d=fire-.18*j
  if(d<0)continue
  let u=freeze?.57:d%1.4/1.4
  at([78,304,161,20,231,109,355][j],[65,38,21,93,70,97,105][j])
  for(let i=0;i<34;i++){
   let a=i*2.4,r=(32+i%5*8)*(1-(1-u)**3),x=cos(a)*r,y=sin(a)*r
   c.globalAlpha=1-u*u
   p([gold,'#ff8583',cream,teal][j%4],x*.8+' '+(.8*y+26*u*u)+'L'+x+' '+(y+26*u*u),1.6)
   o(cream,x,y+26*u*u,1.3)
  }
  end()
 }
 for(let j=0;j<14;j++){
  let h=97+j*17%33
  at(j*28-7,h)
  b('#222847',0,-6,28,77);b('#282647',18,-17,5,16)
  b(['#783949','#3c4267','#b85c45','#334469'][j%4],0,0,27,56)
  for(let i=0;i<6;i++){
   let x=3+8*(i%3),y=4+14*floor(i/3)
   b((i+3*j)%5<2?gold:ink,x,y,5,9,2);b(ink,x-1,y+8,7,2)
  }
  end()
 }
 at(274,83)
 b('#522d45',-32,-31,64,102)
 b('#cf7242',-28,-32,56,112)
 b('#843845',-24,-32,48,113)
 for(let x of [-26,-19,17,24])b(gold,x,29,2,39)
 p(ink,'-33 -32L-21 -46H21L33 -32')
 b(gold,-32,-32,64,3);b(ink,-17,-59,34,15);b('#f88942',-12,-58,24,14)
 p(ink,'-22 -59Q-3 -63 0 -78Q3 -63 22 -59')
 o(gold,0,-76,2);b(gold,-19,-59,38,2)
 at(0,-56,bang*.4);p(ink,'-4 0H4L6 7H-6');o(ink,0,8,1.8);end()
 b(ink,-31,27,62,5)
 b('#361f35',-13,34,26,31,12)
 if(beat>0)text(''+beat,0,54,17,gold,25)
 glow(0,0,61+20*bang)
 o(ink,0,0,29);o(gold,0,0,26);o(cream,0,0,24)
 for(let i=0;i<60;i++){b(ink,-.56,-23,1.12,i%5?1.5:4);c.rotate(T/60)}
 p(ink,beat?'0 -18V0':'-6 -16L0 0V-13',2.5);o(red,0,0,2.3)
 if(bang>0)for(let i of [-1,1])for(let j=-1;j<2;j++){
  at(0,0,j*.3);p(cream,34*i+' 0h'+i*(3+12*bang),2);end()
 }
 end()
 for(let k of [-1,1]){
  at(k<0?0:360,0);c.scale(-k,1)
  b('#101932',0,0,10,169);b('#934440',5,0,3,169)
  p(ink,'0 9Q80 45 183 -4',2)
  for(let j=0;j<9;j++){
   let x=j*20,y=9+8*j-.99*j*j
   b(ink,x,y,2,7);glow(x,y+8,11);o(j%3?cream:gold,x,y+8,2.3,3)
  }
  end()
 }
 for(let j=0;j<36;j++){
  let f=[red,gold,teal,'#724a80',cream][j%5]
  at(6+j%18*21,146+floor(j/18)*12+3*sin(j*7)-bang*(3+j%6)-K(fire)*abs(sin(t*5+j))*(9+j%28),.23*sin(j*5+t))
  o(ink,0,4,11,10)
  if(j%3==0){p(f,'-8 -1L2 -23L8 -1');o(cream,2,-23,2)}
  else{b(j%2?ink:f,-8,-13,16,14,j%2?2:8);b(j%2?f:cream,-8,-6,16,3);if(j%2)o(ink,0,-2,13,2);else o(f,0,-14,3)}
  end()
 }
}
function table(){
 b(ink,0,158,360,292)
 b(grad(161,449,'#e57844','#ad383d','#72203d','#380f31'),0,161,360,289)
 for(let i=-7;i<8;i++){
  at(180+46*i,161,-.046*i);b('#3f0e352d',-8,0,17,400);b('#ffb16246',-4,0,1,400);end()
 }
 for(let i=0;i<9;i++){b('#5e103133',0,170+40*i,360,16);b('#ffb16255',0,174+40*i,360,1)}
 for(let i=0;i<46;i++){
  let x=i*113%360,y=173+i*53%272
  if(i%4) {at(x,y,i);b(i%2?gold:teal,-2,-4,3,8);end()}else star(x,y,6,gold)
 }
 o('#47152a88',180,259,165,92)
 for(let [f,a,h,y] of [['#933c26',161,89,251],[gold,161,89,247],[ink,159,88,245],['#417399',157,86,244],[cream,155,84,243],['#25447b',151,81,243],['#fff3cc',139,74,242],['#cb995d',132,71,242],[grad(161,318,'#deaa70','#ffeabd','#fffae0','#f1cf96'),130,69,242]])o(f,180,y,a,h)
 for(let i=0;i<72;i++){
  let a=T*i/72,x=180+145*cos(a),y=243+77*sin(a)
  o(i%3?cream:gold,x,y,i%3?1.6:3.5,i%3?1.4:2.5,a)
 }
 for(let k of [-1,1]){
  at(180+120*k,240,.32*k)
  p('#6d7144','0 -25Q-12 1 0 27',2)
  for(let j=-1;j<=1;j++)for(let m of [-1,1])o('#49846b',-4+6*m,14*j,4,7,m*.65)
  end()
 }
}
function grape(i,x,y,s=1){
 at(x,y,.22*sin(19*i),s)
 o('#88501765',2,6,22,18)
 o('#64702b',0,0,20,20)
 o(sun(-7,-9,31,'#ffffb1',i%3?'#cfe548':'#f0de59',i%3?'#8aa823':'#9bb92d','#3f641e'),0,-1,19.7,19.5)
 o('#ffef763b',-1,10,12,6)
 o('#fffee6cb',-8,-10,6,3,-.7);o(cream,-1,-14,1.5)
 o('#846323',5,-15,2.2,1.3)
 end()
}
function hamster(t,n,bite,open,u,look){
 let gulp=sin(PI*K(u/.48)),rise=E((u-.44)/.55),speak=K(1-abs(u-1.22)*1.55),
 bob=n>=7&&n<12?sin(t*17)*sin(t*3)**4:0,
 round=K(n/12)*(1-.17*gulp),lift=rise*75-10*gulp+3*bob,
 talk=speak*(.58+.42*sin(18*u)),eye=K(1-abs((t+1)%4-2)*15),
 nut='#ce662b',pink='#ed8464',pale='#fff3d4'
 at(180,391-lift-bite*3-6*talk,.03*bob+.06*sin(t*7)*rise,1+.12*rise)
 b(teal,-59,15,118,147,45)
 for(let x of [-42,-27,-12,3,18,33])b('#17838a',x,35,6,120)
 for(let i of [-1,1]){
  o('#99452e',i*60,-32,26,25)
  o('#ffaf55',i*60,-34,24)
  o('#ca6045',i*60,-33,17)
  o('#fa8b64',i*62,-29,13)
 }
 o(nut,0,4,85,65)
 o(grad(-60,49,'#ffc764','#ed8439','#ba5128'),0,0,84,62)
 p('#ffe1a2','-5 -56Q-4 -23 -29 -9L-46 26H46L29 -9Q5 -23 6 -56Q-5 -66 -5 -56')
 for(let i=-2;i<=2;i++)o('#ed8941',-3+8*i,-46+3*i*i,2,6,-.14*i)
 at(-56,-38,-1.04-.07*bite+.06*sin(13*u)*speak)
 p('#923647','-30 3L0 -70L30 3')
 p(red,'-27 0L0 -70L28 0')
 p('#ffdf7e','-20 -18L-14 -34L16 -27L22 -12M-9 -46L-4 -59L6 -55L12 -40')
 b(cream,-31,-4,62,9,4);o(gold,0,-70,10);star(0,-71,8)
 end()
 for(let i of [-1,1]){
  at(i*34,-10-15*round**2)
  let shut=K(max(eye,bite*.77,round**4,speak,abs(bob)*1.5, rise))
  if(shut<.83){
   o(ink,0,0,9,12*(1-shut));o('#502537',0,3*(1-shut),6,7*(1-shut))
   o('white',3*look-2,-5*(1-shut),3,3*(1-shut))
   o(cream,4,1,1)
  }else p(ink,'-8 -1Q0 -11 8 -1',4)
  p('#783331','-6 -21Q0 -26 6 -22',2.6)
  end()
 }
 o(pale,0,25,57,37)
 for(let i of [-1,1]){
  let q=round*(1+.04*sin(16*t)*bite*i)
  at(i*(54+22*q),23-6*q+4*bite*i)
  let w=32+35*q,h=28+25*q
  o('#ae513b',0,2,w+1,h+2)
  o(grad(-h,h,pale,'#ffeab4','#ffb069'),0,0,w,h)
  o(sun(0,-2,w*.8,'#ff8467','#ff92687f','#ffcd8500'),0,-2,w*.8,h*.8)
  for(let j=-1;j<2;j++){
   o('#ec6751',j*7,-2+j*j*4,2)
   p('#823533',(i*w*.64)+' '+(j*6)+'l'+i*27+' '+(j*8),1.45)
  }
  end()
 }
 o(pale,0,9,26,15)
 let ah=max(open,talk,K(bite-.38))
 if(ah>.08){
  o(ink,0,18,6+13*ah,5+14*ah)
  o('#de5d61',0,21+8*ah,4+8*ah,2+3*ah)
  b('white',-5,12-12*ah,10,6,2)
 }else{
  p(ink,'-13 11Q-10 21 0 12Q10 21 13 11M0 12V6',2.5)
  if(n>2)o('#d97052',0,22,4+3*gulp,2)
 }
 p('#592131','-8 1Q0 -3 8 1Q7 7 0 8Q-7 7 -8 1')
 o('#ffc9ae',-2,2,3,1.25)
 for(let i of [-1,1]){
  at(i*(74+30*rise),51-42*rise-9*open,-i*.38)
  o(nut,0,2,16,19);o('#ffd397',0,0,15,18)
  p('#c87751','-5 -15V-7M3 -16V-7',1.6);end()
 }
 end()
}
function scene(ctx,w,h,a,t,beat,pulse,eats,u,still=false,drag=null,hint='',home=false){
 c=ctx
 let z=min(w/360,h/450)
 at(w/2,h/2,0,z);c.translate(-180,-225);b('#101730',-w/z,-h/z,2*w/z,2*h/z)
 c.beginPath();c.rect(0,0,360,450);c.clip();c.lineCap=c.lineJoin='round'
 let motion=still?0:t,fire=u-1.36,food=eats.filter(g=>t>=g.hit),n=food.length,
 age=t-(food.at(-1)?.hit??-100),bite=still?0:K(1-age/1.1)*(.5+.5*sin(age*(n>6?34:21))),
 fly=eats.find(g=>t>=g.start&&t<g.hit),mouth=drag&&!drag.back?1:fly?K(1-(fly.hit-t)*2):0,
 want=eats.find(g=>t>=g.show&&t<g.show+1.5),
 line=hint||(want?a.list[want.i]:''),stamp=still?(u>=.64?3:-100):u
 square(motion,beat,still?0:pulse,still&&fire>0?2:fire,still)
 table()
 for(let i=0;i<12;i++)if(!eats.some(g=>g.i==i&&t>=g.start)&&drag?.i!=i){
  let [x,y]=point(i)
  grape(i,x,y-(still?0:pulse*(3+i%4)))
 }
 if(n==12&&u<0){
  for(let i=0;i<12;i++){
   let x=180+68*cos(T*i/12),y=241+48*sin(T*i/12)
   star(x,y,7,'#bc6336')
  }
 }
 hamster(motion,n,bite,mouth,stamp,drag?drag.x/90-2:sin(motion*2))
 if(u>=.64){
  let y=164-6*sin(motion*5)
  at(180,y,-.05)
  p(cream,'-115 -27Q0 -38 115 -27L115 25Q26 21 -17 28L-30 46L-37 29L-115 26Z')
  text(hello,0,10,34,ink,211);end()
  if(!a.reply&&a.name)text(by(a.name),180,218,18,ink,260)
  if(a.reply){
   b('#101730db',8,34,226,82,17)
   lines(a.reply[1],121,75,22,210)
   b(ink,12,195,336,34,17);text(score(a.reply[0]),180,217,17,cream,318)
  }
 }else if(line){
  b('#111938e6',12,38,218,89,18)
  lines(line,121,82,22,204)
 }else if(u<0){
  if(home){
   b('#101738e6',12,54,219,66,15)
   text(title,121,81,30,cream,210);text(a.name?by(a.name):sub,121,104,19,gold,202)
  }else if(beat){
   text(nums[beat],124,85,37,cream,186)
  }else{
   for(let i=0;i<4;i++)o(i<=floor(t<0?(t+6)/1.45:(t-.04)/.43)?gold:'#fff6',81+i*27,78,6)
  }
 }
 if(!still)for(let g of eats)if(t>=g.start&&t<g.hit){
  let d=E((t-g.start)/(g.hit-g.start)),[x,y]=g.from||point(g.i)
  grape(g.i,x+(180-x)*d,y+(409-y)*d-(g.from?4:32)*sin(PI*d),1.16-.82*d**7)
 }
 if(drag)grape(drag.i,drag.x,drag.y,1.22)
 if(still&&fire>0)fire=2
 if(fire>0)for(let i=0;i<79;i++){
  let v=(i*.271+max(0,fire)*.48)%1
  if(!still&&v>fire*.81)continue
  at((i*79+sin(i+v*9)*13)%360,490*v-15,7*v+i)
  if((v<.29||v>.5)&&(!a.reply||v>.5))b([teal,red,gold,cream][i%4],0,0,3,6+3*sin(i+v*13))
  end()
 }
 end()
}
const cuts=[2.02,3.84,5.66,7.48,9.34],final=11.08
function filmDraw(c,t,w,h){
 let a=clip||gift,seq=[...new Set([...a.first,...order])],cut=t>=9.31,
 eats=seq.map((i,j)=>{
  let start=j<4?cuts[j]:j<11?(cut?-7:20):cuts[4]
  return {i,start,hit:start+.32,show:start+.32}
 }),b=cuts.filter(x=>x<=t).length,
 beat=cut?(b==5?12:11):b,dt=b?t-cuts[b-1]:t<.04?1:(t-.04)%.43
 scene(c,w,h,a,t,beat,K(1-2.4*dt),eats,t-final,false,null,'',false)
}

// The clock, the square and a very small soloist. Mono, including the film.
const newBuffer=(rate,seconds)=>new AudioBuffer({length:Math.round(seconds*rate),sampleRate:rate}),
limit=x=>.39*Math.tanh(2.25*x)
function* voices(rate){
 let seed=130,noise=()=>((seed=seed*16807%2147483647)/1073741824-1)
 function make(l,f){
  let a=newBuffer(rate,l),x=a.getChannelData(0)
  for(let i=0;i<x.length;i++)x[i]=f(i/rate)*K((x.length-i)/(.025*rate))*K(i/(.002*rate))
  return a
 }
 function bell(hz,l){
  const modes=[[.5,.132,.72],[.503,.04,.97],[1,.106,.88],[1.195,.057,1.4],[1.5,.038,1.4],[2,.136,1.38],[2.012,.06,1.53],[2.71,.046,2.8],[3.94,.043,3.5],[5.31,.026,5.2],[7.1,.018,9.5]]
  return make(l,t=>{
   let y=noise()*.069*exp(-81*t)
   for(let [h,w,d] of modes)y+=w*sin(T*t*h*hz)*exp(-t*d*3.6/l)
   return y*K((l-t)*3)
  })
 }
 // A voiced source through three damped resonators. The crowd uses
 // loose vowel sounds. Only the hamster gets consonants.
 function voice(a,offset,l,pitch,vowels,gain,breath=0){
  let x=a.getChannelData(0),u=[0,0,0],v=[0,0,0],co=[0,0,0],si=[0,0,0],r=[85,120,195].map(b=>exp(-PI*b/rate)),
  phi=0,i=Math.round(offset*rate)
  for(let j=0;j<l*rate&&i<x.length;j++,i++){
   let p=j/(l*rate),t=j/rate,k=p*(pitch.length-1),m=floor(k),f=pitch[m]+(k-m)*(pitch[m+1]-pitch[m])
   phi=(phi+f/rate*(1+.016*sin(34*t)))%1
   let h=exp(-phi*17)-.059+breath*noise(),y=0
   for(let q=0;q<3;q++){
    if(!(j%24)){
     let w=T/rate*(vowels[0][q]*(1-p)+vowels[1][q]*p)
     co[q]=2*r[q]*cos(w);si[q]=sin(w)*(q==0?1:q==1?.66:.32)
    }
    let z=h+co[q]*u[q]-r[q]*r[q]*v[q]
    v[q]=u[q];u[q]=z;y+=si[q]*z
   }
   x[i]+=gain*y*K(t*60)*K((l-t)*32)
  }
 }
 let ah=[710,1230,2450],oh=[470,860,2120],ee=[370,2350,3030],mm=[310,1020,2180],
 greeting=es?make(1.24,t=>noise()*(.052*K((.12-t)*23)+.049*E((t-.25)*32)*K((.34-t)*31))):make(1.24,t=>noise()*(.03*E(t*20)*K((.13-t)*28)+.053*E((t-.18)*26)*K((.30-t)*32)))
 if(es){
  voice(greeting,.066,.118,[252,295],[mm,ee],.06)
  voice(greeting,.161,.109,[315,340],[ee,ee],.058)
  voice(greeting,.32,.143,[311,356,335],[ah,ah],.071)
  voice(greeting,.44,.127,[288,305],[mm,ee],.05)
  voice(greeting,.54,.129,[308,253],[oh,mm],.069)
  voice(greeting,.665,.115,[257,296],[mm,oh],.046)
  voice(greeting,.76,.197,[349,390,349],[oh,[467,1860,2590]],.065)
  voice(greeting,.963,.235,[297,231,251],[mm,oh],.066)
 }else{
 voice(greeting,.058,.155,[246,312,302],[[810,1590,2540],ah],.074,.028)
 voice(greeting,.264,.159,[330,368,320],[ee,[352,2060,2580]],.058)
 voice(greeting,.412,.105,[275,287],[mm,mm],.036)
 voice(greeting,.49,.245,[278,330,323],[oh,[340,760,2190]],.069)
 voice(greeting,.74,.445,[390,378,298,228,264],[ee,[495,1320,1570]],.069,.01)
 voice(greeting,.93,.29,[287,217,259],[mm,mm],.022)
 }
 yield
 let lo=0,air=()=>lo=.85*lo+.15*noise(),
 hum=make(4.6,t=>air()*.027),roar=make(3.45,t=>K(t*7)*K((3.45-t)/1.4)*(.136*air()+.028*noise()))
 for(let i=0;i<72;i++){
  if(i%3==0)yield
  let f=98+i*47%142
  voice(hum,(i*37%100)/25,.19+i%5*.089,[f,f*(1+noise()*.26),.89*f],[i%2?oh:mm,i%3?ah:ee],.0042,.07)
  voice(roar,.02+i%21*.052,.61+i%6*.25,[1.2*f,2.4*f,2.2*f,1.68*f],[i%2?ah:oh,i%3?ee:oh],.009,.09)
 }
 for(let i=0;i<9;i++)voice(roar,.12+i*.253,.54,[333,640,545,373],[oh,ee],.013)
 let counts=[]
 for(let i=0;i<4;i++){
  yield
  let a=newBuffer(rate,1.1)
  for(let j=0;j<13;j++){
   let f=128+(j*47+i*29)%143
   voice(a,.02+j*.024,.29+.09*(j%4),[f,.98*f,f*1.29,.96*f],[i%2?oh:ah,[ee,ah,oh,mm][i]],.012,.03)
  }
  counts.push(a)
 }
 yield
 let ding=bell(582,1.18),dong=bell(437,1.42)
 yield
 return {hum,roar,counts,greeting,low:bell(219,3.52),ding,dong,
 pop:make(.16,t=>.23*sin(T*(830*t-460*(1-exp(-43*t))/43))*exp(-31*t)),
 gulp:make(.36,t=>.15*sin(T*(t*173+1.6*sin(27*t)))*sin(t*19)**4*K((.34-t)*14))}
}
function orchestra(rate,gen=voices(rate)){
 let g
 do{g=gen.next()}while(!g.done)
 return g.value
}
// Prepare in small pieces before the first click, without opening an audio session.
let warming
function prepare(){
 if(band||!window.AudioBuffer)return
 warming??=voices(24000)
 let g
 try{g=warming.next()}catch{warming=null;return}
 if(g.done){band=g.value;warming=null}
 else setTimeout(prepare,0)
}
function instruments(){
 if(!band){band=orchestra(24000,warming||voices(24000));warming=null}
}
function bells(k,play,film){
 for(let i=0;i<4;i++){
  let s=film?.04+i*.43:-6+i*1.45
  play(k.ding,s,.55);play(k.dong,s+(film?.19:.41),.59)
 }
 for(let i=0;i<(film?5:12);i++){
  let s=film?cuts[i]:3*i
  play(k.low,s);play(k.counts[i%4],s+.18,.72+.04*i)
  if(film)play(k.pop,s+.32)
 }
}
function ending(k,play,s){
 play(k.gulp,s);play(k.greeting,s+.64);play(k.roar,s+1.43)
}
function sound(rate){
 let k=orchestra(rate),out=newBuffer(rate,14),y=out.getChannelData(0)
 function add(a,s,g=1){
  let x=a.getChannelData(0),j=Math.round(s*rate)
  for(let i=0;i<x.length&&j<y.length;i++,j++)y[j]+=g*x[i]
 }
 let x=k.hum.getChannelData(0)
 for(let i=0;i<rate*final;i++)y[i]=x[i%x.length]*K((final-i/rate)*5)
 bells(k,add,true);ending(k,add,final)
 for(let i=0;i<y.length;i++)y[i]=limit(y[i])*K((y.length-i)/(.18*rate))
 return out
}
window.GRAPES={seconds:14,draw:filmDraw,sound}

let ac,mix,band,crowd,muted=false,asked=false
let closeTimer,armed=false,retry=false
function quiet(failed=false){
 clearTimeout(closeTimer)
 G.close(ac);ac=mix=crowd=null;G.loud(false)
 armed=false;retry=failed
 button(V,muted?'poner sonido':retry?'reintentar sonido':'quitar sonido')
}
function wake(){
 if(muted||document.hidden||mode!='live')return
 if(armed&&ac?.state=='running')return
 if(ac||retry)quiet()
 try{
  if(asked)G.loud(true)
  const a=ac=new AudioContext()
  mix=a.createWaveShaper()
  mix.curve=Float32Array.from({length:4097},(_,i)=>limit(i/2048-1))
  mix.connect(a.destination)
  const fail=()=>{if(ac===a)quiet(mode=='live')}
  function ready(){
   if(ac!==a)return
   if(a.state!='running'){if(armed)fail();return}
   if(armed||mode!='live')return
   try{
    instruments()
    armed=true
    if(gift.reply)finaleAudio(a.currentTime-clock())
    else sync()
   }catch{fail()}
  }
  a.onstatechange=ready
  if(a.state=='running')ready()
  else{
   const s=a.createBufferSource()
   s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(a.destination);s.start()
   a.resume().then(ready,fail)
   setTimeout(()=>{if(!armed)fail()},900)
  }
 }catch{quiet(true)}
}
function play(a,when,g=1,loop=false){
 if(!ac||!mix)return
 let late=max(0,ac.currentTime-when)
 if(!loop&&late>=a.duration)return
 let s=ac.createBufferSource(),vol=ac.createGain()
 s.buffer=a;s.loop=loop;s.connect(vol);vol.gain.value=g;vol.connect(mix)
 s.start(max(when,ac.currentTime),late%a.duration)
 return vol.gain
}
function finaleAudio(z){
 if(!ac)return
 let s=z+finish
 if(crowd){
  crowd.setValueAtTime(1,max(ac.currentTime,s-.18))
  crowd.linearRampToValueAtTime(0,max(ac.currentTime,s))
 }
 ending(band,(a,t)=>play(a,t),s)
}
function sync(){
 if(!ac||mode!='live')return
 instruments()
 let z=ac.currentTime-clock()
 bells(band,(a,s,g)=>play(a,z+s,g),false)
 if(clock()<finish)crowd=play(band.hum,z-6,1,true)
 if(finish<Infinity)finaleAudio(z)
 for(let g of eats)if(g.hit>=clock())play(band.pop,z+g.hit)
}

const now=()=>performance.now()/1000,clock=()=>real?Date.now()/1000-real:now()-zero,
stroke=t=>min(12,max(0,floor(t/3)+1)),
by=name=>'de {name}'.replace('{name}',()=>'\u2068'+name+'\u2069')
function midnight(){
 let d=new Date()
 return d.getMonth()==11&&d.getDate()==31&&d.getHours()==23&&d.getMinutes()>=50?
 new Date(d.getFullYear()+1,0,1).getTime()/1000:0
}
const eaten=()=>order.map(i=>({i,start:-5,hit:-5,show:-5}))
let mode,zero,real,raf=0,drag,bounce,eats,finish,onTime,scored,lastBeat,note,until,lock
function say(s,announce=true){
 const how=announce?'polite':'off'
 if(Y.getAttribute('aria-live')!=how)Y.setAttribute('aria-live',how)
 if(Y.textContent!=s)Y.textContent=s
}
function button(a,s){if(a.textContent!=s)a.textContent=s}
function release(){lock?.release().catch(()=>{});lock=null}
async function awake(){
 if(!navigator.wakeLock||lock||mode!='live')return
 try{
  let a=await navigator.wakeLock.request('screen')
  if(mode=='live'&&!lock){lock=a;a.onrelease=()=>{if(lock===a)lock=null}}
  else a.release().catch(()=>{})
 }catch{}
}
function describe(full){
 C.setAttribute('aria-label',full?'un hámster con los dos cachetes llenos. fuegos artificiales sobre la plaza.':description)
}
function offer(){H.hidden=mode!='home'||!midnight()}
function reset(){
 cancelAnimationFrame(raf);quiet();release()
 drag=bounce=null;real=0;finish=Infinity;onTime=scored=lastBeat=0
 eats=gift.reply?eaten():[];until=-Infinity;note=''
 mode=gift.reply?'reply':'home';describe(gift.reply)
 M.hidden=false;again.hidden=true;read.hidden=!gift.reply;A.removeAttribute('aria-disabled')
 button(read,gift.reply?'letra grande':'deseos')
 button(A,gift.reply?'escuchar':'empezar')
 offer();render()
}
function start(deadline=0){
 mode='live';real=deadline;zero=now()+6
 if(gift.reply){
  zero=now();finish=0
  eats=eaten()
  onTime=gift.reply[0]
 }
 H.hidden=M.hidden=read.hidden=true
 again.hidden=false;button(again,'volver')
 awake();wake()
 render()
}
function size(){
 let width=min(1080,4*Math.ceil(C.getBoundingClientRect().width*min(2,max(1.5,devicePixelRatio||1))/4))
 if(width&&width!=C.width){C.width=width;C.height=width*1.25}
 render()
}
function paint(t,beat,pulse,u,hand,hint='',home=false){
 let ctx=C.getContext('2d')
 scene(ctx,C.width,C.height,gift,t,beat,pulse,eats,u,calm.matches,hand,hint,home)
}
function render(){
 cancelAnimationFrame(raf)
 clearTimeout(tickTimer)
 if(D.open||document.hidden)return
 const action=mode=='live'&&clock()>=-6&&eats.length<12?'pinch-zoom':'auto'
 if(C.style.touchAction!=action)C.style.touchAction=action
 if(mode=='home'){
  say([bad,gift.name&&by(gift.name),'una por campanada. toca una uva, arrástrala hasta mí o pulsa «comer una».'].filter(Boolean).join('\n'))
  return paint(-6,0,0,-100,null,'',true)
 }
 if(mode=='reply'){
  say(score(gift.reply[0])+'\n'+gift.reply[1])
  return paint(3,12,0,3,null)
 }
 let t=mode=='done'?finish+3:clock(),u=max(-100,t-finish),beat=gift.reply?12:stroke(t),hand=drag,hint=t<until?note:'',
 want=eats.find(g=>t>=g.show&&t<g.show+1.5)
 if(beat>lastBeat){
  if(!gift.reply&&!muted&&!calm.matches&&t<36)try{navigator.vibrate?.(24)}catch{}
  lastBeat=beat
 }
 if(bounce){
  let {i,x,y,start}=bounce,d=K((t-start)/.52),[a,b]=point(i)
  if(d==1)bounce=null
  else if(!calm.matches)hand={i,x:x+(a-x)*E(d),y:y+(b-y)*E(d)-38*sin(PI*d),back:true}
 }
 let dt=t<0?(t+6)%1.45:t-(beat-1)*3
 if(t<0&&dt>.41)dt-=.41
 if(u>=3){
  if(mode!='done')closeTimer=setTimeout(quiet,2100)
  mode='done';describe(true);M.hidden=false;read.hidden=false;A.removeAttribute('aria-disabled');release()
  button(A,gift.reply?'escuchar':'responder');button(again,'otra vez')
  say([score(onTime),gift.reply?.[1]].filter(Boolean).join('\n'))
  paint(finish+3,12,0,3,null)
  return
 }
 if(t< -6){
  let left=Math.ceil(-t)
  say('las doce en {time} · deja esto abierto'.replace('{time}',floor(left/60)+':'+String(left%60).padStart(2,'0')),false)
  button(A,'que suenen ya')
  paint(-6,0,0,-100,null,'',true)
 }else{
  if(eats.length==12){
   if(!A.hasAttribute('aria-disabled'))A.setAttribute('aria-disabled','true')
   button(A,u>=.64?hello:gift.reply?'escuchando…':'¡las doce!')
  }else button(A,'comer una')
  let s=hint||(want?gift.list[want.i]:u>=.64?hello:u>=0?'':t<0?'din don…':
   eats.length==12?'· · ·':t>=36?'el reloj te espera.':beat>eats.length?'campanada {n} · come una'.replace('{n}',beat):'espera la campanada')
  say(s,hint||want||t<0||beat>eats.length||u>=.64)
  paint(t,beat,K(1-2.35*dt),u,hand,hint)
 }
 if(t< -6.5){
  const next=min(-6.5,floor(t)+1)
  tickTimer=setTimeout(render,max(1,1000*(next-clock())))
 }else raf=requestAnimationFrame(render)
}
let tickTimer
function available(i){return !eats.some(g=>g.i==i)}
function take(i,from){
 if(mode!='live'||!available(i)||i==null||drag)return
 let t=clock(),b=stroke(t)
 if(t< -6)return
 wake()
 if(b<=eats.length){
  let [x,y]=from||point(i)
  bounce={i,x,y,start:t}
  note=b?'una por campanada':early;until=b?t+.65:min(0,t+1.6)
  if(b&&eats.at(-1)?.show+1.5>t)until=t
  return render()
 }
 until=t;bounce=null
 if(t<36&&scored!=b){scored=b;onTime++}
 let prev=eats.at(-1),start=max(t,prev?.hit??t),
 hit=start+(calm.matches?.04:from?.14:b>eats.length+1?.17:.28),
 show=max(hit,(prev?.show??-5)+1.5)
 eats.push({i,start,hit,show,from})
 if(armed)play(band.pop,ac.currentTime+hit-t)
 if(eats.length==12){
  finish=max(36,show+1.5)
  if(armed)finaleAudio(ac.currentTime-t)
 }
 render()
}
A.onclick=()=>{
 if(mode=='done'&&!gift.reply)return edit(true)
 if(mode=='live'){
  if(clock()< -6){reset();start()}
  else take(order.find(available))
 }else{if(mode=='done')reset();start()}
}
again.onclick=()=>{reset();A.focus({preventScroll:true})}
H.onclick=()=>{start(midnight());A.focus({preventScroll:true})}
V.onclick=()=>{
 muted=!retry&&!muted;asked=!muted
 quiet()
 if(!muted)wake()
}
read.onclick=()=>{
 G.bigger(gift.reply?score(gift.reply[0])+'\n'+gift.reply[1]:
 [gift.name&&by(gift.name),...eats.map(g=>gift.list[g.i])].filter(Boolean).join('\n'))
}
addEventListener('keydown',e=>{
 if((e.code!='Space'&&e.key!=' ')||G.reading()||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.target!=A&&e.target!=document.body&&e.target!=C)return
 e.preventDefault()
 if(!e.repeat)A.click()
})
function where(e){
 let r=C.getBoundingClientRect()
 return [360*(e.clientX-r.left)/r.width,450*(e.clientY-r.top)/r.height]
}
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button||mode!='live'||drag||clock()< -6)return
 let [x,y]=where(e),best=30,id
 for(let i=0;i<12;i++)if(available(i)){
  let [a,b]=point(i),d=hypot(a-x,b-y)
  if(d<best){best=d;id=i}
 }
 if(id==null)return
 C.setPointerCapture(e.pointerId);bounce=null
 drag={i:id,x,y,sx:x,sy:y,p:e.pointerId}
}
C.onpointermove=e=>{
 if(e.pointerId!=drag?.p)return
 let [x,y]=where(e)
 drag.x=x;drag.y=y
}
C.onpointerup=C.onlostpointercapture=C.onpointercancel=e=>{
 if(e.pointerId!=drag?.p)return
 let [x,y]=where(e),{i,sx,sy}=drag
 drag=null
 if(e.type!='pointerup')return
 if(hypot(sx-x,sy-y)<14)take(i)
 else if(y>331&&y<=450&&abs(x-180)<126)take(i,[x,min(y,437)])
 else bounce={i,x:max(0,min(360,x)),y:max(0,min(450,y)),start:clock()}
}

const fields=wishes.map((s,i)=>{
 let l=document.createElement('label'),num=document.createElement('span'),a=document.createElement('textarea');a.rows=1
 num.textContent=i+1;a.dir='auto';a.value=s;a.placeholder=s
 a.setAttribute('aria-label','deseo {n} de 12 · hasta 32 letras'.replace('{n}',i+1))
 l.append(num,a);$('#list').append(l)
 return a
})
function fitLines(){
 if(!D.open||back)return
 for(let a of fields)a.style.height='auto'
 let heights=fields.map(a=>min(a.scrollHeight,180))
 fields.forEach((a,i)=>a.style.height=heights[i]+'px')
}
const warning=document.createElement('small')
warning.id='warning'
function fresh(){
 warning.remove()
 D.querySelector('[aria-describedby="warning"]')?.removeAttribute('aria-describedby')
 file=null;B.hidden=true;I.textContent='';button(F,'en video')
 let changed=fields.filter((x,i)=>{
  const s=x.value.trim().replace(/\s+/gu,' ')
  return s&&s!=wishes[i]
 })
 fields.forEach(x=>x.parentNode.classList.toggle('changed',changed.includes(x)))
 if(!back&&changed.length>4)I.textContent='cambia hasta cuatro. borra una línea para que vuelva el deseo original.'
}
D.oninput=()=>{fresh();fitLines()}
addEventListener('resize',fitLines)
D.onchange=e=>{
 let i=fields.indexOf(e.target)
 if(i>=0&&!e.target.value.trim()){e.target.value=wishes[i];fresh();fitLines()}
}
function edit(reply){
 back=reply;quiet()
 $('section').hidden=reply;$('#reply').hidden=!reply
 button($('#title'),reply?'un deseo de vuelta':sub)
 if(reply)$('#reply p').textContent=score(onTime)
 fresh();D.showModal();fitLines();D.scrollTop=0
 if(!movie)import('/weightless/movie.js').then(async m=>{
  if((await m.canFilm({...options,sound:true})).ok)movie=m
 }).catch(()=>{})
}
G.fit(D)
const foot=D.querySelector('footer')
function room(){
 if(!D.open)return
 const h=foot.offsetHeight
 foot.style.position=h>D.clientHeight/3?'static':''
 const a=document.activeElement
 if(!D.contains(a)||!a.matches('textarea,input')||foot.contains(a))return
 const cover=a.getBoundingClientRect().bottom+8-foot.getBoundingClientRect().top
 if(cover>0)D.scrollTop+=cover
}
if(window.ResizeObserver){
 const watch=new ResizeObserver(room)
 watch.observe(foot);watch.observe(D)
}
D.addEventListener('focusin',()=>requestAnimationFrame(room))
D.addEventListener('input',()=>requestAnimationFrame(room))
M.onclick=()=>edit(false)
function stopFilm(){
 if(!clip)return
 const job=clip
 clip=null
 job.controller.abort()
 for(const x of [N,R,...fields,$('#send')])x.disabled=false
 button(F,'en video')
}
$('#back').onclick=()=>{stopFilm();D.close()}
D.oncancel=stopFilm
D.onclose=()=>{stopFilm();render()}
function draft(video=false){
 function fail(x,s){
  fresh()
  I.textContent=''
  warning.textContent=s
  ;(x.closest('label')||x).before(warning)
  x.setAttribute('aria-describedby','warning')
  x.focus();x.scrollIntoView({block:'center'})
 }
 let a=back?[onTime,R.value.trim()]:[N.value.trim()]
 if(back&&!word(a[1]))return fail(R,'un deseo de hasta 32 letras')
 if(!back){
  if(a[0]&&!word(a[0],24))return fail(N,'un nombre de hasta 24 letras')
  for(let [i,x] of fields.entries()){
   let s=x.value.trim().replace(/\s+/gu,' ')
   if(!s||s==wishes[i])continue
   if(a.length==9)return fail(x,'cambia hasta cuatro. borra una línea para que vuelva el deseo original.')
   if(!word(s))return fail(x,'hasta 32 letras por deseo')
   a.push(i,s)
  }
 }
 if(video||valid(a))return a
 I.textContent='un poco más corto para que quepa en el enlace, por favor.'
}
$('#send').onclick=()=>{
 let a=draft()
 if(a)G.send(location.origin+'/es/grapes/you/#'+G.write(a),{info:I,box:B})
}
const options={width:1080,height:1350,fps:30}
F.onclick=async()=>{
 if(clip)return stopFilm()
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files}))return await navigator.share({files})}
  catch(e){if(e.name=='AbortError')return}
  let a=document.createElement('a')
  a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  return
 }
 let value=draft(true)
 if(!value)return
 const job=clip=plate(value)
 job.controller=new AbortController()
 const {signal}=job.controller
 const progress=p=>{if(!signal.aborted)button(F,'cancelar · {n} %'.replace('{n}',Math.round(p*100)))}
 for(const x of [N,R,...fields,$('#send')])x.disabled=true
 progress(0);I.textContent='';B.hidden=true
 try{
  if(!movie){
   const m=await import('/weightless/movie.js')
   if(!(await m.canFilm({...options,sound:true})).ok)throw 0
   if(signal.aborted)return
   movie=m
   I.textContent='listo. toca «en video» otra vez.'
   return
  }
  let result=await movie.film({...options,seconds:14,sound:sound(48000),signal,
    draw:(ctx,t)=>{if(!signal.aborted)filmDraw(ctx,t,1080,1350)},onProgress:progress})
  if(signal.aborted)return
  file=new File([result.blob],'grapes.mp4',{type:'video/mp4'})
 }catch{
  if(!signal.aborted)I.textContent=valid(value)?'esta vez no hay video. prueba con el enlace.':'esta vez no hay video. y para el enlace, un poco más corto, por favor.'
 }finally{
  if(clip===job){stopFilm();if(file)button(F,'enviar o guardar')}
 }
}
G.nap(()=>{
 drag=bounce=null;cancelAnimationFrame(raf);clearTimeout(tickTimer);release();quiet()
},gap=>{
 if(mode=='live'){
  if(!real)zero+=gap
  awake();wake()
 }
 offer();render()
})
addEventListener('hashchange',()=>location.reload())
reset();size()
addEventListener('resize',size)
setTimeout(prepare,0)
setInterval(offer,1000)
document.fonts?.load('500 24px Jost').then(()=>{fitLines();render()},()=>{})
})()
