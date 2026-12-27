/* A post office kept by a chameleon. One envelope a day, a stamp soaked off with a thumb, and an album with room for the whole street. Two of the same? Send one to somebody. It never says rare, or worth anything, and there is no score and no streak. The album is kept on that phone and nowhere else. The stamps are at /swaps/stamp.js: pointcast.xyz/swaps/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,S=STAMPS,L=S.list.slice(0,30),$=s=>document.querySelector(s),el=s=>document.createElement(s),
 set=(s,t)=>$(s).textContent=t,hide=(s,b=true)=>$(s).hidden=b,
 A=$('#art'),F=$('#film'),B=$('#link'),I=$('#status'),J=$('#single'),
 lang=/^es/.test(document.documentElement.lang)?'es':'en',es=lang==='es',root=es?'/es':'',
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{min,max,sin,cos,PI,floor,round,abs,exp}=Math,
 clamp=(x,a=0,b=1)=>min(b,max(a,x)),E=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t,
 now=()=>performance.now()/1000,iso=s=>'\u2068'+s+'\u2069',fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 clean=s=>s.trim().replace(/\s+/gu,' '),title='te cambio.',seconds=14,
 name=k=>L[k].name[lang],ink=k=>L[k].ink[lang],tone=k=>L[k].ink.color,
 today=(d=new Date)=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000,
 when=d=>new Date(d*86400000).toLocaleDateString(es?'es-MX':'en-US',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}),
 date=d=>new Date(d*86400000).toISOString().slice(2,10).split('-').reverse().join('.'),
 validDay=n=>Number.isInteger(n)&&n>=18000&&n<100000,
 int=(n,hi)=>Number.isSafeInteger(n)&&n>=0&&n<=hi,
 word=(s,n)=>typeof s==='string'&&s.length<=n*20&&s===clean(s)&&G.letters(s).length<=n&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)&&(!s||/[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)),
 id=s=>typeof s==='string'&&/^[a-f0-9]{20}$/.test(s),token=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>n.toString(16).padStart(2,'0')).join(''),
 fits=x=>G.write(x).length<=4010,
 mail=x=>Array.isArray(x)&&x.length===7&&x[0]==='s1'&&id(x[1])&&int(x[2],29)&&validDay(x[3])&&word(x[4],12)&&word(x[5],12)&&word(x[6],60)&&fits(x),
 album=a=>Array.isArray(a)&&a.length===30&&a.every(p=>p===0||Array.isArray(p)&&p.length===3&&int(p[0],1e12)&&p[0]>0&&validDay(p[1])&&word(p[2],12)),
 url=x=>location.origin+'/es/swaps/you/#'+G.write(x)
const key='swaps.desk.1',fresh=()=>({seed:token(),last:0,waiting:[],days:0,book:Array(30).fill(0),seen:[],out:null,recent:null,said:false})
let state,volatile=false,notice='',day,here,alarm
function read(){
 if(volatile)return
 try{
  let b=JSON.parse(localStorage.getItem(key))
  if(b===null){state=fresh();return}
  if(Array.isArray(b.book))for(let row of b.book){
   if(Array.isArray(row)&&row.length===3&&row[2]===null)row[2]=''
  }
  if(!id(b.seed)||!int(b.last,99999)||!Array.isArray(b.waiting)||b.waiting.length>5||!b.waiting.every(validDay)||
     !int(b.days,100000)||!album(b.book)||!Array.isArray(b.seen)||!b.seen.every(id)||
     b.out!==null&&!mail(b.out)||b.recent!==null&&!mail(b.recent)||typeof b.said!=='boolean')throw 0
  state=b
 }catch{temporary()}
}
function temporary(){
 volatile=true;set('#local','al recargar puedes perder las estampillas nuevas. abre «mi álbum» y luego «mover álbum» para copiar el enlace.')
}
function change(fn){
 read();let before=JSON.stringify(state);state??=fresh()
 let d=today()
 if(state.last<d){
  for(let n=max(state.last?state.last+1:d,d-4);n<=d;n++)state.waiting.push(n)
  state.waiting=state.waiting.filter(x=>x>=d-4)
  state.last=d;state.out=null
 }
 day=state.last
 let result=fn?.()
 if(!state.said&&state.book.every(Boolean)){
  state.said=true;notice='ah. toda la calle.'
 }
 if(!volatile&&JSON.stringify(state)!==before)try{localStorage.setItem(key,JSON.stringify(state))}catch{temporary()}
 return result
}
const count=k=>state.book[k]?.[0]||0,seen=x=>state.seen.includes(x[1])
// Pick an index without giving the first few a larger share of the 32-bit range.
function pick(d,other=false){
 let pool=L.map((s,i)=>i)
 if(!other&&state.days<8&&pool.some(i=>!count(i)))pool=pool.filter(i=>!count(i))
 let n=pool.length,h=2166136261
 for(let s of state.seed+' '+d+' '+Number(other))h=Math.imul(h^s.charCodeAt(0),16777619)
 do{h=Math.imul(h^h>>>16,0x7feb352d);h=Math.imul(h^h>>>15,0x846ca68b);h=(h^h>>>16)>>>0}while(h>=4294967296-4294967296%n)
 return pool[h%n]
}
// A number in the name column points back to a name already written in this album.
function unpack(x){
 if(!Array.isArray(x)||x.length!==3||x[0]!=='a1'||!Array.isArray(x[1])||x[1].length!==30||
    !Array.isArray(x[2])||x[2].length>135||!x[2].every(id))return
 let rows=[]
 for(let r of x[1]){
  if(r===0){rows.push(0);continue}
  if(!Array.isArray(r)||r.length!==3)return
  let from=r[2]
  if(int(from,rows.length-1))from=rows[from]?.[2]
  rows.push([r[0],r[1],from])
 }
 if(album(rows)&&fits(x))return ['a1',rows,x[2]]
}
function pack(){
 let x=['a1',state.book.map(v=>v&&v.slice()),state.seen.slice(-120)]
 let names=new Map()
 x[1].forEach((p,i)=>{
  if(!p||!p[2])return
  if(names.has(p[2]))p[2]=names.get(p[2]);else names.set(p[2],i)
 })
 while(!fits(x)&&x[2].length)x[2].shift()
 let trimmed=false
 if(!fits(x)){
  for(let p of x[1].filter(p=>p&&typeof p[2]==='string').sort((a,b)=>b[2].length-a[2].length)){
   p[2]='';trimmed=true;if(fits(x))break
  }
 }
 return {x,trimmed,partial:x[2].length<state.seen.length}
}
function combine(x){
 change(()=>{
  x[1].forEach((r,k)=>{
   if(!r)return
   let old=state.book[k]
   if(!old)state.book[k]=r.slice()
   else old[0]=max(old[0],r[0])
  })
  state.seen=[...new Set(state.seen.concat(x[2]))]
 })
}
// The counter. All the plates, including the pale ones, belong to stamp.js.
let c
const dark='#162c2a',deep='#0c3933',green='#216253',paper='#fff3ce',yellow='#ffc356',brass='#ad682d',red='#b53830',wood='#793c29',
 at=(x=0,y=0,r=0,z=1,h=z)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)},pop=()=>c.restore()
function start(g,w,h){
 c=g;let a=c.canvas,z=min(a.width/w,a.height/h)
 at();c.lineCap=c.lineJoin='round';box(deep,0,0,a.width,a.height)
 at((a.width-w*z)/2,(a.height-h*z)/2,0,z)
}
function end(){pop();pop()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(r&&c.roundRect){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,d,n=0){
 let a=new Path2D('M'+d)
 if(n){c.strokeStyle=f;c.lineWidth=n;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function grad(x,y,u,v,...colors){
 let g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function text(s,x,y,n,w,f=dark,serif=false,weight=600){
 c.font=(serif?'italic ':'')+weight+' '+n+(serif?'px Georgia,serif':'px Jost,system-ui,sans-serif')
 c.fillStyle=f;c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)
}
function lines(s,x,y,n,w,limit,f=dark){
 let rows=G.fold(s,floor(w/n*1.7),limit)
 rows.forEach((l,i)=>text(l,x,y+(i-(rows.length-1)/2)*n*1.28,n,w,f,false,500))
}
function star(x,y,z=1){at(x,y,0,z);p(paper,'0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10');pop()}
const width=(k,w)=>L[k].w>100?w*1.45:w,
 mark=(k,d)=>({top:'nuestra calle',date:date(d),r:L[k].w>100?.21:.31,x:.34,y:L[k].w>100?-.19:-.43,rot:-.28}),
 stamp=(k,x,y,w,r=0,d=0,ghost=false,shade=true)=>S.draw(c,L[k].id,x,y,w,{rot:r,lang,ghost,shade,mark:d?mark(k,d):null})
function blend(a,b,t){
 let q=[1,3,5].map(i=>round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)))
 return 'rgb('+q+')'
}
// The far eye watches the customer. The near one follows the paper.
function clerk(x,y,z,f,t,look=0,raise=0,lick=0){
 at(x,y,0,z)
 let tail='-38 -26C-116 12 -167 0 -181 -40C-199 -98 -117 -120 -104 -68C-96 -39 -134 -25 -147 -43Q-158 -61 -137 -66'
 for(let [color,n] of [[dark,29],[f,23],['#ffffff36',14]])p(color,tail,n)
 p('#fff5','-170 -67Q-159 -88 -139 -86',4)
 for(let i=0;i<6;i++)o('#15241e55',-165+i*18,-20+7*sin(i*.85),3)
 for(let i=0;i<10;i++){at(-100+6*i,-32-11*i+sin(i*.72)*3,.23)
  p(dark,'1 0L-15 -3Q-22 -8 -5 -16L7 -12Z');p(yellow,'0 -3L-13 -7L-3 -13Z');pop()}
 let body='-119 -2C-101 -48 -89 -158 -16 -156Q56 -155 70 -4Z'
 p(dark,body,7);p(f,body);p('#ffffff25','-101 -25Q-91 -114 -51 -126Q-76 -74 -65 -35Z')
 for(let j=0;j<3;j++)for(let i=0;i<5;i++)o(j%2?'#fff4':'#1115',-86+i*7+j*10,-25-15*i,4-j*.65)
 p('#f9cb72','-26 -101Q35 -127 55 -3H-42Z')
 for(let i=0;i<4;i++)p('#ba723a',(-21-i*2)+' '+(-45+12*i)+'q30 8 61 -3',2)
 at(3,-64,.1)
 p(dark,'-2 0L-36 -14Q-44 2 -33 19L1 6L27 17Q36 -2 26 -14Z',5)
 p(red,'-2 0L-36 -14Q-44 2 -33 19L1 6L27 17Q36 -2 26 -14Z')
 for(let i of [-1,1])for(let j of [-1,1])o('#ffcf85',i*21,j*6+2,2.5)
 o(dark,-2,4,10);o('#ed6650',-2,2,8);pop()
 at(5,-135-raise*6+2*sin(t*3),.04*look-.045*raise)
 let head='-65 9Q-78 -26 -56 -74Q-47 -91 0 -58Q48 -54 83 -23Q112 5 74 31Q-12 86 -65 9'
 p(dark,head,7);p(f,head)
 p('#fff3','-63 -13Q-63 -44 -51 -72Q-48 -79 -14 -57Z')
 p('#fcca75','-48 13Q6 37 92 0Q90 25 45 42Q-13 65 -48 13')
 p(dark,'-37 16Q-3 34 93 -1',3.6)
 for(let j=0;j<6;j++)o('#fff5',-58+6*j,3+8*sin(j*.45),j%2?2:3.2)
 o(dark,78,-13,3.1,2.4,.3)
 if(lick)o('#712037',72,6,18,6,-.27)
 for(let i of [1,-1]){
  at(i===1?44:-14,i===1?-36:-33,0,i===1?.87:1)
  o(dark,0,0,40);o(f,0,0,37);o('#fff4',-2,-3,34)
  o(dark,0,0,30);o('#ffdc8e',0,0,27);o('#fff6d9',0,-2,25,23)
  let blink=abs((t+.5)%4.6-2.87)<.08&&i<0
  at(i===1?1:10*look,-1+(i===1?1:8-raise*10))
  o('#80451d',0,0,15,16);o('#131f22',1,0,12,14);o('white',-4,-6,4.8);o(yellow,7,4,2);pop()
  if(blink){o(f,0,0,29);p(dark,'-21 0Q0 11 21 0',4)}
  p(dark,'-25 -32Q-8 -46 12 -39',4)
  pop()
 }
 pop()
 at(-20,-209,.08)
 p(dark,'-52 -13Q-35 -44 36 -32Q66 -24 42 -4L38 11H-40Z',6)
 p(green,'-52 -13Q-35 -44 36 -32Q66 -24 42 -4L38 11H-40Z')
 box(dark,-42,-5,83,14,3);box(yellow,-41,-5,82,4)
 p(dark,'-37 8H69Q61 25 -2 16Z');p('#69958c','8 9H63L49 12Z')
 o(brass,5,-16,12,11);o(yellow,5,-18,10);star(5,-18,.8);pop()
 for(let i of [-1,1]){
  at(i===1?65:-65,-5,i*.14)
  p(dark,'-12 -24Q-26 -8 -19 4H16Q21 -17 -12 -24',6);p(f,'-12 -24Q-26 -8 -19 4H16Q21 -17 -12 -24')
  for(let j=-1;j<=1;j++){o(dark,13*j,3,9,13);o(f,13*j,3,7,11);o('#fff6',13*j,7,4,4)}
  pop()
 }
 pop()
}
function office(t){
 box(grad(0,0,0,247,'#1c241f','#853620','#441d19'),0,0,560,480)
 for(let i=0;i<7;i++)for(let j=0;j<4;j++){
  at(7+i*79,22+j*52)
  box('#ae5934',0,0,76,50);box('#51251e',2,1,72,47);box(grad(0,4,0,42,'#1c1c18','#482a20'),4,3,68,42)
  for(let k=0;k<(3*i+j*2)%5;k++){
   box(['#b67c49','#d4ac70','#916348'][k%3],6+k%2*5,39-k*6,58,5)
   box('#674331',50-k*5,40-k*6,6,3)
  }
  box('#bd7540',2,43,73,6);box('#482215',26,40,24,11,2);box('#deb56c',28,41,20,7,1);box(wood,34,44,8,1)
  pop()
 }
 for(let x of [13,547]){
  box(dark,x-14,0,28,238);box(green,x-10,0,20,238);box('#a6b272',x-7,0,2,231);box('#112e27',x+3,0,5,231)
  for(let y of [46,211]){box(brass,x-14,y,28,13);box(yellow,x-14,y,28,3)}
 }
 p(dark,'0 0H560V70Q280 -14 0 70Z');p(brass,'0 66Q280 -18 560 66',7);p(yellow,'0 64Q280 -20 560 64',2)
 at(96,114)
 for(let [f,r] of [[dark,54],[brass,51],[yellow,48],[dark,45],[paper,42]])o(f,0,0,r)
 for(let i=0;i<12;i++){at(0,0,PI*i/6);box(wood,-1.5,-38,3,i%3?5:9);pop()}
 p(dark,'-18 -14L0 0L20 -23',4);o(red,0,0,4)
 at(0,0,t*.3);box(red,-1,-32,2,42);pop();pop()
 at(450,0)
 box(dark,-4,0,8,65);box(brass,-2,0,3,63)
 o('#ffdb7750',0,108,67,63);o('#ffdb7733',0,108,89,88)
 o(paper,0,103,23,26)
 p(dark,'-54 104Q-40 88 -32 71Q-26 55 0 55Q26 55 32 71Q40 88 54 104Z',6)
 p(grad(-48,78,49,78,'#154239','#379569','#16382e'),'-54 104Q-40 88 -32 71Q-26 55 0 55Q26 55 32 71Q40 88 54 104Z')
 box(yellow,-55,101,110,7,3);box(brass,-11,49,22,12,4);box(yellow,-10,50,20,3);pop()
 box(wood,0,225,560,255);box('#eca864',0,222,560,8);box('#5b3020',0,232,560,8)
 box(grad(0,240,0,480,'#102c27','#28574a','#103e34'),0,240,560,240)
 for(let y of [247,470])box('#c5a55a',0,y,560,1.5)
 for(let x of [10,548])box('#c5a55a',x,247,1.5,224)
 for(let i=0;i<16;i++)o('#ffe19a65',32+i*33,459,1.6)
}
function envelope(x,y,r,z,k,d,to='',from='',line='',back=false,blank=false){
 at(x,y,r,z)
 box('#09191965',-119,-73,243,162,5)
 box(grad(-120,-80,110,80,'#fff9e2','#f1dab0'),-120,-80,240,160,4)
 for(let j of [-1,1]){
  at(0,0,0,j,j)
  for(let i=0;i<9;i++)p(i%2?'#245669':red,(-117+i*26)+' -76h15l-4 7h-12Z')
  for(let i=0;i<6;i++)p(i%2?red:'#245669','113 '+(-65+i*23)+'v12l-6 4v-12Z')
  pop()
 }
 if(back){
  p('#cbab72','-108 -67L0 -2L108 -67M-107 66L-47 -9M107 66L47 -9',1)
  box(paper,-103,-49,206,99,4);lines(line,0,-12,14,194,4);text(from,0,37,14,180,wood,true)
 }else{
  if(!blank)stamp(k,56,-8,width(k,84),.015)
  if(d)cancel(k,d)
  for(let j=0;j<3;j++)box('#967b545f',-97,9+17*j,78,1)
  if(to)text(to,-57,-4,16,86,wood,true)
  else{at(-54,-20,-.08);p(red,'0 8C-30 -9 -4 -17 0 -6C5 -17 27 -10 0 8');pop()}
 }
 pop()
}
function cancel(k,d){
 let w=width(k,84),m=mark(k,d)
 at();c.beginPath();c.rect(-108,-68,216,136);c.clip()
 S.postmark(c,56+w*m.x,-8+w*m.y,w*m.r,m)
 pop()
}
function instruments(){
 at(88,88,.5)
 box(dark,-12,28,24,99,10);box(wood,-9,29,18,95,8);box('#b6663c',-6,51,4,64)
 box(yellow,-11,36,22,12,3);box(brass,-11,42,22,6);box(yellow,-9,110,18,4)
 o(dark,0,0,46);o(brass,0,0,43);o(yellow,0,-2,41);o(dark,0,0,37)
 o('#528887',0,0,34);p('#caefe3','-25 -6Q-21 -23 -5 -25',5);o(paper,5,-26,2)
 p('#c2ded577','-23 23L20 -25Q25 -24 27 -17L-16 27Z');pop()
 at(476,118,-.24)
 box('#071d19aa',-43,-37,90,91,15);box('#99aba2',-44,-45,88,92,15);box('#18303a',-39,-41,78,84,15)
 box('#2f5152',-31,-29,62,62,14);o(dark,0,-10,36);o(brass,0,-15,34)
 o(yellow,0,-18,33);o(wood,0,-18,29);o(dark,0,-19,24);o('#47596c',-8,-30,11,4,-.47)
 box('#d1e7da',-38,0,4,23,2);pop()
 at(295,95,-.25)
 p('#aaa397','-98 -6L93 8L100 6L-90 -14Q-108 -13 -98 -6')
 p('#e3dbc5','-92 -13H95L104 -17L-89 -22Q-108 -20 -92 -13')
 o(brass,-83,-16,4);pop()
}
function table(){
 box(grad(0,0,0,480,'#24594c','#103c36','#0c2924'),0,0,560,480)
 for(let i=0;i<2;i++){
  let n=8+5*i;c.strokeStyle='#e9c87a88';c.lineWidth=1;c.strokeRect(n,n,560-2*n,480-2*n)
 }
 for(let x of [25,535])for(let y of [25,455])star(x,y,.85)
}
function saucer(t,splash=0){
 at(144,342,-.08)
 o('#020f1555',0,10,124,114)
 for(let [r,f] of [[124,'#b4b79d'],[121,paper],[115,'#20677a'],[111,paper],[99,'#36878b'],[96,'#fff9d9']])o(f,0,0,r,r*.91)
 for(let i=0;i<26;i++){at(0,0,i*PI/13,1,1);o('#397b7d',0,-104+9*cos(i*PI/13)**2,3.4,2.3);pop()}
 o(grad(0,-86,0,85,'#519591','#bce5ce','#78b7ac'),0,1,94,84)
 for(let i=0;i<3;i++){
  let u=(i/3+t*.53)%1
  c.strokeStyle='#fff';c.globalAlpha=(1-u)*(.3+splash*.65);c.lineWidth=2;c.beginPath();c.ellipse(0,2,49+44*u,39+42*u,0,0,7);c.stroke()
 }
 c.globalAlpha=1;p('#ffffffe0','-80 -14Q-69 -53 -38 -60M56 51Q65 45 70 38',4)
 pop()
}
function blotter(){
 at(414,341,.057)
 box('#081e1b88',-113,-107,233,230,7);box('#9a5934',-115,-113,230,226,6)
 box('#dea65d',-114,-113,228,221,6);box('#713d24',-109,-108,218,211)
 box('#caab82',-103,-101,206,202);box('#fff1d0',-103,-102,206,197)
 for(let i=0;i<65;i++)o('#ae754522',i*71%198-99,i*37%180-92,i%5+1,1)
 for(let j of [-1,1])for(let k of [-1,1]){
  at(0,0,0,j,k);p(wood,'71 106L111 66V106Z');o(yellow,100,93,3);pop()
 }
 pop()
}
function hinge(x,y,t,from=''){
 at(x,y)
 if(from){
  box('#ddbf8099',-73,-26,146,47,3);box('#fae3aa',-73,-28,146,45,2)
  text(from,0,-14,21,132,wood,true)
  box('#a67843',-73,-1,146,1);pop();return
 }
 box('#caa76a66',-22,-17,44,42);box('#f7dc9fca',-21,-18,42,40)
 at(0,0,0,1,cos(t*PI));box('#fff2c5ed',-21,0,42,23);pop()
 box('#c19856',-21,-1,42,1);pop()
}
function mounted(k,d,from,u){
 table()
 let h=L[k].w>100?1:0,w=h?387:244,H=S.size(L[k].id,w)[1]
 box('#d7b56b',41,29,478,428,4);box(paper,43,26,474,427,4)
 c.lineWidth=1.4;c.strokeStyle='#ad894e';c.strokeRect(55,40,450,399)
 for(let j=0;j<4;j++){o(wood,42,83+104*j,7);box('#cfa25d',14,79+104*j,32,7,3)}
 let y=225
 hinge(280,y-H/2,E(u*2),from)
 at(280,y-H/2,.09*(1-u),1,.58+.42*u)
 stamp(k,0,H/2,w,0,d);pop()
 text(name(k),280,407,25,397,wood,true)
}
function work(k,d,t,pos,phase,progress,from){
 if(phase==='mount'){mounted(k,d,from,E(progress));return}
 table()
 at();c.globalAlpha=phase==='frente'?E((pos.y-120)/120):1;instruments();pop()
 saucer(t,phase==='wet'?1-progress:0);blotter()
 let wet=phase==='wet',front=phase==='frente',dry=phase==='dry',loose=phase==='float'
 let u=E(progress),x=pos.x,y=pos.y
 if(front){
  let a=E((y-176)/166)
  envelope(x,y,-.09+.17*a,mix(1.11,.58,a),k,d);return
 }
 if(wet||loose){
  at(144,342);c.globalAlpha=wet?1-u:.0
  if(wet)envelope(0,0,.08,.58,k,0,'','','',false,true)
  pop()
 }
 if(wet){x+=33*(1-u);y-=2*(1-u)+9*sin(PI*u)}
 let w=width(k,dry?102+35*u:wet?49+53*u:102)
 if(loose){x+=2*sin(t*1.7);y+=3*sin(t*2.7)}
 at(x,y,dry?mix(-.16,.05,u):wet?mix(.08,-.16,u):-.16+.05*sin(2*t),1,dry?1-.22*sin(PI*u):1)
 stamp(k,0,0,w,0,d)
 if(wet){c.globalAlpha=.45*(1-u);o('#9adbd0',0,0,90,77)}
 if(dry&&u<1){
  let a=w/2,b=S.size(L[k].id,w)[1]/2,r=36*(1-u)
  p('#dec187',a+' '+(b-r)+'l-'+r+' 0v'+r+'Z')
 }
 pop()
 if(wet)for(let i=0;i<7;i++)o('#ffffffa6',144+sin(i*4)*(62+22*u),342+cos(i*4)*(61+14*u),5-4*u)
}
function flap(x,t){
 table()
 box('#091b1c',59,38,442,47,15);box('#ce8d40',62,36,436,41,9);box('#311f18',71,44,418,25,6)
 let u=E(t/.87),v=E((t-1.7)/.59)
 at();c.beginPath();c.rect(15,55,530,405);c.clip()
 at(280,0,0,max(.025,abs(cos(PI*v))),1);envelope(0,-153+396*u,.12*(1-u)-.025,1.91,x[2],x[3],x[4],x[5],x[6],v>.5);pop()
 pop()
 box(yellow,73,40,413,6,3)
}
function frontDesk(k,j,t,who,has,posted){
 office(t)
 clerk(285,225,.794,tone(who?j:k),t,who?1:-1)
 if(has)envelope(145,356,-.087,1,k,waitingDay)
 else{S.postmark(c,143,355,65,{top:'nuestra calle',date:date(day),waves:false,color:paper})}
 envelope(415,356,.078,1,j,posted?day:0)
}
function sceneMail(x,t){
 let k=x[2]
 office(t);clerk(236,223,.79,tone(k),t,1)
 envelope(279,355,-.045,1.29,k,x[3],x[4])
}
function poster(g){
 start(g,800,420)
 at(0,0,0,800/560,420/480);table();pop()
 box(wood,0,360,800,60);box('#e3a94f',0,360,800,9);box('#47221b',0,381,800,6)
 text(title,236,68,81,400,paper,true,700)
 clerk(273,358,1,tone(0),1,1,1)
 stamp(0,595,209,267,.105)
 for(let [x,y] of [[401,180],[68,154],[46,278],[744,92],[443,293]])star(x,y,1.24)
 end()
}
const demo=['s1','00000000000000000000',0,20818,'jo','sol','tenía dos. ahora tenemos una cada quien.']
function press(x,t){
 let k=x[2],d=x[3],u=E((t-.48)/.31)-E((t-1.05)/.31),down=E((t-2.19)/.36)-E((t-2.66)/.51)
 table()
 box('#8e4f29',0,290,560,190);box('#e5a85e',0,290,560,7);box('#2c5143',23,314,514,151,7)
 clerk(143,290,.71,tone(k),t,1,0,u)
 envelope(397,183,0,1,k,0,x[4])
 if(u>0){
  let end=196+257*u,curve='196 198Q300 '+(179+90*(1-u))+' '+end+' '+(190-15*u)
  p(dark,curve,14);p('#f27875',curve,10);o('#ff9994',end,190-15*u,14,10)
 }
 if(t>=2.55){at(397,183);cancel(k,d);pop()}
 at(453+width(k,84)*.34,-53+(228+width(k,84)*mark(k,d).y)*down,-.04)
 box(dark,-55,-44,110,49,5);box(brass,-53,-44,106,35,5);box(yellow,-53,-18,106,4)
 box(wood,-17,-96,34,58);o(wood,0,-102,44,35);o('#c46945',-5,-111,33,22);o('#ffc787',-19,-118,9,5,-.5);pop()
 lines(x[6]||name(k),280,385,26,463,4,paper)
}
function film(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g)
 let [,,k,d,to,from]=x
 start(g,560,700)
 box('#0b2d28',0,0,560,700)
 text(t<3.55?title:name(k),280,58,44,508,paper,true,700)
 at(0,110);c.beginPath();c.rect(0,0,560,480);c.clip()
 if(t<3.55)press(x,t)
 else if(t<10.6){
  let a=E((t-3.65)/1.21),b=E((t-7.23)/.97)
  let phase=t<4.86?'frente':t<6.56?'wet':t<8.2?'float':'dry'
  work(k,d,t,{x:mix(280,144,a)+270*b,y:mix(116,342,a)-121*sin(b*PI)},phase,
   clamp(phase==='wet'?(t-4.86)/1.7:(t-8.2)/2.4),from)
 }else if(t<12.1)mounted(k,d,from,E((t-10.6)/1.34))
 else{
  table();stamp(k,403,226,L[k].w>100?251:205,.07,d)
  clerk(171,383,.94,blend('#528450',tone(k),E((t-12.1)/1.25)),t,1,1)
  star(251,80,1.4);star(77,92,1.2)
 }
 pop()
 text(t<3.55?to?fill('para {name}',{name:iso(to)}):'un hola':t<6.56?'agua tibia':t<8.2?'ahí va.':t<10.6?'papel secante':t<12.1?'una tirita de papel':ink(k),280,645,34,485,yellow,true)
 end()
}
// Paper, a rubber handle, porcelain and a rather long tongue.
function sounds(events,length,rate=48000){
 let b=new AudioBuffer({numberOfChannels:1,length:round(rate*length),sampleRate:rate}),a=b.getChannelData(0),seed=15
 for(let [start,kind] of events){
  function play(t,d,hz,sweep,level,rough=0,decay=5){
   let low=0,phase=0
   for(let i=0,j=round((start+t)*rate);i<rate*d&&j<a.length;i++,j++){
    let u=i/rate/d
    phase+=2*PI*(hz+sweep*u)/rate
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    low+=(seed/2147483648-1-low)*.36
    a[j]+=level*min(1,i/(rate*.004),(1-u)*40)*exp(-u*decay)*(sin(phase)*(1-rough)+rough*low)
   }
  }
  if(kind===0){play(0,.31,270,680,.15,.16,1);play(.3,.09,960,-760,.32,.25);play(.57,.31,438,-305,.24,.08,2)}
  if(kind===1){play(0,.42,148,-82,.55,.14,9);play(0,.19,479,-290,.37,.64,9);play(.065,.3,94,-14,.21)}
  if(kind===2){
   play(0,1.2,0,0,.38,1);play(.04,.46,1645,0,.055)
   for(let j=0;j<12;j++)play(j*j*.012,.11,380+j*55,620,.071,.11)
  }
  if(kind===3){for(let j=0;j<6;j++)play(j*.061,.13,0,0,.17,1,2);play(.19,.16,160,18,.067)}
  if(kind===4){play(0,.36,767,0,.1);play(.15,.65,1150,0,.085)}
 }
 return b
}
const track=()=>sounds([[.48,0],[2.55,1],[3.54,3],[4.85,2],[7.33,2],[8.24,3],[10.78,3],[11.68,3],[13.26,4]],seconds)
let ac,source,muted=true
function hush(){source=null;G.close(ac);ac=null;G.loud(false)}
function audio(k){
 if(away||job||muted)return
 let s
 function fail(){hush();muted=true;set('#sound','reintentar');$('#sound').setAttribute('aria-pressed','false')}
 try{
  if(ac?.state==='interrupted')hush()
  if(source)source.stop()
  G.loud(true)
  if(!ac||ac.state==='closed')ac=new (window.AudioContext||window.webkitAudioContext)()
  let a=ac,start=a.currentTime
  s=source=a.createBufferSource()
  a.resume().catch(()=>{if(source===s)fail()})
  s.onended=()=>{if(source===s){source=null;G.loud(false)}}
  s.buffer=sounds([[0,k]],1.72,a.sampleRate)
  s.connect(a.destination);s.start()
  setTimeout(()=>{
   if(source===s&&(a.state!=='running'||a.currentTime<=start))fail()
  },900)
 }catch{fail()}
}
$('#sound').onclick=()=>{
 muted=!muted;set('#sound',muted?'sin audio':'sonido');$('#sound').setAttribute('aria-pressed',String(!muted))
 if(file){
  file=null;F.textContent='en video';I.replaceChildren()
 }
 if(muted)hush();else audio(0)
}
// The post office has two doors. Neither opening a link nor watching a film spends a stamp.
let screen,mode,letter,waitingDay,own,other,gaze=0,action,position,drag,auto,back,
 page=0,current=0,raf,last,t=0,startTime=0,away=false,job,file,pic,objectURL,pending,
 phase='',preview,epoch=0,flipAnim,observer
function clear(){
 I.replaceChildren();B.hidden=true;B.value='';file=null;F.textContent='en video'
 pic=null;pending=null
 if(objectURL)URL.revokeObjectURL(objectURL)
 objectURL=null;hide('#photo');$('#photo').removeAttribute('src')
}
function focus(s){
 $(s).focus({preventScroll:true});window.scrollTo(0,0)
}
function release(){
 if(!drag)return
 let d=drag;drag=null;position=d.origin
 try{A.releasePointerCapture(d.id)}catch{}
}
// Deliveries in different tabs share one writer where the browser provides Web Locks.
function exclusive(fn){
 let id=epoch,ran=false
 function apply(){if(ran||id!==epoch)return;ran=true;fn()}
 if(!volatile)try{
  if(navigator.locks?.request)return navigator.locks.request(key,apply).catch(e=>{if(!ran)apply();else throw e})
 }catch{}
 apply()
}
function show(kind,what='',head=title,top=true){
 epoch++;release();clear();resetPictures();cancelAnimationFrame(raf);observer?.disconnect();flipAnim?.cancel()
 if($('#bigger[open]'))$('#bigger').close()
 screen=kind;mode=what;phase='';auto=false;action=null;back=false
 set('h1',head);set('#one',notice);notice='';set('#bad','')
 for(let k of ['shop','book','detail','transfer'])hide('#'+k,k!==kind)
 for(let k of ['doors','step','flip','big','letter','write','sendrow','last'])hide('#'+k)
 hide('#desk',what==='correo');hide('#album',kind==='book')
 A.className=what==='correo'||what==='compose'||what==='posted'?'':'flat'
 set('#error','');set('#say','');set('#cue','')
 if(top)focus('h1')
}
function say(s,cue=''){set('#say',s);set('#cue',cue)}
function button(s,fn){
 hide('#step',!s);set('#step',s);action=fn
}
$('#step').onclick=()=>{if(!job)action?.()}
function pictureText(k){return L[k].seen[lang]}
function describe(s){
 if(mode!=='correo')s+=' '+pictureText(letter[2])
 A.setAttribute('aria-label',s)
}
function loop(){
 cancelAnimationFrame(raf);last=now()
 if(job||away)return
 if(calm.matches){
  if(mode==='arrival'&&phase!=='leer')readBack()
  if(mode==='soak'&&!drag){
   if(auto||phase==='dry'||phase==='mount')return exclusive(collect)
   if(phase==='wet')floating()
  }
  paint();return
 }
 raf=requestAnimationFrame(tick)
}
function travel(){
 let u=E((t-startTime)/duration())
 if(phase==='slide'){
  position={x:mix(280,144,u),y:mix(113,342,u)}
  if(u>=1||calm.matches)wet()
 }
 if(phase==='lift'){
  position={x:mix(144,414,u),y:342-124*sin(PI*u)}
  if(u>=1||calm.matches)dry()
 }
}
function paint(){
 if(away||job||screen!=='shop')return
 start(A.getContext('2d'),560,480)
 if(mode==='correo')frontDesk(own,other,t,gaze,!!waitingDay,!!state.out)
 else if(mode==='arrival')flap(letter,calm.matches||phase==='leer'?back?3:1:t)
 else if(mode==='soak')work(letter[2],letter[3],calm.matches?0:t,position,phase==='slide'?'frente':phase==='lift'?'float':phase,calm.matches?1:clamp((t-startTime)/duration()),letter[5])
 else if(mode==='posted'&&t<3.55&&!calm.matches)press(letter,t)
 else sceneMail(letter,t)
 end()
}
function tick(){
 if(job||away||screen!=='shop')return
 let n=now();t+=min(.12,n-last);last=n
 if(mode==='arrival'&&phase!=='leer'&&(calm.matches||t>=2.3))readBack()
 if(mode==='soak'&&!drag)travel()
 if(mode==='soak'&&!drag&&(calm.matches||t-startTime>=duration())){
  if(phase==='wet')floating()
  else if(phase==='float'&&auto)lift()
  else if(phase==='dry')mount()
  else if(phase==='mount')return exclusive(collect)
 }
 paint()
 if(!calm.matches&&(t<5||mode==='soak'&&phase!=='frente'&&(phase!=='float'||auto||t-startTime<5))){cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
}
function begin(){t=0;paint();loop()}
function counter(top=true){
 change();show('shop','correo',title,top)
 waitingDay=state.waiting[0];own=waitingDay?pick(waitingDay):0;other=state.out?.[2]??pick(day,true);gaze=waitingDay?0:1
 hide('#doors',false);hide('#last',!state.recent||state.recent[1]===state.out?.[1])
 set('#mine',waitingDay?'abre el tuyo':'en tu álbum');$('#mine').classList.toggle('done',!waitingDay)
 set('#other',state.out?'enlace de hoy':'escribe a alguien')
 let a=waitingDay?name(own):'en tu álbum'
 $('#mine').setAttribute('aria-label',$('#mine').textContent+(waitingDay?' · '+a+' · '+pictureText(own):''))
 $('#other').setAttribute('aria-label',[$('#other').textContent,name(other),pictureText(other)].join(' · '))
 describe(fill('un camaleón en la oficina de correos. a la izquierda, {a}. a la derecha, {b}.',{a,b:name(other)}))
 say(waitingDay?'uno es para ti. el otro no tiene nombre.':'ya puse a calentar más agua.',
 state.out?'sirve el mismo enlace.':fill('para enviar · {stamp} en {ink}',{stamp:name(other),ink:ink(other)}))
 if(state.out&&waitingDay)say('uno para ti. el otro está listo para enviar.')
 if(!waitingDay&&state.out)say('nadie sabe de qué color es cuando se va a casa.')
 begin()
}
$('#desk').onclick=()=>counter()
$('#album').onclick=()=>book(page)
for(let [i,s] of ['#mine','#other'].entries()){
 let look=()=>{if(i||waitingDay){gaze=i;paint()}}
 $(s).onfocus=look;$(s).onpointerenter=look
}
$('#mine').onclick=()=>{
 if(!waitingDay)return book(page)
 change()
 if(!state.waiting.includes(waitingDay))return counter()
 soak(['s1',token(),own,waitingDay,'','',''],waitingDay)
}
$('#other').onclick=()=>{
 change()
 if(state.out)return posted(state.out,false)
 compose(pick(day,true),true)
}
$('#last').onclick=()=>posted(state.recent,false)
function address(x){
 hide('#letter',!x.slice(4).some(Boolean))
 set('#address',x[4]?fill('para {name}',{name:iso(x[4])}):'')
 set('#signature',x[5]?fill('de {name}',{name:iso(x[5])}):'')
 set('#note',x[6]);hide('#big',!x.slice(4).some(Boolean))
}
$('#big').onclick=()=>G.bigger([$('#address').textContent,$('#note').textContent,$('#signature').textContent].filter(Boolean).join('\n\n'))
function arrive(x){
 show('shop','arrival','una carta para ti',false);letter=x
 describe(fill('entra un sobre por debajo de la puerta. en la estampilla, {stamp}.',{stamp:name(x[2])}))
 if(x[5]||x[6])button('leer el reverso',readBack)
 else readBack()
 begin()
}
function readBack(){
 phase='leer';back=!!(letter[5]||letter[6]);address(letter)
 hide('#flip',!back);set('#flip','ver el frente')
 let done=seen(letter)
 say(done?'esta ya está en tu álbum.':name(letter[2]))
 if(letter===demo)button('correo',()=>counter())
 else button(done?'ampliar':'a mi álbum',()=>done?detail(letter[2]):soak(letter,0))
 paint()
}
$('#flip').onclick=()=>{back=!back;set('#flip',back?'ver el frente':'voltear');paint()}
function compose(k,free){
 show('shop','compose','una para enviar')
 letter=['s1',token(),k,day,'','',''];preview=free
 hide('#write',false);hide('#sendrow',false);set('#send','enviar');$('#write').reset()
 $('#write').append($('#error'))
 for(let s of fields){
  $(s).removeAttribute('aria-invalid');$(s).removeAttribute('aria-describedby')
 }
 describe(fill('en la estampilla, {stamp}. el camaleón ya es del mismo color.',{stamp:name(k)}))
 say(name(k)+' · '+ink(k),'un enlace para todo el chat. en cada navegador se puede guardar una vez.')
 set('#cost',free?'hoy tienes un sobre para enviar. al crear el enlace, el mensaje queda tal cual.':'al crear el enlace, sale una repetida de tu álbum. puedes volver a usar el mismo enlace.')
 begin()
}
const fields=['#to','#from','#line']
function update(check){
 if(mode!=='compose')return letter
 let x=[...letter.slice(0,4),...fields.map(s=>clean($(s).value))]
 let i=fields.findIndex((s,i)=>!word(x[i+4],i===2?60:12))
 let error=$('#error')
 for(let s of fields){
  $(s).removeAttribute('aria-invalid');$(s).removeAttribute('aria-describedby')
 }
 if(i>=0||!mail(x)){
  let field=$(fields[i<0?2:i])
  field.closest('label').append(error)
  error.textContent=i<0?'un poco más corto para que quepa en el enlace, por favor.':i===2?'hasta 60 letras al reverso.':'hasta 12 letras por nombre.'
  field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby','error')
  if(check)field.focus()
  return
 }
 $('#write').append(error);error.textContent='';letter=x;paint();return x
}
for(let s of fields){
 let b=$(s)
 b.oninput=e=>{clear();if(!e.isComposing)update(false)}
 b.oncompositionend=()=>{clear();update(false)}
}
$('#write').onsubmit=e=>{e.preventDefault();$('#send').click()}
function posted(x,animate){
 let made=file
 show('shop','posted','una para enviar');letter=x
 if(animate&&made){file=made;F.textContent='enviar o guardar'}
 address(x);hide('#sendrow',false);set('#send','enviar enlace')
 describe(fill('en la estampilla, {stamp}. el camaleón ya es del mismo color.',{stamp:name(x[2])}))
 say(name(x[2]),'un enlace para todo el chat. en cada navegador se puede guardar una vez.')
 t=animate?0:4;paint();loop()
 if(animate)audio(0)
}
function send(x){G.send(url(x),{info:I,box:B})}
$('#send').onclick=()=>{
 if(job||away)return
 if(mode==='posted')return send(letter)
 if(mode!=='compose')return
 let x=update(true)
 if(!x)return
 exclusive(()=>{
 if(job||away||letter!==x||fields.some((s,i)=>clean($(s).value)!==x[i+4]))return
 let ok=change(()=>{
  if(preview){
   if(state.out||day!==x[3])return false
   state.out=x
  }else{
   if(count(x[2])<2)return false
   state.book[x[2]][0]--
  }
  state.recent=x;return true
 })
 if(!ok){
  set('#error','este sobre ya no está disponible. copia tu mensaje antes de volver al correo.')
  $('#error').scrollIntoView({block:'nearest'});return
 }
 posted(x,true);send(x)
 })
}
// There is no timer on the person. The gum, however, takes a moment.
function duration(){return ({slide:.81,wet:2.27,float:1.03,lift:.8,dry:1.99,mount:1.1})[phase]||1}
function lift(){release();auto=true;phase='lift';startTime=t;button('');audio(2);loop()}
function soak(x,d){
 show('shop','soak',name(x[2]))
 letter=x;waitingDay=d;phase='frente';position={x:280,y:113}
 A.className='grip'
 describe('arriba, un sobre. abajo, un plato a la izquierda y papel secante a la derecha.')
 say('desliza el sobre al agua para que se despegue la estampilla.','o déjamelo a mí.')
 button('hazlo por mí',()=>{release();auto=true;phase='slide';startTime=t;button('');audio(3);loop()})
 begin()
}
function wet(){
 phase='wet';startTime=t;position={x:144,y:342}
 say('agua tibia. lo primero que se rinde es el pegamento.')
 button(auto?'':'hazlo por mí',()=>{auto=true;button('');loop()})
 audio(2);loop()
}
function floating(){
 phase='float';startTime=t;position={x:144,y:342}
 say('ahí va.',auto?'':'dale un empujoncito. pásala al papel secante de la derecha.')
 describe('la estampilla flota en el plato.')
 button(auto?'':'al papel secante',lift)
}
function dry(){
 phase='dry';startTime=t;position={x:414,y:341}
 say('se le doblan las esquinas. luego se le pasa.');button('')
 describe('la estampilla se seca sobre el papel.');audio(3);loop()
}
function mount(){
 phase='mount';startTime=t;say('una tirita de papel')
 describe('una tirita de papel doblada sujeta la estampilla en su lugar.');audio(4)
}
function collect(){
 let [,id,k,,,from]=letter
 let added=change(()=>{
  if(waitingDay){
   if(!state.waiting.includes(waitingDay))return false
   state.waiting=state.waiting.filter(d=>d!==waitingDay);state.days++
  }else{
   if(seen(letter))return false
   state.seen.push(id)
  }
  if(count(k))state.book[k][0]=min(1e12,count(k)+1)
  else state.book[k]=[1,today(),from]
  return true
 })
 book(floor(k/6),false,k)
 let caption=count(k)>1?'una repetida. ahora sí hay para cambiar.':name(k)+' · '+ink(k)
 if(added&&from)caption+=' · '+fill('de {name}',{name:iso(from)})
 set('#aside',added?caption:waitingDay?'hay novedades en el correo. revisa tu álbum.':'esta ya está en tu álbum.')
 if(added){
  let b=$('#leaf').querySelector('[data-k="'+k+'"]')
  b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})
 }
}
function point(e){
 let b=A.getBoundingClientRect()
 return {x:(e.clientX-b.left)*560/b.width,y:(e.clientY-b.top)*480/b.height}
}
A.onpointerdown=e=>{
 if(away||job||!e.isPrimary||mode!=='soak'||auto||drag||!['frente','float'].includes(phase)||e.button!==0)return
 let a=point(e)
 if(abs(a.x-position.x)>(phase==='frente'?146:93)||abs(a.y-position.y)>99)return
 try{A.setPointerCapture(e.pointerId)}catch{return}
 drag={id:e.pointerId,a,origin:position}
}
A.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 let {x,y}=point(e)
 position={x:clamp(x+drag.origin.x-drag.a.x,60,500),y:clamp(y+drag.origin.y-drag.a.y,55,432)}
 paint()
}
A.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 let end=point(e)
 if(end.x<0||end.x>560||end.y<0||end.y>480){
  release();paint();return
 }
 A.onpointermove(e)
 let {x,y}=position;drag=null
 if(phase==='frente'){
  if(Math.hypot((x-144)/136,(y-342)/126)<=1)wet()
  else position={x:280,y:113}
 }else if(abs(x-414)<=126&&abs(y-341)<=124)dry()
 else{
  position={x:clamp(x,120,171),y:clamp(y,327,358)}
  audio(2);startTime=t;loop()
 }
 paint()
}
A.onpointercancel=A.onlostpointercapture=e=>{if(drag?.id===e.pointerId){release();paint()}}
// One leaf, six mounts. The other engravings stay in their drawers.
function mountArt(k,x,y,w,bookState=state.book){
 let r=bookState[k],v=width(k,w),h=S.size(L[k].id,v)[1]
 at(x,y,0,w/100)
 if(r)hinge(0,-h*50/w,1,r[2])
 else{
  c.strokeStyle='#96773f66';c.lineWidth=1;c.setLineDash([4,3])
  c.strokeRect(-v*50/w-4,-h*50/w-4,v*100/w+8,h*100/w+8);c.setLineDash([])
 }
 pop()
 stamp(k,x,y,v,r?(k%3-1)*.025:0,r?.[1],!r)
}
function copyLine(k){
 return count(k)>1?fill('para cambiar · {n}',{n:count(k)-1}):''
}
function renderCell(b){
 let k=+b.dataset.k,g=b.querySelector('canvas').getContext('2d')
 c=g;c.clearRect(0,0,g.canvas.width,g.canvas.height);at(0,0,0,2)
 mountArt(k,127,113,124);pop()
}
$('#more').onclick=()=>{counter();$('#mine').click()}
function book(n,turning=false,recent=-1){
 change();let dir=n<page?-1:1
 show('book','','mi álbum',!turning);page=(n+5)%5
 let leaf=$('#leaf');leaf.replaceChildren()
 set('#number',fill('página {n}',{n:page+1}))
 hide('#more',!state.waiting.length)
 set('#aside','toca una estampilla para verla de cerca. también las que apenas se ven.')
 if(window.IntersectionObserver)observer=new IntersectionObserver(entries=>{
  for(let e of entries)if(e.isIntersecting&&screen==='book'&&leaf.contains(e.target)){
   renderCell(e.target);observer?.unobserve(e.target)
  }
 })
 for(let k=page*6;k<page*6+6;k++){
  let b=el('button'),a=el('canvas'),r=state.book[k]
  b.type='button';b.dataset.k=k;b.onclick=()=>detail(k)
  a.width=508;a.height=400;a.setAttribute('aria-hidden','true')
  b.append(a,name(k));leaf.append(b)
  let meta=r?[r[2]?fill('de {name}',{name:iso(r[2])}):'',copyLine(k)].filter(Boolean).join(' · '):''
  if(copyLine(k)){let small=el('small');small.textContent=copyLine(k);b.append(small)}
  b.setAttribute('aria-label',[k+1,name(k),ink(k),pictureText(k),!r?'espacio vacío':when(r[1]),meta].filter(Boolean).join(' · '))
  if(observer)observer.observe(b);else renderCell(b)
 }
 if(!calm.matches){
  if(turning){
   leaf.style.transformOrigin=dir===1?'left':'right'
   flipAnim=leaf.animate?.([{transform:'perspective(1000px) rotateY('+dir*58+'deg)',opacity:.44},{transform:'none',opacity:1}],{duration:390,easing:'ease-out'})
  }else if(recent>=0)flipAnim=leaf.querySelector('[data-k="'+recent+'"]')?.animate?.([{transform:'perspective(500px) rotateX(52deg)'},{transform:'none'}],{duration:650,easing:'ease-out'})
 }
}
$('#prev').onclick=()=>{audio(3);book(page-1,true)}
$('#next').onclick=()=>{audio(3);book(page+1,true)}
function closeUp(){
 let k=current,h=round(1200*L[k].h/L[k].w)
 J.width=1280;J.height=h+80
 c=J.getContext('2d')
 stamp(k,640,J.height/2,1200)
}
function detail(k){
 read();show('detail','',name(k));current=k
 closeUp()
 J.setAttribute('aria-label',[name(k),ink(k),pictureText(k)].join(' · '))
 set('#animal',fill('n.º {n} · {ink}',{n:k+1,ink:ink(k)}))
 set('#ink',copyLine(k));set('#entry',L[k].note[lang])
 let r=state.book[k]
 set('#hinge',r?[when(r[1]),r[2]?fill('de {name}',{name:iso(r[2])}):''].filter(Boolean).join(' · '):'un espacio en el álbum, justo a su medida.')
 $('#job').href=root+'/'+L[k].page+'/'
 hide('#swap',count(k)<2)
}
$('#swap').onclick=()=>compose(current,false)
$('#back').onclick=()=>{
 book(floor(current/6));$('#leaf').querySelector('[data-k="'+current+'"]').focus()
}
function redraw(k){
 if(screen==='detail'&&(k===undefined||current===k))closeUp()
 else if(screen==='book'){
  for(let b of $('#leaf').children)if((k===undefined||k===+b.dataset.k)&&b.getBoundingClientRect().top<innerHeight&&b.getBoundingClientRect().bottom>0)renderCell(b)
 }else paint()
}
S.when(id=>{
 let k=L.findIndex(s=>s.id===id)
 if(k>=0)redraw(k)
})
function suitcase(incoming){
 change();show('transfer','','mover álbum',!incoming)
 let {x,trimmed,partial}=incoming?{x:incoming}:pack()
 set('#about',incoming?'de cada estampilla te quedas con el montón más grande. conservas el resto de tu álbum.':'abre este enlace en tu otro teléfono. el álbum también se queda aquí.')
 set('#extra',incoming?'':[
  'el enlace puede incluir nombres. guárdalo solo para ti.',
  trimmed?'caben todas las estampillas. algunos nombres no caben.':'',
  partial?'en el otro teléfono, algunos sobres de antes pueden aparecer como nuevos.':''
 ].filter(Boolean).join('\n'))
 set('#join',incoming?'juntar los álbumes':'enviar álbum')
 $('#join').onclick=()=>{
  if(!incoming)return send(x)
  exclusive(()=>{combine(x);book(0);set('#aside','un solo álbum. de cada estampilla guardamos el montón más grande.')})
 }
}
$('#move').onclick=()=>suitcase()
function picture(kind,k,n,bookState){
 let a=el('canvas'),sheet=kind==='sheet',single=kind==='wall'
 a.width=single?1440:sheet?2480:1800;a.height=single?2880:sheet?3508:2400
 if(single){
  start(a.getContext('2d'),480,960);box(deep,0,0,480,960)
  stamp(k,240,523,L[k].w>100?433:391);end()
 }else if(sheet){
  start(a.getContext('2d'),1240,1754);box('#fffefa',0,0,1240,1754)
  for(let j=0;j<30;j++)stamp(j,148+j%5*236,166+floor(j/5)*267,L[j].w>100?220:192,0,0,false,false)
  text('vale por un hola. no sirve para mandar cartas.',620,1681,33,1140,dark,true);end()
 }else{
  start(a.getContext('2d'),600,800);box(paper,0,0,600,800);c.strokeStyle=brass;c.lineWidth=1;c.strokeRect(13,13,574,774)
  text(fill('página {n}',{n:n+1}),300,41,22,480,wood,true)
  for(let i=0;i<6;i++){
   let j=n*6+i,x=160+i%2*280,y=163+floor(i/2)*235
   mountArt(j,x,y,122,bookState)
   text(name(j),x,y+103,19,237)
   let r=bookState[j]
   if(r&&r[0]>1)text(fill('para cambiar · {n}',{n:r[0]-1}),x,y+124,15,240,wood)
  }
  end()
 }
 return a
}
function resetPictures(){
 for(let s of ['#wall','#pagepic','#sheet']){let b=$(s);b.textContent=b.dataset.label;b.disabled=false}
}
for(let kind of ['wall','pagepic','sheet']){
 let b=$('#'+kind);b.dataset.label=b.textContent
 b.onclick=async()=>{
  if(pending)return
  if(pic?.kind===kind)return share(pic.file)
  clear();resetPictures()
  let id=epoch,k=current,n=page,list=kind==='wall'?[L[k]]:kind==='sheet'?L:L.slice(n*6,n*6+6)
  let bookState=state.book.map(r=>r&&r.slice())
  pending=kind;b.disabled=true;b.textContent='un momento…'
  try{
   await document.fonts?.ready
   for(let i=0;i<list.length;i+=4){
    await Promise.all(list.slice(i,i+4).map(s=>S.load(s.id)))
    if(epoch!==id)return
   }
   let a=picture(kind,k,n,bookState),blob
   try{blob=await new Promise(done=>a.toBlob(done))}
   finally{a.width=a.height=0}
   if(id!==epoch)return
   if(!blob)throw 0
   pic={kind,file:new File([blob],kind==='sheet'?'our-street.png':kind==='wall'?L[k].id+'.png':'album.png',{type:'image/png'})}
   let img=$('#photo')
   img.alt=list.map(s=>{
    let j=L.indexOf(s),r=bookState[j]
    let caption=[s.name[lang],s.seen[lang]]
    if(kind==='pagepic'){
     if(!r)caption.push('espacio vacío')
     else caption.push(when(r[1]),r[2]?fill('de {name}',{name:iso(r[2])}):'',copyLine(j))
    }
    return caption.filter(Boolean).join(' · ')
   }).join('. ')
   img.src=objectURL=URL.createObjectURL(blob);img.hidden=false
   b.textContent='enviar o guardar';b.scrollIntoView({block:'nearest'})
   I.textContent='también puedes mantener el dedo sobre la imagen.'
  }catch{if(id===epoch){I.textContent='no salió la imagen. inténtalo de nuevo.';b.textContent=b.dataset.label}}
  finally{if(id===epoch){b.disabled=false;pending=null}}
 }
}
async function share(f){
 let files=[f],id=epoch
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(epoch!==id)return
 let b=el('a');b.href=URL.createObjectURL(f);b.download=f.name;document.body.append(b);b.click();b.remove()
 setTimeout(()=>URL.revokeObjectURL(b.href),60000)
 if(f===file)I.textContent='¿no se guardó? abre esta página en tu navegador.'
}
// When AAC is missing, put 420 VP8 frames and the Opus packets on one 14-second clock.
// This one short WebM cluster fits in signed millisecond offsets.
async function fixedWebm(x,sound,signal,progress){
 let bytes=(...a)=>Uint8Array.of(...a),str=s=>new TextEncoder().encode(s)
 function uint(n,w=1){
  while(n>=256**w)w++
  return Uint8Array.from({length:w},(_,i)=>floor(n/256**(w-i-1))%256)
 }
 function tag(n,...data){
  let b=new Blob(data.map(q=>typeof q==='number'?uint(q):typeof q==='string'?str(q):q))
  return new Blob([uint(n),uint(b.size+0x10000000,4),b])
 }
 function real(n){let v=new DataView(new ArrayBuffer(8));v.setFloat64(0,n);return v.buffer}
 let v={codec:'vp8',width:864,height:1080,framerate:30,bitrate:4200000},
 a={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:96000}
 if(!(await VideoEncoder.isConfigSupported(v)).supported||!(await AudioEncoder.isConfigSupported(a)).supported)throw 0
 let canvas=el('canvas'),frames=[],err,video,audio,head,first
 canvas.width=v.width;canvas.height=v.height
 let g=canvas.getContext('2d',{alpha:false})
 function check(){if(err||signal.aborted)throw 0}
 function encoder(C,config,i){
  let q=new C({error:e=>err=e,output:(chunk,m)=>{
   if(i===2){first??=chunk.timestamp;head??=m.decoderConfig?.description}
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
   check();film(g,i/30,x)
   let frame=new VideoFrame(canvas,{timestamp:round(i*1e6/30)})
   try{video.encode(frame,{keyFrame:i%60===0})}finally{frame.close()}
   progress(i/(seconds*30))
  }
  await video.flush();check()
  let ebml=tag(0x1a45dfa3,tag(0x4286,1),tag(0x42f7,1),tag(0x42f2,4),tag(0x42f3,8),tag(0x4282,'webm'),tag(0x4287,4),tag(0x4285,2))
  let info=tag(0x1549a966,tag(0x2ad7b1,1000000),tag(0x4489,real(seconds*1000)),tag(0x4d80,'pointcast'),tag(0x5741,'pointcast'))
  let picture=tag(0xae,tag(0xd7,1),tag(0x73c5,1),tag(0x83,1),tag(0x86,'V_VP8'),tag(0x23e383,33333333),tag(0xe0,tag(0xb0,v.width),tag(0xba,v.height)))
  head??=bytes(...str('OpusHead'),1,1,56,1,128,187,0,0,0,0,0)
  let delay=round(new DataView(head).getUint16(10,true)*1e9/48000)
  let track=tag(0xae,tag(0xd7,2),tag(0x73c5,2),tag(0x83,2),tag(0x86,'A_OPUS'),tag(0x63a2,head),tag(0x56aa,delay),tag(0x56bb,80000000),tag(0xe1,tag(0xb5,real(48000)),tag(0x9f,1)))
  let cluster=tag(0x1f43b675,tag(0xe7,0),...frames.sort((p,q)=>p[0]-q[0]).map(p=>p[1]))
  progress(1)
  return new Blob([ebml,tag(0x18538067,info,tag(0x1654ae6b,picture,track),cluster)],{type:'video/webm'})
 }finally{
  for(let q of [audio,video])if(q&&q.state!=='closed')q.close()
  canvas.width=canvas.height=0
 }
}
function webm(b,track,a,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=document.createElement('canvas');canvas.width=864;canvas.height=1080
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);film(g,0,b)
  let stream=canvas.captureStream(30),chunks=[],r,frame,done=false,full=false
  function stop(ok){
   if(done)return
   done=true;cancelAnimationFrame(frame)
   try{if(r&&r.state!=='inactive')r.stop()}catch{}
   stream.getTracks().forEach(t=>t.stop())
   if(ok&&chunks.length)resolve(new Blob(chunks,{type:'video/webm'}));else reject()
  }
  try{
   stream.addTrack(bus.stream.getAudioTracks()[0])
   r=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8,opus',videoBitsPerSecond:4400000})
   signal.addEventListener('abort',()=>stop(false),{once:true})
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
   r.onerror=()=>stop(false);r.onstop=()=>stop(full)
   r.start()
   let zero=a.currentTime+.08,limit=now()+seconds+4
   src.start(zero)
   function step(){
    if(done)return
    try{
     if(now()>limit||a.state!=='running')return stop(false)
     let t=max(0,a.currentTime-zero)
     if(t>=seconds){full=true;r.stop();return}
     film(g,t,b);progress(t/seconds);frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
const support=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||pending)return
 if(file)return share(file)
 let x=update(true);if(!x)return
 I.replaceChildren();B.hidden=true;hush()
 let recorder,token=job=new AbortController(),signal=token.signal,
 controls=[...document.querySelectorAll('button,input,textarea')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30},sound=null,score
  try{
   if(!muted){
    recorder=new(window.AudioContext||window.webkitAudioContext)()
    recorder.resume().catch(()=>{})
    signal.addEventListener('abort',()=>G.close(recorder),{once:true})
   }
  }catch{}
  let m=await support
  try{score=louder(track(),1);if((await m.canFilm({...spec,sound:score})).ok)sound=score}catch{}
  await Promise.all([document.fonts?.ready,S.load(L[x[2]].id)])
  if(signal.aborted)return
  if(!sound&&score&&window.AudioEncoder&&window.VideoEncoder)try{
   let blob=await fixedWebm(x,score,signal,onProgress)
   if(!signal.aborted)file=new File([blob],'swaps.webm',{type:'video/webm'})
   return
  }catch{if(signal.aborted)return}
  if(!sound&&score&&recorder?.state==='running'&&window.MediaRecorder?.isTypeSupported?.('video/webm;codecs=vp8,opus')){
   try{
    let blob=await webm(x,score,recorder,signal,onProgress)
    if(!signal.aborted)file=new File([blob],'swaps.webm',{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  G.close(recorder)
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  if(signal.aborted)return
  let out=await m.film({...spec,seconds,signal,sound,bitrate:4400000,onProgress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'swaps.mp4',{type:'video/mp4'})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(recorder);controls.forEach(b=>b.disabled=false);job=null
  F.textContent=file?'enviar o guardar':'en video'
  if(!away){paint();if(screen==='shop')loop()}
 }
}
function load(){
 job?.abort();hush();change();here=location.href
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=G.read()}catch{}
  if(mail(x))return arrive(x)
  let incoming=unpack(x);if(incoming)return suitcase(incoming)
  arrive(demo);set('#bad',"falta parte del enlace. aquí tienes un ejemplo.")
 }else counter(false)
}
function navigate(){
 if(here!==location.href){load();focus('h1')}
}
function freshen(){
 clearTimeout(alarm)
 if(away)return
 if(!job&&today()>day){
  if(mode==='correo')counter(false)
  else if(screen==='book'){
   change();hide('#more',!state.waiting.length)
  }
 }
 alarm=setTimeout(freshen,30000)
}
function storage(e){
 if((e.key!==null&&e.key!==key)||volatile||away||job)return
 read()
 if(mode==='correo')counter(false)
 else if(screen==='book'&&!pending&&!pic){
  let k=document.activeElement?.dataset.k,y=scrollY
  book(page,true)
  flipAnim?.cancel()
  if(k!==undefined)$('#leaf').querySelector('[data-k="'+k+'"]')?.focus({preventScroll:true})
  window.scrollTo(0,y)
 }
 else if(mode==='arrival'&&phase==='leer'&&seen(letter))readBack()
}
addEventListener('storage',storage)
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;job?.abort();cancelAnimationFrame(raf);release();hush();clearTimeout(alarm)
},()=>{
 away=false;openDoors();navigate();freshen()
 if(!volatile&&screen){let old=JSON.stringify(state);read();if(old!==JSON.stringify(state))storage({key})}
 paint();loop()
})
calm.onchange=()=>{flipAnim?.cancel();paint();loop()}
// A cached plate includes its lettering. Let Jost get there first when it can.
const fonts=Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).catch(()=>{})
function openDoors(){if(!screen){load();freshen()}}
fonts.then(()=>{openDoors();redraw()})
setTimeout(openDoors,400)
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.SWAPS={seconds,draw:(ctx,t)=>film(ctx,t,demo)}
})()
