/* Somebody came round and went home without their umbrella. It has a cupboard here, kept by a magpie, and it’s having a lovely time: a small story for every day it stays. Pick a day to come for it, or let it live here. It never says careless and never asks for an address. Medicine, keys, passports, wallets and phones get a plain line instead of a joke and wait by the door. What was left and whose it is are in the link and nowhere else: pointcast.xyz/leftbehind/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=s=>document.createElement(s),
 set=(s,t)=>$(s).textContent=t,hide=(s,b)=>$(s).hidden=!!b,
 C=$('#house'),D=$('#store'),P=$('#pickup'),F=$('#reel'),I=$('#status'),B=$('#link'),W=$('#what'),N=$('#owner'),Y=$('#day'),
 es=document.documentElement.lang.startsWith('es'),calm=matchMedia('(prefers-reduced-motion: reduce)'),
 {PI,abs,max,min,floor,round,sin,cos}=Math,seconds=14,now=()=>performance.now()/1000,
 unit=x=>max(0,min(x,1)),E=x=>unit(x)**2*(3-2*unit(x)),
 clean=s=>s.trim().replace(/\s+/gu,' '),iso=s=>'\u2068'+s+'\u2069',
 fill=(s,v)=>s.replace(/\{(\w+)\}/g,(_,k)=>v[k])
const items=[
 "paraguas",
 "cargador",
 "bufanda",
 "un guante",
 "el refractario",
 "lentes de sol",
 "audífonos",
 "un libro",
 "botella de agua",
 "cepillo de pelo",
 "una botita",
 "lo que sobró",
 "un abrigo",
 "celular en el congelador",
 "medio regalo",
 "un sombrero",
 "osito de peluche",
 "un calcetín",
 "lonchera",
 "cámara",
 "audífonos de diadema",
 "mochila",
 "un arete",
 "suéter",
 "carrito",
 "un reloj",
 "flores",
 "lata de galletas",
 "lentes",
 "keys",
 "billetera",
 "pasaporte",
 "medicina",
 "tarjeta bancaria",
 "celular",
 "dinosaurio",
 "bolsa de papel"
],
 aliases=[
 "umbrella brolly sombrilla paraguas",
 "charger cable cord plug adapter cargador cable enchufe adaptador",
 "scarf wrap bufanda chal pashmina",
 "glove gloves mitten mittens guante guantes manopla",
 "dish casserole lasagna lasagne platter pyrex pan fuente molde refractario lasaña bandeja",
 "sunglasses shades lentes de sol gafas de sol anteojos de sol",
 "earbuds earpods airpods earphones buds audifonos auriculares cascos",
 "book novel paperback libro novela cuento",
 "bottle flask thermos water bottle botella termo cantimplora agua",
 "hairbrush brush comb hair brush cepillo peine",
 "boot boots wellies wellington rainboot shoe botita bota botas zapato zapatito",
 "leftovers food tupperware container sobras comida tupper toper",
 "coat jacket raincoat parka abrigo chamarra chaqueta campera impermeable",
 "phone in the freezer frozen phone freezer congelador congeladora congelado celular en el congelador",
 "half a present present gift half regalo medio regalo mitad",
 "hat cap sunhat sombrero gorra gorro",
 "teddy bear toy stuffed animal plush oso osito peluche muñeco",
 "sock socks stocking calcetin calcetines media medias",
 "lunchbox lunch box lunch lonchera vianda fiambrera",
 "camera camara foto",
 "headphones headset over ear audifonos de diadema diadema",
 "backpack rucksack bag handbag purse mochila bolsa morral bolso cartera de mano",
 "earring earrings stud arete aretes pendiente aro aros",
 "jumper sweater cardigan hoodie sweatshirt sueter jersey sudadera buzo",
 "toy car truck car coche carrito camion cochecito autito",
 "watch wristwatch reloj",
 "bouquet flowers flower flores ramo flor",
 "cake tin cookie tin tin biscuits cookies lata galletas",
 "glasses specs spectacles eyeglasses gafas lentes anteojos",
 "keys key keyring llaves llave llavero",
 "wallet billfold billetera cartera monedero",
 "passport passports pasaporte pasaportes",
 "medicine medication pills meds tablets insulin inhaler medicina medicamentos medicamento pastillas insulina inhalador",
 "bank card credit card debit card tarjeta bancaria tarjeta de credito tarjeta de debito",
 "phone cellphone iphone smartphone mobile celular movil telefono",
 "dinosaur dino t rex dinosaurio",
 "paper bag bolsa de papel"
],
 mugLines=[
 "agarra la taza por el asa. entre ganchos se entienden.",
 "encontró un enchufe con vista.",
 "le dio dos vueltas a la taza para que no se enfríe el té.",
 "con una mano le basta para levantar la taza.",
 "ya conoce a los platos de las visitas.",
 "dice que el té se ve muy oscuro.",
 "uno toma azúcar. el otro no quiso declarar.",
 "marca la página con el hilo del té.",
 "se sirvió sin ayuda.",
 "se levanta antes que nadie para peinarse.",
 "le gusta que quede un charquito en el plato.",
 "la tapa tiene su propio platito.",
 "trajo galletas para todos. los dos bolsillos llenos.",
 "está junto a la puerta.",
 "media taza exacta. la medí.",
 "se quita el sombrero para tomar el té. no sé cómo.",
 "una cucharadita de azúcar y un abrazo larguísimo.",
 "pidió dos tazas. por si acaso.",
 "trajo su propio sándwich al desayuno.",
 "le tomó nueve fotos al vapor.",
 "dice que la cucharita hace mucho ruido.",
 "guardó una bolsita de té en el bolsillo de adelante.",
 "le gusta la cucharita que brilla. a mí también.",
 "las dos mangas alrededor de la taza. qué gusto.",
 "se estaciona en el portavasos.",
 "ahora tomamos el té a las cuatro en punto.",
 "eligieron la taza más alta. hay buena luz.",
 "cuando canta la tetera, le hace los coros.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "está junto a la puerta.",
 "usa un popote larguísimo. tiene los brazos cortos.",
 "pidió un portavasos. es de papel."
],
 sayings=[
 [
  "está bien. le tocó la silla. yo sigo de pie.",
  "está en la silla. se enderezó cuando llegó el correo.",
  "tiene las manos en el regazo. qué buenos modales.",
  "eligió la silla donde pega el sol.",
  "preguntó si la silla estaba ocupada. ahora sí."
 ],
 [
  "desayuna con nosotros. mantequilla hasta las esquinas.",
  "pasó la mermelada sin que se la pidieran.",
  "ya va por la segunda rebanada. la primera era de prueba.",
  "ya sabe de qué lado van las migas. del mío.",
  "me guardó la parte que cruje."
 ],
 [
  "se quedó con el mejor lado del sofá. dice que el libro era mejor.",
  "otra vez está viendo el pronóstico. le gusta la trama.",
  "ya sabe quién fue. no nos quiere decir.",
  "está viendo un programa de cocina. toma apuntes.",
  "me dejó espacio en el sofá para un ala."
 ],
 [
  "ya tiene su taza. bajamos la repisa.",
  "ya tiene taza. sabe de qué lado van las flores.",
  "ya sabe cómo nos gusta el té. hasta a mí."
 ],
 [
  "ya sale en la foto familiar. en primera fila, claro.",
  "tomamos otra foto. parpadeó.",
  "pidió una copia para ti.",
  "ya sale en la foto. la que se movió fui yo.",
  "logró que miráramos al mismo lado."
 ],
 [
  "ya firmó el contrato. incluye la silla.",
  "leyó todo el contrato. dos veces. yo firmé de testigo.",
  "pidió que lo del cuarto con sol quedara por escrito.",
  "ya firmó. la cláusula del pan tostado fue idea suya.",
  "ya tiene contrato. está tomando medidas para las cortinas."
 ]
]
// Only the item field gets a word check. Keep the name and pickup note out of it.
const norm=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}]/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim(),
 important=/\b(keys?|keyrings?|keychains?|llaves?|llaveros?|chaves?|passports?|pasaportes?|wallets?|billfolds?|purses?|monederos?|billeteras?|carteras?|tarjetas?|cards?|visa|mastercard|amex|id|identification|ine|dni|identificacion|licen[cs]e|licencia|credencial|medicines?|medications?|meds?|medicin\w*|medicamento\w*|remedios?|farmacos?|receta\w*|prescriptions?|pills?|tablets?|epi pens?|epi pluma|meds|insulinas?|antialergico\w*|antihistamin\w*|prescription\w*|inhalers?|antidepresivo\w*|antidepressant\w*|injections?|narcan|heart meds|metformin\w*|cpaps?|ecg|walker|wheelchair|andadera|silla de ruedas|hearing aids?|blood pressure|blood sugar|glucose|glucosa|retainers?|keyfobs?|keycards?|bankcards?|licencias?|identificaciones?|documentos?|visas?|documents?|tarjeton|dinero|efectivo|cash|epipens?|pastillas?|capsulas?|pildoras?|comprimidos?|dosis|inhal\w*|insulin\w*|epipen\w*|epinephrine|adrenalina|antibiotic\w*|anticonceptivo\w*|inyeccion\w*|painkillers?|paracetamol|ibuprofen\w*|aspirin\w*|tylenol|drops|gotas|phones?|cellphones?|iphones?|smartphones?|mobile|celular\w*|movil\w*|telefono\w*|glasses|eyeglasses|specs|spectacles|lentes|gafas|anteojos|contacts?|lentillas|audifono medico|hearing aids?|aparato auditivo|oxygen|oxigeno|cpap|muletas?|crutches|cane|baston|retainer|retenedor|dentures|protesis|formula|biberon|mamila|pacifier|chupon|chupete|blankie|urgent\w*|tonight|today|hoy|esta noche|necesit\w*|need\w*|essential\w*|esencial\w*)\b/,
 critical=k=>k===13||k>=28&&k<=34,
 essential=x=>critical(x[1])||x[1]===36&&(/약|دواء|nebuliz|nebulis/u.test(x[2].toLowerCase())||important.test(norm(x[2]).replace(/\b(lentes|gafas|anteojos) de sol\b/g,''))),
 urgent=x=>essential(x)||x[7]===1||x[1]===36&&x[7]!==0,
 words=items.map((s,i)=>norm(s)+' '+aliases[i]),
 exact=new Map(items.map((s,i)=>[norm(s),i]))
for(let [i,s] of Object.entries(aliases))if(![5,13,33,36].includes(+i))for(let v of s.split(' '))if(!exact.has(v))exact.set(v,+i)
for(let [k,list] of [[5,['lentes de sol','shades','lentes de sol','gafas de sol','anteojos de sol']],[13,['celular en el congelador','frozen phone','celular en el congelador','telefono en el congelador']],[33,['credit card','debit card','tarjeta bancaria','tarjeta bancaria','tarjeta de credito','tarjeta de debito']],[10,['a child s boot','child s boot','kids boot']],[14,['medio regalo','medio regalo']],[36,['bolsa de papel','bolsa de papel']],[20,['audifonos de diadema']],[9,['hair brush','cepillo de pelo']],[8,['botella de agua','botella de agua']],[4,['el refractario']],[3,['un guante']],[22,['un arete']],[17,['un calcetín']],[18,['lonchera']]])for(let s of list)exact.set(s,k)
// The two editions understand both sets of shelf labels.
;["umbrella~paraguas", "charger~cargador", "scarf~bufanda", "one glove~un guante", "the good dish~el refractario", "sunglasses~lentes de sol", "earbuds~audífonos", "a book~un libro", "water bottle~botella de agua", "hairbrush~cepillo de pelo", "a child’s boot~una botita", "leftovers~lo que sobró", "a coat~un abrigo", "phone in the freezer~celular en el congelador", "half a present~medio regalo", "a hat~un sombrero", "teddy bear~osito de peluche", "one sock~un calcetín", "lunch box~lonchera", "camera~cámara", "headphones~audífonos de diadema", "backpack~mochila", "one earring~un arete", "sweater~suéter", "toy car~carrito", "a watch~un reloj", "flowers~flores", "cake tin~lata de galletas", "glasses~lentes", "keys~llaves", "wallet~billetera", "passport~pasaporte", "medicine~medicina", "bank card~tarjeta bancaria", "phone~celular", "dinosaur~dinosaurio", "paper bag~bolsa de papel"].forEach((pair,i)=>pair.split("~").forEach(v=>exact.set(norm(v),i)))
for(let [key,i] of [['cartera',30],['purse',30],['medicinas',32],['usb',1],['power bank',1],['phone charger',1],['cargador de celular',1],['cargador de telefono',1],['usb cable',1],['cel phone',34],['key ring',29],['medicines',32],['medications',32],['medicamentos',32],['tarjeta',33],['tarjeta',33],['bota de lluvia',10],['mobile phone',34]])exact.set(key,i)
function find(s){
 let q=norm(s)
 if(!q)return []
 let direct=exact.get(q),a=words.map((w,i)=>[i,w.indexOf(q)]).filter(([i,j])=>i!==direct&&j>=0)
 return [...(direct===undefined?[]:[direct]),...a.sort((a,b)=>a[1]-b[1]).map(a=>a[0])]
}
// Midnight is local. Count calendar squares, even when one of them has 23 hours.
const pad=n=>String(n).padStart(2,'0'),
 today=(d=new Date)=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),
 serial=s=>Date.parse(s+'T00:00Z')/86400000,
 dateOK=s=>typeof s==='string'&&/^(19|20|21)\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(serial(s))&&new Date(serial(s)*86400000).toISOString().slice(0,10)===s,
 age=(x,date)=>max(0,serial(date)-serial(x[4]))
function anniversary(x,months){
 let [y,m,d]=x[4].split('-').map(Number)
 let target=m-1+months,last=new Date(Date.UTC(y,target+1,0)).getUTCDate()
 return Date.UTC(y,target,min(d,last))/86400000-serial(x[4])
}
function period(x,date){
 if(urgent(x))return 0
 let n=age(x,date)
 return n>=anniversary(x,1)?5:n>=14?4:n>=7?3:n>=3?2:n>=1?1:0
}
const word=(s,n)=>typeof s==='string'&&s.length<=380&&s===clean(s)&&G.letters(s).length<=n&&
 !/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s)&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s),
 optional=(s,n)=>s===''||word(s,n),
 demo=[1,0,'','','2026-12-24',0,''],
 name=x=>x[2]||items[x[1]],tag=x=>[x[3],name(x)].filter(Boolean).map(iso).join(' · '),
 replies=['','voy por eso','por correo','quédatelo, está más feliz','eso no es mío'],
 endings=['','ya está haciendo la maleta. casi toda la maleta es el asa.','está ensayando cómo ser un paquete.','fue a contárselo al sofá.','la urraca mira al techo.'],
 stages=['en la silla junto a la puerta, con las manos en el regazo.','desayunando pan tostado en la mesa de la cocina.','viendo la tele desde el mejor lado del sofá.','en el desayuno, con su propia taza.','en una foto familiar enmarcada.','firmando un contrato de alquiler. la urraca es testigo.'],
 urgentLine='nos ponemos de acuerdo para devolvértelo.',
 keeper='una urraca con chaleco verde monta guardia.'
const plausible=s=>dateOK(s)&&serial(s)<=serial(today())+2
function valid(x){
 return Array.isArray(x)&&x[0]===1&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<=36&&
 (x.length===7||((x[7]===0||x[7]===1)&&(x.length===8||x.length===9&&x[5]===1&&plausible(x[8])&&serial(x[8])+2>=serial(x[4]))))&&
 (x[1]===36?word(x[2],36):x[2]==='')&&optional(x[3],24)&&plausible(x[4])&&
 Number.isInteger(x[5])&&x[5]>=0&&x[5]<=4&&(x[5]===1?word(x[6],40):x[6]==='')&&G.write(x).length<=4000
}
function caption(x,s,n){
 let k=x[1],r=x[5]
 if(r){
  let reply=r===3&&urgent(x)?'te lo puedes quedar':replies[r]
  let written=x[8]?fill('mensaje del {date}',{date:stamp(x[8])}):''
  return [reply,written,x[6]?iso(x[6]):'',urgent(x)||written?'':endings[r]].filter(Boolean).join('\n')
 }
 if(urgent(x))return urgentLine
 if(s===3&&(n-7)%4===0)return mugLines[k]
 if(s===5&&n===anniversary(x,12))return 'hoy cumple un año. le pusimos una velita al pan tostado.'
 let a=sayings[s],start=s===5?anniversary(x,1):[0,1,3,7,14][s]
 return a[(k+max(0,n-start))%a.length]
}
const ink='#172b41',blue='#23659b',sea='#157569',mint='#71bfaa',red='#c33526',hot='#f15b35',
 wine='#802e32',gold='#ffba37',butter='#ffe59a',ivory='#fff8dc',white='#fffdf3',rose='#e78072',
 cocoa='#8b402a',oak='#c77740',green='#537737',sky='#9ad0d0',shadow='#54233243'
let c
function at(x=0,y=0,r=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,h)}
function pop(){c.restore()}
function rect(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)c.fillRect(x,y,w,h)
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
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
function rim(f,d,w=3){path(ink,d,w*2);path(f,d)}
function block(f,x,y,w,h,r=7){rect(ink,x-3,y-3,w+6,h+6,r+2);rect(f,x,y,w,h,r)}
function flower(x,y,z=1,f=white){
 at(x,y,0,z)
 for(let i=0;i<6;i++){c.rotate(PI/3);oval(f,0,-7,4.2,6)}
 oval(f===gold?red:gold,0,0,4.5);pop()
}
function heart(x,y,z=1,f=red){at(x,y,0,z);path(f,'0 10C-24 -5 -8 -15 0 -6C9 -15 22 -5 0 10');pop()}
function cable(d,f=ivory,w=6){path(ink,d,w+5);path(f,d,w)}
function lid(y,w,f=red){
 block(f,-w,y,2*w,14,4)
 for(let i=-w+5;i<w;i+=7)rect(shadow,i,y+2,3,10)
}
function buckle(x,y){rect(cocoa,x-7,y-16,14,34);rect(gold,x-9,y-5,18,15,2);rect(cocoa,x-6,y-2,12,9);rect(gold,x-1,y-4,3,10)}
function caseBox(x,y,z){
 at(x,y,0,z);path(ink,'-22 -36V-50Q-22 -59 -11 -59H14Q23 -59 23 -48V-36',9)
 block(oak,-66,-38,132,76,12);rect('#e49e52',-63,-36,126,34,9)
 for(let i of [-43,43]){rect(cocoa,i-7,-38,14,76);buckle(i,1)}
 rect(ivory,-20,-15,40,27);heart(0,-2,.83);pop()
}
// The shelf and the story share a drawing. Coordinates are measured from the lap.
function object(k,tag=''){
 switch(k){
 case 0:
  cable('0 -92V45Q0 71 -20 70Q-39 68 -39 49',gold,9)
  rim(red,'-88 -5Q-74 -77 0 -82Q73 -78 88 -5Q64 -23 43 -5Q0 -20 -42 -5Q-66 -24 -88 -5')
  path(hot,'-43 -8Q-39 -69 0 -81Q35 -69 43 -8Q0 -22 -43 -8')
  path(wine,'-43 -6Q-40 -60 -4 -80M43 -6Q42 -53 4 -80',2)
  path(butter,'-76 -26Q-67 -50 -42 -62',4)
  for(let i of [-1,1])flower(i*58,-32,.7)
  break
 case 1:
  cable('-5 34C-5 91 92 79 68 23L47 -29Q35 -64 66 -57')
  block(white,59,-65,23,17,3);rect(ink,82,-62,10,11)
  for(let i of [-16,16])block('#97b3be',i-4,-71,8,30,2)
  block(white,-39,-44,78,88,13);rect('#b1cfca',-36,24,72,17,8);rect(ink,-15,29,30,7,4)
  path(gold,'2 -39L-9 -24H0L-4 -15L10 -30H3L9 -39')
  break
 case 2:case 17:
  if(k===17){
   rim(sea,'-34 -70H38V26Q39 65 -1 65H-48C-85 65 -78 18 -36 16Z')
   path(gold,'-52 22Q-37 42 -44 62Q-92 54 -52 22M35 17Q5 20 18 57Q37 52 35 17')
   block(red,-39,-75,81,20,5);heart(0,25,1,ivory)
  }else{
   for(let i of [-26,24]){
    for(let j=-18;j<=18;j+=7)rect(wine,i+j,45+i/3,4,21)
    block(red,i-22,0,44,51+i/3,4);rect(gold,i-22,25+i/3,44,8)
   }
   for(let j of [-60,-32,-4]){
    block(j===-32?hot:red,-59,j,118,33,14)
    for(let i of [-42,39])rect(ivory,i,j+1,6,31)
   }
  }
  break
 case 3:
  rim(red,'-41 43Q-43 19 -64 -4C-80 -29 -56 -37 -39 -17L-43 -53C-45 -81 -23 -87 -20 -59L-17 -33L-17 -73C-16 -95 7 -94 6 -71L6 -35L13 -68C18 -89 39 -80 34 -58L29 -25L40 -48C51 -64 67 -52 58 -31L36 43Z')
  block(wine,-44,39,83,25,4)
  for(let i=-37;i<=35;i+=8)rect(rose,i,41,3,20)
  path(butter,'-33 24l9 7 9 -7 9 7 9 -7 9 7 9 -7 9 7',3);break
 case 4:case 11:case 18:
  if(k===18){cable('-28 -41V-63H29V-41',red,7);block(gold,-66,-42,132,97,12);rect(hot,-66,-41,132,29,9);buckle(0,-24);flower(0,32,1)}
  else if(k===4){
   for(let i of [-1,1]){at(0,0,0,i,1);cable('64 2Q114 0 77 26L62 29',ivory,8);pop()}
   rim(ivory,'-79 -6H79L64 48H-64Z');oval(ink,0,-7,81,25);oval(white,0,-8,78,22)
   oval('#ecdba7',0,-8,62,15);oval(ivory,0,-5,57,12)
   for(let i of [-47,47])flower(i,22,.92,blue)
   rect(blue,-63,38,126,5)
  }else{
   block('#afdbcc',-65,-28,130,85,13)
   for(let i=-50;i<=50;i+=19){oval(i%3?hot:green,i,29,12,18,.3);oval(gold,i,39,13,9)}
   rect('#fff8dc75',-64,-16,128,70,10);lid(-39,71,sea);rect(white,-52,-16,6,54,3)
  }
  break
 case 5:case 28:
  cable('-75 -13Q-56 -42 -29 -14M75 -13Q56 -42 29 -14M-11 -1Q0 -9 11 -1',k===5?red:gold,7)
  for(let i of [-1,1]){
   at(39*i,1,.09*i)
   oval(ink,0,0,39,36);oval(k===5?hot:gold,0,0,36,33);oval(k===5?ink:'#cfedeb',0,0,30,27)
   path('#ffffff75','-24 -6L-10 -22M-22 7L2 -21',4);pop()
  }
  break
 case 6:case 20:
  if(k===6){
   for(let i of [-1,1]){
    at(0,0,0,i,1);block(white,17,-48,20,69,8);oval(ink,28,-45,27);oval(white,28,-45,24);oval(ink,36,-46,10,15);pop()
   }
   block(white,-56,-13,112,73,23);rect('#b0c9cc',-55,-6,110,14,5);oval(sea,0,44,4)
  }else{
   cable('-57 19C-81 -108 81 -108 57 19',red,16)
   for(let i of [-1,1]){at(0,0,0,i,1);block(blue,29,-21,43,78,18);block(ink,26,-21,15,77);rect(sky,57,-6,7,36,3);pop()}
  }
  break
 case 7:case 31:
  block(k===7?sea:wine,-51,-71,102,142,6)
  rect(k===7?darkBlue:'#5c2138',-48,-70,13,139);rect(gold,-29,-60,70,117);rect(k===7?sea:wine,-26,-57,64,111)
  if(k===7){rect(ivory,-47,57,97,11,3);path(red,'13 58V82L23 72L33 82V58');flower(5,-34,1)}
  else{oval(gold,4,-27,17);oval(wine,4,-27,13);path(gold,'-10 -27H18M4 -41Q-9 -25 4 -13Q16 -26 4 -41',2);rect(gold,-11,36,30,6)}
  break
 case 8:case 32:
  block(k===8?sea:cocoa,-37,-50,74,119,16)
  block(k===8?mint:oak,-23,-67,46,22)
  lid(-78,29,k===8?gold:ivory)
  rect(k===8?mint:ivory,-36,-22,72,66);rect('#ffffff73',-29,-42,7,88,4)
  if(k===8)flower(0,25,1.12)
  else{rect(red,-5,14,10,25);rect(red,-13,22,26,9)}
  break
 case 9:
  block(oak,-13,7,26,67,12);oval(ink,0,-26,50,62);oval(hot,0,-26,47,59);oval(wine,0,-28,40,49)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<=6&&j<=1){rect(ink,i*13-2,-36+j*15,4,12);oval(butter,i*13,-38+j*15,4)}
  oval(ink,0,62,5);break
 case 10:
  rim(gold,'-52 -61H20V5Q75 -3 76 48H-52Z')
  block(hot,-54,43,133,19,6);block(hot,-57,-68,82,20,5)
  for(let j=-48;j<77;j+=14)rect(ink,j,57,8,8,2)
  flower(-30,22,.9,red);path(ivory,'-40 -37V3M44 16Q57 19 60 30',5);break
 case 12:case 23:
  rim(k===12?blue:red,'-23 -65L-65 -44L-90 28L-58 39L-44 9V65H44V9L58 39L90 28L65 -44L23 -65Z')
  if(k===12){
   path(sky,'-22 -65L-42 -35H-21L-29 -25L0 -5L32 -26L22 -35H42L22 -65Z')
   path(ink,'-20 -65H21L0 -19Z');for(let j of [18,36,54])oval(gold,0,j,5)
   for(let i of [-1,1])rect(darkBlue,i*31-12,25,24,7)
  }else{
   for(let j of [-36,26])for(let i=-41;i<41;i+=14)path(ivory,i+' '+j+'l6 7 6 -7',4)
   rect(wine,-44,48,88,15)
  }
  oval(ink,0,-62,24,10);break
 case 13:case 34:
  if(k===13){
   block('#d5eeec',-58,-86,116,163,13);block(blue,-50,-78,100,149,8)
   rim('#bed7df','57 -80L95 -59V79L57 70Z')
   path(white,'65 -65L86 -54V64L65 55Z');rect('#9ec4cc',65,-8,20,7);rect('#9ec4cc',65,34,20,7)
  }
  block(ink,-38,-74,76,147,13);rect(k===13?sky:mint,-33,-68,66,125,9)
  rect(ink,-16,-69,32,9,4);oval(ivory,0,65,4)
  if(k===13){
   path(white,'-40 -69Q-31 -94 4 -77Q38 -89 41 -64L36 -22L29 -54L17 -39L10 -57L-8 -49L-28 -56L-37 -34Z')
   for(let i of [-23,16]){at(i,31,0,.75);for(let j=0;j<3;j++){c.rotate(PI/3);path(white,'-13 0H13',3)}pop()}
   for(let i of [-48,48])block('#cef1ef',i-18,38,36,33,7)
  }else for(let i=-1;i<=1;i++)rect([gold,red,blue][i+1],i*20-7,31,14,14,4)
  break
 case 14:
  rim(hot,'-50 -39H47L36 -21L54 -12L35 4L55 11L40 31L50 56H-50Z')
  rect(gold,-30,-42,16,97);rect(gold,-48,24,89,13)
  block(red,-56,-58,106,23,2);path(gold,'-21 -58C-97 -89 -24 -105 -21 -58Q-2 -108 17 -80Q26 -62 -21 -58',9);break
 case 15:
  rim(oak,'-56 7Q-46 -80 0 -61Q49 -80 56 7Z')
  rect(red,-52,-11,104,25);oval(ink,0,16,84,23);oval('#f5ae49',0,15,81,20);flower(39,-7,1.2);break
 case 16:
  for(let i of [-1,1]){oval(ink,i*38,-53,23);oval(oak,i*38,-53,20);oval(rose,i*38,-53,12);oval(oak,i*35,51,22,21)}
  oval(ink,0,31,45,43);oval(oak,0,31,42,40);oval(butter,0,42,29,25)
  oval(ink,0,-21,56,50);oval('#df9157',0,-22,53,47);oval(butter,0,-6,22,17);oval(ink,0,-13,8,5)
  path(red,'-26 17L0 25L26 17V41L0 32L-26 41Z');break
 case 19:
  block(ink,-23,-57,49,22);block(red,-72,-40,144,98,11)
  rect(ivory,-70,-35,140,22);rect(ink,35,-31,22,14)
  oval(ink,0,12,44);oval(sky,0,12,38);oval(darkBlue,0,12,32);oval(blue,0,12,24);oval(white,-14,0,6);break
 case 21:
  cable('-19 -51V-76H19V-51',gold)
  block(sea,-57,-62,114,132,24);block(mint,-58,13,116,53,12);block(blue,-60,-62,120,45,13)
  for(let i of [-34,34])buckle(i,-22)
  heart(0,38,1.2);break
 case 22:
  cable('3 -42C34 -84 -17 -107 -14 -59',gold,5)
  oval(ink,0,11,49,62);oval(gold,0,11,45,58);oval(ink,0,11,32,45);oval(mint,0,11,29,42)
  for(let i=0;i<12;i++)oval(white,39*sin(i*PI/6),11+51*cos(i*PI/6),4)
  break
 case 24:
  rim(hot,'-79 44V4Q-79 -8 -52 -10L-25 -43H22L52 -6Q80 -4 81 17V44Z')
  path(sky,'-41 -10L-22 -36H-4V-10ZM4 -36H19L39 -10H4Z')
  for(let i of [-51,51]){oval(ink,i,42,22);oval(gold,i,42,11)}
  oval(ivory,71,12,7);break
 case 25:
  block(cocoa,-24,-80,48,155);for(let j of [-62,61])oval(ink,0,j,4)
  oval(ink,0,0,51);oval(gold,0,0,48);oval(ivory,0,0,41)
  for(let i=0;i<12;i++)oval(ink,35*cos(i*PI/6),35*sin(i*PI/6),2)
  path(ink,'-17 -24L0 -6L22 -21',4);break
 case 26:
  for(let i=-2;i<3;i++){at(0,47,i*.26);path(green,'0 21V-105',7);flower(0,-105,2.3,[gold,rose,red,ivory,hot][i+2]);pop()}
  rim('#e9aa60','-61 -38L0 62L60 -38L9 -11Z');rect(red,-25,20,50,11);break
 case 27:
  block(blue,-70,-35,140,91,9);lid(-43,76,red);rect(gold,-69,42,138,6)
  for(let i of [-49,-25,0,25,49])flower(i,25,.85)
  break
 case 29:
  oval(ink,-13,-34,44);oval(gold,-13,-34,40);oval(ink,-13,-34,31);oval(white,-13,-34,28)
  for(let i of [-1,1]){at(-12+i*22,-12,-i*.35);block(i>0?gold:sky,-10,-11,20,83,4);rect(ink,6,35,16,27);rect(i>0?gold:sky,4,38,15,21);oval(ink,0,-1,5);pop()}
  break
 case 30:case 33:
  if(k===30){at(-6,-33,-.2);block(sea,-48,-20,96,36);pop()}
  block(k===30?cocoa:blue,-70,-40,140,97,10)
  if(k===30){at();c.setLineDash([4,6]);path(butter,'-62 -31H62V47H-62Z',2);pop();block(oak,27,-7,45,30);oval(gold,44,7,7)}
  else{rect(gold,-55,-27,29,24,4);rect(sky,-54,31,69,7);oval(hot,32,33,13);oval(gold,47,33,13)}
  break
 case 35:
  for(let i=0;i<7;i++)oval(hot,24-i*15,-72+i*17,12,16)
  rim(mint,'-80 26Q-24 34 -13 -34Q-7 -89 39 -75Q71 -72 72 -33Q70 -7 21 -17Q54 45 8 60Q-51 67 -80 26')
  oval(butter,5,28,23,28);oval(ink,58,-40,3);path(sea,'31 -29Q49 -21 68 -30',3)
  for(let i=-2;i<1;i++)oval(sea,i*13,5-i*12,5)
  break
 default:
  cable('-35 -44Q-36 -103 0 -89Q34 -98 35 -49',cocoa)
  rim('#dd9853','-61 -57H61L67 67H-67Z');path('#9b542b','39 -57L61 -57L67 67L39 56Z')
  path(cocoa,'-59 -46H40M-65 57H39',2)
  at(-3,22,-.06);rect(ivory,-56,-23,112,51,4);typeset(tag||items[36],0,2,103,46,15,ink);pop()
 }
}
const darkBlue='#173d61'
// Each entry puts the eyes, hip and sleeve on the actual object.
const fit=[
 [-42,54,5],[0,44,38],[-16,54,54],[1,60,40],[20,45,70],[1,29,69],[21,55,53],[0,66,48],
 [-2,65,35],[0,64,19],[-16,60,38],[1,52,63],[-1,61,48],[0,73,53],[-6,52,41],[-27,28,49],
 [-29,65,46],[-9,58,35],[-1,50,63],[10,51,64],[-7,41,34],[-2,64,53],[6,63,43],[0,60,47],
 [13,50,73],[11,69,43],[-11,48,30],[-6,53,66],[0,30,69],[-33,50,23],[4,55,67],[6,68,48],
 [-1,65,35],[9,52,67],[1,66,35],[-51,55,35],[-34,64,56]]
function hand(x,y){oval(ink,x,y,9,9);oval(white,x,y-1,6,6)}
function eyes(x,y,g,t,gap=14,light=false){
 for(let j of [-1,1]){
  let a=x+j*gap
  if(t%5.7>5.51){path(ink,(a-5)+' '+y+'q5 3 10 0',3);continue}
  oval(ink,a,y,light?9:7,light?12:10);oval(white,a,y,light?7.5:6,light?10:8)
  oval(ink,a+g*2.6,y+.6,4.6,6.4);oval(white,a+g*2-1,y-2,1.5)
 }
}
function lift(t){return E((t-.55)/.92)-E((t-1.94)/.88)}
function guest(k,x,y,z,t,s,tag='',r=0){
 at(x,y,r,z)
 let [ey,h,w]=fit[k],g=s===2?-1:cos(t*1.6)>.7?-.55:.86,b=sin(3*t),f=k===10?-14:k===35?18:0
 for(let i of [-1,1]){
  let dx=20*i,dy=90+3*i*b
  path(ink,(k===0?-19:k===15?i*23:dx*.6)+' '+(k===0?68:h-17)+'Q'+dx+' '+h+' '+(dx+5*b)+' '+dy,5)
  oval(ink,dx+6*b+3,dy,13,6,-.19*i)
 }
 object(k,tag)
 eyes(f,ey,g,t,k===5||k===28?39:[0,4,5,8,10,15,19,26,27,29,32,34,35].includes(k)?11:15,true)
 for(let i of [-1,1]){
  let x=i*w,y=min(h-5,max(ey+13,h*.32)),u=i*8,v=h*.77+6
  if(s===2){u=i*84;v=h+6}
  if(s===1||s===3){u=i*(s===3?47:35);v=52-(s===3?19:25)*lift(t)}
  if(s===4){u=i*81;v=i===1?min(-28,ey)+sin(t*6)*10:h*.9}
  if(s===5||s===6){u=i*55;v=48+sin(t*7)*6}
  if(s===5&&i===1){u=(232+28*sin(t*4)-176-54)/1.1;v=73}
  if(s===6){u=(144+32*E((t-.3)/1.1)-176+23*i)/1.1;v=(29+83*E((t-.3)/1.1))/1.1}
  let d=x+' '+y+'Q'+(i*(w+40))+' '+(v+20)+' '+u+' '+v
  path(ivory,d,7);path(ink,d,4.6);hand(u,v)
 }
 pop()
}
function bird(x,y,z,t,up=0,lean=0){
 at(x,y,-.05*lean,z)
 oval(shadow,14,2,76,9)
 for(let i of [-1,1]){
  at(i*24,-1)
  path(ink,'2 -53L-4 -2M-22 3L-4 -2L8 3M-4 -2L-13 6',5);pop()
 }
 rim(darkBlue,'32 -113Q65 -36 147 -11Q113 -2 72 -21L112 -1Q37 -5 2 -64')
 path(blue,'43 -81Q85 -23 130 -15Q66 -15 43 -81')
 at(0,-95,-lean*.08)
 oval(ink,0,0,70,76,-.21)
 oval(white,-7,8,59,65,-.19)
 path('#b9dcd3','-53 42Q-4 79 32 27L42 49Q1 95 -53 42')
 rim(sea,'-57 -29Q-48 -52 -19 -58Q35 -65 54 -25L27 43L-18 57L-57 32Z')
 path(ivory,'-46 -49L-7 -10L7 -49')
 path(mint,'-53 -51L-7 -10L-41 -18L-34 -26L-58 -33M13 -53L-7 -10L28 -21L20 -28L38 -36')
 for(let i of [0,17,34])oval(gold,-12-i*.07,i,4)
 path(ink,'17 -41Q76 -59 79 48L89 66Q16 64 8 12Z')
 path(white,'22 -33Q54 -39 65 4Q29 23 17 3Z')
 path(blue,'16 10Q51 28 66 0L74 39Q43 43 16 10')
 path('#60b4be','30 29L70 52L54 50L75 61Q38 53 30 29')
 path(wine,'-47 -45Q-41 -19 -9 5',3);oval(gold,-9,9,7);oval(sea,-9,9,3);path(gold,'-9 16v14h-6m6 -5h-6',4)
 at(-19,-87,-.035+.034*sin(t*2)+up*.8)
 path(ink,'-57 15Q-77 10 -121 24Q-93 -5 -54 -9')
 path('#587182','-61 -6Q-90 2 -113 20L-56 3')
 path(gold,'-110 21Q-86 12 -54 12',1.7)
 oval(ink,0,0,68,66)
 path(darkBlue,'-48 -40Q-3 -86 47 -41Q6 -63 -48 -40')
 path(ink,'12 -54Q51 -77 63 -64L45 -56L68 -53L43 -39')
 path(white,'-11 9Q29 -4 53 -25Q75 31 23 54Q-4 52 -11 9')
 oval('#fff5d5',-21,-7,23,25)
 if(t%6.6>6.4)path(ink,'-35 -4q14 7 26 0',4)
 else{oval(ink,-28,-6-up*8,12,15);oval(white,-33,-12-up*8,4)}
 path(gold,'-45 -32Q-35 -43 -16 -39',3)
 oval(gold,-25,6,26);oval(ink,-25,6,23);oval('#c3e5e5',-25,6,20)
 oval(ivory,-25,3,20,19);oval(ink,-32,1-up*7,10,t%6.6>6.4?1:12);oval(white,-35,-4-up*7,3)
 path(gold,'0 7L43 -3',3);oval(rose,7,18,8,4,.17)
 pop()
 path(red,'-39 -53Q-78 -82 -64 -39Q-57 -25 -38 -44Q-6 -18 -4 -49Q2 -78 -39 -53')
 oval(gold,-37,-49,7)
 pop();pop()
}
function wood(x,y,w,h){
 rect(cocoa,x,y,w,h);rect(oak,x+2,y+1,w-4,h-5)
 for(let j=0;j<w/33;j++)rect(j%2?'#fdd88563':'#8130235c',x+(j*53)%(w-27),y+2+j*11%(h-7),24,2)
}
function room(s){
 rect(wash(0,340,s===2?'#294466':'#f5ddab',s===2?'#68455b':'#edaf76'),0,0,560,400)
 for(let i=0;i<17;i++)for(let j=0;j<6;j++){
  let x=i*36+18*(j%2),y=j*54+12,f=s===2?'#c095925e':'#c96c4054'
  oval(f,x,y,4,8);oval(f,x-5,y+7,2,5,-.6);oval(f,x+5,y+7,2,5,.6)
 }
 rect(s===2?'#254653':sea,0,217,560,137)
 for(let x=0;x<560;x+=28)rect('#17344950',x,216,4,117)
 wood(0,208,560,16);wood(0,315,560,85)
 for(let x=-300;x<800;x+=103)path(cocoa,(280+(x-280)*.7)+' 315L'+x+' 400',2)
 for(let y of [337,368])rect(cocoa,0,y,560,2)
}
function windowPane(x,y,w,h){
 rect(ivory,x-11,y-10,w+22,h+21)
 rect(wash(y,h,'#6dbcd4','#fff1b4'),x,y,w,h)
 at(x,y);c.beginPath();c.rect(0,0,w,h);c.clip()
 oval('#fff1ba',w*.35,h*.28,24)
 for(let i=0;i<6;i++){
  let X=i*47-22,Y=h*.7+14*cos(9*i)
  rect([butter,rose,ivory][i%3],X,Y,48,100)
  path(wine,X+' '+Y+'l23 -25 25 25')
  rect(blue,X+10,Y+9,7,17);rect(blue,X+27,Y+9,7,17)
 }
 for(let i of [0,1,2])oval(green,w-12-i*14,h-17,12,34+i*16)
 rect(ivory,w/2-4,0,8,h);rect(ivory,0,h*.4,w,6);pop()
 wood(x-16,y+h+5,w+32,15)
}
function plant(x,y,z){
 at(x,y,0,z)
 for(let i=-3;i<=3;i++){
  at(0,0,.36*i)
  oval(i%2?green:sea,0,-40,12,36);path('#b2b94a','0 0V-57',2)
  if(i%2)flower(0,-70,.9,hot);pop()
 }
 path(cocoa,'-32 0H32L23 46H-23Z');rect(hot,-36,0,72,12,4);rect(rose,-21,22,42,8);pop()
}
function table(){
 wood(-8,287,585,120)
 rect(ivory,0,289,560,111)
 for(let j=0;j<15;j++)rect('#d44c373f',j*40,289,17,111)
 for(let j=0;j<5;j++)rect('#d44c373f',0,290+j*27,560,10)
}
function cup(x,y,z,t,f=blue){
 at(x,y,0,z)
 oval(shadow,0,4,75,13);oval(teacup,0,-1,68,11);oval(ivory,0,-3,63,8)
 cable('36 -45C88 -64 73 -4 30 -15',ivory,8)
 rim(f,'-46 -55H46Q46 5 19 0H-21Q-46 -3 -46 -55')
 oval(ivory,0,-55,46,9);oval('#984928',0,-54,41,6)
 flower(0,-26,1.3)
 for(let i of [-15,8])path('#ffffffa8',i+' -66q'+(12*sin(4*t+i))+' -11 1 -24t0 -20',4)
 pop()
}
const teacup='#769b96'
function toast(x,y,z,r=0){
 at(x,y,r,z)
 rim(cocoa,'-32 34V-14C-58 -53 58 -53 32 -14V34Z')
 path('#f6b04b','-26 28V-16C-53 -45 50 -45 26 -16V28Z')
 for(let j=0;j<28;j++)oval(oak,-22+j*11%47,-23+j*27%48,1.6)
 at(2,-6,.22);rect('#fff5a9',-13,-9,26,19,4);pop();pop()
}
function door(k,str,t,r,plain){
 room(0)
 rect(darkBlue,311,-10,222,330);rect(sea,320,0,205,311)
 windowPane(349,11,145,104)
 for(let x of [335,433]){rect(darkBlue,x,143,75,149);rect(sea,x+5,149,66,144)}
 oval(ink,503,159,14);oval(gold,501,157,12);oval(butter,497,152,4)
 wood(0,37,280,27)
 for(let x of [31,124,224]){
  path(ink,x+' 48v29q-16 8 -15 -5',5);oval(gold,x,50,5)
 }
 plant(49,228,.94)
 oval(wine,238,347,237,49);oval(red,238,347,227,44);oval('#f69d4f',238,347,217,40);oval(wine,238,347,209,36)
 for(let i of [-1,1]){
  wood(179+i*94,88,18,217);oval(cocoa,188+i*94,88,13);oval(oak,186+i*94,85,10)
  wood(178+i*83,294,20,72)
 }
 for(let i=-2;i<=2;i++)wood(179+i*28,129,17,154)
 wood(83,104,211,36);wood(76,275,224,28);rect('#743029',84,257,207,28,11)
 rect('#f39b38',84,251,207,29,12);rect(butter,90,264,194,4)
 bird(430,345,.94,plain?0:t,!plain&&r===4?E(t/1.2):0,.35)
 if(plain){
  if(k===13)k=34
  at(188,255-fit[k][1]*1.1,0,1.1);object(k,str);pop()
 }else guest(k,188,188,1.13,t,0,str)
}
function breakfast(k,str,t,mug){
 room(1);windowPane(27,6,235,138);plant(240,125,.65)
 wood(313,87,247,15)
 for(let x of [348,413,479,544]){at(x,84,0,.4);object(x===413?27:8);pop()}
 bird(445,349,1,t,0,.5)
 guest(k,218,218,1.25,t,mug?3:1,str)
 table()
 oval(shadow,219,342,99,23);oval(blue,219,336,93,21);oval(ivory,219,334,89,18);oval('#e7ceb1',220,330,70,11)
 if(mug)cup(223,334-24*lift(t),1.19,t,red)
 else{toast(219,286-31*lift(t),1.22,-.13+.055*sin(4*t));cup(92,326,.77,t,sea)}
 toast(399,333,.86,.17);cup(498,308,.64,t)
 if(mug)toast(69,348,.89,.13)
 // Little enamel kettle on the windowsill.
 at(78,117,0,.72)
 path(ink,'-32 -28C-48 -114 53 -112 32 -32',9)
 rim(red,'-34 19Q-46 12 -38 -16L-67 -49L-53 -50L-29 -33Q-17 -56 15 -50Q54 -28 39 19Z')
 oval(wine,1,-50,24,7);oval(gold,2,-59,8);flower(3,-10,1.1)
 path('#ffffffd4','-61 -58q'+(14*cos(t*5))+' -13 0 -28t1 -23',5)
 pop()
 for(let j=0;j<13;j++)oval(cocoa,113+j*173%240,348+j*19%34,3,1.7)
 at(317,359,-.4+sin(17*t)*.08*(mug?1:E(t-1.4)));path(ink,'0 0H89',8);path('#e8e3cf','0 -1H89',5);oval(ink,0,0,20,10);oval(white,0,-2,18,8);oval('#9bafb1',1,-3,13,5);pop()
}
function couch(k,str,t,stay){
 room(2)
 rect(cocoa,216,16,121,86);rect(gold,221,21,111,76);rect(blue,225,25,103,68);oval(butter,252,47,13)
 path(sea,'225 87L263 51L302 83L328 60V93H225Z')
 path(gold,'470 40V305',8);path('#ffd877','422 79L445 16H494L522 79');oval(ivory,472,79,49,7)
 for(let x of [115,475])block(cocoa,x,301,25,54)
 block(wine,101,121,406,178,53)
 for(let x of [109,304]){rect('#be4840',x,130,194,136,33);rect(hot,x+10,138,171,81,29)}
 block(red,65,238,476,78,27)
 for(let x of [74,480])block(wine,x,217,52,95,23)
 rect(rose,136,286,329,3)
 at(446,208,.32);block(gold,-62,-53,124,106,23);for(let x of [-40,0,40])for(let y of [-35,0,35])flower(x,y,1);pop()
 bird(400,303,.71,t,0,.45)
 guest(k,227,184,1.18,t,2,str,-.1)
 if(stay){
  at(232,91+18*(1-E(t)),.08,E(t/1.4));heart(0,0,2,ivory);heart(0,0,1.4,red);pop()
  for(let j=0;j<2;j++)heart(108+45*j,174+16*sin(t*3+j),1.2*E(t/1.6),gold)
 }else{
  at(296,256,.16);block(ink,-39,-13,78,26,5);for(let x=-28;x<=30;x+=11)oval(x<0?gold:white,x,0,3);pop()
  path(ink,'5 139L56 255L146 117',6);oval(ivory,145,116,6)
  block('#543547',-35,233,190,154,17);rect(ink,-10,247,151,122,13)
  for(let i=0;i<9;i++)rect('#4c5662',9+13*i,273,6,49,3)
  path('rgba(151,229,255,'+(.11+.03*sin(t*8))+')','156 243L373 65V354L156 370')
 }
}
function family(k,str,t){
 room(4);at(280,200,-.045+.05*cos(t*4)*max(0,1-t/2))
 rect('#30122f55',-240,-167,511,365);block(cocoa,-253,-181,506,362,4)
 rect(gold,-245,-173,490,346);rect(ivory,-239,-167,478,334);rect('#91ccc3',-218,-148,436,294)
 at();c.beginPath();c.rect(-218,-148,436,294);c.clip()
 oval(butter,-138,-96,65);oval(green,0,158,320,173)
 bird(90,105,1.05,t);bird(-135,126,.66,t);bird(166,137,.48,t)
 guest(k,-31,34,1.12,t,4,str)
 pop()
 rect(wine,-70,150,140,13);heart(0,156,.84,butter)
 pop()
}
function office(k,str,t,r){
 room(5);windowPane(18,5,189,111);wood(270,73,303,18)
 for(let i=0;i<10;i++)rect([sea,wine,gold][i%3],284+i*26,6+i*17%23,23,66-i*17%23)
 bird(426,336,.93,t,0,.91)
 guest(k,176,194,1.1,t,r?6:5,str)
 table()
 let u=E((t-.3)/1.1)
 if(!r){
  at(195,328,-.13)
  rect(shadow,-134,-45,280,108);rect(white,-140,-53,280,108)
  write(lease,-76,-30,26,111,ink,true)
  for(let i=0;i<4;i++)rect(oak,-105,-10+12*i,i===3?74:194,2)
  path(blue,'12 32q18 -35 16 0l20 -21q-9 29 21 12',4)
  oval(red,98,18,23);heart(98,18,1.4,butter)
  pop()
  at(232+28*sin(t*4),350,-.65);path(ink,'0 0V-122',10);path(gold,'0 -57V-95',13);hand(0,-91);pop()
 }else if(r===1){
  caseBox(184,336,.68)
  at(144+32*u,223+83*u,.4);rect(blue,-26,-11,52,22,7);rect(ivory,-11,-11,8,22);pop()
  at(363,333,.15);rect(ivory,-54,-33,108,66);heart(0,0,1.65);pop()
 }else{
  block('#d49249',75,295,218,80,3);rect(butter,75,299,218,7)
  rect(ivory,162,296,13,79)
  at(166,295,-.6*(1-u));path(red,'0 0C-70 -66 -83 2 0 0C61 -66 87 -9 0 0',7);pop()
  at(360,341,.25);rect(white,-40,-29,80,58);rect(red,7,-24,25,30);heart(20,-9,.71,ivory);pop()
 }
 cup(463,323,.73,t,sea)
}
function scene(x,s,t){
 let k=x[1],r=x[5],str=x[2]
 at();c.beginPath();c.rect(0,0,560,400);c.clip()
 if(urgent(x)||r===4||!r&&!s)door(k,str,t,r,urgent(x))
 else if(r===3||!r&&s===2)couch(k,str,t,r===3)
 else if(r||s===5)office(k,str,t,r)
 else if(s===4)family(k,str,t)
 else breakfast(k,str,t,s===3)
 grain(560,400);pop()
}
// Postcards. The day on a still is the reader’s day. A film has its own calendar.
const title='dejaste esto aquí.',days=['primer día','segundo día','cuarto día','una semana'],lease='contrato'
function lettering(x,s,n){
 let lines=caption(x,s,n).split('\n')
 for(let [i,l] of lines.entries())typeset(l,280,529+(i+.5)*158/lines.length,494,150/lines.length,lines.length>1?29:36,ivory,true)
}
function card(g,x,s,n,t,label){
 start(g,560,700);rect(ink,0,0,560,700)
 write(label,280,37,43,508,butter,true,700)
 typeset(tag(x),280,90,509,60,25,white)
 for(let y of [123,528])rect(gold,0,y,560,4)
 at(0,127);scene(x,s,t);pop()
 lettering(x,s,n);end()
}
function photoFrame(g,x,date){
 card(g,x,period(x,date),age(x,date),2.2,x[5]?'una respuesta':'¿esto es tuyo?')
}
function poster(g){
 start(g,800,420)
 at(-28,-100,0,1.55);room(1);pop()
 rect(ink,0,354,800,66)
 for(let i=0;i<20;i++)rect(blue,i*48,363,28,40)
 wood(0,351,800,15)
 at(386,178,-.049)
 path(ink,'-123 -90L0 -154L123 -90',5);oval(gold,0,-154,9)
 rect(ink,-184,-93,373,219);rect(cream,-190,-102,376,219)
 rect(red,-181,-93,358,201);rect(cream,-177,-89,350,193)
 write('¿esto',1,-33,73,247,wine,true,700)
 write('es tuyo?',0,48,79,328,wine,true,700);pop()
 bird(691,349,1.27,1.5,0,.2)
 guest(0,125,206,1.42,2,0,'',-.11)
 cup(343,372,1.28,1,sea);toast(516,355,.98,.19)
 grain(800,420);end()
}
const cream='#fff2c9'
function movie(g,t,x){
 if(g.canvas.width>g.canvas.height)return poster(g)
 let i=min(3,floor(max(0,t)/3.5)),n=[0,1,3,7][i]
 if(urgent(x))return card(g,x,0,0,0,'¿esto es tuyo?')
 card(g,x,i,n,t-i*3.5,days[i])
 let f=1-unit(abs(t-3.5*round(t/3.5))/.19)
 if(f&&t>.3&&t<13.7){startVeil(g,f)}
}
function startVeil(g,f){
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=f;g.fillStyle=ink
 g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()
}
// No recordings. A little resonant metal, steam and a muffled tune next door.
function track(x,ctx){
 let rate=ctx?.sampleRate||48000,n=rate*seconds,seed=1255,
 b=ctx?ctx.createBuffer(1,n,rate):new AudioBuffer({sampleRate:rate,length:n,numberOfChannels:1}),a=b.getChannelData(0)
 function sound(at,len,f,slide,vol,air=0,hit=false){
  let phase=0,q=0
  for(let i=0,j=round(at*rate);i<len*rate&&j<n;i++,j++){
   let u=i/(len*rate),t=i/rate
   seed=Math.imul(1664525,seed)+1013904223>>>0;q+=.14*(seed/2147483648-1-q)
   phase+=2*PI*(f+slide*u+f*.006*sin(28*t))/rate
   let env=hit?min(t*700,1)*Math.exp(-6*u):sin(PI*u)**1.5
   a[j]+=vol*env*((1-air)*(sin(phase)+.22*sin(2*phase))+air*q)
  }
 }
 for(let i=0;i<4;i++)sound(i*3.5,3.5,0,0,.049,1)
 for(let t of [.63,1.8]){sound(t,.39,490,-161,.092,.5,true);sound(t+.06,.18,173,-20,.065,.1,true)}
 if(urgent(x))return b
 sound(3.6,2.85,921,283,.18,.79);sound(3.67,2.83,1836,575,.017)
 for(let t of [5.87,6.19,6.46,11,11.47,11.85,12.14,13.13]){
  sound(t,.61,1489,4,.092,.04,true);sound(t,.36,3199,-27,.035,0,true);sound(t,.13,640,0,.135,.6,true)
 }
 for(let [i,k] of [196,247,294,330,247,220,196,165].entries()){
  sound(7.13+i*.39,.49,k,0,.052,.3);sound(7.11+i*.39,.22,k/2,-5,.06,.46,true)
 }
 sound(10.6,2.6,410,214,.19,.94);sound(13.25,.65,307,-92,.08,.5)
 return b
}
// Nothing is saved between visits. A reply is another link.
let data,source,here,date,selected,bag=false,away=false,job,file,photo,url,
 elapsed=0,raf,last,ac,muted=true,midnight,making=false
const base=location.origin+'/es/leftbehind/you/#',
 picture='foto de hoy',video='en video',soundButton=$('#sound')
function paint(){
 if(job||away||!data)return
 start(C.getContext('2d'),560,400)
 scene(data,period(data,date),calm.matches?2.2:elapsed)
 end()
}
function tick(){
 if(job||away||!data)return
 let t=now();elapsed+=min(.16,t-last);last=t;paint()
 if(elapsed<5.4&&!calm.matches&&!urgent(data))raf=requestAnimationFrame(tick)
}
function restart(){
 cancelAnimationFrame(raf);last=now();elapsed=0;tick()
}
function forget(){
 I.replaceChildren();B.hidden=true;B.value='';file=null
 F.textContent=video;clearPicture()
}
function clearPicture(){
 photo=null;set('#save',picture)
 if(url)URL.revokeObjectURL(url)
 url=null;hide('#photo',true);$('#photo').removeAttribute('src')
}
const stamp=s=>new Date(s+'T12:00Z').toLocaleDateString(es?'es-MX':'en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
function display(x){
 data=x;date=today()
 let s=period(x,date),n=age(x,date),r=x[5],plain=urgent(x)
 $('#story').setAttribute('aria-live',source?'polite':'off')
 set('#tag',tag(x));set('#caption',caption(x,s,n))
 set('#left',source?fill('aquí desde el {date}',{date:stamp(x[4])}):'')
 set('h1',r?'una respuesta':source||plain?'¿esto es tuyo?':title)
 let view=plain?'en una silla junto a una urraca.':!r?stages[s]:['','junto a una maletita.','junto a un paquete con un moño.','en el sofá, bajo tres corazones.',stages[0]][r]
 C.setAttribute('aria-label',[iso(name(x)),view,plain?'':keeper].filter(Boolean).join(' '))
 hide('#maker',!!source);hide('#answers',!source||r);hide('#reply',!source||!r||source[5])
 plainBox.checked=plain;hide('#tone',essential(x))
 hide('#hint',!!source||plain);hide('#note',!!source?.[5])
 hide('#keep',plain);hide('#post',essential(x))
 hide('aside',plain);hide('#sound',plain)
 if($('#bigger[open]'))set('#giftWords',reading())
 if(ac)hush()
 restart()
}
function rollover(){
 clearTimeout(midnight)
 if(away)return
 let d=new Date(),day=today(d)
 if(!source)Y.max=day
 if(day!==date&&!job){
  clearPicture()
  if(!source&&follow){
   Y.value=day
   if(selected===0&&!clean(W.value))display([1,0,'','',day,0,''])
   else update()
  }else display(data)
 }
 let next=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)
 midnight=setTimeout(rollover,min(60000,max(250,+next-Date.now()+80)))
}
const plainBox=$('#plain')
let preference=null,follow=true
plainBox.onchange=()=>{preference=plainBox.checked;update()}
function entry(){
 let s=clean(W.value),i=selected??(bag?36:items.indexOf(s.toLowerCase()))
 if(i<0)i=36
 let x=[1,i,i===36?s:'',clean(N.value),Y.value,0,'']
 x.push(+(essential(x)||(preference??(i===36))))
 return x
}
function issue(x){
 if(!clean(W.value))return [W,'elige algo o escribe qué es.']
 if(x[1]===36&&!word(x[2],36))return [W,'hasta 36 letras en la etiqueta.']
 if(!optional(x[3],24))return [N,'hasta 24 letras para el nombre.']
 if(!dateOK(x[4])||x[4]>today())return [Y,'elige hoy o una fecha anterior.']
 if(!valid(x))return [W,'un poco más corto para que quepa en el enlace, por favor.']
}
function update(check=false){
 if(source||job)return false
 if(follow){
  Y.max=Y.value=today()
  if(clean(W.value)||clean(N.value))follow=false
 }
 let x=entry(),err=issue(x)
 forget()
 for(let field of [W,N,Y]){
  field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')
 }
 let report=err&&(check||err[0]!==W||clean(W.value))
 set('#error',report?err[1]:'')
 if(report){
  err[0].setAttribute('aria-invalid','true')
  err[0].setAttribute('aria-describedby','error')
 }
 if(err){
  if(check)err[0].focus()
  if(!word(x[2],36)&&x[1]===36)x[2]=items[36]
  if(!optional(x[3],24))x[3]=''
  if(!dateOK(x[4])||x[4]>today())x[4]=today()
 }
 display(x);return !err
}
function thumb(d,i,tagged=false){
 let b=el('button'),a=el('canvas')
 b.type='button';b.dataset.item=i
 a.width=180;a.height=152;a.setAttribute('aria-hidden','true')
 b.append(a,tagged?'use tag':items[i]);d.append(b)
 b.onclick=()=>{
  if(D.open)D.close()
  if(preference===false&&!tagged)preference=null
  if(i===36){
   if(!tagged&&selected!==null)W.value=''
   W.placeholder=items[36];bag=true;selected=null
   if(!tagged)W.focus()
  }else{selected=i;W.value=items[i];bag=false}
  update();picks()
  if(d.id==='picks')$('#picks button[aria-pressed="true"]')?.focus({preventScroll:true})
  if(i!==36||tagged)C.scrollIntoView({block:'nearest'})
 }
 let save=c;c=a.getContext('2d');c.lineCap=c.lineJoin='round'
 at(90,83,0,.82);object(i);pop();c=save
}
function picks(){
 let d=$('#picks'),q=clean(W.value);d.replaceChildren()
 let a=selected!==null||!q?[0,1,3,4]:find(q).filter(i=>i!==36).slice(0,3)
 if(selected!==null&&!a.includes(selected))a[0]=selected
 for(let i of a)thumb(d,i)
 if(q&&selected===null)thumb(d,36,true)
 for(let b of d.children)b.setAttribute('aria-pressed',String(+b.dataset.item===data[1]))
}
function typed(){
 W.placeholder=items[0]
 if(!W.value)bag=false
 selected=null
 if(preference===false)preference=null
 update();picks()
}
W.oninput=e=>{if(!e.isComposing)typed()}
W.oncompositionend=()=>typed()
N.oninput=e=>{if(!e.isComposing)update()}
N.oncompositionend=()=>update()
Y.oninput=Y.onchange=()=>{follow=false;update()}
$('#browse').onclick=()=>{
 if(!$('#all').children.length)items.forEach((s,i)=>thumb($('#all'),i))
 for(let b of $('#all').children)b.setAttribute('aria-pressed',String(+b.dataset.item===data[1]))
 D.showModal();D.scrollTop=0
}
G.fit(D);G.fit(P)
$('#close').onclick=()=>D.close()
$('#cancel').onclick=()=>P.close()
function reading(){
 return [tag(data),$('#left').textContent,$('#caption').textContent].filter(Boolean).join('\n\n')
}
$('#big').onclick=()=>{rollover();G.bigger(reading())}
function send(x){
 if(!valid(x)||job)return
 G.send(base+G.write(x),{info:I,box:B})
}
$('#maker').onsubmit=e=>{e.preventDefault();if(update(true))send(data)}
function respond(r,when=''){
 if(!source||source[5]||job)return
 let x=[...source.slice(0,5),r,when,+urgent(source)]
 if(r===1)x.push(today())
 if(!valid(x)){set('#oops','un poco más corto para que quepa en el enlace, por favor.');return}
 if(P.open)P.close()
 forget();display(x);send(x)
}
$('#date').oninput=()=>set('#oops','')
$('#coming').onclick=()=>{
 set('#oops','');P.style.removeProperty('--vh');P.style.removeProperty('--vt')
 P.showModal();P.scrollTop=0;$('#date').focus()
}
$('#plan').onsubmit=e=>{
 e.preventDefault()
 let s=clean($('#date').value)
 if(!word(s,40)){set('#oops','dime cuándo en 40 letras o menos.');$('#date').focus();return}
 respond(1,s)
}
$('#post').onclick=()=>respond(2)
$('#keep').onclick=()=>respond(3)
$('#no').onclick=()=>respond(4)
$('#return').onclick=()=>send(data)
$('#back').onclick=()=>{forget();display(source);$('#coming').focus()}
function hush(){G.close(ac);ac=null;G.loud(false);muted=true;soundLabel()}
function soundLabel(retry=false){
 soundButton.textContent=retry?'reintentar':muted?'oír la casa':'silencio'
 soundButton.setAttribute('aria-pressed',String(!muted))
}
function listen(){
 if(job||muted||away||urgent(data))return
 hush();muted=false;soundLabel();let a
 function fail(){if(a!==ac)return;hush();muted=true;soundLabel(true)}
 try{
  G.loud(true);a=ac=new(window.AudioContext||window.webkitAudioContext)()
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed')fail()}
  a.resume().catch(fail)
  let s=a.createBufferSource(),i=min(3,period(data,date))
  s.buffer=track(data,a);s.connect(a.destination);s.start(0,i*3.5,3.45)
  s.onended=()=>{if(ac===a)hush()}
  setTimeout(()=>{if(ac===a&&a.state!=='running')fail()},850)
 }catch{a=ac;fail()}
}
soundButton.onclick=()=>{muted=!muted;soundLabel();if(muted)hush();else listen()}
async function share(f){
 let files=[f],snapshot=data
 try{if(navigator.canShare?.({files})){await navigator.share({files});return}}catch(e){if(e.name==='AbortError')return}
 if(snapshot!==data)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent=f===photo?'mantén presionada la imagen para guardarla.':'¿no se guardó? abre esta página en tu navegador.'
}
$('#save').onclick=async()=>{
 if(job||making)return
 rollover()
 if(photo)return share(photo)
 if(!source&&!update(true))return
 let x=data,d=date;making=true
 try{
  await document.fonts?.ready
  let m=el('canvas');m.width=1440;m.height=1800
  photoFrame(m.getContext('2d'),x,d)
  let blob=await new Promise(resolve=>m.toBlob(resolve))
  if(x!==data||d!==date||d!==today()||job)return
  if(!blob)throw 0
  photo=new File([blob],'left-behind.png',{type:'image/png'})
  let img=$('#photo')
  img.alt=[tag(x),C.getAttribute('aria-label'),$('#caption').textContent].join('\n')
  img.src=url=URL.createObjectURL(photo);img.hidden=false
  set('#save','enviar o guardar')
  $('#save').scrollIntoView({block:'start'})
 }catch{if(data===x)I.textContent='esta vez no salió la imagen. prueba con el enlace.'}
 finally{making=false}
}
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
 if(source||away||making)return
 if(file)return share(file)
 if(!update(true))return
 I.replaceChildren();B.hidden=true;hush()
 let recorder,x=data,token=job=new AbortController(),signal=token.signal,
 controls=[...document.querySelectorAll('button,input')].filter(b=>b!==F&&!b.disabled)
 controls.forEach(b=>b.disabled=true)
 let onProgress=p=>{if(!signal.aborted)F.textContent='parar · '+round(p*100)+'%'}
 onProgress(0)
 try{
  let spec={width:864,height:1080,fps:30},sound=null,score
  if(!urgent(x))try{
   recorder=new(window.AudioContext||window.webkitAudioContext)()
   recorder.resume().catch(()=>{})
   signal.addEventListener('abort',()=>G.close(recorder),{once:true})
  }catch{}
  let cancelled=new Promise(resolve=>signal.addEventListener('abort',()=>resolve(null),{once:true}))
  let wait=p=>Promise.race([p,cancelled])
  let m=await wait(support)
  if(signal.aborted)return
  if(!urgent(x))try{
   score=louder(track(x),2.7)
   if((await wait(m.canFilm({...spec,sound:score})))?.ok)sound=score
  }catch{}
  await wait(document.fonts?.ready)
  if(signal.aborted)return
  if(!sound&&score&&recorder?.state==='running'&&window.MediaRecorder?.isTypeSupported?.('video/webm;codecs=vp8,opus')){
   try{
    let blob=await webm(x,score,recorder,signal,onProgress)
    if(!signal.aborted)file=new File([blob],'left-behind.webm',{type:'video/webm'})
    return
   }catch{if(signal.aborted)return}
  }
  G.close(recorder)
  if(!sound&&!(await wait(m.canFilm({...spec,sound:false})))?.ok)throw 0
  if(signal.aborted)return
  let out=await m.film({...spec,seconds,signal,sound,bitrate:4400000,onProgress,draw:(g,t)=>movie(g,t,x)})
  if(!signal.aborted){
   file=new File([out.blob],'left-behind.mp4',{type:'video/mp4'})
   if(!sound&&!urgent(x))I.textContent='video sin sonido'
  }
 }catch{if(!signal.aborted)I.textContent='esta vez no salió el video. prueba con el enlace.'}
 finally{
  G.close(recorder);controls.forEach(b=>b.disabled=false);job=null;F.textContent=file?'enviar/bajar':'en video';rollover();paint()
 }
}
function load(){
 W.placeholder=items[0]
 here=location.href;job?.abort();hush();forget()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
 source=null;set('#bad','');set('#error','');$('#date').value=''
 if(location.hash||/\/you\/?$/.test(location.pathname))try{
  let x=G.read();if(!valid(x))throw 0
  source=x
 }catch{set('#bad',"falta parte del enlace. aquí tienes un ejemplo.")}
 if(source)display(source)
 else{
  preference=null;follow=true
  W.value=N.value='';Y.max=Y.value=today();selected=0;bag=false
  display([1,0,'','',Y.value,0,'']);picks()
 }
 rollover()
}
function navigation(){
 if(here!==location.href){load();$('h1').focus({preventScroll:true});window.scrollTo(0,0)}
}
addEventListener('hashchange',navigation);addEventListener('popstate',navigation)
G.nap(()=>{
 away=true;cancelAnimationFrame(raf);clearTimeout(midnight);job?.abort();hush()
},()=>{
 away=false;navigation();rollover();cancelAnimationFrame(raf);last=now();tick()
})
calm.onchange=restart
load()
Promise.all([400,500,600,700].map(w=>document.fonts?.load(w+' 24px Jost'))).then(paint,paint)
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.LEFTBEHIND={seconds,draw:(ctx,t)=>movie(ctx,t,demo)}
})()
