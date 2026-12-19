import {DEFAULTS,normalize,growPlant,plantMarkup,exportSvg,exportScore} from './plants-core.mjs';
const $=id=>document.getElementById(id),fields=['light','branching','age'];
let params={...DEFAULTS},model,timer=null;
try{const q=new URLSearchParams(location.hash.slice(1));if(q.has('seed'))params=normalize(Object.fromEntries(['seed',...fields].map(k=>[k,q.has(k)?q.get(k):DEFAULTS[k]])));$('construction').checked=q.get('construction')==='true';}catch{}
function announce(message){$('announcement').textContent=message;}
function stop(){clearInterval(timer);timer=null;$('grow').textContent='Grow slowly';$('grow').setAttribute('aria-pressed','false');}
function draw(){
 model=growPlant(params);params=model.params;
 $('plant-drawing').innerHTML=plantMarkup(model,{construction:$('construction').checked});
 $('plant-description').textContent=`Artistic plant, seed ${params.seed}, growth step ${params.age}. ${model.branches} branches and ${model.leaves.length} leaves. Light direction ${params.light<0?'left':params.light>0?'right':'overhead'}.`;
 $('seed-label').textContent=String(params.seed).padStart(4,'0');
 for(const key of fields)$(key).value=params[key];
 $('light-value').textContent=params.light===0?'Overhead':`${Math.abs(params.light)}% ${params.light<0?'left':'right'}`;
 $('branching-value').textContent=`${params.branching}%`;
 $('age-value').textContent=`${params.age} / 64`;
 $('branch-count').textContent=model.branches;
 $('leaf-count').textContent=model.leaves.length;
 $('height-count').textContent=model.height;
 $('step').disabled=params.age===64;
 if(params.age===64)stop();
}
for(const key of fields)$(key).addEventListener('input',()=>{stop();params[key]=Number($(key).value);draw();});
$('construction').addEventListener('change',draw);
$('grow').addEventListener('click',()=>{
 if(timer){stop();announce('Growth paused.');return;}
 if(params.age>=64)params.age=0;
 $('grow').textContent='Pause growth';$('grow').setAttribute('aria-pressed','true');
 announce('Growth started. You can pause at any time.');
 timer=setInterval(()=>{params.age++;draw();if(params.age===64)announce('Growth complete.');},window.matchMedia('(prefers-reduced-motion: reduce)').matches?600:160);
});
$('step').addEventListener('click',()=>{stop();params.age=Math.min(64,params.age+1);draw();announce(`Growth step ${params.age}.`);});
$('rewind').addEventListener('click',()=>{stop();params.age=0;draw();announce('Rewound to the seed.');});
$('reset').addEventListener('click',()=>{stop();params={...DEFAULTS};$('construction').checked=false;draw();announce('Original specimen restored.');});
$('new-seed').addEventListener('click',()=>{stop();params.seed=(params.seed+137)%999999||1;draw();announce(`New specimen, seed ${params.seed}. Conditions retained.`);});
function download(text,name,type){const url=URL.createObjectURL(new Blob([text],{type}));const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);announce(`${name} prepared for download.`);}
$('save-print').addEventListener('click',()=>download(exportSvg(model,{construction:$('construction').checked}),`tone-bloom-plant-${params.seed}.svg`,'image/svg+xml'));
$('save-score').addEventListener('click',()=>download(JSON.stringify(exportScore(model,{construction:$('construction').checked}),null,2),`tone-bloom-plant-${params.seed}.json`,'application/json'));
$('share').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash=new URLSearchParams({...params,construction:$('construction').checked}).toString();
 $('share-url').value=url.href;$('share-link').hidden=false;
 try{await navigator.clipboard.writeText(url.href);announce('A link to this specimen is copied.');}catch{announce('Select and copy the specimen link below.');}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
window.addEventListener('pagehide',stop);
draw();$('controls').disabled=false;for(const id of ['save-print','save-score','share'])$(id).disabled=false;$('interactive-notice').textContent='Move the light. Change the branching. Grow a small, improbable world.';
