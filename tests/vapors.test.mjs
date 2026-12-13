import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const canonical = 'https://pointcast.xyz/pray/vapors/';

test('Vapors has one direct link in each prayer directory and one discovery URL', () => {
  for (const dir of ['', 'rooms/']) {
    const html = read('public/pray/' + dir + 'index.html');
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]*vapors[^"]*)"[^>]*>/g)];
    assert.equal(links.length, 1);
    assert.match(links[0][0], /rel="noreferrer"/);
    assert.equal(new URL(links[0][1], 'https://pointcast.xyz/pray/' + dir).href, canonical);
  }
  assert.equal(read('src/pages/sitemap-discovery.xml.ts').split("'" + canonical + "'").length, 2);
  assert.ok(read('public/llms.txt').includes('(' + canonical + ')'));
});

test('Vapors is a standalone prayer room with no session bridge or visit hooks', () => {
  const rooms = read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1];
  assert.ok(rooms?.includes("'/pray/vapors/'"));
  assert.ok(isStandaloneStaticRoom('/pray/vapors/'));
  const page = read('public/pray/vapors/index.html');
  assert.ok(page.includes('rel="canonical" href="' + canonical + '"'));
  assert.match(page, /<meta name="referrer" content="no-referrer"/);
  assert.doesNotMatch(page, /<iframe\b|<form\b|<script[^>]+src="(?:https?:)?\/\//i);
});

test('both orientations and all scripts ship with the room, with no remote calls or persisted prayers', () => {
  const html = read('public/pray/vapors/index.html');
  for (const name of ['dawn', 'rose', 'moon']) {
    for (const mode of ['', '-tall']) {
      const path = 'media/' + name + mode + '.webp';
      assert.ok(html.includes(path));
      const art = readFileSync(new URL('../public/pray/vapors/' + path, import.meta.url));
      assert.equal(art.toString('ascii', 8, 12), 'WEBP');
    }
  }
  for (const file of ['pond.js', 'mist.js', 'score.js']) {
    const code = read('public/pray/vapors/' + file);
    assert.doesNotThrow(() => new Function(code));
    assert.doesNotMatch(code, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|sessionStorage|localStorage|indexedDB|cookie)\b/);
  }
});

test('one prayer per tap, including the zero-detail click after a touch, and quiet before first input', () => {
  function stub() {
    const handlers = {};
    return {
      addEventListener: (type, fn) => {handlers[type] = fn;},
      fire: (t, e) => handlers[t](e),
      classList: {toggle() {}}, dataset: {}, lastElementChild: {},
      getBoundingClientRect: () => ({left:0,top:0,width:390,height:844}),
      setPointerCapture() {}, setAttribute() {}, replaceChildren(...xs) { this.parts = xs; }
    };
  }
  const elements = new Map();
  const get = id => {
    if (!elements.has(id)) elements.set(id, stub());
    return elements.get(id);
  };
  const document = Object.assign(stub(), {
    getElementById:get, querySelectorAll:() => [stub(),stub(),stub()],
    createTextNode:text => text, createElement:stub
  });
  let starts = 0;
  const score = {start(){starts++;return true;},stop(){},touch(){},release(){}};
  const window = Object.assign(stub(),{VaporsScore: () => score});
  runInNewContext(read('public/pray/vapors/pond.js'), {document,window,matchMedia:()=>({matches:false})});
  const water = get('water');
  function tap() {
    const event = {button:0, isPrimary:true, pointerId:1, pointerType:'touch', clientX:180, clientY:390, detail:0, preventDefault(){}};
    water.fire('pointerdown',event);
    water.fire('pointerup',event);
    water.fire('lostpointercapture',event);
    water.fire('click',event);
  }
  assert.equal(starts,0);
  get('sound').onclick();
  tap();
  assert.equal(starts,0);
  assert.equal(get('words').parts[0].trim(),'May a little of this light reach');
  get('sound').onclick();
  tap();
  assert.equal(starts,1);
  assert.equal(get('words').parts[0].trim(),'Let the first voice I use today');
  water.fire('click',{detail:0});
  assert.equal(get('words').parts[0].trim(),'Thank you for another morning');
});
