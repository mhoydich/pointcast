import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const root=new URL('../public/pray/',import.meta.url);
const read=f=>readFileSync(new URL(f,root),'utf8');
function target(extra={}){const handlers={};return {...extra,addEventListener(t,fn){(handlers[t]??=[]).push(fn)},dispatchEvent(e){for(const f of handlers[e.type]||[])f(e)},fire(type,props={}){this.dispatchEvent({type,...props})}};}
function harness(){
 const nativeFrames=new Map(),timers=new Map();let id=0;
 const animation={playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}};
 const media={paused:false,isConnected:true,pause(){this.paused=true},play(){this.paused=false;return Promise.resolve()}};
 const document=target({hidden:false,documentElement:{setAttribute(){},removeAttribute(){}},head:{appendChild(){}},createElement:()=>({}),getAnimations:()=>[animation],querySelectorAll:()=>[media]});
 class AC{constructor(){this.state='running';this.listeners={}} addEventListener(t,f){this.listeners[t]=f} suspend(){this.state='suspended';return Promise.resolve()} resume(){this.state='running';return Promise.resolve()} close(){this.state='closed';return Promise.resolve()}}
 class Media{constructor(){this.paused=true;this.isConnected=false}getAttribute(){return 'blob:reel'}pause(){this.paused=true}play(){this.paused=false;return Promise.resolve()}}
 const w=target({document,HTMLMediaElement:Media,AudioContext:AC,Event:class {constructor(type){this.type=type}},
 setTimeout(fn){timers.set(++id,{fn});return id},clearTimeout(id){timers.delete(id)},setInterval(fn){timers.set(++id,{fn,repeat:true});return id},clearInterval(id){timers.delete(id)},
 requestAnimationFrame(fn){nativeFrames.set(++id,fn);return id},cancelAnimationFrame(id){nativeFrames.delete(id)}});
 w.window=w;vm.runInNewContext(read('quiet.js'),w);
 return {w,document,animation,media,frames(){const fs=[...nativeFrames.values()];nativeFrames.clear();fs.forEach(f=>f(100))},timers(){for(const [k,t] of [...timers]){if(!t.repeat)timers.delete(k);t.fn()}},hide(){document.hidden=true;document.fire('visibilitychange')},show(){document.hidden=false;document.fire('visibilitychange');w.fire('pageshow',{persisted:true})},touch(){document.fire('pointerdown',{isTrusted:true})}};
}
const rooms=[
  "108/index.html",
  "beads/index.html",
  "bell/index.html",
  "breath/index.html",
  "candles/index.html",
  "chimes/index.html",
  "drum-line/index.html",
  "eighty-four/index.html",
  "films/index.html",
  "fire/index.html",
  "flame/index.html",
  "giant-flame/index.html",
  "gong/index.html",
  "good-fortune/collection/index.html",
  "good-fortune/index.html",
  "hum/index.html",
  "index.html",
  "lanterns/index.html",
  "lobby/index.html",
  "moon/index.html",
  "open/index.html",
  "places/index.html",
  "pocket-prayers/index.html",
  "sea-glass/index.html",
  "seven/ask/index.html",
  "seven/give/index.html",
  "seven/let-go/index.html",
  "seven/look/index.html",
  "seven/mend/index.html",
  "seven/wait/index.html",
  "seven/write/index.html",
  "sit/index.html",
  "sky-mint/index.html",
  "sun-chimes/index.html",
  "sun/index.html",
  "town-blessings/index.html",
  "tune-up/index.html",
  "vapors/index.html"
];
for(const room of rooms)test(room+': early lifecycle guard silences sound, RAF, timers and animations until a trusted gesture',async()=>{
 const html=read(room);assert.ok(html.indexOf('quiet.js')>=0 && html.indexOf('quiet.js')<html.indexOf('<body'));
 assert.equal((html.match(/quiet\.js/g)||[]).length,1);
 const h=harness(),c=new h.w.AudioContext();let frames=0,ticks=0,delayed=0;
 function draw(){frames++;h.w.requestAnimationFrame(draw)}h.w.requestAnimationFrame(draw);h.w.setInterval(()=>ticks++,100);h.w.setTimeout(()=>delayed++,100);
 h.frames();assert.equal(frames,1);h.hide();h.frames();h.timers();await c.resume();
 assert.equal(c.state,'suspended');assert.equal(frames,1);assert.equal(ticks,0);assert.equal(delayed,0);assert.equal(h.animation.playState,'paused');assert.equal(h.media.paused,true);
 h.show();h.frames();h.timers();assert.equal(c.state,'suspended');assert.equal(frames,1);
 h.document.fire('pointerdown',{isTrusted:false});assert.equal(h.w.PrayQuiet.active,false);
 h.touch();h.frames();h.timers();assert.equal(c.state,'running');assert.equal(frames,2);assert.equal(ticks,1);assert.equal(delayed,1);assert.equal(h.animation.playState,'running');
 h.w.fire('pagehide');assert.equal(c.state,'suspended');h.w.fire('pageshow',{persisted:true});assert.equal(h.w.PrayQuiet.active,false);
 h.document.fire('keydown',{isTrusted:true});assert.equal(h.w.PrayQuiet.active,true);
});
test('closing bell alone can resume while hidden; cancellation and normal timers stay quiet',async()=>{
 const h=harness(),normal=new h.w.AudioContext(),closing=new h.w.AudioContext();let rung=0;
 const cancelled=h.w.setTimeout(()=>assert.fail('cancelled timer ran'),1);
 h.w.PrayQuiet.interval(()=>{if(!rung){h.w.PrayQuiet.closingBell(()=>closing.resume());rung++}},1);
 h.hide();h.timers();h.w.clearTimeout(cancelled);assert.equal(closing.state,'running');assert.equal(normal.state,'suspended');assert.equal(rung,1);
 h.show();assert.equal(normal.state,'suspended');h.touch();h.timers();assert.equal(rung,1);
});
export {harness};
test('Eighty-Four detached reel media pauses and a late play cannot wake it',async()=>{
 const h=harness(),v=new h.w.HTMLMediaElement();await v.play();assert.equal(v.paused,false);
 h.hide();assert.equal(v.paused,true);await v.play();assert.equal(v.paused,true);
 h.show();assert.equal(v.paused,true);h.touch();assert.equal(v.paused,false);
});
test('a second hide during wake does not lose deferred callbacks or duplicate RAF',()=>{
 const h=harness();let called=0,drawn=0;h.w.setTimeout(()=>called++,1);h.w.requestAnimationFrame(()=>drawn++);
 h.hide();h.timers();h.show();h.touch();h.hide();h.timers();h.frames();assert.equal(called,0);assert.equal(drawn,0);
 h.show();h.touch();h.timers();h.frames();assert.equal(called,1);assert.equal(drawn,1);
});
