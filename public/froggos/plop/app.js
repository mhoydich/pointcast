import { FlowAudio } from './audio.js';
import { DuplexController, FROGGO_BUDDIES } from './duplex.js';
import { FlowToyStage } from './toys.js';

const stageCanvas = document.getElementById('stage');
const buddyBubble = document.getElementById('buddyBubble');
const bubbleTag = document.getElementById('bubbleTag');
const bubbleText = document.getElementById('bubbleText');
const buddyOrb = document.getElementById('buddyOrb');
const buddyOrbImg = document.getElementById('buddyOrbImg');
const duplexDot = document.getElementById('duplexDot');
const duplexToggleBtn = document.getElementById('duplexToggleBtn');
const duplexDrawer = document.getElementById('duplexDrawer');
const duplexStatus = document.getElementById('duplexStatus');
const buddyPicker = document.getElementById('buddyPicker');
const filmstrip = document.getElementById('filmstrip');
const visionLabel = document.getElementById('visionLabel');
const waveCanvas = document.getElementById('duplexWaveCanvas');
const waveCtx = waveCanvas.getContext('2d');
const calloutRow = document.getElementById('calloutRow');
const cameraVideo = document.getElementById('cameraVideo');

const micBtn = document.getElementById('micBtn');
const visionBtn = document.getElementById('visionBtn');
const chimeForm = document.getElementById('chimeForm');
const chimeInput = document.getElementById('chimeInput');
const modelSelect = document.getElementById('modelSelect');
const apiKeyInput = document.getElementById('apiKeyInput');
const connectBtn = document.getElementById('connectBtn');
const connectHint = document.getElementById('connectHint');

const themeBtn = document.getElementById('themeBtn');
const themeMeta = document.getElementById('themeMeta');
const muteBtn = document.getElementById('muteBtn');
const focusBtn = document.getElementById('focusBtn');
const resetBtn = document.getElementById('resetBtn');
const frogRainBtn = document.getElementById('frogRainBtn');
const helpBtn = document.getElementById('helpBtn');
const helpModal = document.getElementById('helpModal');
const helpCloseBtn = document.getElementById('helpCloseBtn');
const helpTitle = document.getElementById('helpTitle');
const helpBody = document.getElementById('helpBody');
const helpKey = document.getElementById('helpKey');

const roundTitle = document.getElementById('roundTitle');
const roundVerb = document.getElementById('roundVerb');
const progressFill = document.getElementById('progressFill');
const stemPips = Array.from(document.querySelectorAll('#stemDots .stem-pip'));
const flowNextBtn = document.getElementById('flowNextBtn');
const flowNextText = document.getElementById('flowNextText');
const pearls = Array.from(document.querySelectorAll('.note-pearl'));
const loopToggleBtn = document.getElementById('loopToggleBtn');
const loopRandBtn = document.getElementById('loopRandBtn');
const loopClearBtn = document.getElementById('loopClearBtn');

let bubbleTimer = null;
let hasServerKey = false;

function showBubble(text, tag = 'FLOW') {
  bubbleTag.textContent = tag;
  bubbleText.textContent = text;
  buddyBubble.classList.add('show');
  if (bubbleTimer) clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => buddyBubble.classList.remove('show'), 3800);
}

// 1. Living 5-Stem Flow Audio
const audio = new FlowAudio();

audio.onStemsChange = (level) => {
  stemPips.forEach((el, i) => {
    el.classList.toggle('on', i < Math.min(4, level));
  });
};

// 2. Gemini Live Duplex 1 Controller (cleanly tucked in top-right pill)
const duplex = new DuplexController({
  onStatus: (text, state) => {
    duplexStatus.textContent = text.length > 26 ? text.slice(0, 25) + '…' : text;
    duplexStatus.className = `status-chip ${state === 'live' ? 'live' : state === 'warn' ? 'warn' : ''}`;
    duplexDot.className = `duplex-dot ${state === 'live' ? 'live' : ''}`;
    if (state === 'live') {
      connectBtn.textContent = 'Disconnect Gemini Live';
      connectBtn.classList.add('connected');
    } else {
      connectBtn.textContent = 'Go Live with Gemini Duplex';
      connectBtn.classList.remove('connected');
    }
  },
  onBubble: (line) => {
    if (duplex.connected || duplexDrawer.classList.contains('open')) {
      audio.playBuddyChirp();
      showBubble(line, duplex.connected ? 'LIVE DUPLEX' : `#${duplex.buddy.id}`);
    }
  },
  onBuddySpeaking: (speaking) => {
    duplexToggleBtn.classList.toggle('speaking', speaking);
  },
  onTranscript: () => {},
  onTimelineUpdate: ({ frames, userWave, aiWave, callouts, aiLevel }) => {
    stage.setVoiceLevels(aiLevel);
    buddyOrb.style.transform = `scale(${1 + aiLevel * 0.22})`;
    renderTimeline(frames, userWave, aiWave, callouts);
  },
});

const NEXT_NAMES = {
  snap: 'Dew Bubbles',
  bubble: 'Sand Loaf',
  slice: 'Lotus Pond',
  ripple: 'Vinyl Pond',
  orbit: 'Cocoa Snap',
};

// 3. Brand-New 5-Toy Flow Stage
const stage = new FlowToyStage(stageCanvas, {
  audio,
  duplex,
  onProgress: ({ round, progress, toyName, verb }) => {
    roundTitle.textContent = `Flow ${round} · ${toyName}`;
    roundVerb.textContent = verb;
    progressFill.style.width = `${Math.max(8, progress)}%`;
  },
  onToyHint: (info) => {
    if (!info) return;
    helpTitle.textContent = info.title;
    helpBody.textContent = `${info.hint}. Every gesture builds your 5-stem pond song.`;
    helpKey.textContent = info.key;
  },
  onToyComplete: ({ toy, label }) => {
    flowNextText.textContent = `${label} · Next: ${NEXT_NAMES[toy]} →`;
    flowNextBtn.classList.add('show');
    showBubble(label, 'FLOW ✦');
  },
});

duplex.setSourceCanvas(stageCanvas);

function selectToyTab(toy) {
  flowNextBtn.classList.remove('show');
  document.querySelectorAll('.toy-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.toy === toy);
  });
  stage.setToy(toy);
}

flowNextBtn.addEventListener('click', () => {
  audio.ensure();
  const next = stage.nextToy();
  selectToyTab(next);
});

// Wire 8-note garden pearl visuals
audio.onSlotsChange = (slots) => {
  slots.forEach((slot, i) => {
    const el = pearls[i];
    if (!el) return;
    if (slot) {
      el.classList.add('filled');
      el.style.background = slot.color;
      el.style.color = slot.color;
    } else {
      el.classList.remove('filled');
      el.style.background = '';
      el.style.color = '';
    }
  });
};

audio.onStep = (stepIdx, slot) => {
  pearls.forEach((el, i) => el.classList.toggle('active', i === stepIdx));
  stage.pulseFromSequencer(stepIdx, slot);
};

// Render synchronized Duplex Timeline
let lastFrameCount = -1;
let lastFrameTs = 0;
function renderTimeline(frames, userWave, aiWave, callouts) {
  if (!duplexDrawer.classList.contains('open')) return;

  const latestTs = frames.length ? frames[frames.length - 1].ts : 0;
  if (frames.length !== lastFrameCount || latestTs !== lastFrameTs) {
    lastFrameCount = frames.length;
    lastFrameTs = latestTs;
    if (frames.length) {
      filmstrip.innerHTML = frames
        .slice(-6)
        .map((f) => `<img src="${f.thumbUrl}" alt="Live visual frame" />`)
        .join('');
    }
  }

  const w = waveCanvas.width;
  const h = waveCanvas.height;
  waveCtx.clearRect(0, 0, w, h);

  waveCtx.strokeStyle = document.body.classList.contains('night')
    ? 'rgba(255,255,255,0.08)'
    : 'rgba(67,43,32,0.09)';
  waveCtx.lineWidth = 1;
  waveCtx.beginPath();
  waveCtx.moveTo(0, h / 2);
  waveCtx.lineTo(w, h / 2);
  waveCtx.stroke();

  const barW = w / userWave.length;
  for (let i = 0; i < userWave.length; i++) {
    const x = i * barW;
    const uh = Math.max(2, userWave[i] * (h * 0.42));
    waveCtx.fillStyle = document.body.classList.contains('night')
      ? 'rgba(205, 212, 230, 0.72)'
      : 'rgba(110, 102, 96, 0.58)';
    waveCtx.beginPath();
    waveCtx.roundRect(x + 1, h * 0.25 - uh / 2, Math.max(2, barW - 2), uh, 2);
    waveCtx.fill();

    const ah = Math.max(2, aiWave[i] * (h * 0.44));
    waveCtx.fillStyle = '#4C8DF6';
    waveCtx.beginPath();
    waveCtx.roundRect(x + 1, h * 0.75 - ah / 2, Math.max(2, barW - 2), ah, 2);
    waveCtx.fill();
  }

  calloutRow.innerHTML = callouts
    .slice(-3)
    .map((c) => `<span class="callout-chip ${c.kind}">${c.label}</span>`)
    .join('');
}

// Build Froggo Buddy Picker
FROGGO_BUDDIES.forEach((b, idx) => {
  const btn = document.createElement('button');
  btn.className = `buddy-choice ${idx === 0 ? 'active' : ''}`;
  btn.innerHTML = `<img src="./froggos/${b.id}.png" alt="${b.name}" /><span>#${b.id}</span>`;
  btn.title = `${b.name} — ${b.vibe}`;
  btn.addEventListener('click', () => {
    audio.ensure();
    document.querySelectorAll('.buddy-choice').forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
    duplex.setBuddy(b.id);
    stage.setFroggo(b.id);
    buddyOrbImg.src = `./froggos/${b.id}.png`;
    showBubble(`${b.name} is in the flow.`, `#${b.id}`);
  });
  buddyPicker.appendChild(btn);
});

// Dock toy switching
document.querySelectorAll('.toy-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    audio.ensure();
    selectToyTab(tab.dataset.toy);
  });
});

// Top-left garden loop controls
loopToggleBtn.addEventListener('click', () => {
  audio.ensure();
  const running = audio.toggleLoop();
  loopToggleBtn.textContent = running ? '⏸' : '▶';
});
loopRandBtn.addEventListener('click', () => {
  audio.randomizeLoop();
  showBubble('sparkled a fresh 8-note pond melody.', 'MELODY');
});
loopClearBtn.addEventListener('click', () => audio.clearLoop());

// Top-right toggles
themeBtn.addEventListener('click', () => {
  const isNight = document.body.classList.toggle('night');
  themeBtn.textContent = isNight ? '☀️' : '🌙';
  themeMeta.setAttribute('content', isNight ? '#141b32' : '#fffefc');
  stage.setTheme(isNight ? 'night' : 'day');
});

muteBtn.addEventListener('click', () => {
  audio.ensure();
  const nextMuted = !audio.muted;
  audio.setMuted(nextMuted);
  muteBtn.textContent = nextMuted ? '🔇' : '🔊';
});

focusBtn.addEventListener('click', () => {
  const isFocus = document.body.classList.toggle('focus-mode');
  stage.setFocusMode(isFocus);
  if (isFocus) duplexDrawer.classList.remove('open');
});

duplexToggleBtn.addEventListener('click', () => {
  audio.ensure();
  duplexDrawer.classList.toggle('open');
});

helpBtn.addEventListener('click', () => helpModal.classList.add('open'));
helpCloseBtn.addEventListener('click', () => helpModal.classList.remove('open'));
helpModal.addEventListener('click', (e) => {
  if (e.target === helpModal) helpModal.classList.remove('open');
});
resetBtn.addEventListener('click', () => {
  flowNextBtn.classList.remove('show');
  stage.resetCurrentToy();
  showBubble('dealt fresh Froggos from all 24!', 'SHUFFLE 🐸');
});

frogRainBtn.addEventListener('click', () => {
  stage.triggerFroggoRain(10);
  showBubble('froggo rain! tap them to boing.', '🐸+');
});

// Duplex Drawer controls
micBtn.addEventListener('click', async () => {
  audio.ensure();
  const active = await duplex.toggleMic();
  micBtn.classList.toggle('on', active);
  micBtn.textContent = active ? '🎙️ Mic Live' : '🎙️ Mic Off';
});

visionBtn.addEventListener('click', async () => {
  const nextSrc = duplex.visionSource === 'canvas' ? 'camera' : 'canvas';
  const ok = await duplex.setVisionSource(nextSrc, cameraVideo);
  const onCam = ok && duplex.visionSource === 'camera';
  visionBtn.classList.toggle('on', onCam);
  visionBtn.textContent = onCam ? '🐸 Watch Pond' : '📷 Use Camera';
  visionLabel.textContent = onCam ? 'Live Camera' : 'Pond Canvas';
  cameraVideo.classList.toggle('show', onCam);
});

chimeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  audio.ensure();
  const val = chimeInput.value.trim();
  if (!val) return;
  chimeInput.value = '';
  duplex.sendQuickPrompt(val);
});

try {
  const saved = sessionStorage.getItem('froggo_duplex_key');
  if (saved) apiKeyInput.value = saved;
} catch {}

// Probe PointCast ephemeral token API first, then local dev server
let tokenEndpoint = '/api/froggos-duplex-token';
(async () => {
  for (const probe of [
    { health: '/api/froggos-duplex-token', mint: '/api/froggos-duplex-token' },
    { health: '/api/health', mint: '/api/ephemeral-token' },
  ]) {
    try {
      const r = await fetch(probe.health);
      if (!r.ok) continue;
      const info = await r.json();
      if (typeof info.hasServerKey === 'boolean') {
        hasServerKey = info.hasServerKey;
        tokenEndpoint = probe.mint;
        if (hasServerKey) {
          connectHint.textContent = 'Live ephemeral tokens active! Click Go Live — no API key needed.';
          apiKeyInput.placeholder = 'Optional (PointCast token active)';
        }
        break;
      }
    } catch {}
  }
})();

connectBtn.addEventListener('click', async () => {
  audio.ensure();
  if (duplex.connected) {
    duplex.disconnect();
    return;
  }
  const key = apiKeyInput.value.trim();
  const model = modelSelect.value;
  if (key) {
    try { sessionStorage.setItem('froggo_duplex_key', key); } catch {}
  }

  connectBtn.disabled = true;
  try {
    await duplex.connectGemini({
      apiKey: key,
      model,
      useServerToken: !key && hasServerKey,
      tokenEndpoint,
    });
    showBubble(`Connected live on ${duplex.model}! Talk or play.`, 'LIVE');
  } catch (err) {
    duplexStatus.textContent = 'Preview';
    duplexStatus.className = 'status-chip warn';
    showBubble(err.message || 'Could not connect — still vibing in Preview.', 'NOTE');
  } finally {
    connectBtn.disabled = false;
  }
});
