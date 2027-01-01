/* Two glasses and a toast, to send somebody: pointcast.xyz/clink/
 * By Astra (GPT-6.3), December 26, 2026. The toast travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const $=x=>document.querySelector(x),el=$('canvas'),ctx=el.getContext('2d'),{PI,cos,sin,exp,abs,min,max,floor,random}=Math,
cl=(x,a=0,b=1)=>max(a,min(x,b)),ease=x=>cl(x)**2*(3-2*cl(x)),now=()=>performance.now()/1000,
seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),
calm=matchMedia('(prefers-reduced-motion: reduce)'),font='px Jost,Futura,"Century Gothic",system-ui,sans-serif',
R=[33,60,49,58,45,52],H=[141,101,139,95,157,125],L=[33,19,35,16,31,39],
mug=i=>i==1||i==3,cream='#fff8e8',room=document.createElement('canvas')
let c,W,V,S
function grad(x,y,u,v,...a){
 let g=c.createLinearGradient(x,y,u,v)
 a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s))
 return g
}
function paint(p,f,b,w=1){
 if(f){c.fillStyle=f;c.fill(p)}
 if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(p)}
}
function oval(x,y,r,h,...a){
 let p=new Path2D;p.ellipse(x,y,r,h,0,0,PI*2);paint(p,...a)
}
function path(d,...a){paint(new Path2D(d),...a)}
function glow(x,y,r,col,b=r){
 c.save();c.translate(x,y);c.scale(r,b)
 let g=c.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function backdrop(w,h){
 if(room.width==w&&room.height==h)return
 room.width=w;room.height=h;c=room.getContext('2d')
 let a=seed(125),d=min(w,h)/400
 c.fillStyle=grad(0,0,0,h,'#101527','#201d2c','#33232d','#171c33','#292541')
 c.fillRect(0,0,w,h)
 glow(w*.23,h*.44,w*.7,'#bb522746',h*.42)
 for(let i=0;i<17;i++)glow(w*a(),h*.47,d*(5+a()*85),i%2?'#ffae5b12':'#080e2378',h*.52)
 for(let i=0;i<34;i++){
  let x=w*a(),y=h*(.28+.42*a()),s=d*(3+19*a()**2)
  if(abs(x/w-.5)<.29&&i%4||y<h*.37&&abs(x/w-.5)<.4)continue
  glow(x,y,3*s,'#ff924942')
  glow(x,y,1.4*s,i%5?'#ffb75c88':'#ffe6a5bd')
  oval(x,y,s*.92,s*.92,'#ffd89448','#ffdfaa36',d)
 }
}
function shine(x,y,r){
 glow(x,y,r,'#ffce7e9d')
 glow(x,y,r,cream,r*.065);glow(x,y,r*.055,cream,r*.72)
}
let lounge,stamp
function steam(x,y,angle,t){
 c.save();c.translate(x,y);c.rotate(angle)
 for(let j=0;j<3;j++){
  let u=j*21-24,b=sin(t*2+j)*11
  path('M'+u+' -10q'+(b-16)+' -21 0 -37t-3 -32',0,grad(0,-10,0,-80,'#fff6d709','#fff6d729','#fff6d700'),3)
 }
 c.restore()
}
function cup(i,side,x,y,angle,wave,t,dry=false){
 let r=R[i],h=H[i],l=L[i],m=mug(i),a=seed(724+i),gold='#ffe6af',ice='#e2f2ff',
 g=(...colors)=>grad(-r,0,r,0,...colors),edge=g(gold,'#ffffff44','#fff','#ffffff55',gold),
 light=g('#161526','#fff','#a69385','#232337','#fee9bf','#ffffff'),
 glaze=i==1?g('#744935','#dfb88f','#fff1ce','#f6dfb7','#c39675','#7c5044','#f0ae68'):g('#192638','#447278','#6e9c99','#50787c','#233d4b','#152235','#448381')
 c.save();c.translate(x,y);c.rotate(angle)
 if(m){
  c.save();c.scale(side,1)
  let handle='M51 24C110 0 98 72 46 77'
  c.lineCap='round';path(handle,0,'#1b101b',18);path(handle,0,grad(45,20,89,75,'#2a1920',i==1?'#efce9f':'#477275','#170e1c'),15)
  path('M58 19Q89 10 88 37',0,'#fff4de9e',2);c.restore()
 }else if(!i){
  oval(0,217,43,8,'#aba7bf36',edge,1.4)
  oval(0,214,42,7,'#271b23aa',edge)
  path('M-11 132Q-2 146 -3 166V199Q-3 213 -35 214Q0 220 35 214Q3 212 3 199V166Q2 146 11 132',grad(-4,0,4,0,ice,'#283347',cream,'#3e3544',gold),edge)
  shine(-23,221,8)
 }
 let k=[31,55,42,44,40,36][i],bulge=i==5?75:r,
 body=new Path2D()
 body.moveTo(-r,0)
 if(!i)body.bezierCurveTo(-32,64,-49,129,0,h)
 else body.bezierCurveTo(-bulge,h*.64,-k,h-3,-k,h)
 if(i)body.bezierCurveTo(-k,h+13,k,h+13,k,h)
 if(!i)body.bezierCurveTo(49,129,32,64,33,0)
 else body.bezierCurveTo(k,h-3,bulge,h*.64,r,0)
 body.bezierCurveTo(r,-16,-r,-16,-r,0)
 if(m){
  oval(0,h,k,9,glaze,'#291a1c')
  paint(body,glaze)
  oval(0,0,r,13,grad(0,-13,0,15,'#482822','#bd855c','#3f2120'),i==1?cream:'#a2c7b7',4)
 }else{
  paint(body,'#b3d6ff20',edge,1.4)
  c.save();c.clip(body)
  c.globalAlpha=.67
  c.save();c.scale(-1,1)
  for(let j=-76;j<76;j+=4){
   let u=(x+j*2.4+j*j*j*.0004)/W
   c.drawImage(room,(u-floor(u))*(room.width-16),room.height*.23,16,room.height*.55,j,-15,4.2,h+30)
  }
  c.restore();c.globalAlpha=1
  c.fillStyle=g('#080616bd','#fff2cc55','#12172d55','#331c2740','#080e22ab','#fff7db75')
  c.fillRect(-74,-16,148,h+30)
  if(i){
   oval(0,h-4,k+2,10,light,edge)
   oval(0,h-6,k,7,'#1a1a2ee0','#fff8dbbf')
   oval(0,h,k-3,5,'#edd3b334',edge)
  }
  c.restore()
 }
 let fluid=[g('#86430b','#ffe581','#ed9d19','#ba5b08','#ffda67','#fef4aa'),
 '#34150d',g('#aaa1a2','#fff9e6','#fffbea','#e1d5be','#fdf0cf'),
 '#9d4509',g('#bc4405','#ffa00b','#ffca2d','#ff9411','#d76301','#ffb621'),
 g('#172640c9','#aad6f36b','#31406070','#151a3685','#c5eeff9c')][i]
 c.save()
 if(m){
  c.beginPath();c.ellipse(0,0,r-2,12,0,0,PI*2);c.clip()
 }else{
  c.clip(body);c.translate(0,-1);c.scale(.944,.947);c.clip(body)
 }
 let slope=cl(-angle+wave,-.68,.68),lev=m?4-abs(wave)*6:l-abs(wave)*21
 c.save();c.translate(0,lev);c.rotate(slope*(m?.28:1))
 c.fillStyle=fluid;c.fillRect(-150,0,300,230)
 oval(0,0,r+10,m?10:9,['#ffdf76','#4c2213','#fffdec','#d87a19','#ffcf35','#c3dfff50'][i],m?'#e9ae5b':edge,1.4)
 if(m){
  oval(0,2,r-5,9,i==1?'#28100b':'#a0430b','#ffc47788')
  if(i==1)for(let j=0;j<140;j++){
   let u=a()*6.28
   oval(51*cos(u),1+7*sin(u),a()*2,a()*1.3,'#e0954899')
  }
  oval(-13,-3,21,1.1,'#ffedcb90')
 }
 c.restore()
 if(!m){
  path('M'+(-r)+' '+(lev-5-r*slope)+'q5 8 10 8',0,'#fff9dfcc',1.2)
  glow(-r*.52,lev+3-r*slope*.52,10,'#fffbe2ae',1.3)
 }
 if(i==0||i==2||i==4){
  for(let j=0;j<(i==4?380:99);j++){
   let u=(a()-.5)*r*1.9,v=lev+u*slope+(i==4?a()*h:i?3+a()*7:((a()*98-t*19)%98+98)%98)
   oval(u,v,.25+a()**3*1.3,.4+a(),i==4?'#fff29543':'#fffadd77','#fffaf080',.36)
  }
 }
 c.restore()
 if(m){
  c.save();c.clip(body)
  c.fillStyle=grad(0,12,0,h+11,'#ffda920f','#ffebce00','#180c1f18','#1b0e2485')
  c.fillRect(-r,14,r*2,h)
  for(let j=0;j<670;j++)oval((a()-.5)*120,14+a()*h,a()**3*.9,.48,i==1?'#6630175e':'#fff6ce56')
  for(let j of [19,h-4,h])path('M-61 '+(j-8)+'Q0 '+(j+14)+' 61 '+(j-8),0,grad(-r,0,r,0,'#724226','#ffedab','#a96732','#fff7bd'),j==19?1:1.6)
  c.restore()
  if(i==3){
   path('M31 -2Q49 -15 38 43',0,'#ffeab4',1.2)
   path('M34 39L42 40L47 46L44 61L26 58L29 44Z','#fff2cf')
   oval(36,50,4,4,'#b55731')
  }
  path('M-51 22Q-49 69 -43 79',0,'#fff3cf63',4)
  if(!dry)steam(0,0,0,t)
 }else{
  c.save();c.clip(body)
  c.fillStyle=g('#ffffff8f','#ffffff04','#ffffff00','#ffffff08','#24132351','#fffad788')
  c.fillRect(-r,-15,2*r,h+25)
  if(i==5){
   path('M-50 62Q-42 102 -17 113Q-43 103 -50 62M54 50Q54 99 15 112Q48 93 54 50','#c5ecff97')
   glow(-19,106,25,'#ffda8b9c',8)
   glow(42,57,7,'#ffffedd2',17)
  }
  if(i==4)for(let j=-4;j<=4;j++)path('M'+j*10+' 12L'+j*9+' 148',0,'#ffeb9775',1.7)
  for(let j of [-1,1]){
   c.save();c.scale(j,1)
   let u=r-6,b=i==5?r+11:u,v=i?k-4:21
   path('M'+u+' 4Q'+b+' '+(h*.51)+' '+v+' '+(h*.88),0,grad(0,0,0,h,'#fffbd3dd','#fff8dd4d','#ffffff05','#fffdfa'),2.4)
   path('M'+(u-6)+' 12Q'+(b-8)+' 40 '+(v-5)+' '+h*.65,0,grad(0,0,0,h*.64,'#fffce9a6','#ffffff08'),5)
   c.restore()
  }
  c.restore()
  oval(0,0,r,11,'#dbecff0b',edge,1.6)
  oval(0,1,r-2,9,0,'#ffffff74',.8)
  path('M'+(-r*.91)+' 4Q0 20 '+(r*.75)+' 7',0,'#ffffff9d',.7)
  if(i)shine(k*.6,h+5,8)
 }
 shine(-r*.76,-7,m?6:11)
 c.restore()
}
function scene(out,w,h,t,p,age,force,slosh=0,dy=0,film=false,d=1){
 S=min(w/400,h/(h<=500*d&&!film?525:510),film?9:1.65*d)
 W=w/S;V=h/S
 backdrop(w,h);c=out;c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(room,0,0)
 c.translate(w/2,h*.48);c.scale(S,S)
 const staged=!film&&gate.up // their glass is still on its coaster
 let hit=age>=0,q=hit?ease(age/.85):0,u=hit?1-.69*q:p,
 v=hit?force*exp(-age*3)*sin(19*age):0,
 a=.085+.14*u,b=-.025-.2*u,
 X=-80+20*u,Y=-88+(H[left]<120&&H[right]<120?43:0)+15*u,
 D=(R[left]+R[right])*cos(.225)-1,x=86+(X+D-86)*u,y=Y+52*(1-u)+dy*(1-u)
 const idle=!film&&mug(left)&&(staged||mug(right))&&!hit&&!p&&!dy&&!slosh,id=[w,h,S,left,right,staged].join()
 if(idle&&stamp===id){c.save();c.resetTransform();c.drawImage(lounge,0,0);c.restore()}
 else{
  cup(left,-1,X,Y,a,-v*.61,t,idle)
  if(!staged)cup(right,1,x,y,b,v*.78+slosh,t,idle)
  if(idle){
   lounge??=document.createElement('canvas');lounge.width=w;lounge.height=h
   lounge.getContext('2d').drawImage(out.canvas,0,0);stamp=id
  }
 }
 if(idle){steam(X,Y,a,t);if(!staged)steam(x,y,b,t)}
 if(hit){
  let j=X+R[left]*cos(a),k=Y+R[left]*sin(a),r=seed(715)
  if(age<.38)shine(j,k,1+force*24*(1-age/.38))
  if(force>.62)for(let i=0;i<21;i++){
   let z=r()*1.7+.45,dx=(r()-.5)*260,vy=80+r()*185
   if(age<.58){
    c.globalAlpha=1-ease((age-.22)/.36)
    oval(j+dx*age,k-vy*age+465*age*age,z,z*1.35,['#ffc856','#733412',cream,'#d57227','#ffb900','#b5dfff99'][dx<0?left:right],cream,.48)
   }
  }
 }
 c.globalAlpha=1
 let show=hit?ease((age-.46)/.74):0,size=film?25:cl(22*d/S,19,26),limit=min(W-34,V<590?540:450)
 c.font='300 '+size+font;c.textAlign='center';c.fillStyle=cream
 const key=JSON.stringify([toast,limit,c.font])
 if(laid?.key!==key){
  let rows=wrap(limit)
  if(rows.length>1)for(let i=1;i<9;i++){ // lines of about the same length, never one word alone
   let fit=wrap(limit*(1-i*.05))
   if(fit.length>rows.length)break
   rows=fit
  }
  laid={key,rows}
 }
 const rows=laid.rows
 let top=-148
 c.shadowColor='#120b1f';c.shadowBlur=6*d
 if(rows.length>1&&V<590){
  size=min(size,22,83/rows.length)
  c.font='300 '+size+font
  top=-134
 }
 if(!film){ // clear of the notch
  const roof=-V*.48+(topInset+10)*d/S
  size=min(size,max(10,(top-roof)/(1+(rows.length-1)*1.34)));c.font='300 '+size+font
  if(!hit&&person)top=max(top,roof+33+size)
 }
 if(!hit){
  if(person)c.fillText('para ⁨'+person+'\u2069',0,film?top:top-33,limit)
  if(!film)c.fillText(broken?'falta parte del enlace':staged?'la tuya, en el posavasos':'acerca la tuya',0,top,limit)
 }
 c.direction=GIFT.way(toast);c.globalAlpha=show
 rows.forEach((s,i)=>c.fillText(s,0,top+14*(1-show)-(rows.length-i-1)*size*1.34,limit))
 c.restore()
}
let laid
document.fonts?.addEventListener('loadingdone',()=>{laid=null;draw()})
function wrap(limit){
 let rows=[],s=''
 for(let word of toast.split(/\s+/)){
  if(s&&c.measureText(s+' '+word).width>limit){rows.push(s);s=''}
  for(let ch of GIFT.letters((s?' ':'')+word)){
   if(c.measureText(s+ch).width>limit){rows.push(s);s=''}
   s+=ch
  }
 }
 rows.push(s)
 return rows
}
const toasts=`quien trajo las tijeras buenas.
el último pan caliente de la canasta.
quien les pone nombre a todas las ardillas del barrio.
quien tuvo la idea de poner un gancho justo ahí.
el camino largo a casa, el de las ventanas bonitas.
quien les pone fecha a las sobras.
el perro que nos saca a pasear.
la silla de más que se dobla y no ocupa nada.
quien siempre toma dos fotos del grupo.
quien puso la banca debajo de ese árbol.
el cajón lleno de velas de cumpleaños.
la primera noche que podemos dejar las ventanas abiertas.
quien dibujó un dinosaurio en el mapa.
la tía que sabe dónde está la cinta adhesiva.
quien va al volante del autobús y nos ve correr.
el relleno del sándwich, que tan poco se celebra.
quien recuerda en qué bolsa va el pan.
la canción de la que solo nos sabemos la parte que se grita.
quien nunca deja vacío el comedero de los pájaros.
quien le puso bolsillos a esto.
quien nos manda fotos de buzones graciosos.
la llave de repuesto y su piedra tan convincente.
el tenedor diminuto que venía con el pastel.
el viaje por carretera con una sola lista de música buena.
los últimos cinco minutos de sol en la cocina.
quien les quita las etiquetas a las manzanas.
el tren de las ventanas enormes.
la mesa que crece cuando la abres.
quien nos enseñó a hacer rebotar piedras en el agua.
el paseo corto que se convirtió en toda una tarde.
el primer hot cake y su curiosa forma.
quien sabe qué salida tomar.
quien trajo un lápiz para el crucigrama.
la foto en la que nadie tuvo tiempo de posar.
la lata de botones que alguna vez tuvo galletas.
quien deja que pasen todos los créditos.
la hoja nueva de la planta de la oficina.
quien hace una segunda tanda a propósito.
la panadería que abre antes de que salga el sol.
quien desenredó las luces.
el dibujo de tiza que ocupó toda la acera.
el libro de la biblioteca con un boleto de tren dentro.
quien hizo la rampa para los patos.
quien sujeta la otra esquina de la sábana ajustable.
los diez minutos de más que nos quedamos mirando la luna.
quien cultiva unas tomateras muy ambiciosas en la casa de al lado.
la pluma buena atada con un cordón en correos.
quien siempre lleva una baraja en la maleta.
el primer sándwich de tomate del verano.
el perro dormido en plena fiesta.
quien etiquetó los dos extremos del cable.
quien nos guarda las tiras cómicas.
el muñeco de nieve diminuto encima del grande.
quien se anima a empezar la segunda estrofa.
la sudadera vieja de bolsillos profundos.
quien nos dice exactamente cuánto hay que caminar.
la puerta del jardín y su chirrido de siempre.
quien trae un plato para los huesos de las aceitunas.
la última franja de sol en el suelo.
la mesa redonda y pequeña donde cabemos todos.`.split('\n').map(x=>'por '+x)
const mine=$('#mine'),send=$('#send'),write=$('#write'),dialog=$('dialog'),word=$('textarea'),
name=$('input'),status=$('#status'),link=$('#link'),read=$('#read'),mute=$('#mute'),
pick=a=>a[floor(random()*a.length)],drinks=['espumoso','café','leche','té','jugo de naranja','agua']
for(let sel of [mine,send])drinks.forEach(s=>sel.add(new Option(s)))
let left,right,toast,person
function buffer(rate,n){return new AudioBuffer({sampleRate:rate,length:Math.ceil(n*rate),numberOfChannels:2})}
function ring(buf,at,power){
 let rate=buf.sampleRate,n=floor(rate*at),r=seed(421)
 for(let ch=0;ch<2;ch++){
  let a=buf.getChannelData(ch)
  ;[left,right].forEach((i,j)=>{
   let f=[1175,660,873,754,1040,940][i]*(.79+.26*L[i]/H[i])*(1+.009*j),
   vol=(.045+.225*power)*(ch==j?1:.66)
   for(let k=0;k<5;k++){
    let freq=f*[1,1.014,2.61,4.83,7.26][k],life=(mug(i)?.115:.66)/(1+k*.51),
    amp=vol*[1,.32,.52,.23,.09][k],d=exp(-1/(rate*life))
    if(freq>rate*.47)continue
    for(let l=0;l<rate*life*5;l++){
     a[n+l]+=amp*min(1,l*6400/rate)*sin(l*freq*2*PI/rate);amp*=d
    }
   }
   for(let l=0;l<rate*.04;l++)a[n+l]+=vol*(r()-.5)*exp(-l*186/rate)
  })
  for(let delay of [.041,.083,.137]){
   let k=floor(rate*(delay+.001*ch))
   for(let j=n+k;j<min(a.length,n+rate*4);j++)a[j]+=a[j-k]*.094
  }
 }
}
function ambience(buf){
 let r=seed(731)
 for(let ch=0;ch<2;ch++){
  let a=buf.getChannelData(ch),z=0
  for(let i=0;i<a.length;i++){
   z+=(r()-.5-z)*.046
   a[i]+=.052*z
  }
 }
}
function midnight(){
 let d=new Date(),n=new Date(d.getFullYear()+1,0,1)
 return (n-d)/1000
}
// A distant chorus, made of pitched pulses, breath and vowel resonances.
function count(buf,until){
 let vowels={e:[560,1780],i:[310,2240],a:[785,1240],o:[490,850],u:[315,900],n:[260,1220],w:[350,680],r:[415,1280],v:[380,1260]},
 words='waaan tuuuu hriii fooor faaiv siiks seeven eeeit naain teeen'.split(' '),rate=buf.sampleRate,r=seed(461)
 for(let j=0;j<10;j++){
  let start=until-j-1
  if(start>=buf.duration||start<-.92)continue
  for(let voice=0;voice<4;voice++){
   let a=buf.getChannelData(voice%2),s=words[j],p=0,base=123+voice*39+r()*13,
   offset=floor((start+r()*.083)*rate)
   for(let l=0;l<rate*.71;l++){
    let t=l/(rate*.71),v=vowels[s[floor(t*s.length)]],z=0,f=base*(1+.19*sin(4*t))
    p+=2*PI*f/rate
    if(v)for(let k=1;k<=18;k++){
     z+=sin(k*p)*(.15/k+exp(-(((k*f-v[0])/149)**2))*.46+exp(-(((k*f-v[1])/170)**2))*.19)
    }
    else z=(r()-.5)*.53
    let i=l+offset
    if(i>=0&&i<a.length){
     let y=z*min(1,t*14,(1-t)*8)*.016
     a[i]+=y
     let k=i+floor(rate*(.074+.013*voice))
     if(k<a.length)a[k]+=y*.26
    }
   }
  }
 }
}
let audio,muted=false,next,timer,worker,air,bell,voices,pair='',active=false
const sr=48000
function warm(){
 const key=left+','+right
 if(key===pair)return
 pair=key;bell=null
 if(!worker){
  try{
   const code=`const {min,max,floor,exp,sin,PI}=Math,seed=${seed};
   let left,right;const H=[${H}],L=[${L}],mug=${mug};${ambience};${ring};${count};
   onmessage=({data:[kind,key]})=>{
    [left,right]=key.split(',').map(Number)
    let duration=kind==='voices'?10:4,sampleRate=${sr},length=duration*sampleRate,a=[new Float32Array(length),new Float32Array(length)]
    let b={duration,sampleRate,getChannelData:i=>a[i]}
    if(kind==='voices')count(b,10);else if(kind==='air')ambience(b);else ring(b,0,1)
    postMessage([kind,key,a],a.map(x=>x.buffer))
   }`
   const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
   worker=new Worker(url);URL.revokeObjectURL(url)
   worker.onerror=()=>{worker.terminate();worker=null;backup()}
   worker.onmessage=({data:[kind,id,a]})=>{
    if(kind==='bell'&&id!==pair)return
    const b=buffer(sr,a[0].length/sr)
    a.forEach((x,i)=>b.copyToChannel(x,i))
    if(kind==='bell')bell=b
    if(kind==='air'){air=b;startRoom()}
    if(kind==='voices'){voices=b;tick()}
   }
   worker.postMessage(['air',key])
  }catch{backup();return}
 }
 worker.postMessage(['bell',key])
 tick()
}
function backup(){
 (window.requestIdleCallback||setTimeout)(()=>{
  if(!air){air=buffer(sr,4);ambience(air);startRoom()}
  if(!bell){bell=buffer(sr,4);ring(bell,0,1)}
 })
}
function startRoom(){
 if(!audio||muted||document.hidden)return
 if(audio.state==='interrupted'){quiet();return}
 if(audio.state!=='running')return
 if(!active&&air){active=true;play(air,true)}
 tick()
}
function listen(){
 if(muted)return
 try{
  if(!audio||audio.state==='closed'){
   audio=new AudioContext()
   audio.onstatechange=startRoom
   timer=setInterval(tick,250)
  }
  audio.resume().then(startRoom).catch(()=>{})
 }catch{}
 return audio
}
function play(a,loop=false,gain=1,offset=0){
 let s=audio.createBufferSource(),g=audio.createGain()
 s.buffer=a;s.loop=loop;g.gain.value=gain
 s.connect(g).connect(audio.destination);s.start(0,offset)
}
function tick(){
 let m=midnight()
 if(m>10)next=false
 if(worker&&!voices&&m<60&&!tick.sent){worker.postMessage(['voices',pair]);tick.sent=true}
 if(!muted&&m<=10&&!next&&voices&&audio?.state==='running'&&!document.hidden){next=true;play(voices,false,1,10-m)}
}
function quiet(){
 const ac=audio;audio=null
 clearInterval(timer);active=false;next=false
 GIFT.close(ac);GIFT.loud(false)
}
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()})
mute.onclick=()=>{
 muted=!muted;mute.setAttribute('aria-pressed',muted)
 if(muted)quiet();else{GIFT.loud(true);listen()}
}
let filming=false,down,start,age=-1,p=0,power=.8,dy=0,wave=0,vel=0,then=0,frame,sim=0,auto=0,d=1
calm.onchange=()=>draw()
const span=()=>146-(R[left]+R[right])*cos(.225)+1
function hit(v){
 down=null;auto=0;p=1;power=cl(v,.08,1);start=now();age=0;dy=wave=vel=0
 mine.hidden=true
 const at=start,ac=audio
 const strike=()=>{
  if(age<0||at!==start||ac!==audio||muted||document.hidden||now()-at>.18)return // better not at all than late
  if(bell&&ac?.state==='running')play(bell,false,(.045+.225*power)/.27);else setTimeout(strike,16)
 }
 if(ac)strike()
}
function draw(){
 cancelAnimationFrame(frame)
 if(filming||GIFT.reading()||document.hidden)return
 let t=now(),dt=min(.035,t-then),still=calm.matches
 then=t
 if(auto){
  p=ease((t-auto)/.65)
  if(still||p>=1)hit(.55)
 }
 if(age>=0){
  age=still?2:max(0,t-start)
  if(age>=1.15&&!read.textContent){
   read.textContent=toast
   write.textContent='responder con otro';write.hidden=false
  }
 }else{
  if(!auto&&!down){p*=exp(-dt*12);dy*=exp(-dt*12)}
  vel-=(135*wave+6*vel)*dt
  wave=cl(wave+vel*dt,-.5,.5)
 }
 if(!still)sim=t
 scene(ctx,el.width,el.height,sim,p,age,still?0:power,still?0:wave,dy,false,d)
 if(abs(wave)+abs(vel)<.0001)wave=vel=0
 if(!down&&!auto&&age<0&&p<.0001&&abs(dy)<.001)p=dy=0
 const moving=auto||down||age>=0&&age<4||age<0&&(p||dy||vel||wave)
 if(!still&&(moving||(gate.up?[left]:[left,right]).some(i=>i===0||mug(i))))frame=requestAnimationFrame(draw) // water in a still glass needs no pictures
}
let topInset=0
function resize(){
 topInset=parseFloat(getComputedStyle(el).getPropertyValue('--safe-top'))||0
 d=min(2,devicePixelRatio||1,Math.sqrt(2600000/(innerWidth*innerHeight)))
 el.width=Math.round(innerWidth*d);el.height=Math.round(innerHeight*d);draw()
}
function cheers(){
 if(age>=1.15)return GIFT.bigger(toast)
 if(age>=0||auto)return
 listen();auto=now();draw()
}
let tapped=false
el.onpointerdown=e=>{
 if(!e.isPrimary)return
 tapped=age>=1.15
 if(age>=0||auto||down||e.button)return
 let x=(e.clientX-innerWidth/2)*d/S,y=(e.clientY-innerHeight*.48)*d/S
 if(x<0||y< -93||y>203)return
 e.preventDefault();el.setPointerCapture(e.pointerId);listen()
 down={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp/1000,v:0,moved:false}
}
el.onpointermove=e=>{
 let a=down
 if(!a||a.id!==e.pointerId)return
 let t=e.timeStamp/1000,dx=(a.x-e.clientX)*d/S,dt=cl(t-a.t,.008,.14),
 speed=cl(dx/dt,-1300,1300)
 dy=cl((e.clientY-a.y)*d/S,-60,40)
 if(abs(dx)+abs(dy)>1)a.moved=true
 vel+=cl((a.v-speed)*.009,-8,8)
 a.x=e.clientX;a.t=t;a.v=speed
 p=cl(p+dx/span())
 if(p>=.995)hit(speed/570)
 cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)
}
el.onpointerup=e=>{
 if(down?.id!==e.pointerId)return
 let tap=!down.moved
 down=null
 if(tap)cheers()
 else if(calm.matches){p=dy=0;draw()}
}
el.onpointercancel=el.onlostpointercapture=e=>{
 if(down?.id!==e.pointerId)return
 down=null;p=dy=vel=wave=0;draw()
}
el.onclick=e=>{if(!e.detail||tapped)cheers()}
window.onkeydown=e=>{
 if(gate.up||GIFT.reading()||e.target.closest('button,input,textarea,select'))return
 if([' ','Enter','ArrowLeft'].includes(e.key)){e.preventDefault();if(!e.repeat)cheers()}
}
dialog.addEventListener('close',()=>draw())
mine.onchange=()=>{right=mine.selectedIndex;warm();listen();draw()}
// after a drag a phone sometimes keeps the click to itself, so one clean tap is enough
let pressed
write.addEventListener('touchstart',e=>{pressed=e.touches.length===1?e.touches[0]:null},{passive:true})
write.addEventListener('touchcancel',()=>{pressed=null})
write.addEventListener('touchend',e=>{
 const a=pressed,b=e.changedTouches[0];pressed=null
 if(!a||!b||e.touches.length||a.identifier!==b.identifier||Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)>12||!write.contains(document.elementFromPoint(b.clientX,b.clientY)))return
 if(e.cancelable)e.preventDefault()
 compose()
},{passive:false})
write.onclick=compose
function compose(){
 if(dialog.open)return
 send.selectedIndex=right
 link.hidden=true;status.textContent=''
 dialog.showModal();word.focus();word.setSelectionRange(word.value.length,word.value.length)
}
$('#close').onclick=()=>dialog.close()
GIFT.fit(dialog)
const wording=()=>'por '+word.value.trim().replace(/^por(?:\s+|$)/i,'')
word.oninput=()=>{
 $('small').textContent=wording().length+' / 80'
 word.setCustomValidity('')
}
$('form').oninput=()=>{link.hidden=true;status.textContent='';fresh()}
$('#pick').onclick=()=>{
 let s
 do{s=pick(toasts)}while(s==word.value)
 word.value=s;word.oninput();word.focus()
 link.hidden=true;status.textContent='';fresh()
}
$('form').onsubmit=e=>{
 e.preventDefault()
 let s=wording()
 if(s.length>80){word.setCustomValidity('80 letras como máximo, contando el «por»');word.reportValidity();return}
 if(s.length<=3){word.setCustomValidity('¿por qué brindamos?');word.reportValidity();return}
 GIFT.send(location.origin+'/es/clink/you/#'+GIFT.write([s,name.value.trim(),send.selectedIndex]),{info:status,box:link})
}
// The two glasses, the clink and the toast, as a real video made on this phone by movie.js. Nothing is uploaded.
const reel=$('#film');let movie,file,busy=0
import('/weightless/movie.js').then(m=>movie=m,()=>{})
function fresh(){busy++;file=null;reel.disabled=false;reel.textContent='en video'}
reel.onclick=async()=>{
 if(file){
  if(navigator.canShare?.({files:[file]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[file]})}catch{}return}
  let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();status.textContent='guardado';return
 }
 let s=wording().slice(0,80)
 if(s.length<=3){word.setCustomValidity('¿por qué brindamos?');word.reportValidity();return}
 if(!movie){status.textContent='un segundo y vuelve a intentarlo';return}
 let mine=++busy,size={width:1080,height:1350,fps:30},was=[left,right,toast,person]
 reel.disabled=true;reel.textContent='0%';status.textContent=''
 try{
  if(!(await movie.canFilm({...size,sound:true})).ok)throw 0
  filming=true;[left,right,toast,person]=[send.selectedIndex,left,s,name.value.trim()]
  let made=await movie.film({...size,seconds:CLINK.seconds,sound:await CLINK.sound(48000),bitrate:4e6,draw:(c,t)=>CLINK.draw(c,t,1080,1350),onProgress:p=>{if(mine===busy)reel.textContent=Math.round(p*100)+'%'}})
  if(mine===busy){file=new File([made.blob],'clink.mp4',{type:'video/mp4'});reel.textContent='enviar el video'}
 }catch(e){if(mine===busy){reel.textContent='en video';status.textContent='este navegador no permite crear videos. el enlace funciona en todas partes.'}}
 finally{if(filming){filming=false;[left,right,toast,person]=was;draw()}if(mine===busy)reel.disabled=false}
}
let broken=false
function load(){
 broken=false
 dialog.close();document.activeElement?.blur()
 left=floor(random()*6);right=floor(random()*6);toast=pick(toasts);person=''
 age=-1;p=dy=auto=wave=vel=0;down=null
 write.hidden=false;write.textContent='escribe un brindis';read.textContent=''
 try{
  let [s,n,i]=GIFT.read()
  if(typeof s=='string'&&/^(to|por) /.test(s)&&s.length<=80&&typeof n=='string'&&n.length<=28&&Number.isInteger(i)&&drinks[i]){
   left=i;toast=s;person=n;write.hidden=true
  }else throw 0
 }catch{
  if(location.hash){broken=true;toast='falta parte del enlace. pide que te lo manden otra vez.'}
 }
 el.setAttribute('aria-label',(person?'para '+person+'. ':'')+drinks[left]+' a la izquierda. arrastra tu copa a la izquierda o pulsa enter para brindar.')
 mine.hidden=false;mine.selectedIndex=right;resize();warm()
}
window.CLINK={
 seconds:10,
 draw(c,t,w,h){
  let old=S
  scene(c,w,h,t,ease((t-1.35)/1.46),t-2.85,.87,.08*sin(t*6)*cl(2.85-t),0,true,min(w,h)/400)
  S=old
 },
 async sound(rate){
  let a=buffer(rate,10)
  ambience(a);ring(a,2.85,.87);count(a,midnight())
  return a
 }
}
GIFT.nap(()=>{down=null;cancelAnimationFrame(frame)},gap=>{if(auto)auto+=gap;if(age>=0)start+=gap;else if(!auto)p=dy=wave=vel=0;resize()})
const gate=GIFT.gate({art:[el],listen,muted:()=>muted,hush:()=>mute.click(),enter:()=>{el.focus({preventScroll:true});draw()}})
function begin(){gate.open();load();gate.open((broken?'falta parte del enlace. ':person?'para '+person+'. ':'')+'levanta tu copa')}
window.onresize=resize;window.onhashchange=begin
begin()
document.fonts?.load('300 22px Jost').then(()=>draw(),()=>{})
})()
