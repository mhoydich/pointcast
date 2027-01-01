// The MH station call, rendered once at build time. Four gently struck bells,
// with a short early reflection and a longer, quieter return across the water.
export const GET = () => {
  const rate = 32000;
  const samples = new Float64Array(rate * 4);
  for (const [start, midi, decay] of [[0.05, 67, .24], [.32, 74, .22], [.96, 76, .34], [1.52, 72, .52]]) {
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    for (let i = Math.round(start * rate); i < samples.length; i++) {
      const t = i / rate - start;
      const phase = 2 * Math.PI * frequency * t;
      const envelope = (1 - Math.exp(-200 * t)) * Math.exp(-t / decay);
      const tone = Math.sin(phase) + .23 * Math.sin(phase * 2.003) * Math.exp(-5 * t)
        + .13 * Math.sin(phase * 3.998) * Math.exp(-11 * t) + .15 * Math.sin(phase / 2);
      samples[i] += .46 * tone * envelope;
    }
  }
  const wave = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(wave);
  const label = (pos: number, text: string) => new Uint8Array(wave).set(new TextEncoder().encode(text), pos);
  label(0, 'RIFF'); view.setUint32(4, wave.byteLength - 8, true); label(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  label(36, 'data'); view.setUint32(40, samples.length * 2, true);
  samples.forEach((sample, i) => {
    const value = sample + .14 * (samples[i - 2112] ?? 0) + .085 * (samples[i - 6464] ?? 0);
    const fade = Math.min(1, (samples.length - i - 1) / 4000);
    view.setInt16(44 + i * 2, Math.round(Math.tanh(value) * 30000 * fade), true);
  });
  return new Response(wave, { headers: { 'Content-Type': 'audio/wav' } });
};
