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
  const r=roomContext({PrayRooms:{poll(){},post:async()=>{calls++;return {ok:false};},me:{tag:''}}});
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
    const context=vm.createContext({document,URLSearchParams,localStorage:{getItem:()=> 'id'},fetch:()=>new Promise(resolve=>{finish=resolve;}),
      setTimeout(){scheduled++;return 1;},clearTimeout(){}});context.window=context;
    vm.runInContext(read('sound-rooms.js'),context);
    const stop=context.PrayRooms.poll('flame',{},()=>called++);
    if(stopFirst)stop();else document.visibilityState='hidden';
    finish({json:async()=>({ok:true})});await flush();assert.equal(called,0);assert.equal(scheduled,stopFirst?0:1);
  }
});
