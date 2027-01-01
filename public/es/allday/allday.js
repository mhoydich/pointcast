/* A thank-you that shows what the present did all day. A house cut open like a doll’s house, just before dawn, and the sun is a thing they take hold of: drag it over the roof and the day goes by, and the socks, or the mug, or the thing nobody can identify, travel from room to room and leave a line of stitches behind them. When the last lamp goes out, the thanks are in the window: pointcast.xyz/allday/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),C=$('canvas'),D=$('dialog'),P=$('#play'),M=$('#make'),W=$('#words'),Y=$('#read'),I=$('#status'),B=$('#link'),F=$('#film'),S=$('select'),calm=matchMedia('(prefers-reduced-motion:reduce)'),
{sin,cos,min,max,PI,round,floor,abs}=Math,K=x=>max(0,min(1,x)),E=x=>K(x)**2*(3-2*K(x)),split=s=>s.split('|'),
rooms=split('recámara|vestidor|sala|comedor|cocina|entrada'),
gifts=split('calcetines|suéter|bufanda|taza|libro|vela|planta|sartén|juego de mesa|audífonos|dinero|algo con manivela'),
days=[
[[802,803,1140,1152,1515,2250],'214350','abrí el regalo. papel por todas partes.|puestos.|el perro tenía uno.|negociaciones.|a la tienda con ellos. y con sandalias.|en la cama. siguen puestos.|ya no me los quito.'],
[[718,725,820,1242,1730,2206],'014352','me lo probé encima de la pijama.|el espejo pidió otra vuelta.|una manga probó la mantequilla.|vinieron a comer los dos codos.|salí sin abrigo.|me dormí con él puesto. dos veces.|es como un abrazo tuyo.'],
[[644,706,731,1420,1856,2310],'145320','dos vueltas. las puntas en su sitio.|la tetera le prestó un poco de vapor.|salimos. el viento también, y con ganas.|seguía puesta a la hora de comer.|sirvió de techo para dos osos.|lista para mañana, por si acaso.|me fui por el camino largo para lucirla.'],
[[612,646,928,1330,1824,2241],'430125','primer café. con las dos manos.|segundo café. las mismas manos.|un aro de café en el siete vertical.|la rescaté de atrás de la ropa.|chocolate caliente hasta el borde.|un último sorbo en la entrada.|las otras tazas ya están al fondo de la alacena.'],
[[755,824,950,1305,1840,2341],'345120','empecé por la página uno. todo en orden.|un capítulo mientras se cocían los huevos.|perdí el autobús por ocho páginas.|seguí leyendo de pie, con un solo zapato.|cené hace un separador de páginas.|un capítulo más. de veras.|tenía planes para hoy. esto estuvo mejor.'],
[[845,1008,1344,1645,1905,2155],'510432','olía rico hasta con la envoltura.|la probé junto a cada espejo.|encontré un platito justo de su tamaño.|la encendí mientras subía la masa del pan.|el recalentado parecía cena romántica.|la apagué. el aroma se quedó.|me regalaste la noche entera.'],
[[814,905,940,1113,1548,1906],'540132','entró en brazos, con honores de reina.|un poco de agua y una larga plática.|probamos la ventana que da al este.|probamos la otra que da al este.|un cuarto de vuelta. sol para cada hoja.|hoja nueva. igual ya estaba ahí.|ya nos presentamos. nos caímos bien.'],
[[724,755,826,933,1436,2011],'145023','encontré un delantal que le hace juego.|primer hot cake. el mapa de italia.|para el segundo vino alguien de al lado.|desayuno en cama. tercera tanda.|les enseñé a los peques a voltearlos.|se quedaron seis a cenar.|si vieras lo que hago ahora con un huevo.'],
[[915,950,1127,1402,1922,2259],'325410','reglas en voz alta. con distintas voces.|se formó la primera alianza.|que decidan en la casa de al lado.|pausa para botanear. fin de la alianza.|la ficha que faltaba estaba en la manga.|acordamos la revancha para el desayuno.|hacía mucho que no nos reíamos así.'],
[[645,712,803,1222,1659,2208],'015432','había una guitarra que nunca había oído.|me vestí al ritmo de la batería.|me fui bailando hasta la parada.|lavé los platos entre aplausos de pie.|nuestra canción. una oreja por persona.|otra vez el disco entero.|es como estar en primera fila.'],
[[810,947,1015,1320,1830,2240],'215034','lo conté dos veces por puro gusto.|al bolsillo que no tiene agujeros.|se convirtió en una pizza.|durmió la siesta en forma de pizza.|se convirtió en otra pizza.|última rebanada. a dormir al refri.|nos invitaste a comer dos veces.'],
[[836,912,1118,1600,1737,2104],'043512','tiene una manivela.|giro a la derecha. qué bonito clic.|lo probamos junto a un limón.|a las cuatro ya pasó por todas las manos.|nadie sabe.|ahora vive en la repisa buena.|mañana lo volvemos a intentar.']
].map(([a,r,s])=>[[345,...a.map(t=>floor(t/100)*60+t%100),1425],r,split(s)])
const fmt=new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit',timeZone:'UTC'}),clock=n=>fmt.format(new Date(round(n)*60000)),
sample=[0,'juniper','sam',...days[0][2]],
limits=[16,16,44,44,44,44,44,44,80],cut=(s,n)=>G.letters(s).slice(0,n).join(''),
thanks=v=>[v[1]?'gracias, {name}.'.replace('{name}',()=>v[1]):'gracias.',v[9],v[2]].filter(Boolean)
function valid(v){
 return Array.isArray(v)&&v.length===10&&Number.isInteger(v[0])&&!!days[v[0]]&&limits.every((n,i)=>{
  let s=v[i+1]
  return typeof s==='string'&&(i<2||s.trim())&&!/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(s)&&cut(s,n)===s
 })
}
// Tight English links can keep smart punctuation without spending three bytes on each mark.
const marks='’“”‘—…–"'+String.fromCharCode(92),codes='^{}~`@#$%'
function packed(v){
 if(G.write(v).length<=560||v.slice(1).some(s=>[...s].some(x=>codes.includes(x))))return v
 return [v[0],...v.slice(1).map(s=>Array.from(s,x=>codes[marks.indexOf(x)]||x).join('')),1]
}
let data=sample,received=false
if(location.hash||location.pathname.includes('/you'))try{
 let v=G.read()
 if(!Array.isArray(v)||G.write(v).length>560)throw 0
 if(v.length===11&&v[10]===1)v=[v[0],...v.slice(1,10).map(s=>Array.from(s.split(''),x=>marks[codes.indexOf(x)]||x).join(''))]
 if(!valid(v))throw 0
 data=v;received=true
}catch{$('#bad').textContent="falta parte del enlace. igual hay regalo."}
const ink='#272039',milk='#ffedc8',gold='#ffc454',red='#e6533f',wood='#904536',leaf='#297667',blue='#487cb0'
let c
function at(x,y,r=0,z=1){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z)}
function pop(){c.restore()}
function b(f,x,y,w,h,r=0){
 c.fillStyle=f;c.beginPath()
 if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 c.fill()
}
function o(f,x,y,w,h=w,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
function p(f,s,n){
 let a=new Path2D('M'+s)
 if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(a)}else{c.fillStyle=f;c.fill(a)}
}
function txt(s,x,y,n,f=milk,w=350){
 c.direction=G.way(s);c.textAlign='center';c.fillStyle=f;c.font='500 '+n+'px Jost,system-ui';c.fillText(s,x,y,w)
}
function glow(x,y,r,f){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,f);g.addColorStop(1,f+'00');o(g,x,y,r)
}
function blend(a,b,u){
 let z=i=>round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u)
 return 'rgb('+[0,2,4].map(z)+')'
}
function star(x,y,z,f=milk){at(x,y,0,z);p(f,'0 -1Q0 0 1 0Q0 0 0 1Q0 0 -1 0Q0 0 0 -1');pop()}
const tile=document.createElement('canvas')
tile.width=tile.height=160
let tc=tile.getContext('2d'),noise=tc.createImageData(160,160)
for(let i=0;i<noise.data.length;i+=4){
 noise.data.fill(Math.random()<.5?0:255,i,i+3);noise.data[i+3]=Math.random()*19
}
tc.putImageData(noise,0,0)
function plant(x,y,z){
 at(x,y,0,z)
 for(let j=-2;j<=2;j++)o(j%2?leaf:'#63974c',j*4,-13+abs(j)*2,3,8,j*.58)
 p(red,'-7 -6h14L5 4H-5Z');b(gold,-8,-7,16,2);pop()
}
function cat(x,y,r){
 at(x,y,0,r)
 o('#35213855',0,2,16,3);o(ink,1,-3,13,7)
 p(ink,'-14 -5v-9l6 5 6-5v9');o(ink,-8,-4,7,5)
 p(milk,'-13 -5q1 2 3 0m2 0q1 2 3 0',.8)
 p('#65526a','10 -5Q15 1 0 0',2.3);pop()
}
function room(i,lit,night,catHere){
 at(57+i%2*145,162+floor(i/2)*72)
 let wall=['#d98b75','#7bafa2','#f6bc71','#b87975','#8fbfc1','#8aa2bf'][i]
 b(wall,0,0,141,69)
 for(let j=0;j<14;j++)b('#fff6c627',j*11,0,i%2?3:1,64)
 b('#56304036',0,0,141,6);b(wood,0,62,141,7);b('#dc8860',0,62,141,2)
 let a=i%2?13:94
 b(ink,a-3,9,37,41);b(lit?gold:blend('ffe0a1','4567aa',night),a,12,31,35)
 b(milk,a+14,12,2,35);b(milk,a,26,31,2);b(milk,a-6,48,43,3)
 if(i===0){
  b(wood,7,25,9,38,3);b(milk,11,32,29,12,6);b('#407a91',14,42,81,19,4)
  for(let j=0;j<6;j++)b('#8bbfc0',26+j*12,42,4,18)
  b(milk,12,43,83,4);b(wood,102,52,26,10)
 }else if(i===1){
  b(wood,85,7,44,57,4);b('#bb704b',89,10,36,49);b(wood,106,10,2,49)
  o(gold,102,35,2);o(gold,112,35,2);o(red,36,60,29,4)
  p(ink,'60 60V19m-8 8 8 8 8-8',3);o(gold,60,19,4)
 }else if(i===2){
  b(wood,10,12,52,5)
  for(let j=0;j<6;j++)b([red,leaf,milk,blue][j%4],14+6*j,2,5,11)
  b(leaf,9,30,75,29,9);b('#7eab80',12,45,70,11,5)
  b(leaf,7,40,12,21,4);b(leaf,75,40,12,21,4);o(gold,29,41,9,8);plant(112,48,.74)
 }else if(i===3){
  for(let x of [39,99]){b(wood,x,29,5,33);b(ink,x-4,43,14,4)}
  b(wood,64,40,9,23);b(milk,30,35,81,10,4)
  for(let j=0;j<7;j++)o(red,37+j*11,42,2)
  b(wood,111,54,26,8);o(milk,114,18,9);o(blue,114,18,6)
 }else if(i===4){
  b(leaf,3,36,88,26);b(milk,2,35,90,4);b(ink,7,41,29,19,3)
  for(let x of [14,22,30])o(gold,x,44,1.5)
  o(red,22,29,10,6);p(ink,'15 27q5-15 12 0m0 2 8-5',2)
  b(wood,45,20,35,3);plant(68,19,.73);b(wood,105,54,24,8)
 }else{
  b(wood,84,5,42,58);b('#b64938',88,9,34,53);o(gold,115,39,2)
  b('#f49c52',91,14,28,16);b(milk,104,14,2,16)
  b(red,18,52,25,10);b(ink,12,60,34,3);plant(58,59,1)
 }
 b(ink,71,0,1,14);p('#a34135','62 16l5-7h9l5 7Z')
 c.globalAlpha=night*(lit?.24:.72);b('#142044',0,0,141,69);c.globalAlpha=1
 if(lit){glow(71,20,52,'#ffbd48');o(milk,71,16,8,2);glow(a+15,30,38,'#ffcd65')}
 if(catHere)cat(...[[115,52],[30,61],[32,47],[122,54],[116,54],[31,52]][i],1)
 pop()
}
function present(k,i){
 o('#50253777',0,18,20,4)
 if(i<0){b(red,-15,-12,30,26,2);b(gold,-18,-14,36,6);b(gold,-3,-17,6,31)}
 else if(k===0){
  if(i===2||i===3){
   o('#b46934',-21,0,14,13);o(wood,-32,3,6,12,.4);o('#ebb673',-11,6,9,6)
   o(ink,-16,-3,2);o(ink,-5,4,3)
  }
  for(let j=0;j<2;j++){
   if(!j&&(i===2||i===3))continue
   at(j*15-9,0,i===2?1.1:j*.18-.14)
   p(red,'-6 -18h13V4Q23 8 14 15Q-6 20-6 9Z')
   b(milk,-6,-16,13,4);b(gold,-6,-9,13,3);o(gold,13,10,5,5)
   if(i===4){b(wood,-8,14,29,5,2);b(wood,5,5,4,10)}
   pop()
  }
 }else if(k===1){
  p(red,'-7 -15Q0 -5 7 -15L16 -11L23 5L16 9L11 0V16H-11V0L-16 9L-23 5L-16 -11Z')
  p(milk,'-10 1l5 4 5-4 5 4 5-4',3);b(gold,-11,11,22,3)
 }else if(k===2){
  p(red,'-11 16V-6Q-11-17 0-12T9 2L15 15',10)
  for(let j of [-7,2,11])b(gold,-16,j,10,4)
 }else if(k===3){
  o(blue,12,1,11);o(milk,13,1,6);b(blue,-15,-10,29,26,6);o(ink,-1,-9,13,3);star(-1,4,7)
 }else if(k===4){
  b(leaf,-21,-10,42,26);p(milk,'-19 -14Q-9 -16 0 -10Q9 -16 19 -14V11Q9 8 0 14Q-9 8 -19 11Z')
  b(red,1,-10,3,26);p(wood,'-16 -6l11 2m-11 3 11 2m-11 3 11 2',1)
 }else if(k===5){
  b(red,-10,-6,20,23,3);b(ink,-1,-10,2,5)
  if(i>=3&&i<5){o(gold,0,-15,5,9,.25);o(milk,0,-12,3,5)}
 }else if(k===6)plant(0,9,1.6)
 else if(k===7){
  p(ink,'6 5L26 -13',6);o(ink,-6,6,17,11);o(milk,-6,3,12,7);o(gold,-5,2,5)
 }else if(k===8){
  b(red,-20,-4,22,22,4);b(milk,-3,-15,22,22,4)
  for(let x of [2,13])for(let y of [-10,2])o(ink,x,y,2)
  for(let j=0;j<3;j++)o(milk,j*5-15,2+j*5,2)
 }else if(k===9){
  p(ink,'-15 5V-2A15 15 0 0 1 15 -2V5',6)
  for(let x of [-15,15]){b(red,x-6,0,12,16,5);b(gold,x-2,1,4,14)}
 }else if(k===10){
  if(i<2){b(leaf,-19,-10,38,23);o(milk,0,1,9);o(leaf,0,1,6)}
  else{p(wood,'-20 -10Q0 -25 20 -10L0 18Z');p(gold,'-16 -8Q0-19 16-8L0 16Z');for(let j of [-8,8,0])o(red,j,j?-6:4,4)}
 }else{
  b(leaf,-19,-8,31,24,4);o(gold,-4,3,8);o(red,-4,3,3)
  p(ink,'-6 -8v-8',3);o(milk,-6,-17,4)
  at(12,1,i*.95);p(ink,'0 0h7v-13h6',3);o(red,13,-13,4);pop()
  if(i===2){o('#ffe340',-26,12,8,6,-.35);o(leaf,-33,5,4,2)}
  if(i===5)b(wood,-26,16,54,5)
 }
}
const pos=i=>[125+i%2*145,201+floor(i/2)*72],
time=(v,q)=>{let a=days[v[0]][0],i=min(floor(q),6);return a[i]+(a[i+1]-a[i])*(q-i)},
hours=[345,410,515,720,950,1085,1160,1280],
sky=['223459','655791','69a8de','4294c3','438cc4','966298','603b78','101f44'],
rim=['f3937f','ffba78','ffe7ab','fff2ce','f9e6b3','ffba68','f58d61','514979']
function scene(ctx,v,q,intro=false,film=false){
 c=ctx;at(0,0,0,c.canvas.width/400);c.lineCap=c.lineJoin='round'
 let [k]=v,[ts,r]=days[k],n=min(6,floor(q+.00001)),t=time(v,q),u=q/7,d=min(6,hours.filter(x=>x<=t).length-1),h=E((t-hours[d])/(hours[d+1]-hours[d])),night=1-E((t-345)/150)+E((t-995)/260),end=E((q-6.8)*5)
 let g=c.createLinearGradient(0,0,0,187)
 for(let [a,j] of [[sky,0],[rim,1]])g.addColorStop(j,blend(a[d],a[d+1],h))
 b(g,0,0,400,440)
 c.globalAlpha=night
 for(let j=0;j<63;j++)star((j*103)%400,6+j*63%131,j%6?1.25:3.3)
 c.globalAlpha=1
 for(let j=0;j<4;j++){
  let x=(j*123+q*5)%440-20,y=78+j%3*19
  o('#ffe3bd50',x,y,39,2);o('#ffe3bd33',x+9,y-2,24,4)
 }
 let X=38+324*u,H=100-65*sin(PI*u)
 if(!film&&!calm.matches){
  c.setLineDash([1,8]);p('#ffefce99','38 100Q200 -30 362 100',1.6);c.setLineDash([])
 }
 at(X,H)
 glow(0,0,56,'#ffb344')
 if(t<1150){
  for(let j=0;j<16;j++){c.rotate(PI/8);b('#ffe6a0',-1,23,2,j%2?4:8,1)}
  o('#ffb338',0,0,21);o('#ffdb6b',0,-1,19);o('#fff3ad',-1,-3,16)
 }else p(milk,'9 -19A21 21 0 1 0 19 8Q-11 11 9 -19')
 pop()
 if(intro){txt('arrastra el sol',153,84,18,milk,135);p(milk,'98 88q-7 7-22 7l6-6m-6 6 8 4',1.5)}
 p('#44677b','0 161Q80 117 169 177Q300 101 400 158V420H0Z')
 for(let j=0;j<18;j++){
  let y=175+20*sin(j*9),x=j*24
  b('#324664',x,y,24,180);p(ink,x+' '+y+'l12 -15 12 15Z')
  for(let a of [5,15])b(j%3?gold:ink,x+a,y+7,4,8)
 }
 b('#366252',0,345,400,95)
 for(let j=0;j<2;j++){
  at(j?379:18,j?290:252,0,j?.76:1)
  b(wood,-5,-7,10,126)
  for(let i=0;i<42;i++)o(i%3?'#255355':'#3d7262',29*cos(i*5),i*2-76,21)
  p('#49353a','0 102V-43M0 -6l-23-34M0 17l24-45',4)
  for(let i=0;i<17;i++)o(i%3?gold:red,28*sin(i*43),i*5-75,2)
  pop()
 }
 b('#18254b88',0,150,400,248)
 b(wood,246,88,23,57);b(ink,243,85,29,6)
 for(let j=1;j<=5;j++)o('#fff2da44',256+sin(q*4+j)*6+j*3,85-j*8,4+j*1.4,5+j)
 p('#572a39','28 159L86 112H314L372 159V165H28Z')
 for(let j=0;j<5;j++){
  for(let x=83-j*11;x<320+j*11;x+=14)b(['#983e38','#b5523d','#a74439'][((x+j*13)%3)],x,113+j*9,14,10,3)
 }
 b(ink,33,156,334,9,3);b('#ffc36e',37,157,326,2);b('#6b3331',50,162,300,222)
 at(200,132);o(ink,0,0,25);o(gold,0,0,22);o(milk,0,0,19)
 for(let j=0;j<12;j++){c.rotate(PI/6);b(wood,-.75,-18,1.5,3)}
 for(let a of [720,60]){at(0,0,t*PI*2/a);b(ink,-1.2,a===60?-15:-10,2.4,a===60?18:13);pop()}
 o(red,0,0,2.5);pop()
 for(let i=0;i<6;i++){
  let on=q<6.8&&(i===+r[max(0,n-1)]||t>1050&&q<6.4&&i%2)
  room(i,on,night,i===+r[n%6])
 }
 for(let j=0;j<4;j++)b('#f3ad6d',53,160+j*72,294,2)
 for(let j of [51,198,344])b('#db8d5a',j,162,5,215)
 b(wood,394,298,3,75);p(milk,'336 299q28 12 60 0',1.3)
 for(let j=0;j<3;j++){
  at(342+j*17,302+(j===1?3:0),sin(q*12+j*.6)*.22)
  b([milk,red,'#89ccca'][j],0,0,13,19);b(gold,0,-3,2,6);pop()
 }
 for(let j=0;j<65;j++){
  let x=j*6.4,y=389+8*sin(j*55)
  o(j%2?leaf:'#204644',x,y,9,8)
  o([gold,'#ffa398',milk][j%3],x,y-6,2.3)
 }
 b('#93807a',0,400,400,40);b('#49465a',0,409,400,31)
 for(let j=0;j<18;j++)b('#ffe6ba40',j*25,401,1,7)
 for(let j=0;j<5;j++)b('#eed1a48c',j*92-9,427,44,2)
 b('#122042'+round(night*84).toString(16).padStart(2,'0'),0,377,400,63)
 let center=pos(+r[0])
 for(let j=1;j<=6;j++){
  let [x,y]=pos(+r[j-1]),[a,b]=pos(+r[j%6]),s=j===6?(calm.matches&&!film?1:E((q-6)/.44)):E((q-j-.35)/.65)
  if(!s)break
  let dx=a-x,dy=b-y,len=Math.hypot(dx,dy),curve=j%2?1:-1
  let path=new Path2D()
  path.moveTo(x,y)
  for(let l=1;l<=48;l++){
   let z=l*s/48,f=sin(z*PI)*curve*26,nx=x+dx*z-dy*f/len,ny=y+dy*z+dx*f/len
   path.lineTo(nx,ny)
   if(j<6)center=[nx,ny]
  }
  c.setLineDash([5,5])
  for(let w of [4,2]){c.lineWidth=w;c.strokeStyle=w===4?'#893438':'#fff6ba';c.stroke(path)}
  c.setLineDash([])
 }
 if(!n){at(...center,0,.8);present(k,-1);pop()}
 if(n){
  at(...center,.1*sin(q*9))
  glow(0,0,45,'#fff09c')
  if(k===0&&n===1)for(let j=0;j<10;j++){at(33*cos(j*3),15*sin(j*4),j);b(j%2?red:gold,0,0,9,4);pop()}
  if(n%2===0&&!(k===0&&n===6)){
   p('#81452d','-31 20l13 -9 21 3q3 3-6 5l-21 6Z')
   p('#456091','-41 18l12 -5 7 13-16 3Z')
  }
  present(k,n-1);star(23,-13,5);star(-24,3,3);pop()
 }
 if(end){
  at(200,268,0,.84+.16*end);c.globalAlpha=end
  b(ink,-143,-96,286,181,5);b('#ebae65',-138,-91,276,171,3);b('#193156',-133,-86,266,161)
  b('#41628b',-133,-99,266,15);b(gold,-138,-86,275,4)
  for(let j=-2;j<=2;j++)b('#ebae65',j*47-2,-100,4,16)
  b(milk,-147,78,294,7,2);b(wood,-143,85,286,5)
  for(let j of [-1,1]){at(132*j,0);c.scale(j,1);p('#873d3a','0 -86H-33Q-36 -37 -10 4L-30 74H0Z');b(gold,-14,2,14,5);pop()}
  plant(125,73,.86)
  b(wood,-123,57,3,19);p(red,'-133 60l5-13h13l5 13Z')
  if(q<7){o(milk,-121,61,7,2);glow(-121,61,24,'#ffc252')}
  let [hello,note,from]=thanks(v)
  c.font='500 20px Jost,system-ui'
  let greeting=c.measureText(hello).width>260?G.fold(hello,16,2):[hello]
  let rows=[...greeting,...G.fold(note,21,4)]
  if(from)rows.push(from)
  let gap=min(23,138/rows.length)
  rows.forEach((s,j)=>txt(s,0,(j-(rows.length-1)/2)*gap+2,min(20,gap-2),j<greeting.length?gold:milk,216))
  pop()
 }
 at(0,0,0,.55);b(c.createPattern(tile,'repeat'),0,0,730,800);pop()
 if(film){
  b('#10192c',0,440,400,60)
  if(q<6.8){
   txt(n?label(v,n):gifts[k],200,457,14,gold)
   if(n)G.fold(v[2+n],34,2).forEach((s,j)=>txt(s,200,476+j*19,18))
  }
 }
 pop()
}
// One score, played a cue at a time on the phone.
const beats=[0,.55,2.21,3.87,5.53,7.19,8.85,11.25],tau=PI*2
function moment(t){
 let i=beats.filter(x=>x<=t).length-1
 if(i===7)return 6.96+.04*K((t-11.25)/.75)
 return i+(i===6?.96:1)*E(1-(beats[i+1]-t)/(i===0?.55:i===6?.85:.48))
}
function sound(k,which=-1,hz=which<0?48000:24000){
 let film=which<0
 let buf=new AudioBuffer({length:hz*(film?13:which===7?.08:2),sampleRate:hz,numberOfChannels:2})
 let a=buf.getChannelData(0)
 function tone(t,d,f,g,sweep=0,air=0){
  let rand=0
  for(let i=0,j=round(t*hz);i<d*hz&&j+i<a.length;i++){
   let x=i/hz,u=x/d
   rand=.6*rand+.4*(Math.random()*2-1)
   a[j+i]+=g*min(1,x*240)*(1-u)**2*((1-air)*sin(tau*x*(f+sweep*x))+air*rand)
  }
 }
 function cue(i,t){
  if(!i){
   for(let j of [0,.14,.37])tone(t+j,.2,2050-j*1400,.075,2800)
  }else if(i===7)tone(t,.046,1120,.075,-6300,.4)
  else{
   let f=[360,200,440,1190,720,940,310,580,470,262,810,180][k]
   for(let j=0;j<3;j++)tone(t+j*.065,.17,f*(1+.025*i)*(j===2?1.5:1),.115,j*24,[0,1,2,4,5,6,10].includes(k)?.85:.13)
   if(i===2)tone(t+.1,1.25,1360,.052,225,.3)
   if(k===3||k===7)tone(t,.58,f*2.03,.044)
   if(k===9)tone(t+.2,.5,392,.066)
   if(k===11)for(let j=0;j<=i;j++)tone(t+j*.048,.04,700,.066,-3400,.48)
   if(i===3)[330,392,494,440,392,294,330].forEach((f,j)=>tone(t+j*.19,.4,f,.045))
   if(i===6)for(let j=0;j<(film?24:16);j++)tone(t+.07*j+.19*floor(j/4),.09,3990,.032,350)
  }
 }
 if(film){
  for(let i=0;i<7;i++)cue(i,beats[i])
  for(let j=1;j<8;j++)for(let i=1;i<=4;i++)cue(7,beats[j]-i*.12)
  tone(11.90,.07,480,.06,-1500,.35)
 }else cue(which,0)
 for(let j=0;j<a.length;j++)a[j]=min(film?.4:.12,max(film?-.4:-.12,a[j]))
 buf.getChannelData(1).set(a)
 return buf
}
let ac,muted=false,lastTick=0
const voices=new Set()
function hush(){
 for(let s of voices){s.stop();s.disconnect()}
 voices.clear()
}
function unlock(){
 if(muted||document.hidden)return
 function failed(){
  hush();G.close(ac);ac=null
  setMute(true)
  if(!$('#bad').textContent)$('#bad').textContent=soundHint
 }
 try{
  if(!ac||ac.state==='closed')ac=new (window.AudioContext||window.webkitAudioContext)()
  if(ac.state==='running')return
  let pending=ac
  ac.resume().catch(()=>{})
  setTimeout(()=>{
   if(!muted&&ac===pending&&ac.state!=='running')failed()
  },900)
 }catch{failed()}
}
function cue(i){
 if(!ac||muted||document.hidden||ac.state==='interrupted')return
 if(i===7&&performance.now()-lastTick<80)return
 if(i===7)lastTick=performance.now()
 if(voices.size>=4){
  if(i===7)return
  let s=voices.values().next().value;s.stop();s.disconnect();voices.delete(s)
 }
 try{
  let s=ac.createBufferSource();s.buffer=sound(data[0],i);s.connect(ac.destination)
  voices.add(s);s.onended=()=>{voices.delete(s);s.disconnect()};s.start()
 }catch{}
}
const soundHint='todavía no se oye. toca la bocina para probar otra vez.'
$('#sound').onclick=()=>setMute(!muted)
function setMute(value){
 if($('#bad').textContent===soundHint)$('#bad').textContent=''
 muted=value;G.loud(!muted)
 $('#sound').setAttribute('aria-pressed',muted)
 $('#waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8m3-11q7 7 0 14')
 if(muted)hush();else{unlock();cue(0)}
}
let q=0,run=false,drag=null,raf=0,prev=0,wait=0,asleep=false,busy=false,preview=false
const step=()=>min(6,floor(q)),ended=()=>q>=7,
label=(v,i)=>clock(days[v[0]][0][i])+' · '+rooms[+days[v[0]][1][i-1]],
sentence=(v,i)=>label(v,i).replace(' · ',', ')+', '+v[i+2]
function paint(){
 if(busy)return
 let i=step(),done=ended(),stop=i&&q-i<.35,t=time(data,q)
 scene(C.getContext('2d'),data,q,!q&&!run&&!drag&&!calm.matches)
 let minute=String(round(t))
 let spoken=done?thanks(data).join(' '):i&&(run||q===i)?sentence(data,i):run?gifts[data[0]]:clock(t)
 if(C.getAttribute('aria-valuenow')!==minute)C.setAttribute('aria-valuenow',minute)
 if(C.getAttribute('aria-valuetext')!==spoken)C.setAttribute('aria-valuetext',spoken)
 W.className=done?'end':''
 W.firstChild.textContent=done?'leer en letra grande':stop&&(run||q===i)?label(data,i):clock(t)
 W.lastChild.textContent=done?'':i?data[i+2]:gifts[data[0]]
 P.textContent=done?'otra vez':calm.matches?'siguiente':run?'pausa':q?'seguir':'ver'
 $('#prev').hidden=!calm.matches||q===0
 M.hidden=received&&!done&&!preview
 M.className=done&&!preview?'end':''
 M.textContent=preview?'editar':done?'¿te tocó regalo? da las gracias':'dar las gracias'
}
function move(x,play=true){
 let old=step(),t=time(data,q)
 q=min(7,max(0,x))
 let i=step()
 if(q>=6.8)hush()
 if(ended()){run=false;Y.textContent=thanks(data).join(' ')}
 else if(old===6&&i===6&&Y.textContent!==sentence(data,6))Y.textContent=sentence(data,6)
 else if(i!==old){
  if(play&&q<6.8)cue(i)
  Y.textContent=i?sentence(data,i):gifts[data[0]]
 }else if(play&&q<6.8&&floor(t/10)!==floor(time(data,q)/10))cue(7)
 paint()
}
function tick(){
 if(!raf&&!busy&&!asleep&&run&&!drag)raf=requestAnimationFrame(frame)
}
function frame(ms){
 raf=0
 if(!run||drag||busy||asleep)return
 let dt=prev?min(.1,(ms-prev)/1000):0;prev=ms
 if(G.reading()){tick();return}
 if(wait>0)wait-=dt
 else{
  let next=floor(q)+1
  move(min(next,q+dt/2))
  if(q===next&&q<7)wait=max(1.65,G.letters(data[2+q]).length*.066)
 }
 tick()
}
function start(){
 if(calm.matches)return
 prev=0;run=true;paint();tick()
}
P.onclick=()=>{
 unlock()
 if(calm.matches)return move(ended()?0:q+1)
 if(run){run=false;hush();paint();return}
 if(ended()){q=0;wait=0;Y.textContent=''}
 if(!q)cue(0)
 start()
}
$('#prev').onclick=()=>{unlock();move(q-1)}
W.onclick=()=>{
 run=false;hush();paint()
 let story=[gifts[data[0]],...days[data[0]][0].slice(1,7).map((_,j)=>sentence(data,j+1))]
 let note=thanks(data).join('\n')
 G.bigger((ended()?[note,...story]:[...story,note]).join('\n\n'))
}
function seek(e){
 let r=C.getBoundingClientRect(),x=((e.clientX-r.left)*400/r.width-38)*7/324
 move(abs(x-round(x))<.105?round(x):x)
}
let originX=0,originY=0,moved=false
C.onpointerdown=e=>{
 if(!e.isPrimary||e.button||drag!==null)return
 moved=false
 if(calm.matches||ended()&&(e.clientY-C.getBoundingClientRect().top)/C.clientHeight>.34)return
 C.setPointerCapture?.(e.pointerId)
 originX=e.clientX;originY=e.clientY;drag=e.pointerId
}
C.onpointermove=e=>{
 if(e.pointerId!==drag)return
 if(!moved&&abs(e.clientX-originX)<max(6,abs(e.clientY-originY)))return
 if(!moved){
  moved=true;run=false;hush();wait=0
  if(e.pointerType==='mouse')unlock()
 }
 seek(e)
}
C.onpointerup=e=>{
 if(e.pointerId!==drag)return
 drag=null;run=false;wait=0;hush()
 unlock();seek(e)
 if(ended())return
 if(q&&Number.isInteger(q)){hush();cue(q);wait=1.8}else if(q<1)cue(0)
 start()
}
function release(){
 if(drag===null)return
 drag=null;paint();tick()
}
C.onlostpointercapture=C.onpointercancel=e=>{if(e.pointerId===drag)release()}
addEventListener('blur',release)
C.onclick=e=>{
 if(e.detail&&moved)return
 if(ended()&&(!e.detail||(e.clientY-C.getBoundingClientRect().top)/C.clientHeight>.34))W.click()
 else if(calm.matches||!e.detail)P.click()
 else if(!muted&&ac?.state!=='running')unlock()
}
C.onkeydown=e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)P.click();return}
 let s=['ArrowLeft','ArrowDown'].includes(e.key)?-1:['ArrowRight','ArrowUp'].includes(e.key)?1:0
 if(!s&&e.key!=='Home'&&e.key!=='End')return
 e.preventDefault();unlock();run=false;wait=0;hush()
 if(!s)return move(e.key==='End'?7:0)
 if(calm.matches||!e.shiftKey)return move(s>0?floor(q)+1:Math.ceil(q)-1)
 let a=days[data[0]][0],m=time(data,q)+60*s,i=max(0,min(6,a.filter(x=>x<=m).length-1))
 move(i+(m-a[i])/(a[i+1]-a[i]))
}
const help=$('#help'),dragHelp=help.textContent,slider=C.getAttribute('aria-label')
function reset(keep=false){
 run=false;drag=null;wait=0;hush()
 q=keep?floor(q):0
 help.textContent=calm.matches?'toca para ver la siguiente escena o usa las flechas.':dragHelp
 C.setAttribute('aria-label',slider+' · '+gifts[data[0]])
 Y.textContent=ended()?thanks(data).join(' '):q?sentence(data,q):gifts[data[0]]
 paint()
}
if(calm.addEventListener)calm.addEventListener('change',()=>reset(true))
else calm.addListener(()=>reset(true))
G.nap(()=>{
 asleep=true;run=false;drag=null;cancelAnimationFrame(raf);raf=0
 hush();G.close(ac);ac=null
},()=>{asleep=false;prev=0;paint()})
document.fonts?.load('500 22px Jost').then(paint,()=>{})
window.onhashchange=()=>location.reload()
let fields=Array.from({length:6},()=>{
 let a=document.createElement('label'),b=document.createElement('input')
 b.dir='auto';a.append('',b);$('details').append(a);return b
}),inputs=[$('#to'),$('#from'),...fields,$('#note')],memo=[],movie,file
gifts.forEach(x=>S.add(new Option(x)))
function fill(){
 let k=S.selectedIndex
 fields.forEach((b,i)=>b.parentNode.firstChild.data=label([k],i+1))
 inputs.slice(2).forEach((b,i)=>b.value=(memo[k]||days[k][2])[i])
 fresh()
}
function fresh(){
 file=null;F.textContent='en video';I.textContent='';B.hidden=true
 memo[S.selectedIndex]=inputs.slice(2).map(b=>b.value)
}
D.oninput=e=>{if(e.target!==S)fresh()}
S.onchange=fill
function draft(){
 let v=[S.selectedIndex,...inputs.map(b=>b.value.trim().replace(/[\r\n]+/g,' '))]
 for(let [i,b] of inputs.entries()){
  let s=v[i+1],n=limits[i]
  if(!s&&i>1||s.length>2048||cut(s,n)!==s){
   if(fields.includes(b))$('details').open=true
   I.textContent=s?'un poco más corto, por favor':'primero unas palabras'
   b.setCustomValidity(I.textContent)
   b.focus();b.reportValidity();b.setCustomValidity('')
   return
  }
 }
 if(!valid(v))I.textContent='revisa lo que escribiste'
 else return v
}
M.onclick=()=>{
 run=false;hush();paint()
 if(!memo.length)fill()
 D.showModal()
}
$('#close').onclick=()=>D.close()
$('#preview').onclick=()=>{
 let v=draft();if(!v)return
 data=v;preview=true;$('#bad').textContent='';D.close();reset();unlock();C.focus()
 if(!calm.matches){cue(0);start()}
}
$('#send').onclick=()=>{
 let v=draft();if(!v)return
 let h=G.write(packed(v))
 if(h.length>560){
  I.textContent=movie?'no cabe en un enlace. prueba con menos palabras o envía el video.':'no cabe en un enlace. prueba con menos palabras.'
  I.scrollIntoView({block:'nearest'});return
 }
 G.send(location.origin+'/es/allday/you/#'+h,{info:I,box:B})
}
G.fit(D)
function draw(ctx,t,v=data){scene(ctx,v,moment(t),false,true)}
window.ALLDAY={seconds:13,draw:(ctx,t)=>draw(ctx,t),sound:(rate=48000)=>sound(data[0],-1,rate)}
const size={width:1080,height:1350,fps:30,bitrate:5e6}
let recording
import('/weightless/movie.js').then(async m=>{
 movie=(await m.canFilm({...size,sound:true})).ok?m:false
}).catch(()=>{movie=false})
D.addEventListener('close',()=>recording?.abort())
F.onclick=async()=>{
 if(file){
  let files=[file]
  try{if(navigator.canShare?.({files})){await navigator.share({files});return}}
  catch(e){if(e.name==='AbortError')return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  I.textContent='si no empezó la descarga, prueba con otro navegador.'
  return
 }
 let v=draft();if(!v)return
 if(!movie)return I.textContent=movie===false?'este navegador no hace videos. el enlace funciona en todas partes.':'un segundo y vuelve a intentarlo'
 recording=new AbortController()
 let controls=D.querySelectorAll('input,textarea,button:not(#close),select')
 controls.forEach(b=>b.disabled=true)
 busy=true;F.textContent='0%';I.textContent=''
 try{
  let out=await movie.film({...size,seconds:13,sound:sound(v[0]),signal:recording.signal,draw:(ctx,t)=>draw(ctx,t,v),onProgress:p=>F.textContent=round(p*100)+'%'})
  file=new File([out.blob],'all-day.mp4',{type:'video/mp4'});F.textContent='enviar el video'
 }catch{
  F.textContent='en video'
  if(!recording.signal.aborted)I.textContent='esta vez no salió el video. vuelve a intentarlo o envía el enlace.'
 }finally{
  recording=null;controls.forEach(b=>b.disabled=false);busy=false;paint()
  if(D.open)F.focus()
 }
}
reset()
})()
