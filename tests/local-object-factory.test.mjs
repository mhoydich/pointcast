import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { cleanBrief, makeBrief, initFactory, STORAGE_KEY } from '../src/scripts/local-object-factory.mjs';
const objects=JSON.parse(readFileSync(new URL('../src/data/local-object-factory.json',import.meta.url))).objects;
const ids=objects.map(o=>o.id);
function setup(initial, denied=false) {
  const dom=new JSDOM(`<div data-factory>${ids.map(id=>`<button data-choose="${id}" aria-pressed="false"></button>`).join('')}<p data-storage></p><p data-brief-count></p><ul data-brief-list></ul><textarea id="brief-question"></textarea><button data-clear></button><button data-export></button></div>`,{url:'https://example.test/'});
  if(initial) dom.window.localStorage.setItem(STORAGE_KEY,initial);
  if(denied) Object.defineProperty(dom.window,'localStorage',{get(){throw new Error('Storage denied');}});
  const root=dom.window.document.querySelector('[data-factory]');
  initFactory(root,objects);
  return {dom,root,button:id=>root.querySelector(`[data-choose="${id}"]`)};
}
test('restored briefs reject unknown IDs, duplicates and oversized text',()=>{
  assert.deepEqual(cleanBrief({objects:['turn','turn','bad',4,'moss'],question:'x'.repeat(800)},ids),{objects:['turn','moss'],question:'x'.repeat(600)});
  assert.deepEqual(cleanBrief(null,ids),{objects:[],question:''});
});
test('actual controls persist selections and edits, remove choices and clear only their own state',()=>{
  const {dom,root,button}=setup();
  dom.window.localStorage.setItem('unrelated','keep');
  button('turn').click(); button('moss').click();
  const input=root.querySelector('textarea'); input.value='A calmer start'; input.dispatchEvent(new dom.window.Event('input'));
  assert.deepEqual(JSON.parse(dom.window.localStorage.getItem(STORAGE_KEY)),{objects:['turn','moss'],question:'A calmer start'});
  button('turn').click(); assert.equal(button('turn').getAttribute('aria-pressed'),'false');
  root.querySelector('[data-clear]').click();
  assert.equal(dom.window.localStorage.getItem(STORAGE_KEY),null);
  assert.equal(dom.window.localStorage.getItem('unrelated'),'keep');
  assert.equal(input.value,'');
});
test('corrupt and denied storage still permit choosing and exporting a session brief',()=>{
  for(const [initial,denied] of [['{broken',false],[null,true]]) {
    const {root,button}=setup(initial,denied); button('pocket').click();
    assert.equal(button('pocket').getAttribute('aria-pressed'),'true');
    assert.match(root.querySelector('[data-storage]').textContent,/unavailable/);
  }
});
test('untrusted stored text is rendered as text and valid IDs only',()=>{
  const {root}=setup(JSON.stringify({objects:['<img onerror=alert(1)>','roam'],question:'<script>alert(1)</script>'}));
  assert.equal(root.querySelectorAll('[data-brief-list] li').length,1);
  assert.equal(root.querySelector('[data-brief-list] li').textContent,'ROAM / Future vision');
  assert.equal(root.querySelector('script'),null);
  assert.equal(root.querySelector('textarea').value,'<script>alert(1)</script>');
});
test('storage changes reconcile controls; a page swap detaches the old listener',()=>{
  const {dom,root,button}=setup();
  dom.window.dispatchEvent(new dom.window.StorageEvent('storage',{key:STORAGE_KEY,newValue:JSON.stringify({objects:['air-tile'],question:'air'})}));
  assert.equal(button('air-tile').getAttribute('aria-pressed'),'true');
  assert.equal(root.querySelector('textarea').value,'air');
  dom.window.document.dispatchEvent(new dom.window.Event('astro:before-swap'));
  dom.window.dispatchEvent(new dom.window.StorageEvent('storage',{key:STORAGE_KEY,newValue:null}));
  assert.equal(button('air-tile').getAttribute('aria-pressed'),'true');
});
test('actual download control creates a text brief with honest boundaries and revokes its URL',()=>{
  const {dom,root,button}=setup(); button('turn').click();
  let blob, clicked, revoked;
  dom.window.URL.createObjectURL=value=>{blob=value;return 'blob:local-brief';};
  dom.window.URL.revokeObjectURL=value=>{revoked=value;};
  dom.window.HTMLAnchorElement.prototype.click=function(){clicked={href:this.href,download:this.download};};
  dom.window.setTimeout=fn=>fn();
  root.querySelector('[data-export]').click();
  assert.equal(blob.type,'text/plain;charset=utf-8');
  assert.deepEqual(clicked,{href:'blob:local-brief',download:'local-object-factory-my-brief.txt'});
  assert.equal(revoked,'blob:local-brief');
  const text=makeBrief({objects:['turn'],question:'A calmer start'},objects);
  assert.match(text,/TURN — Feasible prototype candidate/); assert.match(text,/A calmer start/);
  assert.match(text,/No submission, order/); assert.doesNotMatch(text,/MOSS —/);
});
