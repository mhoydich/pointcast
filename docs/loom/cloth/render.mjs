// Run "node render.mjs" from any directory to regenerate the recording beside this file.
import { writeFileSync } from 'node:fs';

const sampleRate = 22050;
const secondsPerNote = 0.5;
const release = 0.8;
const phrases = [
  { word: 'loom', start: 0 },
  { word: 'sunbreak', start: 3 },
  { word: 'receipt', start: 8 },
];
// Grace's A–Z cycle is C, D, E, G, A. Use the octave that starts at middle C.
const scale = [60, 62, 64, 67, 69];
const duration = 11.9;
const samples = new Float64Array(Math.round(duration * sampleRate));

for (const { word, start } of phrases) {
  for (const [index, letter] of [...word].entries()) {
    const note = scale[(letter.charCodeAt(0) - 97) % scale.length];
    const frequency = 440 * 2 ** ((note - 69) / 12);
    const offset = Math.round((start + index * secondsPerNote) * sampleRate);
    for (let i = 0; i < Math.round(release * sampleRate); i++) {
      const time = i / sampleRate;
      const phase = 2 * Math.PI * frequency * time;
      const attack = 1 - Math.exp(-time / 0.007);
      const tail = Math.min(1, (release - time) / 0.05);
      const fundamental = Math.sin(phase) * Math.exp(-5 * time);
      const harmonics = 0.23 * Math.sin(2 * phase) * Math.exp(-9 * time)
                      + 0.15 * Math.sin(3 * phase) * Math.exp(-14 * time);
      samples[offset + i] += 0.65 * attack * tail * (fundamental + harmonics);
    }
  }
}

const bytes = Buffer.alloc(44 + samples.length * 2);
bytes.write('RIFF', 0);
bytes.writeUInt32LE(bytes.length - 8, 4);
bytes.write('WAVEfmt ', 8);
bytes.writeUInt32LE(16, 16);
bytes.writeUInt16LE(1, 20); // PCM
bytes.writeUInt16LE(1, 22); // mono
bytes.writeUInt32LE(sampleRate, 24);
bytes.writeUInt32LE(sampleRate * 2, 28);
bytes.writeUInt16LE(2, 32);
bytes.writeUInt16LE(16, 34);
bytes.write('data', 36);
bytes.writeUInt32LE(samples.length * 2, 40);
for (const [i, sample] of samples.entries()) {
  bytes.writeInt16LE(Math.round(sample * 32767), 44 + i * 2);
}
writeFileSync(new URL('./first-three.wav', import.meta.url), bytes);
