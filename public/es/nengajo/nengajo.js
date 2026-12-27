/* A new year’s card the way it’s done in Japan, where everybody writes them in December, the post office keeps every one, and on the morning of January 1 they all arrive at once in a bundle with a rubber band. 2027 is the year of the sheep, so the four prints are sheep: one noble, one that has got into the kotatsu and eaten the mandarins, one on a mountain at first sunrise, one in fresh snow. Whoever opens the link before their own January 1 meets a very correct crane in a postal cap, who says who it’s from and won’t say what’s on it. A mandarin doesn’t help. At midnight where they are the same link delivers it, with a card from the dentist and one from the bicycle shop on top. The lottery number along the bottom is worked out from the link, and the crane draws it on the spot. For somebody who lost somebody this year there’s a quiet winter card instead, from January 8, because in Japan nobody sends a new year’s card to a house in mourning. In English and in Japanese. The words are in the link and nowhere else: pointcast.xyz/nengajo/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('main canvas'),D=$('#maker'),F=$('#film'),
 info=$('#status'),box=$('#link'),nav=$('nav'),fields=[$('#to'),$('#from'),$('#note')],
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,sin,cos,PI,abs,floor}=Math,
 K=x=>min(1,max(0,x)),E=x=>K(x)**2*(3-2*K(x)),now=()=>performance.now()/1000,
 jan=new Date(2027,0,1).getTime(),eighth=new Date(2027,0,8).getTime(),spring=new Date(2027,1,4).getTime(),
 winter=a=>a[0]>=4,due=a=>+new Date(2027,0,winter(a)?8:1),
 ink='#163042',red='#c3422d',paper='#fff1d0',snow='#fff9e5',gold='#efb44d',sea='#287270',
 serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",Georgia,serif'
let ja=/^ja\b/i.test(navigator.language),a,broken,mode,t=0,last=now(),away=false,busy=false,
 muted=false,trial=false,bribed=false,won=false,reverse=false,single=false,ac,file,job
const L=(en,jp)=>ja?jp:en,put=(id,s)=>$('#'+id).textContent=s
const prints=()=>[
 L('al frente del rebaño','群れの長'),L('la última mandarina · kotatsu','こたつと最後のみかん'),
 L('primer amanecer · hatsuhinode','初日の出'),L('nieve recién caída','新雪'),L('una postal de invierno','冬の便り')]
const greeting=v=>[
 '明けましておめでとうございます',v[1]?'今年もよろしく':'本年もよろしくお願いいたします',v[5]?'令和九年一月':'令和九年元旦']
const phrases=v=>winter(v)?[v[0]===4?'寒中お見舞い申し上げます':'余寒お見舞い申し上げます']:greeting(v)
const sample=[2,1,'美咲','春','今年は一緒に海を見に行こうね']
const example=[2,1,'sam','jo','este año, tú y yo, a ver el mar.']
let visit=1
function arriveAtDesk(){
 visit=1
 try{
  let key='nengajo.'+ticket(a)
  visit=min(3,(Number(localStorage.getItem(key))||0)+1)
  localStorage.setItem(key,String(visit))
 }catch{}
}
const limits=[18,18,56],clean=s=>s.trim().replace(/\s+/gu,' ')
function good(s,n){
 return typeof s==='string'&&s.length<=512&&s===clean(s)&&/[^\s\p{M}\p{Cf}]/u.test(s)&&
 !/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&G.letters(s).length<=n
}
function check(v){
 if(!Array.isArray(v)||!(v.length===5||v.length===6&&v[5]===1&&v[0]<4)||!Number.isInteger(v[0])||v[0]<0||v[0]>5||
 ![0,1].includes(v[1])||!limits.every((n,i)=>good(v[i+2],n))||G.write(v).length>4096)throw 0
 return v.slice()
}
function ticket(v){
 let n=7
 for(let x of G.write(v))n=(n*131+x.charCodeAt(0))%1000003
 return String(n%1000000).padStart(6,'0')
}
const prize=v=>[L('una mandarina','みかん一個'),L('un sello postal','切手一枚'),L('un calcetín calentito. uno solo.','あったかい靴下 片方')][+ticket(v)%3]
const address=s=>/(?:様|さま|さん|ちゃん|くん|先生|御中|各位|殿|へ)$/.test(s)?s:s+' 様'
const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
let c
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,s,w){
 let q=new Path2D('M'+s)
 if(w){c.lineWidth=w;c.strokeStyle=f;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function txt(s,x,y,n,f=ink,w=270,font='Jost,system-ui,sans-serif'){
 c.textAlign='center';c.direction=G.way(s);c.fillStyle=f;c.font='500 '+n+'px '+font;c.fillText(s,x,y,w)
}
function vertical(s,x,y,z,room,f=ink){
 let g=G.letters(s),n=min(z,room/g.length)
 g.forEach((v,i)=>{
  let small=/^[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ]$/.test(v)
  at(x+(small?.09*n:0),y+(i+(small?.41:.5))*n,v==='ー'?PI/2:0)
  txt(v,0,.35*n,n*.94,f,n,serif);pop()
 })
}
function sky(y,h,...inks){
 let f=c.createLinearGradient(0,y,0,h)
 inks.forEach((k,i)=>f.addColorStop(i/(inks.length-1),k));return f
}
const tiles=new Map()
function tile(k,w,h,fn){
 if(!tiles.has(k)){
  let old=c,b=document.createElement('canvas');b.width=w*2;b.height=h*2
  c=b.getContext('2d');c.scale(2,2);c.lineJoin=c.lineCap='round';fn();c=old;tiles.set(k,b)
 }
 return tiles.get(k)
}
function grain(){
 let r=seed(92),im=c.createImageData(800,1000)
 for(let i=0;i<im.data.length;i+=4){
  im.data.fill(r()<.52?32:255,i,i+3);im.data[i+3]=r()*32
 }
 c.putImageData(im,0,0)
 for(let i=0;i<3200;i++){
  at(r()*400,r()*500,r()*.9-.45);rect(i%3?'#fffbe326':'#38251214',0,0,1+r()*7,.35);pop()
 }
}
function wood(){
 let r=seed(43)
 rect(sky(0,500,'#143943','#28615e','#123442'),0,0,400,500)
 for(let j=0;j<400;j++){
  let x=r()*400
  at(x,0);p(j%2?'#ebddaa0a':'#0a232c14','0 0q-9 132 3 249t-1 254',r()*2);pop()
 }
 p('#091e292e','0 0H284L0 323Z')
}
function seal(x,y,s,word='未'){
 at(x+1,y-1,.035,s/26)
 p(red,'-13 -12L12 -13L13 12L-12 13Z')
 p(paper,'-10 -10H10V10H-10Z',1)
 txt(word,0,6,17,paper,18,serif);pop()
}
// The fleece is cut in little scallops. Only a few take the blue ink.
function sheep(x,y,z,dir=1,eating=false){
 at(x,y,0,z*dir,z)
 const wool='#fff5d8',line='#375661',horn='#ad6239'
 dot('#18364344',-4,2,81,7)
 for(let i of [-54,-39,35,50]){
  at(i,-32,i<0?.09:-.06)
  p(ink,'-8 -13H8L4 26L10 32H-5Z');rect(wool,-6,-12,11,31);pop()
 }
 dot(wool,-74,-67,17,9,-.45)
 for(let j=0;j<2;j++){
  let f=j?wool:line
  at(0,j?-1:0,0,j?1:1.022)
  dot(f,-6,-64,71,44)
  for(let i=0;i<22;i++){
   let a=i*PI/11
   dot(f,-6+61*cos(a),-64+36*sin(a),13+3*sin(9*a))
  }
  pop()
 }
 for(let i=0;i<13;i++){
  at(-59+i%5*22+(i%2)*6,-81+floor(i/5)*19+sin(i*5)*5,i*.51)
  p(i%3?'#c0b899':'#819b96','-6 2Q-2 -8 5 -3Q10 0 4 5Q-1 8 -1 2',1.45);pop()
 }
 at(51,-92,eating?.27:-.13)
 dot(wool,-3,-1,32,38)
 p(ink,'-9 -28Q23 -39 36 -9L51 12Q56 22 42 25L17 24L-4 10Z')
 p('#405966','12 -25Q31 -19 32 -6L46 13L37 17Z')
 dot(wool,24,-5,3.6);dot(ink,25,-5,2)
 p(wool,'34 18q9 4 15 -1',1.4);dot(wool,46,10,2,1,-.5)
 p(ink,'-5 -14Q-35 -32 -43 -11Q-30 -2 -5 -6')
 for(let i=0;i<5;i++)dot(wool,-16+i*10,-29-5*sin(i),10)
 dot(horn,-4,-9,23,24)
 p('#efbd72','6 -26C-28 -42 -36 8 -7 10C13 13 19 -13 1 -15C-9 -17 -15 -8 -9 -4C-1 2 3 -6 0 -7',5)
 for(let j=0;j<7;j++){at(-4,-9,j*.48);rect('#703d32',15,-1,7,1);pop()}
 if(eating){dot('#e97822',47,25,11,9);dot(sea,51,18,5,2,.3)}
 pop();pop()
}
function pine(x,y,z,f=ink){
 at(x,y,0,z)
 p(f,'-4 0L0 -92L6 0Z')
 for(let i=0;i<6;i++){
  let d=i%2?1:-1,w=30-3*i
  at(0,-18-i*13,0,d,1)
  p(f,'0 0L23 -11',3)
  for(let j=0;j<4;j++)dot(f,6+j*w/3,-9-sin(j)*5,w*.44,7,.08)
  pop()
 }
 pop()
}
function hills(){
 p('#728e91','0 215L44 182L72 195L135 152L270 228L300 201V340H0Z')
 p('#28516a','-4 251L39 212L99 196L161 134L182 134L218 171L265 204L303 218V340H-4Z')
 p(snow,'107 187L161 134L182 134L222 174L183 152L200 183L173 155L164 178L160 152L132 183L146 160Z')
 p('#183a55','0 227L72 213L148 238L241 200L300 226V350H0Z')
 for(let i=0;i<34;i++)pine(i*10,252+18*sin(i*.2),.22+.12*cos(i*4),'#183a55')
}
function art(k){
 let r=seed(133)
 rect(k===3?sky(0,310,'#395b79','#83a7b0','#f8e9c6'):k>=4?sky(0,320,'#c5d5d3','#f5edda'):sky(0,246,'#efd8ad','#fff2cb','#eda16b'),0,0,300,335)
 if(k<3){
  let x=[102,69,119][k],y=[114,78,131][k]
  dot('#bd592833',x-2,y+2,55);dot(red,x,y,55)
  for(let i=0;i<7;i++)rect('#fff0c8bb',r()*90,95+r()*80,35+r()*107,1+r()*3)
 }
 if(k===0){
  p('#dbaa65','0 187Q102 152 300 204V335H0Z')
  p(sea,'0 228Q151 176 300 219V335H0Z')
  p('#18384a','0 308Q138 273 300 292V335H0Z')
  for(let i=0;i<76;i++){
   at(r()*300,292+r()*51);p('#d6a457','0 0q-3 -12 -12 -19',1);pop()
  }
  sheep(112,299,1.1)
 }else if(k===1){
  for(let j=0;j<6;j++)rect('#875338',j*41,0,3,181)
  for(let j=0;j<4;j++)rect('#875338',0,j*48,208,3)
  rect('#784334',0,167,300,13);rect('#d1ad65',0,180,300,155)
  for(let j=0;j<32;j++)rect('#b28948',0,182+j*5,300,1)
  sheep(109,265,1,1,true)
  p(ink,'12 326L50 229H231L280 326Z')
  for(let i=1;i<5;i++)for(let j=0;j<7;j++){
   at(28+j*35,224+i*21,.15)
   p(i%2?'#608883':'#36546a','-12 0L0 -9L12 0L0 9Z');pop()
  }
  rect('#6e3928',31,218,222,15);rect('#af6340',31,213,222,9)
  dot(red,207,211,28,6)
  for(let j=0;j<4;j++){at(208+j*4,210,j);p('#e78122','0 0q-18 -24 -26 -6l9 -3Z');pop()}
 }else if(k===2){
  hills()
  p('#0d293d','0 331L0 271L38 253L140 257L194 283L300 304V335Z')
  for(let i=0;i<53;i++)rect('#b68956',r()*240,274+r()*61,3+r()*17,1.2)
  pine(264,322,.89);pine(293,329,1.2)
  sheep(94,258,.61)
 }else{
  dot('#fff7db',81,91,32)
  p('#92aaae','0 212Q94 135 224 205L300 173V335H0Z')
  p('#e7e8d9','0 240Q110 190 300 232V335H0Z')
  for(let j=0;j<7;j++)pine(j*45,248+sin(j)*13,.35+r()*.37,'#507381')
  p(snow,'0 267Q87 220 300 264V335H0Z')
  if(k===3){
   sheep(144,287,.94,-1)
   p('#e4e6d9','0 291Q96 274 179 289T300 277V335H0Z')
  }else{
   p('#677882','0 304Q112 266 156 192Q188 144 193 66Q201 144 164 194L233 156L166 208Q128 269 0 320')
   p('#677882','141 216Q113 191 64 187M103 193L75 150M182 151L138 93M195 109L238 62',2)
   for(let [x,y] of [[79,154],[136,94],[228,75],[102,193],[178,173],[202,180]]){
    at(x,y);dot('#668581',0,0,18,5,-.4);dot('#819c8b',-7,-7,14,5,.5)
    for(let j=0;j<3;j++)dot('#a85844',j*5-6,j%2*5,3.6)
    pop()
   }
  }
  for(let i=0;i<96;i++)dot('#fffbedda',r()*300,r()*293,1+r()*1.9)
 }
 rect(sky(312,335,'#fff1d000',paper),0,312,300,23)
}
function front(v){
 let k=v[0]
 c.drawImage(tile('imprimir'+k,300,335,()=>art(k)),0,0,300,335)
 let lines=phrases(v)
 rect('#fff4d9ed',winter(v)?256:231,7,winter(v)?29:54,225)
 vertical(lines[0],271,15,15,208)
 if(!winter(v)){
  vertical(lines[1],245,18,12,166)
  seal(244,v[1]?121:203,22)
  txt(lines[2],83,421,14,ink,139,serif)
 }else txt('令和九年',64,421,14,ink,105,serif)
 let rows=G.fold(v[4],18,3)
 for(let i=1;i<rows.length;i++){
  let mark=rows[i].match(/^[、。！？）」』】》]+/u)?.[0]
  if(mark){rows[i-1]+=mark;rows[i]=rows[i].slice(mark.length)}
 }
 rows=rows.filter(Boolean)
 rows.forEach((s,i)=>txt(s,150,370+20*(i-(rows.length-1)/2),17,ink,266,serif))
 txt(v[3],217,421,16,ink,136,serif)
}
function name(s,x,y,h,n){
 let recipient=x>100
 if(recipient)s=address(s)
 if(/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}々ー ・　]+$/u.test(s)){
  vertical(s,x,y,n,h)
 }else if(recipient){
  txt(s,153,193,28,ink,222,serif)
 }else{
  let rows=G.fold(s,10,2)
  rows.forEach((line,i)=>txt(line,86,307+i*21,17,ink,109,serif))
 }
}
function post(v,j=0){
 let w=winter(v),f=w?'#516e7d':red
 txt('郵 便 は が き',145,62,12,ink,119,serif)
 for(let i=0;i<7;i++){
  let x=100+26*i+(i>2?6:0)
  c.lineWidth=i<3?1.8:1;c.strokeStyle=red;c.strokeRect(x,16,22,28)
  if(i===2)rect(red,x+24,29,5,2)
 }
 rect(f,15,14,54,66);rect(paper,17,16,50,62)
 dot(f,35,35,12)
 p(ink,'19 59L45 29L65 53V63H19Z')
 p(snow,'34 42L45 29L55 41L45 36Z')
 txt('85',29,75,12,f,19);txt('つる郵便',52,73,6.5,ink,27,serif)
 if(!w)txt('年 賀',42,97,13,red,49,serif)
 name(v[2],169,86,281,34)
 name(j===1?'こぐま歯科':j===2?'つばめ自転車店':v[3],58,195,172,17)
 vertical('お届け先',251,99,13,99,'#8f765f')
 vertical('差出人',27,195,11,54,'#8f765f')
 for(let i=0;i<7;i++){c.lineWidth=.6;c.strokeStyle=red;c.strokeRect(15+i*13,375,11,15)}
 if(w)return
 rect('#cc5738',0,400,300,1)
 rect('#edcf9e',0,402,300,42)
 for(let i=0;i<8;i++){at(i*46,429);p('#f8e2b8','-28 13Q0 -43 28 13',4);pop()}
 txt('お年玉',48,426,16,red,76,serif)
 txt('2027',110,426,13,red,49)
 txt(j?['','018402','713026'][j]:ticket(v),216,430,25,ink,132)
}
function sheet(v,face=false,j=0){
 rect('#0719204d',-146,-216,301,444);rect(paper,-150,-222,300,444)
 at(-150,-222);c.beginPath();c.rect(0,0,300,444);c.clip()
 if(face)front(v);else post(v,j);pop()
}
function band(z){
 if(z>=1)return
 at(0,8-310*z,.025-.23*z)
 rect('#5e351b66',-153,2,306,7);rect('#ae6727',-153,-2,306,8);rect('#ecb758',-153,-2,306,5)
 pop()
}
function bundle(v,u,one){
 let land=E(u/.57)
 at(200-22*(1-land),250-494*(1-land),-.14*(1-land)+.025*E((u-.5)*6)*(1-E((u-.66)*6)))
 sheet(v)
 if(!one){
  for(let j of [2,1]){
   let z=E((u-(j===1?1.72:2.66))/.7),s=j===1?1:-1
   if(z<1){at(s*(4+460*z),-j*4-31*sin(PI*z),s*(.024+z*.59));sheet(v,false,j);pop()}
  }
  band(E((u-.96)/.48))
 }
 pop()
}
function turn(v,q){
 let zoom=1+.095*E(q)
 at(200,250,0,zoom*max(.006,abs(cos(q*PI))),zoom*(1-.06*sin(q*PI)))
 c.transform(1,.07*sin(PI*q),0,1,0,0);sheet(v,q>.5);pop()
}
// A small post office. The head bows about the collar.
function crane(u,w,offer,draw,ready){
 rect('#e6cc96',0,0,400,500)
 for(let i=0;i<10;i++){
  at(i%5*80,91+floor(i/5)*88)
  rect('#82432d',0,0,80,88);rect('#492e2b',4,5,72,78)
  for(let j=0;j<5+(i*7)%11;j++)rect(j%3?paper:'#e2c39d',8+j*.5,77-3*j,58,2)
  pop()
 }
 rect('#1a4b53',0,0,400,91);rect('#12333f',0,78,400,13)
 for(let j=0;j<5;j++)rect('#12333f',j*80,62,3,18)
 txt('〒  つる郵便局',200,46,24,paper,253,serif)
 rect('#9b462d',0,262,400,109)
 at(319,257,.055,.23)
 rect(paper,-150,-218,300,415);rect(red,-132,-200,48,63)
 for(let i=0;i<7;i++)rect(red,-40+i*23,-195,16,22)
 pop()
 p('#153647','80 369Q94 251 174 245H226Q308 257 324 369Z')
 p('#28536a','140 259L196 292L135 317L169 366H90Z')
 p('#28536a','260 259L204 292L265 317L231 366H310Z')
 p(paper,'160 254L201 342L239 254Z')
 p(red,'186 279H214L207 294L216 322L201 343L184 322L193 294Z')
 for(let i of [0,1])dot(gold,224,315+i*26,5)
 rect(paper,125,301,42,21);txt('つる',146,316,12,ink,39,serif)
 let bow=sin(PI*K((u-.25)/1.66))
 at(199,263,-.38*bow)
 p(snow,'-34 1Q-22 -37 -51 -81L31 -91Q20 -11 41 0Q8 33 -34 1')
 p(ink,'13 -73Q4 -25 30 1L9 9L-6 -69Z')
 at(-6,-86+23*bow,.09-.38*bow)
 dot(snow,0,0,64,57)
 p(ink,'-48 -8Q-5 -35 54 -12L37 29Q24 49 8 43L-18 21Z')
 p('#eba43d','-26 0L-139 48L-16 24Z')
 p('#a6492b','-139 48L-22 12L-16 24Z')
 dot('#ffd978',-13,0,11)
 if(bow>.5)p(ink,'-20 2q6 7 14 0',2.5)
 else{dot(ink,-13,0,6);dot(snow,-15,-2,2)}
 dot('#d96a42',28,17,9,5)
 p('#102e40','-58 -31L-79 -67Q-12 -94 65 -70L56 -28Z')
 p('#25566b','-56 -42L-70 -65Q0 -83 62 -68L52 -38Z')
 rect(red,-56,-42,111,9)
 p(ink,'-56 -34L-95 -23Q-78 -11 54 -30Z')
 dot(gold,-13,-57,14);txt('〒',-13,-51,16,red,25,serif)
 pop();pop()
 rect('#5c3028',0,354,400,146);rect('#ce8251',0,350,400,65);rect('#ebaa68',0,413,400,5)
 for(let j=0;j<22;j++)rect('#803e2933',j*47%400,354+j*23%58,20+j*3,.8)
 for(let j of [-1,1]){
  at(200+j*90,350,.4*j)
  dot(ink,0,0,47,18)
  for(let i=-1;i<2;i++)dot('#315065',i*14,6,14,9)
  pop()
 }
 if(!ready&&!draw){
  let hour=new Date().getHours()
  if(hour>=17||hour<7){
   at(53,393)
   dot('#743c2b',0,0,23,5)
   p(sea,'-16 -30H16L12 0H-12Z')
   dot(snow,0,-30,16,5);dot('#928249',0,-30,14,3)
   p('#fff9e5aa','-5 -39q-6 -5 0 -11t0 -11M5 -37q6 -6 0 -11',2)
   pop()
  }
  if(mode==='wait'&&visit>1&&!w){
   let shift=1-E((u-.95)/.7)
   for(let i=0;i<4;i++){
    at(342+(i%2?1:-1)*12*shift,393-3*i,.1*i*shift)
    rect(ink,-32,-18,64,39);rect(paper,-32,-18,64,37)
    rect(w?sea:red,-28,-15,10,12);pop()
   }
  }
 }
 if(offer||(draw&&+draw%3===0)){
  at(199,394)
  dot('#9f4a29',0,4,26,7);dot('#f18720',0,-10,22,19);dot('#ffb333',-5,-13,15,14)
  dot('#35654d',6,-29,12,4,-.37);pop()
 }
 if(draw){
  at(200,383,-.13)
  if(+draw%3===1){
   rect(paper,-17,-22,34,44);rect(red,-14,-19,28,38)
   dot(gold,0,-6,9);p(ink,'-14 9L-1 -5L14 8V17H-14Z')
  }else if(+draw%3===2){
   p(red,'-9 -25H12V11Q-17 28 -24 15Q-28 6 -9 0Z')
   rect(snow,-10,-25,23,8);rect(gold,-9,-13,21,3)
  }
  pop()
  at(200,353-62*E(u),-.04)
  rect(paper,-71,-30,142,63)
  txt('当たり',0,-7,17,red,115,serif);txt(draw,0,22,25)
  pop()
 }
 rect('#eac78d',80,440,240,40)
 txt(draw?'お年玉くじ':ready?'配達です':w?'冬のお便り':'年賀状 お預かり中',200,467,19,ink,204,serif)
}
function paint(g,fn){
 c=g;at(0,0,0,g.canvas.width/400)
 c.lineJoin=c.lineCap='round'
 c.drawImage(tile('desk',400,500,wood),0,0,400,500)
 fn()
 c.drawImage(tile('paper',400,500,grain),0,0,400,500)
 pop()
}

// Paper, a metal flap, one small pluck and the prize bell.
const cues=[[.04,0],[.48,1],[1.17,2],[1.86,1],[2.8,1]]
function sound(rate,k){
 let seconds=[.7,.48,.44,.95][k],r=seed(796),b=new AudioBuffer({sampleRate:rate,length:Math.ceil(rate*seconds),numberOfChannels:1})
 let d=b.getChannelData(0),low=0
 for(let i=0;i<d.length;i++){
  let x=i/rate,m=x/seconds,n=r()*2-1,w=PI*2*x
  low+=.24*(n-low)
  let hit=x<.28?x:x-.28
  d[i]=min(1,x*180,(1-m)*20)*[
   (.1*low+.08*sin(w*208)+.06*sin(w*533))*Math.exp(-hit*16),
   (.18*low+.05*n)*sin(PI*m)**2*(.7+.3*sin(65*x)),
   (.12*sin(w*(450-290*x))+.04*n)*Math.exp(-x*10),
   (.085*sin(w*988)+.04*sin(w*2019))*Math.exp(-x*4)
  ][k]
 }
 return b
}
function hush(){G.close(ac);ac=null}
function listen(){
 if(muted||away)return
 let ctx
 function failed(){
  if(ctx!==ac)return
  hush();G.loud(false);muted=true
  put('sound',L('reintentar','音を再試行'))
  $('#sound').setAttribute('aria-pressed','false')
 }
 try{
  if(ac&&ac.state!=='running')hush()
  ctx=ac=ac||new (window.AudioContext||window.webkitAudioContext)()
  ctx.resume().catch(failed)
  setTimeout(()=>{if(ctx.state!=='running')failed()},900)
 }catch{ctx=ac;failed()}
}
function play(k){
 if(!ac||muted)return
 try{
  let b=ac.createBufferSource();b.buffer=sound(ac.sampleRate,k)
  b.connect(ac.destination);b.start()
 }catch{}
}
function say(s){put('say',s)}
function button(s,fn){
 let b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=fn;nav.append(b)
}
const isolate=s=>'\u2068'+s+'\u2069'
const to=v=>ja?isolate(address(v[2])):'para '+isolate(v[2])
const from=v=>L('de ','差出人：')+isolate(v[3])
const dated=()=>Date.now()>=eighth
function read(){
 let lines=[to(a),...phrases(a)]
 if(!ja)lines.push(winter(a)?(a[0]===4?'este invierno pienso en ti.':'sigue el frío y sigo pensando en ti.'):'feliz año nuevo.\n'+(a[1]?'por otro año contigo.':'será un gusto compartir otro año contigo.')+(a[5]?'\nenero de 2027':'\nla mañana del 1 de enero de 2027'))
 lines.push(a[4],from(a))
 if(!winter(a)){
  lines.push(ticket(a),won?prize(a):'')
  lines.push(L('2027 es el año de la oveja, 未 (hitsuji). el sorteo oficial de postales es en enero. del tuyo se encarga nuestra grulla.','令和九年は未年です。本物のお年玉くじの抽せんは一月。ここでは鶴がその場で引きます。'))
 }
 G.bigger(lines.join('\n\n'))
 $('#bigger').setAttribute('aria-label',L('en letra grande','大きな文字で'))
 $('#bigger button').textContent=L('cerrar','閉じる')
}
function stage(s){
 mode=s;t=0;last=now()
 if(calm.matches){
  if(s==='arrive')mode='face'
  if(s==='flip')mode=reverse?'post':'face'
  if(s==='draw')mode='win'
 }
 let focus=nav.contains(document.activeElement)||s==='arrive'
 ui();render();animate()
 if(focus)nav.querySelector('button')?.focus({preventScroll:true})
}
function deliver(){
 listen();reverse=false;single=winter(a)||dated()
 if(calm.matches)play(0)
 stage('arrive')
}
function flip(){
 listen();play(1);reverse=mode==='face';stage('flip')
}
function win(){listen();play(3);won=true;stage('draw')}
function offer(){
 if(mode!=='wait'||bribed)return
 bribed=true;listen();play(1);stage('wait')
}
function ui(){
 let w=winter(a),wait=mode==='wait',office=wait||mode==='ready',done=['face','post','win'].includes(mode)
 $('main').classList.toggle('picture',mode==='face'||mode==='post'||mode==='flip'||mode==='arrive')
 nav.replaceChildren();delete C.dataset.action
 put('title',w?L('una postal de invierno',a[0]===4?'寒中見舞い':'余寒見舞い'):L('una postal de año nuevo al estilo japonés','ひつじ年の年賀状'))
 put('bad',broken?L("falta parte del enlace. aquí tienes una carta de muestra.",'リンクが途中で切れたようです。見本を一枚どうぞ。'):'')
 $('#make').hidden=!office&&!done
 put('make',trial?L('editar','書き直す'):L('haz la tuya','一枚書く'))
 let alt=L('una grulla con gorra de correos hace una reverencia detrás del mostrador.','制帽をかぶった鶴が窓口でお辞儀をしています。')
 if(mode==='counter'){
  say(dated()?L('todavía estás a tiempo de mandar una postal de invierno.','冬のお便りを本日お届けします。'):Date.now()>=jan?L('escribe una línea. yo me encargo de llevarla.','ひとこと添えてください。すぐにお届けします。'):L('mándala ahora. la entrego en cuanto allá den las doce y empiece el año.','お相手のところで元日を迎えるまで、大切にお預かりします。'))
  button(L('haz la tuya','一枚書く'),()=>$('#make').click())
  button(L('ver cómo llega','見本を見る'),deliver)
  C.dataset.action='deliver'
 }else if(wait){
  put('title',ja?to(a):'una postal para '+isolate(a[2]))
  let date=w?L('8 de enero','1月8日'):L('1 de enero','1月1日')
  let greeting=bribed?L('excelente mandarina. la fecha no cambia.','みかん、恐れ入ります。配達日は変わりません。'):
   w||visit===1?L('la guardo con mucho cuidado.','大切にお預かりしております。'):
   visit===2?L('ya enderecé la pila de postales.','はがきの角をそろえておきました。'):
   L('ya estaba derecha. la volví a enderezar.','念のため、もう一度そろえておきました。')
  say(from(a)+'\n'+greeting+'\n'+L('guarda este enlace en el chat. se abre a las 00:00 del '+date+', según tu reloj.','そちらの時間で'+date+'午前0時から\nこのリンクでお受け取りください。'))
  if(!bribed&&!w)button(L('¿una mandarina?','みかんを差し出す'),offer)
  button(L('agendar · 9:00','予定に追加（朝9時）'),()=>{
   let day=w?'20270108':'20270101'
   let stamp=new Date().toISOString().replace(/[-:]|\.\d{3}/g,'')
   let lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//pointcast//Postcard//ES',
    'BEGIN:VEVENT','UID:'+day+'-'+ticket(a)+'@pointcast.xyz','DTSTAMP:'+stamp,
    'DTSTART:'+day+'T090000','DURATION:PT5M','TRANSP:TRANSPARENT',
    'SUMMARY:'+L('abre la postal en el chat','トークのリンクではがきを開く'),
    'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S',
    'DESCRIPTION:'+L('tu postal ya está lista','はがきが届いています'),
    'END:VALARM','END:VEVENT','END:VCALENDAR','']
   let link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}))
   link.download='postcard.ics';link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  })
 }else if(mode==='ready'){
  say(from(a)+'\n'+(w?L('una carta de invierno para ti.','冬のお便りをお届けします。'):dated()?L('llego un poco tarde. pero aquí estoy.','少し遅くなりましたが、お届けに参りました。'):L('ya llegó el correo de la mañana.','年賀状が届きました。')))
  button(L('abrir el buzón','郵便受けを開ける'),deliver);C.dataset.action='deliver'
 }else if(mode==='arrive'){
  alt=single?L('cae una postal.','はがきが一枚届きます。'):L('se suelta el elástico. primero la postal de la clínica dental, luego la de la tienda de bicis y, por fin, la tuya.','輪ゴムが外れて、歯医者さん、自転車屋さん、そしてあなたへの一枚。')
  say(alt)
 }else if(mode==='post'||mode==='face'){
  let face=mode==='face'
  alt=face?prints()[min(4,a[0])]+' · '+phrases(a).join(' '):L('siete casillas rojas para el código postal. ','赤い郵便番号の枠が七つ。')+to(a)+' · '+from(a)
  if(face){
   alt=prints()[min(4,a[0])]+' · '+to(a)+' · '+(ja?phrases(a).join('　'):w?'un saludo de invierno.':'feliz año nuevo.')
   say(isolate(a[4])+'\n'+from(a))
  }else say(to(a)+' · '+from(a)+(w?'':' · '+ticket(a)))
  button(face?L('ver el dorso','宛名面へ'):L('darle la vuelta','めくる'),flip)
  if(face&&!w)button(won?L('tu premio','当たったもの'):L('el sorteo','鶴のくじ引き'),win)
  if(face||reverse)button(L('leerla en grande','大きな文字で'),read)
  if(face)button(L('verla otra vez','もう一度配達'),deliver)
  if(trial&&!broken&&(location.hash||location.pathname.includes('/you')))button(L('ver mi postal','元のはがきに戻る'),load)
  C.dataset.action='flip'
 }else if(mode==='win'){
  alt=L('la grulla levanta un cartel con tu número.','鶴が当たり番号を掲げています。')
  say(ticket(a)+' · '+prize(a)+'\n'+L('un regalito de la grulla. es solo un juego.','鶴からの小さな景品です。お遊びのくじです。'))
  button(L('ver la postal','はがきに戻る'),()=>stage('face'))
  button(L('leerla en grande','大きな文字で'),read)
 }else{
  alt=mode==='flip'?L('la postal gira.','はがきをめくります。'):L('la grulla saca un número.','鶴がくじを引きます。')
  say(alt)
 }
 if(!office&&!done&&mode!=='counter')button(L('saltar','スキップ'),complete)
 C.setAttribute('aria-label',alt)
}
C.onclick=()=>{if(C.dataset.action==='flip')flip();else if(C.dataset.action==='deliver')deliver()}
function render(){
 if(busy||away)return
 paint(C.getContext('2d'),()=>{
  if(['counter','wait','ready'].includes(mode))crane(calm.matches?2:t,winter(a),bribed&&mode==='wait',null,mode==='ready'||mode==='counter'&&Date.now()>=jan)
  else if(mode==='arrive'){
   let u=t-(single?1.9:4.6)
   if(u<0)bundle(a,t,single)
   else turn(a,E(u/.85))
  }
  else if(mode==='flip')turn(a,reverse?1-E(t/.68):E(t/.68))
  else if(mode==='win'||mode==='draw')crane(mode==='win'?2:t,false,false,ticket(a))
  else sheetAt(a,mode==='face')
 })
}
function sheetAt(v,face){at(200,250,0,face?1.095:1);sheet(v,face);pop()}
function complete(){
 if(mode==='arrive')stage('face')
 else if(mode==='flip')stage(reverse?'post':'face')
 else if(mode==='draw')stage('win')
}
let raf
function animate(){
 cancelAnimationFrame(raf);last=now()
 if(!away&&!busy&&!calm.matches&&!G.reading())raf=requestAnimationFrame(frame)
}
function frame(){
 if(away||busy||calm.matches||G.reading())return
 let turnAt=single?1.9:4.6
 let end=mode==='arrive'?turnAt+.85:mode==='flip'?.68:mode==='draw'?1.94:['counter','wait','ready'].includes(mode)?2:0
 if(t>=end)return
 let n=now(),old=t;t+=min(.1,n-last);last=n
 if(mode==='arrive'){
  for(let [s,k] of cues)if(old<s&&s<=t&&(!single||s<.9))play(k)
  if(old<turnAt&&turnAt<=t)play(1)
 }
 render()
 if(t>=end)complete()
 else raf=requestAnimationFrame(frame)
}
function localDate(){
 if(!trial&&!away&&!busy&&(mode==='wait'||mode==='ready')&&!G.reading()){
  if(mode==='wait'&&Date.now()>=due(a))stage('ready')
  else if(mode==='ready'&&Date.now()<due(a))stage('wait')
 }
}
window.NENGAJO={seconds:14,sound:()=>track(false),draw:(ctx,u)=>{
 if(ctx.canvas.width<=ctx.canvas.height)return paint(ctx,()=>u<4.95?bundle(sample,u,false):turn(sample,E((u-4.95)/1.06)))
 // the picture on the link: the counter, and a card
 c=ctx;at(0,0,0,c.canvas.width/1200);c.lineJoin=c.lineCap='round'
 c.drawImage(tile('desk',400,500,wood),0,0,1200,1500)
 at(0,-158,0,1.9);c.beginPath();c.rect(0,83,400,332);c.clip();crane(2,false,true,null,false);pop()
 at(948,316,.055,1.34);sheet(sample);pop();c.drawImage(tile('paper',400,500,grain),0,0,1200,1500);pop()
}}
let hour=new Date().getHours()
setInterval(()=>{
 localDate()
 let h=new Date().getHours()
 if(hour!==h&&!away&&!busy){
  hour=h
  if(mode==='counter'&&!G.reading())ui()
  if(mode==='wait'||mode==='counter')render()
 }
},750)
function resume(){localDate();if(mode==='counter'&&!G.reading())ui();render();animate()}
G.nap(()=>{away=true;hush()},()=>{away=false;resume()})
document.addEventListener('close',resume,true)
calm.onchange=()=>{if(calm.matches)complete();resume()}
function load(){
 job?.abort();hush()
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 trial=broken=bribed=won=reverse=false;a=sample
 if(location.hash||location.pathname.includes('/you'))try{
  a=check(G.read())
 }catch{broken=true}
 if(a===sample&&!ja)a=example
 let s=a===example?'counter':a===sample?'face':Date.now()<due(a)?'wait':'ready'
 if(s==='wait')arriveAtDesk()
 stage(s)
}
addEventListener('hashchange',load)

// The post office and the writing desk never share a draft.
let chosen=dated()?4:2,formal=0,notes=['','']
const styles=()=>[L('formal','丁寧に'),L('de confianza','親しい方に')]
function fresh(){
 put('issue','');fields.forEach(x=>x.removeAttribute('aria-describedby'))
 file=null;info.replaceChildren();box.hidden=true;box.value=''
 F.textContent=L('en video','動画にする')
}
function labels(){
 document.documentElement.lang=ja?'ja':'es'
 $('#lang').lang=ja?'es':'ja';put('lang',ja?'español':'日本語')
 put('sound',muted?L('silencio','音なし'):L('sonido','音あり'))
 $('#sound').setAttribute('aria-pressed',String(!muted))
 put('heading',L('una postal para 2027','令和九年のはがき'))
 $('#close').setAttribute('aria-label',L('cerrar','閉じる'))
 put('for',L('para · 18 letras','宛名・18文字'));put('by',L('de · 18 letras','差出人・18文字'))
 put('tone',L('saludo','あいさつ'))
 put('line',L('una línea · 56 letras','ひとこと・56文字'))
 put('try',L('ver cómo llega','配達を見てみる'));put('send',L('enviar','送る'))
 put('care',L('si alguna de las dos familias está de luto, la postal de invierno es una forma discreta de decir «pienso en ti». espera a que terminen las fiestas de año nuevo allá para mandarla.','ご自身やお相手が喪中のときは、年賀状を控え、お相手の地域の松の内が明けてから冬のお便りを。'))
 box.setAttribute('aria-label',L('copiar enlace','リンクをコピー'))
 $('#greeting').replaceChildren(...styles().map(s=>new Option(s)))
 $('#greeting').selectedIndex=formal
 Array.from($('#prints').children).forEach((b,i)=>b.setAttribute('aria-label',prints()[i]))
 choose(chosen)
}
function choose(i){
 notes[+(chosen===4)]=fields[2].value
 chosen=i
 let w=i===4
 fields[2].value=notes[+w]
 fields[2].placeholder=w?L('he pensado mucho en ti.','どうぞ暖かくしてお過ごしください'):formal?L('este año, tú y yo, a ver el mar.','今年は一緒に海を見に行こうね'):L('ojalá podamos vernos de nuevo este año.','またお目にかかれる日を楽しみにしております')
 $('#style').hidden=w
 put('kind',prints()[i])
 let msg=w?L('se abre el 8 de enero, cuando en muchas regiones ya terminaron las fiestas de año nuevo.','1月8日からお届けします。松の内の期間は地域によって異なります。'):L('el enlace se abre a las 00:00 del 1 de enero, hora local de quien lo recibe.','お相手の現地時間で1月1日午前0時からお届けします。')
 if(Date.now()>=(w?eighth:jan))msg=w?L('se abre cuando allá empiece el 8 de enero.','お相手の現地時間で1月8日からお届けします。'):L('se abre cuando allá empiece el 1 de enero.','お相手の現地時間で1月1日からお届けします。')
 if(!w&&dated())msg=L('a partir del 8 de enero, la postal llega sola.','1月8日からは、はがきを一枚でお届けします。')
 if(w&&Date.now()>=spring)msg=L('si ya empezó la primavera según el calendario japonés, se manda un saludo por el frío que aún persiste.','立春を過ぎたので余寒見舞いでお届けします。')
 put('when',msg+' '+L('en el video se ve la postal desde el principio.','動画はすぐに中身が見えます。'))
 Array.from($('#prints').children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 fresh()
}
prints().forEach((s,i)=>{
 let b=document.createElement('button'),m=document.createElement('canvas')
 b.type='button';m.width=240;m.height=268;b.append(m)
 m.getContext('2d').drawImage(tile('imprimir'+i,300,335,()=>art(i)),0,0,240,268)
 b.onclick=()=>choose(i);$('#prints').append(b)
})
$('#sound').onclick=()=>{
 muted=!muted;G.loud(!muted)
 if(muted)hush();else{listen();play(3)}
 put('sound',muted?L('silencio','音なし'):L('sonido','音あり'))
 $('#sound').setAttribute('aria-pressed',String(!muted))
}
$('#lang').onclick=()=>{
 ja=!ja;labels()
 if(a===sample||a===example){
  a=ja?sample:example;won=reverse=false;stage(ja?'face':'counter')
 }else{ui();render()}
}
$('#make').onclick=()=>{choose(chosen);D.showModal();D.scrollTop=0}
G.fit(D)
D.oninput=fresh
$('#greeting').onchange=e=>{formal=e.target.selectedIndex;choose(chosen)}
function draft(){
 let v=[chosen===4&&Date.now()>=spring?5:chosen,chosen===4?0:formal,...fields.map(e=>clean(e.value))]
 if(!winter(v)&&Date.now()>=new Date(2027,0,2))v.push(1)
 let j=limits.findIndex((n,i)=>!good(v[i+2],n))
 if(j>=0){
  let x=fields[j],msg=$('#issue')
  x.before(msg);x.setAttribute('aria-labelledby',['for','by','line'][j]);x.setAttribute('aria-describedby','issue')
  msg.textContent=L('escribe aquí, por favor · hasta '+limits[j]+' letras',limits[j]+'文字以内でご記入ください。')
  x.focus();x.scrollIntoView({block:'center'})
  return
 }
 try{return check(v)}catch{info.textContent=L('un poco más corto para que quepa en el enlace, por favor.','少し短くしてください。')}
}
$('#try').onclick=()=>{
 let v=draft();if(!v)return
 D.close();a=v;trial=true;won=broken=reverse=false
 deliver()
}
$('#send').onclick=()=>{
 let v=draft()
 if(v)G.send(location.origin+'/es/nengajo/you/#'+G.write(v),{info,box})
}
// Keep the shared copy controls in the language of this desk.
new MutationObserver(()=>{
 if(!ja)return
 let labels={'copy the link':'リンクをコピー','show the link':'リンクを表示','link copied ':'コピーしました ','use copy or press and hold':'コピーするか長押ししてください'}
 for(let n of [info,...info.querySelectorAll('button')])for(let x of n.childNodes)
  if(x.nodeType===3&&Object.prototype.hasOwnProperty.call(labels,x.data))x.data=labels[x.data]
 box.setAttribute('aria-label','リンクをコピー')
}).observe(info,{childList:true,subtree:true})

// A little film for somebody who needn't wait.
const spec={width:864,height:1080,fps:30}
let movie
import('/weightless/movie.js').then(m=>movie=m,()=>movie=false)
function track(one){
 let rate=48000,b=new AudioBuffer({sampleRate:rate,length:14*rate,numberOfChannels:2})
 for(let [s,k] of [...cues.filter(([s])=>!one||s<.9),[5.2,1]]){
  let i=Math.round(s*rate),d=sound(rate,k).getChannelData(0)
  for(let j of [0,1]){let channel=b.getChannelData(j);d.forEach((x,h)=>channel[i+h]+=x)}
 }
 return b
}
async function share(f){
 let files=[f]
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
 catch(e){if(e.name==='AbortError')return}
 let b=document.createElement('a');b.href=URL.createObjectURL(f);b.download=f.name;b.click()
 setTimeout(()=>URL.revokeObjectURL(b.href),30000)
}
D.oncancel=()=>job?.abort()
$('#close').onclick=()=>{job?.abort();D.close()}
F.onclick=async()=>{
 if(busy)return
 if(file)return share(file)
 let v=draft();if(!v)return
 if(movie===undefined){info.textContent=L('espera un momento y vuelve a intentarlo.','少し待ってからもう一度どうぞ。');return}
 let controls=D.querySelectorAll('input,textarea,select,button:not(#close)')
 busy=true;hush();fresh();job=new AbortController()
 controls.forEach(b=>b.disabled=true);F.textContent='0%'
 try{
  if(!movie||!(await movie.canFilm({...spec,sound:true})).ok)throw 0
  let one=winter(v)||dated()
  let r=await movie.film({...spec,seconds:14,sound:track(one),bitrate:4500000,signal:job.signal,
   draw:(g,u)=>paint(g,()=>{
    if(u<4.95)bundle(v,u,one)
    else turn(v,E((u-4.95)/1.06))
   }),onProgress:p=>F.textContent=Math.round(p*100)+'%'})
  if(job.signal.aborted)return
  file=new File([r.blob],'nengajo.mp4',{type:'video/mp4'})
  F.textContent=L('enviar o guardar','送る・保存')
 }catch{
  fresh();if(!job.signal.aborted)info.textContent=L('esta vez no salió el video. prueba con el enlace.','動画を作れませんでした。リンクでどうぞ。')
 }finally{controls.forEach(b=>b.disabled=false);job=null;busy=false;resume()}
}
labels();load()
document.fonts?.load('500 22px Jost').then(render,()=>{})
})()
