import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../public/sketches/copper-hoard/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1];

function instrument() {
  const elements = new Map();
  const keys = new Map();
  const nodes = [];
  let audio;
  function element(id) {
    if (elements.has(id)) return elements.get(id);
    const listeners = new Map();
    const attributes = new Map();
    const el = {
      dataset: {}, classList: {add() {}, remove() {}}, textContent: '',
      addEventListener: (name, handler) => listeners.set(name, handler),
      emit: (name) => listeners.get(name)(),
      setAttribute: (name, value) => attributes.set(name, value),
      getAttribute: name => attributes.get(name)
    };
    elements.set(id, el);
    return el;
  }
  const voices = ['coin', 'wing', 'breath'].map(name => {
    const button = element(name); button.dataset.voice = name; return button;
  });
  function node(type) {
    const param = () => ({cancelScheduledValues() {}, setValueAtTime() {}, setTargetAtTime() {}, exponentialRampToValueAtTime() {}});
    const value = {type, gain:param(), frequency:param(), Q:param(), connect(to) {return to;}, disconnect() {}, start() {this.started=true;}, stop() {}};
    nodes.push(value);
    return value;
  }
  class AudioMock {
    constructor() {audio=this; this.currentTime=0; this.sampleRate=8000; this.destination={};}
    async resume() {this.state='running';}
    createGain() {return node('gain');}
    createDynamicsCompressor() {return node('compressor');}
    createBiquadFilter() {return node('filter');}
    createBufferSource() {return node('noise');}
    createBuffer(_channels, n) {return {getChannelData: () => new Float32Array(n)};}
    createOscillator() {return node('oscillator');}
  }
  vm.runInNewContext(script, {
    document: {getElementById:element, querySelectorAll:()=>voices, addEventListener:(name,cb)=>keys.set(name,cb)},
    window:{AudioContext:AudioMock}, matchMedia:()=>({matches:true}), setTimeout:()=>0, clearTimeout() {}
  });
  return {element,nodes,get audio(){return audio;},strike: name=>element(name).emit('click'),
    key(key){keys.get('keydown')({key,preventDefault(){}});}};
}

test('the complete plate and its CC0 notice travel with the room', () => {
  for (const id of ['art-vault','art-dragon','scene-desc']) assert.ok(html.includes('id="'+id+'"'));
  assert.match(html, /rel="license">CC0 1\.0/);
  assert.doesNotMatch(html, /<(?:script|img|image)\s+(?:[^>]*?\s)?(?:src|href)="https?:/i);
});

test('silent entry and mute survive notes from the keyboard and controls', async () => {
  const room=instrument();
  room.strike('coin');room.key('2');room.key('3');
  assert.equal(room.audio,undefined);
  assert.equal(room.element('status').textContent,'Breath · silent');
  await room.element('sound').emit('click');
  assert.equal(room.element('sound').getAttribute('aria-pressed'),'true');
  const before=room.nodes.length;
  room.key('1');room.strike('wing');room.strike('breath');
  const sounding=room.nodes.slice(before).filter(n=>n.started);
  assert.equal(sounding.length,8);
  assert.ok(sounding.some(n=>n.type==='noise'));
  await room.element('sound').emit('click');
  const muted=room.nodes.length;
  room.key('1');room.strike('breath');
  assert.equal(room.nodes.length,muted);
  assert.equal(room.element('sound').getAttribute('aria-pressed'),'false');
});
