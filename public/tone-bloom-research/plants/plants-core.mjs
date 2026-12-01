// Tone Bloom botanical study. An artistic growth model, not a species simulator.
export const MODEL_VERSION = 'tone-bloom.botany/1';
export const DEFAULTS = Object.freeze({seed:173,light:35,branching:55,age:46});
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const numeric=(v,d)=>Number.isFinite(Number(v))?Number(v):d;
export function normalize(input={}) {
  return {seed:clamp(Math.round(numeric(input.seed,DEFAULTS.seed)),1,999999),light:clamp(Math.round(numeric(input.light,DEFAULTS.light)),-100,100),branching:clamp(Math.round(numeric(input.branching,DEFAULTS.branching)),0,100),age:clamp(Math.round(numeric(input.age,DEFAULTS.age)),0,64)};
}
function random(seed){let n=seed>>>0;return ()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
export function growPlant(input={}) {
 const params=normalize(input),rand=random(params.seed),all=[],leaves=[],tips=[{id:0,x:310,y:520,angle:-Math.PI/2,depth:0,born:0,life:0}],light={x:310+params.light*2.1,y:55};
 let nextId=1;
 for(let tick=1;tick<=64;tick++){
  const current=tips.slice();
  for(const tip of current){
   if(tip.stopped)continue;
   tip.life++;
   const target=Math.atan2(light.y-tip.y,light.x-tip.x);
   const blend=tip.depth===0?.11:.065;
   tip.angle+=Math.atan2(Math.sin(target-tip.angle),Math.cos(target-tip.angle))*blend;
   tip.angle+=(rand()-.5)*.16;
   const length=(7.0-tip.depth*.65)*(0.88+rand()*.24);
   const x=clamp(tip.x+Math.cos(tip.angle)*length,38,582),y=clamp(tip.y+Math.sin(tip.angle)*length,75,525);
   all.push({x1:tip.x,y1:tip.y,x2:x,y2:y,depth:tip.depth,birth:tick,branch:tip.id});
   tip.x=x;tip.y=y;
   if(tip.life%4===0 && tip.depth<4)leaves.push({x,y,angle:tip.angle+(tip.life%8===0?-.95:.95),size:11+rand()*12-tip.depth*1.3,birth:tick,depth:tip.depth});
   if(tip.life>=8 && tip.life%8===0 && tick<46 && tip.depth<3 && tips.length<48 && rand()<params.branching/100){
    const side=tip.life%16===0?1:-1;
    tips.push({id:nextId++,x,y,angle:tip.angle+side*(.58+rand()*.5),depth:tip.depth+1,born:tick,life:0});
   }
   if(y<=76 || x<=39 || x>=581 || (tip.depth>0 && tip.life>29-tip.depth*3))tip.stopped=true;
  }
 }
 const segments=all.filter(s=>s.birth<=params.age),visibleLeaves=leaves.filter(l=>l.birth<=params.age),ends=new Map();
 segments.forEach(s=>ends.set(s.branch,s));
 const flowers=[...ends.values()].filter(s=>s.depth>=1 && s.birth+7<=params.age && params.age>=42);
 return {params,light,segments,leaves:visibleLeaves,flowers,branches:ends.size,height:Math.round(520-Math.min(520,...segments.map(s=>s.y2)))};
}
const num=x=>Number(x).toFixed(2);
export function plantMarkup(model,{construction=false}={}) {
 const {segments,leaves,flowers,light,params}=model;
 const stems=segments.map(s=>`<path d="M${num(s.x1)} ${num(s.y1)}L${num(s.x2)} ${num(s.y2)}" stroke-width="${num(5.3-s.depth*1.05)}"/>`).join('');
 const foliage=leaves.map((l,i)=>`<g transform="translate(${num(l.x)} ${num(l.y)}) rotate(${num(l.angle*180/Math.PI)})"><path d="M0 0Q${num(l.size*.4)} ${num(-l.size*.75)} ${num(l.size*1.65)} 0Q${num(l.size*.45)} ${num(l.size*.6)} 0 0Z" fill="${i%3===0?'#123ba1':'#3b6549'}"/><path d="M0 0L${num(l.size*1.4)} 0" stroke="#f8f0da" stroke-width=".8"/></g>`).join('');
 const blooms=flowers.map((f,i)=>`<g transform="translate(${num(f.x2)} ${num(f.y2)})"><g fill="${i%2?'#e88754':'#c64c38'}">${Array.from({length:7},(_,k)=>`<ellipse cy="-8" rx="4.8" ry="9" transform="rotate(${k*360/7})"/>`).join('')}</g><circle r="4" fill="#f4cb5e"/></g>`).join('');
 const guides=construction?`<g stroke="#123ba1" stroke-width=".7" opacity=".35" stroke-dasharray="3 5">${segments.filter((_,i)=>i%9===0).map(s=>`<path d="M${num(s.x2)} ${num(s.y2)}L${num(light.x)} ${num(light.y)}"/>`).join('')}</g>`:'';
 return `<rect width="620" height="640" fill="#f8f0da"/><g stroke="#c9bea5" stroke-width="1" fill="none"><path d="M25 30h18M25 30v18M595 30h-18M595 30v18M25 610h18M25 610v-18M595 610h-18M595 610v-18"/><path d="M45 540H575"/><path d="M80 90v420M540 90v420" stroke-dasharray="1 9"/></g><g fill="#123ba1" font-family="Arial,sans-serif" font-size="10" letter-spacing="2"><text x="48" y="57">FIELD STUDY / ${String(params.seed).padStart(4,'0')}</text><text x="48" y="586">A RULE CAN BECOME A GARDEN.</text></g><g transform="translate(${num(light.x)} ${num(light.y+28)})" fill="#e4ae32"><circle r="13"/>${Array.from({length:12},(_,i)=>`<path d="M0 -20v-6" stroke="#e4ae32" stroke-width="2" transform="rotate(${i*30})"/>`).join('')}</g>${guides}<g stroke="#3b6549" stroke-linecap="round" fill="none">${stems}</g>${foliage}${blooms}<g stroke="#a78860" stroke-width="1.5" fill="none"><path d="M310 520q-8 35-31 43m31-43q14 29 35 36m-35-36v49m-12-15-17-1m40-14 14 1"/></g><ellipse cx="310" cy="524" rx="12" ry="5" fill="#173c3c"/>`;
}
export function exportSvg(model,options={}){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 640" width="620" height="640" role="img" aria-labelledby="title"><title id="title">Tone Bloom botanical study, seed ${model.params.seed}, growth step ${model.params.age}. Artistic model.</title>${plantMarkup(model,options)}</svg>`;}
export function exportScore(model,{construction=false}={}){return {presentation:{construction:Boolean(construction)},schemaVersion:MODEL_VERSION,edition:'https://pointcast.xyz/tone-bloom-research/plants/',kind:'deterministic-art-study',parameters:model.params,units:{age:'simulation steps, not days',height:'drawing units, not centimeters'},method:'seeded branching with a directional light bias; conditions are rerun from seed',limitations:['Not a species model','No auxin, cells, photosynthesis, water or competition model','No evidence about plant cognition or consciousness']};}
