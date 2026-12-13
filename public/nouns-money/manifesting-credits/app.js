const FIELDS=['background','body','accessory','head','glasses'];
const SKIN_META={
  weather:{
    kicker:'APPLE WEATHER EDITION · PROSPERITY FORECAST',badge:'SKY LIVE',tag:'SKY',
    liners:['Mostly Sunny · Sweet Love','Golden Hour · Warm Breeze','Clear Morning · Good Times','Sunshower · Prism Clearing','Coastal Glow · Easy Miles','Starry Porch · Quiet Joy'],
    palettes:[
      {name:'Golden Hour',sky:'golden',stops:['#1a4f8b','#4d82b8','#d99058','#f2b866'],accent:'#fbbf24',accentInk:'#0e1b2e',trim:'rgba(255,255,255,0.34)',warm:'#fb923c',gold:'#fde68a',lever:'linear-gradient(135deg,#fff9eb 0%,#fde68a 100%)',leverInk:'#132238',orn:['#fde68a','#fb923c','#93c5fd']},
      {name:'Clear Morning',sky:'morning',stops:['#0e4b8c','#2575c4','#5fa8e6','#9cd1f7'],accent:'#7dd3fc',accentInk:'#092038',trim:'rgba(255,255,255,0.38)',warm:'#38bdf8',gold:'#fef08a',lever:'linear-gradient(135deg,#ffffff 0%,#e0f2fe 100%)',leverInk:'#0b2545',orn:['#ffffff','#bae6fd','#fde047']},
      {name:'Sunshower Prism',sky:'sunshower',stops:['#1f3b64','#396394','#6d8cb3','#c8a882'],accent:'#93c5fd',accentInk:'#0d1b2e',trim:'rgba(255,255,255,0.32)',warm:'#fbbf24',gold:'#fde68a',lever:'linear-gradient(135deg,#f8fafc 0%,#dbeafe 100%)',leverInk:'#0f213a',orn:['#93c5fd','#fde68a','#f9a8d4']},
      {name:'Warm Twilight',sky:'twilight',stops:['#131b3a','#35386e','#89537b','#df866c'],accent:'#fda4af',accentInk:'#19132b',trim:'rgba(255,255,255,0.30)',warm:'#fb7185',gold:'#fde68a',lever:'linear-gradient(135deg,#fff1f2 0%,#fed7aa 100%)',leverInk:'#1e1633',orn:['#fda4af','#fde68a','#c4b5fd']},
      {name:'Coastal Breeze',sky:'breeze',stops:['#0b5a75','#1d84a6','#56b4cc','#a4dce4'],accent:'#67e8f9',accentInk:'#092430',trim:'rgba(255,255,255,0.36)',warm:'#34d399',gold:'#fef08a',lever:'linear-gradient(135deg,#f0fdfa 0%,#cffafe 100%)',leverInk:'#0a2936',orn:['#67e8f9','#6ee7b7','#fef08a']},
      {name:'Starry Porch',sky:'starry',stops:['#081022','#122142','#1e3561','#2c4c7c'],accent:'#bae6fd',accentInk:'#091426',trim:'rgba(255,255,255,0.28)',warm:'#93c5fd',gold:'#fde68a',lever:'linear-gradient(135deg,#f8fafc 0%,#e0f2fe 100%)',leverInk:'#091529',orn:['#fde68a','#bae6fd','#c4b5fd']}
    ]
  },
  '73':{
    kicker:'SWEET LOVE ’73 · HI-FI STEREO',badge:'HI-FI ’73',tag:'73',
    liners:['Side A · Living Room Hi-Fi','Warm Tubes · Dark Side Glow','Walnut Cabinet · 33⅓ RPM','Midnight Velvet · Sweet Love','Brass Dial · Analog Gold','Needle Drop · Good Times'],
    palettes:[
      {name:'Amber Tube',accent:'#f3b544',accentInk:'#171210',trim:'#d9a03d',warm:'#e86a47',gold:'#f6c453',lever:'linear-gradient(135deg,#e53935 0%,#f59e0b 52%,#fdd835 100%)',leverInk:'#171210',orn:['#f6c453','#e86a47','#67e8f9']},
      {name:'Prism Velvet',accent:'#f59e0b',accentInk:'#171210',trim:'#e879f9',warm:'#fb7185',gold:'#fde047',lever:'linear-gradient(135deg,#ec4899 0%,#f59e0b 54%,#fde047 100%)',leverInk:'#171210',orn:['#fb7185','#fde047','#38bdf8']},
      {name:'Honey Brass',accent:'#eab308',accentInk:'#171210',trim:'#ca8a04',warm:'#f97316',gold:'#facc15',lever:'linear-gradient(135deg,#d97706 0%,#eab308 55%,#fef08a 100%)',leverInk:'#171210',orn:['#facc15','#fb923c','#86efac']},
      {name:'Burnt Copper',accent:'#fb923c',accentInk:'#171210',trim:'#ea580c',warm:'#f43f5e',gold:'#fdba74',lever:'linear-gradient(135deg,#dc2626 0%,#ea580c 52%,#fdba74 100%)',leverInk:'#171210',orn:['#fdba74','#f43f5e','#fde047']},
      {name:'Moss & Gold',accent:'#f4c44e',accentInk:'#171210',trim:'#4ade80',warm:'#f59e0b',gold:'#fde047',lever:'linear-gradient(135deg,#16a34a 0%,#eab308 55%,#fde047 100%)',leverInk:'#171210',orn:['#4ade80','#fde047','#fb923c']}
    ]
  },
  '75':{
    kicker:'JUKEBOX ’75 · DINER & MIXTAPE',badge:'JUKE ’75',tag:'75',
    liners:['Corner Booth · Track B4','Chrome Arch · Honey Glow','Late-Night Diner · 45 RPM','Cherry Lights · Mixtape Side B','Neon Counter · Good Times','Nickel Slot · Sweet Chorus'],
    palettes:[
      {name:'Cherry Chrome',accent:'#ff8a5b',accentInk:'#1a0f12',trim:'#56cfe1',warm:'#f6bd60',gold:'#ffd166',lever:'linear-gradient(135deg,#ff5d73 0%,#ff9f43 55%,#ffd166 100%)',leverInk:'#1a0e12',orn:['#ff5d73','#ffd166','#56cfe1']},
      {name:'Seafoam Diner',accent:'#5eead4',accentInk:'#131819',trim:'#f59e0b',warm:'#fb7185',gold:'#fde047',lever:'linear-gradient(135deg,#14b8a6 0%,#5eead4 52%,#fef08a 100%)',leverInk:'#131819',orn:['#5eead4','#fb7185','#fde047']},
      {name:'Butterscotch 45',accent:'#fbbf24',accentInk:'#1a0f12',trim:'#fb7185',warm:'#f97316',gold:'#fde047',lever:'linear-gradient(135deg,#f97316 0%,#fbbf24 52%,#fef08a 100%)',leverInk:'#1a0f12',orn:['#fbbf24','#ff5d73','#67e8f9']},
      {name:'Tangerine Booth',accent:'#fb923c',accentInk:'#1a0f12',trim:'#38bdf8',warm:'#f43f5e',gold:'#fcd34d',lever:'linear-gradient(135deg,#f43f5e 0%,#fb923c 55%,#fcd34d 100%)',leverInk:'#1a0f12',orn:['#fb923c','#38bdf8','#fcd34d']},
      {name:'Velvet Coral',accent:'#f472b6',accentInk:'#1a0f12',trim:'#fbbf24',warm:'#fb923c',gold:'#fde047',lever:'linear-gradient(135deg,#ec4899 0%,#fb923c 55%,#fde047 100%)',leverInk:'#1a0f12',orn:['#f472b6','#fde047','#5eead4']}
    ]
  },
  '78':{
    kicker:'SUMMER ’78 · INSTANT GOOD TIMES',badge:'PORCH ’78',tag:'78',
    liners:['Golden Hour · Porch Swing','Sun-Faded Print · July ’78','Backyard Radio · Lemonade','Polaroid Pocket · Warm Film','Screen Door · Summer Breeze','Kodachrome · Easy Afternoon'],
    palettes:[
      {name:'Terracotta Porch',accent:'#c8562b',accentInk:'#fffdf7',trim:'#df9a38',warm:'#d9822b',gold:'#9a5506',lever:'linear-gradient(135deg,#c8562b 0%,#e09f3e 100%)',leverInk:'#fffdf7',orn:['#c8562b','#df9a38','#4f772d']},
      {name:'Harvest Sun',accent:'#b45309',accentInk:'#fffdf7',trim:'#d97706',warm:'#c2410c',gold:'#92400e',lever:'linear-gradient(135deg,#b45309 0%,#eab308 100%)',leverInk:'#fffdf7',orn:['#d97706','#c2410c','#65a30d']},
      {name:'Avocado Shade',accent:'#2f6b4f',accentInk:'#fffdf7',trim:'#d97706',warm:'#c8562b',gold:'#8c4a08',lever:'linear-gradient(135deg,#2f6b4f 0%,#588157 60%,#d99b38 100%)',leverInk:'#fffdf7',orn:['#3a7d5c','#e09f3e','#c8562b']},
      {name:'Cinnamon Film',accent:'#a63a2b',accentInk:'#fffdf7',trim:'#e09f3e',warm:'#c8562b',gold:'#9a4d09',lever:'linear-gradient(135deg,#a63a2b 0%,#d97706 100%)',leverInk:'#fffdf7',orn:['#a63a2b','#e09f3e','#588157']},
      {name:'Apricot Drift',accent:'#c2591a',accentInk:'#fffdf7',trim:'#4d7c0f',warm:'#d97706',gold:'#92400e',lever:'linear-gradient(135deg,#c2591a 0%,#ea9a3e 100%)',leverInk:'#fffdf7',orn:['#ea9a3e','#4d7c0f','#c2591a']}
    ]
  },
  atelier:{
    kicker:'NOUNS MONEY · PRINT ATELIER',badge:'PAPER',tag:'PR',
    liners:['Cotton Stock · First Impression','Letterpress Proof · Ink & Gold','Small-Circle Mint · Hand-Set','Atelier Sheet · Warm Ink','Workshop Folio · CC0 Edition','Broadside Press · No Cash Value'],
    palettes:[
      {name:'Mint Emerald',accent:'#046c4e',accentInk:'#ffffff',trim:'#046c4e',warm:'#b45309',gold:'#9a4706',lever:'linear-gradient(135deg,#046c4e 0%,#0f8a65 100%)',leverInk:'#ffffff',orn:['#046c4e','#b45309','#1b1814']},
      {name:'Ochre Press',accent:'#9a4706',accentInk:'#ffffff',trim:'#b45309',warm:'#046c4e',gold:'#9a4706',lever:'linear-gradient(135deg,#9a4706 0%,#c76b16 100%)',leverInk:'#ffffff',orn:['#b45309','#1b1814','#046c4e']},
      {name:'Cobalt Proof',accent:'#1d4ed8',accentInk:'#ffffff',trim:'#1d4ed8',warm:'#b45309',gold:'#9a4706',lever:'linear-gradient(135deg,#1d4ed8 0%,#2563eb 100%)',leverInk:'#ffffff',orn:['#1d4ed8','#b45309','#1b1814']},
      {name:'Burgundy Stamp',accent:'#9f1239',accentInk:'#ffffff',trim:'#9f1239',warm:'#b45309',gold:'#9a4706',lever:'linear-gradient(135deg,#9f1239 0%,#be123c 100%)',leverInk:'#ffffff',orn:['#9f1239','#b45309','#1b1814']},
      {name:'Pine Print',accent:'#166534',accentInk:'#ffffff',trim:'#15803d',warm:'#a16207',gold:'#854d0e',lever:'linear-gradient(135deg,#166534 0%,#15803d 100%)',leverInk:'#ffffff',orn:['#15803d','#a16207','#1b1814']}
    ]
  }
};
const PRESS_KEYS=[
  {name:'C Maj9',base:[261.63,329.63,392.00,493.88,587.33],jack:[261.63,329.63,392.00,493.88,659.25],tick:261.63},
  {name:'D Maj9',base:[293.66,369.99,440.00,554.37,659.25],jack:[293.66,369.99,440.00,554.37,739.99],tick:293.66},
  {name:'Eb Maj9',base:[311.13,392.00,466.16,587.33,698.46],jack:[311.13,392.00,466.16,587.33,783.99],tick:311.13},
  {name:'F Maj9',base:[349.23,440.00,523.25,659.25,783.99],jack:[349.23,440.00,523.25,659.25,880.00],tick:349.23},
  {name:'G Maj9',base:[392.00,493.88,587.33,739.99,880.00],jack:[392.00,493.88,587.33,739.99,987.77],tick:392.00},
  {name:'Bb Maj9',base:[233.08,293.66,349.23,440.00,523.25],jack:[233.08,293.66,349.23,440.00,587.33],tick:233.08}
];
const NOUNS=[
  {name:'Prism Rainbow',pillar:'good',credits:65,seed:{background:0,body:18,accessory:33,head:170,glasses:2},note:'White light splits into every color you need today. Shine on, my sweet love.'},
  {name:'Blue Diamond',pillar:'gem',credits:60,seed:{background:0,body:21,accessory:70,head:66,glasses:17},note:'Shine on you crazy diamond — your dream is rare and completely real.'},
  {name:'Gold Coin',pillar:'gold',credits:55,seed:{background:1,body:28,accessory:57,head:96,glasses:11},note:'Warm analog gold poured straight into your next joyful step.'},
  {name:'Lucky Clover',pillar:'green',credits:50,seed:{background:0,body:10,accessory:70,head:51,glasses:6},note:'Breathe in the air — steady green roots turn small days into good times.'},
  {name:'Big Heart',pillar:'good',credits:70,seed:{background:1,body:23,accessory:70,head:101,glasses:15},note:'All the sweet love in this circle is folded right inside this note.'},
  {name:'Treasure Chest',pillar:'gold',credits:80,seed:{background:1,body:27,accessory:70,head:239,glasses:20},note:'Overflowing abundance — plenty for you and plenty to pass down the porch!'},
  {name:'Pacific Sunset',pillar:'gold',credits:55,seed:{background:1,body:28,accessory:57,head:201,glasses:3},note:'Golden hour is yours — roll the windows down and enjoy every mile.'},
  {name:'Warm Mug',pillar:'good',credits:45,seed:{background:1,body:6,accessory:70,head:133,glasses:13},note:'Put a favorite record on, pour something warm, and win five easy minutes.'},
  {name:'Bonsai Tree',pillar:'green',credits:50,seed:{background:0,body:1,accessory:70,head:19,glasses:22},note:'Gentle craft wins the decade. Proud of the care you bring.'},
  {name:'Ruby Diamond',pillar:'gem',credits:65,seed:{background:1,body:14,accessory:57,head:67,glasses:15},note:'Unshakeable warmth & grit — your friends are right here cheering.'},
  {name:'Cheerful Frog',pillar:'green',credits:45,seed:{background:0,body:9,accessory:57,head:89,glasses:6},note:'Leap right over perfectionism — messy good times beat waiting forever.'},
  {name:'Celebration Cake',pillar:'good',credits:65,seed:{background:1,body:24,accessory:57,head:28,glasses:19},note:'Already saving the corner piece with extra frosting for your win!'}
];
const PRESETS=[
  {id:'sweet-love',name:'Gems, Golds, Greens & Good',stops:NOUNS.slice(0,6).map((n,i)=>({id:'s'+i,...n}))},
  {id:'golden-hour',name:'Golden Hour Vinyl & Porch',stops:NOUNS.slice(6,12).map((n,i)=>({id:'g'+i,...n}))}
];
const PROMPTS=[
  'Remembering all the good times ahead — shine on, my sweet love!',
  'Put on a favorite record, pour something warm, and enjoy five cozy minutes.',
  'No rush, no pressure — just genuine good energy cheering you home.',
  'Gems, golds, greens, and sweet love: you are already doing better than you think.'
];
const KEY='nm_good_times_v5';
const APP_ROOT=new URL('./',import.meta.url);
const LOOM_ROOM='https://pointcast.xyz/loom?to=%23manifesting-credits#thread';

let imgData=null;const svgCache=new Map();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const randSeed=()=>({background:Math.floor(Math.random()*2),body:Math.floor(Math.random()*30),accessory:Math.floor(Math.random()*143),head:Math.floor(Math.random()*254),glasses:Math.floor(Math.random()*23)});
const headName=i=>{const n=imgData?.images?.heads?.[i]?.filename;return n?n.replace(/^head-/,'').replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase()):'Noun #'+i;};
const normSkin=s=>s==='polaroid'?'78':s==='sky'?'weather':(['weather','73','75','78','atelier'].includes(s)?s:'73');
const freshCode=()=>Math.floor(1000+Math.random()*9000);

function mulberry32(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(str){let h=2166136261>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}

function buildOrnamentSvg(motif,rng,cols){
  const [c1,c2,c3]=cols;
  if(motif==='halo'){
    const cx=Math.round(140+rng()*240),cy=Math.round(30+rng()*90);
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><circle cx="'+cx+'" cy="'+cy+'" r="145" fill="'+c1+'" opacity="0.16"/><circle cx="'+cx+'" cy="'+cy+'" r="88" fill="none" stroke="'+c2+'" stroke-width="1.5" opacity="0.34"/><path d="M -10 420 Q 160 365 290 400 T 540 375" fill="none" stroke="'+c3+'" stroke-width="2" opacity="0.30"/></svg>';
  }
  if(motif==='prism'){
    const y0=Math.round(40+rng()*140),ang=Math.round(-12+rng()*24);
    const rays=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#9c27b0'];
    const lines=rays.map((rc,i)=>'<line x1="170" y1="'+y0+'" x2="540" y2="'+(y0+(i-2.5)*28+ang*2)+'" stroke="'+rc+'" stroke-width="'+(4+i%2)+'" stroke-linecap="round" opacity="0.72"/>').join('');
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><line x1="-10" y1="'+(y0+18)+'" x2="152" y2="'+y0+'" stroke="#fff7e6" stroke-width="3.5" opacity="0.7"/><polygon points="150,'+(y0-36)+' 192,'+(y0+34)+' 112,'+(y0+34)+'" fill="none" stroke="'+c1+'" stroke-width="2.5" opacity="0.85"/>'+lines+'</svg>';
  }
  if(motif==='vinyl'){
    const cx=rng()>0.5?490:30,cy=Math.round(70+rng()*120);let rings='';
    for(let r=42;r<=210;r+=16)rings+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+(r%32===10?c1:c2)+'" stroke-width="1.4" opacity="'+(0.28+(r%48===0?0.2:0))+'"/>';
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+rings+'<circle cx="'+cx+'" cy="'+cy+'" r="32" fill="'+c1+'" opacity="0.32"/><circle cx="'+cx+'" cy="'+cy+'" r="7" fill="'+c3+'" opacity="0.7"/></svg>';
  }
  if(motif==='sunburst'){
    const cx=Math.round(130+rng()*260),cy=Math.round(-10+rng()*55),cnt=11+Math.floor(rng()*6);let rays='';
    for(let i=0;i<cnt;i++){const a=(Math.PI*(i+0.5))/cnt;const x2=Math.round(cx+Math.cos(a)*540),y2=Math.round(cy+Math.sin(a)*540);rays+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(i%2?c1:c2)+'" stroke-width="'+(2+i%3)+'" opacity="0.34"/>';}
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+rays+'<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="none" stroke="'+c1+'" stroke-width="2" opacity="0.5"/></svg>';
  }
  if(motif==='ribbon'){
    const yBase=Math.round(28+rng()*65),amp=Math.round(20+rng()*32);
    const p=dy=>'M -20 '+(yBase+dy)+' Q 130 '+(yBase+dy-amp)+' 260 '+(yBase+dy)+' T 540 '+(yBase+dy);
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="'+p(0)+'" fill="none" stroke="'+c1+'" stroke-width="10" opacity="0.55"/><path d="'+p(13)+'" fill="none" stroke="'+c2+'" stroke-width="8" opacity="0.5"/><path d="'+p(25)+'" fill="none" stroke="'+c3+'" stroke-width="6" opacity="0.45"/></svg>';
  }
  if(motif==='jukebox'){
    let bulbs='';for(let i=0;i<11;i++){const bx=30+i*46;bulbs+='<circle cx="'+bx+'" cy="18" r="3.5" fill="'+(i%2?c2:c1)+'" opacity="0.82"/>';}
    return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M 14 220 L 14 78 Q 14 14 82 14 L 438 14 Q 506 14 506 78 L 506 220" fill="none" stroke="'+c3+'" stroke-width="3" opacity="0.65"/><path d="M 24 210 L 24 84 Q 24 24 86 24 L 434 24 Q 496 24 496 84 L 496 210" fill="none" stroke="'+c1+'" stroke-width="2" opacity="0.55"/>'+bulbs+'</svg>';
  }
  let stars='';
  for(let i=0;i<12;i++){
    const sx=Math.round(26+rng()*468),sy=Math.round(24+rng()*470),sr=Math.round(4+rng()*7);
    const sc=i%3===0?c1:i%3===1?c2:c3;
    stars+='<path d="M'+sx+' '+(sy-sr)+' L'+(sx+sr*0.28)+' '+(sy-sr*0.28)+' L'+(sx+sr)+' '+sy+' L'+(sx+sr*0.28)+' '+(sy+sr*0.28)+' L'+sx+' '+(sy+sr)+' L'+(sx-sr*0.28)+' '+(sy+sr*0.28)+' L'+(sx-sr)+' '+sy+' L'+(sx-sr*0.28)+' '+(sy-sr*0.28)+' Z" fill="'+sc+'" opacity="0.68"/>';
  }
  return '<svg viewBox="0 0 520 520" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="4" fill="'+c1+'" opacity="0.7"/><circle cx="502" cy="18" r="4" fill="'+c1+'" opacity="0.7"/><circle cx="18" cy="502" r="4" fill="'+c1+'" opacity="0.7"/><circle cx="502" cy="502" r="4" fill="'+c1+'" opacity="0.7"/>'+stars+'</svg>';
}

function generatePress(skin,code){
  const s=normSkin(skin),sm=SKIN_META[s]||SKIN_META['73'];
  const rng=mulberry32(hashStr(s+'::'+code));
  const pal=sm.palettes[Math.floor(rng()*sm.palettes.length)];
  const liner=sm.liners[Math.floor(rng()*sm.liners.length)];
  const key=PRESS_KEYS[Math.floor(rng()*PRESS_KEYS.length)];
  const motifPool=s==='weather'?['halo','sunburst','starlight']:s==='73'?['prism','vinyl','sunburst','starlight']:s==='75'?['jukebox','vinyl','ribbon','starlight']:s==='78'?['ribbon','sunburst','starlight','vinyl']:['starlight','ribbon','sunburst'];
  const motif=motifPool[Math.floor(rng()*motifPool.length)];
  const hue=Math.round(-13+rng()*26),sat=(0.94+rng()*0.24).toFixed(2),bri=(0.95+rng()*0.13).toFixed(2),sep=(0.03+rng()*0.14).toFixed(2);
  const posX=Math.round(35+rng()*30),posY=Math.round(28+rng()*44),flip=rng()>0.52?-1:1;
  return {skin:s,code,id:sm.tag+'·'+code,slug:s+'-'+code,pal,liner,key,motif,filter:'hue-rotate('+hue+'deg) saturate('+sat+') brightness('+bri+') sepia('+sep+')',pos:posX+'% '+posY+'%',flip,ornSvg:buildOrnamentSvg(motif,rng,pal.orn)};
}

let currentPress=null;
const skyEl=document.getElementById('sky-canvas'),skyCtx=skyEl?.getContext('2d');
let skyRaf=null,skyParts={},skySig='';

function seedSkyParticles(sky,code){
  let a=(code*2654435761)>>>0;
  const rnd=()=>{a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
  const clouds=Array.from({length:7},(_,i)=>({x:rnd(),y:0.06+rnd()*0.36,r:95+rnd()*145,sp:0.000018+rnd()*0.000032,op:(sky==='starry'?0.07:0.14)+rnd()*0.12,ph:i*1.1}));
  const stars=Array.from({length:sky==='starry'?75:sky==='twilight'?38:16},()=>({x:rnd(),y:rnd()*0.56,r:0.8+rnd()*1.6,ph:rnd()*Math.PI*2,sp:0.0014+rnd()*0.0022}));
  const drops=sky==='sunshower'?Array.from({length:42},()=>({x:rnd(),y:rnd(),len:14+rnd()*20,sp:0.004+rnd()*0.004})):[];
  skyParts={clouds,stars,drops,sunX:0.68+(rnd()-0.5)*0.24,sunY:0.16+rnd()*0.12};
}

function drawSkyFrame(ts=0){
  if(!skyEl||!skyCtx||st.skin!=='weather'||st.highContrast){skyRaf=null;return;}
  const w=skyEl.width,h=skyEl.height,pal=currentPress?.pal,stops=pal?.stops||['#1a4f8b','#4d82b8','#d99058','#f2b866'],sky=pal?.sky||'golden';
  const g=skyCtx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,stops[0]);g.addColorStop(0.42,stops[1]);g.addColorStop(0.78,stops[2]);g.addColorStop(1,stops[3]);
  skyCtx.fillStyle=g;skyCtx.fillRect(0,0,w,h);
  const sx=w*(skyParts.sunX||0.72),sy=h*(skyParts.sunY||0.2),rad=Math.min(w,h)*(sky==='starry'?0.34:0.55);
  const sg=skyCtx.createRadialGradient(sx,sy,4,sx,sy,rad);
  if(sky==='starry'){sg.addColorStop(0,'rgba(224,242,254,0.34)');sg.addColorStop(0.35,'rgba(147,197,253,0.12)');sg.addColorStop(1,'rgba(147,197,253,0)');}
  else{sg.addColorStop(0,'rgba(255,250,232,0.52)');sg.addColorStop(0.32,'rgba(253,224,138,0.22)');sg.addColorStop(1,'rgba(253,224,138,0)');}
  skyCtx.fillStyle=sg;skyCtx.fillRect(0,0,w,h);
  if(sky==='sunshower'){
    ['rgba(251,113,133,0.14)','rgba(251,191,36,0.14)','rgba(110,231,183,0.13)','rgba(125,211,252,0.14)'].forEach((col,i)=>{
      skyCtx.beginPath();skyCtx.strokeStyle=col;skyCtx.lineWidth=10;skyCtx.arc(w*0.5,h*0.52,Math.min(w,h)*(0.44+i*0.03),Math.PI*1.12,Math.PI*1.88);skyCtx.stroke();
    });
  }
  if(skyParts.stars){
    for(const s of skyParts.stars){
      const tw=0.35+0.65*Math.abs(Math.sin(ts*s.sp+s.ph));
      skyCtx.fillStyle=(sky==='starry'||sky==='twilight'?'rgba(255,252,240,'+(tw*0.82).toFixed(2)+')':'rgba(255,255,255,'+(tw*0.28).toFixed(2)+')');
      skyCtx.beginPath();skyCtx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);skyCtx.fill();
    }
  }
  if(skyParts.clouds){
    for(const c of skyParts.clouds){
      const cxp=((c.x+(st.reducedMotion?0:ts*c.sp))%1.35-0.18)*w,cyp=c.y*h+Math.sin(ts*0.0003+c.ph)*4;
      const cg=skyCtx.createRadialGradient(cxp,cyp,c.r*0.12,cxp,cyp,c.r);
      cg.addColorStop(0,'rgba(255,255,255,'+c.op.toFixed(2)+')');cg.addColorStop(0.55,'rgba(255,255,255,'+(c.op*0.48).toFixed(2)+')');cg.addColorStop(1,'rgba(255,255,255,0)');
      skyCtx.fillStyle=cg;skyCtx.beginPath();skyCtx.ellipse(cxp,cyp,c.r*1.45,c.r*0.58,0,0,Math.PI*2);skyCtx.fill();
    }
  }
  if(skyParts.drops?.length){
    skyCtx.strokeStyle='rgba(255,255,255,0.22)';skyCtx.lineWidth=1.2;
    for(const d of skyParts.drops){
      const dy=((d.y+(st.reducedMotion?0:ts*d.sp*0.12))%1.1)*h,dx=((d.x+(st.reducedMotion?0:ts*d.sp*0.02))%1.1)*w;
      skyCtx.beginPath();skyCtx.moveTo(dx,dy);skyCtx.lineTo(dx+3,dy+d.len);skyCtx.stroke();
    }
  }
  if(!st.reducedMotion)skyRaf=requestAnimationFrame(drawSkyFrame);else skyRaf=null;
}

function syncSky(){
  if(!skyEl||!skyCtx)return;
  if(skyRaf){cancelAnimationFrame(skyRaf);skyRaf=null;}
  if(st.skin!=='weather'||st.highContrast)return;
  skyEl.width=innerWidth;skyEl.height=innerHeight;
  const sig=(currentPress?.pal?.sky||'golden')+'-'+st.pressCode;
  if(sig!==skySig){skySig=sig;seedSkyParticles(currentPress?.pal?.sky||'golden',st.pressCode);}
  drawSkyFrame(performance.now());
}

function applyPress(){
  const s=normSkin(st.skin);st.skin=s;
  currentPress=generatePress(s,st.pressCode);
  const r=document.documentElement.style;
  r.setProperty('--accent',currentPress.pal.accent);
  r.setProperty('--accent-ink',currentPress.pal.accentInk);
  r.setProperty('--cabinet-trim',currentPress.pal.trim);
  r.setProperty('--warm',currentPress.pal.warm);
  r.setProperty('--gold',currentPress.pal.gold);
  r.setProperty('--lever-bg',currentPress.pal.lever);
  r.setProperty('--lever-ink',currentPress.pal.leverInk);
  r.setProperty('--skin-filter',currentPress.filter);
  r.setProperty('--skin-pos',currentPress.pos);
  r.setProperty('--skin-flip',String(currentPress.flip));
  r.setProperty('--orn-op',s==='atelier'?'0.22':s==='weather'?'0.24':'0.36');
  if(currentPress.pal.stops){
    const [s0,s1,s2,s3]=currentPress.pal.stops;
    r.setProperty('--sky-grad','linear-gradient(180deg,'+s0+' 0%,'+s1+' 42%,'+s2+' 78%,'+s3+' 100%)');
  }
  const orn=document.getElementById('skin-ornament');if(orn)orn.innerHTML=currentPress.ornSvg;
  const pid=document.getElementById('press-id');if(pid)pid.textContent='PRESS '+currentPress.id+' · '+currentPress.pal.name.toUpperCase();
  const pl=document.getElementById('press-liner');if(pl)pl.textContent=currentPress.liner+' · '+currentPress.key.name;
  const lk=document.getElementById('lock-press');if(lk){lk.setAttribute('aria-pressed',String(!!st.pressLocked));lk.textContent=st.pressLocked?'🔒':'🔓';}
  const whCond=document.getElementById('wh-cond');if(whCond)whCond.textContent=currentPress.pal.name+' · '+(currentPress.liner.split('·')[1]||'Sweet Love').trim();
  const whHl=document.getElementById('wh-hl');if(whHl)whHl.textContent='H:180✦  L:30✦  ·  '+currentPress.id;
  const fpBtn=document.getElementById('fresh-press');if(fpBtn)fpBtn.textContent=s==='weather'?'🌤️ Fresh Sky':'✨ Fresh Press';
  syncSky();
}

function nounSvg(seed,label='CC0 Noun'){
  if(!imgData)return '';
  const k=FIELDS.map(f=>seed[f]||0).join('-');
  let inner=svgCache.get(k);
  if(!inner){
    const bg='#'+(imgData.bgcolors[seed.background]||imgData.bgcolors[0]);
    let out='<rect width="320" height="320" fill="'+bg+'"/>';
    ['bodies','accessories','heads','glasses'].forEach((g,i)=>{
      const part=imgData.images[g][seed[FIELDS[i+1]]||0];if(!part?.data)return;
      const hex=part.data.replace(/^0x/i,'');const raw=new Uint8Array(hex.length/2);
      for(let p=0;p<raw.length;p++)raw[p]=parseInt(hex.slice(p*2,p*2+2),16);
      if(raw.length===5&&raw.every(n=>n===0))return;
      let[,top,right,,left]=raw,x=left,y=top;
      for(let j=5;j<raw.length;j+=2){let run=raw[j],c=raw[j+1];while(run>0){const w=Math.min(run,right-x);if(c)out+='<rect x="'+(x*10)+'" y="'+(y*10)+'" width="'+(w*10)+'" height="10" fill="#'+imgData.palette[c]+'"/>';x+=w;if(x===right){x=left;y++;}run-=w;}}
    });
    inner=out;svgCache.set(k,inner);
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" shape-rendering="crispEdges" role="img" aria-label="'+esc(label)+'">'+inner+'</svg>';
}

function keepsakeSvg(r,d,giver,rec){
  const s=st.skin,pr=currentPress||generatePress(s,st.pressCode),dark=s==='73'||s==='75'||s==='weather';
  const bg=s==='weather'?'url(#wsky)':s==='73'?'#1b1411':s==='75'?'#1f1219':s==='78'?'#fffdf8':'#f8f3e6';
  const fg=dark?'#fbf4e4':'#241911',sub=dark?'#e2ecfa':'#66513e',accent=pr.pal.accent;
  const wDefs=s==='weather'&&pr.pal.stops?'<defs><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+pr.pal.stops[0]+'"/><stop offset="52%" stop-color="'+pr.pal.stops[1]+'"/><stop offset="100%" stop-color="'+pr.pal.stops[2]+'"/></linearGradient></defs>':'';
  const rHtml=r.reels.map((x,i)=>{
    const inner=nounSvg(x.seed,x.name||x.label).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
    return '<rect x="'+(42+i*108)+'" y="112" width="94" height="94" rx="12" fill="#fff" stroke="'+accent+'" stroke-width="2.5"/><svg x="'+(45+i*108)+'" y="115" width="88" height="88" viewBox="0 0 320 320" shape-rendering="crispEdges">'+inner+'</svg>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 364" role="img" aria-label="Nouns Money Good Times Keepsake">'+wDefs+'<rect width="680" height="364" rx="18" fill="'+bg+'"/><rect x="14" y="14" width="652" height="336" rx="12" fill="none" stroke="'+accent+'" stroke-width="2.5"/><line x1="14" y1="74" x2="666" y2="74" stroke="#60a5fa" stroke-width="2"/><line x1="14" y1="77" x2="666" y2="77" stroke="#34d399" stroke-width="2"/><line x1="14" y1="80" x2="666" y2="80" stroke="#fbbf24" stroke-width="2"/><line x1="14" y1="83" x2="666" y2="83" stroke="#fb7185" stroke-width="2"/><text x="42" y="48" font-family="Georgia,serif" font-size="21" font-weight="700" fill="'+fg+'">NOUNS MONEY · GOOD TIMES KEEPSAKE</text><text x="42" y="65" font-family="ui-monospace,monospace" font-size="11" fill="'+sub+'">PRESS '+esc(pr.id)+' · '+esc(pr.pal.name.toUpperCase())+' · '+esc(pr.liner.toUpperCase())+'</text><text x="638" y="54" text-anchor="end" font-family="ui-monospace,monospace" font-size="22" font-weight="900" fill="'+accent+'">+'+r.credits+' ✦</text>'+rHtml+'<text x="386" y="134" font-family="ui-monospace,monospace" font-size="12" font-weight="800" fill="'+accent+'">'+esc(r.tierLabel)+'</text><text x="386" y="164" font-family="Georgia,serif" font-size="20" font-weight="700" fill="'+fg+'">For '+esc(rec.name)+'</text><text x="386" y="190" font-family="system-ui,sans-serif" font-size="13" fill="'+sub+'">'+esc(d.title).slice(0,32)+'</text><text x="42" y="262" font-family="Georgia,serif" font-style="italic" font-size="16" fill="'+fg+'">"'+esc(r.note).slice(0,70)+'"</text><text x="42" y="320" font-family="ui-monospace,monospace" font-size="11" fill="'+sub+'">WITH SWEET LOVE FROM '+esc(giver.name.toUpperCase())+' · ORIGINAL CC0 NOUNS · NO CASH VALUE</text></svg>';
}

function initState(){
  try{
    const s=JSON.parse(localStorage.getItem(KEY));
    if(s?.members&&s?.dreams){s.skin=normSkin(s.skin);if(!s.pressLocked||!s.pressCode)s.pressCode=freshCode();return s;}
  }catch{}
  return{
    skin:normSkin(document.documentElement.dataset.skin||'73'),pressCode:freshCode(),pressLocked:false,
    soundOn:true,largeType:false,highContrast:false,reducedMotion:matchMedia?.('(prefers-reduced-motion: reduce)')?.matches||false,
    activeId:'maya',machineId:'sweet-love',targetId:'d1',customMachines:[],
    members:[
      {id:'maya',name:'Maya',seed:NOUNS[0].seed,stash:300},
      {id:'jun',name:'Jun',seed:NOUNS[2].seed,stash:300},
      {id:'dev',name:'Dev',seed:NOUNS[3].seed,stash:300},
      {id:'sofia',name:'Sofia',seed:NOUNS[4].seed,stash:300}
    ],
    dreams:[
      {id:'d1',ownerId:'jun',title:'Bake my first crusty sourdough boule',applyTowards:'Organic flour, warm butter & Sunday patience',target:250,funded:115,manifested:false,steps:[{text:'Feed starter 3 mornings',done:true},{text:'Bake Loaf #1 & share warm slices',done:false}]},
      {id:'d2',ownerId:'dev',title:'Run a gentle 5K along the coast',applyTowards:'Fresh socks, favorite 70s album & easy pace',target:250,funded:95,manifested:false,steps:[{text:'Put running shoes by the door',done:true},{text:'Finish Saturday coastal loop',done:false}]},
      {id:'d3',ownerId:'maya',title:'Print a neighborhood swap zine',applyTowards:'Riso copies, staples & sidewalk chalk',target:250,funded:160,manifested:false,steps:[{text:'Stamp cover with original CC0 Noun',done:true},{text:'Share 25 copies on the block',done:false}]}
    ],
    cheers:[{id:'c1',fromId:'sofia',toId:'dev',text:'Put on a favorite record, pour something warm, and enjoy five cozy minutes.',amount:0,hf:3}]
  };
}

let st=initState();
const qp=new URLSearchParams(location.search);
if(qp.get('press')){
  const m=qp.get('press').match(/^(weather|sky|73|75|78|polaroid|atelier)[-_.](\d{4})$/i);
  if(m){st.skin=normSkin(m[1].toLowerCase());st.pressCode=Number(m[2]);}
}else if(qp.get('skin')){st.skin=normSkin(qp.get('skin'));}
else if(['weather','75','78','polaroid','atelier'].includes(document.documentElement.dataset.skin)){st.skin=normSkin(document.documentElement.dataset.skin);}

let tab=document.documentElement.dataset.tab||'play';
let spinning=false,lastReward=null,reels=[],draft=null,newFSeed=randSeed();

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch{}};
const machines=()=>[...PRESETS,...(st.customMachines||[])];
const getM=()=>machines().find(m=>m.id===st.machineId)||PRESETS[0];
const mem=id=>st.members.find(m=>m.id===id)||st.members[0];
const me=()=>mem(st.activeId);

const announce=msg=>{const el=document.getElementById('sr-live');if(el)el.textContent=msg;};
let toastT=null;
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');announce(msg);clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),2900);}

let actx=null;
function playChord(kind='chord'){
  if(!st.soundOn)return;
  try{
    if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();
    if(actx.state==='suspended')actx.resume();
    const now=actx.currentTime,pk=currentPress?.key||PRESS_KEYS[0];
    if(kind==='tick'){
      const o=actx.createOscillator(),g=actx.createGain();
      o.type='sine';o.frequency.setValueAtTime(pk.tick,now);
      g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.04,now+.01);g.gain.exponentialRampToValueAtTime(.0001,now+.05);
      o.connect(g);g.connect(actx.destination);o.start(now);o.stop(now+.055);return;
    }
    const freqs=kind==='jackpot'?pk.jack:pk.base,dur=st.skin==='73'||st.skin==='75'||st.skin==='weather'?.68:.42;
    freqs.forEach((f,i)=>{
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=st.skin==='atelier'?'triangle':'sine';
      o.frequency.setValueAtTime(f,now+i*.055);
      g.gain.setValueAtTime(.0001,now+i*.055);g.gain.exponentialRampToValueAtTime(.07,now+i*.055+.028);g.gain.exponentialRampToValueAtTime(.0001,now+i*.055+dur);
      o.connect(g);g.connect(actx.destination);o.start(now+i*.055);o.stop(now+i*.055+dur+.03);
    });
  }catch{}
}

const cc=document.getElementById('confetti'),cx=cc.getContext('2d');let pts=[],crun=false;
const rsz=()=>{cc.width=innerWidth;cc.height=innerHeight;syncSky();};addEventListener('resize',rsz);rsz();
function burst(n=52){
  if(st.reducedMotion)return;
  const cols=currentPress?[...currentPress.pal.orn,'#fdd835','#ff8a5b','#5eead4']:['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5'];
  for(let i=0;i<n;i++)pts.push({x:innerWidth*(.18+Math.random()*.64),y:innerHeight*.36,vx:(Math.random()-.5)*10,vy:-4.5-Math.random()*7,s:5+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.22,c:cols[i%cols.length],l:1});
  if(!crun){crun=true;requestAnimationFrame(stepC);}
}
function stepC(){cx.clearRect(0,0,cc.width,cc.height);pts=pts.filter(p=>p.l>.02);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.24;p.r+=p.vr;p.l-=.014;cx.save();cx.globalAlpha=Math.max(0,p.l);cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.65);cx.restore();});if(pts.length)requestAnimationFrame(stepC);else crun=false;}

function applyPrefs(){
  document.documentElement.dataset.skin=st.skin;
  document.documentElement.classList.toggle('large-type',!!st.largeType);
  document.documentElement.classList.toggle('high-contrast',!!st.highContrast);
  document.documentElement.classList.toggle('reduced-motion',!!st.reducedMotion);
  document.querySelectorAll('.skin-btn').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skin===st.skin)));
  document.getElementById('opt-text').setAttribute('aria-pressed',String(!!st.largeType));
  document.getElementById('opt-contrast').setAttribute('aria-pressed',String(!!st.highContrast));
  document.getElementById('opt-motion').setAttribute('aria-pressed',String(!!st.reducedMotion));
  document.getElementById('opt-sound').setAttribute('aria-pressed',String(!!st.soundOn));
  document.getElementById('opt-sound').textContent=st.soundOn?'🔔 Chimes':'🔕 Muted';
  applyPress();
}

function rChrome(){
  applyPrefs();
  const p=me(),sm=SKIN_META[st.skin]||SKIN_META['73'];
  document.getElementById('hav').innerHTML=nounSvg(p.seed,p.name);
  document.getElementById('hstash').textContent=p.stash+'✦';
  const whPlace=document.getElementById('wh-place');if(whPlace)whPlace.textContent=p.name+'’s Circle';
  const whTemp=document.getElementById('wh-temp');if(whTemp)whTemp.textContent=p.stash+'✦';
  document.getElementById('m-kicker').textContent=sm.kicker;
  document.getElementById('skin-badge').textContent=sm.badge;
  document.querySelectorAll('.bnav-btn').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));
  document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+tab));
}

function rReels(sp){
  const lit=!sp&&!!lastReward;
  document.getElementById('reels').innerHTML=reels.map(s=>
    '<div class="rcell '+(sp&&!st.reducedMotion?'spin':'')+' '+(lit?'lit':'')+'"><div class="rnoun nf">'+nounSvg(s.seed,s.name||s.label)+'</div><div class="rname">'+esc(s.name||s.label)+'</div><div class="rval">+'+s.credits+'✦</div></div>'
  ).join('');
}

function rPlay(){
  const m=getM();
  document.getElementById('m-title').textContent=m.name;
  const open=st.dreams.filter(d=>!d.manifested);
  if(!open.some(d=>d.id===st.targetId)){const fr=open.find(d=>d.ownerId!==me().id)||open[0];if(fr)st.targetId=fr.id;}
  document.getElementById('target-strip').innerHTML=open.map(d=>{
    const ow=mem(d.ownerId);
    return '<button type="button" class="fbubble" data-td="'+d.id+'" aria-pressed="'+String(d.id===st.targetId)+'"><span class="av" style="width:32px;height:32px">'+nounSvg(ow.seed,ow.name)+'</span><span>'+esc(ow.name)+'</span></button>';
  }).join('');
  const cur=open.find(d=>d.id===st.targetId)||open[0],bl=document.getElementById('blessing-line');
  if(cur){
    const ow=mem(cur.ownerId);
    bl.innerHTML='<span><strong>'+esc(ow.name)+':</strong> '+esc(cur.title)+'</span><span class="mono" style="color:var(--gold);font-weight:900;white-space:nowrap">'+cur.funded+'/'+cur.target+'✦</span>';
    document.getElementById('lever').textContent='✨ Pull Lever · Bless '+ow.name;
  }
  if(reels.length!==3||!m.stops.some(s=>s.id===reels[0]?.id))reels=[m.stops[0],m.stops[1%m.stops.length],m.stops[2%m.stops.length]];
  rReels(false);

  const rw=document.getElementById('reward'),ri=document.getElementById('reward-in');
  if(!lastReward){rw.classList.remove('open');return;}
  const d=st.dreams.find(x=>x.id===lastReward.dreamId)||cur,ow=mem(d.ownerId);
  rw.classList.add('open');
  ri.innerHTML=
    '<div class="row between"><span class="r-badge">'+esc(lastReward.tierEmoji+' '+lastReward.tierLabel)+'</span><span class="r-num">+'+lastReward.credits+'✦</span></div>'+
    '<blockquote class="r-quote">"'+esc(lastReward.note)+'"</blockquote>'+
    (lastReward.overflow?'<div class="mono" style="font-size:0.78rem;color:var(--green);font-weight:800">🤝 Shared Prosperity: Everyone in the circle also received +25✦!</div>':'')+
    '<div class="row">'+
      '<button type="button" id="dbl-btn" class="btn btn-p" style="flex:1" '+(lastReward.doubled?'disabled':'')+'>'+(lastReward.doubled?'💛 Sweet Love Added!':'💛 +25✦ Sweet Love')+'</button>'+
      '<button type="button" id="save-svg" class="btn">📜 Keepsake</button>'+
      '<a class="btn" href="'+LOOM_ROOM+'" target="_blank" rel="noopener">Open public Loom ↗</a>'+
    '</div>';
  const dbl=document.getElementById('dbl-btn');
  if(dbl&&!lastReward.doubled){
    dbl.onclick=()=>{
      if(me().stash>=25&&d.ownerId!==me().id)me().stash-=25;
      d.funded+=25;lastReward.credits+=25;lastReward.doubled=true;
      st.cheers.unshift({id:'c'+Date.now(),fromId:me().id,toId:d.ownerId,text:'Sweet love encore poured straight from the heart!',amount:25,hf:1});
      save();playChord('jackpot');burst(42);toast('💛 Added +25✦ Sweet Love for '+ow.name+'!');rAll();
    };
  }
  document.getElementById('save-svg').onclick=()=>{
    const blob=new Blob([keepsakeSvg(lastReward,d,me(),ow)],{type:'image/svg+xml'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='nouns-money-press-'+(currentPress?.slug||'73')+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('📜 Saved Keepsake SVG (Press '+(currentPress?.id||'')+')!');
  };
}

function pull(){
  if(spinning)return;
  const m=getM(),d=st.dreams.find(x=>x.id===st.targetId)||st.dreams[0];if(!d)return;
  spinning=true;lastReward=null;document.getElementById('reward').classList.remove('open');
  const lv=document.getElementById('lever');lv.disabled=true;lv.textContent=st.skin==='weather'?'🌤️ Reading the forecast…':'🌈 Warming the reels…';
  const pick=()=>m.stops[Math.floor(Math.random()*m.stops.length)],fin=[pick(),pick(),pick()];
  const done=()=>{
    spinning=false;lv.disabled=false;
    const[a,b,c]=fin,u=new Set([a.id,b.id,c.id]).size;
    let mult=1,tierEmoji='💛',tierLabel='SWEET LOVE BLESSING',note=b.note,overflow=false;
    if(u===1){mult=3;tierEmoji='🌈';tierLabel='TRIPLE PRISM JACKPOT (3×)';note=a.note;overflow=true;st.members.forEach(x=>x.stash+=25);}
    else if(u===2){mult=1.5;tierEmoji='✨';tierLabel='HARMONY CHORD (1.5×)';const k=a.id===b.id||a.id===c.id?a:b;note=k.note;}
    const credits=Math.min(180,Math.max(30,Math.round(((a.credits+b.credits+c.credits)/3*mult)/5)*5));
    const p=me(),spend=d.ownerId===p.id?0:Math.min(p.stash,credits);
    p.stash-=spend;d.funded+=credits;
    st.cheers.unshift({id:'c'+Date.now(),fromId:p.id,toId:d.ownerId,text:note,amount:credits,hf:1});
    lastReward={reels:fin,tierEmoji,tierLabel,credits,note,overflow,dreamId:d.id,doubled:false};
    save();playChord(mult===3?'jackpot':'chord');burst(mult===3?80:46);
    announce(tierLabel+'! Plus '+credits+' manifesting credits for '+mem(d.ownerId).name+'. '+note);
    rAll();
  };
  if(st.reducedMotion){reels=fin;done();return;}
  let t=0;const iv=setInterval(()=>{t++;playChord('tick');reels=[t>5?fin[0]:pick(),t>7?fin[1]:pick(),t>=10?fin[2]:pick()];rReels(t<10);if(t>=10){clearInterval(iv);done();}},80);
}

function rDreams(){
  document.getElementById('dreams-list').innerHTML=st.dreams.map(d=>{
    const ow=mem(d.ownerId),pct=Math.min(100,Math.round(d.funded/Math.max(1,d.target)*100));
    return '<article class="card stack" style="gap:10px">'+
      '<div class="row between"><div class="row"><div class="av" style="width:40px;height:40px;border-radius:10px">'+nounSvg(ow.seed,ow.name)+'</div><div><strong>'+esc(ow.name)+'</strong><div style="font-size:0.76rem;color:var(--muted)">'+pct+'% fueled</div></div></div><span class="mono" style="font-weight:900;color:var(--gold)">'+(d.manifested?'🏆 WIN':d.funded+'/'+d.target+'✦')+'</span></div>'+
      '<div><h3 class="serif" style="margin:0;font-size:1.12rem">'+esc(d.title)+'</h3><p style="margin:3px 0 0;font-size:0.82rem;color:var(--muted)">'+esc(d.applyTowards)+'</p></div>'+
      '<div class="bar"><div class="bar-fill" style="width:'+pct+'%"></div></div>'+
      '<div class="stack" style="gap:6px">'+d.steps.map((s,i)=>'<button type="button" class="step '+(s.done?'done':'')+'" data-sd="'+d.id+'" data-si="'+i+'" aria-pressed="'+String(s.done)+'"><span>'+(s.done?'✅':'⬜')+'</span><span>'+esc(s.text)+'</span></button>').join('')+'</div>'+
      '<div class="row between">'+(d.manifested?'<button type="button" class="btn btn-p" data-enc="1" style="width:100%">🎉 Encore Applause</button>':d.ownerId===me().id?'<button type="button" class="btn btn-p" data-man="'+d.id+'" style="width:100%">✨ Mark Manifested!</button>':'<button type="button" class="btn btn-p" data-bl="'+d.id+'" style="width:100%">🎰 Spin &amp; Bless '+esc(ow.name)+'</button>')+'</div></article>';
  }).join('');
}

function rCircle(){
  const oth=st.members.filter(m=>m.id!==me().id),sel=document.getElementById('c-to'),pr=sel.value;
  sel.innerHTML=oth.map(m=>'<option value="'+m.id+'">'+esc(m.name)+'</option>').join('');if(oth.some(m=>m.id===pr))sel.value=pr;
  document.getElementById('cheers-list').innerHTML=st.cheers.slice(0,6).map(c=>{
    const fr=mem(c.fromId),to=mem(c.toId);
    return '<article class="card" style="padding:13px"><div class="row between"><div class="row"><div class="av" style="width:34px;height:34px">'+nounSvg(fr.seed,fr.name)+'</div><div style="font-size:0.84rem"><strong>'+esc(fr.name)+'</strong> → <strong>'+esc(to.name)+'</strong> '+(c.amount?'<span class="mono" style="color:var(--gold);font-weight:900">+'+c.amount+'✦</span>':'')+'</div></div><button type="button" class="pill-btn" data-hf="'+c.id+'" aria-label="High five">🙌 '+(c.hf||0)+'</button></div><p class="serif" style="margin:8px 0 0;font-style:italic;font-size:1.02rem">"'+esc(c.text)+'"</p></article>';
  }).join('');
  document.getElementById('circle-count').textContent=st.members.length+' friends';
  document.getElementById('roster').innerHTML=st.members.map(m=>
    '<div class="row between" style="padding:8px 10px;border-radius:12px;background:var(--bg2);border:1.5px solid '+(m.id===me().id?'var(--accent)':'var(--line)')+'"><div class="row"><div class="av" style="width:36px;height:36px">'+nounSvg(m.seed,m.name)+'</div><div><strong>'+esc(m.name)+'</strong> <span class="mono" style="font-size:0.78rem;color:var(--gold)">'+m.stash+'✦</span></div></div>'+(m.id===me().id?'<span class="mono" style="font-size:0.74rem;color:var(--accent);font-weight:900">You</span>':'<button type="button" class="pill-btn" data-sw="'+m.id+'">Play as</button>')+'</div>'
  ).join('');
  document.getElementById('new-f-av').innerHTML=nounSvg(newFSeed,'Preview CC0 Noun');
}

function rBuilder(){
  if(!draft){const b=getM();draft={name:me().name+'’s Good Times Slot',stops:b.stops.slice(0,4).map((s,i)=>({id:'cs'+i,name:s.name||s.label,pillar:s.pillar,credits:s.credits,seed:{...s.seed},note:s.note}))};}
  document.getElementById('b-name').value=draft.name;
  document.getElementById('b-stops').innerHTML=draft.stops.map((s,i)=>
    '<div class="row" style="align-items:flex-start;padding:10px;border-radius:14px;background:var(--bg2);border:1px solid var(--line)">'+
      '<div style="display:flex;flex-direction:column;gap:5px;align-items:center"><div class="av nf" style="width:52px;height:52px;border-radius:10px">'+nounSvg(s.seed,s.name)+'</div><button type="button" class="pill-btn" style="min-height:32px;font-size:0.72rem" data-rstop="'+i+'">🎲 Roll</button></div>'+
      '<div class="stack" style="flex:1;min-width:0;gap:6px">'+
        '<div class="row"><input value="'+esc(s.name)+'" data-sf="name" data-si="'+i+'" style="flex:1;min-width:110px;min-height:38px;padding:6px 9px;border-radius:9px;border:1px solid var(--line);background:var(--card)"><input type="number" min="20" max="100" step="5" value="'+s.credits+'" data-sf="credits" data-si="'+i+'" style="width:74px;min-height:38px;padding:6px 8px;border-radius:9px;border:1px solid var(--line);background:var(--card)"></div>'+
        '<input value="'+esc(s.note)+'" data-sf="note" data-si="'+i+'" placeholder="Warm encouragement…" style="width:100%;min-height:38px;padding:6px 9px;border-radius:9px;border:1px solid var(--line);background:var(--card)">'+
      '</div></div>'
  ).join('');
}

function rAll(){rChrome();rPlay();rDreams();rCircle();}
const closeSheets=()=>document.querySelectorAll('.mbg.open').forEach(x=>x.classList.remove('open'));

function bind(){
  document.querySelectorAll('.skin-btn').forEach(b=>b.onclick=()=>{
    st.skin=normSkin(b.dataset.skin);if(!st.pressLocked)st.pressCode=freshCode();
    save();rAll();playChord('chord');toast(b.textContent.trim()+' · Press '+currentPress.id+' ('+currentPress.pal.name+')');
  });
  document.getElementById('fresh-press').onclick=()=>{
    st.pressCode=freshCode();save();applyPrefs();playChord('chord');
    toast((st.skin==='weather'?'🌤️ Fresh Sky ':'✨ Fresh Press ')+currentPress.id+' · '+currentPress.pal.name+' ('+currentPress.key.name+')');
  };
  document.getElementById('lock-press').onclick=()=>{
    st.pressLocked=!st.pressLocked;save();applyPress();
    toast(st.pressLocked?'🔒 Locked Press '+currentPress.id+' for future visits':'🔓 Unlocked — fresh pressing each visit');
  };
  document.getElementById('copy-press').onclick=()=>{
    const url=new URL('?press='+encodeURIComponent(currentPress.slug),APP_ROOT).href;
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>toast('🔗 Copied share link for Press '+currentPress.id+'!')).catch(()=>toast('Press '+currentPress.id+' · ?press='+currentPress.slug));}
    else toast('Press '+currentPress.id+' · ?press='+currentPress.slug);
  };
  document.getElementById('a11y-btn').onclick=e=>{const open=document.getElementById('a11y-bar').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));};
  document.getElementById('opt-text').onclick=()=>{st.largeType=!st.largeType;save();applyPrefs();};
  document.getElementById('opt-contrast').onclick=()=>{st.highContrast=!st.highContrast;save();applyPrefs();};
  document.getElementById('opt-motion').onclick=()=>{st.reducedMotion=!st.reducedMotion;save();applyPrefs();};
  document.getElementById('opt-sound').onclick=()=>{st.soundOn=!st.soundOn;save();applyPrefs();if(st.soundOn)playChord('chord');};
  document.querySelectorAll('.bnav-btn').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;rChrome();scrollTo({top:0,behavior:'instant'});});
  document.getElementById('lever').onclick=pull;
  document.getElementById('switch-machine-btn').onclick=()=>{const list=machines(),idx=(list.findIndex(x=>x.id===st.machineId)+1)%list.length;st.machineId=list[idx].id;lastReward=null;save();playChord('tick');rPlay();toast('🎰 Switched to '+list[idx].name);};
  document.getElementById('open-builder-btn').onclick=()=>{draft=null;rBuilder();document.getElementById('builder-sheet').classList.add('open');};
  document.getElementById('b-name').oninput=e=>{if(draft)draft.name=e.target.value;};
  document.getElementById('b-add').onclick=()=>{if(!draft||draft.stops.length>=8)return;const n=NOUNS[draft.stops.length%NOUNS.length];draft.stops.push({id:'cs'+Date.now(),...n,seed:{...n.seed}});rBuilder();};
  document.getElementById('b-save').onclick=()=>{if(!draft||!draft.name.trim())return;const m={...draft,id:'cm-'+Date.now()};st.customMachines.unshift(m);st.machineId=m.id;lastReward=null;save();closeSheets();playChord('jackpot');burst(45);toast('🎰 Created "'+m.name+'"!');rPlay();};
  document.getElementById('who-btn').onclick=()=>{
    document.getElementById('who-list').innerHTML=st.members.map(m=>'<button type="button" class="step" data-sw="'+m.id+'" style="justify-content:space-between"><span class="row"><span class="av" style="width:36px;height:36px">'+nounSvg(m.seed,m.name)+'</span><span><strong>'+esc(m.name)+'</strong> · <span class="mono" style="color:var(--gold)">'+m.stash+'✦</span></span></span><strong>'+(m.id===me().id?'✓':'Switch →')+'</strong></button>').join('');
    document.getElementById('who-sheet').classList.add('open');
  };
  document.getElementById('open-dream-sheet').onclick=()=>{document.getElementById('dream-sheet').classList.add('open');document.getElementById('d-title').focus();};
  document.getElementById('dream-form').onsubmit=e=>{
    e.preventDefault();const t=document.getElementById('d-title').value.trim();if(!t)return;
    const raw=document.getElementById('d-steps').value.trim(),steps=raw?raw.split(',').map(x=>x.trim()).filter(Boolean).slice(0,4).map(text=>({text,done:false})):[{text:'Enjoy one five-minute start',done:false}];
    st.dreams.unshift({id:'d'+Date.now(),ownerId:me().id,title:t,applyTowards:document.getElementById('d-apply').value.trim()||'Cozy courage & good times',target:250,funded:0,manifested:false,steps});
    save();e.target.reset();closeSheets();playChord('chord');burst(35);toast('✨ Dream added!');rAll();
  };
  document.getElementById('c-shuf').onclick=()=>{document.getElementById('c-note').value=PROMPTS[Math.floor(Math.random()*PROMPTS.length)];playChord('tick');};
  document.getElementById('c-send').onclick=()=>{const t=document.getElementById('c-note').value.trim();if(!t)return;const to=document.getElementById('c-to').value;st.cheers.unshift({id:'c'+Date.now(),fromId:me().id,toId:to,text:t,amount:0,hf:1});save();document.getElementById('c-note').value='';playChord('chord');burst(28);toast('💛 Sent sweet love to '+mem(to).name+'!');rCircle();};
  document.getElementById('refill-btn').onclick=()=>{st.members.forEach(m=>m.stash+=300);save();playChord('jackpot');burst(50);toast('🔄 Everyone received +300✦!');rAll();};
  document.getElementById('roll-f').onclick=()=>{newFSeed=randSeed();rCircle();playChord('tick');};
  document.getElementById('friend-form').onsubmit=e=>{e.preventDefault();const n=document.getElementById('new-f-name').value.trim();if(!n)return;st.members.push({id:'m'+Date.now(),name:n,seed:{...newFSeed},stash:300});newFSeed=randSeed();save();e.target.reset();playChord('chord');toast('🤝 '+n+' joined with 300✦!');rAll();};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheets();});
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-close]')||e.target.classList.contains('mbg')){closeSheets();return;}
    const td=e.target.closest('[data-td]');if(td){st.targetId=td.dataset.td;save();playChord('tick');rPlay();return;}
    const rs=e.target.closest('[data-rstop]');if(rs&&draft){const i=Number(rs.dataset.rstop),s=randSeed();draft.stops[i].seed=s;draft.stops[i].name=headName(s.head).slice(0,26);playChord('tick');rBuilder();return;}
    const sd=e.target.closest('[data-sd]');if(sd){const d=st.dreams.find(x=>x.id===sd.dataset.sd),s=d?.steps[Number(sd.dataset.si)];if(s){s.done=!s.done;save();if(s.done)playChord('chord');rDreams();}return;}
    const bl=e.target.closest('[data-bl]');if(bl){st.targetId=bl.dataset.bl;tab='play';rAll();scrollTo({top:0,behavior:'instant'});return;}
    const mn=e.target.closest('[data-man]');if(mn){const d=st.dreams.find(x=>x.id===mn.dataset.man);if(d){d.manifested=true;save();playChord('jackpot');burst(75);toast('🏆 MANIFESTED: '+d.title+'!');rAll();}return;}
    const en=e.target.closest('[data-enc]');if(en){playChord('jackpot');burst(45);return;}
    const hf=e.target.closest('[data-hf]');if(hf){const c=st.cheers.find(x=>x.id===hf.dataset.hf);if(c){c.hf=(c.hf||0)+1;save();playChord('tick');rCircle();}return;}
    const sw=e.target.closest('[data-sw]');if(sw){st.activeId=sw.dataset.sw;save();closeSheets();playChord('chord');toast('Playing as '+me().name+' ('+me().stash+'✦)');rAll();return;}
  });
  document.addEventListener('input',e=>{const sf=e.target.closest('[data-sf]');if(sf&&draft){const i=Number(sf.dataset.si),f=sf.dataset.sf;draft.stops[i][f]=f==='credits'?Number(sf.value):sf.value;}});
}

async function boot(){
  applyPrefs();
  const r=await fetch(new URL('assets/image-data.json',APP_ROOT));imgData=await r.json();
  document.getElementById('boot')?.remove();
  bind();document.getElementById('c-note').value=PROMPTS[0];rAll();
}
boot();