/* Two geese haven’t spoken since Tuesday. It was about the gate. One of them raises a white tea towel over the wall, and whoever gets the link can raise theirs, or say not yet, which is a real answer and costs nothing. Terms if they’d like some (nobody mentions the gate), a small treaty for the fridge. It never tells anybody to forgive anybody, it never reminds, and it leads to what do i even say for the harder ones. Everything is in the link: pointcast.xyz/truce/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 add=(p,t,s='')=>{let e=el(t);e.textContent=s;p.append(e);return e},
 set=(s,t)=>$(s).textContent=t,hide=(s,b)=>$(s).hidden=!!b,
 C=$('#garden'),D=$('#maker'),F=$('#reel'),I=$('#status'),B=$('#link'),
 calm=matchMedia('(prefers-reduced-motion: reduce)'),{PI,sin,cos,min,max,abs,floor,round}=Math,
 now=()=>performance.now()/1000,unit=x=>min(1,max(0,x)),E=x=>unit(x)**2*(3-2*unit(x)),
 mix=(a,b,f)=>a+(b-a)*f,iso=s=>'\u2068'+s+'\u2069',fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k]),
 topics=['el lavavajillas','el mapa','la última rebanada','mi tono','el estacionamiento','el mensaje','la reja','eso'],
 lines=[
 'me ganó el cansancio y la pagaste tú.',
 'tenías razón. era esa salida.',
 'en cuanto lo dije, me di cuenta de cómo sonó.',
 'dije «bien» y le cargué la mano a esa palabra.',
 'ya te había entendido y seguí hablando.',
 'me comí lo último. sabía que lo estabas guardando.',
 'bastaba con que moviera el coche.',
 'te dejé todo el trabajo.',
 'hice grande algo chiquito.',
 'debí preguntar.',
 'te interrumpí. me gustaría escuchar el resto.',
 'no hacía falta que cerrara la reja tan fuerte.',
 'siento haberte hablado así.'
 ],
 clauses=['tú eliges la película.','del ferry no se vuelve a hablar.','una bolsa de papitas de las buenas.',
 'yo lavo los platos.','hablemos en persona.','primero un rato de silencio.',
 'a la próxima preguntamos.','si tú o yo pedimos una pausa, paramos un minuto.',
 'yo le pongo aceite a la reja.','las gansas no se meten.',
 'si me pides que pare, paro.','primero voy a preguntar.'],
 // 0 is an invitation. 1 and 2 are proposals from the right and left.
 // 3 is signed. The two short replies carry no part of the invitation.
 demo=[1,3,6,11,[8],[9]],seconds=16,
 value=(n,a)=>typeof n==='number'?a[n]:n,
 subject=x=>value(x[2],topics),line=x=>value(x[3],lines),
 terms=(x,i)=>x[i].map(t=>value(t,clauses)),
 left='primera bandera',right='respuesta',
 weather='«parece que va a llover».',title='una tregua.',
 opening='dos gansas se dan la espalda, una a cada lado de la reja del jardín.',
 arrival='una gansa mira hacia otro lado. asoma un trapo blanco, baja un poco y vuelve a subir.',
 finalView='dos trapos blancos, un tratado con la huella de una pata y dos gansas mirando al mismo lado.',
 rested='la gansa se sienta ahí mismo.',
 base=location.origin+'/es/truce/you/#'
const clean=s=>s.trim().replace(/\s+/gu,' '),
 word=(s,n)=>typeof s==='string'&&s.length<=500&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 opt=(x,a,n)=>Number.isInteger(x)?x>=0&&x<a.length:word(x,n)
function valid(x){
 if(!Array.isArray(x)||x[0]!==1)return false
 if(x[1]===4||x[1]===5)return x.length===2
 if(x.length!==6||![0,1,2,3].includes(x[1])||!opt(x[2],topics,30)||!opt(x[3],lines,80))return false
 if(!x.slice(4).every(a=>Array.isArray(a)&&a.length<=3&&a.every(v=>opt(v,clauses,50))))return false
 return !(x[1]===0&&x[5].length||x[1]===1&&!x[5].length||x[1]===2&&!x[4].length)&&G.write(x).length<=4000
}
// The garden is drawn in a 560 by 410 box. A fleck of dry ink stays put in the wind.
const ink='#172f39',blue='#235371',teal='#14615b',mint='#75ada0',moss='#68813e',
 dark='#12463e',leaf='#a7b941',red='#b43121',tomato='#eb5032',orange='#f69132',
 gold='#ffc949',white='#fffdf0',cream='#fff1d0',shade='#bcd6ce',rose='#c7815c'
let c
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,2*PI);c.fill()}
function path(f,d,n=0){
 let p=new Path2D('M'+d)
 if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(p)}
 else{c.fillStyle=f;c.fill(p)}
}
function wash(y,h,...a){
 let g=c.createLinearGradient(0,y,0,h)
 a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g
}
function write(s,x,y,n,w,f=ink,serif=false,b=600){
 c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.direction=G.way(s)
 c.font=serif?'italic '+b+' '+n+'px Georgia,serif':b+' '+n+'px Jost,system-ui,sans-serif'
 c.fillText(s,x,y,w)
}
function start(g,w,h){
 c=g;let a=g.canvas.width,b=g.canvas.height,z=min(a/w,b/h)
 at();c.setTransform(1,0,0,1,0,0);c.lineCap=c.lineJoin='round'
 rect('#153e40',0,0,a,b);at((a-w*z)/2,(b-h*z)/2,0,z)
 c.beginPath();c.rect(0,0,w,h);c.clip()
}
let flecks
function grain(w,h){
 if(!flecks){
  flecks=el('canvas');flecks.width=flecks.height=320
  let g=flecks.getContext('2d'),m=g.createImageData(320,320),s=412
  for(let i=0;i<m.data.length;i+=4){
   s=Math.imul(1664525,s)+1013904223>>>0
   m.data[i]=m.data[i+1]=m.data[i+2]=s&1024?255:26;m.data[i+3]=(s>>>26)*.62
  }
  g.putImageData(m,0,0)
 }
 at(0,0,0,.47);c.fillStyle=c.createPattern(flecks,'repeat');c.fillRect(0,0,w/.47,h/.47);pop()
}
function end(){pop();pop()}
function cloud(x,y,z,col){
 at(x,y,0,z)
 path(col,'-82 2Q-74 -5 -56 -6Q-50 -22 -31 -17C-20 -56 25 -50 34 -17Q53 -21 61 -6L88 -2Q53 4 -82 2')
 path(col,'-34 9q28 -3 93 -2l-37 3Z');pop()
}
function sky(t){
 rect(wash(0,235,'#659dc0','#aacfcf','#ffdb9b'),-40,-30,640,380)
 oval('#ffcf58',289,99,58);oval('#ffe392',289,99,53)
 cloud(51+2*t,93,.95,'#fff3d5');cloud(445+t*1.7,63,.85,'#fff3d5')
 cloud(312+t*1.3,138,.78,'#fff2d4');cloud(129-t,43,.45,'#ffedcf')
 path('#748f70','-20 147Q37 113 147 161Q205 192 326 152T585 146V285H-20')
 path('#96ad59','-20 185Q120 119 315 191L580 159V258H-20')
 for(let i of [0,1,2,3]){
  at(233+i*27,185-(i%2)*9,0,.69+i*.06)
  rect(cream,-17,-20,35,28);rect(rose,-11,-39,5,17)
  path(i%2?red:'#cf6235','-23 -19L-10 -36H10L22 -19Z')
  rect(blue,-10,-14,6,10);rect(blue,3,-12,7,19);pop()
 }
 for(let x of [12,37,53,91,189,211,364,393,475,511,537,554]){
  let h=23+(x*39%49)
  oval(x%2?teal:dark,x,193-h*.57,h*.23,h,-.07)
  path(mint,x+' 195l-3 -'+h,1.7)
 }
 path('#486b40','0 191Q105 159 217 201Q302 177 362 190Q460 153 560 191V300H0')
 for(let i of [0,1,2])path(ink,191+18*i+2*t+' '+(65-sin(i*4)*10-t*.48)+'q8 2 10 7q1 -5 8 -8',2)
}
function wall(){
 rect('#c87752',0,206,560,137)
 for(let i=0;i<6;i++)for(let j=-1;j<12;j++){
  let x=j*55+(i%2)*26,y=215+i*21
  rect(['#efad75','#df905f','#e79e6c','#f4b87d'][(i*13+j*7+21)%4],x,y,53,19)
  rect('#ffce8d',x,y,52,2)
  rect('#bf78544a',x+7,y+11,23,2);rect('#bd60474a',x+32,y+5,5,2)
 }
 rect('#8f472e',0,207,560,8)
 for(let i=0;i<10;i++){
  rect('#dd8951',i*58,196,56,13);rect('#ffcb86',i*58,196,56,5)
 }
 rect('#283f2d',183,198,194,150)
 for(let j=-3;j<=3;j++){
  let x=280+j*25,y=176+2.3*j*j
  rect(j%2?'#177165':'#20675d',x-12,y,24,342-y)
  rect('#509782',x-11,y,3,335-y)
  path('#0c4c48',x+5+' '+(y+21)+'q-6 20 -2 51t-2 50',1.6)
 }
 path('#123d3b','193 202Q277 155 367 202M193 320H367M205 313L352 212',16)
 path('#46937b','193 196Q277 149 367 196M193 314H367M205 307L352 206',4)
 for(let i of [176,384]){
  rect('#133e38',i-14,174,28,177);rect('#1e675d',i-12,174,17,173)
  rect('#5da489',i-11,173,3,163);rect('#123c36',i-18,168,36,11)
  oval('#153f36',i,158,14);oval('#e8a448',i,156,12);oval(cream,i-4,151,4)
 }
 for(let y of [221,298]){
  path(ink,'374 '+y+'h-52l-15 5 15 5h52Z')
  for(let x of [322,351,370])oval('#d79343',x,y+5,2)
 }
 rect(ink,174,244,49,12);oval(gold,218,250,5)
}
function field(){
 path('#91a741','0 322Q83 318 170 338L395 336Q477 314 560 325V420H0')
 path('#e9b472','193 341L365 341L498 425H38Z')
 for(let i=0;i<44;i++)oval(i%3?'#ffd98e':'#ba764a88',146+i*67%265,345+i*17%65,1+i%6,1.4)
 for(let i=0;i<110;i++){
  let x=i*73%560
  if(x<134||x>410)path(moss,x+' '+(341+i*7%64)+'l-3 -7 5 4 4 -8 -1 12Z')
 }
}
function bouquet(){
 for(let j of [1,-1]){
  at(j===1?0:560,410,0,j,1)
  for(let i=0;i<16;i++){
   let x=9+i*89%155,h=(1-x/197)*(44+(i*113%104))
   at(x,7,-.38+.68*sin(i))
   path(dark,'0 0Q-20 -28 0 '+(-h),4)
   for(let k=0;k<4;k++){
    let y=-h*(.14+.19*k)
    oval([teal,dark,leaf,moss][(i+k)%4],k%2?7:-16,y,9,24,k%2?.86:-.85)
   }
   if(i%3){
    at(0,-h,0,.72+.26*sin(i*2))
    for(let k=0;k<6;k++){
     at(0,0,k*PI/3)
     oval(i%2?tomato:cream,0,-9,6,9);pop()
    }
    oval(i%2?ink:gold,0,0,6);pop()
   }
   pop()
  }
  pop()
 }
}
function foot(x,y,r=0,z=1,f=orange){
 at(x,y,r,z)
 path(f,'0 0Q-3 9 -16 22Q-3 18 0 29Q5 17 17 21Q4 9 0 0')
 for(let k of [-1,0,1])oval(f,k*15,k?21:28,2.7)
 oval(f,0,-4,3,5);pop()
}
function ribbon(x,y,f){
 at(x,y,-.08)
 path(f,'-21 -7Q5 4 23 -6L26 9Q-5 17 -24 6Z')
 path('#fff3c6','-21 1Q-2 11 23 2',2.5)
 path(f,'-15 5Q-42 -2 -49 22L-40 18L-36 27Q-22 13 -15 5')
 oval(f,-20,6,9);oval('#fff1cc',-20,2,2.6);pop()
}
// A step lifts one foot while the planted one carries her weight.
function goose(x,y,dir,z,t,walk=0,sit=0,look=0,talk=0,scarf=red){
 at(x,y,0,z*dir,z)
 oval('#422d3859',-7,1,75,9)
 let beat=sin(walk),hop=walk?abs(beat)*5:0
 for(let i of [1,-1]){
  let px=i*17+i*beat*11,py=-max(0,i*beat)*10
  path('#a14923',i*16+' -51L'+px+' '+(py-5),10)
  path(orange,i*16+' -51L'+px+' '+(py-5),6)
  at(px,py)
  path('#a54b24','-6 1L-5 -10Q1 -15 10 -10L31 0Q25 4 14 2Q7 7 -6 1')
  path(orange,'-4 -1L-3 -10L7 -11L27 -1L13 0L6 2Z');pop()
 }
 at(0,sit*31-hop,.018*beat)
 let body='-22 -119C-48 -110 -64 -102 -96 -123Q-95 -105 -78 -88C-71 -17 36 -10 58 -64Q68 -89 55 -124L28 -143Z'
 path(ink,body,7);path(white,body)
 path(shade,'-92 -115Q-74 -96 -62 -93Q-63 -41 8 -38Q-68 -29 -77 -90Z')
 path('#89b3ab','-71 -102Q-49 -120 -5 -96Q19 -84 9 -69Q-5 -44 -50 -71L-67 -79L-55 -81Z')
 path('#f1f0d9','-89 -107Q-56 -105 -39 -114C-16 -125 18 -98 11 -78Q4 -58 -29 -70L-70 -88L-55 -89Z')
 for(let j=0;j<3;j++)path('#92b4a8',-62+j*17+' '+(-98+7*j)+'q10 11 21 9',2)
 let turn=-look*.25+.024*cos(t*2)
 at(35,-104,turn)
 let neck='-21 0C-32 -36 -18 -60 -22 -90C-29 -143 34 -146 39 -107Q44 -90 22 -79C10 -54 27 -25 24 0'
 path(ink,neck,7);path(white,neck)
 path(shade,'-21 -96C-22 -82 -26 -11 -20 -3L-10 -4Q-20 -65 -8 -78Z')
 oval(white,0,0,23,14)
 ribbon(0,-22,scarf)
 at(8,-103,-.05+.14*(1-look))
 path(ink,'20 2Q32 1 36 -5Q47 5 71 8Q75 20 49 22Q30 22 19 11Z')
 path(orange,'23 4Q32 4 35 0Q46 8 67 10Q64 18 49 18L23 12Z')
 path('#ae4525','24 10Q37 17 67 13',2.2)
 if(talk>0){at(23,12,.25*talk);path('#b44a21','0 0Q16 8 43 3Q28 17 0 4Z');pop()}
 oval('#783420',37,7,3,1.8,.2)
 oval('#ffb4a1',-8,11,9,4.8)
 if((t+z*3)%4.6<.12)path(ink,'-7 -3q7 4 13 0',3)
 else{oval(ink,1,-4,5.1,6.3);oval(white,2,-6,1.7)}
 path(ink,'-10 -15q7 -4 15 '+(-2+4*(1-look)),3)
 pop();pop();pop();pop()
}
// Warp the hems and the woven stripes with the same little breeze.
function towel(x,y,side,t,fatigue=0,z=1,color=red){
 at(x,y,.06*side+side*.27*fatigue,z*side,z)
 path('#603929','0 -19V280',11);path('#c6843e','-1 -19V280',6)
 oval('#774325',0,-19,8);oval('#ffce84',-2,-21,5)
 function point(u,v){
  let wind=sin(8*u-4*t)+.22*sin(15*u-3*t)
  return [u*132+v*6*sin(t+u*4),v*(76+6*sin(t*2+5*u))+u*(8*wind-7+22*fatigue)]
 }
 function band(f,u,v,w,h){
  let n=w>.1?22:2
  c.beginPath()
  for(let i=0;i<=n;i++)c.lineTo(...point(u+w*i/n,v))
  for(let i=n;i>=0;i--)c.lineTo(...point(u+w*i/n,v+h))
  c.closePath();c.fillStyle=f;c.fill()
 }
 band('#30434d',-.01,-.018,1.023,1.048)
 band(white,0,0,1,1)
 for(let k of [.06,.89,.94])band(color,0,k,1,k===.89?.032:.013)
 for(let k of [.08,.91,.948])band(color,k,0,.018,1)
 for(let i=0;i<24;i++)band('rgba(35,68,97,'+(.08+.08*sin(i/3-4*t))+')',i/24,0,.044,1)
 path(white,'2 2Q-30 -18 -22 13L-15 8L-15 20Z')
 oval('#83a99e',0,4,11,9);oval(white,-1,1,11,9);path(shade,'-7 6L3 -6',3)
 pop()
}
function seal(x,y,z,r=-.2){
 at(x,y,r,z)
 oval('#732720',2,4,40);oval('#c13921',0,0,40);oval('#fb8954',-1,-1,35);oval('#a0261c',0,1,33)
 foot(0,13,PI,1.25,'#ffe69f')
 for(let i=0;i<18;i++)oval('#efac72',28*cos(i*PI/9),28*sin(i*PI/9),1.4)
 pop()
}
function paper(drop,stamp){
 if(!drop)return
 at(213,218-102*(1-drop),-.065+.38*(1-drop),drop)
 path('#57372c','-42 0L0 -41L42 0',3)
 oval(gold,0,-41,4);rect('#132f32a1',-50,0,109,114)
 rect(cream,-54,-5,108,113);rect('#c99b62',-49,0,98,103);rect('#fff9e8',-47,2,94,99)
 write(title,0,22,23,86,red,true)
 for(let j=0;j<4;j++)rect('#bc8a69',-34,40+j*8,68-6*(j%2),2)
 if(stamp)seal(17,82,.49*(stamp+sin(stamp*PI)*1.3))
 pop()
}
function landscape(t,kind){
 // home, arrival, raised, sit, signed, call
 sky(t)
 let done=kind==='signed',home=kind==='home',rest=kind==='sit',both=done||kind==='raised',
 first=kind==='raised'||home?1:E((t-.35)/2.3),tired=home||kind==='raised'?0:E((t-2.64)/.85)-E((t-3.7)/1.25),
 second=done?E((t-5.5)/2):both?1:0,walk=done?E((t-7.65)/2.45):0,
 fold=done?E((t-9.75)/.67):0,stamp=done?E((t-10.6)/.36):0
 if(rest||kind==='call'){first=1-E(t/1.2);tired=0}
 if(!home)towel(122,54+248*(1-first)+104*tired,1,t,tired)
 if(second)towel(438,48+240*(1-second),-1,t,0,1,blue)
 wall();field()
 paper(fold,stamp)
 let s=second<1?second*6*PI:done&&walk>0&&walk<1?walk*6*PI:0
 if(home)goose(143,361,-1,.99,t,0,0,0,0,blue)
 if(both&&second>0)goose(114+193*walk-210*(1-second),362,1,.83,t,s,0,walk,0,blue)
 let face=done?walk:0
 goose(418+24*face,365,1,1-.13*face,t,walk>0?s/3:0,rest?E((t-.36)/.9):0,face,
  done&&t>11.5&&t<12.75?abs(sin(t*11)):0)
 bouquet()
 grain(560,410)
}
const points=[[143,134],[398,129],[213,253],[381,304]],
 moves=['por encima','por detrás','tira'],
 hints=['arrastra la punta de rayas por encima del palo hasta el punto.','ahora por detrás y hacia abajo, hasta el otro punto.','pásala por el lazo y dale un tirón.']
function knot(i,drag){
 rect(wash(0,410,'#477896','#1b4f59'),0,0,560,410)
 for(let j=0;j<8;j++)rect('#17354355',j*83,0,2,410)
 let [x,y]=drag||points[i],end=points[i+1],tied=i===3
 path('#b9c6c4','-20 81L130 106L165 172Q121 254 166 421H-20')
 path(white,'-20 71Q44 83 139 109L164 154Q115 280 152 420H-20')
 path('#adcfce','-10 247Q39 190 126 164Q46 224 -10 247M44 419Q39 259 119 197Q49 345 65 419')
 for(let j of [0,9])path(red,'-10 '+(94+j)+'L115 '+(122+j),4)
 if(i>=1){
  path('#a9c4c1','382 128Q345 214 '+(i===1?x:213)+' '+(i===1?y:253),48)
  path('#cc5a3b','382 126Q345 217 '+(i===1?x:213)+' '+(i===1?y:253),3)
 }
 path('#4a3129','282 430L282 28',44)
 path('#c78b4c','280 430L280 28',34)
 path('#ffc478','271 430V28',7);oval('#976236',282,25,21,12);oval('#e7af6a',282,24,18,8)
 path('#ffdda4','275 31V81M276 335V388',3)
 function hem(d){
  path('#29485a',d,54);path(white,d,48);path(red,d,5)
 }
 if(i===0)hem('120 136Q175 117 '+x+' '+y)
 else if(!tied)hem('113 136C229 86 351 185 398 129')
 if(i===2)hem('213 253Q137 107 '+x+' '+y)
 if(tied){
  hem('118 139Q217 137 276 188L387 255')
  hem('302 155Q229 161 276 219Q353 218 298 157')
  hem('252 220L313 159')
 }
 if(!tied){
  let [a,b]=end
  at();c.setLineDash([5,13]);path(cream,x+' '+y+'L'+a+' '+b,4);pop()
  oval(ink,a,b,31);oval(gold,a,b,26);oval(ink,a,b,9)
  oval(ink,x,y,33);oval(white,x,y,30);oval(red,x,y,23)
  at(x,y,Math.atan2(b-y,a-x));path(white,'-11 0H11M2 -9L11 0L2 9',4);pop()
 }
 grain(560,410)
}
function poster(g){
 start(g,800,420)
 at(0,-33,0,1.44);sky(1);wall();field();pop()
 at(0,18,0,1.43,1.1);wall();field();pop()
 goose(210,389,-1,1.24,1,0,0,0,0,blue);goose(588,389,1,1.24,1)
 at(399,203,-.045)
 path(ink,'-141 0L0 -124L141 0',5);oval(gold,0,-125,8)
 rect(ink,-169,-34,338,149);rect('#fff5d8',-166,-37,332,146)
 rect(red,-157,-29,314,130);rect(cream,-154,-26,308,124)
 write('en la reja',0,31,63,281,red,true,700);pop()
 at(0,10,0,800/560,1);bouquet();pop();grain(800,420);end()
}
// The fridge copy is ink on paper. Measure each row, including joined scripts.
function typeset(s,x,y,w,h,n,f,serif=false){
 let text=[],buf=''
 for(;;){
  c.font=(serif?'italic 600 '+n+'px Georgia,serif':'600 '+n+'px Jost,system-ui,sans-serif')
  let width=t=>c.measureText(t).width
  text=[];buf=''
  for(let token of s.split(' ')){
   if(buf&&width(buf+' '+token)>w){text.push(buf);buf=''}
   if(width(token)>w)for(let ch of G.letters(token)){
    if(buf&&width(buf+ch)>w){text.push(buf);buf=''}
    buf+=ch
   }else buf+=(buf?' ':'')+token
  }
  if(buf)text.push(buf)
  if(n<=5||text.length*n*1.35<=h)break
  n--
 }
 // Send a word down to keep a short last line company.
 for(let i=text.length-1;i>0;i--){
  let a=text[i-1],b=text[i],j=a.lastIndexOf(' ')
  while(j>0){
   let u=a.slice(0,j),v=a.slice(j+1)+' '+b,m=t=>c.measureText(t).width
   if(m(v)>w||abs(m(u)-m(v))>=abs(m(a)-m(b)))break
   text[i-1]=a=u;text[i]=b=v;j=a.lastIndexOf(' ')
  }
 }
 let step=min(n*1.35,h/text.length)
 text.forEach((l,i)=>write(l,x,y+step*(i-(text.length-1)/2),n,w,f,serif))
}
function certificate(g,x){
 start(g,800,1060);rect('#fff5d8',0,0,800,1060)
 for(let i of [23,33]){
  path(i===23?teal:red,i+' '+i+'H'+(800-i)+'V'+(1060-i)+'H'+i+'Z',i===23?5:2)
 }
 for(let i of [60,740])for(let j of [60,1000])foot(i,j,PI*.9,.81,teal)
 write(title,400,103,88,540,red,true,700)
 typeset(subject(x),400,182,644,68,33,teal)
 path(rose,'103 229H697',2)
 typeset(line(x),400,312,642,147,38,ink,true)
 let groups=[terms(x,4),terms(x,5)],n=groups[0].length+groups[1].length,
 heads=groups.filter(a=>a.length).length,slot=min(95,(390-44*heads)/max(n,1)),y=405
 groups.forEach((a,j)=>{
  if(!a.length)return
  write(j?right:left,400,y+20,24,621,red);y+=44
  for(let s of a){typeset(s,400,y+slot/2,642,slot-3,28,ink);y+=slot}
 })
 let z=min(1.35,(938-y)/267)
 at(400,953,0,z)
 rect(teal,-260,2,520,4)
 goose(-105,0,1,1,1,0,0,1,0,blue);goose(56,0,1,1.08,1,0,0,1)
 pop()
 // Two signatures in the shape of the signatories.
 for(let i=0;i<2;i++){
  at(92,863+46*i,-.11,.97)
  path(i?red:blue,'-18 14Q2 13 10 -6C22 -27 11 -26 7 -10Q1 15 24 4L41 -2Q36 16 13 11Q3 11 1 5M13 -15L22 -13L14 -11M35 8q9 11 13 -3q-1 11 11 1q8 11 13 -1l38 2',3)
  pop()
 }
 seal(660,902,1.69)
 write(weather,400,1001,33,528,teal,true);grain(800,1060);end()
}
// Film reel. The second towel belongs to the other person.
function movie(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g)
 start(g,560,700);rect(ink,0,0,560,700)
 let signed=x[1]===3
 write(title,280,35,42,460,cream,true,700)
 typeset(subject(x),280,87,516,56,25,cream)
 at(0,122);c.beginPath();c.rect(0,0,560,410);c.clip()
 landscape(t,signed?'signed':'arrival');pop()
 rect(gold,0,119,560,3);rect(gold,0,532,560,3)
 if(t>=5){
  let groups=[4,5].filter(i=>x[i].length)
  let last=signed&&t>=13.2,slot=groups.length&&t>=8.6?groups[min(groups.length-1,floor((t-8.6)/((signed?4.6:7.4)/groups.length)))]:0
  if(last)write(weather,280,614,51,503,cream,true)
  else if(slot){
   write(slot===4?left:right,280,558,22,503,gold)
   let rows=terms(x,slot),h=114/rows.length
   rows.forEach((s,i)=>typeset(s,280,577+h*(i+.5),512,h-1,28,cream))
  }else typeset(line(x),280,614,501,139,35,cream,true)
 }
 end()
}
// The handle squeaks, the linen flaps, a pair of feet patter on gravel.
function track(x,context){
 let rate=context?.sampleRate||48000,n=seconds*rate,
 b=context?context.createBuffer(1,n,rate):new AudioBuffer({numberOfChannels:1,length:n,sampleRate:rate}),
 a=b.getChannelData(0),seed=2314
 function note(t,len,hz,bend,volume,air=0){
  let phase=0,low=0
  for(let i=0,j=round(t*rate);i<len*rate&&j<n;i++,j++){
   let u=i/(len*rate)
   seed=Math.imul(seed,1664525)+1013904223>>>0
   low+=.18*(seed/2147483648-1-low)
   phase+=2*PI*(hz+bend*u+hz*.022*sin(26*u))/rate
   a[j]+=volume*sin(PI*u)**1.5*((1-air)*(sin(phase)+.27*sin(phase*2)+.19*sin(phase*3))+air*low)
  }
 }
 for(let i=0;i<5;i++)note(i*3,4,0,0,.045,1)
 for(let t of [.5,4.1,14]){note(t,.21,1480,530,.038);note(t+.26,.16,1900,-390,.03)}
 for(let t of [1.15,2.18,3,4.32])note(t,.46,0,0,.25,1)
 note(2.77,.68,425,-234,.056,.31)
 if(x[1]===3){
  note(6.33,.72,0,0,.25,1)
  for(let i=0;i<8;i++)note(7.8+i*.275,.11,125+i%2*28,-38,.2,.73)
  note(10,.44,0,0,.28,1);note(10.76,.17,168,-99,.49,.42)
  note(11.62,.3,287,35,.14,.18);note(12.04,.46,305,-96,.13,.19)
 }
 return b
}
let source,data,local,here,kind='home',time=0,until=0,last=0,raf,playing=false,
 step=0,drag,pointer=null,away=false,job,file,photo,url,ac,speaker,muted=true,focusAfter=false
const sound=$('#sound'),back=$('#back'),loop=$('#loop'),print=$('#print'),
 readyText='solo llega lo que tú decidas enviar.',
 pending='son propuestas. el enlace incluye el mensaje original y todos los términos.',
 sign='son propuestas. puedes dejarlas sin respuesta.',
 tie='ata el trapo',done='ya quedó el nudo.',video='en video',fridge='tratado para el refri'
function hush(){
 G.close(ac);ac=speaker=null;G.loud(false)
}
function switchSound(failed=false){
 sound.textContent=failed?'reintentar':muted?'sin audio':'sonido'
 sound.setAttribute('aria-pressed',String(!muted))
}
function music(){
 if(muted||away||job)return
 function fail(){if(ac!==a)return;hush();muted=true;switchSound(true)}
 let a
 try{
  G.loud(true)
  if(!ac||ac.state==='closed')ac=new(window.AudioContext||window.webkitAudioContext)()
  a=ac
  try{speaker?.stop()}catch{}
  a.resume().catch(fail)
  let s=speaker=a.createBufferSource(),live=playing&&['arrival','signed'].includes(kind)
  s.buffer=track(kind==='signed'?demo:[1,0],a)
  s.connect(a.destination)
  s.onended=()=>{if(s===speaker&&kind!=='tie')hush()}
  s.start(0,live?time:1.1,live?max(.05,until-time):.62)
  setTimeout(()=>{if(ac===a&&s===speaker&&a.state!=='running')fail()},850)
 }catch{a=ac;fail()}
}
sound.onclick=()=>{file=null;F.textContent=video;muted=!muted;switchSound();if(muted)hush();else music()}
function release(){
 let id=pointer;pointer=drag=null
 if(id!==null)try{C.releasePointerCapture(id)}catch{}
}
function fresh(){
 I.replaceChildren();B.value='';B.hidden=true
 file=photo=null;F.textContent=video;print.textContent=fridge
 hide('#picture',true);$('#picture').removeAttribute('src')
 if(url)URL.revokeObjectURL(url)
 url=null
}
function paint(){
 if(job||away)return
 start(C.getContext('2d'),560,410)
 if(kind==='tie')knot(step,drag)
 else landscape(time,kind)
 end()
}
function focus(e){
 e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})
}
function stageTop(){
 $('h1').focus({preventScroll:true});window.scrollTo(0,0)
}
function letter(){
 let x=data
 set('#about',fill(x[1]?'primera bandera · sobre {thing}':'sobre {thing}',{thing:iso(subject(x))}))
 set('#line',line(x))
 let d=$('#lists');d.replaceChildren()
 for(let i of [4,5])if(x[i].length){
  add(d,'h3',i===4?left:right)
  for(let s of terms(x,i))add(d,'p',s).dir='auto'
 }
}
function render(){
 let home=kind==='home',tying=kind==='tie',end=!playing&&!home&&!tying,
 k=data?.[1],signed=k===3,short=k>=4,ask=end&&!local&&k<3,send=end&&local,
 termsHere=k<3&&(data[4].length||data[5].length)
 C.classList.toggle('tying',tying&&step<3)
 C.setAttribute('aria-label',home?opening:tying?hints[step]||done:kind==='sit'?rested:
  kind==='call'?'una gansa está junto a la reja.':signed?finalView:arrival)
 let offer=!local&&k<3
 hide('#pause',!offer);$('#desk').classList.toggle('offer',offer)
 hide('#start',!home||!!$('#bad').textContent);hide('#knot',!tying);hide('#skip',!playing||tying)
 hide('#letter',!end||short)
 if(end&&!short)letter()
 hide('#answer',!ask)
 hide('#post',data===demo||!send&&!(end&&signed))
 hide('#send',!send);hide('#reel',short||!end||!(send||signed))
 hide('#print',!end||!signed)
 hide('#again',!end||short||calm.matches)
 hide('#picture',!end||!photo)
 hide('#edit',!send||signed||short)
 hide('#back',!local&&data!==demo||playing)
 hide('#sound',short&&!local)
 set('#heard',end&&!short&&!focusAfter?'ya puedes leer el mensaje.':'')
 set('#say',!end?'':signed?weather:k===4?'aún no':k===5?'mejor llámame':'')
 let sendButton=$('#send')
 sendButton.className=k===4?'link':'red'
 sendButton.textContent=k===4?'enviar «aún no»':'enviar'
 set('#yes',termsHere?'acepto todo':'alzo la mía')
 let hint=''
 if(ask)hint=termsHere?sign+' '+readyText:readyText
 else if(send)hint=k===4?'no tienes que responder, ni ahora ni después.':k<3&&termsHere?pending:readyText
 else if(end&&k===4)hint='dale espacio. no hace falta volver a preguntar.'
 else if(end&&k===5)hint='tú decides si llamas.'
 else if(end&&signed&&data!==demo)hint='esta copia no permite comprobar quién aceptó.'
 set('#hint',hint)
 $('#yes').setAttribute('aria-describedby','hint')
 if(tying){set('#how',hints[step]||done);loop.hidden=step===3;loop.textContent=moves[step]||done}
 paint()
}
function stop(){
 cancelAnimationFrame(raf);release();playing=false
 try{speaker?.stop()}catch{}
}
function finish(){
 cancelAnimationFrame(raf);playing=false;time=until
 if(kind==='tie')return scene('arrival',0,focusAfter)
 render()
 if(focusAfter){focusAfter=false;focus(data[1]>=4?$('#say'):$('#letter'))}
}
function tick(){
 if(!playing||away||job)return
 let t=now();time+=min(.12,max(0,t-last));last=t
 if(time>=until)return finish()
 paint();raf=requestAnimationFrame(tick)
}
function scene(s,from=0,moveFocus=false){
 stop();kind=s;time=from;focusAfter=moveFocus
 until=s==='signed'?13:s==='arrival'?5.15:s==='tie'?.62:1.45
 if(calm.matches)return finish()
 playing=true;last=now();render();music();tick()
}
$('#skip').onclick=()=>{stop();focusAfter=true;finish()}
$('#again').onclick=()=>{stageTop();scene(kind)}
function openSide(animate){
 stop();fresh();data=source;local=false
 if(!source){kind='home';time=0;return render()}
 let k=data[1]
 if(k>=4){kind=k===4?'sit':'call';time=1.5;return render()}
 if(animate)scene(k===3?'signed':'arrival')
 else{kind=k===3?'signed':'arrival';time=k===3?13:5.15;render()}
}
$('#example').onclick=()=>{fresh();data=demo;local=false;stageTop();scene('signed',0,true)}
back.onclick=()=>{openSide(false);stageTop()}
$('#send').onclick=()=>{if(local&&valid(data))G.send(base+G.write(data),{info:I,box:B})}
function reply(k){
 if(local||!source||source[1]>=3||job||playing&&k!==4)return
 if(k===4){
  stop();hush();fresh();local=true;data=[1,4];kind='sit';time=1.45
  focusAfter=false;render();focus($('#say'));return
 }
 fresh();local=true;data=k===3?[1,3,...source.slice(2)]:[1,k]
 stageTop();scene(k===3?'signed':k===4?'sit':'call',k===3?5.15:0,true)
}
$('#later').onclick=()=>reply(4)
$('#call').onclick=()=>reply(5)
$('#yes').onclick=()=>reply(3)
// A list is a starting point. The text below it is what goes on the flag.
let topic,words,fields,side,first
const own='o escríbelo tú',topicLabel='¿qué pasó? · 30 letras',
 wordLabel='mi parte · 80 letras',termLabel='un término · 50 letras'
function picker(d,label,list,limit,initial){
 let box=add(d,'div'),pick=add(add(box,'label',label),'select')
 pick.add(new Option('elige', ''))
 list.forEach((s,i)=>{
  if(i!==initial&&(list===clauses&&[1,4,6,7].includes(i)||list===lines&&[0,8].includes(i)))return
  pick.add(new Option(s,String(i)))
 })
 let input=add(add(box,'label',own),limit===30?'input':'textarea')
 input.setAttribute('aria-label',own+' · '+label)
 input.dir='auto';input.autocomplete='off';input.rows=2
 if(initial!==undefined){
  input.value=value(initial,list)
  if(Number.isInteger(initial))pick.value=String(initial)
 }
 pick.onchange=()=>{input.value=pick.value===''?'':list[+pick.value];input.setCustomValidity('')}
 input.oninput=()=>{pick.value='';input.setCustomValidity('')}
 return {box,pick,input,get(){
  let s=clean(input.value),i=pick.value===''?-1:Number(pick.value)
  if(!s&&limit===50)return ''
  if(!word(s,limit))return fail(input,fill('usa de 1 a {n} letras aquí.',{n:limit}))
  return i<0?s:i
 }}
}
const issue=$('#error')
function clearIssue(){
 let old=D.querySelector('[aria-invalid]')
 if(old){old.removeAttribute('aria-invalid');old.removeAttribute('aria-describedby')}
 issue.textContent='';$('#next').before(issue)
}
D.addEventListener('input',clearIssue)
D.addEventListener('click',e=>{if(e.target.closest('#lines button,#add'))clearIssue()},true)
D.addEventListener('close',clearIssue)
function fail(e,msg){
 clearIssue()
 let target=e.closest('label')||e
 target.after(issue);issue.textContent=msg
 e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','error')
 e.focus();target.scrollIntoView({block:'center'})
 return null
}
function addTerm(initial){
 if(fields.length>=3)return
 let f=picker($('#lines'),termLabel,clauses,50,initial)
 fields.push(f)
 let b=add(f.box,'button','quitar');b.type='button';b.className='link'
 b.onclick=()=>{fields.splice(fields.indexOf(f),1);f.box.remove();hide('#add',false);focus($('#add'))}
 hide('#add',fields.length===3)
 return f
}
$('#add').onclick=()=>{let f=addTerm();if(f)focus(f.pick)}
function compose(edit=false){
 if(job||playing)return
 first=!source
 side=first||source[1]===1?4:5
 let x=edit?data:source
 hide('#part',!first)
 set('#heading',first?'mi parte':'mis términos')
 set('#conditions',first?'':pending)
 set('#next',first?tie:'ver términos')
 for(let s of ['#topic','#words','#lines'])$(s).replaceChildren()
 if(first){
  topic=picker($('#topic'),topicLabel,topics,30,x?.[2])
  words=picker($('#words'),wordLabel,lines,80,x?.[3])
 }
 fields=[];hide('#add',false)
 if(x)x[side].forEach(addTerm)
 if(!first&&!fields.length)addTerm()
 set('#error','');D.showModal();D.scrollTop=0
}
G.fit(D)
$('#close').onclick=()=>D.close()
$('#begin').onclick=$('#terms').onclick=()=>compose()
$('#edit').onclick=()=>compose(true)
$('form').onsubmit=e=>{
 e.preventDefault()
 let x
 if(first){
  let a=topic.get();if(a===null)return
  let b=words.get();if(b===null)return
  x=[1,0,a,b,[],[]]
 }else x=[1,side===5?1:2,...source.slice(2)]
 let a=[]
 for(let f of fields){
  let v=f.get();if(v===null)return
  if(v!=='')a.push(v)
 }
 if(!first&&!a.length)return fail(fields[0]?.input||$('#add'),'añade un término o vuelve atrás.')
 x[side]=a
 if(!valid(x))return fail($('#next'),'un poco más corto para que quepa en el enlace, por favor.')
 D.close();stop();fresh();local=true;data=x;step=0
 if(first){kind='tie';time=0;render();stageTop();loop.focus({preventScroll:true})}
 else{kind='arrival';time=5.15;render();stageTop();focus($('#letter'))}
}
// Every pull can be made with a fingertip, a switch or a key.
function pull(){
 if(kind!=='tie'||step>=3||playing)return
 release();step++
 if(step===3){stageTop();return scene('tie',0,true)}
 render();music()
}
loop.onclick=pull
function point(e){
 let r=C.getBoundingClientRect()
 return [560*unit((e.clientX-r.left)/r.width),410*unit((e.clientY-r.top)/r.height)]
}
function near(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])<60}
C.onpointerdown=e=>{
 if(kind!=='tie'||step===3||pointer!==null||e.button!==0||!near(point(e),points[step]))return
 try{C.setPointerCapture(e.pointerId)}catch{return}
 pointer=e.pointerId;drag=point(e);paint()
}
C.onpointermove=e=>{
 if(pointer!==e.pointerId)return
 drag=point(e)
 if(near(drag,points[step+1]))drag=points[step+1]
 paint()
}
C.onpointerup=e=>{
 if(pointer!==e.pointerId)return
 if(near(point(e),points[step+1]))pull()
 else{release();paint()}
}
C.onpointercancel=C.onlostpointercapture=e=>{if(pointer===e.pointerId){release();paint()}}
// A real image for the long press, and a fresh tap for the phone’s share sheet.
async function share(f){
 let files=[f],snapshot=data
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(snapshot!==data)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=f===photo?'mantén presionada la imagen para guardarla.':'¿no se guardó? abre esta página en tu navegador.'
}
print.onclick=async()=>{
 if(job||data[1]!==3)return
 if(photo)return share(photo)
 let x=data;print.disabled=true;F.disabled=true
 try{
  await document.fonts?.ready
  let m=el('canvas');m.width=2000;m.height=2650
  certificate(m.getContext('2d'),x)
  let blob=await new Promise(resolve=>m.toBlob(resolve))
  if(x!==data)return
  if(!blob)throw 0
  photo=new File([blob],'truce.png',{type:'image/png'})
  let img=$('#picture')
  img.alt=[title,subject(x),line(x),...[4,5].flatMap(i=>x[i].length?[i===4?left:right,...terms(x,i)]:[]),finalView,weather].join('\n')
  img.src=url=URL.createObjectURL(photo);img.hidden=false
  print.textContent='enviar o guardar'
  print.scrollIntoView({block:'start'})
 }catch{if(data===x)I.textContent='esta vez no salió la imagen. prueba con el enlace.'}
 finally{print.disabled=false;F.disabled=false}
}
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
function webm(b,track,a,signal,progress){
 return new Promise((resolve,reject)=>{
  let canvas=document.createElement('canvas');canvas.width=864;canvas.height=1080
  let g=canvas.getContext('2d'),bus=a.createMediaStreamDestination(),src=a.createBufferSource()
  src.buffer=track;src.connect(bus);movie(g,0,b)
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
     movie(g,t,b);progress(t/seconds);frame=requestAnimationFrame(step)
    }catch{stop(false)}
   }
   step()
  }catch{stop(false)}
 })
}
const support=import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 if(!data||data===demo||data[1]>3||away)return
 if(file)return share(file)
 I.replaceChildren();B.hidden=true;hush()
 let recorder,x=data,token=job=new AbortController(),signal=token.signal,
 controls=[...document.querySelectorAll('button')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30},sound=null,score
  try{
   recorder=new(window.AudioContext||window.webkitAudioContext)()
   recorder.resume().catch(()=>{})
   signal.addEventListener('abort',()=>G.close(recorder),{once:true})
  }catch{}
  let m=await support
  try{score=louder(track(x),2.6);if((await m.canFilm({...spec,sound:score})).ok)sound=score}catch{}
  await document.fonts?.ready
  if(signal.aborted)return
  if(!sound&&score&&recorder?.state==='running'&&window.MediaRecorder?.isTypeSupported?.('video/webm;codecs=vp8,opus')){
   try{
    let blob=await webm(x,score,recorder,signal,onProgress)
    if(!signal.aborted)file=new File([blob],'truce.webm',{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  G.close(recorder)
  if(!sound&&!(await m.canFilm({...spec,sound:false})).ok)throw 0
  if(signal.aborted)return
  let out=await m.film({...spec,seconds,signal,sound,bitrate:4400000,onProgress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'truce.mp4',{type:'video/mp4'})
   if(!sound)I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(recorder);controls.forEach(b=>b.disabled=false);job=null;F.textContent=file?'enviar/bajar':'en video'
  cancelAnimationFrame(raf);last=now()
  if(playing)tick();else paint()
 }
}
function load(){
 here=location.href;job?.abort();stop();hush()
 if(D.open)D.close()
 source=null;set('#bad','')
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let x=G.read();if(!valid(x))throw 0
  source=x
 }catch{
  set('#bad','el enlace está incompleto. no hay mensaje que responder.')
 }
 openSide(true)
}
function navigate(){if(location.href!==here){load();stageTop()}}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate)
G.nap(()=>{
 away=true;release()
 if(playing&&!muted){file=null;F.textContent=video;muted=true;switchSound(true)}
 hush();cancelAnimationFrame(raf);job?.abort()
},()=>{
 away=false;navigate();cancelAnimationFrame(raf);last=now()
 if(playing)tick();else paint()
})
calm.onchange=()=>{if(calm.matches&&playing){stop();finish()}else render()}
load()
Promise.all([400,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(paint,paint)
window.TRUCE={seconds,draw:(ctx,t)=>movie(ctx,t,demo)}
})()
