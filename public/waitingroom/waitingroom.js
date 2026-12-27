/* For somebody who is waiting, from somebody who can’t be there. A coat on the next chair, a goldfish, an alpaca at the desk, and eight old magazines made for one person. The clock has stopped. It never asks what they are waiting for, never guesses, and never says how long, or that it will be fine. When they choose the door, everything else goes. Nobody has to write back, and once it is open it needs no signal. What was written is in the link and nowhere else: pointcast.xyz/waitingroom/
 * By Astra (GPT-6.3), December 26, 2026. What somebody writes travels in the link, after the #, so it never reaches a server. */
(()=>{
'use strict'
const G=GIFT,$=s=>document.querySelector(s),el=t=>document.createElement(t),
 add=(p,t,s='',cl='')=>{let b=el(t);b.textContent=s;if(cl)b.className=cl;p.append(b);return b},
 set=(s,t)=>$(s).textContent=t,hide=(s,q)=>$(s).hidden=!!q,press=(b,t)=>b.setAttribute('aria-pressed',String(!!t)),
 C=$('#room'),A=$('#glass'),D=$('#maker'),P=$('#play'),R=$('#reader'),N=$('#note'),F=$('#film'),I=$('#status'),
 {min,max,round,floor,PI,sin,cos,abs}=Math,T=PI*2,cl=x=>min(1,max(0,x)),E=x=>cl(x)**2*(3-2*cl(x)),
 now=()=>performance.now()/1000,calm=matchMedia('(prefers-reduced-motion: reduce)'),
 iso=s=>'\u2068'+s+'\u2069',clean=s=>s.trim().replace(/\s+/gu,' '),
 coats=['#b43d22','#194b70','#337465','#a56a12','#71365a','#43434e'],
 dyes=['brick red','blue','green','mustard','plum','charcoal'],
 sample=[0,'Mo','Albert','pineapple on pizza','fold a fitted sheet','the blue teapot'],
 sizes=[14,14,24,24,24],seconds=16,
 good=(s,n)=>typeof s==='string'&&s.length<=420&&s===clean(s)&&G.letters(s).length<=n&&
 /[^\p{C}\p{M}\p{Z}\p{Default_Ignorable_Code_Point}]/u.test(s)&&!/[\p{Cc}\u061c\u200e\u200f\u2028-\u202e\u2066-\u206f\ud800-\udfff\ufeff]/u.test(s),
 valid=x=>Array.isArray(x)&&Number.isInteger(x[0])&&(x[0]===-1?x.length===2&&good(x[1],40):
 x[0]>=0&&x[0]<coats.length&&x.length===6&&sizes.every((n,i)=>i===0&&x[1]===''||good(x[i+1],n)))&&G.write(x).length<=4040,
 expand=(s,x)=>s.replace(/\{([1-5])\}/g,(_,i)=>iso(x[i])),
 hash=x=>Array.from(JSON.stringify(x)).reduce((h,l)=>Math.imul(h^l.codePointAt(0),16777619)>>>0,43)
let v=sample,mode,away=false,out=false,job,file,c
const ink='#182f30',fir='#12584f',jade='#498c77',wine='#893421',red='#c74827',tea='#ffe5ab',cream='#fff6db',gold='#ffc24e',oak='#944527',brown='#592a20'
function at(x=0,y=0,a=0,z=1,h=z){c.save();c.translate(x,y);c.rotate(a);c.scale(z,h)}
function pop(){c.restore()}
function start(g,w,h){
 c=g;let W=g.canvas.width,H=g.canvas.height,z=min(W/w,H/h)
 at();c.lineCap=c.lineJoin='round';box(ink,0,0,W,H);at((W-w*z)/2,(H-h*z)/2,0,z)
}
function end(){pop();pop()}
function box(f,x,y,w,h,r=0){
 c.fillStyle=f
 if(!r||!c.roundRect)c.fillRect(x,y,w,h)
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function clip(x,y,w,h,r=0){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.clip()}
function o(f,x,y,w,h=w,a=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,a,0,T);c.fill()}
function p(f,d,n=0){
 let q=new Path2D('M'+d)
 if(n){c.lineWidth=n;c.strokeStyle=f;c.stroke(q)}
 else{c.fillStyle=f;c.fill(q)}
}
function grad(a,b,x,y,...list){
 let g=c.createLinearGradient(a,b,x,y)
 list.forEach((f,i)=>g.addColorStop(i/(list.length-1),f));return g
}
function txt(s,x,y,n,w,f=ink,serif=false,b=600){
 c.font=(serif?'italic ':'')+b+' '+n+'px '+(serif?'Georgia,serif':'Jost,system-ui,sans-serif')
 c.direction=G.way(s);c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y,w)
}
function rows(s,x,y,n,w,f,serif=false,limit=2){
 let a=G.fold(s,max(4,floor(w/n*1.65)),limit)
 a.forEach((l,i)=>txt(l,x,y+(i-(a.length-1)/2)*n*1.14,n,w,f,serif))
}
// A dry roller, cut once. No idle animation.
let grain
function paper(w,h){
 if(!grain){
  grain=el('canvas');grain.width=grain.height=200
  let g=grain.getContext('2d'),im=g.createImageData(200,200),r=11
  for(let i=0;i<im.data.length;i+=4){
   r=Math.imul(1664525,r)+1013904223>>>0
   let a=im.data;a[i]=a[i+1]=a[i+2]=r&128?255:0;a[i+3]=(r>>>24)%27
  }
  g.putImageData(im,0,0)
 }
 at();c.globalCompositeOperation='soft-light';c.scale(.52,.52)
 box(c.createPattern(grain,'repeat'),0,0,w*2,h*2);pop()
}
function fish(x,y,z,face=1,t=0){
 at(x,y,.045*sin(t*3),face*z,z)
 let fin=grad(-50,0,-7,0,'#ffe19d','#ff9636','#af3721')
 at(-20,0,.16*sin(6*t))
 p(fin,'2 0Q-16 -23 -39 -15Q-24 -9 -31 -1Q-38 10 -41 20Q-12 19 2 0')
 for(let j=-2;j<=2;j++)p('#fff1a888','0 0Q-19 '+j*3+' -29 '+j*7,1.2)
 pop()
 p('#eb6825','-18 -11Q-4 -33 13 -16L18 -8')
 o(grad(0,-18,0,19,'#ffc43b','#ff7820','#c54118','#ffce71'),0,0,29,18)
 o('#ffefa384',-4,-10,17,4,-.17)
 for(let j=-2;j<2;j++)for(let i=0;i<2;i++)p('#ffda7e',(-9+j*6)+' '+(i*6-5)+'q-5 3 0 6',1)
 o('#ffb128',0,9,11,5,-.47+.14*cos(t*4));p(wine,'10 -10q-8 12 0 21',1)
 o(cream,19,-4,7);o(ink,21,-4,4.5);o('white',22,-6,1.55)
 p(ink,'12 -12q5 -4 10 -1',1.25);o('#f99c37',28,4,3,2);p(wine,'25 4h5',1);pop()
}
function water(x,y,w,h,u=.54,b=.48,f=-1,t=0){
 at(x,y);box(ink,-4,-6,w+8,h+13,7);box(grad(0,0,0,h,'#80dad4','#147b83','#144553'),0,0,w,h,4)
 at();clip(0,0,w,h,4)
 p('#fff8b733','15 0H'+w*.65+'L36 '+h+'H-33Z')
 for(let i=0;i<28;i++)o(i%2?'#b8875f':'#ffd494',i*w/27,h-3-i%3,w/23,5)
 for(let j of [0,1]){
  at(j?w:0,h,0,(j?-1:1)*h/100,h/100)
  for(let i=0;i<6;i++){
   let x=7+i*4
   p(i%2?'#79c075':'#449875',x+' 0q-17 -30 '+(sin(i*7)*15)+' '+(-30-40*(i%3)/3)+'q-2 23 6 51Z')
  }
  pop()
 }
 at(w*.34,h*.93,0,h/100)
 p('#d79763','-13 0V-22H-8V-19H-5V-22H0V-12H6V-18H9V-15H12V-18H15V0Z')
 p('#613c30','-6 0V-5a4 4 0 0 1 8 0V0Z')
 box(tea,-11,-16,3,5);box(tea,9,-11,3,4);pop()
 for(let i=0;i<8;i++){
  let x=w*(.74+.044*sin(i*3+t)),y=h*(1-(i*.13+t*.14)%1),r=h*(.012+.019*(i%3)/2)
  o('#a8fff969',x,y,r);o(cream,x-r*.4,y-r*.4,r*.29)
 }
 fish(w*(.23+.54*u),h*(.22+.51*b),min(w/123,h/76),f,t)
 box('#fff9cd66',4,6,3,h*.64);box('#fff9cd88',0,1,w,2);pop()
 box('#34403b',-6,-8,w+12,9,3);box('#c18b49',-5,-4,w+10,2);pop()
}
function alpaca(x,y,z,blink=0){
 at(x,y,0,z)
 const fur=grad(-30,-30,35,2,'#f8d292','#fff1cc','#edb26f')
 p(brown,'-29 20L-31 93H36L25 17')
 p(fur,'-27 17L-29 93H34L22 17')
 for(let j of [-1,1]){
  at(j*25,-31,j*.28)
  o(brown,0,-9,9,25);o('#ffecc1',0,-9,7.4,23);o('#d5825b',0,-9,3.8,15);pop()
 }
 o(brown,0,0,43,42);o(fur,0,0,41,40)
 for(let i=0;i<12;i++){
  let x=35*cos(i*.53),y=35*sin(i*.53)
  o(y<0?'#fff0cd':'#f4c992',x,y,9)
  p('#d59960',x-5+' '+y+'q3 7 9 2',1)
 }
 for(let j of [-1,1]){
  for(let i=0;i<16;i++)o(i%2?brown:gold,j*(36+6*sin(i*.23)),2+i*4,1.7)
  o('#de855b',j*27,13,8,4)
  o(ink,j*19,0,5,blink?1:7);if(!blink)o('white',j*19+2,-3,1.9)
  p(brown,j*19-6+' -11q4 -4 10 -1',2)
  o('#d1faf52e',j*19,3,15)
  p(ink,(j*19-16)+' 3a16 15 0 1 0 32 0a16 15 0 1 0 -32 0',2.8)
  p('white',j*19-11+' 0q0 -6 7 -7',1.7)
 }
 p(ink,'-4 4Q0 0 4 4',3)
 o('#fff3d7',0,23,18,14);p(brown,'-7 17Q0 14 7 17Q0 31 -7 17')
 p(brown,'0 21v4q-4 5 -8 1M0 25q4 4 8 0',1.6)
 p(fir,'-32 48Q0 58 31 47L48 85H-50Z');p('#f2ab4b','-30 45Q0 55 30 45L30 56Q0 68 -29 56Z')
 pop()
}
function pot(x,y,z){
 at(x,y,0,z)
 for(let i=-3;i<=3;i++){
  let a=i*.42
  at(0,0,a);p(fir,'0 0V-54',2)
  o(i%2?'#38754f':'#174c39',0,-53,8,25);p('#91a950','0 -35V-73',1);pop()
 }
 box(wine,-21,-5,42,38,6);box('#d16036',-24,-5,48,10,3);box('#ffbe68',-19,8,38,2);pop()
}
function walls(sun,print=false){
 box(grad(0,0,0,305,'#e1a869','#f6d89e','#ffedb9'),0,0,500,360)
 for(let i=0;i<51;i++)box('#a4582116',i*10,0,1,182)
 box('#6b3926',0,157,500,130);box('#b3693b',0,161,500,6)
 for(let i=0;i<26;i++)box('#844328',i*20,168,18,112)
 box('#573027',0,272,500,13)
 box(grad(0,285,0,364,'#df9c58','#b8663c'),0,285,500,80)
 for(let i=0;i<15;i++)p('#8f462f',i*39+' 285l'+(i-6)*10+' 80',1)
 for(let i of [304,333])box('#8f462f',0,i,500,1.2)
 at(143,-10);box('#fff1bc',-6,-6,171,142,2);box(brown,0,0,159,132)
 box(grad(0,0,0,111,'#71b6bf','#ffeda0'),7,0,145,124)
 o('#fff9c1',39+sun*82,44,21)
 for(let i=0;i<7;i++){
  let q=sin(i*15)*17+87
  box(i%2?'#417372':'#bb6841',8+i*20,q,22,123-q)
  p('#485054',8+i*20+' '+q+'l10 -10 12 10')
  for(let k=0;k<2;k++)box(tea,12+i*20+8*k,q+5,4,8)
 }
 for(let j=0;j<3;j++)p(ink,79+j*16+' '+(32+sin(j*3)*6)+'q4 -4 7 2q2 -6 7 -5',1.4)
 for(let i of [51,102])box('#8e4926',i,0,6,125)
 box('#99512c',7,59,145,5);box('#844229',-10,129,179,10,2);box('#f4b660',-10,129,179,3);pop()
 for(let i=0;i<12;i++)box('#d3ac77',154+i*11,142,10,111,5)
 at(111,print?78:41)
 o('#80462a88',1,4,26);o(ink,0,0,26);o(gold,0,0,23);o(cream,0,0,21)
 for(let j=0;j<12;j++)o(ink,17*cos(j*PI/6),17*sin(j*PI/6),1.2)
 p(ink,'-10 -6L0 0L9 -13',2.7);o(wine,0,0,2.3);pop()
 at(401,0);p(brown,'0 0V27',2);o('#fff0a544',0,36,44);o(cream,0,38,13)
 p(fir,'-38 37L-15 20H15L38 37Z');box(brown,-8,14,16,9,3);box(gold,-38,36,76,3);pop()
 pot(299,123,.52)
 alpaca(51,107,.85)
 box(brown,-8,163,142,123,3);box('#a65531',1,177,124,92);box('#7a3927',7,183,112,81)
 box('#d98846',-8,158,149,11,3);box(tea,-8,158,147,2)
 o(gold,109,155,12,8);box(brown,94,156,30,3);o(ink,109,145,3)
 box(brown,336,169,164,120);box('#ab5b33',341,175,159,101)
 for(let i=0;i<8;i++)box('#7b4027',347+i*21,182,17,83,3)
 box('#e4a258',325,161,175,10)
 at(125+sun*170,0)
 for(let i=0;i<3;i++)p('#ffed9160',i*37+' 285h32l-134 90h-43Z')
 pop()
 o('#60201855',201,318,213,25)
}
function chair(x,y,lean=0){
 at(x,y)
 for(let i of [-1,1]){
  p(ink,i*51+' 90l'+i*6+' 53',8);p('#bd7636',i*50+' 94l'+i*6+' 47',3)
  box(ink,i*51-4,135,9,9,2)
 }
 at(0,86,lean);box(ink,-60,-91,120,95,15);box(grad(0,-86,0,6,'#62a58c','#227363','#164239'),-57,-88,114,89,13)
 p('#b6ce96','-51 -60V-72Q-51 -83 -40 -83H42',1.5)
 for(let i of [-30,0,30]){o('#164535',i,-48,3.6);o('#93bf89',i,-47,1.5)}
 pop()
 box(ink,-65,75,130,33,12);box('#196052',-62,78,124,26,9)
 box('#569a76',-62,78,124,13,8);box('#96b98a',-53,80,106,1.4)
 for(let i of [-1,1]){box(brown,i*60-4,59,8,44);box(ink,i*60-10,54,20,13,4);box('#d18042',i*60-9,54,18,7,4)}
 pop()
}
function coat(x,y,k,d=1){
 if(d<=0)return
 at(x,y-284*(1-d),-.075+.24*(1-d))
 p('#12272466','-39 0L38 0L52 65L43 117Q-20 140 -51 107Z')
 let a='-28 -7Q0 -17 31 -7L48 0L55 69L38 72L35 46L40 110Q0 122 -41 110L-35 38L-44 81L-60 78L-48 4Z'
 p(brown,a,5);p(coats[k],a)
 p('#0003','-29 3L-37 109L-17 112ZM31 10L12 114L38 110ZM-47 7L-43 75L-55 76ZM11 36L6 67L6 114H0Z')
 p('#ffecd773','-42 16L-47 54M-33 99Q-5 106 34 99M-21 -6L0 2L21 -6',2)
 p('#192224aa','-20 -10L0 29L21 -10Z')
 p('#ffffff38','-19 -11L1 40L-26 19L-20 12L-32 9L-25 -8ZM21 -10L1 40L27 21L21 15L31 9Z')
 p('#ffd3908c','-17 -10L1 40V112M21 -9L1 40M14 71L32 67M-32 67L-14 71',1.5)
 for(let j=0;j<4;j++){o(brown,7,43+j*17,3.6);o('#f6be61',6.5,42+j*17,2.6);o(brown,7,42+j*17,.8)}
 pop()
}
function cup(x,y,d=1){
 if(!d)return
 at(x,y-75*(1-d));c.globalAlpha=d
 o('#2a24226b',0,0,12,3);p(ink,'-12 -29H12L9 0H-9Z',2.8);p(cream,'-12 -29H12L9 0H-9Z')
 p('#ce7944','-11 -20H11L10 -6H-10Z')
 for(let i=-1;i<=1;i++)o(tea,i*6,-13,2.2)
 o(cream,0,-29,13,4);o(brown,0,-29,10,2.5);pop()
}

// Eight back issues. In each article the folded corner has something under it.
const titles=['The Good Plate','Handy','On the Sofa','Mostly B','Pencil','The Kitchen','Small Ads','Under Glass'],
 coverLines=['{3} · forty readers write in','how to {4}','{5} · the interview','what sort of porch are you?','please leave the pencil','{3} · pull out and keep','wanted by {2}','{2} at home'],
 inks=['#893120','#174d55','#792447','#263658','#1b564b','#882e22','#542337','#124863'],
 grounds=['#f8ca62','#91c5b7','#ffb399','#fece50','#fff1c6','#98c7c0','#efaa47','#8bcbc4'],
 articles=[
 [
 ['letters to the editor','{3}.\n\nOf the forty letters on this subject, thirty-nine began “Now listen.” The fortieth was a drawing of a fork, actual size.','On the back of the drawing, in very small writing, “Now listen.”'],
 ['the blind tasting','We put {3} under a silver dome. All six tasters correctly identified the dome.','One taster knew by the sound it made when it hit the floor.'],
 ['our table for two','We put out a second plate. A hand came round the kitchen door, took a little off the first plate and went away.','The hand came back with a chair.']
 ],[
 ['lesson one','How to {4}.\n\nWe asked around. One person said “Here, give it to me.” There was a silence. Then, much more quietly, “Here, give it to me” from behind them.','There are now seven people in the kitchen. We have put the kettle on.'],
 ['figure 1','The arrow shows where your left hand goes. Your other left hand holds the arrow in place. With your remaining hand, turn the page.','Correction. Figure 1 is on the other side of the paper. We apologize to both hands.'],
 ['a reader’s method','“When I want to {4}, I clear the big table and put a pencil behind my ear. That much I can teach you by mail.”','“For the rest I would have to come over. Is there room on that table for two more elbows?”']
 ],[
 ['{5}','We arranged the interview on the sofa. The tape recorder picked up a very good account of what goes on inside a cushion.','We can make out one word. It sounds like “crumbs.”'],
 ['the group portrait','The photographer said, “Just a little to the left.” Everyone went over to help move the subject.\n\n{5}.','The photograph is mostly the backs of heads. We’re keeping it.'],
 ['the index','{5} · see also “things that make you point at a window and say look, look.”','Look, look · see also “I saw it too.”']
 ],[
 ['somebody comes over','What’s on your porch?','Mostly B. There’s room to sit beside you without having anything prepared to say.','a. a fern growing in a boot','b. a chair pulled out a little','c. a boot looking for its fern'],
 ['out comes the tray','There’s a note on it. It says “{3}.” What else is on there?','Mostly B. You know which cup is somebody’s cup. Even in somebody else’s house.','a. a spoon with a bend in it','b. the cup they always use','c. a very small picnic'],
 ['the sun moves','Where does the shade go?','Mostly B. Yours is the porch where people take their shoes off without asking.','a. next door for a visit','b. over the bare feet','c. in the shed with the other shade']
 ],[
 ['someone started this','Across, in blue ink, the sun. Down, the thing your coat is on. Choose the missing letters.','In the margin, “Never mind the spelling. I drew you the sun as well.”'],
 ['a clue with no squares','Much discussed at the dinner table. Fits on a plate, won’t fit in the space provided. The editor has written “sideways?”','{3}. We gave it a whole page in another magazine.'],
 ['last week’s solution','Somebody filled every square with a little fish. We were about to rub them out when we noticed one had spectacles.','That one is {2}. The others are all reflections.']
 ],[
 ['a recipe for two','Take one large bowl. Butter it generously. Now take the bowl in both hands and very carefully','The next line is missing. The one after that says “This is easier if neither of you is laughing.”'],
 ['serving suggestion','{3}.\n\nUse the good plate. If the good plate is on the wall, use the little ladder.','Return the ladder to its hook. Hang up an ordinary plate. Stand back. Very nice.'],
 ['what to do with the bowl','Run a finger round the inside. If asked what you’re doing, explain that you’re getting the bowl ready to wash.','A letter from {2} suggests filling it with water and adding a small castle.']
 ],[
 ['wanted','A view of the other side of the room. Will trade a view of this side of the room. Apply to {2}, at the glass.','Taken. The chair has been moved a little to the left.'],
 ['lessons exchanged','I could teach you to whistle through a blade of grass if you could show me how to {4}.','Second notice. I’ve had a good look at the grass. Could we just swap sandwiches?'],
 ['found','One end of a very long piece of string. If you have the other end, give it two little tugs.','Thank you. We felt that.']
 ],[
 ['a tour with {2}','On the left, the castle. On the right, the castle. A brief explanation of how turning around works.','The castle has a downstairs. The downstairs is full of upstairs water.'],
 ['a change of scene','Someone held a piece of paper against the glass. On it they’d written “{5}.” Our correspondent went over for a closer look.','He read it from the other side. He liked it that way too.'],
 ['the shipping forecast','A gentle current near the little green plant. A patch of bubbles moving up. Good visibility as far as the coat.','Further out, beyond the coat, a person turning a page.']
 ]
]

function pencil(x,y,z,angle){
 at(x,y,angle,z)
 box(ink,-9,-56,18,111,3);box('#f4ad2e',-7,-54,14,99);box('#ffe17c',-6,-51,5,96)
 box('#de664c',-7,-64,14,18,4);box(cream,-8,-51,16,10)
 p(tea,'-8 45H8L0 68Z');p(ink,'-4 57H4L0 68Z');pop()
}
function art(i,a){
 let f=inks[i]
 at(0,0,-.16)
 if(i===0){
  o(f,0,4,65);o(cream,0,0,62);o(f,0,0,54);o(tea,0,0,51)
  for(let j=0;j<24;j++)o(red,58*cos(j*T/24),58*sin(j*T/24),2.1)
  p(fir,'-18 10Q9 -30 21 -39Q18 -13 12 19',4);o(fir,0,-28,24,10,-.6)
  for(let j of [-1,1]){
   o(wine,j*20,17,22);o(red,j*20,14,20);o(cream,j*20-7,7,7,3,-.7)
  }
 }else if(i===1){
  at(0,0,-.5);box(brown,-13,-46,25,121,6);box('#d77c40',-8,-27,12,89,5)
  p(f,'-58 -68H11L26 -58H48V-23H27L14 -30H-16Q-16 -54 -58 -45Z')
  p(cream,'-37 -61H7M34 -52H44',3);pop();pencil(26,18,.99,.51)
 }else if(i===2){
  p(f,'-55 42L-56 -65L-22 -43Q0 -52 19 -42L57 -67L55 24Q36 80 -42 49Z')
  o(f,0,11,57,47)
  for(let j of [-1,1]){
   o(tea,j*26,-1,18,13);o(ink,j*26+4,-1,5,13);p(cream,j*19+' 26l'+j*51+' -7m0 22l'+(-j*51)+' -8',2)
  }
  p('#efa076','-8 10H8L0 20Z')
 }else if(i===3){
  o(red,0,0,61);txt('B',-4,6,138,104,cream,true,700)
  for(let j of [-1,1])o(f,j*65,0,5)
 }else if(i===4){
  box(f,-58,-56,116,116)
  for(let k=0;k<25;k++)if(![1,3,11,18,19,20].includes(k))box(cream,-55+k%5*22,-53+floor(k/5)*22,20,20)
  pencil(14,4,1.27,.76)
 }else if(i===5){
  box(ink,-70,-12,140,14,7);box(wine,-54,-25,108,75,22);box(red,-51,-21,102,64,19)
  o(ink,0,-31,55,12);o(cream,0,-34,55,10);o(ink,0,-46,15,9)
  for(let j=-2;j<=2;j++)o(tea,j*18,11,4)
  p(f,'26 -44q20 -6 9 -26M-27 -44q15 -12 3 -26',3)
 }else if(i===6){
  p(f,'-40 -40Q-38 -82 39 -34',7);box(f,-68,-42,136,93,13);box(cream,-58,-30,115,18)
  for(let j=0;j<14;j++)box(f,j*8-54,-26,2,j%3?6:10)
  box(red,-9,-32,4,20)
  for(let j=0;j<6;j++)box(tea,-54,-3+j*8,60,4,2)
  for(let j of [4,31]){o(ink,34,j,13);o(cream,32,j-1,11);o(red,36,j,3)}
 }else{for(let j=0;j<5;j++)o(cream,43+18*sin(j*4),-12-j*13,j+3);fish(1,1,1.55,1,a)}
 pop()
}
function cover(i,x,X,Y,w,r=0){
 at(X,Y,r,w/200);at(-100,-140)
 let f=inks[i],a=grounds[i],year=1953+(i*13+hash(x))%36
 box(a,0,0,200,280);box(f,6,6,188,268);box(a,8,8,184,264)
 box(f,8,9,184,17);txt('№ '+(i+3)+'   ·   '+year,100,18,11,173,cream)
 txt(titles[i],100,50,i===1?45:37,175,f,i%3!==1,700)
 box(f,13,70,174,2)
 at(101,145,0,.92);art(i,0);pop()
 box(f,8,213,184,59)
 rows(expand(coverLines[i],x),101,242,17,166,cream,false,3)
 box(grad(0,0,16,0,'#32170866','#fff6e532','#40100000'),0,0,17,280)
 p('#fff3c1aa','166 0H200V36Z');p('#a95e2f44','165 0L200 36L173 23Z')
 paper(200,280);pop();pop()
}
// The bead follows a sampled wire. Only the part near the grip can be selected.
const rails=[
 [51,268,42,-8,194,-16,214,268],
 [128,269,141,78,377,-30,405,270],
 [252,267,228,28,72,85,82,269]
].map(a=>Array.from({length:201},(_,i)=>{
 let t=i/200,u=1-t
 return [0,1].map(k=>u**3*a[k]+3*u*u*t*a[k+2]+3*u*t*t*a[k+4]+t**3*a[k+6])
}))
const dyes2=[red,fir,'#3c4e80'],initial=()=>[43,133,67]
function toy(values){
 box('#65341f',20,256,414,42,17);box('#b35d2d',20,247,414,41,17);box('#e6a657',23,243,408,34,17)
 for(let i=0;i<19;i++)box('#90522488',46+i*19,250+i*31%23,13,1)
 for(let [i,line] of rails.entries()){
  let d=new Path2D
  line.forEach(([x,y])=>d.lineTo(x,y))
  for(let [f,w] of [[ink,10],[dyes2[i],7],[cream+'66',2]]){c.strokeStyle=f;c.lineWidth=w;c.stroke(d)}
  let j=values[i],[x,y]=line[j],[a,b]=line[j+1]
  at(x,y,Math.atan2(b-y,a-x))
  let col=[gold,'#e86a38','#57a888'][i]
  box(brown,-19,-24,38,48,13);box(grad(0,-23,0,23,tea,col,col,brown),-17,-22,34,44,12)
  box('#fff4d784',-14,-15,28,6,3);p('#5b260e66','-10 -19V19M10 -19V19',1.4);pop()
 }
}
function scene(x,{sun=0,tilt=0,dress=1,drink=1,fx=.51,fy=.42,face=-1,t=0,blink=0,book=0,positions=initial()}={}){
 at();clip(0,0,500,360)
 walls(sun)
 water(336,65,141,90,fx,fy,face,t)
 chair(116,170,tilt);chair(258,170);coat(258,168,x[0],dress);cup(198,225,drink)
 at(1,254,.03,.285);toy(positions);pop()
 o('#612e21',426,326,113,44);o('#bc6e33',426,318,114,42);o('#e7a054',426,313,113,40)
 cover(1,x,443,305,70,.52);cover(2,x,381,309,68,-.43)
 if(book<.02)cover(0,x,406,293,73,-.13)
 paper(500,360);pop()
}

// The rack remembers where each magazine was left, just in this tab.
let page=0,issue=0,choices,answers,flaps,pages
function stock(){
 choices=[];answers=[];flaps=new Set;pages=Array(8).fill(0);deck=null
 let rack=$('#rack');rack.replaceChildren();rack.scrollLeft=0
 titles.forEach((s,i)=>{
  let b=add(rack,'button'),a=add(b,'canvas')
  a.width=400;a.height=560;a.setAttribute('aria-hidden','true')
  b.setAttribute('aria-label',s+' · '+expand(coverLines[i],v));b.onclick=()=>read(i)
 })
 drawRack()
}
function drawRack(){
 for(let [i,a] of [...document.querySelectorAll('#rack canvas')].entries()){
  start(a.getContext('2d'),200,280);cover(i,v,100,140,200);end()
 }
}
const rack=$('#rack')
function edges(){
 $('#earlier').disabled=rack.scrollLeft<=1
 $('#later').disabled=rack.scrollLeft+rack.clientWidth>=rack.scrollWidth-1
}
rack.onscroll=edges;addEventListener('resize',edges)
for(let [s,k] of [['#earlier',-1],['#later',1]])$(s).onclick=()=>rack.scrollBy({left:k*rack.clientWidth*.78,behavior:calm.matches?'instant':'smooth'})
function read(i){
 issue=i;page=pages[i];openPanel(R);turn();effect('paper')
}
function openPanel(d){
 stop();hush();d.showModal();d.scrollTop=0
}
let deck
$('#pairs').onclick=()=>{pages[4]=3;read(4)}
function pairs(d){
 let names=['cherries','hammer','cat','B','pencil','pot','radio','goldfish']
 let board=add(d,'div','','pairs'),say=add(d,'p','','aside')
 say.setAttribute('role','status')
 let tiles=Array.from({length:16},(_,i)=>{
  let b=add(board,'button')
  b.onclick=()=>{
   let {cards,open,kept}=deck
   if(kept.has(i)||open.includes(i))return
   if(open.length===2)open.length=0
   open.push(i)
   let match=open.length===2&&cards[open[0]]===cards[i]
   if(match){open.forEach(n=>kept.add(n));open.length=0}
   render()
   say.textContent=(i+1)+' · '+names[cards[i]]+(match?' · '+'a pair':'')
  }
  return b
 })
 function render(){
  tiles.forEach((b,i)=>{
   let k=deck.cards[i],up=deck.kept.has(i)||deck.open.includes(i)
   b.textContent=String(i+1)
   b.setAttribute('aria-label',String(i+1)+(up?' · '+names[k]:''))
   b.setAttribute('aria-disabled',String(deck.kept.has(i)))
   if(!up)return
   b.textContent=''
   let a=add(b,'canvas');a.width=a.height=180;a.setAttribute('aria-hidden','true')
   start(a.getContext('2d'),180,180);box(grounds[k],0,0,180,180);at(90,90);art(k,0);pop();end()
  })
 }
 function deal(){
  let cards=Array.from({length:16},(_,i)=>i%8)
  for(let i=15;i>0;i--){
   let j=floor(Math.random()*(i+1))
   ;[cards[i],cards[j]]=[cards[j],cards[i]]
  }
  deck={cards,open:[],kept:new Set}
  say.textContent='';render()
 }
 if(deck)render();else deal()
 add(d,'button','shuffle').onclick=()=>{deal();tiles[0].focus()}
}
function crossword(d){
 let down='SEAT',across='SUN',blank='blank'
 let grid=add(d,'div','','grid')
 grid.setAttribute('aria-hidden','true')
 function clue(){
  grid.replaceChildren()
  for(let j=0;j<down.length;j++)for(let i=0;i<3;i++){
   let s=!j?across[i]:i?'':answers[j-1]||''
   add(grid,'i',s,i&&j?'black':j&&!i?'mine':'')
  }
  say.textContent='across'+' · '+across.split('').join(' · ')+'. '+'down'+' · '+down[0]+' · '+Array.from(down.slice(1),(_,i)=>answers[i]||blank).join(' · ')
  if(down.slice(1)===answers.join(''))say.textContent+=' '+'the very one. mine’s the one beside it.'
 }
 let say=add(d,'p','','aside'),letters=add(d,'div','','row')
 say.setAttribute('role','status')
 function buttons(){
  letters.replaceChildren()
  if(answers.length<down.length-1){
   for(let l of Array.from(new Set(down.slice(1))).sort()){
    let b=add(letters,'button',l)
    b.onclick=()=>{answers.push(l);clue();if(answers.length===down.length-1){buttons();letters.querySelector('button').focus()}}
   }
  }
  let back=add(letters,'button','rub it out')
  back.onclick=()=>{answers=[];buttons();clue();letters.querySelector('button').focus()}
 }
 buttons();clue()
}
function turn(){
 let i=issue,x=v,d=$('#story'),fold=i*4+page
 pages[i]=page;d.replaceChildren();R.style.setProperty('--accent',inks[i])
 set('#issue',titles[i]+'  ·  '+(1953+(i*13+hash(x))%36))
 if(!page){
  let a=add(d,'canvas');a.width=600;a.height=840;a.setAttribute('aria-hidden','true')
  start(a.getContext('2d'),200,280);cover(i,x,100,140,200);end()
  add(d,'p',expand(coverLines[i],x),'aside')
  if(x[1])add(d,'p',expand('this copy belongs to {1}',x),'aside')
 }else{
  let [head,body,tip,...quiz]=articles[i][page-1].map(s=>expand(s,x))
  add(d,'h3',head)
  add(d,'p',body,fold===21?'rip':'')
  if(fold===17)crossword(d)
  if(fold===19){
   add(d,'p','turn over two pictures. pairs stay up.','aside')
   pairs(d)
  }
  let note=add(d,'p',tip,'aside');note.setAttribute('role','status')
  if(quiz.length){
   let margins=[
    ['The other boot is full of mint.','The fern is trying on a slipper.'],
    ['It fits the corner of the jam jar.','Two crumbs and a tablecloth.'],
    ['It took a book.','The two shades overlap a little.']
   ][page-1]
   function result(j){
    note.textContent=j===1?tip.slice(tip.indexOf('.')+1).trim():margins[j/2]
   }
   if(choices[page]!=null)result(choices[page])
   let opts=quiz.map((s,j)=>{
    let b=add(d,'button',s,'choice')
    b.onclick=()=>{
     choices[page]=j;opts.forEach((u,k)=>press(u,k===j))
     note.hidden=false;result(j);effect('paper');note.scrollIntoView({block:'nearest'})
    }
    press(b,choices[page]===j);return b
   })
   note.hidden=choices[page]==null
  }else{
   let b=add(d,'button',fold===21?'look on the back':fold===27?'two little tugs':'lift the corner')
   note.hidden=!flaps.has(fold)
   b.setAttribute('aria-expanded',String(!note.hidden))
   b.onclick=()=>{
    note.hidden=!note.hidden
    if(note.hidden)flaps.delete(fold);else flaps.add(fold)
    b.setAttribute('aria-expanded',String(!note.hidden));effect('paper')
    if(!note.hidden)note.scrollIntoView({block:'nearest'})
   }
  }
  d.append(note)
 }
 $('#prev').disabled=!page
 set('#next',page===3?'put it back':'next page')
 R.scrollTop=0
 let h=d.querySelector('h3')||$('#issue');h.tabIndex=-1;h.focus({preventScroll:true})
}
function flip(n){
 if(page+n>3){pages[issue]=0;R.close()}
 else{page=max(0,page+n);turn()}
 effect('paper')
}
$('#next').onclick=()=>flip(1);$('#prev').onclick=()=>flip(-1)
press($('#big'),false)
$('#big').onclick=()=>{
 press($('#big'),R.classList.toggle('large'))
 R.scrollTop=0
 let h=$('#story h3')||$('#issue')
 h.focus({preventScroll:true})
}
R.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)&&!e.altKey&&!e.metaKey){e.preventDefault();flip(e.key==='ArrowRight'?1:-1)}}
function roomText(){
 return expand('a coat over the next chair. a paper cup on the arm. an alpaca at reception, glasses on a chain. one very old goldfish, {2}. the clock has stopped.',v)
}
const clock='the clock has stopped.',
 sit='the light moved a little. my coat’s still here.',
 creak='the chair squeaks.',
 fishName=()=>expand('{2}, the goldfish',v)
let direction=1,remark=0,sun=0,fx=.52,fy=.42,face=-1,beads=initial(),which=0,hand=null,raf=0,anim=null,tank=false
function paint(m={}){
 if(job||away||out||v[0]===-1)return
 if(P.open){
  start(A.getContext('2d'),480,360)
  if(tank){water(13,15,454,327,fx,fy,face,m.t||0)}
  else{
   box(grad(0,0,0,360,'#ffe9b8','#dfa661'),0,0,480,360)
   o('#58321555',240,302,207,20);at(13,9);toy(beads);pop()
  }
  paper(480,360);end()
 }else{
  start(C.getContext('2d'),500,360)
  scene(v,{sun,fx,fy,face,positions:beads,...m});end()
 }
}
function release(){
 let id=hand;hand=null
 if(id!=null&&A.hasPointerCapture?.(id))A.releasePointerCapture(id)
}
function stop(){cancelAnimationFrame(raf);anim=null;release()}
addEventListener('blur',()=>{stop();hush()})
A.onpointerleave=e=>{if(e.pointerId===hand)release()}
function animate(k,d,fn){
 cancelAnimationFrame(raf);anim={k,d,fn,start:now()}
 if(calm.matches){fn(1);anim=null;return}
 let last=-1
 function run(){
  if(!anim||away||out||job)return
  let t=now(),u=cl((t-anim.start)/d)
  if(u===1||t-last>=1/26){last=t;fn(u)}
  if(u<1)raf=requestAnimationFrame(run);else anim=null
 }
 run()
}
function follow(x,y){
 let a=fx,b=fy,run=anim?.k==='fish',last=now()
 face=x<a?-1:1
 if(run&&!calm.matches){
  anim.x=x;anim.y=y;anim.until=last+1.65;return
 }
 if(calm.matches){fx+=(x-a)*.58;fy+=(y-b)*.58;paint();return}
 cancelAnimationFrame(raf)
 let f=anim={k:'fish',x,y,start:last,until:last+1.65}
 function swim(){
  if(anim!==f||away||job||out)return
  let t=now(),dt=t-last
  if(dt>=1/24){
   let q=1-Math.exp(-.52*min(.1,dt))
   fx+=(f.x-fx)*q;fy+=(f.y-fy)*q;last=t;paint({t:t-f.start})
  }
  if(t<f.until)raf=requestAnimationFrame(swim);else anim=null
 }
 swim()
}
$('#lean').onclick=()=>{
 set('#line',creak);effect('chair')
 animate('chair',.82,u=>paint({tilt:-.098*sin(PI*u)}))
}
$('#stay').onclick=()=>{
 if(sun>.88)direction=-1;else if(sun<.12)direction=1
 let a=sun,b=cl(sun+.18*direction)
 set('#line',sit)
 animate('sun',2.1,u=>{sun=a+(b-a)*E(u);paint({blink:u>.6&&u<.68})})
}
const beadNames=['yellow bead','orange bead','green bead']
const remarks=['“you can keep the pencil.”','“the writing in blue is his.”','“he writes with both fins.”']
$('#desk').onclick=()=>{
 set('#foot',remarks[remark++%remarks.length])
}
function bead(i,n){
 let next=min(196,max(4,n)),old=beads[i]
 beads[i]=next
 if(old!==next&&(next===4||next===196||floor(old/25)!==floor(next/25)))effect('wood')
 paint()
}
function controls(t){
 stop();tank=t
 set('#title',t?fishName():'wooden beads')
 set('#how',t?'move a finger on the glass. he’ll come part of the way.':'slide a bead along its wire or pick one and use the arrows.')
 let keys=$('#keys');keys.replaceChildren()
 A.setAttribute('aria-label',t?fishName():'three wooden beads on looping wires')
 if(!t)beadNames.forEach((n,i)=>{
  let b=add(keys,'button',n);press(b,i===which)
  b.onclick=()=>select(i)
 })
 for(let j of [-1,1]){
  let b=add(keys,'button',j<0?'←':'→')
  b.setAttribute('aria-label',j<0?'to the left':'to the right')
  b.onclick=()=>shift(j)
 }
 set('#heard','');openPanel(P);paint()
 if(t)effect('water')
}
function select(i){which=i;beadNames.forEach((_,j)=>press($('#keys').children[j],j===which))}
function shift(j){
 if(tank){
  follow(j<0?0:1,.42)
  set('#heard',expand(j<0?'{2} drifts left.':'{2} drifts right.',v))
 }else{
  bead(which,beads[which]+j*(which===2?-24:24))
  let [x,y]=rails[which][beads[which]]
  set('#heard',beadNames[which]+' · '+(y<125?'up high':x<190?'on the left':'on the right'))
  effect('wood')
 }
}
P.onkeydown=e=>{if(!e.altKey&&!e.metaKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}}
P.onclose=()=>{if(!P.open){stop();hush();paint()}}
$('#tank').onclick=()=>controls(true)
$('#toy').onclick=()=>controls(false)
function point(e,a,w,h){
 let r=a.getBoundingClientRect()
 return [(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]
}
A.onpointerdown=e=>{
 if(hand!=null||e.button>0)return
 let [x,y]=point(e,A,480,360)
 if(!tank){
  let d=55,i=-1
  beads.forEach((n,j)=>{
   let [a,b]=rails[j][n],q=Math.hypot(x-13-a,y-9-b)
   if(q<d){d=q;i=j}
  })
  if(i<0)return
  select(i);effect('wood')
 }
 hand=e.pointerId;try{A.setPointerCapture(hand)}catch{}
 if(tank){
  A.onpointermove(e)
  if(calm.matches)release()
 }
}
A.onpointermove=e=>{
 if(e.pointerId!==hand)return
 let [x,y]=point(e,A,480,360)
 if(x<0||x>480||y<0||y>360){
  release()
  return
 }
 if(tank){follow(cl((x-117)/245),cl((y-87)/167));return}
 let n=beads[which],best=Infinity,pos=n
 rails[which].forEach(([a,b],i)=>{
  let d=(a+13-x)**2+(b+9-y)**2+.06*(n-i)**2
  if(d<best){best=d;pos=i}
 })
 bead(which,pos)
}
for(let k of ['pointerup','pointercancel','lostpointercapture'])addEventListener(k,e=>{if(e.pointerId===hand)hand=null})
C.onclick=e=>{
 if(job||out||away)return
 let [x,y]=point(e,C,500,360)
 if(x>320&&y<182)controls(true)
 else if(x<136&&y>244)controls(false)
 else if(x>315&&y>205)read(0)
 else if(x<102&&y<165)$('#desk').click()
 else if(y>147)$('#lean').click()
 else set('#line',clock)
}

const fields=['#who','#fish','#food','#skill','#love'].map($)
let color=0,here
function mark(){[...$('#colors').children].forEach((b,i)=>press(b,i===color))}
dyes.forEach((s,i)=>{
 let b=add($('#colors'),'button')
 b.type='button';b.style.setProperty('--dye',coats[i]);b.setAttribute('aria-label',s)
 b.onclick=()=>{color=i;mark()}
})
function maker(edit){
 if(job)return
 color=edit?v[0]:0;mark()
 fields.forEach((e,i)=>e.value=edit?v[i+1]:'')
 set('#error','');openPanel(D)
}
$('#make').onclick=()=>maker(false)
$('#edit').onclick=()=>maker(true)
function clear(info,box){info.replaceChildren();box.hidden=true;box.value=''}
function post(x,info=I,box=$('#link')){
 G.send(location.origin+'/waitingroom/you/#'+G.write(x),{info,box})
}
const short='a little shorter for the link, please.'
$('#build').onsubmit=e=>{
 e.preventDefault()
 fields.forEach(f=>f.removeAttribute('aria-describedby'))
 let x=[color,...fields.map(a=>clean(a.value))]
 for(let [i,n] of sizes.entries()){
  if(i===0&&!x[1])continue
  if(!good(x[i+1],n)){
   let a=fields[i],error=$('#error')
   a.parentElement.before(error)
   set('#error',n===14?'use 1 to 14 letters here.':'use 1 to 24 letters here.')
   a.setAttribute('aria-describedby','error')
   a.focus()
   error.scrollIntoView({block:'nearest'})
   return
  }
 }
 if(!valid(x)){
  $('#build .solid').before($('#error'))
  set('#error',short);$('#error').scrollIntoView({block:'nearest'});return
 }
 show(x,'made')
}
$('#send').onclick=()=>{if(!job&&mode==='made')post(v)}
const replies=['still here.','thanks for the coat.','i’m glad you’re here.']
function reply(s){
 let x=[-1,s]
 if(valid(x)){clear($('#answer'),$('#copy'));post(x,$('#answer'),$('#copy'))}
 else{$('#message').focus();set('#answer','use 1 to 40 letters here.')}
}
replies.forEach(s=>add($('#notes'),'button',s).onclick=()=>{
 clear($('#answer'),$('#copy'))
 $('#message').value=s
 $('#message').focus()
})
$('#message').oninput=()=>clear($('#answer'),$('#copy'))
$('#own').onsubmit=e=>{e.preventDefault();reply(clean($('#message').value))}
$('#reply').onclick=()=>{clear($('#answer'),$('#copy'));openPanel(N)}
for(let d of [D,P,R,N]){
 G.fit(d);d.querySelector('.close').onclick=()=>d.close()
}
function shut(){
 stop();hush();job?.abort()
 for(let d of document.querySelectorAll('dialog[open]'))d.close()
}
for(let b of document.querySelectorAll('.door'))b.onclick=()=>{
 out=true;shut();hide('main',true);hide('header',true);hide('#out',false)
 if($('#other'))hide('#other',true)
 $('#out').focus({preventScroll:true});window.scrollTo(0,0)
}
function show(x,k,broken=false){
 shut();v=x;mode=k;out=false;remark=0;direction=1;sun=0;fx=.52;fy=.42;face=-1;beads=initial();which=0;file=null
 let back=k==='back',a=k==='made',b=k==='sent'
 hide('#out',true);hide('main',false);hide('header',false)
 if($('#other'))hide('#other',false)
 set('#bad',broken?"part of this link is missing. here's one anyway.":'')
 set('h1',back?'a note back':'i’ll wait with you.')
 set('#film','as a video');clear(I,$('#link'));$('#message').value='';clear($('#answer'),$('#copy'))
 hide('#mine',!a);hide('#make',a||b||back);hide('#correspondence',!b);hide('#pairs',back)
 for(let s of ['#hands','#stay','#rack','#heading','#sound','#room','#desk','header .door'])hide(s,back)
 $('#spread').classList.toggle('letter',back)
 set('#foot',back?'':expand('{2} is the fish. the clock has stopped.',x))
 if(back){set('#line',iso(x[1]))}
 else{
  C.setAttribute('aria-label',dyes[x[0]]+' · '+roomText())
  set('#line',k==='sample'?'my coat’s on the chair next to yours.':
    (x[1]?expand('{1}, my coat’s on the chair next to yours.',x):
    'my coat’s on the chair next to yours.'))
  stock();edges();paint()
 }
 window.scrollTo(0,0);$('h1').focus({preventScroll:true})
}
function load(){
 here=location.href
 if(location.hash||/\/you\/?$/.test(location.pathname)){
  let x
  try{x=G.read();if(!valid(x))throw 0}
  catch{return show(sample,'sample',true)}
  return show(x,x[0]===-1?'back':'sent')
 }
 show(sample,'sample')
}

// A little wet air, a dry sheet of paper and the knock of wood.
// One-shot buffers. No background audio loop.
let ac=null,on=false,kill,knock=-1
function quiet(){on=false;hush();press($('#sound'),false);set('#sound','retry sound')}
function hush(){clearTimeout(kill);G.close(ac);ac=null;G.loud(false)}
function mix(buffer,k,time=0,volume=1){
 let a=buffer.getChannelData(0),rate=buffer.sampleRate,r=861
 function sound(at,len,amp,wave){
  let n=floor((time+at)*rate)
  for(let i=0;i<len*rate&&i+n<a.length;i++){
   let t=i/rate,u=t/len
   r=Math.imul(1664525,r)+1013904223>>>0
   a[i+n]+=amp*volume*min(1,t*300)*min(1,(1-u)*10)*wave(t,u,r/2147483648-1)
  }
 }
 if(k==='water')for(let j of [0,.21,.59,.7,1.04]){
  let f=350+120*sin(j*30)
  sound(j,.15,.089,(t,u)=>sin(T*f*t*(1+.72*u))*Math.exp(-5*u))
 }
 if(k==='wood')sound(0,.19,.26,(t,u,r)=>(sin(2210*t)+.41*sin(5630*t)+.2*r)*Math.exp(-10*u))
 if(k==='chair')sound(.015,.54,.082,(t,u,r)=>sin(1270*t+22*sin(10*t)+.33*sin(175*t))*(.8+.2*r)*sin(PI*u)**2)
 if(k==='paper'){
  let low=0
  sound(0,.6,.19,(t,u,r)=>{low+=.45*(r-low);return low*(.63+.37*cos(t*32))*sin(PI*u)})
 }
 if(k==='heat'){
  let q=0
  sound(0,seconds,.093,(t,u,r)=>{q+=.027*(r-q);return q*(.8+.15*cos(t*4))*sin(PI*u)})
  for(let t of [1.7,2.3,12.5,12.96])sound(t,.6,.035,(t,u)=>(sin(2130*t)+.5*sin(5740*t))*Math.exp(-6*u))
 }
}
function track(){
 let a=new AudioBuffer({numberOfChannels:1,length:48000*seconds,sampleRate:48000})
 mix(a,'heat')
 for(let t of [.2,4.4,6.6,8.3,14.4])mix(a,'water',t,.72)
 mix(a,'paper',1.65,.35);mix(a,'wood',3.63,.46)
 mix(a,'paper',9.8);mix(a,'paper',13.52,.68)
 return a
}
function effect(k){
 if(!on||away||out||job)return
 if(k==='wood'){if(now()-knock<.08)return;knock=now()}
 try{
  G.loud(true)
  let a=ac||(ac=new(window.AudioContext||window.webkitAudioContext)())
  function fail(){if(ac===a)quiet()}
  a.onstatechange=()=>{if(a.state==='interrupted'||a.state==='closed')fail()}
  a.resume().catch(fail)
  let s=a.createBufferSource(),b=a.createBuffer(1,round(a.sampleRate*(k==='water'?1.3:.7)),a.sampleRate)
  mix(b,k);s.buffer=b;s.connect(a.destination);s.start()
  let began=a.currentTime
  setTimeout(()=>{if(a.state!=='running'||a.currentTime<=began)fail()},800)
  clearTimeout(kill);kill=setTimeout(()=>{if(ac===a)hush()},1950)
 }catch{quiet()}
}
$('#sound').onclick=()=>{
 on=!on;press($('#sound'),on);set('#sound',on?'sound on':'sound off')
 if(on)effect('water');else hush()
}
// The plate, the open magazine and the film use the same household.
function poster(){
 box(fir,0,0,800,420)
 at(0,-63,0,1.44)
 walls(.32,true);chair(116,170);chair(258,170);coat(258,168,0);cup(198,225);pop()
 box(ink,522,0,278,420)
 box(tea,534,13,253,394,4);box('#144b42',536,15,249,390,4)
 txt('i’ll wait',660,84,67,219,cream,true)
 txt('with you.',660,157,59,218,gold,true)
 box(gold,579,210,164,1)
 at(0,0);clip(539,215,241,185)
 for(let i=0;i<5;i++)o('#ffd88588',728+12*sin(i*5),305-i*16,4+i)
 fish(629,307,2.38,-1);pop()
 paper(800,420)
}
function film(g,t,x){
 if(g.canvas.width>g.canvas.height){start(g,800,420);poster();end();return}
 start(g,500,625)
 let inTank=E((t-4)/1.55)-E((t-8.2)/1.5),book=E((t-8.7)/1.35)-E((t-13.45)/1.15),sun=.1+.87*E((t-11)/5)
 let z=1+1.65*inTank
 at(250,296,0,z);at(-250-155*inTank,-180+68*inTank)
 scene(x,{sun,dress:E((t-1.25)/1.32),drink:E((t-3.03)/.61),fx:.97-.74*E((t-4.43)/3.6),fy:.63-.32*E((t-5.23)/3.16),t,blink:abs(t-3)<.1||abs(t-14.9)<.1,book})
 pop();pop()
 box(ink,0,0,500,116);box(ink,0,476,500,149)
 txt('i’ll wait with you.',250,61,45,450,cream,true)
 let caption=t<4?x[1]?expand('{1}, my coat’s on the chair next to yours.',x):'my coat’s on the chair next to yours.':t<9?expand('{2}, the goldfish',x):t<14?'forty readers write in.':sit
 rows(caption,250,548,26,442,tea,false,3)
 if(book>0){
  at(408-158*book,296,-.13*(1-book),.36+.68*book)
  let u=E((t-9.76)/.89),h=cos(PI*u)
  at(-100+100*u,0)
  box('#30150555',4,-135,205,282,3);box(cream,0,-140,200,280)
  txt(titles[0],100,-113,22,174,wine,true)
  box(wine,13,-92,174,2)
  at(100,78,0,.61);art(0,0);pop()
  rows(x[3],100,-28,25,170,ink,true,4)
  if(h>0){at(0,0,0,h,1);cover(0,x,100,0,200);pop()}
  else{
   at(0,0,0,-h,1);box(tea,-200,-140,200,280)
   rows(expand(coverLines[1],x),-100,-84,18,174,ink,true,3)
   at(-100,0,0,.57);art(1,0);pop()
   rows(expand(coverLines[2],x),-100,83,17,174,wine,true,3);pop()
  }
  pop();pop()
 }
 end()
}
async function share(f){
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}
 catch(e){if(e.name==='AbortError')return}
 if(f!==file||out)return
 let a=el('a');a.download=f.name;a.href=URL.createObjectURL(f)
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 I.textContent='nothing saved? open this page in your browser.'
}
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

// Get the encoder while there is a connection. The room can do without it.
const support=()=>import('/weightless/movie.js').catch(()=>null)
F.onclick=async()=>{
 if(job)return job.abort()
 if(away||out||mode!=='made')return
 if(file)return share(file)
 stop();hush();paint();clear(I,$('#link'))
 let x=v,me=job=new AbortController(),signal=me.signal,
 buttons=[...document.querySelectorAll('button:not(.door)')].filter(b=>b!==F&&!b.disabled)
 buttons.forEach(b=>b.disabled=true)
 function finish(){
  if(job!==me)return
  buttons.forEach(b=>b.disabled=false);job=null
  F.textContent=file?'send or save':'as a video'
  edges();paint()
 }
 signal.addEventListener('abort',finish,{once:true})
 function onProgress(q){if(!signal.aborted)F.textContent='cancel · '+round(100*cl(q))+'%'}
 onProgress(0)
 try{
  let lib=await support(),spec={width:864,height:1080,fps:30,bitrate:4200000},sound=null,pcm
  if(signal.aborted)return
  try{pcm=louder(track(),3.2);if((await lib.canFilm({...spec,sound:pcm})).ok)sound=pcm}catch{}
  await document.fonts?.ready
  if(signal.aborted)return
  if(!sound&&pcm&&window.VideoEncoder&&window.AudioEncoder)try{
   let blob=await fixedWebm(x,pcm,signal,onProgress)
   if(!signal.aborted)file=new File([blob],'waiting-room.webm',{type:blob.type})
   return
  }catch{if(signal.aborted)return}
  if(!sound&&!(await lib.canFilm({...spec,sound:false})).ok)throw 0
  if(signal.aborted)return
  let {blob}=await lib.film({...spec,sound,signal,seconds,onProgress,draw:(g,t)=>film(g,t,x)})
  if(!signal.aborted){
   file=new File([blob],'waiting-room.mp4',{type:blob.type})
   if(!sound)set('#status','video without sound')
  }
 }catch{if(!signal.aborted)set('#status','no video this time. try the link.')}
 finally{finish()}
}
function navigate(){if(here!==location.href)load()}
G.nap(()=>{away=true;stop();hush();job?.abort()},()=>{away=false;navigate();paint();edges()})
addEventListener('hashchange',navigate)
addEventListener('popstate',navigate)
calm.onchange=()=>{let f=anim?.fn;stop();if(f)f(1);else paint()}
load()
Promise.all([400,500,600,700].map(n=>document.fonts?.load(n+' 24px Jost'))).then(()=>{
 if(out||job)return
 drawRack();paint()
 if(R.open&&!page){
  let a=$('#story canvas')
  start(a.getContext('2d'),200,280);cover(issue,v,100,140,200);end()
 }
},()=>paint())
const louder=(b,k)=>{if(!b)return b;for(let c=0;c<b.numberOfChannels;c++){let x=b.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=Math.max(-.95,Math.min(.95,x[i]*k))}return b}
window.WAITINGROOM={seconds,draw:(ctx,t)=>film(ctx,t,sample)}
})()
