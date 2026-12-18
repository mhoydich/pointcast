import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { decodePortb, encodePortb, memoryMap, pokeyHz, renderPokeyVoice, setcolorLine, pokeLine } from '../src/lib/atari-line.ts';

test('PORTB power-on state: OS and BASIC in, no extended access', () => {
  const b = decodePortb(253);
  assert.deepEqual(b, { osRom: true, basic: true, bank: 3, cpuExt: false, anticExt: false, selfTest: false });
  assert.equal(encodePortb(b), 253);
});

test('PORTB 225 + 4n puts extended bank n in front of the CPU', () => {
  for (let n = 0; n < 4; n++) {
    const b = decodePortb(225 + n * 4);
    assert.equal(b.bank, n); assert.equal(b.cpuExt, true); assert.equal(b.anticExt, false); assert.equal(b.basic, true);
    const window = memoryMap(225 + n * 4).find(r => r.start === 0x4000);
    assert.equal(window.label, `Extended bank ${n}`);
  }
});

test('memory map covers all 64K with no gaps', () => {
  for (const v of [253, 225, 209, 193, 254, 0x7d]) {
    const map = memoryMap(v);
    let next = 0;
    for (const r of map) { assert.equal(r.start, next); next = r.end + 1; }
    assert.equal(next, 0x10000);
  }
});

test('POKEY: SOUND 0,121,10,8 is middle C', () => {
  assert.ok(Math.abs(pokeyHz(121) - 261.6) < 1);
});

test('POKEY renderer: pure tone toggles, silence is silent', () => {
  const tone = renderPokeyVoice(121, 10, 8, 44100, 0.1);
  assert.ok(tone.some(x => x > 0) && tone.some(x => x < 0));
  assert.ok(renderPokeyVoice(121, 10, 0, 44100, 0.1).every(x => x === 0));
  assert.ok(renderPokeyVoice(10, 8, 8, 44100, 0.1).some(x => x !== 0));
});

test('color lines', () => {
  assert.equal(setcolorLine(2, 148), 'SETCOLOR 2,9,4');
  assert.equal(pokeLine(710, 148), 'POKE 710,148');
});

test('block 0795 points at the workbench', async () => {
  const block = JSON.parse(await readFile(new URL('../src/content/blocks/0795.json', import.meta.url), 'utf8'));
  assert.equal(block.external.url, 'https://pointcast.xyz/atari/');
});
