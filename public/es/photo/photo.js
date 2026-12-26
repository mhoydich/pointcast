/* The family photo, for a family that isn’t in one room this year. Somebody sets up the camera in a living room, on a back step or on a pier at dusk, and everybody who opens the link draws themselves in: a face, hair, something on their head, what they’re wearing, how they’re there, and what they’ve brought, from a casserole to a pair of rabbit ears for whoever’s next to them. Nobody’s camera is used. A place can be saved for somebody who hasn’t answered yet, or who isn’t coming back. When enough of them are there, anybody can set the timer and run round to get in. It takes three: somebody blinks, somebody moves, and the good one, and you pick. Links that cross in the family chat are put together on each phone. The drawings and the names are in the link and nowhere else: pointcast.xyz/photo/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
C=$('#print'),D=$('#maker'),N=$('#name'),L=$('#line'),S=$('#scene'),F=$('#film'),I=$('#status'),B=$('#link'),Y=$('#say'),A=$('#actions'),P=$('#prints'),
{PI,sin,cos,min,max,abs,floor}=Math,clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),
ink='#302439',milk='#fff2d8',gold='#ffc354',red='#da493c',sea='#227477',
skins=['#ffe0bc','#f6bb87','#da9262','#b76a46','#81422f','#562d29'],
hair=[ink,'#784029','#c25c31','#e8ac48','#b7bbc0','#fff1da'],
shirts=[red,sea,'#5056a1','#eca327','#953657','#729853',milk,ink],
rows=[
'piel|clara|dorada|canela|media|morena|oscura',
'pelo|corto|rizos|largo|rastas|moño|nada',
'color de pelo|negro|castaño|cobrizo|rubio|gris|blanco',
'en la cabeza|nada|pañuelo|turbante|gorra|gorro de papel',
'lentes|no|redondos|cuadrados',
'barba|no|corta|poblada',
'ropa|roja|turquesa|azul|amarilla|vino|verde|crema|negra',
'cara|sonrisa|risa|oh|en calma|guiño',
'qué llevas|nada|cazuela|guitarra|bebé|perro|pastel|orejas de conejo',
'tu pose|de pie|de rodillas|brazo del sofá|silla de ruedas|durmiendo'
].map(s=>s.split('|'))
let c
function at(x,y,s=1,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)}
function end(){c.restore()}
function fill(f){c.fillStyle=f;c.fill()}
function o(f,x,y,w,h=w,r=0){c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);fill(f)}
function b(f,x,y,w,h,r=0){
 c.beginPath();r=min(r,w/2,h/2)
 c.moveTo(x+r,y);for(let [a,d,i,j] of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])c.arcTo(a,d,i,j,r)
 fill(f)
}
function l(f,x,y,u,v,w=1){c.beginPath();c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
function p(f,d){c.fillStyle=f;c.fill(new Path2D('M'+d))}
function txt(s,x,y,n,w,f=ink,it=false){
 c.font=it?'italic '+n+'px Georgia,serif':'500 '+n+'px Jost,system-ui,sans-serif'
 c.textAlign='center';c.direction=s.startsWith('\u2068')?'ltr':G.way(s);c.fillStyle=f;c.fillText(s,x,y,w)
}
function head(a,blink){
 let [i,h,j,k,g,d,,e]=a,s=skins[i],f=hair[j]
 let aid=k>=5
 k%=5
 if(k==1||k==2)h=5
 if(h==4)o(f,5,-25,13,12)
 if(h==2||k==1)b(k==1?sea:f,-27,-22,54,56,21)
 for(let u of [-1,1]){
  if(h==3)for(let v=0;v<3;v++)l(f,u*(15+v*4),-12,u*(17+v*5),31-v*4,5)
  o(s,23*u,4,5,7);o('#912e353d',24*u,4,2,4)
 }
 b(s,-23,-23,46,48,20)
 if(h!=5||k==1){
  if(k==1)f=sea
  p(f,'-24 5Q-34 -27 0 -28Q29 -27 24 6L14 -12Q-8 -7 -17 -10Z')
  if(h==1&&![1,2].includes(k))for(let v=0;v<9;v++)o(f,21*cos(v*.39),-8-14*sin(v*.39),8)
 }
 if(d)p(hair[j],'-22 4Q-14 18 0 10Q15 17 22 4Q22 26 0 '+(d==1?26:32)+'Q-23 28 -22 4')
 for(let u of [-1,1]){
  o('#f0605055',u*15,10,5,2.5)
  l(hair[j],u*7,-5,u*14,-6,1.6)
  let x=u*10
  if(g==1){o(ink,x,2,8.8);o(s,x,2,6.8)}
  if(g==2){b(ink,x-9,-5,18,14,4);b(s,x-7,-3,14,10,3)}
  if(blink&&a[9]==4){
   l(i>3?milk:ink,x-3*u,2,x+3*u,0,1.7)
   l(i>3?milk:ink,x-3*u,2,x+3*u,4,1.7)
  }else if(blink||a[9]==4||e==4&&u==1)l(i>3?milk:ink,x-3,2,x+3,2,2)
  else{o(milk,x,2,3.6,4);o(ink,x,2,2.6,3.6);o(milk,x+.8,.8,.85)}
 }
 if(g)l(ink,-2,1,2,1,2)
 o('#8e392c75',0,7,2.6,1.7)
 let m=d?j>2?ink:milk:i>3?milk:'#632c36'
 if(!e||e==4)p(m,'-6 12Q0 16 6 12Q0 21 -6 12')
 if(e==1){o(ink,0,15,6,5);b(milk,-5,11,10,3,1);o(red,0,18,3,1.4)}
 if(e==2)o(m,0,15,3,4)
 if(e==3)l(m,-3,15,3,15,1.5)
 if(k==1){p('#389c95','-25 1Q-33 -37 5 -32Q-17 -22 -25 1M23 0Q19 -16 -5 -20L5 -32Q31 -30 23 0');p(sea,'-23 13Q0 39 23 13L29 35H-25Z')}
 if(k==2){o('#754787',0,-19,26,14);for(let u of [-1,1])o('#b56183',u*10,-19,16,6,-.5*u)}
 if(k==3){b(red,-24,-30,48,18,9);b(ink,-9,-16,40,5,2);o(gold,1,-23,4)}
 if(k==4){p(gold,'-26 -12L1 -38L26 -12Z');b(milk,-26,-15,52,6);l(red,-2,-29,8,-16,2)}
 if(aid){l(gold,25,-3,27,5,6);o(ink,23,6,3);o(gold,23,6,1.5)}
}
function prop(t,m){
 if(t==1){
  b(red,-22,-5,44,17,7);b(milk,-26,-6,52,4,2);o(gold,0,-7,20,5)
  for(let x=-12;x<=12;x+=8)o(sea,x,-7,2)
 }
 if(t==2){
  at(0,0,1,-.6);l(ink,-9,0,31,0,7);b('#96502c',24,-6,12,12,3)
  o('#9c432b',-9,1,16);o(gold,-10,0,15);o(gold,2,0,11);o(ink,-3,0,6)
  for(let y of [-1,1])l(milk,-16,y,32,y);end()
 }
 if(t==3){at(0,0,1,-.5);o(milk,0,0,13,21);o('#c77d50',0,-9,10);l(ink,-5,-9,-2,-9,1.4);l(ink,2,-9,5,-9,1.4);p('#8fd3c0','-13 -1L12 9Q-7 36 -13 -1');end()}
 if(t==4){
  at(m*5,0,1,m*.38)
  for(let u of [-1,1])o('#713329',13*u,-1,5,12,-.3*u)
  o('#e59446',0,0,14);o(milk,0,5,8)
  for(let u of [-1,1])o(ink,u*6,-3,2)
  o(ink,0,3,4,3);o(red,1,12,3,4);end()
 }
 if(t==5){b(milk,-21,9,42,3);b('#bd6741',-17,-6,34,15);b(milk,-17,1,34,3);o(milk,0,-6,17,6);p(ink,'0 -6L17 -7V9H9L9 -1Z');o(red,-8,-10,4)}
}
function ears(s){
 o(s,0,0,7)
 for(let i of [-1,1]){l(ink,2*i,0,7*i,-14,7);l(s,2*i,0,7*i,-14,5)}
}
function person(a,m=0,blink=false,run=0,reserved=false){
 let [i,,,,,,j,,t,v]=a,s=skins[i],f=shirts[j],sit=v==2||v==3
 o('#351f353d',0,68,38,5)
 if(reserved&&!sit){
  b('#834632',-27,12,54,43,5)
  for(let u of [-1,1])l('#542f34',u*25,15,u*25,67,5)
  b('#f8bf67',-28,12,56,9,3);b('#be6740',-28,47,56,8,3)
 }
 if(v==2){b('#923346',-30,37,60,33,7);b('#c9504b',-34,34,68,12,6)}
 for(let u of [-1,1]){
  let x=u*(v==1?24:10+(v==3?0:run*14)),y=v==1?58:65-(v==3?0:max(0,run*u)*11)
  l(ink,10*u,46,x,y,11)
  l('#593843',x,y,x+u*6,y,8)
  if(v==3){
   o(ink,26*u,52,10,19);o('#86a8a2',26*u,52,7,15);o(ink,26*u,52,4,11)
   l(ink,u*27,45,u*27,25,4);l('#aac5c2',u*24,43,u*28,61,1.5)
   l('#4f6974',u*8,64,u*19,64,4)
  }
 }
 at(0,v==1?7:0,1,m*.13)
 b(f,-20,17,40,sit?32:36,12)
 for(let u of [-1,1]){
  l(f,15*u,28,24*u,42,12)
  l(f,24*u,42,(t&&t<6?14:24)*u,t&&t<6?41:49+u*8*run,10)
 }
 if(j%3==0)for(let y of [32,39,46])b('#fff9cf8c',-20,y,40,3)
 else if(j%3==1)for(let y of [32,40])o(gold,0,y,1.7)
 else p(milk,'-7 31L0 36L7 31L6 41H-6Z')
 p(milk,'-10 20L0 29L10 20Z')
 at(0,0,1,v==4?.34:m*.24+.04*(i%3-1));head(a,blink);end()
 at(0,40);prop(t,m);end()
 for(let u of [-1,1])o(s,u*(t&&t<6?17:24),t&&t<6?43:50+u*8*run,5)
 end()
}
function wash(y,z,a,d){
 let g=c.createLinearGradient(0,y,0,z);g.addColorStop(0,a);g.addColorStop(1,d);return g
}
function sky(){
 b(wash(0,200,'#30437c','#fa8e72'),0,0,400,210)
 o('#ffd489',272,116,44)
 for(let i=0;i<37;i++)o(milk,15+i*119%380,20+i*31%91,i%3*.5+.4)
 b(wash(180,310,'#548ba2','#243658'),0,180,400,135)
 for(let i=0;i<56;i++)b(i%2?'#ffbb7a':'#fff4db7a',i%2?234+i*67%64:i*73%380,181+i*31%105,9+i%17,2)
 p(ink,'0 201L0 124L41 166L89 156L130 181L203 196L0 211')
 p(milk,'326 204L326 152L299 204ZM330 204V167L345 204Z')
 p(ink,'294 207H350L341 214H302Z')
}
function scene(z){
 if(z==2)sky()
 else{
  b(wash(0,321,z?'#356179':'#1e6569',z?'#558992':'#99b994'),0,0,400,400)
  if(z)for(let y=23;y<320;y+=23)l('#20375269',0,y,400,y,3)
  else for(let i=0;i<108;i++)o('#ffedbb37',i%12*34+12,floor(i/12)*31+21,3,6,.6)
  b(ink,109,29,182,214,72);b('#ffce8d',114,34,172,201,70)
  at(0,0);b(ink,120,40,160,192,68);c.clip()
  if(z){
   b(wash(30,190,milk,'#ed8345'),100,30,200,220)
   for(let i=0;i<7;i++)b('#953e3b',119+i*24,131-i%3*24,14,111)
  }else sky()
  l(ink,200,32,200,240,6);l(ink,100,124,300,124,6);end()
  for(let x of [55,345]){
   b('#883d31',x-16,238,32,52,7)
   for(let i=-3;i<=3;i++){
    l('#204543',x,249,x+i*10,166+i*i*5,2);o(i%2?'#1e5149':'#699755',x+i*9,170+i*i*5,10,23,i*.32)
   }
  }
 }
 b(wash(280,415,z?'#9e6152':'#a04c3b','#532f40'),0,280,400,140)
 for(let x=-5;x<=5;x++)l('#44223888',200+x*38,280,200+x*72,410,2)
 if(z==2){
  l(ink,0,243,400,243,9)
  for(let x of [32,364]){b('#633849',x-10,218,20,87,4);b('#f2bb87',x-11,218,22,6)}
 }else if(z){
  for(let y=270;y<390;y+=40){b('#81423b',53,y,294,31);b('#ce7452',41,y,318,9)}
 }else{
  o('#e29d57',200,356,181,47);o('#772f44',200,356,165,42)
  for(let x of [39,200,361])o('#ffbd64',x,356,8)
  b('#702740',54,182,292,145,30)
  for(let x of [60,202]){
   b('#b94547',x,187,138,92,23)
   for(let i=0;i<3;i++)o('#973840',x+27+41*i,209,3)
  }
  b('#da604b',49,266,302,40,15)
  for(let x of [54,346])b('#963244',x-24,234,48,84,19)
  l(gold,55,88,55,223,4);p('#ffbc64','35 67H75L86 110H24Z');o('#ffe996',55,110,31,5)
 }
 for(let i=0;i<=14;i++){
  let x=i*27+11,y=17+34*sin(i*PI/14)
  l(ink,x,y,x+27,17+34*sin((i+1)*PI/14),1.8)
  l(ink,x,y,x,y+6,2);o('#ffbf4e44',x,y+9,10);o(i%3?milk:gold,x,y+9,3.4,4.4)
 }
}
function chair(s){
 o('#351f353d',0,68,36,5)
 for(let u of [-1,1]){
  l('#522637',u*26,-17,u*24,65,7)
  l('#c17847',u*26,-17,u*24,59,3)
  l('#703634',u*27,43,u*29,68,7)
  o(gold,u*26,-18,4)
 }
 for(let x of [-12,0,12])l('#ad603d',x,7,x,38,4)
 b('#773638',-33,-19,66,33,6)
 b(milk,-31,-17,62,28,5)
 let lines=G.fold(s,6,2)
 lines.forEach((w,i)=>txt(w,0,lines.length==1?2:-5+i*13,lines.length==1?16:12,58))
 p('#ffbc68','-24 33H24L34 43H-34Z')
 b('#8c4434',-34,42,68,7,3)
 l(gold,-31,43,31,43,2)
}
function camera(t,flash){
 at(200,440)
 for(let i=0;i<3;i++){let x=i%2?-49:-41;b([red,sea,ink][i],x,14+i*10,90,12,3);b(milk,x+7,16+i*10,84,7)}
 b(ink,-30,-23,60,37,5);b('#73958f',-30,-16,60,21)
 b(ink,-15,-29,29,10,3);b(red,18,-26,7,4)
 for(let [f,r] of [[milk,15],[ink,13],[sea,9],[ink,6]])o(f,0,-5,r)
 o(milk,-3,-8,2)
 o(t<8&&t%1>.45?red:gold,-23,-15,3)
 if(flash>0)for(let j=0;j<12;j++){at(22,-13,flash,j*PI/6);l('#fff4b1',0,0,0,j%2?23:42,4);end()}
 end()
}
let data,people,seats,owner,runner,blink,mover,chosen=-1,sample,over,file,busy,clock,ac,muted=false,asked=false,nap,frame,mode,draft,local=true
const face=r=>Array.from(r[3],Number),id=()=>crypto.getRandomValues(new Uint32Array(1))[0],
mine=()=>people.find(r=>r[0]==owner),
shot=t=>t<8?-1:min(2,floor((t-8)/1.35)),reduce=matchMedia('(prefers-reduced-motion: reduce)')
// Lay out the whole group before anybody arrives. Only the runner crosses rows.
function group(j,t,still){
 let last,h=seats.length,n=people.length+h,r=n<=3?1:n<=8?2:n<=15?3:4,
 cols=Math.ceil(n/r),limit=389,step=104,
 scale=min(2.13,361/(cols*77),(limit-34)/(121+step*(r-1))),
 pitch=min(165,363/cols,scale*89),
 list=people.map(v=>({v,a:face(v)})).sort((x,y)=>+(x.a[9]==1)-+(y.a[9]==1)),idx=0
 function drawOne({x,z,k,a,u,v,run}){
  at(x,z,k,run*.17);c.globalAlpha=v==runner?1:u
  if(!a){chair(v);end();return}
  let reserved=data[4].some(s=>key(v[2])==key(s))&&people.find(w=>key(w[2])==key(v[2]))==v
  person(a,j==1&&v==mover?1:0,j==0&&v==blink,run,reserved&&u==1)
  end()
 }
 let top=limit-((r-1)*step+73)*scale-min(34,max(0,(limit-(120+step*(r-1))*scale-40)*.22))
 for(let row=0;row<r;row++){
  let count=floor((n-idx)/(r-row)),y=top+row*step*scale,bottom=y+68*scale,line=[]
  if(row<r-1||bottom<275){
   let z=data[1],x=200-count*pitch/2
   b(['#97313f','#8e483c','#493448'][z],x,bottom-6,400-2*x,51,8)
   b(['#dc6454','#de915b','#aa674b'][z],x-4,bottom-5,408-2*x,14,6)
   l('#ffce8b',x,bottom,400-x,bottom,1.5)
  }
  let first=floor(row*h/r),places=floor((row+1)*h/r)-first
  for(let i=0;i<places;i++){
   let slot=floor((i+.5)*count/places)
   list.splice(idx+slot,0,{v:seats[first+i],a:null})
  }
  for(let i=0;i<count;i++){
   let {v,a}=list[idx++],x=200+(i-(count-1)/2)*pitch,u=1,run=0,z=y,k=scale
   if(t!=null){
    if(v==runner){
     u=ease((t-4.84)/2.72)
     if(still&&u<1)u=0
     run=sin(32*u)*sin(PI*u)
     x=200+(x-200)*u+69*sin(PI*u)*(x<200?-1:1)
     z=500+(y-500)*u-abs(run)*(a[9]==3?0:14)
     k*=1+.6*(1-u)
    }else if(t<4.4){
     u=ease((t-.35-3.3*idx/n)/.55)
     z+=40*(1-u)
    }
   }
   line.push({x,z,k,a,u,v,run})
  }
  line.forEach(({x,z,a,u},i)=>{
   if(a?.[8]!=6||u<1)return
   let d=line[i+1]?.a?1:-1,w=line[i+d]
   if(w?.a&&w.u<1)return
   let X=w?.a?w.x-d*15*scale:x+19*scale,H=z-24*scale
   l(shirts[a[6]],x, z+30*scale,X,H,10*scale)
   at(X,H,scale,-.22*d);ears(skins[a[0]]);end()
  })
  for(let {x,z,k,a,u,v,run} of line)if(u){
   let one={x,z,k,a,u,v,run}
   if(v==runner&&u<1)last=one
   else drawOne(one)
  }
 }
 if(last)drawOne(last)
}
function paper(j,t,still=false){
 b('#fff7df',0,0,400,500)
 at(0,0);b(ink,12,12,376,392);c.clip()
 scene(data[1]);group(j,t,still);end()
 if(t!=null){
  camera(t,!still&&t>=8?1-((t-8)%1.35)*6:0)
  if(t>=4.5&&t<8)txt(String(max(1,3-floor(t-4.5))),290,461,38,45,red)
  return
 }
 let words=people.slice().sort((a,b)=>+(a[3][9]==1)-+(b[3][9]==1)).map(v=>'\u2068'+v[2]+'\u2069'),m=words.length>5?Math.ceil(words.length/2):words.length
 let join=a=>a.join(' · ')
 c.font='500 14px Jost,system-ui,sans-serif'
 while(m>Math.ceil(words.length/4)&&words.some((_,i)=>i%m==0&&c.measureText(join(words.slice(i,i+m))).width>361))m--
 let lines=Math.ceil(words.length/m)
 txt(data[2],200,lines>2?427:439,lines>2?20:24,364,ink,true)
 for(let i=0;i<words.length;i+=m)txt(join(words.slice(i,i+m)),200,lines>2?446+15*i/m:465+17*i/m,14,361)
}
const rand=n=>floor(Math.random()*n),word=s=>s.trim().replace(/\s+/g,' '),
key=s=>s.normalize().toLowerCase(),uint=x=>Number.isInteger(x)&&x>=0&&x<=4294967295,
ok=(s,n)=>typeof s=='string'&&word(s)==s&&s&&G.letters(s).length<=n&&new TextEncoder().encode(JSON.stringify(s)).length<=n*8+2&&!/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s),
valid=a=>Array.isArray(a)&&a.length==6&&uint(a[0])&&uint(a[1])&&a[1]<3&&ok(a[2],40)&&
 Array.isArray(a[3])&&a[3].length&&a[3].length<=20&&new Set(a[3].map(v=>v?.[0])).size==a[3].length&&a[3].every(v=>Array.isArray(v)&&v.length==4&&uint(v[0])&&uint(v[1])&&ok(v[2],12)&&typeof v[3]=='string'&&/^\d{10}$/.test(v[3])&&rows.every((r,i)=>i==3||+v[3][i]<r.length-1))&&
 Array.isArray(a[4])&&a[3].length+a[4].length<=20&&a[4].every(s=>ok(s,12))&&[0,1].includes(a[5])&&G.write(a).length<=4096,
store=()=>'photo.'+data[0],
read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{local=false}},
put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{local=false}}
// One row per pencil. A newer drawing wins even when the older link comes last.
let separate=false,editing,refresh=false
const link=()=>location.origin+'/es/photo/you/#'+G.write(data)
function merge(){
 let a=sample?null:read(store()),map=new Map,names=new Map
 if(!valid(a)||a[0]!=data[0]||a[1]!=data[1]||a[2]!=data[2])a=data
 for(let v of [...a[3],...data[3]]){
  let x=map.get(v[0])
  if(!x||v[1]>x[1]||v[1]==x[1]&&JSON.stringify(v)>JSON.stringify(x))map.set(v[0],v)
 }
 for(let s of [...a[4],...data[4]].sort())names.set(key(s),s)
 let joined=[...data]
 joined[3]=[...map.values()].sort((x,y)=>x[0]-y[0])
 joined[4]=[...names.keys()].sort().map(k=>names.get(k))
 joined[5]=+(data[5]||a[5])
 separate=!valid(joined)
 if(!separate)data=joined
 people=data[3];over=data[5]
 seats=data[4].filter(s=>!people.some(v=>key(v[2])==key(s)))
 if(!sample){
  if(!separate&&JSON.stringify(read(store()))!=JSON.stringify(data))put(store(),data)
  let hash='#'+G.write(data)
  if(location.hash!=hash)try{history.replaceState(history.state,'',hash)}catch{}
  let v=read(store()+'.mine')
  if(uint(v))owner=v
 }
 let awake=people.filter(v=>v[3][9]!=4)
 blink=awake[data[0]%awake.length]||people[0]
 mover=people.find(v=>v[3][8]==4)||people[(data[0]+1)%people.length]
 runner=mine()||people[data[0]%people.length]
}
function sync(){
 if(sample||busy||clock||elapsed!=null||D.open)return
 let old=JSON.stringify(data),v=owner,apart=separate,remember=local
 merge()
 if(old!=JSON.stringify(data)||owner!=v||apart!=separate||remember!=local)home()
}
addEventListener('storage',e=>{if(e.key==store()||e.key==store()+'.mine')sync()})
function boot(){
 sample=true;owner=null;local=true
 data=[53,0,'aquí no falta nadie',[
 [1,0,'jo','1410101040'],[2,0,'mar','4002010120'],[3,0,'juniper','2124003050'],
 [4,0,'ravi','3540206303'],[5,0,'sam','0303004111'],[6,0,'bea','5210001462']
 ],[],0]
 $('#bad').textContent=''
 if(location.hash||location.pathname.includes('/you'))try{
  let a=G.read()
  if(!valid(a))throw 0
  data=a;sample=false
 }catch{$('#bad').textContent="falta parte del enlace. aquí va una foto."}
 home()
}
const isolate=s=>'\u2068'+s+'\u2069'
function event(j){
 return j==0?'{name} parpadeó.'.replace('{name}',()=>isolate(blink[2])):j==1?(mover[3][8]==4?'se movió el perro.':'{name} se movió.'.replace('{name}',()=>isolate(mover[2]))):j==2?'aquí estamos.':''
}
function describe(j){
 return [S.options[data[1]].text,data[2],...people.map(v=>{
  let a=face(v)
  let hat=a[3]%5
  return [isolate(v[2]),rows[9][a[9]+1],hat?rows[3][hat+1]:'',
   a[3]>=5?'audífono':'',a[4]?'lentes '+rows[4][a[4]+1]:'',
   a[9]==4?'':rows[7][a[7]+1],'camiseta '+rows[6][a[6]+1],a[8]?rows[8][a[8]+1]:''
  ].filter(Boolean).join(' · ')
 }),...seats.map(s=>'un lugar guardado para {name}'.replace('{name}',()=>s)),event(j)].filter(Boolean).join('\n')
}
function paint(target,j){
 c=target.getContext('2d');at(0,0,target.width/400);paper(j);end()
}
function btn(parent,s,fn,gold){
 let b=el('button');b.type='button';b.textContent=s;b.onclick=fn
 if(gold)b.className='gold'
 parent.append(b);return b
}
function show(j){
 if(chosen!=j&&I.querySelector('img'))I.replaceChildren()
 chosen=j
 paint(C,j);C.setAttribute('aria-label',describe(j))
 if(j<0)return
 Array.from(P.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i==j)))
 Y.textContent=event(j)+' elige la que más te guste.'
}
function clear(){
 I.textContent='';B.hidden=true;B.value='';file=null;F.textContent='en video'
}
function home(){
 merge();clear();P.replaceChildren();A.replaceChildren();show(-1)
 let post=$('#post'),send=$('#send'),full=people.length>=10||people.length+data[4].length>=20
 let join=!sample&&!mine()&&!full
 post.hidden=sample;F.hidden=people.length<2
 send.textContent='enviar enlace'
 send.classList.toggle('secondary',join)
 if(join)A.after(post);else A.before(post)
 $('#tip').hidden=sample||!local||separate
 Y.textContent=sample?'una foto en familia, aunque estemos lejos.':[
 separate?'estos dos enlaces no caben en uno. aquí solo ves el que abriste.':'',
 over?'en un enlace anterior faltó alguien. revisa quién está en la foto.':'',
 join?'dibújate y manda el enlace al mismo chat.':
 mine()?'ya estás en la foto. manda el enlace al chat.':'ya no cabe nadie más. revisa quién está en la foto.',
 local?'':'este navegador no puede juntar los enlaces. ábrelos en un mismo navegador que permita guardar datos.'
 ].filter(Boolean).join('\n')
 if(sample)btn(A,'armar la foto',()=>edit(0),true)
 else{
  if(mine()||!full)btn(A,mine()?'cambiar mi dibujo':'dibújate',()=>edit(1),join)
  if(data[4].length<10&&people.length+data[4].length<20)btn(A,'reservar un lugar',()=>edit(2))
 }
 if(people.length>1)btn(A,'tomar la foto',start)
 $('#new').hidden=sample
}
$('#new').onclick=()=>edit(0)
$('#who').onclick=()=>G.bigger(describe(chosen))
$('#send').onclick=()=>{sync();G.send(link(),{info:I,box:B})}
G.fit(D)
function reveal(){
 let x=document.activeElement
 D.classList.toggle('typing',x===N||x===L)
 if(D.open&&(x===N||x===L))x.scrollIntoView({block:'center'})
}
D.addEventListener('focusin',()=>requestAnimationFrame(reveal))
D.addEventListener('focusout',()=>requestAnimationFrame(reveal))
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(reveal))
function room(){
 if(!D.open)return
 let h=$('#top').offsetHeight,f=$('#face').offsetHeight
 D.style.setProperty('--top',h+'px')
 D.classList.toggle('short',h+f>D.clientHeight*.48||h>80)
 D.classList.toggle('tiny',h>D.clientHeight*.32)
 D.style.scrollPaddingTop=(D.classList.contains('tiny')?0:h+(D.classList.contains('short')?0:f))+'px'
}
if(window.ResizeObserver){
 let observer=new ResizeObserver(room)
 for(let x of [D,$('#top'),$('#face')])observer.observe(x)
}
const cells=[],aid=el('input')
aid.type='checkbox'
aid.onchange=()=>{draft[3]=draft[3]%5+5*aid.checked;preview()}
rows.forEach(([label,...list],i)=>{
 let field=el('fieldset'),legend=el('legend')
 let panel=el('details'),summary=el('summary')
 panel.open=i<2
 legend.textContent=label;field.append(legend)
 panel.append(summary,field);$('#rows').append(panel)
 if(i==3){
  let option=el('label')
  option.append(aid,'audífono');panel.append(option)
 }
 list.forEach((s,j)=>{
  let lab=el('label'),r=el('input'),span=el('span'),pic=el('canvas')
  pic.width=pic.height=120;pic.setAttribute('aria-hidden','true')
  r.type='radio';r.name='part'+i;r.onchange=()=>{draft[i]=i==3?j+5*aid.checked:j;preview()}
  span.append(pic,s);lab.append(r,span);field.append(lab);cells.push([i,j,pic,r])
 })
})
function preview(){
 c=$('#me').getContext('2d');c.clearRect(0,0,280,300)
 at(140,99,2.52);person(draft);if(draft[8]==6){at(34,-3);ears(skins[draft[0]]);end()}end()
 for(let [i,j,pic,r] of cells){
  r.checked=(i==3?draft[i]%5:draft[i])==j
  if(r.checked){
   aid.checked=draft[3]>=5
   r.closest('details').firstChild.textContent=rows[i][0]+' · '+rows[i][j+1]+(i==3&&aid.checked?' + audífono':'')
  }
  let a=draft.slice();a[i]=i==3?j+5*(draft[3]>=5):j
  c=pic.getContext('2d');c.clearRect(0,0,120,120)
  if([0,2,6].includes(i))b(i==0?skins[j]:i==2?hair[j]:shirts[j],0,0,120,120)
  else if(i==8){at(60,72,1.65);if(j==6){c.scale(2,2);ears(skins[a[0]])}else if(j)prop(j,0);else l(ink,-9,-6,9,-6,2);end()}
  else if(i==9){at(60,41,1);person(a);end()}
  else{
   if(i==1)a[3]=0
   if(i==7)a[9]=0
   at(60,72,1.76);head(a,false);end()
  }
 }
}
function shuffle(){
 draft=[rand(6),rand(6),rand(6),rand(3)?0:rand(6),rand(3),rand(4)?0:1,rand(8),rand(5),0,0]
 preview()
}
function edit(m){
 mode=m
 N.removeAttribute('data-seat')
 let v=m==1&&mine()
 $('#title').textContent=['armar la foto',v?'cambiar mi dibujo':'dibújate','reservar lugar'][m]
 editing=v&&v.slice()
 $('#whose').textContent=m==2?'su nombre · quien se dibuje con ese nombre ocupará ese lugar':'tu nombre'
 $('#place').hidden=!!m;$('#face').hidden=$('#rows').hidden=m==2
 $('#error').textContent=''
 N.value=v?v[2]:''
 if(!m){S.selectedIndex=0;L.value='aquí no falta nadie'}
 if(v){draft=face(v);preview()}else if(m!=2)shuffle()
 D.showModal();room();D.scrollTop=0
}
$('#back').onclick=()=>D.close()
D.onclose=()=>{if(refresh){refresh=false;home()}else sync()}
$('#shuffle').onclick=shuffle
$('form').onsubmit=e=>{
 e.preventDefault()
 let s=word(N.value),line=word(L.value),err=$('#error')
 function fail(x,t){err.textContent=t;x.focus();requestAnimationFrame(()=>err.scrollIntoView({block:'center'}))}
 if(!ok(s,12))return fail(N,'un nombre de hasta 12 letras, por favor.')
 if(!mode&&!ok(line,40))return fail(L,'una frase de hasta 40 letras, por favor.')
 if(!mode){
  data=[id(),S.selectedIndex,line,[],[],0];owner=null;sample=false
  $('#bad').textContent=''
 }else{
  refresh=true;merge()
  if(mode==1&&JSON.stringify(editing||null)!=JSON.stringify(mine()||null))
   return fail(N,'tu dibujo cambió en otra ventana. vuelve para verlo.')
  if(!editing&&(people.length+data[4].length>=20||(mode==2?data[4]:people).length>=10))
   return fail(N,'ya no queda lugar en la foto. vuelve para verla.')
 }
 if(mode==2){
  if(people.some(v=>key(v[2])==key(s))||data[4].some(x=>key(x)==key(s)))return fail(N,'ya hay un lugar con ese nombre.')
  data[4].push(s)
 }else{
  if(mode&&seats.some(x=>key(x)==key(s))&&N.dataset.seat!==s){
   N.dataset.seat=s
   return fail(N,'hay una silla con este nombre. toca «hecho» para ocuparla o usa un apodo para dejarla libre.')
  }
  let v=mode&&mine()
  if(!v){
   do{owner=id()}while(mode&&mine())
  }
  let row=[owner,v?v[1]+1:1,s,draft.join('')]
  if(v)data[3][data[3].indexOf(v)]=row
  else data[3].push(row)
 }
 if(!valid(data)){
  if(mode==2)data[4].pop()
  else if(editing)data[3][data[3].findIndex(r=>r[0]==owner)]=editing
  else data[3].pop()
  return fail(N,'no cabe en el enlace. prueba con un nombre más corto.')
 }
 if(mode!=2)put(store()+'.mine',owner)
 refresh=false;D.close();home();Y.focus()
 if(mode==2){
  A.before($('#post'));$('#send').classList.remove('secondary')
  Y.textContent='lugar reservado. manda el enlace al chat.'+(separate?' los enlaces siguen separados.':'')
 }
 requestAnimationFrame(()=>$('#send').scrollIntoView({block:'nearest'}))
}
const now=()=>performance.now()/1000
function track(){
 let x=new Float32Array(14*48000)
 function note(t,f,n,v){
  for(let i=0;i<n*48000;i++){
   let u=i/48000
   x[Math.round(t*48000)+i]+=v*sin(u*2*PI*f)*min(1,u*500)*Math.exp(-5*u/n)
  }
 }
 for(let t of [4.5,5.5,6.5])note(t,970,.35,.2)
 for(let t of [8,9.35,10.7]){
  note(t,1520,.05,.2);note(t+.05,186,.1,.2)
  for(let i=0;i<3900;i++)x[Math.round(t*48000)+i]+=(Math.random()-.5)*.25*Math.exp(-i/1300)
 }
 for(let i=0;i<3;i++)note(11.4+i*.54,[440,554,660][i],.9,.14)
 return x
}
function quiet(){G.close(ac);ac=null;G.loud(false)}
function silent(){
 quiet()
 if(clock&&!muted)$('#sound').textContent='probar sonido'
}
function sound(){
 if(muted)return
 try{
  if(asked)G.loud(true)
  let a=ac=new (window.AudioContext||window.webkitAudioContext)()
  let s=a.createBufferSource();s.buffer=a.createBuffer(1,14*48000,48000)
  s.buffer.getChannelData(0).set(track());s.connect(a.destination)
  a.resume().catch(()=>{if(ac==a)silent()})
  s.start(0,max(0,now()-clock))
  a.onstatechange=()=>{if(ac==a&&a.state!='running')silent()}
  setTimeout(()=>{if(ac==a&&a.state!='running')silent()},900)
 }catch{silent()}
}
$('#sound').onclick=()=>{
 muted=!muted&&(!clock||!!ac);asked=!muted;quiet()
 $('#sound').textContent=muted?'activar sonido':'silenciar'
 if(!muted&&clock)sound()
}
function lock(v){
 for(let node of [A,P,$('#new'),$('#send'),$('#who')])node.hidden=v
}
function render(ctx,t,still=false){
 c=ctx;at(0,0,c.canvas.width/400)
 if(t<11.4)paper(shot(t),t,still)
 else{
  b('#193942',0,0,400,500)
  for(let i=0;i<3;i++){
   let z=still?1:ease((t-11.4-i*.54)/.5)
   if(!z)continue
   at([112,281,189][i],[141,175,339][i]+520*(1-z),.52,[-.14,.12,-.055][i])
   b('#0e1f3088',-193,-236,404,502)
   at(-200,-250);paper(i);end();end()
  }
 }
 end()
}
function tick(){
 if(!clock||nap)return
 let t=now()-clock
 if(t>=13.9){finish();return}
 let s=t>=11.4?'tres fotos.':t>=8?event(shot(t)):t<5.5?'tres…':t<6.5?'dos…':'uno…'
 if(Y.textContent!=s)Y.textContent=s
 render(C.getContext('2d'),t,reduce.matches)
 frame=requestAnimationFrame(tick)
}
function start(){
 sync();clear();$('#tip').hidden=true
 if(reduce.matches){C.scrollIntoView({block:'start'});return finish()}
 clock=now()-4.43;sound();lock(true);F.hidden=true
 C.setAttribute('aria-label',describe(-1)+'\n'+'{name} pone el temporizador y va a su lugar.'.replace('{name}',()=>isolate(runner[2])))
 Y.focus({preventScroll:true});C.scrollIntoView({block:'start'});tick()
}
function finish(){
 clock=null;quiet();if(!muted)$('#sound').textContent='silenciar'
 lock(false);$('#new').hidden=sample;F.hidden=sample
 sync()
 $('#tip').hidden=true;A.after($('#post'));$('#send').classList.add('secondary')
 P.replaceChildren();A.replaceChildren()
 for(let i=0;i<3;i++){
  let q=btn(P,'',()=>show(i)),pic=el('canvas')
  pic.width=240;pic.height=300;pic.setAttribute('aria-hidden','true');paint(pic,i)
  q.setAttribute('aria-label',['primera foto','segunda foto','tercera foto'][i]+'. '+event(i));q.append(pic)
 }
 show(2);btn(A,'guardar foto',save,true);btn(A,'otra',start);btn(A,'volver',home)
 P.lastChild.focus()
}
function download(f){
 let a=el('a')
 a.download=f.name;a.href=URL.createObjectURL(f);a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function share(f){
 try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}
 catch(e){if(e.name=='AbortError')return}
 download(f)
 if(f.type=='image/png'){
  let img=el('img')
  img.src=C.toDataURL('image/png');img.alt=describe(chosen)
  img.style.width='100%'
  I.replaceChildren('si no se guardó, mantén el dedo sobre esta foto.',img)
  I.scrollIntoView({block:'start'})
 }else I.textContent='si no se guardó el video, prueba a abrir el enlace en tu navegador.'
}
function save(){
 let url=C.toDataURL('image/png')
 share(new File([Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))],'everybody.png',{type:'image/png'}))
}
F.onclick=async()=>{
 if(busy)return busy.abort()
 if(file)return share(file)
 clear();lock(true)
 let job=busy=new AbortController(),signal=job.signal
 const progress=p=>{if(!signal.aborted)F.textContent='parar · {n}%'.replace('{n}',Math.round(p*100))}
 progress(0)
 try{
  let m=await import('/weightless/movie.js'),opts={width:960,height:1200,fps:30}
  if(!(await m.canFilm({...opts,sound:true})).ok||signal.aborted)throw 0
  let sound=new AudioBuffer({sampleRate:48000,length:14*48000,numberOfChannels:2})
  sound.getChannelData(0).set(track());sound.getChannelData(1).set(sound.getChannelData(0))
  let result=await m.film({...opts,seconds:14,signal,sound,onProgress:progress,draw:(ctx,t)=>render(ctx,t)})
  if(!signal.aborted)file=new File([result.blob],'everybody.mp4',{type:'video/mp4'})
 }catch{if(!signal.aborted)I.textContent='aquí no se puede hacer el video. el enlace sí funciona.'}
 finally{
  busy=null;lock(false);F.textContent=file?'envía o guarda':'en video';sync()
 }
}
window.PHOTO={seconds:14,sound:()=>track(),draw:(ctx,t)=>{
 if(ctx.canvas.width<=ctx.canvas.height)return render(ctx,t)
 // the picture on the link: three prints on a table
 c=ctx;at(0,0,c.canvas.width/1200);b('#193942',0,0,1200,630)
 for(let [i,x,y,s,r] of [[0,205,335,1.02,-.09],[1,1000,330,1.02,.08],[2,602,318,1.2,-.012]]){at(x,y,s,r);b('#0e1f3088',-193,-236,404,502);at(-200,-250);paper(i);end();end()}
 end()
}}
let elapsed
G.nap(()=>{
 nap=true;cancelAnimationFrame(frame);quiet();busy?.abort()
 if(clock){
  elapsed=now()-clock;clock=null
  $('#sound').textContent=muted?'activar sonido':'silenciar'
 }
},()=>{
 nap=false
 if(elapsed==null)return sync()
 if($('#resume'))return
 let resume=btn($('#desk'),'seguir',()=>{
  resume.remove()
  clock=now()-elapsed;elapsed=null
  sound();Y.focus({preventScroll:true});C.scrollIntoView({block:'start'});tick()
 },true)
 resume.id='resume';Y.after(resume);resume.focus()
})
addEventListener('hashchange',()=>location.reload())
boot()
document.fonts?.load('500 24px Jost').then(()=>{if(!clock&&!busy&&elapsed==null){
 show(chosen)
 Array.from(P.children).forEach((q,i)=>paint(q.firstChild,i))
 if(D.open&&draft)preview()
}},()=>{})
})()
