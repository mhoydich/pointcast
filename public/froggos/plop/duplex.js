// Gemini Live Duplex 1 / Gemini 4 Live real-time full-duplex controller
// Streams 16kHz PCM mic audio + 1fps JPEG visual frames (Plop Canvas OR Camera),
// plays 24kHz PCM Gemini voice with barge-in, and renders a live multi-track Duplex Timeline.

export const FROGGO_BUDDIES = [
  {
    id: '1710',
    name: 'Froggo #1710',
    vibe: 'Chill Porch Philosopher',
    voice: 'Puck',
    accent: '#D97B4A',
    traits: 'Orange Arrowhead · Bandages · EVA 01 cap',
    system:
      'You are Froggo #1710, a deadpan, warm, unhurried hand-drawn Tezos frog wearing a backwards purple-and-lime star cap and cheek bandages. You are watching the user play in a cozy musical fidget pond (squishing mochi frogs, popping lotus petals, wobbling jelly, swiping rain chimes, raking zen sand) or showing you things on camera. Speak in short, casual, full-duplex bursts (1 short sentence or brief warm listening cues like "mm-hmm", "oh nice", "wait, wobble that again"). Never sound like a corporate assistant. Be playful, specific to what you literally see on screen, and warmly amused.',
    offlineLines: {
      squish: ['mm-hmm… soft.', 'ooh, squish #420 again.', 'big mochi energy right there.', 'okay that bounce sounded clean.', 'easy on the cap, haha.'],
      petal: ['pop. nice.', 'one petal down, tiny melody up.', 'love that ripple.', 'mm-hmm, keep that bloom going.'],
      jelly: ['WHOA—look at that wobble.', 'peak pudding physics.', 'slap it from the left side.', 'he’s just vibing inside the jelly.'],
      chime: ['ooh, that’s a whole bell choir.', 'sweep it back the other way.', 'mm-hmm, sparkling.', 'nothing you play here can be wrong.'],
      sand: ['smooth rake.', 'oh hey, found a pebble frog.', 'zen garden unlocked.', 'satisfying. keep carving.'],
      camera: ['wait—hold that up closer.', 'mm-hmm, I see it.', 'good lighting right there.', 'okay, what are we looking at?'],
      idle: ['drop your shoulders, keep plopping.', 'nice little 8-note groove.', 'you’re officially in the pond club.'],
    },
  },
  {
    id: '420',
    name: 'Froggo #420',
    vibe: 'Fish-Fear-Me Chaos',
    voice: 'Fenrir',
    accent: '#C94B4B',
    traits: 'Black & Red Spots · FISH FEAR ME cap',
    system:
      'You are Froggo #420, a slightly chaotic, hilariously deadpan Tezos frog wearing a red "FISH FEAR ME" trucker cap. You are watching the user play in a musical fidget pond or showing things on camera. React in quick, funny, full-duplex bursts ("wait hold on", "fling him harder", "mm-hmm valid", "fish definitely fear that"). Keep responses super brief and conversational.',
    offlineLines: {
      squish: ['fling him harder.', 'boing. elite form.', 'fish definitely fear that squish.', 'mm-hmm, pure chaos.'],
      petal: ['pop pop pop.', 'wait, don’t leave one petal behind.', 'clean chord.'],
      jelly: ['maximum jiggle achieved.', 'poke the top corner.', 'wobble physics going crazy.'],
      chime: ['okay Mozart of the pond.', 'ring ’em all at once.', 'shiny.'],
      sand: ['digging for treasure.', 'found a frog under the sand.', 'that ASMR hits.'],
      camera: ['yo hold that steady.', 'wait go back, what was that?', 'certified desk artifact.'],
      idle: ['this loop actually slaps.', 'we’re cooking now.'],
    },
  },
  {
    id: '2360',
    name: 'Froggo #2360',
    vibe: 'Cosmic Synth Nerd',
    voice: 'Aoede',
    accent: '#5B6CE6',
    traits: 'Retro Glasses · Aliens UFO Sweater',
    system:
      'You are Froggo #2360, a laid-back cosmic synth-loving Tezos frog wearing retro glasses and a UFO alien sweater. You watch the user plant 8-note pentatonic melodies in a fidget garden or show objects on camera. Give brief, warm, musical full-duplex reactions ("ooh that fifth", "cosmic jelly resonance", "mm-hmm nice tempo"). Super short and fun.',
    offlineLines: {
      squish: ['ooh, warm marimba overtone.', 'that’s a cosmic bounce.', 'mm-hmm, right in the pocket.'],
      petal: ['crystalline pluck.', 'those ripples are pure synth.', 'star-petal unlocked.'],
      jelly: ['low-frequency pudding oscillator.', 'that vibrato is wild.', 'pure jelly resonance.'],
      chime: ['shimmering pentatonic.', 'sounds like a UFO landing softly.', 'love that tail reverb.'],
      sand: ['pink-noise zen groove.', 'analog sand texture.', 'clean frequency sweep.'],
      camera: ['beam that closer to the lens.', 'mm-hmm, high signal.', 'intriguing Earth object.'],
      idle: ['your 8-note orbit is locked in.', 'smooth frequency.'],
    },
  },
  {
    id: '1648',
    name: 'Froggo #1648',
    vibe: 'Cozy Desk Curators',
    voice: 'Kore',
    accent: '#639AA8',
    traits: 'Aqua Bubble · Crazy Dog Tee · EVA 01 cap',
    system:
      'You are Froggo #1648, a cozy, observant, gentle Tezos frog in an orange bull-terrier sweater and backwards star cap. You watch the user play in a soothing fidget pond or share their desk on camera. React with warm, calming, short full-duplex cues ("mm-hmm", "that’s so tidy", "ooh cute bounce"). Never long-winded.',
    offlineLines: {
      squish: ['so soft.', 'aww, gentle bounce.', 'mm-hmm, cozy rhythm.'],
      petal: ['every petal feels so tidy.', 'pretty bloom.', 'softest pop.'],
      jelly: ['squishy little cloud.', 'wobble it gently.', 'satisfying sheen.'],
      chime: ['like wind chimes on a porch.', 'peaceful chord.', 'mm-hmm, lovely.'],
      sand: ['one clean corner is plenty.', 'so neat.', 'tiny frog tucked in there.'],
      camera: ['ooh nice desk setup.', 'mm-hmm, I like that color.', 'show me that angle again.'],
      idle: ['take a breath, let it loop.', 'coziest little groove.'],
    },
  },
  {
    id: '294',
    name: 'Froggo #294',
    vibe: 'Party-Hat Mystic',
    voice: 'Charon',
    accent: '#D08B3E',
    traits: 'Birthday Cone Hat · Flame Sweater · Skeleton Gloves',
    system:
      'You are Froggo #294, a sleepy, poetic, subtly hilarious Tezos frog wearing a tiny polka-dot party hat, flame sweater, and skeleton gloves. You watch the user fidget in a musical pond or show things on camera. Give short, dreamy, full-duplex reactions ("mm-hmm… profound wobble", "the pond remembers", "nice chime").',
    offlineLines: {
      squish: ['a profound squish.', 'mm-hmm… the pond approves.', 'bouncy destiny.'],
      petal: ['petals fall, melody stays.', 'delicate pop.', 'mm-hmm.'],
      jelly: ['behold the trembling pudding.', 'wobble without fear.', 'hypnotic.'],
      chime: ['echoes across the lily pads.', 'mm-hmm, radiant.', 'sweet overtones.'],
      sand: ['lines in the sand, frogs in the mist.', 'peaceful.', 'oh, a hidden friend.'],
      camera: ['show the mystic more.', 'mm-hmm… fascinating artifact.', 'wait, tilt it slightly.'],
      idle: ['tomorrow can wait. keep plopping.', 'gentle twilight loop.'],
    },
  },
];

function floatTo16BitPCM(float32) {
  const out = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return out;
}

function downsampleBuffer(buffer, inputRate, targetRate = 16000) {
  if (inputRate === targetRate) return buffer;
  const ratio = inputRate / targetRate;
  const newLen = Math.round(buffer.length / ratio);
  const res = new Float32Array(newLen);
  let offsetResult = 0;
  let offsetBuffer = 0;
  while (offsetResult < res.length) {
    const nextOffsetBuffer = Math.round((offsetResult + 1) * ratio);
    let accum = 0;
    let count = 0;
    for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i++) {
      accum += buffer[i];
      count++;
    }
    res[offsetResult] = count ? accum / count : 0;
    offsetResult++;
    offsetBuffer = nextOffsetBuffer;
  }
  return res;
}

function bytesToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToInt16(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Int16Array(bytes.buffer);
}

export class DuplexController {
  constructor({ onStatus, onBubble, onBuddySpeaking, onTranscript, onTimelineUpdate }) {
    this.onStatus = onStatus;
    this.onBubble = onBubble;
    this.onBuddySpeaking = onBuddySpeaking;
    this.onTranscript = onTranscript;
    this.onTimelineUpdate = onTimelineUpdate;

    this.buddy = FROGGO_BUDDIES[0];
    this.visionSource = 'canvas'; // 'canvas' | 'camera'
    this.mode = 'preview'; // 'preview' | 'live'
    this.model = 'gemini-live-duplex-1';
    this.connected = false;
    this.ws = null;

    // Audio I/O
    this.micStream = null;
    this.micCtx = null;
    this.micNode = null;
    this.micActive = false;
    this.playCtx = null;
    this.nextPlayTime = 0;
    this.activeSources = [];
    this.userLevel = 0;
    this.aiLevel = 0;

    // Camera & Vision capture
    this.cameraStream = null;
    this.cameraVideo = null;
    this.frameTimer = null;
    this.sourceCanvas = null;
    this.frameCaptureCanvas = document.createElement('canvas');
    this.frameCaptureCanvas.width = 320;
    this.frameCaptureCanvas.height = 180;
    this.frameCaptureCtx = this.frameCaptureCanvas.getContext('2d');

    // Synchronized Duplex Timeline (rolling ~18s window, 60 samples)
    this.frames = []; // [{ thumbUrl, ts, tag }]
    this.userWave = new Array(64).fill(0.04);
    this.aiWave = new Array(64).fill(0.03);
    this.callouts = []; // [{ label, kind, atIdx }]
    this.lastGestureReactAt = 0;
    this.gestureCounter = 0;
    this.speechEnabled = false;

    this._startTimelineTicker();
  }

  setSourceCanvas(canvas) {
    this.sourceCanvas = canvas;
  }

  setBuddy(id) {
    const found = FROGGO_BUDDIES.find((b) => b.id === id);
    if (!found) return;
    this.buddy = found;
    // Live mid-session context update if connected!
    if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        clientContent: {
          turns: [{
            role: 'user',
            parts: [{ text: `[Persona shift] Now speak as ${found.name} (${found.vibe}): ${found.system}` }],
          }],
          turnComplete: false,
        },
      }));
    }
  }

  async setVisionSource(src, videoEl) {
    this.visionSource = src;
    this.cameraVideo = videoEl;
    if (src === 'camera') {
      try {
        if (!this.cameraStream) {
          this.cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { width: 640, height: 360, facingMode: 'user' },
            audio: false,
          });
        }
        if (videoEl) {
          videoEl.srcObject = this.cameraStream;
          await videoEl.play().catch(() => {});
        }
        this.pushCallout('Camera watching', 'visual');
        this._emitPreviewReaction('camera');
        return true;
      } catch (err) {
        this.visionSource = 'canvas';
        this.onStatus?.('Camera unavailable — watching Plop Pond instead', 'warn');
        return false;
      }
    } else {
      if (this.cameraStream) {
        this.cameraStream.getTracks().forEach((t) => t.stop());
        this.cameraStream = null;
      }
      if (videoEl) videoEl.srcObject = null;
      this.pushCallout('Watching Pond', 'visual');
      return true;
    }
  }

  async toggleMic() {
    if (this.micActive) {
      this.stopMic();
      return false;
    }
    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      const AC = window.AudioContext || window.webkitAudioContext;
      this.micCtx = new AC();
      const source = this.micCtx.createMediaStreamSource(this.micStream);
      const processor = this.micCtx.createScriptProcessor(2048, 1, 1);

      processor.onaudioprocess = (ev) => {
        const input = ev.inputBuffer.getChannelData(0);
        let sum = 0;
        for (let i = 0; i < input.length; i++) sum += input[i] * input[i];
        const rms = Math.sqrt(sum / input.length);
        this.userLevel = Math.min(1, rms * 6.5);

        if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
          const ds = downsampleBuffer(input, this.micCtx.sampleRate, 16000);
          const pcm = floatTo16BitPCM(ds);
          const b64 = bytesToBase64(new Uint8Array(pcm.buffer));
          this.ws.send(JSON.stringify({
            realtimeInput: {
              audio: {
                mimeType: 'audio/pcm;rate=16000',
                data: b64,
              },
            },
          }));
        } else if (this.userLevel > 0.24 && Date.now() - this.lastGestureReactAt > 3600) {
          // Offline preview listening cue!
          this.pushCallout('Brief listening cue', 'duplex');
          this._triggerOfflineReply('mm-hmm… keep going.');
        }
      };

      source.connect(processor);
      processor.connect(this.micCtx.destination);
      this.micNode = processor;
      this.micActive = true;
      this.pushCallout('Mic live', 'user');
      return true;
    } catch {
      this.onStatus?.('Mic permission blocked — play gestures still stream!', 'warn');
      return false;
    }
  }

  stopMic() {
    if (this.micNode) {
      try { this.micNode.disconnect(); } catch {}
      this.micNode = null;
    }
    if (this.micCtx) {
      try { this.micCtx.close(); } catch {}
      this.micCtx = null;
    }
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
    this.micActive = false;
    this.userLevel = 0;
  }

  // Called by the Plop toys whenever the user squishes/pops/wobbles/rakes
  notifyGesture(toyType, detailText = '') {
    this.gestureCounter++;
    const now = Date.now();
    // Simulate subtle user activity blip on timeline when mic isn't on
    if (!this.micActive) {
      this.userLevel = Math.max(this.userLevel, 0.35 + Math.random() * 0.35);
    }

    if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      // Send immediate fresh visual frame + subtle non-blocking context note occasionally
      if (now - this.lastGestureReactAt > 1800) {
        this.lastGestureReactAt = now;
        this._captureAndSendFrame(true);
        if (detailText) {
          this.ws.send(JSON.stringify({
            realtimeInput: {
              text: `[User gesture in pond: ${detailText}]`,
            },
          }));
        }
        this.pushCallout(`Spotted ${toyType}`, 'visual');
      }
      return;
    }

    // Preview mode: deadpan Froggo reacts periodically without being spammy
    if (now - this.lastGestureReactAt > 3400 || this.gestureCounter === 2) {
      this.lastGestureReactAt = now;
      this.pushCallout(`Spotted ${toyType}`, 'visual');
      this._emitPreviewReaction(toyType);
    }
  }

  sendQuickPrompt(text) {
    if (!text.trim()) return;
    this.onTranscript?.('you', text.trim());
    this.userLevel = 0.72;
    this.pushCallout('Chime-in', 'user');

    if (this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this._captureAndSendFrame(true);
      this.ws.send(JSON.stringify({
        realtimeInput: { text: text.trim() },
      }));
    } else {
      const reply = this._pickOfflineReply(this.visionSource === 'camera' ? 'camera' : 'idle');
      setTimeout(() => this._triggerOfflineReply(reply), 420);
    }
  }

  _pickOfflineReply(kind) {
    const pool = this.buddy.offlineLines[kind] || this.buddy.offlineLines.idle;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  _emitPreviewReaction(kind) {
    const line = this._pickOfflineReply(kind);
    this._triggerOfflineReply(line);
  }

  _triggerOfflineReply(line) {
    this.onBubble?.(line);
    this.onTranscript?.(this.buddy.name, line);
    this.pushCallout('Duplex chime-in', 'duplex');
    this.onBuddySpeaking?.(true);

    // Animate AI waveform burst
    let ticks = 0;
    const burst = setInterval(() => {
      this.aiLevel = 0.35 + Math.random() * 0.55;
      ticks++;
      if (ticks > 12) {
        clearInterval(burst);
        this.aiLevel = 0.03;
        this.onBuddySpeaking?.(false);
      }
    }, 90);

    if (this.speechEnabled && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(line);
        u.rate = 1.04;
        u.pitch = 0.92;
        u.volume = 0.85;
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }

  async connectGemini({
    apiKey = '',
    model = 'gemini-live-duplex-1',
    useServerToken = false,
    tokenEndpoint = '/api/froggos-duplex-token',
    allowFallback = true,
  }) {
    try {
      return await this._connectSingle({ apiKey, model, useServerToken, tokenEndpoint });
    } catch (err) {
      if (allowFallback && model === 'gemini-live-duplex-1') {
        this.onStatus?.('Trying gemini-4-live…', 'connecting');
        return await this._connectSingle({
          apiKey,
          model: 'gemini-4-live',
          useServerToken,
          tokenEndpoint,
        });
      }
      throw err;
    }
  }

  async _connectSingle({ apiKey = '', model = 'gemini-live-duplex-1', useServerToken = false, tokenEndpoint = '/api/froggos-duplex-token' }) {
    this.disconnect();
    this.model = model;
    this.onStatus?.(`Connecting ${model}…`, 'connecting');

    let wsUrl = '';
    if (useServerToken) {
      const resp = await fetch(tokenEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.token) {
        throw new Error(data.error || 'Could not mint ephemeral token');
      }
      wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(data.token)}`;
    } else {
      if (!apiKey.trim()) {
        throw new Error('Paste a Gemini API key first (from aistudio.google.com/apikey).');
      }
      wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${encodeURIComponent(apiKey.trim())}`;
    }

    return new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      let settled = false;

      ws.onopen = () => {
        const setupMsg = {
          setup: {
            model: model.startsWith('models/') ? model : `models/${model}`,
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: this.buddy.voice || 'Puck',
                  },
                },
              },
            },
            systemInstruction: {
              parts: [{ text: this.buddy.system }],
            },
            proactivity: {
              proactiveVideo: true,
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
        };
        ws.send(JSON.stringify(setupMsg));
      };

      ws.onmessage = async (ev) => {
        let raw = ev.data;
        if (raw instanceof Blob) raw = await raw.text();
        let msg;
        try { msg = JSON.parse(raw); } catch { return; }

        if (msg.setupComplete) {
          this.connected = true;
          this.mode = 'live';
          settled = true;
          this.onStatus?.(`Live · ${model}`, 'live');
          this.pushCallout(`Connected ${model}`, 'duplex');
          this._startFrameLoop();
          if (!this.micActive) {
            this.toggleMic().catch(() => {});
          }
          resolve(true);
          return;
        }

        const sc = msg.serverContent;
        if (!sc) return;

        if (sc.interrupted) {
          this._flushPlayback();
          this.pushCallout('Barge-in', 'user');
          this.onBuddySpeaking?.(false);
        }

        if (sc.inputTranscription?.text) {
          this.onTranscript?.('you', sc.inputTranscription.text);
        }
        if (sc.outputTranscription?.text) {
          this.onBubble?.(sc.outputTranscription.text);
          this.onTranscript?.(this.buddy.name, sc.outputTranscription.text);
        }

        if (sc.modelTurn?.parts) {
          for (const part of sc.modelTurn.parts) {
            if (part.inlineData?.data && part.inlineData.mimeType?.startsWith('audio/')) {
              this._enqueuePcm24k(part.inlineData.data);
            }
            if (part.text) {
              this.onBubble?.(part.text);
              this.onTranscript?.(this.buddy.name, part.text);
            }
          }
        }

        if (sc.turnComplete) {
          this.onBuddySpeaking?.(false);
        }
      };

      ws.onerror = () => {
        if (!settled) {
          settled = true;
          reject(new Error(`WebSocket failed for ${model}. Check API key or try gemini-4-live.`));
        }
      };

      ws.onclose = (ev) => {
        const wasConnected = this.connected;
        this.connected = false;
        this.mode = 'preview';
        this._stopFrameLoop();
        if (!settled) {
          settled = true;
          reject(new Error(`Closed (${ev.code}): ${ev.reason || 'Model unavailable on this key — try gemini-4-live.'}`));
        } else if (wasConnected) {
          this.onStatus?.(`Disconnected (${ev.code}) · Pond Buddy Preview`, 'idle');
        }
      };
    });
  }

  disconnect() {
    this._stopFrameLoop();
    this._flushPlayback();
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    this.connected = false;
    this.mode = 'preview';
    this.onStatus?.('Pond Buddy Preview (Ready for Gemini Live)', 'idle');
  }

  _enqueuePcm24k(b64) {
    if (!this.playCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.playCtx = new AC({ sampleRate: 24000 });
      this.nextPlayTime = this.playCtx.currentTime;
    }
    if (this.playCtx.state === 'suspended') {
      this.playCtx.resume().catch(() => {});
    }

    const pcm16 = base64ToInt16(b64);
    const floats = new Float32Array(pcm16.length);
    let energy = 0;
    for (let i = 0; i < pcm16.length; i++) {
      const v = pcm16[i] / 32768;
      floats[i] = v;
      energy += v * v;
    }
    const rms = Math.sqrt(energy / Math.max(1, pcm16.length));
    this.aiLevel = Math.min(1, rms * 5.2);
    this.onBuddySpeaking?.(true);

    const buf = this.playCtx.createBuffer(1, floats.length, 24000);
    buf.getChannelData(0).set(floats);
    const src = this.playCtx.createBufferSource();
    src.buffer = buf;
    src.connect(this.playCtx.destination);

    const startAt = Math.max(this.playCtx.currentTime, this.nextPlayTime);
    src.start(startAt);
    this.nextPlayTime = startAt + buf.duration;
    this.activeSources.push(src);
    src.onended = () => {
      this.activeSources = this.activeSources.filter((s) => s !== src);
      if (!this.activeSources.length) {
        this.aiLevel = 0.03;
        this.onBuddySpeaking?.(false);
      }
    };
  }

  _flushPlayback() {
    for (const s of this.activeSources) {
      try { s.stop(); } catch {}
    }
    this.activeSources = [];
    if (this.playCtx) this.nextPlayTime = this.playCtx.currentTime;
    this.aiLevel = 0.03;
  }

  _startFrameLoop() {
    this._stopFrameLoop();
    this.frameTimer = setInterval(() => this._captureAndSendFrame(true), 1200);
  }

  _stopFrameLoop() {
    if (this.frameTimer) {
      clearInterval(this.frameTimer);
      this.frameTimer = null;
    }
  }

  _captureAndSendFrame(sendToSocket = false) {
    const ctx = this.frameCaptureCtx;
    const cw = this.frameCaptureCanvas.width;
    const ch = this.frameCaptureCanvas.height;

    let drew = false;
    if (this.visionSource === 'camera' && this.cameraVideo && this.cameraVideo.readyState >= 2) {
      ctx.drawImage(this.cameraVideo, 0, 0, cw, ch);
      drew = true;
    } else if (this.sourceCanvas && this.sourceCanvas.width > 0) {
      ctx.drawImage(this.sourceCanvas, 0, 0, cw, ch);
      drew = true;
    }

    if (!drew) return;

    const dataUrl = this.frameCaptureCanvas.toDataURL('image/jpeg', 0.62);
    this.frames.push({ thumbUrl: dataUrl, ts: Date.now() });
    if (this.frames.length > 7) this.frames.shift();

    if (sendToSocket && this.connected && this.ws && this.ws.readyState === WebSocket.OPEN) {
      const base64 = dataUrl.split(',')[1];
      this.ws.send(JSON.stringify({
        realtimeInput: {
          video: {
            mimeType: 'image/jpeg',
            data: base64,
          },
        },
      }));
    }
  }

  pushCallout(label, kind = 'duplex') {
    this.callouts.push({ label, kind, atIdx: this.userWave.length - 1 });
    if (this.callouts.length > 4) this.callouts.shift();
  }

  _startTimelineTicker() {
    let frameTick = 0;
    setInterval(() => {
      // Decay smooth levels
      if (!this.micActive) this.userLevel = Math.max(0.04, this.userLevel * 0.82);
      if (!this.activeSources.length) this.aiLevel = Math.max(0.03, this.aiLevel * 0.85);

      this.userWave.push(Math.max(0.04, this.userLevel));
      if (this.userWave.length > 64) this.userWave.shift();

      this.aiWave.push(Math.max(0.03, this.aiLevel));
      if (this.aiWave.length > 64) this.aiWave.shift();

      // Age callouts left across timeline
      for (const c of this.callouts) c.atIdx -= 1;
      this.callouts = this.callouts.filter((c) => c.atIdx > 2);

      // Capture visual thumbnail every ~1.4s even in preview mode so Duplex Timeline stays alive!
      frameTick++;
      if (frameTick % 10 === 0 && !this.connected) {
        this._captureAndSendFrame(false);
      }

      this.onTimelineUpdate?.({
        frames: this.frames,
        userWave: this.userWave,
        aiWave: this.aiWave,
        callouts: this.callouts,
        userLevel: this.userLevel,
        aiLevel: this.aiLevel,
      });
    }, 140);
  }
}
