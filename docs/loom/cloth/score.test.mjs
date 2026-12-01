import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const audio = readFileSync(new URL('./first-three.wav', import.meta.url));
const sampleRate = audio.readUInt32LE(24);
const sample = i => audio.readInt16LE(44 + 2 * i) / 32768;

test('the recording is an 11.9-second, mono 16-bit PCM WAV', () => {
  assert.equal(audio.toString('ascii', 0, 4), 'RIFF');
  assert.equal(audio.toString('ascii', 8, 16), 'WAVEfmt ');
  assert.equal(audio.readUInt16LE(20), 1);
  assert.equal(audio.readUInt16LE(22), 1);
  assert.equal(audio.readUInt16LE(34), 16);
  assert.equal(sampleRate, 22050);
  assert.equal(audio.readUInt32LE(4), audio.length - 8);
  assert.equal(audio.readUInt32LE(40), Math.round(11.9 * sampleRate) * 2);
  assert.equal(audio.readUInt32LE(40), audio.length - 44);
});

test('all 19 recorded pitches match the three credited melodies, including repeated notes', () => {
  const frequencies = { C: 261.63, D: 293.66, E: 329.63, G: 392.00, A: 440.00 };
  // Measure the actual waveform after each attack, independently of the renderer.
  function powerAt(start, frequency) {
    let real = 0;
    let imaginary = 0;
    for (let n = 0; n < Math.round(0.15 * sampleRate); n++) {
      const phase = n * 2 * Math.PI * frequency / sampleRate;
      const amplitude = sample(Math.round((start + 0.04) * sampleRate) + n);
      real += amplitude * Math.cos(phase);
      imaginary += amplitude * Math.sin(phase);
    }
    return real ** 2 + imaginary ** 2;
  }
  for (const [start, melody] of [[0, 'DAAE'], [3, 'GCGDEACC'], [8, 'EAEAGCA']]) {
    for (const [i, expected] of [...melody].entries()) {
      const energies = Object.entries(frequencies)
        .map(([note, hz]) => [note, powerAt(start + 0.5 * i, hz)])
        .sort((a, b) => b[1] - a[1]);
      assert.equal(energies[0][0], expected);
      assert.ok(energies[0][1] > 10 * energies[1][1]);
    }
  }
  for (const start of [2.5, 7.5, 11.85]) {
    for (let n = 0; n < 220; n++) assert.equal(sample(Math.round(start * sampleRate) + n), 0);
  }
});
