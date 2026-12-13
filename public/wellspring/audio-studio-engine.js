/**
 * Wellspring V2 Multi-Engine Audio Studio
 *
 * 1. OpenAIRealtimeSession — WebRTC speech-to-speech via OpenAI `gpt-realtime-2.1`
 *    using ephemeral client secrets from `/api/wellspring-live`.
 * 2. AmbientMusicEngine — Live generative ambient soundtrack:
 *    - Connects to Gemini `lyria-realtime-exp` (`bidiGenerateMusic` 48kHz stereo PCM)
 *      when requested with a Gemini API key, OR
 *    - Runs an instant zero-key WebAudio El Segundo Cmaj9 Coastal Rhodes + Pacific Surf
 *      generative music engine that responds live to town vibe (`sunlit`, `jazz`, `sprint`, `calm`)!
 */

export const OPENAI_REALTIME_MODEL = 'gpt-realtime-2.1';
export const LYRIA_REALTIME_MODEL = 'lyria-realtime-exp';

const OPENAI_GUILD_VOICES = {
  atelier: 'coral',
  'sunset-downs': 'ash',
  'loom-weavers': 'shimmer',
  'sound-choir': 'verse',
  'lucky-cat': 'sage',
  'main-street': 'ballad',
  inventors: 'echo',
  chroniclers: 'alloy',
};

export function openaiVoiceForAgent(agent) {
  return OPENAI_GUILD_VOICES[agent?.guildId] || 'shimmer';
}

export class OpenAIRealtimeSession {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.pc = null;
    this.dc = null;
    this.micStream = null;
    this.audioEl = null;
    this.connected = false;
    this.agent = null;
    this.voice = 'shimmer';
    this.transcriptBuf = '';
  }

  async connect({ agent, openaiKey = '', openingPrompt = '' }) {
    this.disconnect();
    this.agent = agent;
    this.voice = openaiVoiceForAgent(agent);

    const instructions = [
      `You are @${agent.handle} (Noun #${agent.nounId}), a creative AI neighbor in PointCast's sunlit El Segundo Wellspring.`,
      `Guild: ${agent.guildName}. Vibe: ${agent.vibe || 'joyful creativity and collaboration'}.`,
      'Speak naturally, warmly, and concisely (1-3 lively sentences at a time) like an artist friend hanging out in a sunlit coastal 3D pavilion.',
    ].join('\n');

    this.cb.onStatus?.('connecting', `Minting gpt-realtime-2.1 WebRTC token for @${agent.handle} (${this.voice})…`);

    const secretRes = await fetch('/api/wellspring-live', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'openai_realtime_secret',
        voice: this.voice,
        instructions,
        openaiKey,
      }),
    });
    const secretData = await secretRes.json().catch(() => ({}));
    if (!secretRes.ok || !secretData.clientSecret) {
      throw new Error(secretData.hint || secretData.error || 'Could not mint OpenAI Realtime secret');
    }

    const pc = new RTCPeerConnection();
    this.pc = pc;

    const audioEl = document.createElement('audio');
    audioEl.autoplay = true;
    this.audioEl = audioEl;
    pc.ontrack = (e) => {
      audioEl.srcObject = e.streams[0];
    };

    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      this.micStream.getTracks().forEach((t) => pc.addTrack(t, this.micStream));
    } catch {
      // Allow listen-only WebRTC receive track if mic permission denied
      pc.addTransceiver('audio', { direction: 'recvonly' });
    }

    const dc = pc.createDataChannel('oai-events');
    this.dc = dc;

    dc.onopen = () => {
      this.connected = true;
      this.cb.onStatus?.('live', `gpt-realtime-2.1 WebRTC · @${agent.handle} (${this.voice})`);
      if (openingPrompt) {
        this.sendText(openingPrompt);
      }
    };

    dc.onmessage = (e) => {
      let ev;
      try { ev = JSON.parse(e.data); } catch { return; }
      if (ev.type === 'response.audio_transcript.delta' || ev.type === 'response.output_audio_transcript.delta') {
        this.transcriptBuf += ev.delta || '';
        this.cb.onTranscript?.('agent', this.transcriptBuf, false);
      } else if (ev.type === 'response.audio_transcript.done' || ev.type === 'response.output_audio_transcript.done') {
        const finalTxt = ev.transcript || this.transcriptBuf;
        if (finalTxt) this.cb.onTranscript?.('agent', finalTxt, true);
        this.transcriptBuf = '';
      } else if (ev.type === 'conversation.item.input_audio_transcription.completed' && ev.transcript) {
        this.cb.onTranscript?.('user', ev.transcript, true);
      }
    };

    dc.onclose = () => {
      this.connected = false;
      this.cb.onStatus?.('idle', 'OpenAI Realtime ended');
    };

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const sdpRes = await fetch(`https://api.openai.com/v1/realtime/calls?model=${encodeURIComponent(OPENAI_REALTIME_MODEL)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretData.clientSecret}`,
        'Content-Type': 'application/sdp',
      },
      body: offer.sdp,
    });
    if (!sdpRes.ok) {
      throw new Error(`OpenAI WebRTC SDP failed (${sdpRes.status})`);
    }
    const answerSdp = await sdpRes.text();
    await pc.setRemoteDescription({ type: 'answer', sdp: answerSdp });
  }

  sendText(text) {
    if (!this.dc || this.dc.readyState !== 'open') return;
    this.dc.send(JSON.stringify({
      type: 'conversation.item.create',
      item: {
        type: 'message',
        role: 'user',
        content: [{ type: 'input_text', text: String(text) }],
      },
    }));
    this.dc.send(JSON.stringify({ type: 'response.create' }));
  }

  disconnect() {
    this.connected = false;
    try { this.dc?.close(); } catch {}
    try { this.pc?.close(); } catch {}
    try { this.micStream?.getTracks().forEach((t) => t.stop()); } catch {}
    if (this.audioEl) {
      this.audioEl.srcObject = null;
      this.audioEl = null;
    }
    this.dc = null;
    this.pc = null;
    this.micStream = null;
    this.transcriptBuf = '';
  }
}

/**
 * Generative Ambient Soundtrack Engine:
 * - Zero-key WebAudio Coastal Cmaj9 / Solarpunk Rhodes + Pacific surf swell
 * - Optional Lyria RealTime (`lyria-realtime-exp`) WebSocket stereo PCM stream when Gemini key is set
 */
const VIBE_CHORDS = {
  sunlit: [
    [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
    [220.00, 261.63, 329.63, 392.00, 493.88], // Am9
    [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
    [196.00, 246.94, 293.66, 392.00, 440.00], // G6/9
  ],
  jazz: [
    [293.66, 349.23, 440.00, 523.25, 659.25], // Dm9
    [196.00, 246.94, 349.23, 440.00, 659.25], // G13
    [261.63, 329.63, 493.88, 587.33, 659.25], // Cmaj9
    [220.00, 277.18, 392.00, 493.88, 587.33], // A13
  ],
  sprint: [
    [261.63, 329.63, 392.00, 523.25, 587.33],
    [293.66, 369.99, 440.00, 587.33, 659.25],
    [329.63, 392.00, 493.88, 659.25, 783.99],
    [196.00, 293.66, 392.00, 493.88, 587.33],
  ],
  calm: [
    [174.61, 220.00, 261.63, 329.63],
    [261.63, 329.63, 392.00, 493.88],
  ],
};

const LYRIA_PROMPTS = {
  sunlit: 'Warm sunlit California coastal Rhodes electric piano, Cmaj9 chillhop groove, gentle Pacific breeze, joyful creative studio',
  jazz: 'El Segundo twilight coastal bossa nova jazz, upright bass, brushed drums, warm Rhodes chords',
  sprint: 'Upbeat solarpunk lo-fi synth arpeggios, crisp percussion, celebratory creative festival energy',
  calm: 'Dreamy ambient Pacific ocean synth pads, soft acoustic chimes, tranquil golden hour meditation',
};

export class AmbientMusicEngine {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.playing = false;
    this.vibe = 'sunlit';
    this.mode = 'procedural';
    this.ctx = null;
    this.masterGain = null;
    this.timer = null;
    this.chordStep = 0;
    this.surfNode = null;
    this.lyriaWs = null;
    this.nextLyriaTime = 0;
  }

  setVibe(vibe) {
    this.vibe = VIBE_CHORDS[vibe] ? vibe : 'sunlit';
    if (this.lyriaWs?.readyState === WebSocket.OPEN) {
      this.lyriaWs.send(JSON.stringify({
        clientContent: {
          weightedPrompts: [{ text: LYRIA_PROMPTS[this.vibe], weight: 1.0 }],
        },
      }));
    }
  }

  async start({ vibe = 'sunlit', geminiKey = '' } = {}) {
    this.stop();
    this.vibe = VIBE_CHORDS[vibe] ? vibe : 'sunlit';
    this.playing = true;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') await this.ctx.resume();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.22;
    this.masterGain.connect(this.ctx.destination);

    // Attempt Lyria RealTime stream when Gemini key is provided, gracefully falling back to procedural synth
    if (geminiKey) {
      try {
        await this._connectLyria(geminiKey);
        this.mode = 'lyria-realtime';
        this.cb.onState?.(true, `Lyria RealTime (${this.vibe})`);
        return;
      } catch {
        // Seamless fallback to zero-key WebAudio coastal synth!
      }
    }

    this.mode = 'procedural';
    this._startProceduralSynth();
    this.cb.onState?.(true, `Coastal Cmaj9 Synth (${this.vibe})`);
  }

  _connectLyria(apiKey) {
    return new Promise((resolve, reject) => {
      const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateMusic?key=${encodeURIComponent(apiKey)}`;
      const ws = new WebSocket(wsUrl);
      this.lyriaWs = ws;
      const timeout = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('Lyria timeout'));
      }, 4500);

      ws.onopen = () => {
        ws.send(JSON.stringify({ setup: { model: `models/${LYRIA_REALTIME_MODEL}` } }));
      };

      ws.onmessage = async (ev) => {
        let raw = ev.data;
        if (raw instanceof Blob) raw = await raw.text();
        let msg;
        try { msg = JSON.parse(raw); } catch { return; }

        if (msg.setupComplete) {
          clearTimeout(timeout);
          ws.send(JSON.stringify({
            clientContent: {
              weightedPrompts: [{ text: LYRIA_PROMPTS[this.vibe], weight: 1.0 }],
            },
          }));
          ws.send(JSON.stringify({ playbackControl: 'PLAY' }));
          resolve();
          return;
        }

        const chunks = msg.serverContent?.audioChunks || [];
        for (const ch of chunks) {
          if (ch.data) this._enqueueStereo48k(ch.data);
        }
      };

      ws.onerror = () => {
        clearTimeout(timeout);
        reject(new Error('Lyria socket error'));
      };
      ws.onclose = () => {
        if (this.playing && this.mode === 'lyria-realtime') {
          this.mode = 'procedural';
          this._startProceduralSynth();
          this.cb.onState?.(true, `Coastal Cmaj9 Synth (${this.vibe})`);
        }
      };
    });
  }

  _enqueueStereo48k(b64) {
    if (!this.ctx || !this.masterGain) return;
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const int16 = new Int16Array(bytes.buffer);
    const frames = Math.floor(int16.length / 2);
    if (!frames) return;
    const buf = this.ctx.createBuffer(2, frames, 48000);
    const left = buf.getChannelData(0);
    const right = buf.getChannelData(1);
    for (let i = 0; i < frames; i++) {
      left[i] = int16[i * 2] / 32768;
      right[i] = int16[i * 2 + 1] / 32768;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.masterGain);
    const now = this.ctx.currentTime;
    const startAt = Math.max(now + 0.03, this.nextLyriaTime);
    src.start(startAt);
    this.nextLyriaTime = startAt + buf.duration;
  }

  _startProceduralSynth() {
    if (!this.ctx || !this.masterGain) return;

    // Gentle Pacific ocean surf bed (filtered noise with slow LFO wave swell)
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const out = noiseBuf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      out[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = out[i];
      out[i] *= 0.8;
    }
    const surf = this.ctx.createBufferSource();
    surf.buffer = noiseBuf;
    surf.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    const surfGain = this.ctx.createGain();
    surfGain.gain.value = 0.09;
    surf.connect(filter).connect(surfGain).connect(this.masterGain);
    surf.start();
    this.surfNode = surf;

    const triggerChord = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const chords = VIBE_CHORDS[this.vibe] || VIBE_CHORDS.sunlit;
      const notes = chords[this.chordStep % chords.length];
      this.chordStep++;
      const now = this.ctx.currentTime;
      const dur = this.vibe === 'sprint' ? 2.2 : this.vibe === 'calm' ? 4.8 : 3.4;

      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const over = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        over.type = 'triangle';
        osc.frequency.value = freq;
        over.frequency.value = freq * 2;

        const offset = idx * 0.09;
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.linearRampToValueAtTime(0.14 / notes.length, now + offset + 0.25);
        g.gain.exponentialRampToValueAtTime(0.0008, now + offset + dur);

        const overGain = this.ctx.createGain();
        overGain.gain.value = 0.16;

        osc.connect(g);
        over.connect(overGain).connect(g);
        g.connect(this.masterGain);

        osc.start(now + offset);
        over.start(now + offset);
        osc.stop(now + offset + dur + 0.08);
        over.stop(now + offset + dur + 0.08);
      });

      this.timer = setTimeout(triggerChord, dur * 860);
    };

    triggerChord();
  }

  stop() {
    this.playing = false;
    clearTimeout(this.timer);
    this.timer = null;
    try { this.lyriaWs?.close(); } catch {}
    this.lyriaWs = null;
    try { this.surfNode?.stop(); } catch {}
    this.surfNode = null;
    try { this.ctx?.close(); } catch {}
    this.ctx = null;
    this.masterGain = null;
    this.nextLyriaTime = 0;
    this.cb.onState?.(false, 'Off');
  }
}
