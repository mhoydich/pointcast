// Town Blessings. A set of eight matching Nouns Money posters and art notes.
// Run from the PointCast checkout, after npm ci: node scripts/town-blessings.mjs [output-dir]
// Build offline from the repo's CC0 traits. No remote art, private prayers or wallet access.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { Resvg, initWasm } from '@resvg/resvg-wasm';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
await initWasm(fs.readFileSync(require.resolve('@resvg/resvg-wasm/index_bg.wasm')));
const letterpress = fs.readFileSync('public/fonts/starjam/pixelify-sans-variable.ttf');
const traitsPath = 'public/images/nouns-money/source-100/sources/official-image-data.json';
const digest = data => createHash('sha256').update(data).digest('hex');
const traitBytes = fs.readFileSync(traitsPath);
if (digest(traitBytes) !== 'a03f22b7838b35fdf0332617c9b8e2b032eb26cf1632afbefb200fec64c4bc20') throw Error('Nouns source changed');
const nouns = JSON.parse(traitBytes);
const out = process.argv[2] || 'public/chain/posters/town-blessings';
for (const d of ['art', 'note', 'thumb']) fs.mkdirSync(path.join(out, d), { recursive: true });
const notice = 'Art note, no cash value, CC0.';
const issues = [
// collection, setting, words, palette, body, accessory, head, glasses, image description
['Good for Nothing','El Segundo Beach',['May the tide','bring you a','free afternoon.'],'102c45 ffdb91 fa532b 0d7177 51c6b7 fff1cf','orange','wave','sailboat','square-red','A sail cuts across the falling sun. Surf rolls past an orange lifeguard tower.'],
['People Money','Main Street',['May the last','bus wait','for you.'],'272448 ffbbaa f7343d 584285 9e83b8 fff2dc','yellow','taxi-checkers','watch','square-blue','A red city bus waits on Main Street under a crescent moon and a palm tree.'],
['Machine Money','Shortwave',['May a quiet','signal find','a friend.'],'082c4c 9fe6ed ff6733 11649b 58abcd fff1cf','computerblue','heart','satellite','square-yellow-saturated','Three transmission towers exchange concentric signals across the rooftops.'],
['Not for Sale','Flight Path',['May the sky','stay open','to everyone.'],'162252 c2dbff f96236 535bc3 9395db fff6dd','red','bird-flying','plane','square-teal','A jet crosses a bank of white clouds above the coast and the LAX Theme Building.'],
['Small Change','Community Garden',['May a small','kindness','take root.'],'123e36 e4ee97 ff7330 228466 82c288 fff3db','teal','leaf','flower','square-magenta','A row of tall poppies unfurls above the dunes and the little houses beyond.'],
['The Chain Letter','Pacific Coast',['May your','good news','travel far.'],'461d41 ffd790 e73436 a43a58 e9896e fff4da','purple','bling-love','mailbox','square-red','A flock of paper planes sails past the flag of a red mailbox beside the Pacific.'],
['The Offline Club','Drum Circle',['May the drums','bring us','outside.'],'271a49 ffbbcc f13f28 7f3594 c66aa9 fff3ce','redpinkish','stripes-blue-med','boombox','square-honey','A pair of drums and flying drumsticks face the evening sun at the beach.'],
['Tomorrow Money','The Avenues',['May the porch','light lead','you home.'],'141d46 c5bbf2 ff9653 454988 8783c7 fff0b5','blue-sky','moon-block','house','square-red','Light spills from a bungalow porch under stars and a rising moon.']
];
const many = (n, fn) => Array.from({ length:n },(_,i)=>fn(i)).join('');
const rect = (x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`;
const dot = (x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const pathD = (f,d)=>`<path d="${d}" fill="${f}" fill-rule="evenodd"/>`;
const pen = (f,w,d)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const group = (t,content)=>`<g transform="${t}">${content}</g>`;
const tile = (x,y,s,content,angle=0)=>group(`translate(${x} ${y}) rotate(${angle}) scale(${s})`,content);
const label = (x,y,size,fg,txt,anchor='start',spacing=0)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Pixelify Sans" letter-spacing="${spacing}" font-size="${size}" fill="${fg}">${txt}</text>`;
const shape = (w,h,content)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${content}</svg>`;
const f2 = x=>Number(x.toFixed(2));

// A narrow, heavy, hand-built display alphabet, with a 100-unit cap height.
const font = {
 A:[80,'M0 100L23 0H57L80 100H54L51 83H28L25 100ZM33 62H47L40 24Z'],
 B:[73,'M3 0H40Q70 0 70 26Q70 43 55 48Q72 52 72 73Q72 100 41 100H3ZM28 18V39H35Q45 39 45 28Q45 18 35 18ZM28 58V82H35Q46 82 46 70Q46 58 35 58Z'],
 C:[74,'M73 38H47V29Q47 18 38 18Q28 18 28 31V69Q28 82 38 82Q47 82 47 70V60H73V67Q73 102 37 102Q2 102 2 66V34Q2 -2 38 -2Q73 -2 73 32Z'],
 D:[76,'M3 0H38Q74 0 74 35V65Q74 100 38 100H3ZM29 20V80H35Q47 80 47 66V34Q47 20 35 20Z'],
 E:[66,'M3 0H64V21H29V39H60V59H29V79H64V100H3Z'],
 F:[65,'M3 0H64V21H29V40H60V61H29V100H3Z'],
 G:[78,'M75 35H49V30Q49 18 39 18Q29 18 29 31V70Q29 82 39 82Q50 82 50 68V65H38V46H75V100H58L56 91Q50 102 33 102Q2 102 2 66V35Q2 -2 39 -2Q75 -2 75 31Z'],
 H:[78,'M3 0H29V37H49V0H75V100H49V60H29V100H3Z'],
 I:[32,'M3 0H29V100H3Z'],
 J:[64,'M35 0H61V70Q61 102 30 102Q0 102 0 73V61H23V73Q23 82 29 82Q35 82 35 72Z'],
 K:[78,'M3 0H29V39L50 0H78L52 44L79 100H50L34 65L29 73V100H3Z'],
 L:[62,'M3 0H29V78H61V100H3Z'],
 M:[100,'M3 0H39L50 58L61 0H97V100H74V36L61 100H39L26 36V100H3Z'],
 N:[78,'M3 0H29L51 54V0H75V100H49L27 46V100H3Z'],
 O:[78,'M2 36Q2 -2 39 -2Q76 -2 76 36V64Q76 102 39 102Q2 102 2 64ZM29 31V69Q29 82 39 82Q49 82 49 69V31Q49 18 39 18Q29 18 29 31Z'],
 P:[72,'M3 0H38Q71 0 71 33Q71 66 38 66H29V100H3ZM29 20V46H35Q46 46 46 33Q46 20 35 20Z'],
 Q:[81,'M2 36Q2 -2 39 -2Q76 -2 76 36V64Q76 80 70 88L81 99L66 111L54 99Q48 102 39 102Q2 102 2 64ZM29 31V69Q29 82 39 82Q49 82 49 69V31Q49 18 39 18Q29 18 29 31Z'],
 R:[75,'M3 0H40Q72 0 72 29Q72 46 57 53Q70 57 71 74L72 91L74 100H47L45 79Q45 64 36 64H29V100H3ZM29 20V44H36Q46 44 46 32Q46 20 36 20Z'],
 S:[71,'M68 31H44Q44 17 34 17Q26 17 26 25C26 39 70 40 70 70Q70 102 35 102Q0 102 0 67H25Q25 83 36 83Q45 83 45 74C45 59 2 58 2 29Q2 -2 35 -2Q68 -2 68 31Z'],
 T:[70,'M0 0H70V22H48V100H22V22H0Z'],
 U:[78,'M3 0H29V70Q29 82 39 82Q49 82 49 70V0H75V69Q75 102 39 102Q3 102 3 69Z'],
 V:[78,'M0 0H27L39 73L51 0H78L56 100H22Z'],
 W:[107,'M0 0H25L32 62L42 0H65L75 62L82 0H107L90 100H62L53.5 47L45 100H17Z'],
 X:[78,'M0 0H28L39 29L50 0H78L54 48L79 100H50L39 70L27 100H-1L24 48Z'],
 Y:[76,'M0 0H27L38 37L49 0H76L51 62V100H25V62Z'],
 Z:[66,'M2 0H64V20L29 79H65V100H1V80L36 21H2Z'],
 '.':[27,'M1 74H25V100H1Z'],' ':[28,'']
};
function display(txt,x,y,w,h,ink){
 let at=0;
 const letters=Array.from(txt.toUpperCase(),c=>{
   const [width,d]=font[c];
   const result=d?group(`translate(${at} 0)`,pathD(ink,d)):'';
   at+=width+1;
   return result;
 }).join('');
 return group(`translate(${x} ${y}) scale(${f2(w/(at-1))} ${f2(h/100)})`,letters);
}

// Decode each official RLE layer on the original 32 x 32 grid.
function portrait(names,bg) {
 let svg=rect(0,0,32,32,bg);
 ['bodies','accessories','heads','glasses'].forEach((k,i)=>{
   const asset=nouns.images[k].find(t=>t.filename===names[i]);
   if (!asset) throw Error(names[i]);
   const bytes=Buffer.from(asset.data.slice(2),'hex');
   const [,top,right,bottom,left]=bytes;
   let x=left,y=top;
   for(let p=5;p<bytes.length;p+=2){
     let len=bytes[p],color=bytes[p+1];
     while(len>0) {
       const n=Math.min(len,right-x);
       if(n<=0||y>bottom)throw Error('bad RLE');
       if(color)svg+=rect(x,y,n,1,'#'+nouns.palette[color]);
       x+=n;len-=n;
       if(x===right){x=left;y++}
     }
   }
 });
 return svg;
}

const flash=(x,y,s,f)=>tile(x,y,s,pathD(f,'M0-1Q.07-.04 .8 0Q.07.04 0 1Q-.07.04-.8 0Q-.07-.04 0-1'));
const burst=(x,y,r,f)=>tile(x,y,r,many(16,i=>group(`rotate(${i*22.5})`,rect(-.05,-1,.1,.79,f)))+dot(0,0,.32,f));
const birds=(x,y,s,f)=>tile(x,y,s,pen(f,6,'M-45-11Q-14-16 0 3Q14-16 45-11'));
const sun=(x,y,r,f)=>dot(x,y,r,f);
function palm(x,y,size,f,lean=0){
 const frond=pathD(f,'M0 0Q103-115 223 6L174-11L186 4L152-17L159-3L126-20L133-7L100-20L105-10L78-15L83-8L54-9Z');
 return tile(x,y,size,pathD(f,'M-5-3Q-5 210-37 436H-2Q14 172 5-3Z')+
 group("scale(.82)",many(5,i=>tile(0,0,[.8,1,.94,.8,.6][i],frond,[-52,-14,13,45,77][i]))+
 group('scale(-1 1)',many(5,i=>tile(0,0,[.9,1,.89,.74,.6][i],frond,[-55,-22,6,36,66][i])))+
 dot(0,0,17,f)),lean);
}
function hills(x,y,f){
 return tile(x,y,1,pathD(f,'M-200 170L-110 63L62 41L118 55L245 0L281 12L315 10L394 55L489 83L593 53L614 57L715 26L749 29L858 89L987 31L1103 6L1320 104V550H-200Z'));
}
function horizon(y,d,m,l){
 return hills(0,y,l)+hills(-106,y+70,m)+hills(140,y+167,d);
}
function clouds(x,y,s,f){
 return tile(x,y,s,pathD(f,'M-220 0A45 45 0 0 1-151-37A79 79 0 0 1-37-95A110 110 0 0 1 167-59A80 80 0 0 1 293-33A53 53 0 0 1 371 0Z'));
}
function surf(y,x,m,l,a,p){
 return rect(-20,y,1120,580,m)+rect(-20,y,1120,21,l)+many(40,i=>{
   const t=(i*433)%237, o=(i*199)%139-70;
   return rect(x+o-23-(i%5)*14,y+6+t,30+(i%7)*17,3+i%5,i%3?a:p);
 })+many(7,i=>rect(5+((i*373)%940),y+38+i*36,138+i*9,4,l));
}
function house(x,y,s,d,l,p) {
 return tile(x,y,s,rect(-47,-51,94,51,d)+pathD(d,'M-62-50L0-92L62-50Z')+rect(-34,-39,26,24,p)+rect(8,-39,26,24,p)+rect(-22,-39,3,24,d)+rect(20,-39,3,24,d)+rect(-34,-29,68,3,d)+rect(0,-48,46,48,l)+rect(13,-35,20,35,d));
}

function landscape(i,[d,b,a,m,l,p]){
 const night=(x,y)=>dot(x,y,95,p)+dot(x+32,y-29,85,b)+many(16,j=>flash((j*257+65)%1040,(j*379+11)%229+8,j%3===0?19:9,p));
 const boat=(x,y,s)=>tile(x,y,s,pathD(d,'M-48 0H48L28 13H-27Z')+pathD(p,'M-6-114L-6-6H-46ZM1-102L43-6H1Z'));
 const plane=(x,y,s,r)=>tile(x,y,s,pathD(d,'M0 2L180-62L78 37L69 62L48 22Z')+pathD(p,'M0 2L180-62L48 22ZM47 21L180-62L81 40Z')+pathD(m,'M48 22L180-62L69 31L69 62Z'),r);
 const flower=(x,y,s,angle,c)=>tile(x,y,s,pen(d,10,'M0 0Q-10 97 0 350')+pathD(d,'M0 174Q-66 157-87 62Q-18 79 0 174ZM0 239Q60 180 69 122Q-3 132 0 239Z')+pathD(c,'M-88-87Q-46-91-38-76Q4-98 33-71Q58-87 91-64Q86 11 0 20Q-73 15-88-87Z')+pathD(a,'M-61-77Q-32-80-7-67L36-89Q28-8-8 8Z')+dot(0,-43,13,d)+many(5,k=>dot(k*9-19,-51-(k%2)*7,3,p)),angle);
 const drum=(x,y,s,r)=>tile(x,y,s,pathD(a,'M-130 0H130L111 210H-111Z')+pathD(m,'M12 0H130L111 210H13Z')+pen(p,6,'M-107 185L-74 37L-37 189L0 39L37 189L74 37L107 185')+rect(-115,185,230,22,d)+rect(-136,-5,272,49,d,10)+'<ellipse rx="136" ry="31" fill="'+p+'"/>'+pen(d,6,'M-104 196Q5 218 104 196'),r);
 const signal=(x,y,s,f)=>tile(x,y,s,many(3,k=>pen(f,6,`M-${k*33+25} -${k*33+25}Q-${k*67+50} 0 -${k*33+25} ${k*33+25}M${k*33+25} -${k*33+25}Q${k*67+50} 0 ${k*33+25} ${k*33+25}`))+dot(0,0,18,f)+pen(d,8,'M0 18V78M-58 486L0 65L58 486M-12 158L21 202L-24 263L36 325L-48 398L54 465M12 158L-21 202L24 263L-36 325L48 398L-54 465')+rect(-54,103,108,9,d)+rect(-40,75,80,9,d));
 const deck=pathD(d,'M-90 546L238 502L490 576L698 532L1090 510V720H-90Z');
 switch(i){
  case 0:
   return sun(703,237,224,a)+birds(193,94,1,d)+birds(282,58,.63,d)+birds(388,97,.7,d)+hills(0,247,l)+hills(-370,298,m)+surf(343,703,m,l,b,p)+boat(628,360,.89)+boat(861,350,.49)+
   pathD(p,'M0 475Q300 437 484 502T1092 477V710H0Z')+pathD(b,'M0 487Q300 454 484 515T1092 490V710H0Z')+deck+
   tile(270,356,1,pen(d,15,'M-81-61L-109 180M76-61L102 202M-98 118L76-22M-73-22L89 131M105-27L313 193M106-78L328 145M-88-45V-211')+pathD(a,'M-95-212L-15-195L-95-170Z')+rect(-140,-37,279,20,d)+pathD(a,'M-106-163H106L87-38H-87Z')+rect(-122,-177,244,16,d)+pathD(d,'M-96-145H91L82-100H-90Z')+rect(-17,-148,10,48,p)+rect(41,-148,9,48,p)+rect(-64,-79,120,9,p)+pen(d,5,'M112-40V-85H151V-38M-129-84V-43M-129-84H110'))+palm(1056,205,1.13,d,8);
  case 1:
   return night(738,105)+horizon(218,d,m,l)+many(14,k=>rect(k*82,260+(k%3)*30,75,262,k%2?l:m)+many(4,t=>rect(k*82+13+(t%2)*26,297+(k%3)*30+Math.floor(t/2)*45,16,29,(t+k)%4===0?b:d)))+
    palm(950,186,.91,d,-6)+palm(78,185,.86,d,4)+rect(0,484,1080,211,d)+rect(0,523,1080,12,l)+
    tile(114,228,1,rect(0,0,612,247,a,36)+rect(96,-19,267,25,p)+rect(3,12,606,144,d,31)+rect(14,55,586,97,m,14)+many(6,k=>rect(k*69+14,57,56,90,k%3===0?p:l,4))+
    rect(440,55,63,177,d)+rect(449,62,46,83,b)+rect(515,58,83,89,l,6)+rect(0,167,436,17,p)+rect(-9,219,446,14,d)+rect(509,215,112,21,d)+rect(556,179,46,18,p,6)+
    label(540,42,23,p,'MAIN','middle',1)+label(272,41,24,p,'EL SEGUNDO','middle',2)+label(359,213,18,d,'TB02')+
    [115,378].map(x=>dot(x,239,52,d)+dot(x,239,29,l)+dot(x,239,16,d)).join(''))+
    rect(816,234,8,248,d)+rect(771,154,98,94,d,12)+display('BUS',779,177,81,44,b)+pathD(p,'M0 557H699L736 570H0Z');
  case 2:
   return sun(343,222,210,p)+pathD(a,'M98 188L862 131L862 142Z')+horizon(277,d,m,l)+signal(347,159,1.35,a)+signal(864,137,.77,d)+signal(90,257,.62,d)+
    many(10,k=>house(52+k*116,503+(k%3)*18,.98+(k%3)*.3,d,m,k%2?b:p))+deck+flash(616,151,37,a)+flash(693,115,15,d)+birds(708,256,.77,d)+birds(630,280,.45,d);
  case 3:
   return sun(828,196,168,a)+clouds(20,320,1.17,p)+clouds(829,381,1.49,p)+clouds(326,416,1.04,l)+horizon(393,d,m,l)+
   tile(240,158,1,pen(p,13,'M-400 8H145M-400 37H185')+pathD(d,'M0-55H38L108-4H243L137-98H195L343-4H461Q495-4 522 15Q544 35 505 37H355L178 135H126L245 37H109L18 18Z')+rect(167,10,301,8,p)+rect(470,6,27,9,p),-16)+
   tile(376,498,1,pathD(d,'M-372 100Q-63-262 260-214Q-140-164-372 100ZM368 100Q59-262-264-214Q137-164 368 100Z')+
    pathD(d,'M-214-101H214L146-62H-146Z')+rect(-157,-124,314,22,a)+rect(-45,-65,90,178,d)+many(21,k=>rect(-145+k*14,-124,5,23,d)))+deck;
  case 4:
   return sun(367,240,230,p)+birds(107,109,.67,d)+birds(200,69,1.03,d)+birds(756,123,.74,d)+horizon(260,d,m,l)+
    many(8,k=>house(k*139+38,412+k%3*24,1.12,m,b,p))+pathD(l,'M-5 390Q407 309 1090 505V720H-5Z')+
    pathD(m,'M-5 589Q535 383 1090 455V718H-5Z')+flower(939,194,1.02,-6,p)+flower(150,255,.99,-20,a)+flower(449,156,1.41,12,a)+flower(669,314,1.02,19,p)+flower(266,455,.91,-8,p)+flower(536,498,.57,-20,a)+deck;
  case 5:
   return sun(764,218,178,p)+hills(0,313,l)+surf(399,785,m,l,b,p)+boat(638,394,.66)+deck+
   plane(622,147,1.39,-5)+plane(813,215,.84,12)+plane(471,83,.72,6)+plane(545,252,.42,2)+
   pen(p,5,'M0 141Q217 224 398 164T622 147')+
   tile(165,222,1,rect(154,194,40,215,d)+pathD(a,'M0 119Q0 0 108 0H293Q390 0 390 111V207H0Z')+pathD(d,'M192 207V106Q192 0 293 0Q390 0 390 111V207Z')+rect(219,79,152,21,b,7)+rect(78,-94,16,219,d)+rect(-12,-94,97,54,d)+dot(87,113,19,d)+dot(87,113,8,b)+rect(-16,203,433,23,d)+label(91,187,32,p,'POST','middle',5));
  case 6:
   return sun(647,241,220,a)+many(13,k=>tile(647,241,1,rect(-5,-252,10,30,a),k*17-90))+hills(0,340,l)+surf(383,647,m,l,b,p)+palm(951,198,.89,d,-9)+palm(95,215,1.12,d,11)+deck+
   drum(242,350,1.18,-8)+drum(562,391,.87,7)+tile(280,272,1,rect(-6,-250,12,247,d,6)+dot(0,0,15,d),37)+tile(521,323,1,rect(-6,-256,12,257,d,6)+dot(0,0,15,d),60)+flash(179,226,30,d)+flash(480,202,36,p)+flash(726,296,25,p);
  case 7:
   return night(762,135)+horizon(259,d,m,l)+palm(68,203,.98,d,-11)+palm(1026,203,1.11,d,6)+
    tile(111,273,1,rect(0,52,712,209,d)+pathD(d,'M-70 50L62-44H448L553-130L781 50Z')+rect(0,53,397,10,a)+
     rect(51,99,261,112,p)+many(5,k=>rect(75+51*k,99,6,113,d))+rect(50,139,264,6,d)+pathD(m,'M369 49L552-100L736 49V263H369Z')+rect(428,56,221,206,d)+
     rect(488,105,102,156,p)+rect(495,112,88,151,a)+dot(569,204,6,d)+rect(346,251,348,18,d)+rect(404,270,303,22,d)+
     pathD(b,'M490 260H589L427 440H159Z')+flash(539,66,27,p)+rect(393,56,10,197,d)+rect(668,56,10,197,d))+rect(0,598,1080,85,d);
 }
}
function stamp(x,y,size,face,d,p){
 const s=size/32;
 return rect(x-24,y-24,size+48,size+48,d)+rect(x-17,y-17,size+34,size+34,p)+
 many(11,k=>[0,1].map(v=>dot(x+size*(k/10),y-17+v*(size+34),5,d)+dot(x-17+v*(size+34),y+size*(k/10),5,d)).join(''))+
 tile(x,y,s,face);
}
function rosette(x,y,r,ink){
 return tile(x,y,r,many(50,i=>group(`rotate(${i*3.6})`,'<ellipse rx=".98" ry=".76" fill="none" stroke="'+ink+'" stroke-width=".004"/>')));
}
function poster(i,pa,face,id){
 const [d,b,a,m,l,p]=pa,[collection,setting,lines]=issues[i];
 return shape(1080,1350,
   rect(0,0,1080,1350,b)+tile(0,551,1,landscape(i,pa))+
   burst(71,63,27,a)+display('Nouns Money',116,41,307,43,d)+label(1033,76,34,d,'TOWN BLESSINGS   /   '+id,'end',1)+rect(45,104,990,4,d)+
   lines.map((word,k)=>display(word,43,141+134*k,Math.min(991,(word.length+1)*99),123,d)).join('')+
   rect(0,1170,1080,180,d)+stamp(768,891,256,face,d,p)+
   label(45,1210,25,p,'POINTCAST   /   EL SEGUNDO, CA','start',2)+label(1034,1210,25,p,setting.toUpperCase(),'end',2)+
   rect(45,1230,990,2,p)+display(collection,44,1254,Math.min(collection.length*31,497),51,p)+label(1034,1296,27,p,notice,'end'));
}
function note(i,pa,face,id){
 const [d,b,a,m,l,p]=pa,[collection,setting,lines]=issues[i];
 const framed=rect(0,0,1600,800,d)+rect(18,18,1564,764,b)+rect(24,24,1552,752,d)+rect(31,31,1538,738,b);
 return shape(1600,800,framed+
   '<defs><clipPath id="window"><rect x="582" y="302" width="979" height="368"/></clipPath></defs>'+
   '<g clip-path="url(#window)">'+group('translate(580 315) scale(.91 .585)',landscape(i,pa))+'</g>'+
   tile(90,91,1,burst(0,0,34,a))+display('Nouns Money',147,60,361,57,d)+
   rect(54,146,477,4,d)+rect(54,154,477,2,d)+
   rosette(294,401,245,m)+rosette(294,401,226,d)+
   rect(124,231,340,340,d)+rect(132,239,324,324,p)+tile(134,241,10,face)+
   label(292,658,24,d,'EL SEGUNDO   /   CALIFORNIA','middle',1)+
   rect(547,42,4,622,d)+rect(555,42,2,622,d)+
   lines.map((word,j)=>display(word,605,62+82*j,Math.min(848,(word.length+1)*77),75,d)).join('')+
   rect(31,669,1538,100,d)+
   label(55,709,28,p,'TOWN BLESSINGS     /     '+id,'start',1)+
   label(55,750,27,p,notice)+
   display(collection,601,696,Math.min(collection.length*30,553),46,p)+
   label(1544,728,26,p,'POINTCAST.XYZ','end',2)+burst(1270,718,26,a));
}

function png(svg) {
 const doc = new Resvg(svg, { font: {fontBuffers:[letterpress], defaultFontFamily:'Pixelify Sans'} });
 const result = doc.render(), bytes = Buffer.from(result.asPng());
 result.free();doc.free();
 return bytes;
}
function write(file,bytes,w,h) {
 fs.writeFileSync(path.join(out,file),bytes);
 return {path:file,bytes:bytes.length,sha256:digest(bytes),width:w,height:h,mediaType:'image/png'};
}
const items=[];
for(const [i,issue] of issues.entries()){
 const [collection,setting,lines,palette,body,acc,head,glasses,alt] = issue;
 const id='TB0'+(i+1),traits=['body-'+body,'accessory-'+acc,'head-'+head,'glasses-'+glasses];
 const background='#'+nouns.bgcolors[i%2];
 const face=portrait(traits,background), pa=palette.split(' ').map(c=>'#'+c);
 const posterData=png(poster(i,pa,face,id));
 const artwork=write('art/'+id+'.png',posterData,1080,1350);
 const bill=write('note/'+id+'.png',png(note(i,pa,face,id)),1600,800);
 await sharp(posterData).resize(576,720).webp({quality:91}).toFile(path.join(out,'thumb/'+id+'.webp'));
 items.push({id,title:lines.join(' '),collection,series:'Town Blessings',collectionStatus:i?'concept':'founding',setting,...artwork,note:bill,traits,background,alt});
}
const manifest={schema:'pointcast.art-collection/v1',title:'Nouns Money — Town Blessings',
 url:'https://pointcast.xyz/chain/posters/?edition=town-blessings',reader:'https://pointcast.xyz/pray/town-blessings/',
 license:'CC0-1.0',notice,description:'Eight original wishes for El Segundo. Each pairs a poster and a pocket art note with one complete Noun assembled from the official CC0 traits. Good for Nothing is the founding collection. The other seven are concepts.',
 source:'https://github.com/nounsDAO/nouns-monorepo/blob/ea52c35ddaffec148d05e4688f5ea6e9e76fee2f/packages/nouns-assets/src/image-data.json',sourceSHA256:digest(traitBytes),items};
const bytes=Buffer.from(JSON.stringify(manifest,null,2)+'\n');
fs.writeFileSync(path.join(out,'manifest.json'),bytes);
console.log('Town Blessings',bytes.length,digest(bytes));
