import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {JSDOM,VirtualConsole} from 'jsdom';
import {build} from 'esbuild';

// Run after the focused Astro build. This executes the actual generated client
// code with outbound operations trapped, and first inspects the unenhanced HTML.
const output=process.env.POINTCAST_EXPLORERS_OUTPUT || '/tmp/pointcast-three-explorers-dist';
for(const [route,title] of [['chain/observatory','What exists.'],['neighborhood-signals','Neighborhood'],['futures-room','2027']]) {
 test(`${route}: compiled no-JS baseline and enhanced startup keep private operations local`,async()=>{
  const html=fs.readFileSync(path.join(output,route,'index.html'),'utf8');
  const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',error=>errors.push(error.message));
  const dom=new JSDOM(html,{url:`http://127.0.0.1:4364/${route}/`,runScripts:'outside-only',virtualConsole:vc});
  const w=dom.window;const calls={requests:[],wallet:[],writes:[],reads:[],downloads:[]};
  assert.equal(w.document.querySelectorAll('main').length,1);
  assert.ok(w.document.querySelector('h1').textContent.includes(title));
  assert.ok(w.document.querySelectorAll('.evidence-source').length>=7);
  assert.equal(w.document.documentElement.dataset.pcIsolated,'true');
  assert.equal(w.document.querySelectorAll('a[href="https://pointcast.xyz/api/capabilities"]').length,0);
  if(route==='futures-room') {
   assert.equal(w.document.querySelectorAll('[data-futures-case]').length,3);
   assert.equal(w.document.querySelector('[data-save-device]').disabled,true);
   assert.equal(w.document.querySelector('#case-business [data-output="breakEven"]').textContent,'150');
  }
  if(route==='neighborhood-signals')assert.equal(w.document.querySelectorAll('.signal-card').length,13);
  w.fetch=(...args)=>{calls.requests.push(['fetch',...args]);return Promise.reject(new Error('Outbound request forbidden in startup audit'));};
  w.WebSocket=class{constructor(...args){calls.requests.push(['WebSocket',...args]);throw new Error('Socket forbidden');}};
  w.XMLHttpRequest=class{open(...args){calls.requests.push(['XHR',...args]);throw new Error('XHR forbidden');}};
  w.navigator.sendBeacon=(...args)=>{calls.requests.push(['beacon',...args]);return false;};
  w.ethereum={request:args=>{calls.wallet.push(args);throw new Error('Wallet use forbidden');}};
  const set=w.Storage.prototype.setItem,get=w.Storage.prototype.getItem,remove=w.Storage.prototype.removeItem;
  w.Storage.prototype.setItem=function(...args){calls.writes.push(['set',...args]);return set.apply(this,args);};
  w.Storage.prototype.getItem=function(...args){calls.reads.push(args);return get.apply(this,args);};
  w.Storage.prototype.removeItem=function(...args){calls.writes.push(['remove',...args]);return remove.apply(this,args);};
  w.Blob=class{constructor(parts,options){this.parts=parts;this.type=options?.type;}};
  w.URL.createObjectURL=blob=>{calls.downloads.push(JSON.parse(blob.parts.join('')));return 'blob:local-review';};
  w.URL.revokeObjectURL=()=>{};
  w.HTMLAnchorElement.prototype.click=function(){};
  for(const script of w.document.querySelectorAll('script')) {
   if(script.type==='application/json'||script.type==='application/ld+json')continue;
   if(script.type!=='module'){if(script.textContent)w.eval(script.textContent);continue;}
   const source=script.src?fs.readFileSync(path.join(output,new URL(script.src).pathname.slice(1)),'utf8'):script.textContent;
   const bundled=await build({stdin:{contents:source,resolveDir:script.src?path.dirname(path.join(output,new URL(script.src).pathname.slice(1))):output},bundle:true,format:'iife',platform:'browser',external:['ws'],write:false,logLevel:'silent',plugins:[{name:'fixed-local-review-assets',setup(b){b.onResolve({filter:/^\/_astro\//},args=>({path:path.join(output,args.path.slice(1))}));}}]});
   w.eval(bundled.outputFiles[0].text);
  }
  await new Promise(resolve=>w.setTimeout(resolve,10));
  assert.deepEqual(calls.requests,[]);assert.deepEqual(calls.wallet,[]);assert.deepEqual(calls.writes,[]);
  assert.equal(calls.reads.some(args=>String(args[0]).startsWith('pointcast:futures-room')),false);
  if(route==='futures-room') {
   const input=w.document.querySelector('#input-business-a-ticket');input.value='8';input.dispatchEvent(new w.Event('input',{bubbles:true}));
   assert.equal(w.document.querySelector('#case-business [data-scenario="a"] [data-output="revenue"]').textContent,'$37,440.00');
   input.value='0';input.dispatchEvent(new w.Event('input',{bubbles:true}));
   assert.equal(w.document.querySelector('#case-business [data-scenario="a"] [data-output="revenue"]').textContent,'Unknown');
   w.document.querySelector('#case-business [data-reset-case]').click();assert.equal(input.getAttribute('aria-invalid'),'false');
   assert.deepEqual(calls.writes,[]);w.document.querySelector('[data-export-private]').click();
   assert.equal(calls.downloads[0].synthetic,true);assert.equal(calls.downloads[0].cases.length,3);assert.ok(calls.downloads[0].cases.every(c=>c.exclusions.length));
  }
  if(route==='neighborhood-signals') {
   const filter=w.document.querySelector('#signal-category');filter.value='civic';filter.dispatchEvent(new w.Event('change',{bubbles:true}));
   assert.equal(w.document.querySelectorAll('.signal-card:not([hidden])').length,2);assert.equal(w.document.querySelectorAll('.radius-list li:not([hidden])').length,0);
   w.document.querySelector('#signal-council-oct-6 .shortlist-toggle').click();w.document.querySelector('#shortlist-note').value='Review note';w.document.querySelector('#shortlist-export').click();
   const download=calls.downloads[0];assert.equal(download.signals.length,1);assert.ok(download.signals.every(s=>s.evidenceRefs.every(id=>download.sources.some(source=>source.id===id))));
  }
  assert.deepEqual(calls.requests,[]);assert.deepEqual(calls.wallet,[]);assert.deepEqual(calls.writes,[]);assert.deepEqual(errors,[]);
  dom.window.close();
 });
}
