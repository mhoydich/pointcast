import test from 'node:test';
import assert from 'node:assert/strict';
import { makeTape, RATE, GUESS_SECONDS, wave } from '../public/shortwave/by-ear/side-b/tape.js';

test('a mystery tape contains the sound, three seconds of silence, then the spoken answer', async () => {
  const blob = makeTape(Float32Array.of(1, -1), Float32Array.of(.5, -.5));
  const bytes = await blob.arrayBuffer();
  const wav = new DataView(bytes);
  const pcm = new Int16Array(bytes, 44);
  assert.equal(blob.type, 'audio/wav');
  assert.equal(new TextDecoder().decode(bytes.slice(0,4)), 'RIFF');
  assert.equal(new TextDecoder().decode(bytes.slice(8,12)), 'WAVE');
  assert.equal(wav.getUint32(4,true), bytes.byteLength - 8);
  assert.equal(wav.getUint32(40,true), pcm.byteLength);
  assert.equal(wav.getUint32(24,true), RATE);
  assert.equal(wav.getUint16(22,true), 1);
  assert.equal(wav.getUint16(34,true), 16);
  assert.equal(GUESS_SECONDS, 3);
  assert.deepEqual([...pcm.slice(0,2)], [32767, -32768]);
  assert.ok(pcm.slice(2,-2).every(value => value === 0));
  assert.equal(pcm.length, 4 + RATE * 3);
  assert.deepEqual([...pcm.slice(-2)], [16384, -16384]);
});
test('clipped inputs keep their sign in the export', async () => {
  const bytes = await wave([[-1.2, 1.1, 0]]).arrayBuffer();
  assert.deepEqual([...new Int16Array(bytes,44)], [-32768,32767,0]);
});
