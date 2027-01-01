/* A shoe by the door on the night of January 5, when the three kings come on their camels: in Spain, Mexico, Argentina, Puerto Rico and a lot of other places. Whoever gets it puts out the shoe, strews the hay, pours the water and puts out the lamp, and then they’re supposed to be asleep. Holding a thumb on the picture keeps their eyes shut. Lifting it is peeking, and if they peek there’s a camel, much too big for the hallway, that has stopped chewing. In the morning there’s straw everywhere and something in the shoe, with a line from whoever sent it. Nobody can lose, and nothing on the page gives anything away to a seven-year-old: pointcast.xyz/shoe/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),G=GIFT,C=$('#hall'),D=$('dialog'),Y=$('#say'),
V=$('#sound'),M=$('#make'),F=$('#film'),I=$('#status'),B=$('#link'),
S=$('#shoe'),O=$('#thing'),L=$('#line'),A=$('#to'),Z=$('#from'),
calm=matchMedia('(prefers-reduced-motion: reduce)'),
{sin,cos,PI,min,max,abs,exp,floor}=Math,T=2*PI,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),
now=()=>performance.now()/1000,
shoes=['una bota de lluvia pequeña','un zapato de fútbol con el domingo pasado aún pegado','un zueco de enfermería','una pantufla que mordió el perro','un zapato de baile','una bota enorme'],
things=['una mandarina','una llave','un camello de hojalata','un caramelo duro','una piedra lisa','un boleto de autobús'],
ideas=['te guardé la mitad donde da el sol.','una llave de mi cocina, para cuando quieras.','a mí me puedes contar la versión larga.','para volver a casa a pie después del baile.','el gran día, llévate esto en el bolsillo.','la próxima, nos vamos en el autobús lento.','me gusta que estemos en el mismo año.','reconocería tus pasos en cualquier parte.','quien vea primero el mar tiene que gritar.','todavía nos falta terminar el fuerte.','ven a casa. tengo pan del bueno.','contigo dan ganas de guardar hasta un martes cualquiera.'],
peeks=['un camello enorme ha dejado de masticar. te mira fijamente.','el camello hace equilibrio con el tazón en la nariz.','el camello tiene la boca llena de abrigo.','una manga morada. cuatro anillos. una mano se detiene sobre tu zapato.','se levanta un dedo. shhh.'],
thanks=['el agua estaba buenísima.','ese bocado me lo guardaba para después.','me queda bien el tazón.','perdón por lo del abrigo.','no hicimos ni un ruido.','tú no oíste nada.'],
sample=[0,0,ideas[0],'jo','sam'],
ok=(s,n)=>typeof s=='string'&&s.length<=600&&s.trim()==s&&!/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n,
valid=a=>Array.isArray(a)&&a.length==5&&a.slice(0,2).every(x=>Number.isInteger(x)&&x>=0&&x<6)&&ok(a[2],60)&&a[2]&&ok(a[3],20)&&ok(a[4],20)&&G.write(a).length<=4096
let gift=sample
if(location.hash||location.pathname.includes('/you'))try{
 const a=G.read()
 if(!valid(a))throw 0
 gift=a
}catch{$('#bad').textContent="falta parte del enlace. igual hay regalo."}

const ink='#192139',honey='#ffbd52',ivory='#ffe9b6',red='#c94638',teal='#338c95',shade='#16143280'
let c
function at(x,y,r=0,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
function end(){c.restore()}
function path(f,d,w=0){
 const p=new Path2D('M'+d)
 if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function line(f,x,y,u,v,w=1){path(f,x+' '+y+'L'+u+' '+v,w)}
function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,T);c.fillStyle=f;c.fill()}
function grad(y,z,a,b){let g=c.createLinearGradient(0,y,0,z);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');oval(g,x,y,r)}
function star(x,y,s,f=ivory){at(x,y,0,s);path(f,'0 -1L.22 -.21L.8 0L.2 .2L0 1L-.2 .21L-.8 0L-.22 -.2Z');end()}
function text(s,x,y,n,w,f=ink){
 c.direction=G.way(s);c.font='500 '+n+'px Jost,system-ui,sans-serif';c.fillStyle=f;c.textAlign='center';c.fillText(s,x,y,w)
}
function boot(i){
 const fill=['#ffb52e','#245575','#82d1c6','#e78270','#ad2d4b','#8d4932'][i],
 h=[-80,-39,-28,-26,-23,-100][i],boot=i==0||i==5
 if(i==5)c.scale(1.28,1.12)
 const d=boot?'45 '+h+'L43 -16Q48 -4 37 -4H-42Q-58 -6 -48 -20Q-44 -28 -10 -31L-12 '+h+'Z':
 i==4?'46 -25Q40 -18 41 -1H33L30 -15Q12 -13 3 -3H-45Q-60 -12 -40 -19Q-9 -13 5 -12L26 -24Z':
 '43 '+h+'Q53 -4 39 -3H-45Q-56 -7 -48 -19Q-40 -26 -9 '+h+'Q22 -25 43 '+h+'Z'
 path(ink,d,4);path(grad(h,0,fill,i==0?'#e87819':fill),d)
 if(i!=4){
  path(ink,'-50 -8Q-9 -4 45 -9L44 -2Q-20 3 -49 -2Z')
  line(honey,-45,-8,41,-8,2)
 }
 if(boot){
  box(i?ink:red,-14,h,61,9);oval(ink,16,h,31,5)
  line('#fff3b173',-5,h+14,-4,-34,4)
  if(!i){oval(red,18,-47,13);star(18,-47,10)}
  else for(let k=0;k<7;k++){oval(honey,4,-83+9*k,3);line(ivory,4,-83+9*k,-12,-78+9*k,2)}
 }else{
  oval(ink,26,h+2,17,4)
  if(i==1){
   for(let k=0;k<4;k++){line(ivory,-23+k*8,-28-k*2,-15+k*8,-22-k*2,3);box('#714437',k*25-43,-3,8,6)}
   for(let k=0;k<23;k++)oval('#925538',k*17%85-43,-9-k*k%13,k%4+1)
  }
  if(i==2){for(let k=0;k<7;k++)oval(ink,k*7-35,-16-k%2*5,2);path(ivory,'11 -24Q23 -8 43 -25',4)}
  if(i==3){for(let k=0;k<10;k++)oval(ivory,8+k%4,k*2-27,4);path(ink,'-48 -29L-40 -16L-36 -24L-30 -18L-28 -32Z');path(ivory,'-36 -16l7 6m-1 -7l-5 7',1.6)}
  if(i==4){path(red,'-12 -14Q-32 -33 -11 -19Q6 -35 -5 -16Z');line('#ffc9bc',-26,-16,-20,-5,2)}
 }
 oval('#fff7db92',-33,i==4?-11:-18,9,2,-.2)
}
function prize(i){
 if(!i){
  oval(grad(-19,19,'#ffcc55','#eb5318'),0,0,21,19)
  oval('#fff5b4',-8,-10,5,2,-.5)
  path('#347749','0 -16Q3 -30 21 -24Q15 -14 0 -16')
  for(let j=0;j<12;j++)oval('#af431b80',j*7%24-11,3+j*j%11,.8)
 }else if(i==1){
  at(0,0,-.65);oval('#db871a',-15,0,12);oval(ivory,-15,0,8);oval('#9f6828',-15,0,5)
  box(honey,-6,-4,32,8);box('#e59326',12,0,5,11);box('#e59326',21,0,5,9);box(ivory,-6,-3,32,2);end()
 }else if(i==2){
  path(teal,'-24 17L-20 -5Q-12 -24 -4 -9Q6 -24 11 -8L16 -25H27L30 -19H22L17 2L21 18H13L7 5H-10L-16 18Z')
  oval(ink,21,-22,1.5);box(red,-13,-7,21,9);star(-2,-2,5);box(ink,-27,17,53,4)
 }else if(i==3){
  path(red,'-30 -14L0 0L30 -14V14L0 0L-30 14Z')
  oval('#f85550',0,0,16);path(ivory,'-13 5Q-6 -12 10 -11M-6 13Q-1 2 14 -3',4)
 }else if(i==4){
  oval(grad(-15,15,'#819aaa','#364860'),0,0,24,15,-.3)
  path(ivory,'-17 -7Q-13 2 1 13',2);oval('#fff8',4,-9,9,2,-.25)
 }else{
  box('#ffcc77',-33,-17,66,34);box(red,14,-17,4,34)
  box(ink,-25,-11,31,20);box(ivory,-22,-8,25,9)
  for(let x of [-19,0])oval(ink,x,9,4)
  star(25,0,6,red)
 }
}
function bowl(w){
 path('#1a4662','-44 0Q-36 45 28 31Q41 26 44 0')
 path(teal,'-43 2Q0 27 43 2L35 20Q0 38 -35 20Z')
 for(let i=-2;i<=2;i++)star(i*13,21-i*i,5)
 oval(ivory,0,0,45,13);oval('#244661',0,0,40,10)
 if(w){oval('#7ddce1',0,5-6*w,26+14*w,4+6*w);oval('#e2ffff',-10,4-6*w,14,1.5)}
}
function straw(x,y,r,l,k){
 at(x,y,r)
 path(['#fff0a4','#bb7029','#f5ac41','#ffcf66'][k%4],-l+' 0L0 -2L'+l+' 1',1.7)
 if(k%5==0)for(let j=0;j<5;j++)oval(honey,l-j*3,1+j%2*2-2,4,1.3,j%2?.5:-.5)
 end()
}
function hall(day,open,light){
 box(grad(0,250,day?'#779f9c':'#243852',day?'#eab779':'#654559'),0,0,360,260)
 for(let i=0;i<60;i++)star(i%10*40+12,12+floor(i/10)*34,4,'#ffe7ac39')
 box(ink,0,219,360,34);box('#aa6945',0,222,360,5)
 box('#13253b',67,0,226,255);box('#975346',71,0,217,253)
 box('#142b4c',78,0,203,250)
 if(open){
  for(let i=0;i<28;i++)star(85+i*83%185,i*47%211,1+i%4)
  path('#326477','262 0H281V250L262 239Z')
 }else{
  box(grad(0,250,day?'#4d8d91':'#213555',day?'#84b2a6':'#26556a'),80,0,199,249)
  for(let y of [-76,145])for(let x of [99,188]){
   box('#112b4580',x,y,72,85);box('#87c1b355',x,y+81,72,4)
   box('#112337',x+5,y+4,62,73);box(day?'#55908e':'#295569',x+9,y+9,54,67)
   path('#346579',x+9+' '+(y+10)+'l54 32V'+(y+9)+'Z')
  }
  for(let x of [92,175,266])line('#e0f4d428',x,0,x,241)
  box(ink,123,91,115,32);box('#ac6332',125,90,111,28);box(honey,127,90,107,4)
  box(day?'#fffad5':ink,134,99,93,11)
  for(let x of [130,231])oval(ivory,x,104,1.6)
  oval(ink,103,49,16,24);oval('#bb6b30',103,41,14);oval(honey,100,38,10);oval(ivory,96,35,4)
  oval(honey,103,62,2.8)
  box(day?ivory:'#ffa653',84,248,192,2)
 }
 box(grad(250,450,day?'#ffd892':'#a26052',day?'#ec996b':'#482943'),0,250,360,200)
 for(let i=0;i<4;i++){
  let y=[250,279,319,377,450][i],h=[29,40,58,73][i],w=h*1.5
  line(ink,0,y,360,y,2)
  for(let j=-5;j<=5;j++){
   at(180+w*j,y+h/2);c.scale(w/100,h/100)
   path('#242946','-45 -50L-55 50',2)
   path(day?'#be6653':'#743e49','-44 0L0 -43L44 0L0 43Z')
   for(let k=0;k<4;k++){oval(day?'#348287':'#294256',0,-19,10,18);c.rotate(PI/2)}
   oval('#ffcf80',0,0,7);end()
  }
 }
 if(day){
  path('#ffe38869','134 102H226L360 405L278 450Z')
  path('#fff8c16b','135 100H227L336 310L223 310Z')
  glow(179,104,92,'#fff5b6ed')
  for(let i=0;i<49;i++)oval(ivory,150+i*37%90+i*1.3,112+i*29%168,i%2+.35)
 }
 path('#362138','79 256H280L313 318H44Z')
 path('#a73d38','81 257H278L307 312H51Z')
 path('#ffc476','85 263H273L294 305H64Z',2)
 for(let i=0;i<32;i++)line('#ffcc7a90',55+i*8,313,53+i*8,322,2)
 for(let i=0;i<13;i++)star(78+i*17,298,4,honey)
 path('#511e38','292 0H360V205L302 207L287 195L303 26Z')
 path(grad(0,200,'#6f2845','#c9473d'),'309 0H360V185Q325 198 295 184Z')
 path('#832640','330 0L316 184L341 188Z')
 for(let y of [22,78,134])oval(honey,349,y,5)
 line(honey,300,176,356,181,2)
 line(ink,31,0,31,76,4);oval('#a86b3d',31,71,9)
 if(light)glow(34,104,149,'#ffb447ef')
 path(light?'#ffdc7b':'#885045','13 72H51L66 121Q35 132 0 121Z')
 path(light?'#fff4bf':'#ab6453','21 73L12 124L48 125L40 73Z')
 line('#e9b363',40,126,40,167,1.6);oval(honey,40,168,5,7)
 if(light)glow(32,123,61,'#ffeb9ccc')
}
function camel(k){
 at(173,136,k==1?.12:k==2?-.11:-.07)
 path('#97512e','-48 32Q-14 88 110 137L102 -167L55 -154L21 -11Z')
 path('#e19b52','-32 32Q14 105 88 116Q56 -11 98 -160L77 -165Z')
 path(red,'-7 69Q52 88 85 38L98 56Q65 111 16 91Z')
 for(let j=0;j<4;j++){oval(honey,31+j*19,94-j*j*2,7,10);oval(ink,31+j*19,100-j*j*2,2)}
 for(let i of [-1,1]){
  at(i*58,-56,i*.86)
  oval('#cb723a',0,-19,21,40);oval('#68323a',1,-23,11,26)
  end()
 }
 oval(grad(-92,61,'#ffce77','#ac552b'),0,-8,83,92)
 for(let j=-3;j<=3;j++)oval('#f6b965',j*9,-95+abs(j)*3,7,13,j*.2+.3)
 path('#e24b30','-71 -54Q0 -88 71 -54L61 -69Q0 -104 -62 -70Z')
 for(let j=-3;j<=3;j++)star(j*19,-78+j*j*1.5,6)
 for(let i of [-1,1]){
  at(37*i,-28,-i*.07)
  oval('#f6b273',0,4,26,25);oval(ink,0,0,22,24)
  oval('#fff6d5',0,2,21);oval('#533132',-2*i,2,16,19)
  oval('#180f25',-3*i,2,12,16);oval('white',-7,-6,5);oval(ivory,3,9,2)
  path('#532434','-16 -30Q0 -41 15 -31',4)
  for(let j=0;j<3;j++)line(ink,16*i,-10+j*4,i*(22+j*3),-21+j*5,2)
  end()
 }
 oval('#743935',0,49,64,46)
 oval('#e6a46c',0,63,46,29)
 for(let i of [-1,1]){
  oval('#ffcf96',i*26,34,47,40,i*.18)
  oval('#542735',i*19,20,13,6,-i*.42)
  for(let j=0;j<7;j++)oval('#aa603d',i*(34+j*9%24),34+j*13%21,1.3)
 }
 path('#522639','0 31V59Q-15 74 -43 66M0 59Q14 73 43 66',3)
 if(!k)for(let j=0;j<15;j++)straw(-39+j*2,79+j%4*3,-.7+j*.04,29+j%3*6,j)
 if(k==1){at(0,23,.06,1.34);bowl(0);end()}
 if(k==2){
  path('#a1363e','27 68Q92 84 141 -27L184 2Q100 125 27 72Z')
  path(honey,'38 73Q105 89 157 -15',3)
 }
 end()
}
function hand(q){
  at(324,242,-.2-q*.18)
  path('#762550','-89 -15L52 -45V49L-94 28Z')
  for(let j=0;j<4;j++)star(-36+j*23,0,8)
  box('#e89c37',-83,-20,34,52);box(ivory,-80,-20,5,52);box(ivory,-55,-20,4,52)
  at(-83,3,.28+1.01*q)
  oval('#b06240',-24,0,37,22)
  for(let j=0;j<4;j++){
   let y=-14+10*j,x=j==0?-93:-59+j*3
   line('#6c3436',-39,y+2,x,y+4,13);line('#d28a5c',-39,y,x,y+2,11)
   line(honey,-47,y-4,-47,y+5,5);oval(j%2?teal:red,-48,y,3)
  }
  line('#e39665',-12,12,-33,23,12);end();end()
}
function card(a,k){
 at(180,119,-.025)
 box(shade,-144,-87,294,183);box('#fff4d6',-147,-92,294,182)
 for(let y of [-80,78]){
  line('#c77a49',-133,y,133,y)
  for(let x of [-132,132])star(x,y,6,red)
 }
 text(a[3],0,-56,17,250,'#93372f')
 const rows=G.fold(a[2],21,3)
 rows.forEach((s,i)=>text(s,0,5+24*(i-(rows.length-1)/2),21,264))
 text(a[4]?'de {name}'.replace('{name}',()=>'\u2068'+a[4]+'\u2069'):'',0,65,16,254,'#93372f')
 end()
 box(ink,36,217,288,31);text(thanks[k+1],180,237,16,272,ivory)
}
function draw(ctx,a,{s=1,h=1,w=1,drag,caught=kLast,tilt=0,day=false,k=-1,q=0,light=false,dark=false,caption='',fade=1}={}){
 c=ctx;at(0,0,0,c.canvas.width/360);c.lineCap=c.lineJoin='round'
 if(dark){
  box('#100b10',0,0,360,450)
  if(caption){c.globalAlpha=fade;text(caption,180,205,18,302,ivory)}
  end();return
 }
 hall(day,k>=0,light)
 if(day){
  at(76,373,-.36)
  for(let i of [-1,1]){
   oval('#293c51a1',i*17,0,18,33,-i*.17);oval('#283a56b0',i*21,-32,11,7)
   oval('#fff1ac99',i*21,-8,3,9)
  }
  for(let i=0;i<8;i++)oval('#424361aa',i*19%76-38,31+i*17%28,1+i%4)
  end()
 }
 const bundle=!day&&k<0
 if(bundle&&h<1)oval(shade,180,397,51,13)
 for(let i=0;i<80;i++){
  const f=i/80,t=bundle?E((h-.71*f)/.29):1
  if(!bundle&&i%3)continue
  const x=bundle?44+i*43%118:10+i*47%337,y=bundle?308+i*23%61:271+i*23%170
  let u=182+(i%15-7)*3,v=373+i*9%32
  if(drag?.id==1&&t<1){u+=drag.x-180;v+=drag.y-379}
  straw(u+(x-u)*t,v+(y-v)*t-65*sin(PI*t),-.4+i%7*.09+t*(i*.75),19+i%17,i)
 }
 if(bundle&&!h)path(red,'165 350Q186 373 177 407',7)
 if(k!=1){
  at(292,364);oval(shade,0,32,49,12);bowl(day||k>0?0:w);end()
 }
 if(w>0&&w<1&&bundle){
  path('#b3faff','349 279Q292 285 292 365',5)
  path(teal,'322 269L363 238V290L344 284Z')
  for(let i=0;i<8;i++)oval(ivory,292+sin(i*8)*15,363-18*abs(sin(19*w+i)),2)
 }
 if(k>=0)camel(k)
 let x=69+s*111,y=394-s*88+(a[0]==5&&k>=0?30:0)
 if(bundle&&drop&&s<1){x=drop.x+(180-drop.x)*s;y=drop.y+(306-drop.y)*s}
 if(drag?.id==0){x=drag.x;y=drag.y+31}
 oval(shade,x,y,58,10)
 at(x-tilt*29,y+tilt*10,tilt*1.68,day?.95:.93);boot(a[0]);end()
 if(k>=3)hand(q)
 if(tilt>0){
  let t=E((tilt-.18)/.82),lift=[71,34,23,21,19,98][a[0]]
  if(t) {at(198+lift*(1-t)*.6+19*t,305-lift*(1-t)+99*t-29*sin(PI*t),t*T+.12,1.48*K(t*6));prize(a[1]);end()}
  if(tilt>.45){at(0,80*(1-E((tilt-.45)/.55)));c.globalAlpha=E((tilt-.45)/.55);card(a,caught);end()}
 }
 end()
}
// One mono track, also used for the film. Each jaw stroke has a dry
// crackle, a damp click and a much quieter grind on the way back.
let seed=41
const noise=()=>2*(seed=seed*16807%2147483647)/2147483647-1
function track(film=false){
 const r=24000,x=new Float32Array(r*(film?14:26))
 seed=61
 function put(s,len,fn){
  let j=Math.round(s*r),n=floor(len*r)
  for(let i=0;i<n&&j+i<x.length;i++)x[i+j]+=fn(i/r,i/n)*K(i/30)*K((n-i)/120)
 }
 function bell(s,f,v){
  for(let [h,g,d] of [[1,1,4],[2.03,.45,5],[2.71,.32,7],[4.17,.23,10]])
   put(s,1.55,t=>v*g*sin(T*t*f*h)*exp(-t*d))
 }
 function tap(s,f,v){put(s,.14,t=>v*(sin(T*f*t)+noise()*.6)*exp(-46*t))}
 function breath(s){
  let lo=0,m=0,p=0
  put(s,1.86,(t,u)=>{
   lo+=.12*(noise()-lo);m+=.035*(lo-m);p+=T*(107+20*sin(u*4)+4*sin(t*32))/r
   return sin(PI*u)**2*((lo-m)*.55+.038*sin(2*p)+.021*sin(3*p)+.017*sin(5*p))
  })
 }
 function chew(s){
  let m=0,z=0
  put(s,.43,(t,u)=>{
   m+=.31*(noise()-m);z+=.12*(m-z)
   return (m-z)*(.4+.22*sin(81*t))*sin(PI*u)**2
  })
  for(let j=0;j<29;j++){
   const f=940+570*noise(),v=.032+.026*noise()
   put(s+.04+.16*(1+noise()),.034,t=>v*(noise()+sin(T*t*f))*exp(-150*t))
  }
  put(s+.26,.125,t=>.138*sin(T*(610*t-1470*t*t))*exp(-26*t))
  tap(s+.36,337,.094)
 }
 if(film)tap(.65,670,.19)
 for(let i=0;i<9;i++)bell((film?.94:0)+i*(film?.23:.68),[1070,814,1310][i%3],.017+i*.009)
 breath(film?2.6:5.3)
 const door=film?3.65:7.32
 tap(door,1410,.21);tap(door+.12,512,.22);tap(door+.22,210,.15)
 if(film){
  chew(4.13);chew(7.27);chew(7.85);bell(8.45,814,.05);tap(9.55,316,.14)
  bell(10.6,1090,.06)
 }else{
  for(let s of [8.16,8.78,9.57,10.23,11.1,11.73,12.49,16.26,17.12,18.83])chew(s)
  breath(12.3);breath(19.6)
  for(let i=0;i<6;i++)put(13.8+i*.29,.18,t=>.074*sin(T*(350*t+2400*t*t))*exp(-22*t))
  bell(15.62,863,.092);tap(15.67,319,.14)
  tap(21.41,569,.15);tap(22,290,.12)
  for(let i=0;i<5;i++)bell(22.4+i*.58,i%2?814:1070,.068-.013*i)
 }
 for(let i=0;i<x.length;i++)x[i]=.41*Math.tanh(2.6*x[i])
 return x
}
let audio,bus,source,pcm,buffer,muted=false,retry=false,asked=false
function stop(){
 if(!source)return
 const {s,g}=source,t=audio.currentTime
 g.gain.setTargetAtTime(0,t,.006);s.stop(t+.03);source=null
}
function hush(failed=false){
 source=buffer=bus=null;G.close(audio);audio=null;G.loud(false)
 retry=failed;V.textContent=muted?'activar sonido':retry?'probar el sonido':'silenciar'
}
function play(){
 if(!audio||audio.state!='running'||phase!='night'||peek||source)return
 const a=audio,t=elapsed()
 if(t>=26)return
 if(!buffer){
  buffer=a.createBuffer(1,26*24000,24000)
  buffer.getChannelData(0).set(pcm??=track())
 }
 const s=a.createBufferSource(),g=a.createGain()
 s.buffer=buffer;s.connect(g);g.connect(bus);s.start(0,t);source={s,g}
}
function wake(){
 if(muted||document.hidden)return
 if(audio?.state=='running'){play();return}
 hush()
 try{
  if(asked)G.loud(true)
  const a=audio=new (window.AudioContext||window.webkitAudioContext)()
  bus=a.createWaveShaper();bus.curve=Float32Array.from({length:2049},(_,j)=>.46*Math.tanh(2.6*(j/1024-1)));bus.connect(a.destination)
  const fail=()=>{if(a===audio)hush(true)}
  let started=a.state=='running'
  a.onstatechange=()=>{
   if(a!==audio)return
   if(a.state=='running'){started=true;play()}
   else if(started||a.state=='closed'||a.state=='interrupted')fail()
  }
  if(started)return play()
  const s=a.createBufferSource();s.buffer=a.createBuffer(1,1,a.sampleRate);s.connect(bus);s.start()
  a.resume().then(()=>{if(a===audio)play()},fail)
  setTimeout(()=>{if(a.state!='running')fail()},900)
 }catch{hush(true)}
}
function fx(id){
 if(!audio||!['running','suspended'].includes(audio.state))return
 const r=24000,b=audio.createBuffer(1,14400,r),x=b.getChannelData(0)
 let low=0
 for(let i=0;i<x.length;i++){
  let t=i/r
  low+=.2*(noise()-low)
  x[i]=id==1?(noise()-low)*.052*sin(PI*t/.6)**2*(1+sin(134*t)):
   id==2?(low*.14+.04*sin(T*(490*t+330*t*t)))*sin(PI*t/.6):
   .16*(sin(T*t*(id==3?760:209))+low)*exp(-t*39)
 }
 let s=audio.createBufferSource();s.buffer=b;s.connect(bus);s.start()
}
const cues=[[0,'campanillas. muy lejos.'],[3.3,'un poco más cerca.'],[5.3,'algo muy grande toma aire.'],[7.3,'el pestillo.'],[8.2,'crac.'],[10.2,'crac. crac.'],[12.4,'una respiración larga.'],[13.8,'alguien está bebiendo.'],[15.6,'suena el tazón.'],[16.3,'otra vez masticando.'],[18.8,'¿eso fue un botón?'],[19.7,'un suspiro muy suave.'],[21.4,'otra vez el pestillo.'],[22.4,'las campanillas se alejan.'],[25,'silencio.']]
let phase,parts,anim,drag,drop,raf,peek,kLast,opened,night,deadline,tip,asleep=false
const nav=$('nav'),elapsed=()=>now()-night,ready=()=>parts.every(x=>x==1)
function say(s){if(Y.textContent!=s)Y.textContent=s}
function describe(s){
 if(C.getAttribute('aria-label')==s)return
 C.setAttribute('aria-label',s)
 $('#heard').textContent=phase=='night'&&!peek?s:''
}
function controls(){
 const focus=nav.contains(document.activeElement)
 nav.replaceChildren()
 function add(s,fn,gold=false){
  const b=document.createElement('button')
  b.type='button';b.textContent=s;b.onclick=fn
  if(gold)b.className='gold'
  nav.append(b)
 }
 M.hidden=phase!='set'
 C.style.touchAction=phase=='done'?'auto':'pinch-zoom'
 if(phase=='set'){
  describe('un pasillo azul. una lámpara, un tapete, heno, un tazón y {shoe}.'.replace('{shoe}',shoes[gift[0]]))
  if(ready()){
   say('todo listo. ahora haz como que duermes.')
   add('apagar la lámpara',lights)
  }else{
   say('el zapato en el tapete. heno y agua para los camellos. en el orden que quieras.')
   ;['mover zapato','esparcir el heno','echar agua'].forEach((s,i)=>{if(parts[i]<1)add(s,()=>job(i))})
  }
 }else if(phase=='night'){
  add('mantén los ojos cerrados',shut);add('mirar',look)
  eyes()
 }else if(phase=='day'){
  describe('ya es de día. el tazón está vacío. hay paja por todas partes y una huella enorme y mojada.')
  say('una huella enorme y mojada. hay algo en tu zapato.')
  add('inclina el zapato',turn)
 }else{
  describe(message())
  say('en tu zapato, {gift}. toca el papel para leerlo.'.replace('{gift}',things[gift[1]]))
  add('leer',read,true);add('haz uno',edit);add('otra vez',reset)
 }
 if(focus)nav.firstChild?.focus({preventScroll:true})
}
function read(){G.bigger(message())}
function message(){
 return [things[gift[1]],gift[3],gift[2],gift[4]&&'de {name}'.replace('{name}',()=>'\u2068'+gift[4]+'\u2069'),thanks[kLast+1]].filter(Boolean).join('\n')
}
function reset(){
 hush();phase='set';parts=[0,0,0];anim=[];drag=drop=null;peek=false;kLast=-1;tip=0
 controls();render()
}
function job(i){
 if(parts[i]==1||anim[i]!=null||drag?.id==i)return
 wake();fx(i);anim[i]=now()-parts[i]*.7;render()
}
function lights(){
 if(!ready())return
 wake();fx(3);phase='night';night=now();deadline=night+40;drag=null
 controls();play();render()
}
function eyes(){
 nav.firstChild.setAttribute('aria-pressed',String(!peek))
 nav.lastChild.setAttribute('aria-pressed',String(peek))
}
function shut(){
 if(peek){
  night+=now()-opened
  night=min(night,now()-[8.2,13.8,16.3,19.7,21.4][kLast])
  peek=false;eyes()
 }
 wake();render()
}
function look(){
 wake()
 if(peek)return
 stop();peek=true;opened=now();kLast=min(4,kLast+1);eyes();render()
}
function turn(){
 if(anim[3]!=null)return
 wake();fx(1);anim[3]=now()-tip*.96;render()
}
function render(){
 clearTimeout(raf)
 if(asleep||D.open)return
 let t=now(),run=false,opt={}
 if(phase=='set'){
  for(let i=0;i<3;i++)if(anim[i]!=null){
   parts[i]=calm.matches?1:K((t-anim[i])/.7)
   if(parts[i]==1){anim[i]=null;controls()}else run=true
  }
  if(!calm.matches&&drag?.id==2){parts[2]=min(.98,drag.base+(t-drag.time)*.9);run=true}
  opt={s:E(parts[0]),h:parts[1],w:parts[2],light:true,drag:calm.matches?null:drag}
 }else if(phase=='night'){
  if(peek&&t-opened>=5&&t<deadline)return shut()
  if(t>=deadline||!peek&&elapsed()>=26){
   hush();phase='day';drag=null;controls()
  }else{
   run=true
   if(peek){
    const q=kLast==4?1:kLast==3?(calm.matches?0:E((t-opened-.7)/.64)):0
    const s=peeks[q==1?4:kLast]
    describe(s);say(s);opt={k:kLast,q}
   }else{
    let i=cues.length-1
    while(i&&elapsed()<cues[i][0])i--
    describe(cues[i][1])
    say('deja el dedo en la imagen para dormir. levántalo para mirar.')
    opt={dark:true}
   }
  }
 }
 if(phase=='day'||phase=='done'){
  if(phase=='day'&&anim[3]!=null){
   tip=calm.matches?1:K((t-anim[3])/.96)
   if(tip==1){phase='done';controls()}else run=true
  }
  opt={day:true,tilt:tip}
 }
 draw(C.getContext('2d'),gift,opt)
 if(run){
  const still=phase=='night'&&(calm.matches||(peek?kLast!=3||t-opened>1.4:!opt.caption))
  raf=setTimeout(render,still?120:24)
 }
}
function xy(e){
 const r=C.getBoundingClientRect()
 return [360*(e.clientX-r.left)/r.width,450*(e.clientY-r.top)/r.height]
}
C.oncontextmenu=C.onselectstart=e=>e.preventDefault()
C.onpointerdown=e=>{
 if(e.button||!e.isPrimary||drag)return
 let [x,y]=xy(e),id=phase=='set'?(ready()?3:y<255?-1:x<126?0:x<239?1:2):4
 if(id<0||id<3&&(parts[id]==1||anim[id]!=null)||phase=='day'&&anim[3]!=null)return
 C.setPointerCapture(e.pointerId)
 drag={p:e.pointerId,id,x,y,sx:x,sy:y,base:parts[id]||0,time:now()}
 if(phase=='night')shut()
 else render()
}
C.onpointermove=e=>{
 if(e.pointerId!=drag?.p||calm.matches||phase=='night'||phase=='done')return
 let [x,y]=xy(e),d=drag
 if(d.id==1)parts[1]=min(.98,parts[1]+Math.hypot(x-d.x,y-d.y)/185)
 d.x=max(33,min(328,x));d.y=max(75,min(410,y))
 if(phase=='day'&&!calm.matches)tip=min(.96,Math.hypot(x-d.sx,y-d.sy)/112)
 render()
}
function letGo(){
 if(!drag)return
 const d=drag;drag=null
 if(C.hasPointerCapture?.(d.p))C.releasePointerCapture(d.p)
 if(d.id<3)parts[d.id]=d.base
 if(phase=='day')tip=0
 render()
}
addEventListener('blur',letGo)
C.onpointerup=C.onpointercancel=C.onlostpointercapture=e=>{
 if(e.pointerId!=drag?.p)return
 if(e.type!='pointerup')return letGo()
 const d=drag;drag=null
 if(phase=='set'){
  if(!d.id)drop={x:d.x,y:d.y+31}
  if(d.id==3)lights();else job(d.id)
 }
 else if(phase=='night')look()
 else if(phase=='day')turn()
 else read()
}
V.onclick=()=>{muted=!muted&&!retry;asked=!muted;hush();if(!muted&&phase!='done')wake();render()}
G.nap(()=>{
 asleep=true;clearTimeout(raf);hush()
 letGo()
},gap=>{
 asleep=false
 anim=anim.map(x=>x==null?x:x+gap)
 if(phase=='night'){night+=gap;deadline+=gap;opened+=gap;if(!peek)wake()}
 render()
})
addEventListener('hashchange',()=>location.reload())
for(const [sel,list] of [[S,shoes],[O,things]])list.forEach((s,i)=>sel.add(new Option(s,i)))
let idea=-1,movie,jobFilm,file
const options={width:1080,height:1350,fps:30}
const preview=$('#pair'),detail=document.createElement('div')
detail.setAttribute('aria-hidden','true')
preview.after(detail)
if(window.ResizeObserver)new ResizeObserver(pair).observe(S)
function pair(){
 c=preview.getContext('2d');c.clearRect(0,0,600,196);c.lineCap=c.lineJoin='round'
 detail.textContent=[S,O].map(el=>{
  const style=getComputedStyle(el),label=el.options[el.selectedIndex].text
  c.font=style.fontSize+' '+style.fontFamily
  return c.measureText(label).width>el.clientWidth-40?label:''
 }).filter(Boolean).join(' · ')
 at(148,172,0,1.4);boot(+S.value);end()
 at(442,100,-.12,2.2);prize(+O.value);end()
}
function fresh(){
 for(let x of [L,A,Z])x.setCustomValidity('')
 file=null;B.hidden=true;B.value='';I.textContent='';F.textContent='en video';pair()
}
async function prepare(){
 const m=await import('/weightless/movie.js')
 if(!(await m.canFilm({...options,sound:true})).ok)throw 0
 movie=m
}
function edit(){
 hush();drag=null;fresh();D.showModal();D.scrollTop=0
 if(!movie)prepare().catch(()=>{})
}
M.onclick=edit
G.fit(D)
D.oninput=fresh
$('#borrow').onclick=()=>{idea=(idea+1)%ideas.length;L.value=ideas[idea];fresh()}
$('#back').onclick=()=>D.close()
D.onclose=()=>{cancel();render()}
function draft(){
 let a=[+S.value,+O.value]
 for(let x of [L,A,Z]){
  let s=x.value.trim().replace(/\s+/gu,' '),n=x==L?60:20
  if(!ok(s,n)||x==L&&!s){
   x.focus();I.textContent=x==L?'una línea de hasta 60 letras':'un nombre de hasta 20 letras'
   x.setCustomValidity(I.textContent);x.reportValidity();return
  }
  a.push(s)
 }
 if(valid(a))return a
 I.textContent='un poco más corto para que quepa en el enlace, por favor.'
}
$('form').onsubmit=e=>{
 e.preventDefault()
 let a=draft()
 if(a)G.send(location.origin+'/es/shoe/you/#'+G.write(a),{info:I,box:B})
}
function cancel(){
 if(!jobFilm)return
 jobFilm.abort();jobFilm=null
 for(let x of [S,O,L,A,Z,$('#send'),$('#borrow')])x.disabled=false
 F.textContent=file?'enviar o guardar':'en video'
}
function frame(ctx,t,a){
 const caption=t<2.6?'las campanillas se acercan.':t<3.65?'alguien toma mucho aire.':t<4.13?'clic.':'crac.'
 draw(ctx,a,t<.65?{light:true}:t<4.75?{dark:true,caption}:t<7.25?{k:0}:t<8.9?{dark:true,caption:'crac. crac.'}:{day:true,tilt:K((t-9.55)/.96),caught:0})
}
F.onclick=async()=>{
 if(jobFilm)return cancel()
 if(file){
  const files=[file]
  try{if(navigator.canShare?.({files}))return await navigator.share({files})}
  catch(e){if(e.name=='AbortError')return}
  const a=document.createElement('a')
  a.download=file.name;a.href=URL.createObjectURL(file);a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 const a=draft()
 if(!a)return
 const j=jobFilm=new AbortController(),signal=j.signal
 for(let x of [S,O,L,A,Z,$('#send'),$('#borrow')])x.disabled=true
 I.textContent='';B.hidden=true
 const progress=p=>{if(!signal.aborted)F.textContent='cancelar · {n}%'.replace('{n}',Math.round(p*100))}
 progress(0)
 try{
  if(!movie)await prepare()
  if(signal.aborted)return
  const sound=new AudioBuffer({sampleRate:48000,length:14*48000}),out=sound.getChannelData(0),x=track(true)
  for(let i=0;i<x.length;i++){out[i*2]=x[i];out[i*2+1]=(x[i]+(x[i+1]||0))/2}
  const result=await movie.film({...options,seconds:14,signal,sound,onProgress:progress,draw:(ctx,t)=>frame(ctx,t,a)})
  if(!signal.aborted)file=new File([result.blob],'shoe.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='esta vez no hay video. prueba con el enlace.'}
 finally{if(jobFilm===j)cancel()}
}
window.SHOE={seconds:14,draw:(ctx,t)=>frame(ctx,t,gift),sound:()=>track(true)}
reset()
setTimeout(()=>{pcm??=track()},0)
document.fonts?.load('500 24px Jost').then(()=>{if(!jobFilm){pair();render()}},()=>{})
})()
