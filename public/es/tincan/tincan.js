/* Can you hear me? Two tomato tins and a piece of string, with a real voice in the link: up to five seconds, squeezed small enough to be part of the address by a speech coder written for this. Nothing’s uploaded. They pull the string tight to hear it, and then it’s their turn. Whoever has the link can hear it, and it says so: pointcast.xyz/tincan/
 * By Astra (GPT-6.3), December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
/*as is*/'use strict'
const {PI,cos,sin,min,max,sqrt,abs,log2,round,floor,exp}=Math,TAU=2*PI
const clip=(x,a=0,b=1)=>max(a,min(x,b)),mix=(a,b,t)=>a+(b-a)*t
const vec=n=>new Float64Array(n),map=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const noise=()=>{let s=1943;return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/2147483648-1)}
// Anti-alias before decimation. The phases repeat every 80 output samples at 44.1 kHz.
function down(x,rate){
 const y=vec(min(40000,round(x.length*8000/rate))),h=Math.ceil(rate*.001),f=3650/rate
 const phases=new Map()
 for(let j=0;j<y.length;j++){
  const u=j*rate/8000,i=floor(u),p=round((u-i)*1024)
  if(!phases.has(p)){
   const a=map(2*h+1,k=>{
    const t=k-h-p/1024
    return (t?sin(TAU*f*t)/(PI*t):2*f)*(.5+.5*cos(PI*t/h))
   })
   const sum=a.reduce((v,w)=>v+w)
   phases.set(p,a.map(v=>v/sum))
  }
  const a=phases.get(p)
  for(let k=max(0,h-i);k<min(a.length,x.length-i+h);k++){
   const sample=x[i+k-h]
   if(Number.isFinite(sample))y[j]+=a[k]*sample
  }
 }
 return y
}
// Autocorrelation, order-ten Levinson recursion, then alternating roots of
// the symmetric and antisymmetric line spectrum polynomials on the unit circle.
const win=map(240,i=>.54-.46*cos(TAU*i/239))
function spectrum(x,i){
 const u=vec(240),a=vec(11),r=vec(11)
 for(let j=0;j<240;j++)u[j]=x[i+j-120]*win[j]
 for(let k=0;k<=10;k++){
  for(let j=k;j<u.length;j++)r[k]+=u[j]*u[j-k]
  r[k]*=exp(-.00038*k*k)
 }
 let err=r[0]*1.0001+1e-13
 a[0]=1
 for(let k=1;k<=10;k++){
  let q=0
  for(let j=0;j<k;j++)q-=a[j]*r[k-j]
  q=clip(q/err,-.998,.998)
  const b=a.slice()
  for(let j=1;j<=k;j++)a[j]+=q*b[k-j]
  err*=1-q*q
 }
 for(let j=1;j<=10;j++)a[j]*=.995**j
 function poly(f,k){
  let p=0
  for(let j=0;j<=10;j++)p+=a[j]*(k%2?sin:cos)((5.5-j)*PI*f/4000)
  return p
 }
 let lo=0,out=[]
 for(let k=0;k<10;k++){
  let hi=lo,sg=poly(lo,k)
  while(hi<4000&&sg*poly(hi,k)>0)hi+=32
  if(hi>=4032||lo>=4000)return mean
  hi=min(4000,hi)
  for(let j=0;j<7;j++){
   let m=(lo+hi)/2
   if(sg*poly(m,k)>0)lo=m;else hi=m
  }
  lo=(lo+hi)/2;out.push(lo)
 }
 return out
}
function lpc(f){
 function side(k){
  let p=[1,k?-1:1]
  for(let j=k;j<10;j+=2){
   const c=-2*cos(PI*f[j]/4000)
   p=map(p.length+2,i=>(p[i]||0)+c*(p[i-1]||0)+(p[i-2]||0))
  }
  return p
 }
 const a=side(0),b=side(1)
 return map(11,i=>(a[i]+b[i])*.5*.998**i)
}
// Five residual vector books, 16 entries each, trained on synthetic multilingual speech.
// The first row is the mean. No recordings or model files are fetched.
const book=[
[418,632,1029,1501,1819,2251,2630,2941,3299,3604],
[-84,-153,171,381,249,165,63,48,18,-48],
[-78,-126,-240,-396,207,78,-9,-6,-51,-33],
[-33,-66,51,-120,-120,15,-51,15,-6,-9],
[-84,-174,-327,387,474,234,141,93,3,51],
[174,219,204,39,69,78,3,12,15,-24],
[-54,-102,-201,159,171,33,24,-15,-15,27],
[0,249,339,270,237,96,-12,-12,18,-15],
[-75,-135,-192,-180,-204,-264,-153,-69,-27,18],
[-39,-90,105,120,63,78,3,9,30,0],
[126,129,15,-135,-210,-387,-84,18,-54,27],
[102,87,-9,-120,-216,-36,-9,-72,18,-51],
[-87,156,126,69,78,72,39,21,21,18],
[375,432,504,327,306,219,90,99,138,63],
[18,0,-42,27,-21,-135,-69,-81,-39,12],
[33,-30,-159,-336,-480,-360,249,129,78,57],
[-3,-72,-135,-357,-393,165,69,27,0,-15],
[81,78,54,48,9,45,12,15,-9,-9],
[-33,-81,-78,-57,-186,-48,-72,-105,27,-27],
[27,24,30,114,-27,-141,9,-66,36,48],
[-15,-33,-150,-165,39,-21,-57,-51,-84,-51],
[-114,138,57,-48,21,39,27,39,9,6],
[-21,-24,21,102,111,102,75,51,27,24],
[-159,-135,39,24,9,-69,-48,-42,-18,-15],
[0,3,-36,-147,174,117,54,42,-3,-18],
[6,24,204,3,-90,-81,-102,-33,-45,-27],
[51,54,-6,-96,-78,-51,-21,-21,-39,-9],
[-3,-9,-24,-24,-30,-108,156,72,60,63],
[-18,-57,-138,114,27,-3,18,-27,24,15],
[-6,-30,48,24,-36,57,-18,-3,42,-15],
[-12,-30,-60,-66,-78,135,96,63,48,12],
[12,24,0,33,144,-30,-99,-51,-105,-18],
[15,-12,-6,-33,-66,-147,-309,129,0,-33],
[-48,-48,-69,60,66,-21,78,51,42,45],
[-81,-111,-102,-201,-27,81,42,-9,27,18],
[-9,-21,-15,24,-45,-3,-96,96,0,-12],
[-3,-30,27,150,-21,60,-21,-21,-30,-60],
[-15,57,48,-57,-24,-96,-102,-39,-45,-54],
[-36,-21,-24,-39,-72,-27,57,-15,48,24],
[6,33,51,57,96,-30,6,12,-9,12],
[48,45,30,-48,-57,75,-42,-48,-66,-90],
[42,45,-78,-21,24,9,33,6,-3,12],
[-39,-12,-24,-6,63,90,-39,-9,-24,-45],
[42,57,27,51,-87,-45,57,21,24,27],
[12,3,-24,33,-21,-21,-45,-156,102,6],
[-12,-12,-39,9,0,-87,-12,-51,-159,63],
[54,-102,39,-6,3,-30,-6,-18,-12,-3],
[-9,-3,21,-102,39,-36,15,57,12,27],
[0,3,81,-3,-6,84,72,51,63,21],
[18,6,-75,-6,-33,9,21,39,48,36],
[-3,-6,36,54,-30,-78,-36,-30,18,27],
[57,48,15,-21,36,-15,54,-30,24,36],
[-39,-27,108,3,30,6,-9,-6,-33,-6],
[0,-30,-18,-45,39,57,51,12,-39,-30],
[-27,-57,24,18,-51,24,39,63,39,33],
[30,15,-33,48,-45,21,3,-42,-33,-96],
[30,12,9,0,15,27,-39,-39,-123,57],
[-15,-9,-30,12,102,-30,-72,-12,48,-9],
[-33,-45,-48,-18,-21,-24,-54,-54,-42,-66],
[30,21,21,-9,-6,24,-81,78,6,-33],
[-93,63,-3,24,-6,6,15,-15,-9,0],
[-9,-6,24,-39,-12,45,-18,-72,84,15],
[18,27,24,-81,-87,-21,30,15,-15,3],
[-9,-6,-18,-9,24,-90,36,36,-15,0],
[12,3,-9,69,48,48,45,21,33,27],
[-24,3,3,-21,-9,-48,-39,72,63,66],
[18,30,15,24,-72,18,9,21,30,15],
[-24,-21,-9,12,42,-39,9,-54,27,63],
[-15,-9,27,39,18,42,-57,-3,60,-6],
[-12,12,-39,9,21,-27,39,-39,-6,-102],
[27,33,24,57,30,-33,-24,9,-45,-24],
[72,-45,-6,3,12,3,-15,6,-6,-3],
[12,24,-45,-3,-18,-15,-66,-3,-33,-30],
[6,36,-3,-27,39,48,6,27,-3,21],
[3,0,27,0,12,-21,66,69,33,-33],
[18,-9,-27,-39,-24,-12,-6,-45,54,18],
[-30,-39,15,-3,-15,3,-33,27,-60,-21],
[-24,-24,-51,21,-18,78,9,24,-3,-12],
[-6,15,39,-63,18,-24,-21,-39,-15,-36],
[-12,-3,33,3,-18,36,57,-69,-9,-9],
[-3,-3,-6,6,-24,-15,63,0,-75,87]
],mean=book[0]
function spaced(a){
 a.sort((x,y)=>x-y)
 for(let i=0;i<10;i++)a[i]=clip(a[i],i?a[i-1]+60:65,3920-60*(9-i))
 return a
}
function predict(prev,i){
 return i%8?mean.map((x,j)=>mix(x,prev[j],.55)):mean.slice()
}
function quant(f,p){
 let beam=[{id:0,p}]
 const w=f.map((x,j)=>(1.75-.095*j)*(1+125/min(x-(f[j-1]||0),(f[j+1]||4000)-x)))
 for(let stage=1;stage<=65;stage+=16){
  const next=[]
  for(const b of beam)for(let k=0;k<16;k++){
   let d=0
   const v=book[stage+k]
   for(let j=0;j<10;j++)d+=w[j]*(b.p[j]+v[j]-f[j])**2
   next.push({d,id:b.id*16+k,b,v})
  }
  next.sort((a,b)=>a.d-b.d)
  beam=next.slice(0,8).map(({id,b,v})=>({id,p:b.p.map((x,j)=>x+v[j])}))
 }
 return {id:beam[0].id,p:spaced(beam[0].p)}
}
function bands(x){
 const a=vec(x.length),b=vec(x.length),c=vec(x.length)
 for(const [y,f] of [[a,.125],[b,.29]]){
  const fir=map(17,j=>j===8?2*f:sin(TAU*f*(j-8))/(PI*(j-8))*(.5-.5*cos(TAU*j/16)))
  for(let i=8;i<x.length-8;i++)for(let j=0;j<17;j++)y[i]+=x[i+j-8]*fir[j]
 }
 for(let i=0;i<x.length;i++){c[i]=x[i]-b[i];b[i]-=a[i]}
 return [a,b,c]
}
function corr(x,at,lag){
 let a=1e-10,b=a,c=0
 const n=160+max(0,48-lag),i=at-floor((n+lag)/2)
 for(let j=i;j<i+n;j++){
  let u=x[j],v=x[j+lag]
  a+=u*u;b+=v*v;c+=u*v
 }
 return c/sqrt(a*b)
}
// Local peaks in periodicity. A path across the utterance makes jumps of an octave costly.
function periods(x,z,n){
 let last=[{lag:0,cost:0}]
 for(let i=0;i<n;i++){
  const at=300+i*200,q=vec(153),list=[{lag:0,score:.37}]
  for(let j=11;j<=152;j++)q[j]=.68*corr(x,at,j)+.32*corr(z,at,j)
  for(let j=12;j<152;j++)if(q[j]>.22&&q[j]>q[j-1]&&q[j]>=q[j+1]){
   const d=(q[j-1]-q[j+1])/(2*(q[j-1]+q[j+1]-2*q[j]))
   list.push({lag:j+d,score:q[j]-.0016*j+.25*d*(q[j+1]-q[j-1])})
  }
  for(const a of list){
   a.cost=Infinity
   for(const b of last){
    let change=a.lag&&b.lag?min(.24,.52*abs(log2(a.lag/b.lag))):a.lag===b.lag?0:.075
    let c=b.cost+change-a.score
    if(c<a.cost){a.cost=c;a.prev=b}
   }
  }
  last=list
 }
 let a=last.sort((a,b)=>a.cost-b.cost)[0],lags=[]
 while(a.prev){lags.unshift(a.lag);a=a.prev}
 return lags
}
// Six JSON-safe ASCII characters carry 39 bits. No padding or second layer of base64.
const digits=map(94,i=>String.fromCharCode(i+33)).filter(v=>v!=='"'&&v!=='\\').join('')
const steps=[-22,-10,-5,-2,0,3,7,15]
const pitch=i=>54*2**((i-1)/36)
function encode(input){
 const n=Math.ceil(input.length/200),x=vec(n*200+400),z=vec(x.length)
 let u=0,v=0
 for(let i=0;i<input.length;i++){
  u+=.079*(input[i]-u);v+=.079*(input[i]-u-v)
  x[i+200]=input[i]-u-v
  z[i+200]=x[i+200]-.8*x[i+199]
 }
 const lags=periods(x,z,n),band=bands(z)
 const energy=map(2*n,i=>{
  let s=0
  for(let j=200+100*i;j<300+100*i;j++)s+=x[j]**2
  return 10*Math.log10(s/100+1e-14)
 })
 const ceiling=max(-53,...energy)
 let prev=mean,code=''
 for(let i=0;i<n;i++){
  const at=i*200+300,t=lags[i],p=t?clip(round(1+36*log2(8000/(54*t))),1,127):0
  let mask=0
  if(t)band.forEach((y,j)=>{
   const a=corr(y,at,floor(t)),b=corr(y,at,Math.ceil(t))
   const strength=mix(a,b,t%1)
   if(strength>.44)mask|=1<<j
   if(!j&&strength>.76)mask|=8
  })
  const a=energy[2*i],b=energy[2*i+1]
  const diff=steps.reduce((best,d,j)=>abs(b-a-d)<abs(b-a-steps[best])?j:best,4)
  const level=clip(round(31+(max(a,b)-ceiling)/1.9),0,31)
  const {p:f,id}=quant(spectrum(z,at),predict(prev,i))
  prev=f
  let bits=(((id*128+p)*16+mask)*32+level)*8+diff
  for(let k=0;k<6;k++){code+=digits[bits%92];bits=floor(bits/92)}
 }
 return code
}
function unpack(code){
 const frames=[]
 let f=mean
 for(let i=0;i<code.length;i+=6){
  let b=0
  for(let j=5;j>=0;j--){
   const d=digits.indexOf(code[i+j])
   if(d<0)throw 0
   b=b*92+d
  }
  if(b>=2**39)throw 0
  function get(m){const d=b%m;b=floor(b/m);return d}
  const diff=steps[get(8)],v=get(32),mask=get(16),p=get(128)
  f=predict(f,i/6)
  for(let j=0;j<5;j++){
   const a=book[1+j*16+((b>>(16-j*4))&15)]
   for(let k=0;k<10;k++)f[k]+=a[k]
  }
  spaced(f)
  const peak=v?10**((v-31)*.095):0
  frames.push({f,p:p?pitch(p):0,m:map(3,k=>!p?0:mask&(1<<k)?k===0&&mask&8?.997:.946:k===0?.60:.21),
   gains:[peak*10**(-max(diff,0)/20),peak*10**(min(diff,0)/20)]})
 }
 return frames
}
// Continuous phase and fractional glottal closures, mixed with a fresh breath in each band.
function voice(code,length){
 const frames=unpack(code),n=frames.length*200,air=vec(n+40),pulses=vec(n+40),rnd=noise()
 let phase=.63,jitter=0
 for(let i=0;i<n;i++){
  const j=floor((i-100)/200),a=frames[max(j,0)],b=frames[min(frames.length-1,j+1)]
  const hz=mix(a.p||b.p||130,b.p||a.p||130,(i-100)/200-j)*(1+jitter)
  air[i+20]=rnd()*1.732
  phase+=hz/8000
  if(phase>=1){
   phase--;jitter=.011*rnd()
   const d=phase*8000/hz
   for(let k=-8;k<=8;k++){
    const t=PI*(k+d)
    pulses[i+20+k]+=sqrt(8000/hz)*(t?sin(t)/t:1)*(.5+.5*cos(t/9))
   }
  }
 }
 const p=bands(pulses),h=bands(air),y=vec(n+10)
 let memory=0
 for(let i=0;i<n;i+=40){
  const x=(i-80)/200,j=floor(x),u=x-j
  const a=frames[max(0,j)],b=frames[min(j+1,frames.length-1)]
  const A=lpc(a.f.map((v,k)=>mix(v,b.f[k],u)))
  for(let r=i;r<i+40;r++){
   let v=0
   for(let k=0;k<3;k++){
    const m=mix(a.m[k],b.m[k],clip(u+(r-i-20)/200))
    v+=p[k][r+20]*m+h[k][r+20]*sqrt(1-m*m)
   }
   for(let k=1;k<=10;k++)v-=A[k]*y[10+r-k]
   y[r+10]=clip(v,-1000,1000)
  }
 }
 const gains=frames.flatMap(f=>f.gains)
 for(let i=10;i<y.length;i++){memory=y[i]+.8*memory;y[i]=memory}
 const scale=gains.map((v,i)=>{
  let sum=1e-5
  for(let j=i*100+10;j<i*100+110;j++)sum+=y[j]**2
  return v/sqrt(sum/100)
 })
 const out=vec(length)
 for(let i=0;i<out.length;i++){
  const t=(i-50)/100,j=floor(t)
  out[i]=y[10+i]*mix(scale[max(0,j)],scale[min(j+1,scale.length-1)],t-j)
 }
 return out
}
function tin(x){
 const y=new Float32Array(x.length+720)
 let a=0,b=0,c=0,d=0,hp=0,lo=0
 for(let i=0;i<y.length;i++){
  const z=x[i]||0
  hp+=.156*(z-hp);lo+=.89*(z-hp-lo)
  const r=lo+1.647*a-.925*b,s=lo+.772*c-.881*d
  b=a;a=r;d=c;c=s
  const v=lo+.037*a+.042*c+.15*(y[i-49]||0)-.108*(y[i-101]||0)
  y[i]=.94*Math.tanh(.52*v)*clip(i/28)*clip((y.length-i)/150)
 }
 return y
}
// The same file serves the worklet and a disposable encoder worker.
if(typeof registerProcessor==='function'&&typeof AudioWorkletProcessor!=='undefined'){
 registerProcessor('cotton',class extends AudioWorkletProcessor{
  process(inputs){
   const x=inputs[0][0]
   if(x)this.port.postMessage(x)
   return true
  }
 })
 return
}
if(typeof document==='undefined'){
 self.onmessage=({data:{x,rate}})=>{
  let y
  try{
   y=down(x,rate)
   self.postMessage([encode(y),y.length])
  }finally{x.fill(0);y?.fill(0);self.close()}
 }
 return
}
const G=GIFT,$=s=>document.querySelector(s),C=$('#art'),D=$('#tin'),F=$('#film'),T=$('#tape')
const home=+(/^es\b/i.test(document.documentElement.lang)||location.pathname.startsWith('/es/'))
const table=`
title|can you hear me?|¿me oyes?
home|pointcast|pointcast
lang|español|English
demo|can you hear me? it works!|¿me oyes? ¡soy yo!
art|two tin cans and a string.|dos latas y un hilo.
slack|two open tomato cans in two windows. the string hangs in a loop.|dos latas de tomate en dos ventanas. el hilo cuelga entre las dos.
tight|the string is tight.|el hilo está tenso.
solo|a dented tin can with a knot in the bottom.|una lata abollada con un nudo en el fondo.
hint|slide the can to the right and hold, or tap below.|desliza la lata a la derecha y no la sueltes, o toca el botón.
pull|pull the string|tira del hilo
drop|stop|parar
start|make your own|haz el tuyo
reply|your end of the string|tu lado del hilo
return|back to the other end|volver al otro lado
before|the other end · {tape}|al otro lado · {tape}
record|hold the can to talk, or tap “record”. up to five seconds.|mantén el dedo en la lata para hablar o toca «grabar». hasta cinco segundos.
hold|hold to talk, or activate to start and stop recording|mantén el dedo para hablar o activa la lata para grabar y parar
tap|record|grabar
stop|stop recording|parar grabación
cancel|cancel|cancelar
pending|opening the microphone…|abriendo el micrófono…
live|recording. let go to stop.|grabando. suelta para terminar.
liveTap|recording. tap again to stop.|grabando. vuelve a tocar para terminar.
packing|threading the string…|pasando el hilo…
wait|tap “record”. wait for “recording” before you speak.|toca «grabar». espera a que salga «grabando» para hablar.
nomike|no microphone this time. check microphone access in your browser, or just write on the tape.|no se abrió el micrófono. revisa el permiso en tu navegador o escribe en la cinta.
none|that didn’t record. you can try again.|no se grabó. puedes volver a probar.
knock|send some knocks|dar golpecitos
knocking|tap the can. your first knock starts the five seconds.|toca la lata. los cinco segundos empiezan con el primer toque.
hit|knock on the can|toca la lata
hum|play a tune|tocar una melodía
humming|tap high or low on the can. hold for a longer note.|toca la lata arriba o abajo. deja el dedo para alargar la nota.
tone|add a hummed note|toca una nota
finish|that’s it|listo
again|try again|otra vez
use|use this sound|usar este audio
change|change the tape|editar cinta
write|for reading without sound · up to 60 letters on the tape|para leer sin sonido · hasta 60 letras en la cinta
plain|just the voice and the tape|solo la voz y la cinta
silent|just the tape|solo la cinta
spoken|voice only · {time} s|solo voz · {time} s
beats|knocks · {n}|toques · {n}
notes|hummed notes · {n}|notas tarareadas · {n}
written|a note on the tape.|una nota en la cinta.
read|read the tape in large letters|leer la cinta en letra grande
big|in large letters|en letra grande
close|close|salir
long|up to 60 letters on the tape.|en la cinta caben hasta 60 letras.
need|write something on the tape first.|escribe algo en la cinta.
short|that won’t fit in the link. try a shorter note.|no cabe en el enlace. prueba con una nota más corta.
play|the string is tight. let go to stop.|el hilo está tenso. suelta para parar.
latched|tap “stop” to let go.|toca «parar» para soltar el hilo.
end|pull again to hear it from the start.|vuelve a tirar para oírlo desde el principio.
sound|no sound? pull the string again.|¿no se oye? vuelve a tirar del hilo.
privacy|your voice is in the link. anyone with it can hear you and read the tape.|tu voz va en el enlace. quien lo tenga puede oírte y leer la cinta.
other|anyone with the link can hear this and read the tape.|quien tenga el enlace puede oír esto y leer la cinta.
writtenPrivacy|anyone with the link can read the tape.|quien tenga el enlace puede leer la cinta.
safe|if you’re not safe, there’s help here.|si no estás a salvo, aquí hay ayuda.
lost|this link is damaged. what you’ll hear is an example.|el enlace está dañado. lo que vas a oír es un ejemplo.
cut|the end is missing. here’s what arrived. it may sound different.|falta el final. esto es lo que llegó. puede sonar distinto.
send|send it|enviar
film|as a video|en video
percent|cancel · {n}%|parar · {n}%
save|send or save|compartir
fail|the video didn’t work. you can still send the link.|no salió el video. puedes enviar el enlace.
load|the video is getting ready. tap again in a moment.|el video se está preparando. vuelve a tocar en un momento.
download|nothing saved? try opening this page in your browser.|¿no se guardó? abre la página en tu navegador.
mp4|tin-cans.mp4|latas.mp4
webm|tin-cans.webm|latas.webm
copy|copy link|copiar
copy2|copy the link|copiar enlace
show|show the link|ver enlace
copied|link copied |enlace copiado 
hand|use copy or press and hold|toca copiar o mantén el dedo encima
link|the link. use copy, or press and hold|el enlace. toca copiar o mantén el dedo encima
`.slice(1,-1).split('\n').map(s=>s.split('|')),dict=new Map(table.map(([k,a,b])=>[k,[a,b]]))
let lang=home
const tr=(l,k,v={})=>dict.get(k)[l].replace(/\{(\w+)\}/g,(_,p)=>v[p])
const L=(k,v)=>tr(lang,k,v),now=()=>performance.now()/1000
const set=(s,t)=>{const a=$(s);if(a.textContent!==t)a.textContent=t}
const visible=(s,v)=>$(s).hidden=!v
const plain=s=>s.normalize('NFD').toLowerCase().replace(/[\p{M}’']/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function unsafe(s){
 const t=plain(s.replace(/\p{Cf}/gu,'')).replace(/\bno estoy segur[oa] (?:de|si|que)\b/g,' ')
 if(/\b(?:ya no (?:puedo|aguanto|doy|soporto)|no (?:puedo|aguanto|doy|soporto) (?:ya )?(?:mas|con esto|seguir asi)|no (?:me )?(?:quiero|kiero|qro|puedo) (?:volver|regresar|ir a casa|estar aqui|seguir viviendo)|no me (?:deja\w*|permite\w*) (?:salir|ir|irme|volver|escapar)|me (?:encerro|tiene encerrad[oa]|pego|golpe\w*|lastim\w*|amenazo|volvio a pegar|va a matar|quiero morir)|hacerme dano|quitarme la vida|no se si estoy a salvo)\b/.test(t))return true
 if(/\b(?:(?:won ?t|wouldn ?t|doesn ?t|don ?t|will not|does not|will never) let me (?:go|out|leave|escape)|(?:can ?t|cannot) (?:do this|go on|keep doing this|take (?:it|this) any ?more|leave|stay safe|go back)|(?:don ?t|do not) (?:feel safe|want to (?:be here|go back|go home|live))|i need help|im scared of|afraid to go back|nobody would (?:even )?notice|hitting me|he hurt me|she hurt me)\b/.test(t))return true
 return /\b(?:not safe|unsafe|dont feel safe|isnt safe|in (?:immediate )?danger|cant go home|wont let me leave|afraid to go home|scared to go home|hurting me|hits me|hit me|abusing me|threatening me|being followed|being abused|hurt myself|kill myself|suicid\w*|want to die|end my life|dont want to live|help me (?:now|please)|please help me|i need help now|im being hurt|in trouble at home|cant keep myself safe|no (?:estoy|estamos|me siento) (?:a salvo|segur[oa]s?)|en peligro|tengo miedo|me (?:esta )?(?:pega|pegan|golpea|pegando|hace dano|amenaza|amenazando|quiere matar)|no puedo volver a casa|no me dejan salir|no quiero vivir|quiero (?:morir|morirme|matarme|hacerme dano)|socorro|auxilio|ayudame por favor|corro peligro|me estan pegando|necesito ayuda ya)\b/.test(t)||/🆘|خطر على حياتي|لست بأمان|죽고 싶|살려줘|위험해/u.test(s)
}
function gentle(s){
 const t=plain(s.replace(/\bi[’']ll\b/gi,'i will')).replace(/\b(?:dying to see|to die for|death by chocolate|me muero de ganas|pan de muerto|de muerte de risa)\b/g,' ')
 return unsafe(s)||/\b(?:scan|scans|mri|biops\w*|test results|results came back|analisis|resonancia|tomografia|tac|ecografia|ultrasonido|escaner|estudios|resultados|bad news|its bad|not good news|so sorry|sorry for|sorry about|sorry to (?:hear|tell)|no words|we lost|ive lost|i lost|passed away|died|dying|death|dead|gone|loss|condolences|funeral|memorial|wake service|the wake|grie[fv]\w*|mourning|hospice|hospital\w*|ill|illness|sick|not well|get well|accident|surgery|icu|chemo\w*|cancer|diagnos\w*|emergency|miscarriage|laid off|lost my job|fired|divorce|broke up|(?:hard|bad|rough|difficult) week|(?:terrible|sad|awful) news|not going to make it|no longer with us|didnt make it|isnt coming back|malas? noticias?|noticias? (?:malas?|terribles?)|lo siento|pesame|sin palabras|perdida|perdi a|perdimos a|se (?:nos )?fue|fallec\w*|murio|muerte|muert[oa]|agoniz\w*|luto|duelo|velatorio|velorio|entierro|tanatorio|enferm\w*|urgencias|uci|operacion|cirugia|quimio\w*|accidente|que te mejores|me despidieron|divorcio|no lo logro|esta grave|ingresad[oa]|semana (?:dificil|dura)|no sobrevivio|mala semana|nos dejo|no va a volver)\b/.test(t)||/🕯|⚰|💔|🏥|جنازة|وفاة|병원|장례/u.test(s)
}
const clean=s=>s.normalize().replace(/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u206f\ufeff\ud800-\udfff]/gu,' ').trim().replace(/\s+/gu,' ')
const legible=s=>/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}\u2800]/u.test(s)
const tapeText=()=>{
 const s=clean(T.value.slice(0,3001))
 return legible(s)?s:''
}
// 0 voice, 1 knocks, 2 hummed notes, 3 tape. Older links may have an echo.
function percussion(kind,events,len){
 const x=vec(len),r=noise()
 for(const [ms,d,key] of events){
  const start=8*ms,n=d*8
  for(let j=0;j<n&&j+start<len;j++){
   const t=j/8000
   if(kind===1){
    const f=TAU*(490+key*9)*t
    x[start+j]+=(1.4*sin(f)+.89*sin(2.72*f)+.34*sin(3.81*f))*exp(-26*t)+r()*1.3*exp(-140*t)
   }else{
    const f=TAU*(164.81*2**(key/12)*t+.039*sin(TAU*5*t))
    x[start+j]+=1.23*(sin(f)+.31*sin(f*2)+.1*sin(f*3)+r()*.014)*clip(j/250)*clip((n-j)/450)
   }
  }
 }
 return tin(x)
}
// For a very long label, try short backward copies of repeated characters.
// Offsets count Unicode scalars. A literal tilde is doubled.
function foldTape(s){
 const a=Array.from(s)
 let out=''
 for(let i=0;i<a.length;){
  let best=0,offset=0
  for(let d=1;d<=min(i,91);d++){
   let n=0
   while(i+n<a.length&&a[i+n]===a[i+n-d]&&n<92)n++
   if(n>best){best=n;offset=d}
  }
  // Nearby emoji can use a signed offset instead of another four-byte scalar.
  const delta=i?a[i].codePointAt(0)-a[i-1].codePointAt(0):1000
  if(best>=3||best===2&&a[i].length===2){
   out+='~'+digits[offset-1]+digits[best-1];i+=best
  }else if(a[i].length===2&&delta>=-46&&delta<46){
   out+='~ '+digits[delta+46];i++
  }else{out+=a[i]==='~'?'~~':a[i];i++}
 }
 return out
}
function unfoldTape(s){
 if(typeof s!=='string'||s.length>3000)throw 0
 const a=[],b=Array.from(s)
 for(let i=0;i<b.length;i++){
  if(b[i]!=='~')a.push(b[i])
  else if(b[++i]==='~')a.push('~')
  else if(b[i]===' '){
   const d=digits.indexOf(b[++i])
   if(i>=b.length||d<0||!a.length)throw 0
   const u=a[a.length-1].codePointAt(0)+d-46
   if(u<65536||u>1114111)throw 0
   a.push(String.fromCodePoint(u))
  }
  else{
   const d=digits.indexOf(b[i])+1,n=digits.indexOf(b[++i])+1
   if(i>=b.length||!d||d>a.length||!n||a.length+n>1500)throw 0
   for(let j=0;j<n;j++)a.push(a[a.length-d])
  }
  if(a.length>1500)throw 0
 }
 return a.join('')
}
// CRC-32 detects accidental edits. The link is still public to its holders.
function checksum(v){
 const fields=v.slice();fields[2]=0
 let c=-1
 for(const b of new TextEncoder().encode(JSON.stringify(fields))){
  c^=b
  for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)
 }
 return (c^-1)>>>0
}
function expand(v){
 if(v.length!==5||![3,4].includes(v[0]))throw 0
 const [version,n,crc,s,data]=v
 if(!Number.isInteger(n)||n<0||n>=40001*16||!Number.isInteger(crc)||crc<0||crc>4294967295)throw 0
 return [version-2,(n>>1)&1,(n>>2)&3,n>>4,s,'',!!(n&1),data]
}
function parse(v){
 if(!Array.isArray(v))throw 0
 if(v.length===5){
  const a=expand(v)
  if(v[2]!==checksum(v))throw 0
  v=a
 }
 if(v.length!==8)throw 0
 let [ver,l,k,len,tape,prev,q,data]=v
 if(ver===2){tape=unfoldTape(tape);prev=unfoldTape(prev);ver=1}
 if(ver!==1||![0,1].includes(l)||![0,1,2,3].includes(k)||!Number.isInteger(len)||len<0||len>40000||typeof q!=='boolean')throw 0
 for(const s of [tape,prev])if(typeof s!=='string'||s.length>1500||clean(s)!==s)throw 0
 if(G.letters(tape).length>60||G.letters(prev).length>12)throw 0
 q=q||gentle(tape)||gentle(prev)
 let pcm=null
 if(k===0){
  if(!len||typeof data!=='string'||data.length!==6*Math.ceil(len/200))throw 0
  pcm=voice(data,len)
  pcm=tin(pcm)
 }else if(k===3){
  if(!legible(tape)||len||data!=='')throw 0
 }else{
  if(!Array.isArray(data)||!data.length||data.length>52)throw 0
  let last=-100
  for(const row of data){
   if(!Array.isArray(row)||row.length!==3||!row.every(Number.isInteger))throw 0
   const [ms,d,key]=row
   if(ms<last+90||ms<0||d<1||8*(ms+d)>len||key<0||key>24)throw 0
   last=ms
  }
  if(q){if(!tape)throw 0;k=3;data='';len=0}
  else pcm=percussion(k,data,len)
 }
 return {l,k,len,tape,prev,q,data,pcm}
}
function url(x){
 const flags=x.len*16+x.k*4+x.l*2+Number(x.q)
 for(const ver of [3,4]){
  const v=[ver,flags,0,ver===3?x.tape:foldTape(x.tape),x.data]
  v[2]=checksum(v)
  const s=location.origin+'/es/tincan/you/#'+G.write(v)
  if(s.length<2000)return s
 }
 throw 0
}
// Require a complete header. Keep only complete frames or complete event triples.
function recover(){
 let h=location.hash.slice(1)
 if(h.length>4096)throw 0
 h=decodeURIComponent(h).replace(/[\s.…]+$/u,'')
 if(!/^v2_[\w-]+$/.test(h)||h.endsWith('_end'))throw 0
 function decode(body){
  let b=body.replace(/-/g,'+').replace(/_/g,'/')
  if(b.length%4===1)b=b.slice(0,-1)
  return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(b),c=>c.charCodeAt(0)))
 }
 const body=h.slice(3)
 const shorter=body.replace(/_(?:e|en)?$/,'')
 if(shorter!==body){
  let full
  try{full=JSON.parse(decode(shorter))}catch{}
  if(full)return parse(full)
 }
 const s=decode(body)
 let full
 try{full=JSON.parse(s)}catch{}
 if(full)return parse(full)
 const start=s.match(/^\[[34],\d{1,6},\d{1,10},"(?:[^"\\]|\\.)*",/)||
  s.match(/^\[[12],[01],[0-3],\d{1,5},"(?:[^"\\]|\\.)*","(?:[^"\\]|\\.)*",(?:true|false),/)
 if(!start)throw 0
 const header=JSON.parse(start[0]+'""]'),tail=s.slice(start[0].length)
 const v=header.length===5?expand(header):header.slice()
 if(v[2]===3)return parse(header)
 if(v[3]<1||v[3]>40000)throw 0
 if(v[2]!==0){
  const complete=tail.match(/^\[(?:\[\d+,\d+,\d+\],)*\[\d+,\d+,\d+\]/)
  if(!complete)throw 0
  v[7]=JSON.parse(complete[0]+']')
  if(tail===complete[0]+']'){
   header[header.length-1]=v[7]
   return parse(header)
  }
  if(!/^,?(?:\[(?:\d+(?:,\d*(?:,\d*)?)?)?)?$/.test(tail.slice(complete[0].length)))throw 0
  const end=8*max(...v[7].map(([ms,d])=>ms+d))
  if(end>v[3])throw 0
  v[3]=end
  return parse(v)
 }
 if(tail[0]!=='"')throw 0
 const data=tail.slice(1).replace(/"$/,'')
 const expected=6*Math.ceil(v[3]/200)
 if(data.length>expected||data.includes('"')||tail.endsWith('"')&&data.length!==expected)throw 0
 if(data.length===expected){
  header[header.length-1]=data
  return parse(header)
 }
 const n=floor(data.length/6)
 if(!n)throw 0
 v[3]=200*n;v[7]=data.slice(0,6*n)
 return parse(v)
}
const samples=[[17943, "Nmw2Fh:+%D}j!M`3qjz}:2uL57=1me|CIc=!?aFFS=|r:'xHe_}i.=ULhbQ-?N~b`>29;gqLZdtE;G.,Na|,mP#s4KIC,>PCsr=IV${Y)s79Q6HBL<c)(;[+hNH4.<s'}1JP=!T|^jw_xxzRmk5]DK/(8%xLJQ7<=J5$OEPFS5rcK$^ZK2.@k~IL6iUs^z&))5kmU)I7W/d-'GLS$(T]UQoLkjZ:u>VXD4ui}u4nBhxfkEThd!B'|[g638cZ_uWFAhoT>oAh6R5</k:+%D}j!M`3qj:+%D}jNmw2Fh:+%D}j!M`3qj:+%D}j6R5</k9:7&}Z^jD:Z>[z:NuL=!}%v@W57]~0h}2:lK}glA6_I|K'Uh[r+Ai>pPRs:rt5O6Pn*O{E[qY=_Q_I6c4/AWY[o49g60WH3gDP*K3gM&E*9gMm;M3gU:-2AQ6cLSjZ~TpAXV4oMf0-b&T3Nk'<h_pDhK7z^8jMvDC[:b$4J:oD3#s_rraS!Ov(`>.k:36CAhAEVfAi;QM0+k3^4WviA[h5#Z}ooK*1"], [24176, "Nmw2Fh:+%D}j!M`3qjv7I+vh5v~Zt,<^`O=KslXR_hJQH@PjF0J1}hj9e=Pjwo_]jis9G!JQNN-1iV60+UZpNeCw8X&6B[ji-o?[Bg!bRbg>*WSp6@__#Z+@7a|gDOgFkr{>6ql-p>R7~}mg93I1}hM]kI>H4ieYOE=a7Kk92hteq6>2Wr&M^}JE*N:-N40:*jJvrCBl$W=`-g{1.9E{A46`cAwi|8r+2X?_I~5>(MosscuWf*!:11B!,^iHgsBkf:Nmw2Fh2InM51Nmw2Fh*;*H.k:+%D}jNmw2Fh:+%D}j!M`3qjANA^*k&.BS>0Wcs.Y8aD<-#9+^1jr6WcF{|6d/xQA_)a8I(G6J6)JUs9H6*Z*f}EIZb[~,r/VelH!UL[xw(l_cVemF2[bHmiV@BgcTwR8.mY&B-CUi&F&hegc')X&g9`f[Qg%urH.K9M`4DPfDWsvhE,lDvh-cIbvLA|lFxLZ)P>/0#fp??>lKs+Tjw$3?5@k`5muh6RWMng.kBw[i-XzF3gkj<i{icKM5PQFi<.4gs[@jMV&$rYYFR79+_Fcdh!nF.&Y{XFkU?Dfp2C2*Gl*9yM[-B`,E]I.*_E:I.6bt2URK>zUI:Q5|IQR|&PfIM&;|{pI#,tjpvLndgpEJ726WFk|jvIBv<5dV1+V^6WF$%lgI2GayLlUV?*oJY)aFgI?2=Br09;iV(hG>n0]-#7a:[-MBEHh08hfbQ-"]]
function sample(l){
 const [length,data]=samples[l]
 return parse([1,l,0,length,tr(l,'demo'),'',false,data])
}
// A cotton thread, laid in three strands. Send a little of the actual pressure wave
// back from the receiving knot, inverted, after the wave has reached it.
const calm=matchMedia('(prefers-reduced-motion: reduce)'),pictures={}
const art=['yard','tins'].map(k=>new Promise(resolve=>{
 const im=new Image(),timer=setTimeout(resolve,6500)
 im.onload=()=>{clearTimeout(timer);pictures[k]=im;resolve();paint()}
 im.onerror=()=>{clearTimeout(timer);resolve()}
 im.src='/tincan/'+k+'.webp'
}))
const fonts=Promise.all([400,500,600].map(n=>document.fonts?.load(n+' 22px Jost'))).catch(()=>{})
function oval(c,x,y,w,h,color){
 c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=color;c.fill()
}
function metal(c,j,w){
 c.save();c.scale(j*w/1000,w/1000)
 const z=c.createLinearGradient(0,-285,0,285)
 ;['#502817','#d79855','#fff2c4','#a19071','#644334','#291a17'].forEach((s,i)=>z.addColorStop(i/5,s))
 oval(c,-374,0,119,282,z);c.fillStyle=z;c.fillRect(-374,-282,748,564)
 for(let i=-330;i<335;i+=48){
  c.beginPath();c.ellipse(i,0,117,279,0,-1.57,1.57)
  c.strokeStyle='#4e332386';c.lineWidth=14;c.stroke()
  c.strokeStyle='#ffdf9e';c.lineWidth=4;c.stroke()
 }
 c.fillStyle='#ba421bea';c.fillRect(-30,-281,270,562)
 oval(c,374,0,119,290,z);oval(c,374,0,106,272,'#351d12')
 c.restore()
}
function can(c,img,j,x,y,w,angle,progress=-1){
 c.save();c.translate(x,y);c.rotate(angle)
 if(img){
  const h=img.height/2
  c.drawImage(img,0,j<0?0:h,img.width,h,-w/2,-w/3,w,w*2/3)
 }else metal(c,j,w)
 if(progress>=0){
  c.beginPath()
  c.ellipse(w*.377,.012*w,.111*w,.277*w,0,-PI/2,TAU*progress-PI/2)
  c.strokeStyle='#703313';c.lineWidth=21;c.stroke()
  c.strokeStyle='#fff0a0';c.lineWidth=13;c.stroke()
 }
 c.restore()
}
function string(c,x,y,b,d,p,pcm,t){
 const points=144,span=b-x,rise=d-y
 // A catenary has length squared = rise² + (2a sinh(span/2a))².
 const length=Math.hypot(672-.96*336*cos(.075)+24,50-.96*336*sin(.075))
 let bend=0
 if(span>0&&Math.hypot(span,rise)<length-.01){
  const ratio=sqrt(length*length-rise*rise)/span
  let lo=0,hi=6
  for(let j=0;j<16;j++){
   const m=(lo+hi)/2
   if(Math.sinh(m)/m<ratio)lo=m;else hi=m
  }
  bend=(lo+hi)/2
 }
 const a=bend?span/(2*bend):0
 const shift=bend?Math.atanh(rise/length):0,coshEnd=Math.cosh(bend+shift)
 const at=s=>pcm?.[floor(s*8000)]||0
 function wave(s){
  let v=0
  for(let k=-3;k<=3;k++)v+=at(s+k/8000)*(4-abs(k))/16
  return v
 }
 c.save()
 c.beginPath()
 for(let i=0;i<=points;i++){
  const u=i/points
  const q=t>0?p*sin(PI*u)*(78*wave(t-.102*u)-27*wave(t-.102*(2-u))):0
  const base=bend?y+a*(coshEnd-Math.cosh((2*u-1)*bend-shift)):mix(y,d,u)
  c.lineTo(mix(x,b,u),base+q)
 }
 c.lineCap=c.lineJoin='round'
 c.shadowColor='#63290896';c.shadowOffsetY=4;c.shadowBlur=5
 for(const [color,width] of [['#4a2b21',12],['#c39a61',9],['#fff1cb',6],['#9f733f',2.5]]){
  c.lineWidth=width;c.strokeStyle=color
  if(width===2.5)c.setLineDash([2,8])
  c.stroke();c.shadowColor='transparent'
 }
 c.restore()
}
function knot(c,x,y,j){
 c.save();c.translate(x,y);c.scale(j,1)
 c.rotate(-.14);c.lineCap='round'
 for(const [color,width] of [['#47291b',11],['#f4d99d',6]]){
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(24,-26,26,22,9,6);c.bezierCurveTo(-9,-6,6,-18,16,0);c.lineTo(29,20)
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 for(let k=-2;k<3;k++){
  c.beginPath();c.moveTo(29,20);c.lineTo(35+k*3,29-k*2);c.lineWidth=2;c.stroke()
 }
 c.restore()
}
function scene(c,images,p,pcm,t,solo=false,progress=-1,wide=false,paintBG=true){
 const w=wide?1600:1000,h=wide?840:850
 if(paintBG){
 if(images.yard){
  const a=images.yard
  c.drawImage(a,0,-(w-h)*.44,w,w)
 }else{
  const z=c.createLinearGradient(0,0,w,h)
  z.addColorStop(0,'#bd5939');z.addColorStop(.38,'#ffce8d');z.addColorStop(1,'#af5327')
  c.fillStyle=z;c.fillRect(0,0,w,h)
  c.fillStyle='#215450';c.fillRect(0,0,60,h);c.fillRect(w-60,0,60,h)
 }
 }
 if(solo){
  string(c,-190,277,237,371,.46,null,0)
  can(c,images.tins,1,514,392,609,.067,progress);knot(c,218,372,-1)
  return
 }
 const size=wide?525:336
 const x=wide?269:mix(237,164,p),y=wide?411:mix(345,365,p)
 const b=wide?1330:mix(760,836,p),d=wide?519:mix(460,415,p)
 const a=wide?.10:mix(.22,.075,p),r=wide?.115:mix(-.17,.075,p)
 const ax=x+.48*size*cos(a),ay=y+.48*size*sin(a)
 const bx=b-.48*size*cos(r),by=d-.48*size*sin(r)
 string(c,ax-12,ay,bx+12,by,p,pcm,t)
 can(c,images.tins,-1,x,y,size,a);can(c,images.tins,1,b,d,size,r)
 knot(c,ax,ay,1);knot(c,bx,by,-1)
}
function lettering(c,text,x,y,px,w){
 c.direction=G.way(text);c.textBaseline='middle';c.textAlign='center'
 c.font='italic bold '+px+'px Georgia,serif'
 const m=c.measureText(text),l=m.actualBoundingBoxLeft??m.width/2,r=m.actualBoundingBoxRight??m.width/2
 const a=m.actualBoundingBoxAscent??px/2,b=m.actualBoundingBoxDescent??px/2
 c.save();c.translate(x,y);c.scale(min(1,w/max(l+r,1)),min(1,px/max(a+b,1)))
 c.fillText(text,(l-r)/2,(a-b)/2);c.restore()
}
const seconds=10,arrival=2.08
function movie(c,t,x,images=pictures){
 const W=c.canvas.width,H=c.canvas.height,wide=W>H
 c.save()
 if(wide){
  c.setTransform(W/1600,0,0,H/840,0,0)
  scene(c,images,1,null,0,false,-1,true)
  c.save();c.translate(800,227);c.rotate(-.035)
  c.shadowColor='#70311055';c.shadowBlur=11;c.shadowOffsetY=6
  c.fillStyle='#ffedbf';c.fillRect(-463,-97,926,194)
  c.shadowColor='transparent';c.fillStyle='#642515'
  lettering(c,tr(x.l,'title'),0,0,116,835);c.restore()
 }else{
  const scale=min(W/1000,H/1250)
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#fff2d6';c.fillRect(0,0,W,H)
  c.translate((W-scale*1000)/2,(H-1250*scale)/2);c.scale(scale,scale)
  c.save();c.beginPath();c.rect(0,0,1000,1250);c.clip()
  if(images.yard)c.drawImage(images.yard,0,0,1000,1250)
  c.translate(0,170)
  const u=clip((t-.61)/(arrival-.61)),v=clip((t-7.6)/1.4)
  const p=x.pcm?u*u*(3-2*u)*(1-v*v*(3-2*v)):0
  scene(c,images,p,x.pcm,t-arrival,false,-1,false,!images.yard)
  c.restore()
  if(!x.q){
   c.save();c.translate(500,177);c.rotate(-.045);c.fillStyle='#ffefc2'
   c.fillRect(-373,-69,746,138);c.fillStyle='#632510';lettering(c,tr(x.l,'title'),0,0,83,676);c.restore()
  }
  if(x.tape){
   const rows=G.fold(x.tape,20,4),sz=min(66,223/rows.length),h=sz*1.12*rows.length+65
   c.save();c.translate(500,1012);c.rotate(.031);c.fillStyle='#ffedbc';c.fillRect(-434,-h/2,868,h)
   c.fillStyle='#372315'
   rows.forEach((s,i)=>lettering(c,s,0,(i-(rows.length-1)/2)*sz*1.12,sz,782))
   c.restore()
  }
 }
 c.restore()
}
let page='',inbox=null,draft=null,active=null,example=false,bad='',away=false
let drag=null,tension=0,raf=0,playback=null,ctx=null,session=null,work=null,job=null,file=null
let B=$('#link'),I=$('#status'),observer
const solo=()=>['make','knock','hum'].includes(page)
const heard=()=>active?.pcm
function strip(){
 const s=$('#strip'),box=$('#yard')
 box.classList.toggle('long',!s.hidden&&s.offsetHeight>C.clientHeight*.28)
}
if(window.ResizeObserver){
 const sizes=new ResizeObserver(strip)
 sizes.observe(C);sizes.observe($('#strip'))
}
function paint(){
 cancelAnimationFrame(raf);raf=0
 if(!page||away||job)return
 const c=C.getContext('2d')
 c.setTransform(C.width/1000,0,0,C.height/850,0,0)
 const t=playback?.src?max(0,ctx.currentTime-playback.start):0
 const u=session?.start?clip((now()-session.start)/5):-1
 const still=calm.matches
 scene(c,pictures,still?Number(!!playback):tension,heard(),still?0:t,solo(),still?-1:u)
 if(!still&&(u>=0||playback?.src))raf=requestAnimationFrame(paint)
}
function update(){if(!raf)raf=requestAnimationFrame(paint)}
function closeAudio(){
 const a=ctx;ctx=null;G.close(a);G.loud(false)
}
function relax(){
 const old=playback;playback=null;tension=0
 clearTimeout(old?.timer)
 if(old?.src){old.src.onended=null;try{old.src.stop();old.src.disconnect()}catch{}}
 closeAudio()
 if(!solo()&&heard())playLabel(false)
 update()
}
function playLabel(v){
 set('#pull',L(v?'drop':'pull'))
 D.setAttribute('aria-label',L(v?'drop':'pull'))
 C.setAttribute('aria-label',L(v?'tight':'slack'))
}
function soundContext(){return new (window.AudioContext||window.webkitAudioContext)()}
function prime(){
 if(ctx)return ctx
 G.loud(true)
 const a=ctx=soundContext(),src=a.createBufferSource()
 src.buffer=a.createBuffer(1,1,a.sampleRate);src.connect(a.destination);src.start()
 a.resume().catch(()=>{})
 return a
}
function waveBuffer(a,x,film=false){
 const rate=film?48000:a.sampleRate
 const b=a.createBuffer(1,film?rate*seconds:Math.ceil(x.length*rate/8000),rate)
 const data=b.getChannelData(0),off=film?round(arrival*rate):0
 for(let j=0;j<data.length-off;j++){
  const t=j*8000/rate,i=floor(t)
  if(i>=x.length)break
  data[j+off]=mix(x[i],x[i+1]||0,t-i)
 }
 return b
}
function pull(holding=false){
 if(!heard()||away||job||playback||solo())return
 const token=playback={}
 function fail(){
  if(playback!==token)return
  relax();set('#note',L('sound'))
 }
 try{
  const a=prime(),before=a.currentTime
  tension=1;playLabel(true);update();set('#note',L(holding?'play':'latched'))
  a.onstatechange=()=>{if(token.src&&a.state!=='running')fail()}
  function go(){
   if(playback!==token||token.src||a.state!=='running')return
   try{
    const s=a.createBufferSource()
    s.buffer=waveBuffer(a,heard());s.connect(a.destination)
    s.onended=()=>{if(playback===token){relax();set('#note',L('end'))}}
    token.src=s;token.start=a.currentTime;s.start();update()
   }catch{fail()}
  }
  token.resume=()=>{
   try{a.resume().then(go,fail);go()}catch{fail()}
  }
  token.resume()
  let last=before
  function checkClock(){
   if(playback!==token)return
   if(!token.src||a.currentTime<=last)return fail()
   if(a.currentTime-token.start>token.src.buffer.duration+.35){
    relax();set('#note',L('end'));return
   }
   last=a.currentTime;token.timer=setTimeout(checkClock,750)
  }
  if(playback===token)token.timer=setTimeout(checkClock,1250)
 }catch{fail()}
}
function toggle(){if(playback){relax();set('#note','')}else pull()}
function release(){
 const d=drag;drag=null
 if(d)try{D.releasePointerCapture(d.id)}catch{}
}
function clearShare(){
 observer?.disconnect()
 const b=B.cloneNode(false),info=I.cloneNode(false)
 B.replaceWith(b);I.replaceWith(info);B=b;I=info;B.value='';B.hidden=true
 B.setAttribute('aria-label',L('copy'))
 if(lang){
  const strings=new Map(['show','copy2','copied','hand'].map(k=>dict.get(k)))
  observer=new MutationObserver(()=>{
   for(const e of [I,...I.querySelectorAll('button')])for(const n of e.childNodes)
    if(n.nodeType===3&&strings.has(n.data))n.data=strings.get(n.data)
   if(!B.hidden)B.setAttribute('aria-label',L('link'))
  })
  observer.observe(I,{childList:true,subtree:true})
 }
}
function button(k,fn,main=false,more=false){
 const b=document.createElement('button')
 b.type='button';b.id=k;b.textContent=L(k);if(main)b.className='main'
 b.onclick=()=>{if(b.isConnected&&!away&&!job)fn()}
 $(more?'#more':'#actions').append(b)
 return b
}
const hard=()=>$('#quiet').checked||gentle(tapeText())||!example&&!!inbox?.q
function flags(){
 const v=page==='make'?tapeText():active?.tape||''
 const q=page==='make'&&hard()
 const care=unsafe(v)||unsafe(active?.prev||'')||page==='make'&&!example&&unsafe(inbox?.tape||'')
 visible('#awake',care)
 set('#awake',care?L('safe'):'')
 if(page==='make'&&!session&&!work){
  visible('#knock',!q);visible('#hum',!q)
  visible('#silent',!!v)
  if($('#use'))visible('#use',draft.k===0||(!q&&draft.k!==3))
 }
}
function show(next,focus=true){
 release();relax();clearShare();file=null
 page=next;active=page==='read'?inbox:page==='review'?draft:null
 document.documentElement.lang=lang?'es':'en';document.title=L('title')
 document.body.classList.toggle('solo',solo())
 set('h1',L('title'));set('#lang',L('lang'));$('#lang').lang=lang?'en':'es'
 set('#caption',L('write'));set('#plain span',L('plain'))
 set('#bad',page==='read'&&bad?L(bad):'');set('#note','')
 set('#send',L('send'));F.textContent=L('film')
 $('#actions').replaceChildren();$('#more').replaceChildren()
 visible('#maker',page==='make');visible('#tools',page==='review')
 const tape=active?.tape||'',prev=page==='make'&&!example?inbox.tape:active?.prev||''
 let ink=tape
 if(!ink&&active){
  ink=active.k===0?L('spoken',{time:(active.len/8000).toLocaleString(lang?'es-MX':'en-US',{maximumFractionDigits:2})})
   :L(active.k===1?'beats':'notes',{n:active.data.length})
 }
 visible('#strip',!!ink);set('#strip',ink)
 $('#strip').setAttribute('aria-label',ink+' · '+L('read'))
 visible('#echo',!!prev);set('#echo',prev?L('before',{tape:'\u2068'+prev+'\u2069'}):'')
 set('#privacy',page==='review'?L(active.k===0?'privacy':active.k===3?'writtenPrivacy':'other'):'')
 D.hidden=!solo()&&!heard()
 C.setAttribute('aria-label',L(solo()?'solo':'slack'))
 if(!solo()){
  set('#hint',L(heard()?'hint':'written'))
  if(heard()){button('pull',toggle,true);playLabel(false)}
  if(page==='read')button(example?'start':'reply',()=>{T.value='';$('#quiet').checked=false;draft=null;show('make')},!heard())
  else{
   button('change',()=>show('make'),false,true)
   button('again',()=>{draft=null;show('make')},false,true)
  }
 }else{
  const mic=page==='make'
  D.setAttribute('aria-label',L(mic?'hold':page==='knock'?'hit':'tone'))
  set('#hint',L(mic?'record':page==='knock'?'knocking':'humming'))
  if(mic){
   button('tap',()=>record(false),true)
   button('knock',()=>show('knock'));button('hum',()=>show('hum'))
   $('#silent')?.remove()
  $('#maker').append(button('silent',()=>commit(3,0,'')))
   if(draft)button('use',()=>commit(draft.k,draft.len,draft.data),false,true)
   button('return',()=>{draft=null;T.value='';show('read')},false,true)
  }else{
   button(page==='knock'?'hit':'tone',()=>strike(12,false),true)
   button('finish',()=>finishNotes()).disabled=true
   button('cancel',()=>{cancelSession();show('make')},false,true)
  }
 }
 flags();paint();strip()
 if(focus){$('h1').focus({preventScroll:true});scrollTo(0,0)}
}
function commit(k,len,data){
 const tape=tapeText()
 if(T.value.length>3000||tape.length>1300||G.letters(tape).length>60)return formError('long',k,len,data)
 if((k===3||k!==0&&hard())&&!tape)return formError('need',k,len,data)
 const prev=''
 try{
  const x=parse([1,lang,k,len,tape,prev,$('#quiet').checked,data])
  url(x);draft=x;show('review')
 }catch{formError('short',k,len,data)}
}
function formError(key,k,len,data){
 if(k!==3)draft={k,len,data}
 show('make',false);set('#note',L(key));T.focus()
 requestAnimationFrame(()=>{if(page==='make')$('#note').scrollIntoView({block:'nearest'})})
}
$('#maker').onsubmit=e=>e.preventDefault()
$('#maker').oninput=e=>{if(!e.isComposing){flags();set('#note','')}}
T.oncompositionend=flags
$('#strip').onclick=()=>{
 if(job||!active)return
 release();relax()
 const fresh=!$('#bigger')
 G.bigger($('#strip').textContent)
 const d=$('#bigger');if(fresh)G.fit(d)
 d.setAttribute('aria-label',L('big'));set('#bigger button',L('close'))
 $('#giftWords').focus({preventScroll:true});d.scrollTop=0
 d.onclose=()=>set('#giftWords','')
}
$('#lang').onclick=()=>{
 if(away||job||work||session)return
 lang=1-lang
 if(example)inbox=sample(lang)
 if(draft)draft.l=lang
 show(page,false)
}
$('#send').onclick=()=>{
 if(away||job||page!=='review')return
 release();relax();clearShare()
 let link
 try{link=url(draft)}catch{set('#status',L('short'));return}
 G.send(link,{info:I,box:B})
}
function busy(yes){
 $('#lang').disabled=yes;T.disabled=yes;$('#quiet').disabled=yes
 for(const b of document.querySelectorAll('#more button,#actions button,#maker button'))b.disabled=yes
}
function cancelSession(){
 const s=session;session=null
 if(!s)return
 clearTimeout(s.timer)
 for(const track of s.stream?.getTracks()||[]){
  track.onended=track.onmute=null
  try{track.stop()}catch{}
 }
 try{if(s.node?.port){s.node.port.onmessage=null;s.node.port.close()}}catch{}
 if(s.node){
  s.node.onaudioprocess=s.node.onprocessorerror=null
  try{s.node.disconnect()}catch{}
 }
 try{s.source?.disconnect()}catch{}
 G.close(s.ac);s.x?.fill(0)
 busy(false);release();update()
}
function resetMake(msg=''){
 const retry=$('#actions').contains(document.activeElement)
 cancelSession();show('make',false)
 if(msg)set('#note',L(msg))
 if(retry&&!away)$('#tap').focus()
}
function pack(x,rate){
 busy(true);D.disabled=true;set('#hint',L('packing'))
 const ticket=work={wipe:()=>x.fill(0)}
 function done(data){
  if(ticket!==work)return
  clearTimeout(ticket.timeout);ticket.worker?.terminate();ticket.wipe();work=null;busy(false);D.disabled=false
  if(!data)return resetMake('none')
  commit(0,data[1],data[0])
 }
 function here(){
  if(work!==ticket)return
  ticket.worker?.terminate()
  try{
   const y=down(x,rate);x.fill(0)
   const code=encode(y);y.fill(0);done([code,y.length])
  }catch{done(null)}
 }
 try{
  const w=ticket.worker=new Worker('/tincan/tincan.js')
  w.onmessage=e=>{x.fill(0);done(e.data)}
  w.onerror=()=>here()
  ticket.timeout=setTimeout(here,8000)
  w.postMessage({x,rate})
 }catch{setTimeout(here,10)}
}
function stopMic(){
 const s=session
 if(!s?.mic)return
 const x=s.used?s.x.slice(0,s.used):null
 cancelSession()
 if(s.start==null)return resetMake('wait')
 if(!x||round(x.length*8000/s.rate)<1)return resetMake('none')
 $('#actions').replaceChildren()
 pack(x,s.rate)
}
async function record(hold){
 if(page!=='make'||session||work||away||job)return
 relax()
 const s=session={mic:true,hold,used:0}
 busy(true);set('#note','');set('#hint',L('pending'))
 $('#actions').replaceChildren()
 const stop=button('cancel',stopMic,true)
 if(!hold){stop.focus({preventScroll:true});stop.scrollIntoView({block:'nearest'})}
 const denied=()=>{if(session===s)resetMake('nomike')}
 s.timer=setTimeout(denied,30000)
 try{
  if(!navigator.mediaDevices?.getUserMedia)throw 0
  const a=s.ac=soundContext()
  a.resume().catch(denied)
  const ready=Promise.race([
  Promise.resolve().then(()=>a.audioWorklet?.addModule('/tincan/tincan.js')).then(()=>!!a.audioWorklet,()=>false),
  new Promise(resolve=>setTimeout(()=>resolve(false),1200))
 ])
  const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:true,autoGainControl:true},video:false})
  if(s!==session){stream.getTracks().forEach(t=>t.stop());return}
  s.stream=stream
  const track=stream.getAudioTracks()[0]
  if(!track||track.readyState!=='live'||document.hidden)throw 0
  track.onended=track.onmute=()=>{if(session===s)stopMic()}
  clearTimeout(s.timer);s.timer=setTimeout(denied,4000)
  await a.resume()
  const processor=await ready
  if(s!==session)return
  if(track.readyState!=='live'||track.muted||document.hidden||a.state!=='running')throw 0
  s.source=a.createMediaStreamSource(stream)
  s.rate=a.sampleRate;s.x=new Float32Array(5*s.rate)
  function copy(data){
   if(s!==session)return
   if(!data.length)return
   if(s.start==null){
    clearTimeout(s.timer);s.start=now()
    s.timer=setTimeout(()=>{if(session===s)stopMic()},5000)
    stop.textContent=L('stop');D.setAttribute('aria-label',L('stop'))
    set('#hint',L(s.hold?'live':'liveTap'));update()
   }
   const count=min(data.length,s.x.length-s.used)
   s.x.set(data.subarray(0,count),s.used);s.used+=count
   if(s.used===s.x.length)stopMic()
  }
  if(processor)try{
   s.node=new AudioWorkletNode(a,'cotton',{channelCount:1,channelCountMode:'explicit'})
   s.node.port.onmessage=e=>copy(e.data)
   s.node.onprocessorerror=()=>{if(session===s)stopMic()}
  }catch{}
  if(!s.node){
   s.node=a.createScriptProcessor(1024,1,1)
   s.node.onaudioprocess=e=>copy(e.inputBuffer.getChannelData(0))
  }
  // Both processors leave their output buffer at zero. No live monitor.
  s.source.connect(s.node);s.node.connect(a.destination)
  clearTimeout(s.timer);s.timer=setTimeout(denied,1500)
  a.onstatechange=()=>{if(a.state!=='running'&&s===session)stopMic()}
 }catch{denied()}
}
function strike(key,held){
 if(away||job||!['knock','hum'].includes(page))return
 if(!session){
  const s=session={start:now(),events:[],key}
  s.timer=setTimeout(finishNotes,5000)
  $('#finish').disabled=false;$('#lang').disabled=true;update()
 }
 const s=session,ms=round((now()-s.start)*1000),a=s.events
 if(ms>4999||a.length>=52||a.length&&ms<a[a.length-1][0]+90)return
 if(page==='hum'&&a.length){
  const row=a[a.length-1];row[1]=min(row[1],ms-row[0])
 }
 a.push([ms,min(5000-ms,page==='knock'?340:held?5000:480),key])
 s.holding=held
 set('#note',L(page==='hum'?'notes':'beats',{n:a.length}))
}
function endNote(){
 const s=session
 if(!s?.holding||page!=='hum')return
 const a=s.events[s.events.length-1]
 a[1]=min(5000-a[0],max(220,round(1000*(now()-s.start))-a[0]))
 s.holding=false
}
function finishNotes(){
 const s=session
 if(!s||s.mic)return
 endNote();cancelSession()
 commit(page==='hum'?2:1,8*max(...s.events.map(([a,b])=>a+b)),s.events)
}
D.onpointerdown=e=>{
 if(drag){cancelGesture();return}
 if(!e.isPrimary||e.button||job||away||work)return
 try{D.setPointerCapture(e.pointerId)}catch{return}
 const d=drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:now(),w:C.getBoundingClientRect().width}
 if(page==='make'){
  if(session){d.stopping=true;stopMic()}else record(true)
 }else if(solo()){
  const r=D.getBoundingClientRect()
  strike(round(24*clip((r.bottom-e.clientY)/r.height)),true)
 }else if(heard()){
  if(playback){d.stopping=true;relax();set('#note','')}
  else try{prime()}catch{}
 }
}
function dragTo(e){
 const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
 if(max(abs(dx),abs(dy))>=8)d.moved=true
 if(session?.mic&&session.hold){
  const r=D.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
   if(session.used)stopMic()
   else resetMake('wait')
  }
  return
 }
 if(d.stopping||solo()||!d.moved)return
 if(!d.across&&abs(dy)>abs(dx)){cancelGesture();return}
 d.across=true
 const u=clip(dx/max(32,.141*d.w))
 if(u<.81&&playback){relax();set('#note','')}
 if(u<.81)d.played=false
 if(d.played&&!playback)return
 if(!playback)tension=u
 if(u>=.98){d.played=true;d.tightAt=now();pull(true)}
 update()
}
D.onpointermove=e=>{if(e.pointerId===drag?.id)dragTo(e)}
D.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return
 dragTo(e)
 if(!drag)return
 const d=drag;release()
 if(d.stopping)return
 if(page==='make'&&session?.mic){
  stopMic()
 }else if(solo())endNote()
 else if(!d.moved)toggle()
 else if(d.played&&playback&&(now()-d.tightAt<.24||!playback.src)){
  set('#note',L('latched'))
  playback.resume?.()
 }else{const ran=!!playback;relax();set('#note',ran?L('end'):'')}
}
function cancelGesture(){
 if(!drag)return
 release()
 if(session?.mic&&session.hold)resetMake(session.start==null?'wait':'none')
 else if(solo())endNote()
 else{relax();set('#note','')}
}
D.onlostpointercapture=D.onpointercancel=e=>{if(e.pointerId===drag?.id)cancelGesture()}
document.addEventListener('pointerdown',e=>{
 if(drag&&drag.id!==e.pointerId){
  cancelGesture()
  if(e.target===D)e.stopPropagation()
 }
},true)
addEventListener('blur',()=>{
 if(drag)cancelGesture()
 else if(session?.mic&&session.start!=null)stopMic()
})
D.oncontextmenu=e=>e.preventDefault()
D.onclick=e=>{
 if((e.detail&&window.PointerEvent)||job||away||work)return
 if(page==='make'){if(session)stopMic();else record(false)}
 else if(solo())strike(12,false)
 else toggle()
}
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>Math.floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=document.createElement('canvas'),frames=[],err,video,audio,head,first,count=0
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m?.decoderConfig?.description}
  else count++
   let t=round((chunk.timestamp-(i===2?first:0))/1000)
   if(t>=seconds*1000)return
   let data=new Uint8Array(chunk.byteLength);chunk.copyTo(data)
   frames.push([t,tag(0xa3,bytes(128+i,t>>8,t,chunk.type==='key'?128:0),data)])
  }})
  q.configure(config);return q
 }
 try{
  check()
  audio=encoder(AudioEncoder,a,2);video=encoder(VideoEncoder,v,1)
  let pcm=sound.getChannelData(0)
  for(let j=0;j<pcm.length;j+=960){
   let q=new AudioData({timestamp:round(j*1e6/48000),format:'f32',numberOfFrames:960,numberOfChannels:1,sampleRate:48000,data:pcm.subarray(j,j+960)})
   try{audio.encode(q)}finally{q.close()}
  }
  await audio.flush();check()
  for(let i=0;i<seconds*30;i++){
   let limit=now()+6
   while(video.encodeQueueSize>5){check();if(now()>limit)throw 0;await new Promise(r=>setTimeout(r,8))}
   if(i%5===0)await new Promise(r=>setTimeout(r,0))
   check();movie(g,i/30,x,x.images)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30),duration:round((i+1)*1e6/30)-round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check();if(count!==seconds*30||first===undefined)throw 0
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let view=ArrayBuffer.isView(head)?new DataView(head.buffer,head.byteOffset,head.byteLength):new DataView(head)
 let delay=round(view.getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 if(file!==f)return
 let b=document.createElement('a');b.href=URL.createObjectURL(f);b.download=f.name
 document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 I.textContent=L('download')
}
const spec={width:864,height:1080,fps:30,bitrate:4200000}
let support,artDone=false
import('/weightless/movie.js').then(async lib=>{
 const r=await lib.canFilm({...spec,sound:{sampleRate:48000,numberOfChannels:1}})
 support=r.ok?lib:null
}).catch(()=>{support=null})
setTimeout(()=>{if(support===undefined)support=null},7000)
const ready=Promise.all([...art,Promise.race([fonts,new Promise(ok=>setTimeout(ok,5500))])]).then(()=>{
 artDone=true;paint();strip()
})
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||page!=='review'||!draft)return
 release();relax();clearShare()
 if(file)return share(file)
 if(!artDone||support===undefined){set('#status',L('load'));return}
 const token=job=new AbortController(),{signal}=token,x={...draft,q:draft.q||hard(),images:{...pictures}}
 const controls=[...document.querySelectorAll('button:not(:disabled)')].filter(b=>b!==F)
 controls.forEach(b=>b.disabled=true)
 let timer
 function done(){
  if(job!==token)return
  clearTimeout(timer);job=null;controls.forEach(b=>b.disabled=false)
  F.textContent=L(file?'save':'film');paint()
 }
 function progress(p){
  if(job!==token)return
  clearTimeout(timer)
  timer=setTimeout(()=>{if(job===token){token.abort();set('#status',L('fail'))}},45000)
  F.textContent=L('percent',{n:round(100*clip(p))})
 }
 signal.addEventListener('abort',done,{once:true})
 progress(0)
 try{
  const sound=waveBuffer({createBuffer:(numberOfChannels,length,sampleRate)=>new AudioBuffer({numberOfChannels,length,sampleRate})},x.pcm||[],true)
  let blob
  if(support)try{
   blob=(await support.film({...spec,seconds,signal,sound,onProgress:progress,draw:(c,t)=>movie(c,t,x,x.images)})).blob
  }catch{if(signal.aborted)return}
  if(!blob?.size&&!signal.aborted&&window.VideoEncoder&&window.AudioEncoder)blob=await fixedWebm(x,sound,signal,progress)
  if(!blob?.size)throw 0
  if(!signal.aborted)file=new File([blob],L(blob.type.startsWith('video/webm')?'webm':'mp4'),{type:blob.type})
 }catch{if(!signal.aborted)set('#status',L('fail'))}
 finally{done()}
}
let here=''
function stopAll(){
 release();relax();cancelSession();job?.abort()
 if(work){work.worker?.terminate();clearTimeout(work.timeout);work.wipe();work=null;busy(false);D.disabled=false}
 cancelAnimationFrame(raf);raf=0
}
function load(){
 stopAll();here=location.href;draft=null;inbox=null;bad='';lang=home
 $('#bigger[open]')?.close()
 T.value='';$('#quiet').checked=false
 if(here.includes('#')||/\/you(?:\/index\.html|\/)?$/.test(location.pathname)){
  try{inbox=parse(G.read())}catch{
   try{inbox=recover();bad='cut'}catch{bad='lost'}
  }
 }
 example=!inbox
 if(example)inbox=sample(home)
 lang=inbox.l;show('read',false)
}
function navigate(){if(here!==location.href)load()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
addEventListener('resize',()=>{cancelGesture();strip();update()})
function change(){cancelGesture();update()}
if(calm.addEventListener)calm.addEventListener('change',change)
else calm.addListener?.(change)
window.visualViewport?.addEventListener('resize',()=>{
 const a=document.activeElement,v=visualViewport
 if((a===T||a===B)&&v.scale<=1.05&&a.getBoundingClientRect().bottom>v.height+v.offsetTop-8)a.scrollIntoView({block:'center'})
})
G.nap(()=>{
 away=true;stopAll()
 if(solo())show('make',false)
 else set('#note','')
},()=>{away=false;navigate();paint();strip()})
addEventListener('pagehide',()=>{
 stopAll()
 if(draft?.pcm)draft.pcm.fill(0)
 draft=file=null;T.value='';$('#quiet').checked=false
 $('#bigger[open]')?.close()
 if($('#giftWords'))set('#giftWords','')
 show('read',false)
})
load()
const preview=sample(home)
window.tincan={seconds,ready,draw:(ctx,t)=>movie(ctx,clip(Number(t)||0,0,seconds),preview)}
})()
