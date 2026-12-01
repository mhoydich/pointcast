import {STATIONS,makeScore,summarize} from './signals-core.mjs';
const $=id=>document.getElementById(id);
let station='tide', mode='melodic', bpm=96, step=0, playing=false, timer=null, context, master, active=new Set(), generation=0;
function score(){return makeScore(station,mode,bpm);}
function render(){
  const s=score(), stats=summarize(s.values);
  $('station-description').textContent=STATIONS[station].description;
  $('tempo-value').textContent=bpm+' BPM';
  $('readout').textContent=`Frame ${step+1} / 24 · ${s.values[step]} illustrative units${s.values[step]===0?' · silence':''}`;
  $('summary').textContent=`Peak ${stats.peak}; mean ${stats.mean.toFixed(2)}; ${stats.quiet} silent frames. These are composed values, not internet measurements.`;
  $('bars').innerHTML=s.values.map((v,i)=>`<rect x="${36+i*24}" y="${326-v*14}" width="15" height="${Math.max(2,v*14)}" rx="3" fill="${i===step?'#f8c765':'#65b7b0'}" opacity="${i===step?1:.7}"/>`).join('');
  $('needle').setAttribute('transform',`rotate(${-65+step*130/23} 320 155)`);
  $('data-body').innerHTML=s.values.map((v,i)=>`<tr${i===step?' class="current"':''}><th scope="row">${i+1}</th><td>${v}</td><td>${v===0?'Silence':s.notes[i].frequency.toFixed(1)+' Hz'}</td></tr>`).join('');
  $('play').textContent=playing?'Stop listening':'Listen to the signal';
  $('play').setAttribute('aria-pressed',String(playing));
}
function stop(){playing=false;generation++;clearTimeout(timer);for(const node of active){try{node.stop();}catch{}}active.clear();$('status').textContent='Stopped. Use Listen to start, or Next frame to inspect silently.';render();}
function tone(note){
  if(note.silent)return;
  const osc=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
  osc.type=note.waveform;osc.frequency.value=note.frequency;
  gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(note.gain,now+note.attack);gain.gain.exponentialRampToValueAtTime(.0001,now+note.release);
  osc.connect(gain);gain.connect(master);osc.start(now);osc.stop(now+note.duration);active.add(osc);
  osc.onended=()=>{active.delete(osc);osc.disconnect();gain.disconnect();};
}
function tick(){if(!playing)return;tone(score().notes[step]);render();timer=setTimeout(()=>{step=(step+1)%24;tick();},60000/bpm);}
async function start(){
  if(playing){stop();return;}const run=++generation;
  try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('Audio is unavailable in this browser. The visual score and exports still work.');
    if(!context){context=new Audio();master=context.createGain();master.gain.value=Number($('volume').value)/100;master.connect(context.destination);}
    await context.resume();if(run!==generation||document.hidden)return;
    if(context.state!=='running')throw new Error('Sound is paused by your browser. Tap Listen again.');
    playing=true;$('status').textContent='Playing an authored offline sample. Stop at any time.';tick();
  }catch(error){stop();$('status').textContent=error.message;}
}
function download(name,type,text){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('play').addEventListener('click',start);
$('next').addEventListener('click',()=>{stop();step=(step+1)%24;render();});
$('reset').addEventListener('click',()=>{stop();step=0;render();$('status').textContent='Returned to frame 1.';});
$('station').addEventListener('change',e=>{stop();station=e.target.value;step=0;render();});
$('mapping').addEventListener('change',e=>{stop();mode=e.target.value;render();});
$('tempo').addEventListener('input',e=>{bpm=Number(e.target.value);render();});
$('volume').addEventListener('input',e=>{if(master)master.gain.setTargetAtTime(Number(e.target.value)/100,context.currentTime,.03);});
$('export').addEventListener('click',()=>download('tone-bloom-signal-score.json','application/json',JSON.stringify(score(),null,2)));
$('print').addEventListener('click',()=>{const svg=$('receiver').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');download('tone-bloom-signal-print.svg','image/svg+xml',new XMLSerializer().serializeToString(svg));});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(context?.state==='running')context.suspend();}});
window.addEventListener('pagehide',stop);
render();
