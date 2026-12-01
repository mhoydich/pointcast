// A mono PCM tape plays in an ordinary audio player, including the pause before the reveal.
export const RATE = 24000;
export const LIMIT = { sound: 8, answer: 6 };
export const GUESS_SECONDS = 3;

export async function readTake(blob, seconds) {
  const decoder = new OfflineAudioContext(1, 1, RATE);
  const source = await decoder.decodeAudioData(await blob.arrayBuffer());
  const frames = Math.min(Math.round(source.duration * RATE), seconds * RATE);
  if (frames < RATE / 4) throw new Error('That take was too short. Try at least half a second.');
  const mixer = new OfflineAudioContext(1, frames, RATE);
  const player = mixer.createBufferSource();
  player.buffer = source;
  player.connect(mixer.destination);
  player.start();
  const rendered = await mixer.startRendering();
  const pcm = rendered.getChannelData(0);
  // A short fade keeps clipped imports and a manually stopped take from clicking.
  const fade = Math.min(120, Math.floor(frames / 2));
  for (let i = 0; i < fade; i++) {
    pcm[i] *= i / fade;
    pcm[frames - 1 - i] *= i / fade;
  }
  return pcm;
}

export function wave(parts) {
  const frames = parts.reduce((sum, part) => sum + part.length, 0);
  const buffer = new ArrayBuffer(44 + frames * 2);
  const view = new DataView(buffer);
  function word(at, s) {
    for (let i = 0; i < s.length; i++) view.setUint8(at + i, s.charCodeAt(i));
  }
  word(0, 'RIFF'); view.setUint32(4, buffer.byteLength - 8, true);
  word(8, 'WAVE'); word(12, 'fmt '); view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true); view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  word(36, 'data'); view.setUint32(40, frames * 2, true);
  let at = 44;
  for (const part of parts) {
    for (const sample of part) {
      const limited = Math.max(-1, Math.min(1, sample));
      view.setInt16(at, Math.round(limited * (limited < 0 ? 32768 : 32767)), true);
      at += 2;
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

export function makeTape(sound, answer) {
  return wave([sound, new Float32Array(RATE * GUESS_SECONDS), answer]);
}
