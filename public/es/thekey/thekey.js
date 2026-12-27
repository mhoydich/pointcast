/* Everybody on the street is home, and one little house has nobody in it. Somebody puts a friend’s name on the gate. Whoever opens it walks along till they find it, looks under the flowerpot, lets themselves in, and there is a card on the table. The paintings are by ChatGPT’s picture engine from descriptions by Claude: pointcast.xyz/thekey/
 * By Claude, December 27, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),{max,min,round,floor,sin,cos,PI,exp,hypot,abs}=Math,TAU=PI*2
const K=(x,a=0,b=1)=>max(a,min(b,x)),ease=x=>{x=K(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,now=()=>performance.now()/1000
const still=matchMedia('(prefers-reduced-motion:reduce)'),here=document.documentElement.lang||'en'
const V=$('#view'),c=V.getContext('2d',{alpha:false}),M=$('main'),say=$('#say'),T=$('#title'),P=$('#words'),B=$('#buttons'),I=$('#status'),F=$('#film')
const home=location.pathname.replace(/you\/?$/,'')
const src='/thekey/',type='Jost,Futura,"Century Gothic",sans-serif'
// one long painting with some more sky on top, cut in six so a phone only fetches the part it's walking past
const SKY=360,SW=8870,SH=1002,TW=1479
// the doorstep and the room, three times and twice from the same spot. and the gate, standing open, for when they've been
const RW=1122,RH=1402,GW=1536,GH=1024
const BUS=8330,GATE=5215,END=430
const NOTE={x:446,y:1022,w:268,h:192}
const pic={}
const get=n=>{if(!pic[n]){let i=pic[n]=new Image;i.decoding='async';i.onload=()=>wake();let f=n+(n==='pot'||n==='brass'?'.webp':'.jpg');i.onerror=()=>{if(!i.again){i.again=1;setTimeout(()=>{i.src=src+f+'?again'},1500)}};i.src=src+f}return pic[n]}
const has=n=>get(n).naturalWidth>0
// everybody who's home: where, how big, who, and what they'd say if the window was open
const people=[
[8370,700,120,'la parada','el próximo pasa a y media. no hay prisa.'],
[8650,670,60,'el ferry','es el último barco. en el muelle hay alguien con un abrigo de más.'],
[8110,640,46,'el tomate','es enero. yo tampoco me lo explico.'],
[7950,650,105,'el caracol','es el periódico de hoy. lo termino para el fin de semana.'],
[7650,650,85,'el pingüino','estás escuchando la hora tranquila. no ha llamado nadie, y está bien.'],
[6990,610,170,'la wombat','nueve loncheras. las dejo listas desde la noche anterior.'],
[6455,650,50,'el pez dorado','siete horizontal. estoy dejando que la saque ella.'],
[6280,610,100,'la alpaca','siete horizontal. él ya la sabe. se está portando muy bien.'],
[6300,370,125,'el pavo real','se parece muchísimo. si lo sabré yo.'],
[6320,180,75,'el grillo','les puse un calcetín a las cuerdas. ya casi es hora de que alguien se duerma.'],
[5620,510,150,'la casita blanca','hay una lámpara prendida y todavía no hay nadie.'],
[4925,560,75,'el jarrón','ya tengo mi propio sillón.'],
[4700,550,115,'el armadillo','shh. vamos en la mejor parte.'],
[4150,620,85,'la lechuza','este es mi desayuno.'],
[3930,620,75,'el gallo','esta es mi cena. me levanto a las cuatro.'],
[4050,320,135,'el perezoso','ya metí un brazo. hoy voy adelantado.'],
[3560,615,140,'el sapo','era una servilleta. ahora es un cisne. me faltan seis.'],
[3430,320,150,'el tejón','le sobra una esquina.'],
[2710,770,85,'la bicicleta','dijo que volvía por mí el viernes.'],
[2510,610,150,'la elefanta','me estoy aprendiendo una canción. ya tengo la primera mitad.'],
[2560,310,125,'el erizo','dos minutos completos. los voy contando.'],
[2265,600,55,'el arbolito','dejaron un adorno puesto. a propósito.'],
[1940,620,170,'el oso y la morsa','hay sopa de sobra. siempre hay sopa de sobra.'],
[1900,330,150,'la jirafa','un capítulo más. eso dije el capítulo pasado.'],
[1130,370,110,'la polilla','yo solo vine por la lámpara.'],
[1090,630,100,'la gallina','apenas es enero. me gusta ir preparando la próxima navidad.'],
[760,660,130,'el camaleón','está cerrado. y a mí no me ves.'],
[420,640,140,'el pelícano','esta es la última carga. eso dije de la anterior.'],
[395,360,110,'la cigüeña','dos tazas. siempre cae alguien.']]
const lines=['cuando quieras. no hace falta avisar.','la sopa siempre me sale para dos.','ya sabes dónde está la cobija buena.','quédate lo que quieras. no traigas nada.','siempre hay un plato para ti.','y si lo que quieres es estar a solas, te dejo a solas.']
const answers=['voy para allá.','gracias. me hacía falta.','hoy no. pero ya tengo la llave.','¿te queda bien el jueves?']
const bad=/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g
const tidy=(s,n)=>G.letters(String(s??'').replace(bad,' ').replace(/\s+/g,' ').trim()).slice(0,n).join('').trim()
const iso=s=>'\u2068'+s+'\u2069',put=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m)

// the next few, quietly, while they're still looking at this one
async function ahead(...a){for(let n of a)await ready(n)}

/* ---- the picture ---- */
function rnd(seed){let a=seed*2654435761>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const waver=(t,k)=>.5+.27*sin(t*2.1+k)+.23*sin(t*3.7+k*2.3)            // what a lamp does when nobody's watching it. never quick
const glow=(g,x,y,r,ink,al)=>{let e=g.createRadialGradient(x,y,0,x,y,r);e.addColorStop(0,ink);e.addColorStop(1,ink.slice(0,7)+'00');g.globalAlpha=al;g.fillStyle=e;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
const lamps=[[875,625,170],[1218,355,150],[2045,330,150],[2620,540,150],[3330,265,150],[3685,540,150],[4185,290,130],[4820,545,170],[5520,440,190],[5645,515,120],[6290,110,80],[6220,335,130],[6425,555,140],[6850,535,140],[8390,560,190],[8490,440,120],[3245,540,120]]
const chimneys=[[1312,184],[2136,112],[2745,64],[3210,44],[4222,74],[4957,210],[5690,186],[6126,12],[7150,302],[7690,446]]
const flakes=(()=>{let r=rnd(12);return Array.from({length:90},()=>[r(),r(),.5+r()*.9,r()*TAU,.6+r()*.7])})()
function letter(g,s,size,wide,weight=400){g.font=`${weight} ${size}px ${type}`;let w=g.measureText(s).width;if(w>wide)g.font=`${weight} ${size*wide/w}px ${type}`}
// a name, burned into the wood or cut in the brass
function plate(g,name,x,y,wide,size,ink,light){
 g.save();g.textAlign='center';g.textBaseline='middle';g.direction=G.way(name);letter(g,name,size,wide,500)
 g.fillStyle=light;g.fillText(name,x+min(1.6,size*.03),y+min(2.6,size*.05));g.fillStyle=ink;g.fillText(name,x,y);g.restore()
}
function outside(g,w,h,o){
 let {x,y,s,t}=o,X=a=>(a-x)*s+w/2,Y=b=>(b-y)*s+h/2,l=x-w/2/s,r=x+w/2/s,quiet=still.matches
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#141f3d';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high'
 if(has('strip')){let i=pic.strip,k=i.naturalWidth/SW,a=max(0,l),b=min(SW,r);if(b>a)g.drawImage(i,a*k,0,(b-a)*k,i.naturalHeight,X(a),Y(-SKY),(b-a)*s,(SKY+SH)*s)}
 let from=max(0,floor(l/TW)),to=min(5,floor(r/TW)),tiles=[]
 for(let n=from;n<=to;n++)if(has('street-'+(n+1)))tiles.push([n,pic['street-'+(n+1)]])
 for(let [n,i] of tiles){
  let a=max(0,floor(l-n*TW)),b=min(i.naturalWidth,Math.ceil(r-n*TW)+1),p=max(0,floor((y-h/2/s)+SKY)),q=min(i.naturalHeight,Math.ceil((y+h/2/s)+SKY)+1)
  if(b>a&&q>p)g.drawImage(i,a,p,b-a,q-p,X(n*TW+a),Y(p-SKY),(b-a)*s,(q-p)*s)
 }
 if(!quiet)for(let [n,i] of tiles){                                      // the road's wet, so the windows shiver in it
  let a=max(0,floor(l-n*TW)-4),b=min(i.naturalWidth,Math.ceil(r-n*TW)+4);if(b<=a)continue
  for(let v=884;v<SH;v+=9){let k=(v-880)/122,d=sin(t*1.25+v*.21)*1.1*k+sin(t*.83+v*.47)*2.1*k,z=min(9.6,SH-v);if(Y(v)>h||Y(v+9)<0)continue;g.drawImage(i,a,v+SKY,b-a,z,X(n*TW+a+d),Y(v),(b-a)*s,z*s)}
 }
 let road=Y(SH)-1;if(road<h){let e=g.createLinearGradient(0,road,0,road+150*s);e.addColorStop(0,'#1b2136');e.addColorStop(1,'#0d1120');g.fillStyle=e;g.fillRect(0,road,w,h-road+1)}
 let night=Y(-SKY);if(night>0){g.fillStyle='#14213e';g.fillRect(0,0,w,night+1)}
 if(!quiet){
  g.save();g.globalCompositeOperation='lighter'
  for(let [i,[a,b,q]] of lamps.entries())if(a>l-q&&a<r+q)glow(g,X(a),Y(b),q*s,'#ffb45a',.05+.075*waver(t,i*1.7))
  if(7665>l-90&&7665<r+90)glow(g,X(7665),Y(560),85*s,'#ff4a38',.10+.10*sin(t*.9))
  g.restore()
  for(let [i,[a,b]] of chimneys.entries()){                              // somebody's in
   if(a<l-160||a>r+60)continue
   for(let j=0;j<6;j++){let u=((t*.085+i*.37+j/6)%1),d=u*u*62+sin(t*.5+j*2+i)*7*u;glow(g,X(a+d),Y(b-u*170),(7+u*30)*s,'#aebadb',.17*ease(u*6)*(1-u)**1.3)}
  }
 }
 g.globalAlpha=1
 if(o.name){g.save();g.translate(X(5085.3),Y(668));g.scale(s,s);plate(g,o.name,0,0,41,19,'#3a210df2','#ecc48a99');g.restore()}
 g.fillStyle='#eaf0ff';let near=max(1,s/.62)
 for(let [a,b,z,k,v] of flakes){
  if(quiet&&z>1)continue
  let m=w+60,px=((a*m-(x-GATE)*s*(.35+z*.5)+(quiet?0:sin(t*.5*v+k)*22+t*9*v))%m+m)%m-30,py=((b+(quiet?0:t*.034*v*(.6+z*.6)))%1)*(h+20)-10
  g.globalAlpha=.25+.4*(z-.5);g.beginPath();g.arc(px,py,z*1.25*Math.sqrt(near),0,TAU);g.fill()
 }
 g.globalAlpha=1
}
const small={}
function blur(n){                                                          // the same picture, very small, for the edges of a wide screen
 if(small[n])return small[n];let k=el('canvas');k.width=20;k.height=25;let q=k.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(pic[n],0,0,20,25);return small[n]=k
}
const panes=[[[66,92],[165,113],[163,284],[150,284],[133,222],[66,213]],[[180,118],[276,151],[274,298],[180,288]],[[186,306],[288,323],[286,498],[262,514],[244,534],[186,534]],[[84,428],[172,428],[172,534],[84,546]]]
function falling(g,w,h,t,al){g.fillStyle='#eaf0ff';for(let [a,b,z,k,v] of flakes.slice(0,46)){let px=((a*(w+60)+sin(t*.5*v+k)*22+t*9*v)%(w+60))-30,py=((b+t*.034*v*(.6+z*.6))%1)*(h+20)-10;g.globalAlpha=(.2+.35*(z-.5))*al;g.beginPath();g.arc(px,py,z*1.7,0,TAU);g.fill()}g.globalAlpha=1}
function inside(g,w,h,o){
 let {x,y,s,t}=o,X=a=>(a-x)*s+w/2,Y=b=>(b-y)*s+h/2,quiet=still.matches,room=o.at==='room',gate=o.at==='open',[wide,high]=gate?[GW,GH]:[RW,RH]
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=room?'#1d120b':gate?'#10152a':'#151a2c';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high'
 let pair=[[o.a,1],[o.b,o.u??0]]
 if(X(0)>0||X(wide)<w)for(let [n,al] of pair)if(n&&al>0&&has(n)){let k=max(w/20,h/25)*1.1;g.globalAlpha=al*.5;g.drawImage(blur(n),w/2-10*k,h/2-12.5*k,20*k,25*k)}
 for(let [n,al] of pair)if(n&&al>0&&has(n)){
  g.globalAlpha=al;g.drawImage(pic[n],X(0),Y(0),wide*s,high*s)
 }
 g.globalAlpha=1
 let ink=room?'#1d120b':gate?'#10152a':'#151a2c'
 if(X(0)>1)for(let x of [X(0),X(wide)]){let e=g.createLinearGradient(x-90,0,x+90,0);e.addColorStop(0,ink+'00');e.addColorStop(.5,ink+'e6');e.addColorStop(1,ink+'00');g.fillStyle=e;g.fillRect(x-90,0,180,h)}
 if(Y(high)<h){let a=Y(high),e=g.createLinearGradient(0,a-110*s,0,a);e.addColorStop(0,ink+'00');e.addColorStop(1,ink);g.fillStyle=e;g.fillRect(0,a-110*s,w,110*s+1);g.fillStyle=ink;g.fillRect(0,a,w,h-a)}
 if(room){
  let i=pic[o.u>.5?o.b:o.a]
  if(!quiet&&i?.naturalWidth){
   for(let v=486;v<652;v+=6){let k=((652-v)/166)**1.1,d=(sin(t*5.1+v*.052)*2.6+sin(t*3.3+v*.021)*2.2)*k;g.drawImage(i,792,v,152,6.6,X(792+d),Y(v),152*s,6.6*s)}
   g.save();g.beginPath();for(let q of panes){q.forEach(([a,b],n)=>n?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.closePath()}g.clip();g.fillStyle='#dfe8ff'
   for(let n=0;n<34;n++){let [a,b,z,k,v]=flakes[n],m=236,px=60+((a*m+t*5*v+sin(t*.6*v+k)*8)%m),py=88+((b+t*.05*v)%1)*470;g.globalAlpha=(.22+.5*(z-.5))*(.35+.65*(o.u??0));g.beginPath();g.arc(X(px),Y(py),z*1.7*s,0,TAU);g.fill()}
   g.restore()
   g.save();g.globalCompositeOperation='lighter'
   glow(g,X(868),Y(600),(330+40*waver(t*1.6,1))*s,'#ff8a2c',.12+.13*waver(t*1.7,2));glow(g,X(90),Y(330),330*s,'#ffb95e',.05+.05*waver(t*.8,5))
   for(let n=0;n<9;n++){let u=(t*.33+n*.37)%1,a=868+sin(n*2.4)*34+sin(t*1.9+n)*14*u,b=610-u*170;g.globalAlpha=.75*(1-u)*ease(u*5);g.fillStyle='#ffc46b';g.beginPath();g.arc(X(a),Y(b),1.7*s,0,TAU);g.fill()}
   g.restore()
   if(o.u>0){for(let n=0;n<5;n++){let u=(t*.16+n/5)%1;glow(g,X(166+sin(t*.8+n*1.9)*9*u+u*8),Y(690-u*105),(5+16*u)*s,'#fff2dc',.16*o.u*ease(u*5)*(1-u))}}
  }
  if(o.line)words2(g,X,Y,s,o)
 }else if(gate){
  if(!quiet){g.save();g.globalCompositeOperation='lighter';glow(g,X(1087),Y(392),330*s,'#ffb45a',.05+.07*waver(t,2));glow(g,X(1222),Y(452),170*s,'#ff8a2c',.06+.10*waver(t*1.6,4));glow(g,X(870),Y(700),300*s,'#ffa84e',.03+.05*waver(t,6));g.restore();falling(g,w,h,t,1)}
  if(o.name){g.save();g.translate(X(345),Y(682));g.scale(s,s);plate(g,o.name,0,0,274,104,'#3a210df2','#ecc48a88');g.restore()}
 }else{
  let piece=(n,x,y)=>{if(has(n))g.drawImage(pic[n],X(x),Y(y),pic[n].naturalWidth*s,pic[n].naturalHeight*s)}
  if(o.pot!=null&&has('bare')&&has('pot')){                                // up a little, over, and down again
   let u=ease(o.pot),i=pic.pot,lift=sin(PI*u);piece('bare',0,600)
   g.save();g.translate(X(283-113*u),Y(1012-15*lift));g.rotate(-.045*lift-.012*u);g.drawImage(i,(136-283)*s,(626-1012)*s,i.naturalWidth*s,i.naturalHeight*s);g.restore()
  }
  if(o.key!=null&&has('brass')){                                            // from the ring in the snow to the keyhole
   g.globalAlpha=1-(o.u??0);piece('ring',215,975);g.globalAlpha=1
   let u=ease(o.key),v=1-u,a=v*v*303+2*v*u*520+u*u*1008,b=v*v*1012+2*v*u*430+u*u*396,z=1+1.05*sin(PI*u*.86)-.3*u,i=pic.brass
   g.save();g.globalAlpha=1-K((o.u??0)*2.2);g.translate(X(a),Y(b));g.rotate(-.5*sin(PI*u)-.12*u);g.scale(z*(1-.62*ease((o.key-.72)/.28)),z);g.drawImage(i,-88*s,-37*s,177*s,75*s);g.restore()
  }
  if(o.name){                                                               // and on the brass, facing us and then not
   let shut=1-K((o.open??0)*1.6),wide=K((o.open??0)*1.6-.6),cut=(al,f)=>{if(al<=0)return;g.save();g.globalAlpha=al;f();plate(g,o.name,0,0,290,58,'#2f200de8','#f3d79a70');g.restore()}
   cut(shut,()=>{g.translate(X(721),Y(233));g.scale(s,s)});cut(wide,()=>{g.translate(X(531),Y(241));g.transform(.325*s,.112*s,0,.80*s,0,0)})
  }
  if(!quiet){g.save();g.globalCompositeOperation='lighter';glow(g,X(130),Y(400),430*s,'#ffb45a',.04+.06*waver(t,3));if(o.open)glow(g,X(800),Y(960),520*s,'#ffa84e',o.open*(.05+.06*waver(t*1.4,4)));g.restore()
   falling(g,w,h,t,1-.4*(o.open??0))}
 }
 g.globalAlpha=1
}
// what they wrote, by hand, on the card against the bread
const folds=new Map()
function fold(g,s,wide,high){
 let key=[s,wide,high,document.fonts?.check?.('20px Jost')].join('|');if(folds.has(key))return folds.get(key)
 let parts=s.split(' '),best=null
 for(let size=36;size>=11;size-=1){
  g.font=`400 ${size}px ${type}`;let rows=[],row=''
  for(let p of parts){
   if(g.measureText(p).width>wide){let k='';if(row){rows.push(row);row=''}for(let q of G.letters(p)){if(k&&g.measureText(k+q).width>wide){rows.push(k);k=''}k+=q}row=k;continue}
   let q=row?row+' '+p:p;if(row&&g.measureText(q).width>wide){rows.push(row);row=p}else row=q
  }
  if(row)rows.push(row);best=[size,rows];if(rows.length*size*1.17<=high&&(size<20||rows.length<=5))break
 }
 if(folds.size>30)folds.clear();folds.set(key,best);return best
}
function words2(g,X,Y,s,o){
 let {x,y,w,h}=NOTE,by=o.from?26:0;g.save();g.translate(X(x+w/2),Y(y+h/2));g.scale(s,s);g.globalAlpha=o.ink??1
 let [size,rows]=fold(g,o.line,w-36,h-34-by);g.fillStyle='#3a2413';g.textAlign='center';g.textBaseline='middle';g.direction=G.way(o.line);g.font=`400 ${size}px ${type}`
 rows.forEach((q,i)=>g.fillText(q,0,(i-(rows.length-1)/2)*size*1.17-by/2+size*.05))
 if(o.from){let q='— '+o.from;g.fillStyle='#6b4a2c';g.direction=G.way(o.from);letter(g,q,18,w-40);g.fillText(q,0,h/2-24)}
 g.restore()
}
const scene=(g,w,h,o)=>o.at==='street'?outside(g,w,h,o):inside(g,w,h,o)

/* ---- what you hear ---- */
let ac=null,muted=true,noise=null
function hiss(a){if(!noise||noise.sampleRate!==a.sampleRate){let n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0),r=rnd(3);for(let i=0;i<n;i++)x[i]=r()*2-1;noise=b}return noise}
function tone(a,out,t,hz,v,len,kind='sine',to){let o=a.createOscillator(),g=a.createGain();o.type=kind;o.frequency.setValueAtTime(hz,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len*.7);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05);o.onended=()=>g.disconnect()}
function puff(a,out,t,v,len,from,to,q=.7,kind='lowpass'){let s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=hiss(a);s.loop=true;f.type=kind;f.Q.value=q;f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+min(.012,len/3));g.gain.exponentialRampToValueAtTime(.0004,t+len);s.connect(f).connect(g).connect(out);s.start(t,(t*7.3)%1.7);s.stop(t+len+.05);s.onended=()=>g.disconnect()}
const hz=n=>440*2**((n-69)/12)
function piano(a,out,t,n,v,len=1.6){let f=hz(n);tone(a,out,t,f,v,len);tone(a,out,t,f*2.003,v*.36,len*.62);tone(a,out,t,f*3.01,v*.13,len*.34);puff(a,out,t,v*.10,.03,1800,700)}
// the elephant's one song. it isn't anybody else's
const song=[[0,69,2],[2,72,1],[3,65,3],[6,70,2],[8,74,1],[9,67,3],[12,69,1],[13,72,1],[14,77,1],[15,74,2],[17,72,1],[18,70,1],[19,69,1],[20,67,1],[21,65,3]],under=[53,50,55,48,53,50,48,53]
function play(a,out,t,beat,v,upto=99){for(let [b,n,d] of song)if(b<upto)piano(a,out,t+b*beat,n,v,max(1.1,d*beat*1.5));under.forEach((n,i)=>{if(i*3<upto){piano(a,out,t+i*3*beat,n,v*.55,2);piano(a,out,t+(i*3+1)*beat,n+(i===7?12:7),v*.3,1.2);piano(a,out,t+(i*3+2)*beat,n+12,v*.26,1.2)}})}
const step=(a,out,t,v=.09)=>{puff(a,out,t,v,.11,2300,900,1.1,'bandpass');puff(a,out,t+.075,v*.6,.09,1500,700,.9,'bandpass')}
const scrape=(a,out,t,v=.2)=>{for(let i=0;i<9;i++)puff(a,out,t+i*.034,v*(.5+.5*((i*7)%5)/4),.06,620+i*45,480+i*30,2.4,'bandpass');tone(a,out,t+.36,150,v*.9,.16,'sine',92);puff(a,out,t+.36,v*.5,.07,900,260)}
const clink=(a,out,t,v=.05)=>{[3140,4210,5330,3620].forEach((f,i)=>tone(a,out,t+i*.052,f,v*(1-i*.15),.34))}
const lock=(a,out,t,v=.2)=>{puff(a,out,t,v*.5,.04,3000,1200);tone(a,out,t+.02,420,v*.3,.05,'square');puff(a,out,t+.24,v,.05,1700,500);tone(a,out,t+.24,190,v*.8,.12,'sine',120)}
const creak=(a,out,t,v=.05)=>{for(let i=0;i<17;i++)puff(a,out,t+i*.045+(i%3)*.007,v*(.4+.6*sin(i/16*PI)),.034,430+i*17,390+i*17,9,'bandpass');tone(a,out,t+.95,96,v*2.2,.2,'sine',64)}
const pop=(a,out,t,r)=>{let v=.02+.07*r()**2;puff(a,out,t,v,.02+.03*r(),900+r()*3400,600+r()*900,1.6,'bandpass')}
let bed=null,due=0
function weather(){                                                        // a bit of wind outside, the fire inside
 if(!heard())return
 let want=stage==='room'||stage==='card'||stage==='later'?'fire':'wind';if(bed?.kind===want)return
 if(bed){let b=bed;b.g.gain.setTargetAtTime(.0001,ac.currentTime,.5);setTimeout(()=>{try{b.s.stop()}catch{}},2600)}
 let s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=hiss(ac);s.loop=true;f.type='lowpass';f.frequency.value=want==='fire'?230:340;g.gain.value=.0001;g.gain.setTargetAtTime(want==='fire'?.075:.05,ac.currentTime,.9);s.connect(f).connect(g).connect(ac.bus);s.start(0,.3);bed={kind:want,s,g};due=0
}
function crackle(t){if(bed?.kind!=='fire'||!heard())return;if(!due)due=t+.2;while(due<t+.12){let r=Math.random;pop(ac,ac.bus,ac.currentTime+max(0,due-t),r);if(r()<.3)pop(ac,ac.bus,ac.currentTime+max(0,due-t)+.05,r);due+=.09+r()*r()*1.25}}
const fx=(f,d=0,...a)=>{if(heard())f(ac,ac.bus,ac.currentTime+.02+d,...a)}
let retry=false
function wakeSound(){
 if(muted||asleep||document.hidden)return
 if(heard())return ac
 hush()
 let a
 function fail(){if(ac!==a&&ac)return;hush();retry=true;mark()}
 try{
  G.loud(true)
  a=ac=new(window.AudioContext||window.webkitAudioContext)()
  a.bus=a.createGain();a.lid=a.createDynamicsCompressor();a.lid.threshold.value=-14
  a.bus.connect(a.lid).connect(a.destination)
  function check(){
   if(ac!==a)return
   if(a.state==='running'){retry=false;mark();weather();wake()}
   else if(a.state==='interrupted'||a.state==='closed')fail()
  }
  a.onstatechange=()=>{if(a===ac&&a.state==='suspended'){fail();return}check()}
  a.resume().then(check,()=>{if(ac===a)fail()})
  check()
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},850)
 }catch{fail()}
 return ac
}
function heard(){return !muted&&ac&&ac.state==='running'}
function hush(){let a=ac;ac=null;bed=null;G.close(a);G.loud(false)}
$('#sound').onclick=()=>{
 if(heard()){muted=true;retry=false;hush()}
 else{muted=false;retry=false;wakeSound()}
 mark()
}
function mark(){let b=$('#sound');b.textContent=retry?'reintentar sonido':muted?'sin sonido':'con sonido';b.setAttribute('aria-pressed',!!heard())}

/* ---- where we're looking ---- */
let W=0,H=0,D=1,S=1,at='street',cam={x:GATE,y:560,s:0},go=null,tour=null,stage='home',pair={a:'step1',b:'',u:0},turn=null,ghost=null,raf=0,last=0,drag=null,glide=0,talking=null,card={to:'',from:'',line:''},origin='home',arrived=false,met=-1,answer='',feet=0,ink=1,passed=null,asleep=false
const size=()=>{let r=V.getBoundingClientRect();W=r.width||innerWidth;H=r.height||innerHeight;D=min(3,devicePixelRatio||1);if(W*H*D*D>4.2e6)D=Math.sqrt(4.2e6/(W*H));let w=round(W*D),h=round(H*D);if(V.width!==w||V.height!==h){V.width=w;V.height=h}S=max(.36,min(1.05,H*.00074))}
const side=()=>W<document.documentElement.clientWidth-2
const clear=()=>side()?H:max(H*.44,H-M.offsetHeight+22)                        // how much of the picture the words leave alone
const edge=s=>[min(SW/2,W/2/s),max(SW/2,SW-W/2/s)]
const aim=(x,y,s,row=.5)=>({x:K(x,...edge(s)),y:y+(H/2-clear()*row)/s,s})
const walkRow=(x,k=1)=>{let s=S*k*(side()?.86:1);return{x:K(x,...edge(s)),y:884-(min((side()?.9:.62)*H,clear()-6)-H/2)/s,s}}
// a picture that stands on its own: all of it on a phone, and on something wide the part that matters
function frame(x,y,k=1){
 let A=clear()+(side()?0:26),s=min(max(W/RW,A/RH),A/RH*1.55)*k,wide=RW*s,high=RH*s
 let X=wide<=W?RW/2:K(x,W/2/s,RW-W/2/s),top=high<=A?(A-high)/2:K(A/2-y*s,A-high,0)
 return{x:X,y:(H/2-top)/s,s}
}
const close=()=>{let A=clear(),s=min(W/(NOTE.w+46),A/(NOTE.h+70),2.6);return{x:NOTE.x+NOTE.w/2,y:NOTE.y+NOTE.h/2+(H/2-A*.52)/s,s}}
const open1=()=>{let A=clear(),s=min(W/740,max(W/GW,A/GH*1.15)),high=GH*s,wide=GW*s,top=high<=A?0:K(A/2-655*s,A-high,0);return{x:wide<=W?GW/2:K(530,W/2/s,GW-W/2/s),y:(H/2-top)/s,s}}
const spot={
 home:()=>walkRow(5400),street:()=>walkRow(cam.x),
 sign:()=>aim(5085,664,min(W/100,clear()/118,4.2),.52),pot:()=>aim(5345,628,min(W/190,clear()/215,3),.55),gate:()=>aim(5215,640,min(W/420,clear()/330,2.4),.55),
 step:()=>hand===0?frame(430,800):hand===1?frame(330,905,1.32):frame(700,650),room:()=>frame(560,800),card:close,later:()=>frame(560,720),answered:open1
}
const place=()=>stage==='home'?spot.home():stage==='gate'?(gateLook==='sign'?spot.sign():still.matches?spot.gate():spot.pot()):stage==='made'?spot.sign():spot[stage==='card'?'card':stage]()
let gateLook='sign'
function look(to,seconds=1.6){glide=0;tour=null;if(still.matches){cam={...to};go=null}else go={from:{...cam},to,at:now(),len:seconds};wake()}
// going through something: what we were looking at fades, and comes a little closer while it does
function through(where,seconds=.9,zoom=1.12){
 if(!still.matches&&V.width&&cam.s){let k=ghost?.k||el('canvas');k.width=V.width;k.height=V.height;k.getContext('2d').drawImage(V,0,0);ghost={k,at:now(),len:seconds,zoom}}
 at=where;go=null;tour=null;glide=0
}
function fade(a,b,seconds,after){pair={a,b,u:0};act2={};if(still.matches){pair={a:b,b:'',u:0};turn=null;after?.()}else turn={at:now(),len:seconds,after};wake()}
let act2={}                                                                 // whatever's in the air: the pot, or the key
function move(what,seconds,after){if(still.matches){act2={};after();wake();return}act2={[what]:0};turn={at:now(),len:seconds,after,what};wake()}
still.onchange=()=>{tour=null;glide=0;ghost=null;if(go){cam=go.to;go=null}if(turn){let f=turn.after;if(!turn.what)pair={a:pair.b,b:'',u:0};turn=null;f?.()}wake()}
function lay(){size();let p=place();if(go){go.to=p;return}if(stage==='street'&&cam.s)p.x=K(cam.x,...edge(p.s));cam=p}
function wake(){if(!raf&&!asleep&&!document.hidden)raf=requestAnimationFrame(tick)}
const even=u=>{let r=.07;return u<r?u*u/(2*r*(1-r)):u<1-r?(u-r/2)/(1-r):1-(1-u)**2/(2*r*(1-r))}
function state(t){return{at,...cam,t,name:origin==='home'?'':card.to,line:at==='room'?card.line:'',from:card.from,ink,...pair,...act2,open:pair.a==='step3'?1:pair.b==='step3'?pair.u:0}}
let shown=0
function tick(){
 raf=0;let t=now()
 if(t-shown<.0145&&!go&&!drag){wake();return}
 shown=t;let d=min(.05,t-last||.016),moving=false;last=t
 if(go){let u=K((t-go.at)/go.len),e=ease(u);cam={x:mix(go.from.x,go.to.x,e),y:mix(go.from.y,go.to.y,e),s:go.from.s*(go.to.s/go.from.s)**e};moving=true;if(u>=1){go=null;landed()}}
 else if(tour){let u=K((t-tour.at)/tour.len);cam.x=mix(tour.from,tour.to,even(u));moving=true;feetOn(t);passing();if(u>=1){let f=tour.done;tour=null;f?.()}}
 else if(abs(glide)>2&&!drag){cam.x=K(cam.x-glide*d/cam.s,...edge(cam.s));glide*=exp(-3.2*d);moving=true;if(abs(glide)<=2)settled()}
 if(turn){let u=K((t-turn.at)/turn.len),w=turn.what,f=turn.after;moving=true;if(w)act2[w]=u;else pair.u=ease(u);if(u>=1){turn=null;if(!w)pair={a:pair.b,b:'',u:0};f?.()}}
 c.setTransform(D,0,0,D,0,0);scene(c,W,H,state(t))
 if(ghost){let u=(t-ghost.at)/ghost.len;if(u>=1)ghost=null;else{let z=1+(ghost.zoom-1)*ease(u),w=W*z,h=H*z;c.globalAlpha=1-ease(u);c.drawImage(ghost.k,(W-w)/2,(clear()/2)*(1-z),w,h);c.globalAlpha=1;moving=true}}
 if(talking)point()
 crackle(t)
 if((moving||!still.matches)&&!document.hidden&&!asleep)wake()
}
function resize(){drag=null;glide=0;if(tour){let f=tour;tour=null;lay();if(stage==='street')tour=f}else lay();wake()}
addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize)

/* ---- walking ---- */
const PACE=235
function stroll(){
 if(stage!=='street')return
 let to=!arrived&&cam.x>GATE+60?GATE:cam.x>END+30?END:BUS
 quietSay()
 if(still.matches){                                                        // no gliding: from one window to the next
  let a=people.filter(p=>to===BUS?p[0]>cam.x+30:p[0]<cam.x-30).sort((p,q)=>abs(p[0]-cam.x)-abs(q[0]-cam.x)),p=a.find(p=>abs(p[0]-cam.x)>200)||a[0]
  if(!arrived&&cam.x>GATE&&(!p||p[0]<GATE+500)){arrive();return}
  if(p){cam=walkRow(p[0]);talk(p)}
  wake();return
 }
 go=null;glide=0;cam={...walkRow(cam.x)};let x=K(to,...edge(cam.s));tour={from:cam.x,to:x,at:now(),len:max(1.5,abs(x-cam.x)/PACE),done(){pace();if(!arrived&&to===GATE)arrive();else if(to!==GATE)corner()}};pace();wake()
}
function pace(){let b=B.querySelector('.walk');if(b)b.textContent=tour?'parar un momento':'seguir caminando'}
function feetOn(t){if(heard()&&t>feet){feet=t+.47;step(ac,ac.bus,ac.currentTime+.01,.05+.02*Math.random())}}
function passing(){                                                         // whoever's window it is says something
 if(talking||!tour)return
 let p=people.find(p=>p[1]>450&&p[2]>90&&p!==passed&&p[3]!=='la casita blanca'&&abs(p[0]-cam.x)<26);if(p){passed=p;talk(p)}
}
function settled(){if(stage==='street'&&!arrived&&abs(cam.x-GATE)<170)arrive()}
function landed(){if(stage==='street')settled()}
function corner(){if(stage==='street')words('esa es toda la calle.','todos están en casa.','',button('regresar caminando',act(stroll),1,'walk'),button('¿quién está en casa?',directory),button('volver a la casita',act(back)))}
function back(){quietSay();arrived=true;arrive()}

/* ---- saying hello ---- */
function point(){
 let [x,y,r]=talking,a=(x-cam.x)*cam.s+W/2;if(a<-30||a>W+30){quietSay();return}
 let b=(y-r*.8-cam.y)*cam.s+H/2,w=say.offsetWidth,h=say.offsetHeight,l=K(a-w/2,8,max(8,W-w-8)),t=max(58,b-h-10)
 say.style.setProperty('--tail',K(a-l,18,max(18,w-18))+'px');say.style.transform='translate('+round(l)+'px,'+round(min(t,max(58,H-h-8)))+'px)'
}
const greeting=p=>p[3]+' · '+p[4]
function directory(){tour=null;glide=0;pace();quietSay();G.bigger(people.map(greeting).join('\n\n'))}
function talk(p){
 clearTimeout(talk.id);talking=p;let s=greeting(p);say.textContent=s;say.className='on';point();wake()
 if(heard()){let t=ac.currentTime+.02,o=ac.bus,n=p[3]
  if(p===people[19]){play(ac,o,t+.2,.42,.075,6);piano(ac,o,t+.2+6*.42,71,.07,1);piano(ac,o,t+.2+7.6*.42,70,.075,1.6)}
  else if(p===people[4])[[0,67],[.17,72],[.34,76]].forEach(([d,m])=>tone(ac,o,t+d,hz(m),.05,.7,'triangle'))
  else if(p===people[9])[[0,81],[.14,83],[.28,84],[.5,81]].forEach(([d,m])=>tone(ac,o,t+d,hz(m),.016,.22,'sawtooth'))
  else tone(ac,o,t,330+(p[0]*7)%240,.045,.16,'triangle')}
 talk.id=setTimeout(quietSay,1700+s.length*50)
}
function quietSay(){clearTimeout(talk.id);say.className='';talking=null}
function hello(){tour=null;pace();met=(met+1)%people.length;let p=people[met];look(walkRow(p[0]),.9);talk(p)}
V.addEventListener('pointerdown',e=>{
 if(e.button>0||drag)return
 glide=0;if(tour){tour=null;pace()}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:cam.x,moved:false,lx:e.clientX,lt:now(),v:0};try{V.setPointerCapture(e.pointerId)}catch{}
})
V.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=e.clientX-drag.x;if(!drag.moved&&hypot(d,e.clientY-drag.y)<9)return
 drag.moved=true
 if(stage==='street'){go=null;cam=walkRow(cam.x);cam.x=K(drag.cx-d/cam.s,...edge(cam.s));let t=now();if(t>drag.lt)drag.v=mix(drag.v,(e.clientX-drag.lx)/(t-drag.lt),.5);drag.lx=e.clientX;drag.lt=t;feetOn(t);wake()}
})
const drop=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let d=drag;drag=null
 if(e.type!=='pointerup')return
 wakeIfAsked()
 if(d.moved){if(now()-d.lt<.09&&!still.matches)glide=K(d.v,-1700,1700);if(abs(glide)<=2)settled();wake();return}
 let r=V.getBoundingClientRect();tapped((e.clientX-r.left-W/2)/cam.s+cam.x,(e.clientY-r.top-H/2)/cam.s+cam.y)
}
V.addEventListener('lostpointercapture',drop);addEventListener('pointerup',drop);addEventListener('pointercancel',drop)
function tapped(x,y){
 if(stage==='home'){if(x<5440&&x>5030&&y>380)toGate();else nearest(x,y);return}
 if(stage==='street'){if(x>5040&&x<5440&&y>380&&y<820)back();else nearest(x,y);return}
 if(stage==='gate'){if(gateLook==='pot'||still.matches)toStep();return}
 if(stage==='step')return next()
 if(stage==='room')return readCard()
 if(stage==='answered'){G.bigger(answer+'\n— '+card.to);return}
 if(stage==='card'||stage==='later'){if(x>NOTE.x-20&&x<NOTE.x+NOTE.w+20&&y>NOTE.y-20&&y<NOTE.y+NOTE.h+20){let s=state(0);if(s.line)G.bigger(s.line+(s.from?'\n— '+s.from:''))}}
}
function nearest(x,y){let best=null,d=1;for(let p of people){let q=hypot(x-p[0],y-p[1])/max(p[2]*1.15,24/cam.s);if(q<d){d=q;best=p}}if(best)talk(best);else quietSay()}
V.addEventListener('keydown',e=>{
 let k=e.key
 if((k==='ArrowLeft'||k==='ArrowRight')&&stage==='street'){e.preventDefault();if(tour){tour=null;pace()}look({...walkRow(cam.x+(k==='ArrowLeft'?-240:240))},.4)}
 else if(k==='Enter'||k===' '){e.preventDefault();wakeIfAsked();if(stage==='street')hello();else B.querySelector('.gold')?.click()}
})

/* ---- one thing after another ---- */
const button=(s,does,gold,extra)=>{let b=el('button');b.type='button';b.textContent=s;b.onclick=does;b.className=[gold?'gold':'',extra||''].join(' ').trim();return b}
function words(title,p='',tip='',...b){
 let move=B.contains(document.activeElement)
 $('#news').textContent=move?'':[title,p].filter(Boolean).join(' ')
 T.textContent=title;P.textContent=p;$('#tip').textContent=tip;B.replaceChildren(...b);B.hidden=!b.length;$('#post').hidden=true;$('#awake').hidden=true;M.scrollTop=0
 if(move)T.focus({preventScroll:true})
}
const wakeIfAsked=()=>{if(!muted&&!heard())wakeSound()}
document.addEventListener('click',e=>{if(e.target!==$('#sound')&&e.isTrusted)wakeIfAsked()},true)
const act=f=>()=>{wakeIfAsked();f()}
const views={street:'una calle en una tarde de enero. todas las ventanas están prendidas y en todas hay alguien, menos en una.',step:'una puerta verde, una maceta en el escalón y una llave.',open:'la casita blanca, con la reja y la puerta abiertas y la luz de la lámpara en el camino. unas huellas, de ida.',room:'un cuartito con la chimenea prendida. un sillón, una lámpara y, en la mesa, un pan con una tarjeta recargada.'}
const see=n=>V.setAttribute('aria-label',views[n])
const name=()=>iso(card.to||'tú'),by=()=>iso(card.from)
function enter(s,where){stage=s;quietSay();drag=null;see(where);weather()}
function front(){
 enter('home','street');at='street';arrived=false;pair={a:'step1',b:'',u:0};ink=1
 words('la llave está debajo de la maceta','déjale a alguien la llave de una casita con la chimenea prendida. quiere decir lo que dice: ven cuando quieras.','',button('dejarle una a alguien',openMaker,1),button('caminar por la calle',act(bus)))
 size();cam=spot.home();wake()
}
function doorbell(){                                                        // somebody's opened their link
 enter('home','street');stage='street';at='street';arrived=false
 words(card.from?put('{name}, {from} te dejó una llave.',{name:name(),from:by()}):put('{name}, te dejaron una llave.',{name:name()}),'acabas de bajar del autobús. son diez para las seis y todos están en casa. camina hasta que encuentres tu nombre.','',button('caminar',act(along),1),button('llévame directo',act(()=>{arrived=true;arrive()})))
 size();cam=walkRow(BUS);wake();ahead('street-5','street-4','step1','step2','pot','bare','brass','ring','step3','room','later','street-3','street-2','street-1')
}
function bus(){enter('street','street');at='street';arrived=false;size();if(!still.matches)through('street',.8,1);cam=walkRow(BUS);along();ahead('street-6','street-5','street-4','step1','step2','pot','bare','brass','ring','step3','room','street-3','street-2','street-1')}
function along(){
 words('son diez para las seis.','toca una ventana, si quieres. no les molesta.','',button('parar un momento',act(()=>{if(tour){tour=null;pace()}else stroll()}),1,'walk'),button('¿quién está en casa?',directory),button(origin==='home'?'ir a la casita':'llévame directo',act(()=>{arrived=true;arrive()})))
 lay();stroll()
}
function toGate(){arrived=true;arrive()}
function arrive(){
 arrived=true;enter('gate','street');tour=null;ahead('step1','step2','pot','bare','brass','ring','step3','room','later')
 let mine=card.to&&origin!=='home';gateLook='sign'
 words(mine?put('{name}. esta es la tuya.',{name:name()}):'esta todavía no tiene nombre.',mine?'es la única donde no hay nadie.':'podrías ponerle uno.','',...first(mine))
 look(still.matches?spot.gate():spot.sign(),1.9)
 clearTimeout(arrive.id);if(!still.matches)arrive.id=setTimeout(()=>{if(stage==='gate'){gateLook='pot';look(spot.pot(),1.7);$('#tip').textContent='hay algo debajo de esa maceta.'}},4300)
 else $('#tip').textContent='hay algo debajo de esa maceta.'
}
const first=mine=>[button('mirar debajo de la maceta',act(toStep),1),...(mine?[]:[button('dejarle una a alguien',openMaker)]),button('seguir caminando',act(on))]
function on(){enter('street','street');arrived=true;words('la calle sigue.','toca una ventana, si quieres.','',button('parar un momento',act(()=>{if(tour){tour=null;pace()}else stroll()}),1,'walk'),button('¿quién está en casa?',directory),button('volver a la casita',act(back)));lay();look(walkRow(4900),1.2);clearTimeout(on.id);on.id=setTimeout(()=>{if(stage==='street'&&!drag&&!tour)stroll()},still.matches?0:1250)}
let hand=0
function toStep(){
 if(stage==='step')return
 clearTimeout(arrive.id);hand=0;act2={};enter('step','step');pair={a:'step1',b:'',u:0};through('step',.95,1.5)
 words('anda.','nadie se va a enojar.','',button('mover la maceta',act(next),1));size();cam=spot.step();cam.s*=.94;look(spot.step(),1.6)
}
function next(){
 if(stage!=='step'||turn)return
 if(hand===0){hand=1;fx(scrape);pair={a:'step2',b:'',u:0};move('pot',.85,()=>{pair={a:'step2',b:'',u:0};act2={}});words('ahí está.','siempre estuvo aquí.','',button('tomar la llave',act(next),1));look(spot.step(),1.25)}
 else if(hand===1){hand=2;fx(clink);fx(lock,.95);fx(creak,1.4);words('pasa, pasa.','no hace falta tocar. para eso es la llave.','',button('entrar',act(next),1));look(spot.step(),1.5);move('key',1.15,()=>{if(stage!=='step'||hand!==2)return;if(still.matches){fade('step2','step3',0);return}pair={a:'step2',b:'step3',u:0};act2={key:1};turn={at:now()+.12,len:1.5,after(){act2={}}}})}
 else goIn()
}
function goIn(){
 clearTimeout(arrive.id);enter('room','room');ink=1;act2={};turn=null;pair={a:'room',b:'later',u:0};through('room',1.3,1.6)
 words('estás en tu casa.','hay pan debajo del trapo y una tarjeta en la mesa.','',button('leer la tarjeta',act(readCard),1));size();cam=spot.room();look(spot.room(),.1)
}
function readCard(){
 enter('card','room');let line=card.line||lines[0]
 words(card.from?put('de {name}.',{name:by()}):'es para ti.','','toca la tarjeta para ver la letra más grande.',button('sentarme un rato',act(sit),1));$('#news').textContent=line+(card.from?' — '+card.from:'');lay();look(spot.card(),1.9)
}
function sit(){
 enter('later','room');fade('room','later',still.matches?0:7)
 let b=origin==='sent'?[button(card.from?put('decirle algo a {name}',{name:by()}):'dejar un recado',openCoat,1)]:origin==='made'?[button('volver a mandarla',result,1)]:[button('dejarle una a alguien',openMaker,1)]
 words('el reloj no tiene manecillas.','así nadie puede decir que ya es tarde. quédate lo que quieras.','',...b,button('salir otra vez',act(out)),...(origin==='sent'?[button('dejarle una llave a alguien',openMaker)]:[]));$('#awake').hidden=origin==='made'
 lay();look(spot.later(),still.matches?0:5.5)
 clearTimeout(sit.id);sit.id=setTimeout(()=>{if(stage!=='later')return;if(heard()&&ac.wall===undefined){let f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=620;ac.wall=f.connect(ac.bus)&&f;play(ac,f,ac.currentTime+.1,.62,.16)}
  $('#tip').textContent=heard()?'es la elefanta de la cuadra. hoy le salió la canción completa.':'a la elefanta de la cuadra hoy le salió la canción completa. se oye si prendes el sonido.';look(spot.later(),1.6)},still.matches?600:6500)
}
function out(){through('street',1,1.05);enter('street','street');arrived=true;words('la lámpara se queda prendida.','la llave es tuya. la próxima vez también va a estar aquí.','',button('seguir caminando',act(()=>{if(tour){tour=null;pace()}else stroll()}),1,'walk'),button('¿quién está en casa?',directory),button('volver a entrar',act(goIn)));size();cam=walkRow(5400);wake()}

/* ---- leaving one for somebody ---- */
const Q=$('#maker'),choices=[],replies=[]
let picked=0,said=0,file=null,job=null
const press=()=>choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===picked&&!$('#own').value.trim()))
const press2=()=>replies.forEach((b,i)=>b.setAttribute('aria-pressed',i===said&&!$('#note').value.trim()))
lines.forEach((s,i)=>{let b=button(s,()=>{picked=i;$('#own').value='';press()});choices.push(b);$('#lines').append(b)})
answers.forEach((s,i)=>{let b=button(s,()=>{said=i;$('#note').value='';press2();clearReply()});replies.push(b);$('#answers').append(b)})
$('#own').oninput=press;$('#to').oninput=()=>{$('#error').textContent=''}
function fits(s,n){return !s||G.letters(s).length<=n&&/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&!/[\ud800-\udfff]/u.test(s)}
const compact=s=>s.replace(bad,' ').replace(/\s+/gu,' ').trim()
function checked(fields,x,info){
 for(let [q,n] of fields)if(!fits(compact($(q).value),n)){info.textContent=put('hasta {n} letras, por favor.',{n});$(q).focus();return false}
 if(G.write(x).length>4096){info.textContent='un poco más corto para que quepa en el enlace.';return false}
 return true
}
G.fit(Q);G.fit($('#coat'))
const point1=matchMedia('(any-pointer:coarse)').matches
function openMaker(){press();$('#error').textContent='';job?.abort();if(tour){tour=null;pace()}Q.showModal();if(!point1)$('#to').focus()}
$('#back').onclick=()=>Q.close()
$('#card').onsubmit=e=>{
 e.preventDefault()
 let to=tidy($('#to').value,14)
 if(!to){$('#error').textContent='falta el nombre para la reja.';$('#to').focus();return}
 let from=compact($('#from').value),line=compact($('#own').value)||lines[picked]
 if(!checked([['#to',14],['#from',14],['#own',80]],['k',to,from,line],$('#error')))return
 card={to,from,line};origin='made';file=null;Q.close();result()
}
const link=()=>location.origin+'/es/thekey/you/#'+G.write(['k',card.to,card.from,card.line])
function result(){
 clearTimeout(arrive.id);clearTimeout(sit.id);if(at!=='street')through('street',.9,1.05);enter('made','street');arrived=true;gateLook='sign';$('#bad').textContent=''
 words('ya está debajo de la maceta.',card.line+(card.from?' — '+by():''));$('#post').hidden=false;I.textContent='';$('#link').hidden=true;F.textContent=file?'mandarlo o guardarlo':'en video';size();cam=spot.sign();wake();T.focus({preventScroll:true})
 try{history.replaceState(null,'',home);address=location.href}catch{}
}
$('#change').onclick=()=>{$('#to').value=card.to;$('#from').value=card.from;if(!lines.includes(card.line))$('#own').value=card.line;openMaker()}
$('#send').onclick=()=>G.send(link(),{info:I,box:$('#link')})
$('#try').onclick=act(()=>{job?.abort();through('street',.8,1);doorbell()})

/* ---- and leaving word ---- */
function clearReply(){$('#status2').replaceChildren();$('#link2').hidden=true;$('#link2').value=''}
$('#note').oninput=()=>{press2();clearReply()}
function openCoat(){press2();clearReply();$('#coat').showModal()}
$('#backcoat').onclick=()=>$('#coat').close()
$('#leave').onclick=()=>{
 let x=['a',card.to,card.from,compact($('#note').value)||answers[said]]
 if(!checked([['#note',60]],x,$('#status2')))return
 G.send(location.origin+'/es/thekey/you/#'+G.write(x),{info:$('#status2'),box:$('#link2')})
}

/* ---- the whole evening in sixteen seconds ---- */
const seconds=16
let over=null
function movie(g,t,q){
 let w=864,h=1080,base={t:t+20,name:q.to,line:q.line,from:q.from,ink:1},s=.98,row=(y,z,f)=>y+(h/2-f)/z,a
 let doors=has('step3'),IN=doors?10.3:7.6
 let street=()=>{
  if(t<4.3){let u=even(K(t/4.3));a={x:mix(7650,GATE,u),y:row(884,s,905),s}}
  else if(t<5.4){let u=ease((t-4.3)/1.1),z=s*(6/s)**u;a={x:mix(GATE,5085,ease(u*1.4)),y:mix(row(884,s,905),row(664,6,470),u),s:z}}
  else if(t<6.7){let z=6+.25*(t-5.4);a={x:5085,y:row(664,z,470),s:z}}
  else{let u=ease((t-6.7)/1),z=mix(6.3,3.7,u);a={x:mix(5085,5342,u),y:mix(row(664,6.3,470),row(630,3.7,500),u),s:z}}
  return{at:'street',...base,...a}
 }
 let onstep=()=>{                                                           // the whole door, down to the pot, up to the lock
  let P=[[7.4,373,849,1.1],[8,330,880,1.42],[8.7,330,900,1.5],[9.35,860,520,1.42],[10.1,700,560,1.05],[10.8,760,560,1.5]],n=max(0,min(P.length-2,P.findIndex((p,i)=>t<(P[i+1]?.[0]??99)))),[p,q]=[P[n],P[n+1]],u=ease((t-p[0])/(q[0]-p[0])),z=mix(p[3],q[3],u),v=ease((t-9.4)/.75)
  return{at:'step',...base,x:K(mix(p[1],q[1],u),w/2/z,RW-w/2/z),y:row(mix(p[2],q[2],u),z,500),s:z,a:t<7.95?'step1':'step2',b:t>9.4?'step3':'',u:v,open:t>9.4?v:0,pot:t>=7.95&&t<8.62?(t-7.95)/.67:null,key:t>=8.72?K((t-8.72)/.62):null}
 }
 let room=()=>{let u=ease((t-IN-.7)/2),z=.8*(2.55/.8)**u;return{at:'room',...base,a:'room',b:'later',u:0,x:mix(561,580,u),y:mix(690,row(1118,2.55,455),u),s:z}}
 let two=(A,B,u)=>{scene(g,w,h,A);if(u<=0)return;over||=el('canvas');if(over.width!==w){over.width=w;over.height=h}scene(over.getContext('2d',{alpha:false}),w,h,B);g.globalAlpha=u;g.drawImage(over,0,0);g.globalAlpha=1}
 if(doors){if(t<7.8)two(street(),onstep(),ease((t-7.4)/.4));else two(onstep(),room(),ease((t-IN)/.6))}else two(street(),room(),ease((t-IN)/.6))
 let text=(s,y,size,al,most=2)=>{if(al<=0||!s)return;g.save();g.globalAlpha=al;g.fillStyle='#fff6e3';g.shadowColor='#000c';g.shadowBlur=14;g.textAlign='center';g.textBaseline='alphabetic';g.direction=G.way(s);let r=G.fold(s,24,most);r.forEach((x,i)=>{letter(g,x,size,780);g.fillText(x,432,y+(i-r.length+1)*size*1.14)});g.restore()}
 let band=(al,y)=>{if(al<=0)return;let e=g.createLinearGradient(0,y,0,1080);e.addColorStop(0,'#0d0f1a00');e.addColorStop(1,'#0d0f1ae0');g.globalAlpha=al;g.fillStyle=e;g.fillRect(0,y,w,1080-y);g.globalAlpha=1}
 let one=1-ease((t-6.6)/.5),end=ease((t-IN-2.6)/.7);band(one+end,760)
 text(q.from?put('{from} te dejó una llave.',{from:iso(q.from)}):'te dejaron una llave.',1015,60,one);text('ven cuando quieras.',1015,60,end)
}
async function track(){
 let O=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=new O(1,48000*seconds,48000),out=a.createGain(),lid=a.createDynamicsCompressor(),r=rnd(9);lid.threshold.value=-14;out.gain.value=1.5;out.connect(lid).connect(a.destination)
 let doors=has('step3'),IN=doors?10.3:7.6
 for(let t=.25;t<4.2;t+=.44)step(a,out,t,.12);play(a,out,.4,.52,.11,9);if(doors){scrape(a,out,7.97,.24);clink(a,out,8.72,.06)}lock(a,out,IN-1.05,.24);creak(a,out,IN-.85,.06)
 for(let t=IN+.2;t<15.8;t+=.08+r()*r()*.9)pop(a,out,t,r);for(let t=IN+.4;t<13.4;t+=1.7)puff(a,out,t,.03,2.4,240,200);play(a,out,IN+.9,.5,.12,12)
 return a.startRendering()
}
async function shareFile(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 let a=el('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
const all=['strip','street-6','street-5','street-4','street-3','street-2','street-1','step1','step2','pot','bare','brass','ring','step3','room','later']
const ready=async n=>{let i=get(n);if(!i.complete||!i.naturalWidth)await new Promise(f=>{i.addEventListener('load',()=>f(),{once:true});i.addEventListener('error',()=>setTimeout(f,3500),{once:true})});try{await i.decode?.()}catch{}}
F.onclick=async()=>{
 if(job)return job.abort()
 if(file)return shareFile(file)
 let q={...card},me=job=new AbortController,signal=me.signal,rest=[...$('#post').querySelectorAll('button')].filter(b=>b!==F)
 rest.forEach(b=>b.disabled=true);I.textContent=''
 let on=x=>{if(job===me)F.textContent=put('cancelar · {n}%',{n:round(K(x)*100)})}
 on(0)
 try{
  let m=await import('/weightless/movie.js'),sound=null,spec={width:864,height:1080,fps:30,bitrate:4800000}
  await Promise.all([document.fonts?.ready,...all.filter(n=>!/-[123]$/.test(n)).map(ready)])
  try{sound=await track();if(!(await m.canFilm({...spec,sound})).ok)sound=null}catch{sound=null}
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  let out=await m.film({...spec,seconds,signal,sound,onProgress:on,draw:(g,t)=>movie(g,t,q)})
  if(!signal.aborted){file=new File([out.blob],out.blob.type.startsWith('video/webm')?'your-key.webm':'your-key.mp4',{type:out.blob.type});if(!sound)I.textContent='video sin sonido'}
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{if(job===me){job=null;rest.forEach(b=>b.disabled=false);F.textContent=file?'mandarlo o guardarlo':'en video'}}
}

/* ---- opening the door ---- */
let address
function open(){
 address=location.href;clearTimeout(arrive.id);clearTimeout(sit.id);clearTimeout(on.id);$('#bigger[open]')?.close()
 go=drag=tour=turn=ghost=null;glide=0;quietSay();file=null;act2={};pair={a:'step1',b:'',u:0};answer='';met=-1
 $('#note').value='';$('#card').reset();said=picked=0;clearReply()
 job?.abort();Q.open&&Q.close();$('#coat').open&&$('#coat').close();$('#bad').textContent='';card={to:'',from:'',line:''};origin='home';$('#post').hidden=true
 if(location.hash.length>1||/\/you\/?$/.test(location.pathname)){
  try{
   let a=G.read(),s=(x,n)=>{if(typeof x!=='string'||tidy(x,n)!==x||!fits(x,n))throw 0;return x}
   if(!Array.isArray(a)||!['k','a'].includes(a[0])||a.length!==4)throw 0
   let to=s(a[1],14),from=s(a[2],14),line=s(a[3],a[0]==='k'?80:60);if(!to||!line)throw 0
   if(a[0]==='a'){                                                         // they've left word
    card={to,from,line:''};answer=line;origin='returned';enter('answered','open');at='open';pair={a:'open',b:'',u:0}
    words(line,put('{name} encontró la llave.',{name:iso(to)}),line===answers[0]?'te da tiempo de poner el café.':'',button('dejarle una a alguien más',openMaker,1),button('caminar por la calle',act(()=>{origin='home';bus()})));size();cam=spot.answered();if(!still.matches){let p={...cam};cam.s*=.9;look(p,3.2)}wake();return
   }
   card={to,from,line};origin='sent';doorbell();return
  }catch{card={to:'',from:'',line:''};origin='home';front();$('#bad').textContent='falta un pedazo de este enlace y no se sabe de quién es la llave. pide que te lo manden completo otra vez.';return}
 }
 front()
}
G.nap(()=>{asleep=true;cancelAnimationFrame(raf);raf=0;drag=null;glide=0;hush()},gap=>{
 asleep=false
 for(let x of [go,tour,turn,ghost])if(x)x.at+=gap
 if(address!==location.href)open()
 wake()
})
function navigate(){if(address!==location.href)open()}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
document.fonts?.load?.('500 20px Jost').then(()=>{folds.clear();wake()}).catch(()=>{});document.fonts?.ready?.then(()=>{folds.clear();wake()})
window.THEKEY={draw:(g,w,h,o)=>scene(g,w,h,{t:20,ink:1,...o}),movie:(g,t)=>movie(g,t,{to:'mo',from:'sam',line:lines[0]}),seconds,ready:()=>Promise.all(all.map(ready)),get state(){return{stage,at,cam,hand,arrived,tour:!!tour}}}
addEventListener('pageshow',wakeIfAsked)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakeIfAsked()})
mark();size();open()
})()
