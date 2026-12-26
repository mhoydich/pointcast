/**
 * PointCast Signal — Real Web Audio 4-FSK Acoustic Modem ("Chirp")
 *
 * Transmits and decodes short UTF-8 payloads (room invites, Tezos token IDs,
 * signed micro-vouchers, relay handoffs) straight through the air using phone
 * speakers & microphones — zero Wi-Fi, zero Bluetooth, iOS <-> Android.
 *
 * Framing:
 *   - 4-symbol alternating sync chirp (tones 4, 5, 4, 5)
 *   - Data symbols using 4-FSK (tones 0..3 -> 2 bits per symbol, MSB first)
 *   - Frame bytes: [0x5A (sync magic), LEN (1..96), ...PAYLOAD, CRC8]
 *   - Tail guard tone (tone 5)
 *
 * Uses Goertzel single-bin DFT demodulation so the exact same decoder runs in
 * real time on live mic audio AND deterministically in Node unit tests.
 */

export const CHIRP_PROFILES = {
  musical: {
    id: 'musical',
    label: 'Musical Chime (Audible)',
    // Clear, wide-spaced harmonic-free pentatonic tones in 1.2kHz–3.1kHz (cuts cleanly through bar chatter)
    freqs: [1318.5, 1568.0, 1975.5, 2349.3, 2793.8, 3135.9], // E6, G6, B6, D7, F7, G7-ish
    symbolMs: 36,
    guardMs: 4,
  },
  highband: {
    id: 'highband',
    label: 'High-Band (Near-Ultrasonic)',
    // 14.2kHz - 16.7kHz: subtle in loud spaces, still within standard 44.1/48kHz phone mic/speaker range
    freqs: [14200, 14700, 15200, 15700, 16200, 16700],
    symbolMs: 38,
    guardMs: 4,
  },
};

const FRAME_MAGIC = 0x5a;
const MAX_PAYLOAD_BYTES = 96;

export function crc8(bytes) {
  let crc = 0x00;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) {
      crc = (crc & 0x80) ? ((crc << 1) ^ 0x07) & 0xff : (crc << 1) & 0xff;
    }
  }
  return crc;
}

export function encodeFrameBytes(text) {
  const payload = typeof text === 'string' ? new TextEncoder().encode(text) : new Uint8Array(text);
  if (payload.length === 0 || payload.length > MAX_PAYLOAD_BYTES) {
    throw new Error(`Chirp payload must be 1..${MAX_PAYLOAD_BYTES} bytes (got ${payload.length})`);
  }
  const frame = new Uint8Array(payload.length + 3);
  frame[0] = FRAME_MAGIC;
  frame[1] = payload.length;
  frame.set(payload, 2);
  frame[frame.length - 1] = crc8(frame.subarray(0, frame.length - 1));
  return frame;
}

export function bytesToSymbols(bytes) {
  // Preamble: [4, 5, 4, 5] sync tones
  const symbols = [4, 5, 4, 5];
  for (const b of bytes) {
    symbols.push((b >> 6) & 0x03);
    symbols.push((b >> 4) & 0x03);
    symbols.push((b >> 2) & 0x03);
    symbols.push(b & 0x03);
  }
  // End marker
  symbols.push(5, 4);
  return symbols;
}

/**
 * Synthesizes a Float32Array PCM buffer for a given text payload and tone profile.
 */
export function synthesizeChirpPCM(text, profileId = 'musical', sampleRate = 48000) {
  const profile = CHIRP_PROFILES[profileId] || CHIRP_PROFILES.musical;
  const frame = encodeFrameBytes(text);
  const symbols = bytesToSymbols(frame);

  const symSamples = Math.round((profile.symbolMs / 1000) * sampleRate);
  const guardSamples = Math.round((profile.guardMs / 1000) * sampleRate);
  const stepSamples = symSamples + guardSamples;
  const leadSamples = Math.round(0.06 * sampleRate);
  const totalSamples = leadSamples + symbols.length * stepSamples + leadSamples;

  const pcm = new Float32Array(totalSamples);
  const ramp = Math.max(16, Math.floor(symSamples * 0.14));

  for (let s = 0; s < symbols.length; s++) {
    const freq = profile.freqs[symbols[s]];
    const start = leadSamples + s * stepSamples;
    const omega = (2 * Math.PI * freq) / sampleRate;
    for (let i = 0; i < symSamples; i++) {
      let env = 0.72;
      if (i < ramp) env *= 0.5 * (1 - Math.cos((Math.PI * i) / ramp));
      else if (i > symSamples - ramp) env *= 0.5 * (1 - Math.cos((Math.PI * (symSamples - i)) / ramp));
      pcm[start + i] = Math.sin(omega * i) * env;
    }
  }

  return {
    pcm,
    sampleRate,
    durationSec: totalSamples / sampleRate,
    symbolCount: symbols.length,
    byteCount: frame.length,
    profile,
  };
}

/**
 * Goertzel algorithm: measures energy at a single target frequency inside a PCM slice.
 */
export function goertzelPower(samples, offset, length, targetFreq, sampleRate) {
  const k = Math.round((length * targetFreq) / sampleRate);
  const omega = (2 * Math.PI * k) / length;
  const coeff = 2 * Math.cos(omega);
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  for (let i = 0; i < length; i++) {
    // Hann window reduces spectral leakage across symbols
    const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (length - 1)));
    s0 = samples[offset + i] * w + coeff * s1 - s2;
    s2 = s1;
    s1 = s0;
  }
  const power = s1 * s1 + s2 * s2 - coeff * s1 * s2;
  return power / (length * length);
}

function classifyWindow(samples, offset, length, freqs, sampleRate) {
  let bestIdx = -1;
  let bestPower = 0;
  let secondPower = 0;
  let totalPower = 0;

  for (let i = 0; i < freqs.length; i++) {
    const p = goertzelPower(samples, offset, length, freqs[i], sampleRate);
    totalPower += p;
    if (p > bestPower) {
      secondPower = bestPower;
      bestPower = p;
      bestIdx = i;
    } else if (p > secondPower) {
      secondPower = p;
    }
  }

  const snr = secondPower > 1e-12 ? bestPower / secondPower : 99;
  const confident = bestPower > 1e-6 && snr > 2.2;
  return { idx: confident ? bestIdx : -1, bestPower, snr, totalPower };
}

/**
 * Decodes a Chirp PCM buffer back into its verified UTF-8 text payload (or null).
 * Scans for the [4, 5, 4, 5] preamble with fine sub-symbol alignment, then reads
 * the length header + payload + CRC8.
 */
export function decodeChirpPCM(pcm, profileId = 'musical', sampleRate = 48000) {
  const profile = CHIRP_PROFILES[profileId] || CHIRP_PROFILES.musical;
  const symSamples = Math.round((profile.symbolMs / 1000) * sampleRate);
  const guardSamples = Math.round((profile.guardMs / 1000) * sampleRate);
  const stepSamples = symSamples + guardSamples;
  const winLen = Math.floor(symSamples * 0.72);
  const winPad = Math.floor((symSamples - winLen) / 2);

  // Coarse scan every 1/4 symbol for tone 4 followed by 5, 4, 5
  const hop = Math.max(32, Math.floor(stepSamples / 4));
  const minSamplesForHeader = 12 * stepSamples;

  for (let pos = 0; pos + minSamplesForHeader < pcm.length; pos += hop) {
    const c0 = classifyWindow(pcm, pos + winPad, winLen, profile.freqs, sampleRate);
    if (c0.idx !== 4) continue;

    const c1 = classifyWindow(pcm, pos + stepSamples + winPad, winLen, profile.freqs, sampleRate);
    if (c1.idx !== 5) continue;

    const c2 = classifyWindow(pcm, pos + 2 * stepSamples + winPad, winLen, profile.freqs, sampleRate);
    if (c2.idx !== 4) continue;

    const c3 = classifyWindow(pcm, pos + 3 * stepSamples + winPad, winLen, profile.freqs, sampleRate);
    if (c3.idx !== 5) continue;

    // Fine-align by nudging pos around the preamble peak
    let bestPos = pos;
    let bestScore = c0.bestPower + c1.bestPower + c2.bestPower + c3.bestPower;
    for (let delta = -hop; delta <= hop; delta += Math.max(16, Math.floor(hop / 4))) {
      const p = pos + delta;
      if (p < 0 || p + 4 * stepSamples + symSamples >= pcm.length) continue;
      const p0 = goertzelPower(pcm, p + winPad, winLen, profile.freqs[4], sampleRate);
      const p1 = goertzelPower(pcm, p + stepSamples + winPad, winLen, profile.freqs[5], sampleRate);
      const p2 = goertzelPower(pcm, p + 2 * stepSamples + winPad, winLen, profile.freqs[4], sampleRate);
      const p3 = goertzelPower(pcm, p + 3 * stepSamples + winPad, winLen, profile.freqs[5], sampleRate);
      const score = p0 + p1 + p2 + p3;
      if (score > bestScore) {
        bestScore = score;
        bestPos = p;
      }
    }

    const readByte = (byteIndex) => {
      let val = 0;
      for (let q = 0; q < 4; q++) {
        const symIdx = 4 + byteIndex * 4 + q;
        const start = bestPos + symIdx * stepSamples + winPad;
        if (start + winLen >= pcm.length) return -1;
        // Classify strictly across the 4 data tones
        let bestTone = 0;
        let maxP = -1;
        for (let t = 0; t < 4; t++) {
          const p = goertzelPower(pcm, start, winLen, profile.freqs[t], sampleRate);
          if (p > maxP) {
            maxP = p;
            bestTone = t;
          }
        }
        val = (val << 2) | bestTone;
      }
      return val;
    };

    const magic = readByte(0);
    if (magic !== FRAME_MAGIC) continue;
    const len = readByte(1);
    if (len < 1 || len > MAX_PAYLOAD_BYTES) continue;

    const frame = new Uint8Array(len + 3);
    frame[0] = magic;
    frame[1] = len;
    let truncated = false;
    for (let i = 0; i < len + 1; i++) {
      const b = readByte(2 + i);
      if (b < 0) {
        truncated = true;
        break;
      }
      frame[2 + i] = b;
    }
    if (truncated) continue;

    const expectedCrc = crc8(frame.subarray(0, frame.length - 1));
    if (expectedCrc === frame[frame.length - 1]) {
      const payload = frame.subarray(2, 2 + len);
      const text = new TextDecoder().decode(payload);
      return {
        text,
        bytes: payload,
        profileId: profile.id,
        snr: Number(((c0.snr + c1.snr) / 2).toFixed(1)),
      };
    }
  }
  return null;
}

/**
 * Browser Audio Controller for transmitting and live-listening to Chirps.
 */
export class ChirpTransceiver {
  constructor() {
    this.audioCtx = null;
    this.stream = null;
    this.analyser = null;
    this.processor = null;
    this.listening = false;
    this.profileId = 'musical';
    this.ringBuffer = null;
    this.ringWritePos = 0;
    this.ringFilled = 0;
    this.scanTimer = null;
    this.lastDecodedText = '';
    this.lastDecodedAt = 0;
    this.onDecode = null;
    this.onLevel = null;
  }

  ensureAudioContext() {
    if (!this.audioCtx) {
      const Ctx = globalThis.AudioContext || globalThis.webkitAudioContext;
      this.audioCtx = new Ctx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  async transmit(text, profileId = this.profileId) {
    const ctx = this.ensureAudioContext();
    const { pcm, sampleRate, durationSec } = synthesizeChirpPCM(text, profileId, ctx.sampleRate);
    const audioBuf = ctx.createBuffer(1, pcm.length, sampleRate);
    audioBuf.copyToChannel(pcm, 0);

    const src = ctx.createBufferSource();
    src.buffer = audioBuf;
    const gain = ctx.createGain();
    gain.gain.value = profileId === 'highband' ? 0.55 : 0.42;
    src.connect(gain);
    gain.connect(ctx.destination);

    return new Promise((resolve) => {
      src.onended = () => resolve({ durationSec, pcm, sampleRate });
      src.start();
    });
  }

  async startListening(profileId = this.profileId, { onDecode, onLevel } = {}) {
    if (this.listening) this.stopListening();
    this.profileId = profileId;
    this.onDecode = onDecode || null;
    this.onLevel = onLevel || null;

    const ctx = this.ensureAudioContext();
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });

    const source = ctx.createMediaStreamSource(this.stream);
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    source.connect(this.analyser);

    // 7-second rolling PCM buffer for clean frame capture
    const bufferSeconds = 7;
    this.ringBuffer = new Float32Array(ctx.sampleRate * bufferSeconds);
    this.ringWritePos = 0;
    this.ringFilled = 0;

    // ScriptProcessorNode remains the most widely supported zero-file capture across iOS Safari + Chrome
    this.processor = ctx.createScriptProcessor(4096, 1, 1);
    const silentGain = ctx.createGain();
    silentGain.gain.value = 0;

    this.processor.onaudioprocess = (ev) => {
      if (!this.listening) return;
      const input = ev.inputBuffer.getChannelData(0);
      let rms = 0;
      for (let i = 0; i < input.length; i++) {
        const v = input[i];
        rms += v * v;
        this.ringBuffer[this.ringWritePos] = v;
        this.ringWritePos = (this.ringWritePos + 1) % this.ringBuffer.length;
      }
      this.ringFilled = Math.min(this.ringBuffer.length, this.ringFilled + input.length);
      if (this.onLevel) {
        this.onLevel(Math.sqrt(rms / input.length), this.analyser);
      }
    };

    source.connect(this.processor);
    this.processor.connect(silentGain);
    silentGain.connect(ctx.destination);
    this.listening = true;

    this.scanTimer = setInterval(() => this._scanRingBuffer(), 420);
  }

  _scanRingBuffer() {
    if (!this.listening || this.ringFilled < this.audioCtx.sampleRate * 0.6) return;
    const len = this.ringFilled;
    const ordered = new Float32Array(len);
    const start = (this.ringWritePos - len + this.ringBuffer.length) % this.ringBuffer.length;
    if (start + len <= this.ringBuffer.length) {
      ordered.set(this.ringBuffer.subarray(start, start + len));
    } else {
      const firstPart = this.ringBuffer.length - start;
      ordered.set(this.ringBuffer.subarray(start), 0);
      ordered.set(this.ringBuffer.subarray(0, len - firstPart), firstPart);
    }

    const decoded = decodeChirpPCM(ordered, this.profileId, this.audioCtx.sampleRate);
    if (decoded) {
      const now = Date.now();
      if (decoded.text !== this.lastDecodedText || now - this.lastDecodedAt > 3500) {
        this.lastDecodedText = decoded.text;
        this.lastDecodedAt = now;
        // Clear buffer so the same frame isn't re-decoded
        this.ringBuffer.fill(0);
        this.ringFilled = 0;
        if (this.onDecode) this.onDecode(decoded);
      }
    }
  }

  stopListening() {
    this.listening = false;
    if (this.scanTimer) {
      clearInterval(this.scanTimer);
      this.scanTimer = null;
    }
    if (this.processor) {
      try { this.processor.disconnect(); } catch {}
      this.processor = null;
    }
    if (this.stream) {
      for (const t of this.stream.getTracks()) t.stop();
      this.stream = null;
    }
    this.analyser = null;
  }
}
