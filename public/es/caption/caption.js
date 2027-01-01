/* One drawing and nobody’s said anything yet: a heron and a man with a cake in an elevator, the moon at the dentist, a very small horse behind a very large desk. Whoever sends it can seal a line of their own inside, and it only turns over once the other one’s written theirs. Up to six people can add one, everybody gets one vote, and it can’t be for themselves. Sixteen drawings. The lines and the names are in the link, turned back to front so nobody reads ahead by accident, and nowhere else. It runs on trust: pointcast.xyz/caption/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=s=>document.querySelector(s),C=$('canvas'),G=GIFT,L=G.letters,{min,max,sin,cos,PI}=Math,K=x=>min(1,max(0,x)),ink='#232124',paper='#fff8e7'
let art=`una garza y un hombre con un pastel en un elevador|~1172Q40669171L8375L2076Z/0770V05L9206V71M0809L8910V70M4810V66M0863L8964M0571L9570!4307L4503L4707Z/1345V24H19V45ZM1528H17M1532H17M1536H17+1540H17V42H15Z/3048L3059L3370H39M3648L3458L3968L4569M3370L3072=2055Q20393436C483426303020Q32124316L4521C351837234431Q50423649L3150Z:1955Q22323839Q40441955Z/2251L3342M2452L3643M3119Q24162123!3218Q34124316L3417Z+4417L6223L4421Z.4018/4917L5516!6354L8050L7969L7170V58L6970H60Q60676566Z=6431Q60326051L8255L7935L7430Z=6529L6325L6024L6421C631277147623L7330L6933Z!6319C621279137625L7227L7021L6719Z.6522/6427L6726M6732L7036L7431M7536L7446L6044L6048L7651L7846=4741V34Q54316334V41Z+4737Q49415137Q54405637Q60406337V34H47Z/4442H66M5533V29M5445L5143H59+5528Q53275525Q57275528
una papa en una entrevista de trabajo|~0572L4569L9673L5676Z/0733L1357H39V54H14L1032ZM1558L1272M3558L3971=1347C084020272731Q38293841Q44532654Q14551347Z~1445Q18513750Q14601445/1742L1940M2434L2535M2148L1947M3046L3147M2836L3035.30393538!3342Q40393644H33Z+2450L2952L3249L3354L2952L2554Z@7226/7636L8043L6442M6141L5634=4443H93V48H44ZM4748V72H51V48M8648V72H90V48/4941L5839L6542M8240V33H89V42ZM8935Q95359039
dos muñecos de nieve en un sauna|~0864L9165L8775L0570/0707V65M2010V62M3306V59M4508V65M5909V65M7206V65M8609V65:0654L9255V61L0660Z/1261V71H16V61M7962V71H83V61=2555C095813322532C362651523855Z=1925C181141133925C374018361925Z+3625L4928L3629Z.3123352331393345/2541L1136L1232M1136L0837M3740L4545L5042M4545L5046M2930Q33333530=5155C425354505750C503867347350C975965555155Z=5434C552475237635C794750475434Z+5735L4437L5739Z.583263336547!5840Q62376341Z/7048L8032M7737L8536M2913C240933072903M6723C591771136509M3866Q16652269T5069M6270Q80668270
la luna en el dentista|~1273L8470L8675L1076/2913L5304L7809V22M3112L5407L7511V21:1919Q22083012Q36133423Z/2223L1927M2825V29!3659L4068L3271L6272L5468V57:0937Q12341741L3256H63L7666L7369L6161H27Z=4725C230604392751Q44595442Q25494725Z.3332/2927L3429M3734L4236L3837!3539L4540L3943Z=6329Q58315853L8654L8232L7628Z=6319Q64097616Q81217430L6731L6326L5926Z+6220Q62097212Q80117919ZM6227L7523L6931L6431Z.6523/6936L6346L5240M7339L6550L5143L5339M5441L4538=4538C403844334636Z
una mujer y un faro cenando|~0772L8969L9675L1877:1169L2225H34L4470Z=1669L2325H30L3769Z+2036L3433L3643L1846ZM1556L3952L4161L1365Z!1624H39V27H16ZM1715L2807L3915Z=2016H36V24H20Z+3118L9308L9230L3122Z/2516V23M2306L2203M0571L1365L2372L3668L5072@7835!7829Q86338851L8045Z!7237L7536L7438Z/8650L9243L8865H78L8273M7864L7372=4251Q55467451L7868Q61653868Z/4453L7254M4655L4464M6655L6962M5650V43H59V50M6649V45Q61406841Q71446645+5742Q53405836Q61415742
un caballo diminuto detrás de un escritorio enorme|~0473L9670L8975L1877/1235V09H43V33M1532V12H40V33M1727L2319L3226L3722!2733L2427L2234L2128Q27233428L3720L4119L4223L4626L4428L4026L3934L3634L3430L2931Z/2426Q17231830M3721L3718M4228L4630M3328L3534=0535L7534L8643H07ZM1043L7844V70L1172Z/1448H73V66H15ZM1952H68M2055H56M1537L2836L3240H16Z+5139V29H57V39Z/5430L5224M5531L6024@8528:7746L9445L9265H76Z/7965L7673M9165L9473
un oso devolviendo una tienda de campaña|~0571L9170L9376L1174:1070Q07601343Q11301922C101523082617Q37124024L4927Q51353835L4269L3371L2666L2272Z!4526Q52244930Z.3623!3931L4732Q42363931Z/2438L3145L4440M2751L3252L4347M2866L2959M1628L1438M1832L1737@7625=5243H94L9369H54Z/5648H91M8342V36H90V42+3542L5027L6932L7545L5548Z/5027L5646M4143L4933L5245M5535L6741M6033L7039M5028L5223M4233L6146
una ballena en la biblioteca|/0515L9313M0728H87M1016V27M1418V28M1816L2127M2616V28M2918V27M3115V27M3519V27M6214V27M6517V28M7015L6727M7414V27M8016V26M8417V27~0567Q54639569L4073L0971:1448Q01440334L1439L2230Q25411847C326428275733C793865714265Q19621448Z=3160Q48566851Q63743160Z/4358V64M4857V65M5456V64M5955V62M5132Q50174321M5132Q52125718.6044@8338!8634Q87279230Q97348938Z/7549L7740L7636M8147L7652+7254L9153L9266L7067Z/7155H89M8059H85
un fantasma en el control de seguridad del aeropuerto|~1173L9868L6476:2069V09H58L6166H53L5116H27L2869Z/0672L8668M1665V07H54L5809M3019V24M4922V26=1366C305923243923Q53215466Q47594467Q38603269Q28622468Q19631366Z.43314931/3541L4251M3242L3653M2758L3154!4637Q43334935Z@8026!6922L8620L8915L7416L7321Z=6944H95V67H69Z/7548H90M7552H92M7656H88+6434H69V56H64Z/6635V30M6136L5734M6140H57M6144L5847
un caracol en la línea de salida|/0770L9166M1276L8572M3961L5476M1063H53~0972L5468L5074L1274=0765Q34664048L3939Q51405061Q50700767Z:1152C093043274052C397010711152Z/2563C054634323551C356516552348Q28433051/4341L4130M4843L5131.41305131!4646L5045L4848Z@7722!6939L8641L8552L7051Z/7252L6968H63M8252L8666H80M7034L6130V22+6022L4517L6108ZM6918Q70128115L8319Z
un volcán y un pastel de cumpleaños|~0669L9565L7775L1673:0360L1748L3023L4624L5848L6559Z+2337L3022H45L5339L4434L4041L3632L3236L3129Z/1457L2349M2254L2846M3318Q23153109Q28033806C510062144514L4119.44444943!4748L5546Q51534748@8137=7433C643468247425C701684148423C951995338631L8535Z/7626L7731M8323V31M7153L6551M8751L8969H74L7354=5055H69V64H50Z+5056H69V59Q65576361Q60575660L5059Z/4865H72M6254V49M5855V50+6249Q59476245Q65486249
un pulpo y un director de orquesta|~0773L9265L8274/1050V70M5243V69M0669L1065L1469M4768L5265L5768=0247L2146L2049H02ZM4343L6139L6242L4446Z+2338C090257034438Q34502338Z.36284228/3533L4134M2236Q12401629L1020M2638Q13530738L0328M4338Q54395427L6222M3939Q49515749L6045M2840Q35532158M3639Q34504557:1553L4250L4463L1864ZM4354L5752V62L4665Z=2564C234845474663C457925782564Z/2965Q32563960M7147L5726@8027!7633L8331L9161L7652L7146Z!7429L7729L7631Z/7852L7268H67M8355L8568H80M7739L6934L6731
una pizza a domicilio en una isla desierta|/0455H93M0864L1965M1572H44M5873L8671M0377H12M8377H94~0760Q22424257L4763L1265Z/1456L2123L1756!2024Q12090225L1421L1024ZM2024Q24074018L3019L3321ZM2024Q06311239ZM2024Q32193434Z=3041L2856H42L3941Z=2840C202240204034L4336L4037Q40462840Z!2740Q24362527L2323L3025L3120L3525L4023L3929H30L3037L3435L4241L3347Z.3732/3547L4451L4947M2957L2762M3957L4261@7433+6230H82Q73206627L6629ZM4943H71V48H48Z/5146H66M7753L7957:4953L9554L8667H58Z/5457H91M8555L7370
una jirafa posando para un retrato|~0672L9369L7676L1274=1269L1449Q07362233L2711L2909L4215Q43243219L3044L2769H24L2348L1950L1670Z/1751L2170M2749L3268M1242L0654M2611L2306M3110L3205.230632053314!2714L2111L2317ZM3417L4217L3720Z:1639L2335L2243L1646ZM2629L2820L3124L3032ZM2438L2937L2745Z/4070L5617L7170M5617L5772=4023L7024L6955H41Z/4540L4931L4851L5452L5539M5846L6033L6251L6551M4453H68@8335+7332Q81219029L9033Z/7350L6536M7955L8070L7570M8856L9270H87
una paloma inaugurando una estatua|~0372L4368L9775L2276:1470V50H54L5570ZM1047H58V51H10Z/2356H45V65H23ZM2759H38M2762H41=2646L2730Q19282417L3018Q25073605Q44054212L4515L4116L3923Q50234537L5541L4846Z/2832L3724M3117L3519M3712L4011M4328L4139L4944+0945Q15311840Q23342745L4247H05Z/6469L7473M7070L7161M7960L8071L7672:6656Q70506644C551678237635Q75469554L8456Q79706656Z.6832!6433L5536L6537ZM6537L5840L6539Z/7349Q70578553L7747M6038L5440
un gato le enseña a un perro un cuadro de un pez|/0565L9366M0810H88V46H09ZM1113L8514V43H12Z~1214H85V42H12Z+1930Q36106127L7620L7236L6030Q43431930Z/3023Q37293135M4131L5026M4534L5330.2628=2172Q31662958L2455L2243L3049L3945L3853L4256L3860L4471Z/2370C047010551458Q17601564M3865L4462L5240M3453L3554M3958L4559M3859L4662!3860L4160L4062Z=6368Q56516853L7348C794190538559L9172H59Z!7350Q86438162Q73677350Z.6954/6563L7363M8566L9462!5953L6553L6258Z`.split('\n').map(x=>x.split('|'))
function panel(c,n,t){
let paths=[],red='#d74d32'
function pen(s){
for(let r of s.match(/[!+~:=.@/][^!+~:=.@/]+/g)){
let f=r[0],d=r.slice(1).replace(/\d\d/g,x=>+x+' '),a=d.trim().split(' ').map(Number)
if(f=='@'){
paths.push(a)
pen('=0005C-0906-0919-0622H10L0810L0405Z=0502C1000-01-09-05-04L-09-01L-0600L-0604Q-04080405Z!-07-04Q-02-1306-06L0502L0302L01-03Z.-04-01/-0603L-0202M0009L-0216L-1015M0312L0119L-0918')
paths.push([])
}else if(f=='.'){
for(let i=0;i<a.length;i+=2)paths.push(['!',new Path2D('M'+a[i]+' '+a[i+1]+'m-1 0a1 1 0 1 1 2 0a1 1 0 1 1 -2 0')])
}else paths.push([f,'M'+d])
}
}
pen(art[n][1])
let j=0,b=t*paths.filter(a=>typeof a[0]=="string").length
c.save();c.translate(14,18);c.scale(3.32,3.32)
c.lineJoin=c.lineCap='round'
for(let [f,p] of paths){
if(!f){c.restore();continue}
if(typeof f=='number'){c.save();c.translate(f,p);continue}
let u=K(b-j++)
if(!u)continue
let q=typeof p=='string'?new Path2D(p):p
if(f!='/'){
c.fillStyle=({'=':paper,'!':ink,'+':red,'~':'#726a602e',':':'#cbc8be'})[f]
c.globalAlpha=K(4*u-3);c.fill(q);c.globalAlpha=1
}
if(f=='~')continue
c.save()
if(u<1&&q!=p){
let d=document.createElementNS('http://www.w3.org/2000/svg','path')
d.setAttribute('d',p);c.setLineDash([u*d.getTotalLength(),999])
}
c.lineWidth=.54+.17*sin(j*5)
c.strokeStyle=ink;c.stroke(q)
c.translate(.24*sin(j),.3*cos(j));c.globalAlpha=.44;c.lineWidth=.3;c.stroke(q)
c.restore()
}
c.restore()
}
let n=1,a=[],me=-1,i=-1,file,movie,bad='',
F=$('form'),[W,N,S]=F.elements,H=$('#hint'),I=$('[role=status]'),B=$('#link'),V=$('#film'),R=$('section'),O=$('#open'),
rev=s=>[...s].reverse().join(''),flip=([x,y,v])=>[rev(x),rev(y),v],
pack=(r=a,k=n)=>G.write([k,...r.map(flip)]),
id=x=>x.trim().normalize().toLowerCase(),
ok=(s,m)=>typeof s=='string'&&s.trim()&&L(s).length<=m,
h=location.hash.slice(1)
try{
if(/^(1[0-6]|[1-9])$/.test(h))n=+h
else if(h||location.pathname.includes('/you')){
if(h.length>1600)throw 0
let [k,...r]=G.read()
if(!Number.isInteger(k)||!art[Math.abs(k)-1]||!r.length||r.length>6||k<0&&r.length>1||!r.every((b,j)=>Array.isArray(b)&&b.length==3&&typeof b[0]=='string'&&typeof b[1]=='string'&&ok(rev(b[0]),16)&&ok(rev(b[1]),90)&&Number.isInteger(b[2])&&b[2]>=-1&&b[2]<r.length&&b[2]!=j))throw 0
let t=r.map(flip)
if(new Set(t.map(b=>id(b[0]))).size<t.length||pack(t,k).length>1600)throw 0
n=Math.abs(k);a=t
if(k<0)i=0
}
}catch{bad="falta parte del enlace. igual hay regalo."}
function draw(c,t,w,h){
let z=min(w/360,h/450)
c.save();c.fillStyle=paper;c.fillRect(0,0,w,h)
c.translate(w/2-180*z,h/2-225*z);c.scale(z,z)
panel(c,n-1,K((t-.15)/4.22))
c.fillStyle=ink;c.textAlign='center'
if(i<0)c.fillRect(33,364,294,.6)
else{
let [x,y]=a[i],q=G.fold(y,25,4)
q[0]='“'+q[0];q[q.length-1]+='”'
c.globalAlpha=K((t-5.58)*6)
c.font='italic 23px Georgia,serif';c.direction=G.way(y)
q.forEach((s,j)=>c.fillText(s,180,349+27*(j-(q.length-1)/2),320))
c.globalAlpha=K((t-5.96)*4);c.font='16px Georgia,serif';c.direction=G.way(x)
c.fillText(x,180,421,270)
}
c.restore()
}
function sound(rate){
let b=new AudioBuffer({length:rate*9,sampleRate:rate}),x=b.getChannelData(0),r=83,y=0
for(let j=0;j<x.length;j++){
let t=j/rate,u=t-5.58,d=(r=r*16807%2147483647)/1073741824-1
y+=.31*(d-y)
if(t>.15&&t<4.37)x[j]=(d-y)*.13*K(2*sin(33*t+2*sin(9*t)))*(.6+.4*sin(127*t))*K((4.37-t)*14)
if(i>=0&&u>=0)x[j]=(.47*y+.21*sin(614*u))*Math.exp(-38*u)
}
return b
}
window.CAPTION={seconds:9,draw,sound}
function fresh(){
file=null;B.hidden=true;I.textContent='';V.textContent='en video'
}
function show(){
fresh()
document.title='un dibujo, dos versiones · '+n+' · pointcast'
C.setAttribute('aria-label',art[n-1][0])
draw(C.getContext('2d'),9,1080,1350)
F.hidden=me>=0
$('#send').hidden=V.hidden=$('#keep').hidden=me<0&&i<0&&!!a.length
W.hidden=a.length==6
let open=me<0&&i>=0
W.placeholder=open?'agrega tu frase':a.length?'escribe tu frase para leer la otra.':'tú pones la frase.'
N.autocomplete='off'
S.textContent=a.length?'dar la vuelta':'sellar la mía'
$('#edit').hidden=O.hidden=a.length!=1||me<0
H.textContent=bad||(me<0?a.length?(W.hidden?'ya hay seis.':'primero escribe la tuya.')+' ¿ya participaste? solo pon tu nombre.':'envíalo en blanco o con una frase sellada.':a.length==1?'«enviar» deja tu frase sellada. la imagen, el video y el enlace sin sello la muestran.':'toca una frase para guardarla o hacer un video con ella. con «enviar» se comparten todas las frases.')
R.replaceChildren()
if(open){
H.textContent='llegó sin sello. agrega la tuya si quieres.'
S.textContent='añadir el mío'
}
if(me<0&&!open)return
a.forEach(([x,y],j)=>{
let e=document.createElement('article'),b=document.createElement('button'),v=b.cloneNode()
b.dir='auto';b.textContent='“'+y+'”'
b.setAttribute('aria-pressed',i==j)
b.onclick=()=>{
if(i==j)return
R.children[i].firstChild.setAttribute('aria-pressed','false')
i=j;fresh();b.setAttribute('aria-pressed','true')
draw(C.getContext('2d'),9,1080,1350)
}
let l=a.filter(r=>r[2]==j).length
e.append(b,document.createElement('br'),x+(l?' · '+l+' voto'+(l==1?'':'s'):''))
if(me>=0&&j!=me&&a[me][2]<0){
v.textContent='votar';v.setAttribute('aria-label','votar por '+x)
v.onclick=()=>{a[me][2]=j;store();show();I.textContent='voto registrado. pásalo.'}
e.append(v)
}
R.append(e)
})
}
const url=s=>location.origin+'/es/caption/you/#'+s
function store(){history.replaceState(null,'',url(pack()))}
function enter(){
if(me>=0)return true
let x=N.value.trim(),y=W.hidden?'':W.value.trim().replace(/\s+/g,' '),j=a.findIndex(b=>id(b[0])==id(x))
if(j>=0&&y)return I.textContent='ese nombre ya está. agrega una inicial.',false
if(j<0){
if(a.length==6)return I.textContent='usa el nombre con el que firmaste.',false
if(!ok(x,16)||!ok(y,90)||x.length+y.length>1100)return I.textContent='un nombre de hasta 16 letras y una frase de hasta 90, por favor.',false
let r=[...a,[x,y,-1]]
if(pack(r).length>1600)return I.textContent='un poco más corto para que quepa en el enlace, por favor.',false
j=a.length;a=r;store()
}
document.activeElement?.blur()
bad='';me=i=j;show()
$('main').scrollIntoView({block:'start'})
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)[...R.children].forEach((b,j)=>{if(j!=me)b.animate([{transform:'rotateX(-90deg)'},{transform:'none'}],{duration:460,delay:j*65,fill:'backwards'})})
return true
}
F.onsubmit=e=>{e.preventDefault();enter()}
F.oninput=()=>{
fresh()
if(L(W.value).length>90||L(N.value).length>16)I.textContent='90 letras para la frase, 16 para tu nombre.'
}
$('#edit').onclick=()=>{
;[N.value,W.value]=a[0]
a=[];me=i=-1;history.replaceState(null,'','/caption/#'+n);show();W.focus()
}
$('#next').onclick=()=>{
if((W.value||N.value||a.length)&&!confirm('¿dejar este dibujo y empezar otro?'))return
location.href='/caption/#'+(n%16+1)
}
window.onhashchange=()=>location.reload()
function send(u){G.send(u,{info:I,box:B})}
$('#send').onclick=()=>{
if(me<0&&!W.value&&!N.value)return send(a.length?url(pack(a,i<0?n:-n)):location.origin+'/es/caption/#'+n)
if(enter())send(url(pack()))
}
O.onclick=()=>send(url(pack(a,-n)))
async function save(f){
let files=[f]
try{if(navigator.canShare?.({files}))return await navigator.share({files})}catch(e){if(e.name=='AbortError')return}
let b=document.createElement('a')
b.href=URL.createObjectURL(f);b.download=f.name;b.click();setTimeout(()=>URL.revokeObjectURL(b.href),60000)
}
$('#keep').onclick=()=>{
if(me<0&&(W.value||N.value)&&!enter())return
C.toBlob(b=>b?save(new File([b],'caption.png',{type:b.type})):I.textContent='reintentar')
}
let opt={width:1080,height:1350,fps:30}
import('/weightless/movie.js').then(async m=>{if((await m.canFilm({...opt,sound:true})).ok)movie=m.film}).catch(()=>{})
V.onclick=async()=>{
if(file)return save(file)
if(me<0&&(W.value||N.value)&&!enter())return
if(!movie)return I.textContent='prueba con el enlace.'
fresh();document.body.inert=true;V.textContent='0%'
try{
let r=await movie({...opt,seconds:9,sound:sound(48000),draw:(c,t)=>draw(c,t,1080,1350),onProgress:p=>V.textContent=Math.round(p*100)+'%'})
file=new File([r.blob],'caption.mp4',{type:'video/mp4'});V.textContent='enviar el video'
}catch{fresh();I.textContent='el enlace sigue funcionando.'}
finally{document.body.inert=false}
}
show()
})()
