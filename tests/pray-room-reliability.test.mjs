import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = file => readFileSync(new URL('../public/pray/' + file, import.meta.url), 'utf8');
const inline = room => [...read(room + '/index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
function element() {
  const handlers = {};
  return { value:'', textContent:'', style:{setProperty(){}}, dataset:{}, classList:{add(){},remove(){}},
    setAttribute(){}, appendChild(){}, animate(){return {};},
    addEventListener(type, fn){ (handlers[type] ||= []).push(fn); },
    fire(type, props={}){ for (const fn of handlers[type] || []) fn({preventDefault(){}, ...props}); } };
}
function roomContext(extra={}) {
  const els = new Map(), timers=[];
  const document = {visibilityState:'visible', getElementById(id){if(!els.has(id))els.set(id,element());return els.get(id);},createElement:element,body:element()};
  const context = vm.createContext({document, navigator:{}, localStorage:{getItem(){},setItem(){}},
    setTimeout(fn){timers.push(fn);return timers.length;},setInterval(){}, clearInterval(){},
    matchMedia:()=>({matches:false}), PrayQuiet:{active:true,onSleep(){}},
    PrayRooms:{poll(){},post:async()=>({ok:false}),me:{tag:''}}, ...extra});
  context.window=context;
  return {context,els,timers,document};
}
test('flame keeps a failed wish, prevents duplicate requests and preserves a newer draft', async () => {
  let finish, calls=0;
  const r=roomContext({PrayRooms:{poll(){},post(){calls++;return new Promise(resolve=>{finish=resolve;});}}});
  vm.runInContext(inline('flame'),r.context);
  const w=r.els.get('w'),go=r.els.get('go');w.value='  a quiet day  ';go.onclick();go.onclick();
  assert.equal(calls,1);assert.equal(w.value,'  a quiet day  ');
  finish({ok:false});await flush();assert.equal(w.value,'  a quiet day  ');assert.notEqual(go.textContent,'passed');
  go.onclick();w.value='another wish';finish({ok:true,chain:[],total:1,today:1});await flush();assert.equal(w.value,'another wish');
  go.onclick();finish({ok:true,chain:[],total:2,today:2});await flush();assert.equal(w.value,'');assert.equal(go.textContent,'passed');
});
test('a pointer drum strike is not doubled by click; a native keyboard click strikes', async () => {
  let calls=0;
  const r=roomContext({matchMedia:()=>({matches:false}), PrayQuiet:{active:true,onSleep(){}},
    PrayRooms:{poll(){},post:async()=>{calls++;return {ok:false};},me:{tag:''}}});
  vm.runInContext(inline('drum-line'),r.context);
  const drum=r.els.get('drum');drum.fire('pointerdown');drum.fire('click',{detail:1});await flush();assert.equal(calls,1);
  drum.fire('click',{detail:0});await flush();assert.equal(calls,2);
});
test('hum holds with Space or Enter and releases on keyup or lost focus', () => {
  const code=inline('hum'), r=roomContext();let starts=0,stops=0;
  r.context.start=()=>starts++;r.context.stop=()=>stops++;r.document.addEventListener=()=>{};
  vm.runInContext(code.slice(code.indexOf('  const hold ='),code.indexOf('  let latest =')),r.context);
  const hold=r.els.get('hold');hold.fire('keydown',{key:' ',repeat:false});hold.fire('keydown',{key:' ',repeat:true});assert.equal(starts,1);
  hold.fire('keyup',{key:' '});assert.equal(stops,1);hold.fire('keydown',{key:'Enter'});hold.fire('blur');assert.equal(starts,2);assert.equal(stops,2);
  hold.fire('keydown',{key:'Enter',ctrlKey:true});assert.equal(starts,2);
});
for (const [room,id] of [['chimes','wind'],['sun-chimes','all']]) test(room + ' unlocks before timers, and resumes an interrupted context', () => {
  let created=0,resumed=0,ctx;
  function AudioContext(){created++;ctx=this;this.state='suspended';this.resume=()=>{resumed++;this.state='running';return Promise.resolve();};}
  const r=roomContext({AudioContext});vm.runInContext(inline(room),r.context);
  r.els.get(id).onclick();assert.equal(created,1);assert.equal(resumed,1);
  ctx.state='interrupted';r.els.get(id).onclick();assert.equal(created,1);assert.equal(resumed,2);
});
test('a poll response arriving after hiding or stopping cannot update the room', async () => {
  for (const stopFirst of [false,true]) {
    let finish,called=0,scheduled=0;
    const document={visibilityState:'visible'};
    const context=vm.createContext({document,PrayQuiet:{get active(){return document.visibilityState==='visible'}},URLSearchParams,localStorage:{getItem:()=> 'id'},fetch:()=>new Promise(resolve=>{finish=resolve;}),
      setTimeout(){scheduled++;return 1;},clearTimeout(){}});context.window=context;
    vm.runInContext(read('sound-rooms.js'),context);
    const stop=context.PrayRooms.poll('flame',{},()=>called++);
    if(stopFirst)stop();else document.visibilityState='hidden';
    finish({json:async()=>({ok:true})});await flush();assert.equal(called,0);assert.equal(scheduled,stopFirst?0:1);
  }
});

test('Breath keeps the orb still with reduced motion, keeps phase words, and retries audio', () => {
  let frame,now=1000,resumes=0;const pref={matches:true};
  const r=roomContext({matchMedia:()=>pref,Date:{now:()=>now},requestAnimationFrame:f=>{frame=f},AudioContext:function(){this.state='suspended';this.resume=()=>{resumes++;return Promise.resolve()};this.createOscillator=()=>({frequency:{},connect(){},start(){}});this.createGain=()=>({gain:{},connect(){}})}});
  vm.runInContext(inline('breath'),r.context);const orb=r.els.get('orb'),word=r.els.get('word');
  const still=orb.style.transform;now=6000;frame();assert.equal(orb.style.transform,still);assert.equal(word.textContent,'hold');
  pref.matches=false;now=9000;frame();assert.notEqual(orb.style.transform,still);
  r.els.get('snd').onclick({target:r.els.get('snd')});assert.equal(resumes,1);
});
for(const room of ['lanterns','drum-line'])test(room+' uses no Web Animation in reduced motion and preserves normal animation',()=>{
 for(const reduced of [true,false]){
  let animated=0;const r=roomContext({matchMedia:()=>({matches:reduced})});
  r.document.createElement=()=>({...element(),remove(){},animate(){animated++;return {}}});
  vm.runInContext(inline(room),r.context);
  if(room==='lanterns')r.els.get('release').fire('click');
  else {r.els.get('drum').animate=()=>{animated++;return {}};r.els.get('drum').fire('click',{detail:0});}
  assert.equal(animated,reduced?0:1);
 }
});
test('Hum disposes local and remote oscillators on sleep; a late reply cannot rebuild them',()=>{
 let poll,sleep;const oscs=[];
 const param=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}});
 function node(){return {gain:param(),frequency:param(),connect(){},start(){},stop(){this.stopped=true}}}
 function AudioContext(){this.state='running';this.currentTime=0;this.createGain=node;this.createBiquadFilter=node;this.createOscillator=()=>{const n=node();oscs.push(n);return n};}
 const quiet={active:true,onSleep:f=>sleep=f};
 const r=roomContext({AudioContext,PrayQuiet:quiet,PrayRooms:{me:{tag:'me'},post:async()=>({ok:true}),poll:(room,opts,fn)=>{poll=fn}}});r.document.addEventListener=()=>{};
 vm.runInContext(inline('hum'),r.context);r.els.get('hold').fire('pointerdown');poll({voices:[{id:'other',tone:1}]});assert.equal(oscs.length,8);
 quiet.active=false;sleep();assert.ok(oscs.every(o=>o.stopped));poll({voices:[{id:'late'}]});assert.equal(oscs.length,8);
});
test('Gong cancels its queued rings but a visitor sit closes once while dormant',()=>{
 let now=0,callback,rings=0,sleep;const source=inline('gong');
 const r=roomContext({Date:{now:()=>now},strike(){rings++},audio(){r.context.ctx={resume(){},close(){}};r.context.master={}},
 PrayQuiet:{active:true,interval:f=>{callback=f;return 1},closingBell:f=>f(),timeout(){},onSleep:f=>sleep=f},ctx:null,master:null});
 r.context.timerEl=element();r.context.hint=element();
 vm.runInContext(source.slice(source.indexOf('  let tick ='),source.indexOf('  function pressMode')),r.context);
 vm.runInContext('startSit(1, true)',r.context);r.context.PrayQuiet.active=false;
 r.context.clearTimeout=()=>{};
 r.context.scheduled=null;r.context.showSchedule=()=>{};
 vm.runInContext(source.slice(source.indexOf('  window.PrayQuiet.onSleep('),source.indexOf('  // ---------- connect')),r.context);sleep();
 now=70000;callback();assert.equal(rings,1);
 // An automatically scheduled sit does not acquire the closing-bell exemption.
 r.context.PrayQuiet.active=true;now=0;vm.runInContext('startSit(1)',r.context);r.context.PrayQuiet.active=false;now=70000;callback();assert.equal(rings,1);
});
test('Films closes video/embed, aborts fallback, revokes blob and refuses dormant history open',()=>{
 const src=read('films/films.js');let aborted=0,paused=0,loaded=0,revoked=0,children=[];
 const video={pause(){paused++},removeAttribute(){},load(){loaded++}};
 const frame={querySelector:()=>video,set textContent(v){children=[]}};
 const show={hidden:false};const ask={};const r=roomContext({F:{snow:{src:'snow.mp4'}},show,frame,from:null,stop:{abort(){aborted++}},kept:'blob:film',URL:{revokeObjectURL(){revoked++}},$:()=>ask});
 vm.runInContext(src.slice(src.indexOf('function open('),src.indexOf("all('[data-film]')")),r.context);
 vm.runInContext('shut(false)',r.context);assert.equal(aborted,1);assert.equal(paused,1);assert.equal(loaded,1);assert.equal(revoked,1);assert.equal(show.hidden,true);
 r.context.PrayQuiet.active=false;assert.equal(vm.runInContext("open('snow')",r.context),false);
 assert.match(src,/PrayQuiet.onSleep\(function\(\)\{shut\(false\);\}\)/);
});
test('Sit keeps its visitor-started closing bell on the clock while asleep, exactly once; Stop cancels it',()=>{
 let clock=0,interval,bells=0,cancelled=0;
 const r=roomContext({performance:{now:()=>clock},Pray:{part:()=> 'day',intent:()=>null,forName:()=>'',strike(){},buzz(){},markToday(){},audioState(){},prepareClosingBell(){const f=()=>bells++;f.cancel=()=>cancelled++;return f}},PrayQuiet:{active:true,interval:f=>{interval=f}}});
 r.document.addEventListener=()=>{};vm.runInContext(inline('sit'),r.context);
 r.els.get('begin').fire('click');r.context.PrayQuiet.active=false;clock=61000;interval();interval();assert.equal(bells,1);
 r.context.PrayQuiet.active=true;r.els.get('again').fire('click');r.els.get('stop').fire('click');clock=130000;interval();assert.equal(bells,1);assert.equal(cancelled,2);
});
