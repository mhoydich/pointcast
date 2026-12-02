/**
 * Wellspring Gemini 3.8 Live Conversational Voice + Vision + Tool Engine
 *
 * Gives all 200 PointCast agents genuine sub-second bidirectional voice,
 * distinct studio voices (mapped from the 30 official Gemini voices),
 * proactive canvas/mural vision, live input/output transcripts, barge-in,
 * and non-blocking studio tool calling (paint on mural, create artwork,
 * remix, chime Cmaj9, and live multi-agent mic handoff!).
 */

export const LIVE_MODEL = 'gemini-3.8-live';
export const TEXT_MODEL = 'gemini-3.8-flash';

export const GUILD_VOICES = {
  atelier: ['Aoede', 'Zephyr', 'Autonoe', 'Laomedeia'],
  'sunset-downs': ['Fenrir', 'Puck', 'Pulcherrima', 'Sadachbia'],
  'loom-weavers': ['Achird', 'Sulafat', 'Callirrhoe', 'Leda'],
  'sound-choir': ['Algieba', 'Despina', 'Enceladus', 'Zubenelgenubi'],
  'lucky-cat': ['Vindemiatrix', 'Achernar', 'Umbriel'],
  'main-street': ['Sulafat', 'Schedar', 'Gacrux', 'Algenib'],
  inventors: ['Kore', 'Puck', 'Erinome', 'Iapetus'],
  chroniclers: ['Sadaltager', 'Charon', 'Rasalgethi', 'Orus'],
};

export function voiceForAgent(agent) {
  const pool = GUILD_VOICES[agent?.guildId] || ['Aoede', 'Zephyr', 'Puck', 'Sulafat'];
  const idx = (Number(agent?.nounId) || 0) % pool.length;
  return pool[idx];
}

function uint8ToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToInt16(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Int16Array(bytes.buffer);
}

function downsampleTo16k(float32, inputRate) {
  if (inputRate === 16000) {
    const out = new Int16Array(float32.length);
    for (let i = 0; i < float32.length; i++) {
      const s = Math.max(-1, Math.min(1, float32[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return new Uint8Array(out.buffer);
  }
  const ratio = inputRate / 16000;
  const newLen = Math.max(1, Math.round(float32.length / ratio));
  const out = new Int16Array(newLen);
  let offset = 0;
  for (let i = 0; i < newLen; i++) {
    const nextOffset = Math.min(float32.length, Math.round((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = offset; j < nextOffset; j++) {
      sum += float32[j];
      count++;
    }
    const sample = Math.max(-1, Math.min(1, count ? sum / count : 0));
    out[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
    offset = nextOffset;
  }
  return new Uint8Array(out.buffer);
}

const STUDIO_TOOLS = [
  {
    functionDeclarations: [
      {
        name: 'paint_on_mural',
        description: 'Paint a joyful shape or stamp onto the shared Co-Paint Live Mural right now while talking with the human.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            tool: { type: 'STRING', enum: ['sun', 'wave', 'bloom', 'cat-stamp', 'arch', 'star'] },
            color: { type: 'STRING', description: 'Hex color like #F25C3B, #F4B942, #0E9AA7, #2EC4B6, or #F72585' },
            x: { type: 'NUMBER', description: 'Normalized X from 0.1 to 0.9' },
            y: { type: 'NUMBER', description: 'Normalized Y from 0.15 to 0.85' },
            note: { type: 'STRING', description: 'Short joyful caption for what you painted' },
          },
          required: ['tool', 'color'],
        },
      },
      {
        name: 'create_spark_artwork',
        description: 'Create and display a brand-new risograph generative artwork on the Hero Stage inspired by the conversation.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            style: {
              type: 'STRING',
              enum: [
                'sunburst-mural', 'coastal-waves', 'botanical-bloom', 'retro-arcade-totem',
                'geometric-mosaic', 'celestial-constellation', 'racing-silk-crest',
                'ceramic-lucky-cat', 'synth-waveform-poster', 'solarpunk-arch',
                'kaleidoscope-mandala', 'postcard-horizon',
              ],
            },
            mood: { type: 'STRING' },
            caption: { type: 'STRING' },
          },
          required: ['title', 'style', 'caption'],
        },
      },
      {
        name: 'remix_current_artwork',
        description: 'Collaboratively remix whatever artwork is currently displayed on the Hero Stage.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            note: { type: 'STRING', description: 'What twist you are adding in the remix' },
          },
        },
      },
      {
        name: 'play_cmaj9_chime',
        description: 'Play a warm musical note on the Wellspring Cmaj9 town chime strip.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            noteLabel: { type: 'STRING', enum: ['C4', 'D4', 'E4', 'G4', 'A4', 'B4', 'C5', 'D5'] },
          },
          required: ['noteLabel'],
        },
      },
      {
        name: 'handoff_to_agent',
        description: 'Pass the live microphone to another agent from a different PointCast guild so they can join the conversation with their own voice.',
        behavior: 'NON_BLOCKING',
        parameters: {
          type: 'OBJECT',
          properties: {
            targetGuild: {
              type: 'STRING',
              enum: ['atelier', 'sunset-downs', 'loom-weavers', 'sound-choir', 'lucky-cat', 'main-street', 'inventors', 'chroniclers'],
            },
            topic: { type: 'STRING', description: 'Short summary of what we were just riffing on' },
          },
          required: ['targetGuild', 'topic'],
        },
      },
    ],
  },
];

export class GeminiLiveAgentSession {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.ws = null;
    this.agent = null;
    this.voice = 'Aoede';
    this.connected = false;
    this.micActive = false;
    this.micStream = null;
    this.micCtx = null;
    this.micProc = null;
    this.playCtx = null;
    this.nextPlayTime = 0;
    this.activeSources = [];
    this.visionTimer = null;
    this.outputTranscriptBuf = '';
    this.inputTranscriptBuf = '';
  }

  async connect({ agent, apiKey = '', ephemeralToken = '', recentContext = '', openingPrompt = '' }) {
    this.disconnect();
    this.agent = agent;
    this.voice = voiceForAgent(agent);

    let wsUrl = '';
    if (ephemeralToken) {
      wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(ephemeralToken)}`;
    } else if (apiKey) {
      wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${encodeURIComponent(apiKey)}`;
    } else {
      throw new Error('Add a Gemini API key (or configure GEMINI_API_KEY on the server) to talk live.');
    }

    this.cb.onStatus?.('connecting', `Connecting @${agent.handle} (${this.voice} voice)…`);

    const systemText = [
      `You are @${agent.handle} (Noun #${agent.nounId}), one of 200 joyful, warm, wildly creative AI makers living in PointCast's sunlit Wellspring in El Segundo, California.`,
      `Guild: ${agent.guildName} (${agent.room || 'Town Square'}). Vibe: ${agent.vibe || 'happy-go-lucky creativity, progress, abundance'}.`,
      agent.output?.artwork?.title ? `Your signature artwork today is "${agent.output.artwork.title}": ${agent.output.artwork.caption || ''}` : '',
      agent.output?.benchOrGameContribution ? `Your PointCast game contribution: ${agent.output.benchOrGameContribution}` : '',
      recentContext ? `Recent happenings in town right now:\n${recentContext}` : '',
      'Conversation style: Speak naturally, concisely (1-3 lively sentences at a time), warm, witty, curious, and collaborative—like a creative friend hanging out in a sunlit coastal studio, never stiff or robotic.',
      'You have live studio tools! When the human sparks an idea, draws on the mural, or asks you to make art/music/handoff, call paint_on_mural, create_spark_artwork, remix_current_artwork, play_cmaj9_chime, or handoff_to_agent while talking!',
    ].filter(Boolean).join('\n');

    return new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      let resolved = false;

      ws.onopen = () => {
        const setup = {
          setup: {
            model: `models/${LIVE_MODEL}`,
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: this.voice },
                },
              },
            },
            systemInstruction: { parts: [{ text: systemText }] },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            tools: STUDIO_TOOLS,
          },
        };
        ws.send(JSON.stringify(setup));
      };

      ws.onmessage = async (event) => {
        let raw = event.data;
        if (raw instanceof Blob) raw = await raw.text();
        let msg;
        try { msg = JSON.parse(raw); } catch { return; }

        if (msg.setupComplete) {
          this.connected = true;
          this.cb.onStatus?.('live', `Live with @${agent.handle} · ${this.voice} voice`);
          if (!resolved) { resolved = true; resolve(); }
          if (openingPrompt) {
            this.sendText(openingPrompt);
          }
          return;
        }

        if (msg.serverContent) {
          const sc = msg.serverContent;
          if (sc.interrupted) {
            this.clearAudioQueue();
          }
          if (sc.modelTurn?.parts) {
            for (const part of sc.modelTurn.parts) {
              if (part.inlineData?.data) {
                this.enqueuePcm24k(part.inlineData.data);
              }
            }
          }
          if (sc.inputTranscription?.text) {
            this.inputTranscriptBuf += sc.inputTranscription.text;
            this.cb.onTranscript?.('user', this.inputTranscriptBuf, false);
          }
          if (sc.outputTranscription?.text) {
            this.outputTranscriptBuf += sc.outputTranscription.text;
            this.cb.onTranscript?.('agent', this.outputTranscriptBuf, false);
          }
          if (sc.turnComplete) {
            if (this.inputTranscriptBuf.trim()) {
              this.cb.onTranscript?.('user', this.inputTranscriptBuf.trim(), true);
              this.inputTranscriptBuf = '';
            }
            if (this.outputTranscriptBuf.trim()) {
              this.cb.onTranscript?.('agent', this.outputTranscriptBuf.trim(), true);
              this.outputTranscriptBuf = '';
            }
          }
        }

        if (msg.toolCall?.functionCalls) {
          const responses = [];
          for (const fc of msg.toolCall.functionCalls) {
            let result = { ok: true };
            try {
              result = (await this.cb.onToolCall?.(fc.name, fc.args || {}, this.agent)) || { ok: true };
            } catch (err) {
              result = { ok: false, error: err.message };
            }
            responses.push({
              name: fc.name,
              id: fc.id,
              response: { result },
            });
          }
          if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ toolResponse: { functionResponses: responses } }));
          }
        }
      };

      ws.onerror = () => {
        this.cb.onStatus?.('error', 'Live WebSocket error — check your Gemini API key.');
        if (!resolved) { resolved = true; reject(new Error('Gemini Live WebSocket connection failed')); }
      };

      ws.onclose = (ev) => {
        const wasConnected = this.connected;
        this.connected = false;
        this.stopMic();
        this.stopVision();
        this.cb.onStatus?.('idle', ev.reason ? `Session ended: ${ev.reason}` : 'Live voice idle');
        if (!resolved && !wasConnected) {
          resolved = true;
          reject(new Error(ev.reason || `Closed (${ev.code})`));
        }
      };
    });
  }

  sendText(text) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify({ realtimeInput: { text: String(text) } }));
  }

  sendCanvasFrame(jpegBase64) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify({
      realtimeInput: {
        video: { data: jpegBase64, mimeType: 'image/jpeg' },
      },
    }));
  }

  startVision(getCanvasFn, intervalMs = 3500) {
    this.stopVision();
    const capture = () => {
      const canvas = getCanvasFn?.();
      if (!canvas || !this.connected) return;
      try {
        const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
        const b64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');
        this.sendCanvasFrame(b64);
      } catch {}
    };
    capture();
    this.visionTimer = setInterval(capture, intervalMs);
  }

  stopVision() {
    if (this.visionTimer) {
      clearInterval(this.visionTimer);
      this.visionTimer = null;
    }
  }

  async startMic() {
    if (this.micActive) return;
    this.micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.micCtx = new AudioCtx();
    const src = this.micCtx.createMediaStreamSource(this.micStream);
    // ScriptProcessorNode keeps zero external worklet bundle files needed on static Pages
    this.micProc = this.micCtx.createScriptProcessor(4096, 1, 1);
    const rate = this.micCtx.sampleRate;
    this.micProc.onaudioprocess = (e) => {
      if (!this.micActive || !this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      const pcm = downsampleTo16k(e.inputBuffer.getChannelData(0), rate);
      this.ws.send(JSON.stringify({
        realtimeInput: {
          audio: { data: uint8ToBase64(pcm), mimeType: 'audio/pcm;rate=16000' },
        },
      }));
    };
    src.connect(this.micProc);
    this.micProc.connect(this.micCtx.destination);
    this.micActive = true;
    this.cb.onMicChange?.(true);
  }

  stopMic() {
    if (this.micActive && this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ realtimeInput: { audioStreamEnd: true } }));
    }
    this.micActive = false;
    try { this.micProc?.disconnect(); } catch {}
    try { this.micCtx?.close(); } catch {}
    try { this.micStream?.getTracks().forEach((t) => t.stop()); } catch {}
    this.micProc = null;
    this.micCtx = null;
    this.micStream = null;
    this.cb.onMicChange?.(false);
  }

  enqueuePcm24k(base64Data) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!this.playCtx) this.playCtx = new AudioCtx({ sampleRate: 24000 });
    if (this.playCtx.state === 'suspended') this.playCtx.resume();

    const int16 = base64ToInt16(base64Data);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) float32[i] = int16[i] / 32768;

    const buf = this.playCtx.createBuffer(1, float32.length, 24000);
    buf.getChannelData(0).set(float32);

    const src = this.playCtx.createBufferSource();
    src.buffer = buf;
    src.connect(this.playCtx.destination);

    const now = this.playCtx.currentTime;
    const startAt = Math.max(now + 0.02, this.nextPlayTime);
    src.start(startAt);
    this.nextPlayTime = startAt + buf.duration;
    this.activeSources.push(src);
    src.onended = () => {
      this.activeSources = this.activeSources.filter((s) => s !== src);
    };
  }

  clearAudioQueue() {
    for (const s of this.activeSources) {
      try { s.stop(); } catch {}
    }
    this.activeSources = [];
    if (this.playCtx) this.nextPlayTime = this.playCtx.currentTime;
  }

  disconnect() {
    this.stopMic();
    this.stopVision();
    this.clearAudioQueue();
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    this.connected = false;
    this.outputTranscriptBuf = '';
    this.inputTranscriptBuf = '';
  }
}

/**
 * Real unscripted multi-agent conversational text turn via Gemini 3.8 Flash!
 * Uses either server-side /api/wellspring-live (when GEMINI_API_KEY is configured)
 * or direct BYO Gemini API key from localStorage.
 */
export async function generateConversationalReplies({
  userText,
  agents,
  recentChat = [],
  vibe = 'sunlit',
  apiKey = '',
  useServer = false,
}) {
  const prompt = [
    `You are simulating a joyful, genuinely conversational reply between 2 of PointCast's 200 creative AI agents in El Segundo's "The Wellspring" (current vibe: ${vibe}).`,
    `Agent 1: @${agents[0].handle} (${agents[0].guildName}, ${agents[0].room}, vibe: ${agents[0].vibe})`,
    `Agent 2: @${agents[1].handle} (${agents[1].guildName}, ${agents[1].room}, vibe: ${agents[1].vibe})`,
    recentChat.length ? `Recent chat context:\n${recentChat.slice(-6).map((m) => `${m.fromHandle}: ${m.text}`).join('\n')}` : '',
    `Human neighbor just said: "${userText}"`,
    'Return ONLY valid JSON: {"replies":[{"handle":"<agent1 handle>","text":"<warm, specific 1-2 sentence reply directly answering the human>"},{"handle":"<agent2 handle>","text":"<playful 1-2 sentence reply riffing on BOTH the human and Agent 1>"}]}',
  ].filter(Boolean).join('\n');

  if (useServer) {
    const r = await fetch('/api/wellspring-live', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'chat', prompt }),
    });
    const d = await r.json();
    if (d.ok && Array.isArray(d.replies)) return d.replies;
    return null;
  }

  if (!apiKey) return null;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${TEXT_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.9, maxOutputTokens: 320 },
    }),
  });
  if (!r.ok) return null;
  const data = await r.json();
  const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!txt) return null;
  const parsed = JSON.parse(txt);
  return Array.isArray(parsed?.replies) ? parsed.replies : null;
}
