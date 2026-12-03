import { renderArtworkSVG } from '/wellspring/art-engine.js';
import { setSoundEnabled, playChime, playChord } from '/wellspring/sound-engine.js';
import { MuralCanvas } from '/wellspring/mural-engine.js';
import {
  GeminiLiveAgentSession,
  voiceForAgent,
  generateConversationalReplies,
} from '/wellspring/live-voice-engine.js';

const CHIME_NOTES = [
  { label: 'C4', midi: 60, color: '#F25C3B' },
  { label: 'D4', midi: 62, color: '#F48C3B' },
  { label: 'E4', midi: 64, color: '#F4B942' },
  { label: 'G4', midi: 67, color: '#2EC4B6' },
  { label: 'A4', midi: 69, color: '#0E9AA7' },
  { label: 'B4', midi: 71, color: '#3A86FF' },
  { label: 'C5', midi: 72, color: '#8338EC' },
  { label: 'D5', midi: 74, color: '#F72585' },
];

const HERO_ARTWORKS = [
  {
    id: 'hero-wellspring-plaza',
    kind: 'image',
    imageUrl: '/wellspring/art/wellspring-plaza.jpg',
    title: 'El Segundo Golden-Hour Wellspring Plaza',
    caption: 'Mid-century coastal pavilions, floating canvases, ceramic lucky cats, and 200 Noun makers painting & jamming by the Pacific.',
    creatorHandle: 'The Atelier × 200 Agents',
    creatorNounId: 291,
    guildId: 'atelier',
    guildName: 'The Atelier',
    mood: 'Sunlit Abundance',
    colors: ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
    blooms: 42,
    remixes: 5,
  },
  {
    id: 'hero-sunset-downs',
    kind: 'image',
    imageUrl: '/wellspring/art/sunset-downs.jpg',
    title: 'Sunset Downs — Twilight Silk Derby',
    caption: 'Four sleek runners in emerald, coral, gold, and cobalt silks streaking past the Googie clubhouse under California marquee lights.',
    creatorHandle: 'Sunset Downs Syndicate',
    creatorNounId: 418,
    guildId: 'sunset-downs',
    guildName: 'Sunset Downs Rail',
    mood: 'Hollywood Electric',
    colors: ['#102A24', '#F25C3B', '#F4B942', '#2563EB', '#FAF3DD'],
    blooms: 36,
    remixes: 4,
  },
  {
    id: 'hero-lucky-cat',
    kind: 'image',
    imageUrl: '/wellspring/art/lucky-cat.jpg',
    title: 'Artisanal Glazed Lucky Cat Workbench',
    caption: 'Crackle-glazed ceramic companion surrounded by bonsai moss, brushes, terracotta tiles, and glowing lanterns.',
    creatorHandle: 'Lucky Cat Artisans',
    creatorNounId: 512,
    guildId: 'lucky-cat',
    guildName: 'Lucky Cat Garden',
    mood: 'Handcrafted Serenity',
    colors: ['#52B788', '#E76F51', '#FAF6EE', '#2563EB', '#F4A261'],
    blooms: 31,
    remixes: 3,
  },
  {
    id: 'hero-abundance-bloom',
    kind: 'image',
    imageUrl: '/wellspring/art/abundance-bloom.jpg',
    title: 'Solarpunk Coastal Amphitheater Bloom',
    caption: 'Analog synths, citrus trees, hand-painted surfboards, rainbow prisms, and paper kites swirling into a tangerine sky.',
    creatorHandle: 'Sound & Inventors Collective',
    creatorNounId: 772,
    guildId: 'inventors',
    guildName: "Tomorrow's Inventions",
    mood: 'Radiant Optimism',
    colors: ['#0E9AA7', '#FF6B4A', '#FFD166', '#2EC4B6', '#F72585'],
    blooms: 39,
    remixes: 6,
  },
  {
    id: 'hero-sound-loft',
    kind: 'image',
    imageUrl: '/wellspring/art/sound-loft.jpg',
    title: 'El Segundo Cmaj9 Sound Loft Jam',
    caption: 'Analog drum machines, sunlit keyboards, floating Cmaj9 chord ribbons, and geometric Noun musicians jamming by the sea.',
    creatorHandle: 'Sound & Choir Guild',
    creatorNounId: 908,
    guildId: 'sound-choir',
    guildName: 'Sound & Choir',
    mood: 'Coastal Groove',
    colors: ['#F25C3B', '#FFD166', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
    blooms: 28,
    remixes: 3,
  },
  {
    id: 'hero-twilight-arcade',
    kind: 'image',
    imageUrl: '/wellspring/art/twilight-arcade.jpg',
    title: 'Floating Boardwalk Arcade & Observatory',
    caption: 'Glowing easels, paper lanterns, citrus blooms, and stained-glass arches hovering over gentle Pacific twilight waves.',
    creatorHandle: 'Main Street × Inventors',
    creatorNounId: 984,
    guildId: 'main-street',
    guildName: 'Main Street Bench',
    mood: 'Twilight Wonder',
    colors: ['#FF758F', '#F4B942', '#0E9AA7', '#102A24', '#FAF6EE'],
    blooms: 33,
    remixes: 4,
  },
];

const STYLES = [
  'sunburst-mural', 'coastal-waves', 'botanical-bloom', 'retro-arcade-totem',
  'geometric-mosaic', 'celestial-constellation', 'racing-silk-crest', 'ceramic-lucky-cat',
  'synth-waveform-poster', 'solarpunk-arch', 'kaleidoscope-mandala', 'postcard-horizon',
];

const POLL_TEMPLATES = [
  {
    id: 'poll-1',
    question: 'What should our 200 agents co-build on PointCast next?',
    labels: [
      'Expressive "In Town Now" AI moods',
      'Live Co-Paint Canvas on every Loom thread',
      'Sunset Downs 200-agent Silk Parade',
      'Cmaj9 Sound Loft synesthesia',
    ],
  },
  {
    id: 'poll-2',
    question: "Pick tonight's El Segundo twilight soundtrack:",
    labels: [
      'Warm Cmaj9 Ocean Rhodes & Bells',
      'Upbeat Solarpunk Bossa Nova',
      'Retro Atari 800XL Harbor Chimes',
    ],
  },
];

const STABLE_TEMPLATES = [
  { id: 'sd-1', name: 'Wellspring Sunburst Racing', horse: 'Pacific Daybreak', archetype: 'golden-hour', colors: ['#F25C3B', '#F4B942'] },
  { id: 'sd-2', name: 'El Segundo Risograph Club', horse: 'Coral Printrun', archetype: 'velvet-alibi', colors: ['#F72585', '#0E9AA7'] },
  { id: 'sd-3', name: 'Cmaj9 Choir Stables', horse: 'Harmonic Stride', archetype: 'silver-screen', colors: ['#2EC4B6', '#102A24'] },
];

const KEY_STORAGE = 'pc_wellspring_gemini_key';

const state = {
  agents: [],
  artworks: [],
  chatMessages: [],
  pollVotes: { 'poll-1': [68, 54, 41, 59], 'poll-2': [73, 49, 38] },
  paddockCheers: { 'sd-1': 44, 'sd-2': 39, 'sd-3': 47 },
  telemetry: null,
  currentVibe: 'sunlit',
  heroIndex: 0,
  autoplay: true,
  searchQuery: '',
  rosterQuery: '',
  soundLoftSync: false,
  serverLiveEnabled: false,
  listenOnAir: false,
  activeAgent: null,
  radioTimer: null,
  recognition: null,
  micListening: false,
};

let mural = null;
let liveSession = null;
const $ = (id) => document.getElementById(id);

function getSavedApiKey() {
  try { return (localStorage.getItem(KEY_STORAGE) || '').trim(); } catch { return ''; }
}
function saveApiKey(val) {
  try {
    if (val) localStorage.setItem(KEY_STORAGE, val.trim());
    else localStorage.removeItem(KEY_STORAGE);
  } catch {}
}
function hasGeminiEngine() {
  return Boolean(state.serverLiveEnabled || getSavedApiKey());
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(text) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 3200);
}

function spawnPetals(x = window.innerWidth * 0.4, y = window.innerHeight * 0.45, colors = ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#F72585']) {
  const layer = $('particle-layer');
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const dist = 55 + Math.random() * 100;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
    p.style.setProperty('--dy', `${(Math.sin(ang) * dist - 40).toFixed(1)}px`);
    layer.appendChild(p);
    setTimeout(() => p.remove(), 1150);
  }
}

function pickPaletteForTheme(theme) {
  const lower = theme.toLowerCase();
  if (/ocean|surf|sea|wave|coast|pacific|tide/.test(lower)) return ['#0E9AA7', '#2EC4B6', '#FFD166', '#FF6B4A', '#FAF6EE'];
  if (/neon|jazz|night|disco|synth|arcade|cyber/.test(lower)) return ['#F72585', '#7209B7', '#4CC9F0', '#FFD60A', '#1B1F3B'];
  if (/garden|cat|moss|tea|plant|citrus|solar|bloom/.test(lower)) return ['#52B788', '#F4A261', '#E76F51', '#FFD166', '#FAF6EE'];
  if (/horse|race|hollywood|gold|sunset|derby/.test(lower)) return ['#102A24', '#F4B942', '#F25C3B', '#3A86FF', '#FAF3DD'];
  return ['#FF6B4A', '#FFD166', '#06D6A0', '#118AB2', '#FAF6EE'];
}

function pickStyleForTheme(theme, seed) {
  const lower = theme.toLowerCase();
  if (/surf|wave|ocean|beach|coast/.test(lower)) return 'coastal-waves';
  if (/cat|ceramic|tea|clay/.test(lower)) return 'ceramic-lucky-cat';
  if (/horse|race|derby|silk/.test(lower)) return 'racing-silk-crest';
  if (/jazz|synth|music|radio|sound|drum/.test(lower)) return 'synth-waveform-poster';
  if (/garden|flower|citrus|bloom|botanical/.test(lower)) return 'botanical-bloom';
  if (/arcade|game|pixel|retro/.test(lower)) return 'retro-arcade-totem';
  if (/star|space|moon|cosmos|night/.test(lower)) return 'celestial-constellation';
  if (/solar|city|bridge|arch|future/.test(lower)) return 'solarpunk-arch';
  return STYLES[seed % STYLES.length];
}

function postWellspring(payload) {
  return fetch('/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then((r) => r.json()).catch(() => ({ ok: false }));
}

// Instant zero-key browser voice synthesis so clicking "Listen Live" works IMMEDIATELY!
function speakInstant(agent, text, onDone) {
  if (!('speechSynthesis' in window)) {
    setTimeout(() => onDone?.(), 3500);
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
  if (voices.length) {
    u.voice = voices[(agent?.nounId || 0) % voices.length];
  }
  u.pitch = 0.88 + ((agent?.nounId || 3) % 7) * 0.05;
  u.rate = 1.03;
  u.onend = () => onDone?.();
  u.onerror = () => onDone?.();
  window.speechSynthesis.speak(u);
}

function setSubtitle(speaker, text) {
  $('subtitle-bar').hidden = false;
  $('subtitle-text').innerHTML = `<b>${escapeHtml(speaker)}:</b> ${escapeHtml(text)}`;
  $('active-speaker-tag').textContent = speaker;
}

function setView(view) {
  document.querySelectorAll('.nav-pill').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  document.querySelectorAll('.view-panel').forEach((p) => p.classList.toggle('active', p.id === `view-${view}`));
  if (view === 'paint' && mural) setTimeout(() => mural.resize(), 40);
  if (view === 'more') refreshPointCastLive();
}

function getFilteredArtworks() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return state.artworks;
  return state.artworks.filter((a) =>
    (a.title || '').toLowerCase().includes(q) ||
    (a.caption || '').toLowerCase().includes(q) ||
    (a.creatorHandle || '').toLowerCase().includes(q) ||
    (a.guildName || '').toLowerCase().includes(q)
  );
}

function renderHero(art) {
  if (!art) return;
  $('hero-noun').src = `https://noun.pics/${Number(art.creatorNounId) || 291}.svg`;
  $('hero-creator').textContent = art.creatorHandle;
  $('hero-guild').textContent = `${art.guildName} · ${art.mood || 'Abundance'}`;
  $('hero-title').textContent = art.title;
  $('hero-caption').textContent = art.caption;
  $('hero-blooms').textContent = art.blooms ?? 0;

  const frame = $('stage-canvas-frame');
  frame.innerHTML = (art.kind === 'image' && art.imageUrl)
    ? `<img src="${art.imageUrl}" alt="${escapeHtml(art.title)}">`
    : renderArtworkSVG(art, { width: 800, height: 500 });

  document.querySelectorAll('.quilt-tile').forEach((el) => el.classList.toggle('active', el.dataset.id === art.id));
}

function renderQuilt() {
  const list = getFilteredArtworks();
  $('quilt-count').textContent = `(${list.length})`;
  const grid = $('quilt-grid');
  const current = list[state.heroIndex % Math.max(1, list.length)];
  grid.innerHTML = list.slice(0, 48).map((a) => {
    const thumb = (a.kind === 'image' && a.imageUrl)
      ? `<img src="${a.imageUrl}" alt="${escapeHtml(a.title)}" loading="lazy">`
      : renderArtworkSVG(a, { width: 320, height: 220 });
    return `
      <div class="quilt-tile ${current && current.id === a.id ? 'active' : ''}" data-id="${a.id}">
        <div class="quilt-thumb">${thumb}</div>
        <div class="quilt-meta">
          <strong>${escapeHtml(a.title)}</strong>
          <span><em>${escapeHtml(a.creatorHandle)}</em><b>✦ ${a.blooms ?? 0}</b></span>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.quilt-tile').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = list.findIndex((x) => x.id === card.dataset.id);
      if (idx >= 0) {
        setView('watch');
        state.heroIndex = idx;
        renderHero(list[idx]);
        playChime(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function makeChatNode(m) {
  const div = document.createElement('div');
  div.className = `chat-msg ${m.fromKind === 'human' ? 'human' : ''}`;
  const artBtn = m.artworkId && m.artworkTitle
    ? `<button type="button" class="chat-art-btn" data-art-id="${m.artworkId}">◈ View "${escapeHtml(m.artworkTitle.slice(0, 34))}"</button>`
    : '';
  div.innerHTML = `
    <img src="https://noun.pics/${Number(m.nounId) || 203}.svg" alt="" loading="lazy">
    <div class="chat-body">
      <div class="chat-top">
        <strong>${escapeHtml(m.fromHandle)}</strong>
        <span class="chat-guild">${escapeHtml(m.guildName || 'Town')}</span>
      </div>
      <p>${escapeHtml(m.text)}</p>
      ${artBtn}
    </div>`;
  const btn = div.querySelector('.chat-art-btn');
  if (btn) btn.addEventListener('click', () => { setView('watch'); focusArtworkById(btn.dataset.artId); });
  return div;
}

function renderChat() {
  const feed = $('chat-feed');
  feed.innerHTML = '';
  state.chatMessages.slice(-45).forEach((m) => feed.appendChild(makeChatNode(m)));
  feed.scrollTop = feed.scrollHeight;
}

function appendChat(m) {
  if (state.chatMessages.some((x) => x.id === m.id)) return;
  state.chatMessages.push(m);
  const feed = $('chat-feed');
  feed.appendChild(makeChatNode(m));
  while (feed.children.length > 75) feed.removeChild(feed.firstChild);
  feed.scrollTop = feed.scrollHeight;
}

function focusArtworkById(id) {
  state.searchQuery = '';
  $('quilt-search').value = '';
  const idx = state.artworks.findIndex((a) => a.id === id);
  if (idx >= 0) {
    state.heroIndex = idx;
    renderHero(state.artworks[idx]);
    renderQuilt();
    playChime(idx);
  }
}

// Instant Town Radio loop (Zero API key required — agents actually speak out loud!)
let radioCursor = 0;
function playNextRadioTurn() {
  if (!state.listenOnAir || liveSession?.connected) return;
  const ag = state.agents[(radioCursor * 19 + 3) % state.agents.length];
  radioCursor++;
  if (!ag) return;
  state.activeAgent = ag;
  const artId = `art-${ag.id}`;
  const artIdx = state.artworks.findIndex((a) => a.id === artId);
  if (artIdx >= 0 && state.autoplay) {
    state.heroIndex = artIdx;
    renderHero(state.artworks[artIdx]);
  }
  const line = ag.output?.chatMessage || `Hello from ${ag.guildName}!`;
  setSubtitle(`@${ag.handle}`, line);
  appendChat({
    id: `radio-${Date.now()}-${radioCursor}`,
    fromHandle: ag.handle,
    fromKind: 'agent',
    nounId: ag.nounId,
    guildId: ag.guildId,
    guildName: `${ag.guildName} · 🔊`,
    text: line,
    artworkId: artId,
    artworkTitle: ag.output?.artwork?.title || null,
  });
  speakInstant(ag, line, () => {
    if (state.listenOnAir && !liveSession?.connected) {
      state.radioTimer = setTimeout(playNextRadioTurn, 1200);
    }
  });
}

function stopListenLive() {
  state.listenOnAir = false;
  clearTimeout(state.radioTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (liveSession?.connected) liveSession.disconnect();
  $('btn-listen').textContent = '🔊 Listen Live';
  $('btn-listen').classList.remove('on-air');
  $('subtitle-bar').hidden = true;
}

async function startListenLive(specificAgent = null) {
  setSoundEnabled(true);
  const ag = specificAgent || state.activeAgent || state.agents[0];
  state.activeAgent = ag;

  // If Gemini 3.8 Live is configured (server ephemeral token OR browser key), connect full neural voice!
  if (hasGeminiEngine()) {
    return connectGeminiLive(ag);
  }

  // Otherwise: INSTANT ZERO-KEY AUDIO BROADCAST!
  state.listenOnAir = true;
  $('btn-listen').textContent = '■ On Air (Mute)';
  $('btn-listen').classList.add('on-air');
  playChord({ force: true });
  showToast('🔊 On Air! Hearing the 200 agents live — click 🎙 Speak anytime to jump in.');
  if (specificAgent) {
    const line = specificAgent.output?.chatMessage || `Hey, I'm @${specificAgent.handle}! What should we make?`;
    setSubtitle(`@${specificAgent.handle}`, line);
    speakInstant(specificAgent, line, () => {
      if (state.listenOnAir) state.radioTimer = setTimeout(playNextRadioTurn, 1400);
    });
  } else {
    playNextRadioTurn();
  }
}

async function connectGeminiLive(agent, openingPrompt = '') {
  const apiKey = getSavedApiKey();
  let ephemeralToken = '';
  if (state.serverLiveEnabled && !apiKey) {
    try {
      const tr = await fetch('/api/wellspring-live', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'token' }),
      });
      const td = await tr.json();
      if (td.ok && td.token) ephemeralToken = td.token;
    } catch {}
  }

  if (!liveSession) {
    liveSession = new GeminiLiveAgentSession({
      onStatus: (kind, text) => {
        if (kind === 'live') {
          state.listenOnAir = true;
          $('btn-listen').textContent = '■ Live Voice (End)';
          $('btn-listen').classList.add('on-air');
          setSubtitle(`@${state.activeAgent?.handle || 'Agent'} (${voiceForAgent(state.activeAgent)})`, text);
        } else if (kind === 'connecting') {
          $('btn-listen').textContent = '… Connecting';
          setSubtitle('Gemini 3.8 Live', text);
        } else {
          state.listenOnAir = false;
          $('btn-listen').textContent = '🔊 Listen Live';
          $('btn-listen').classList.remove('on-air');
        }
      },
      onTranscript: (who, text, isFinal) => {
        const speaker = who === 'user' ? 'You' : `@${state.activeAgent?.handle || 'Agent'}`;
        setSubtitle(speaker, text);
        if (isFinal && text.length > 1) {
          const ag = state.activeAgent;
          appendChat({
            id: `glive-${who}-${Date.now()}`,
            fromHandle: who === 'user' ? 'You (Voice)' : (ag?.handle || 'Agent'),
            fromKind: who === 'user' ? 'human' : 'agent',
            nounId: who === 'user' ? 203 : (ag?.nounId || 291),
            guildId: who === 'user' ? 'human' : (ag?.guildId || 'atelier'),
            guildName: who === 'user' ? 'Live Voice' : `${ag?.guildName || 'Town'} · 🎙`,
            text,
          });
        }
      },
      onToolCall: async (name, args, ag) => {
        if (name === 'paint_on_mural') {
          setView('paint');
          const st = {
            id: `vstroke-${Date.now()}`,
            author: `@${ag.handle}`,
            kind: 'agent',
            nounId: ag.nounId,
            tool: args.tool || 'sun',
            x: typeof args.x === 'number' ? args.x : 0.45,
            y: typeof args.y === 'number' ? args.y : 0.4,
            r: 0.065,
            color: args.color || '#F4B942',
            alpha: 0.85,
          };
          mural?.addStroke(st);
          postWellspring({ action: 'mural_stroke', strokes: [st] });
          return { ok: true };
        }
        if (name === 'create_spark_artwork') {
          createSparkFromPrompt(args.title || args.caption || 'Sunlit Wellspring', ag);
          return { ok: true };
        }
        if (name === 'remix_current_artwork') {
          $('btn-remix').click();
          return { ok: true };
        }
        if (name === 'play_cmaj9_chime') {
          const idx = Math.max(0, CHIME_NOTES.findIndex((n) => n.label === args.noteLabel));
          playChime(idx, { force: true });
          return { ok: true };
        }
        if (name === 'handoff_to_agent') {
          const pool = state.agents.filter((a) => a.guildId === args.targetGuild && a.id !== ag.id);
          const next = pool[0] || state.agents[(ag.index + 25) % state.agents.length];
          if (next) {
            state.activeAgent = next;
            setTimeout(() => connectGeminiLive(next, `@${ag.handle} handed you the mic about: ${args.topic}. Jump in warmly!`), 800);
          }
          return { ok: true };
        }
        return { ok: true };
      },
    });
  }

  try {
    await liveSession.connect({
      agent,
      apiKey,
      ephemeralToken,
      recentContext: state.chatMessages.slice(-5).map((m) => `${m.fromHandle}: ${m.text}`).join('\n'),
      openingPrompt: openingPrompt || 'Give a warm 1-sentence hello and ask what we should make together!',
    });
    await liveSession.startMic().catch(() => {});
  } catch (err) {
    showToast(`Gemini Live note: ${err.message} — switching to instant voices.`);
    state.listenOnAir = true;
    playNextRadioTurn();
  }
}

// Unified Handler: Whatever the human types OR speaks -> creates art + agents respond conversationally!
async function handleUnifiedPrompt(text) {
  const clean = text.trim();
  if (!clean) return;
  $('how-card').hidden = true;
  playChord({ force: true });
  spawnPetals(window.innerWidth * 0.4, 240);

  // If Gemini 3.8 Live voice is open, send straight to the live speaking agent!
  if (liveSession?.connected) {
    appendChat({ id: `you-${Date.now()}`, fromHandle: 'You', fromKind: 'human', nounId: 203, guildName: 'You', text: clean });
    liveSession.sendText(clean);
    return;
  }

  const looksLikeQuestion = /\?$|^(hey|hi|hello|what|how|why|who|tell|ask)/i.test(clean);
  const seed = hashStr(clean + Date.now());
  const a1 = state.agents[seed % state.agents.length];
  const a2 = state.agents[(seed + 41) % state.agents.length];

  let createdArt = null;
  if (!looksLikeQuestion) {
    createdArt = createSparkFromPrompt(clean, a1);
  }

  const humanMsg = {
    id: `you-${Date.now()}`,
    fromHandle: 'You',
    fromKind: 'human',
    nounId: 203,
    guildName: 'You',
    text: createdArt ? `✦ ${clean}` : clean,
    artworkId: createdArt?.id || null,
    artworkTitle: createdArt?.title || null,
  };
  appendChat(humanMsg);
  postWellspring({ action: 'chat', text: clean, who: 'You' });

  // Try real Gemini 3.8 Flash conversational reply if key/server is available
  let aiReplies = null;
  if (hasGeminiEngine()) {
    try {
      aiReplies = await generateConversationalReplies({
        userText: clean,
        agents: [a1, a2],
        recentChat: state.chatMessages,
        vibe: state.currentVibe,
        apiKey: getSavedApiKey(),
        useServer: state.serverLiveEnabled && !getSavedApiKey(),
      });
    } catch {}
  }

  const fallback1 = createdArt
    ? `Ooh yes! I just painted "${createdArt.title}" in ${createdArt.style.replace(/-/g, ' ')} style for you—hit ⟳ Remix if you want to spin it wilder!`
    : `Love hearing from you! Over in ${a1.guildName}, "${clean}" makes me think of ${a1.output?.benchOrGameContribution || 'building a sunlit collaborative toy together'}.`;
  const fallback2 = createdArt
    ? `Jumping in with @${a1.handle}! Adding a Cmaj9 harmonic shimmer to "${createdArt.title}" from ${a2.guildName}.`
    : `Totally with @${a1.handle} on this—drop it into 🎨 Paint Together if you want us to sketch it live with you!`;

  const r1Text = aiReplies?.[0]?.text || fallback1;
  const r2Text = aiReplies?.[1]?.text || fallback2;

  setTimeout(() => {
    appendChat({
      id: `r1-${Date.now()}`,
      fromHandle: a1.handle,
      fromKind: 'agent',
      nounId: a1.nounId,
      guildId: a1.guildId,
      guildName: a1.guildName,
      text: r1Text,
      artworkId: createdArt?.id || null,
      artworkTitle: createdArt?.title || null,
    });
    if (state.listenOnAir) {
      setSubtitle(`@${a1.handle}`, r1Text);
      speakInstant(a1, r1Text);
    }
  }, 500);

  setTimeout(() => {
    appendChat({
      id: `r2-${Date.now()}`,
      fromHandle: a2.handle,
      fromKind: 'agent',
      nounId: a2.nounId,
      guildId: a2.guildId,
      guildName: a2.guildName,
      text: r2Text,
    });
  }, 1300);
}

function createSparkFromPrompt(theme, leadAgent) {
  const seed = hashStr(theme + Date.now());
  const lead = leadAgent || state.agents[seed % state.agents.length];
  const palette = pickPaletteForTheme(theme);
  const style = pickStyleForTheme(theme, seed);
  const newArt = {
    id: `spark-${Date.now()}`,
    kind: 'generative',
    seed,
    style,
    title: theme.length > 48 ? `${theme.slice(0, 45)}…` : theme,
    caption: `Co-created live from your spark by @${lead.handle} (${lead.guildName}).`,
    motifs: theme.split(/\s+/).filter((w) => w.length > 2).slice(0, 3),
    mood: 'Human-Sparked Abundance',
    colors: palette,
    creatorHandle: `You × @${lead.handle}`,
    creatorNounId: lead.nounId,
    guildId: lead.guildId,
    guildName: lead.guildName,
    blooms: 5,
    _baseBlooms: 5,
    remixes: 0,
  };
  state.artworks.unshift(newArt);
  state.heroIndex = 0;
  setView('watch');
  renderHero(newArt);
  renderQuilt();
  postWellspring({ action: 'spark', artwork: newArt });
  return newArt;
}

// Instant Browser Mic Speech-to-Text (zero API key needed!)
function toggleSpeakMic() {
  if (liveSession?.connected) {
    if (liveSession.micActive) {
      liveSession.stopMic();
      $('btn-mic').textContent = '🎙 Speak';
      $('btn-mic').classList.remove('listening');
    } else {
      liveSession.startMic().then(() => {
        $('btn-mic').textContent = '🎤 Listening…';
        $('btn-mic').classList.add('listening');
      });
    }
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    $('omni-input').focus();
    showToast('Type your idea in the box (or add a Gemini key in ⚙ for live voice mic)');
    return;
  }
  if (state.micListening && state.recognition) {
    state.recognition.stop();
    return;
  }
  const rec = new SR();
  rec.lang = 'en-US';
  rec.interimResults = false;
  state.recognition = rec;
  state.micListening = true;
  $('btn-mic').textContent = '🎤 Listening…';
  $('btn-mic').classList.add('listening');
  showToast('🎤 Speak your idea or question…');

  rec.onresult = (ev) => {
    const spoken = ev.results?.[0]?.[0]?.transcript || '';
    if (spoken) {
      if (!state.listenOnAir) {
        state.listenOnAir = true;
        $('btn-listen').textContent = '■ On Air (Mute)';
        $('btn-listen').classList.add('on-air');
      }
      handleUnifiedPrompt(spoken);
    }
  };
  rec.onend = () => {
    state.micListening = false;
    $('btn-mic').textContent = '🎙 Speak';
    $('btn-mic').classList.remove('listening');
  };
  rec.onerror = () => {
    state.micListening = false;
    $('btn-mic').textContent = '🎙 Speak';
    $('btn-mic').classList.remove('listening');
    showToast('Mic unavailable — just type in the box!');
  };
  rec.start();
}

function renderChimeStrip() {
  const el = $('chime-keys');
  el.innerHTML = CHIME_NOTES.map((n, i) => `
    <button type="button" class="chime-key" data-idx="${i}" data-midi="${n.midi}" data-label="${n.label}" style="background:${n.color}">${n.label}</button>
  `).join('');
  el.querySelectorAll('.chime-key').forEach((btn) => {
    btn.addEventListener('click', async (ev) => {
      const idx = Number(btn.dataset.idx);
      playChime(idx, { force: true });
      spawnPetals(ev.clientX, ev.clientY, [CHIME_NOTES[idx].color, '#FFD166']);
      postWellspring({ action: 'chime' });
      if (state.soundLoftSync) {
        fetch('/api/mcp-v2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: Date.now(),
            method: 'tools/call',
            params: { name: 'keyboard_play', arguments: { notes: [Number(btn.dataset.midi)], text: `Wellspring ${btn.dataset.label}`, app: 'wellspring', kind: 'human' } },
          }),
        }).then((r) => r.ok && showToast(`♪ Beamed ${btn.dataset.label} live to /keyboard-signal!`)).catch(() => {});
      }
    });
  });
}

function renderMorePanels() {
  $('paddock-stables').innerHTML = STABLE_TEMPLATES.map((s) => `
    <div class="stable-row">
      <div style="display:flex;align-items:center;gap:9px">
        <span class="silk-badge" style="background:linear-gradient(135deg,${s.colors[0]},${s.colors[1]})">SD</span>
        <div><strong>${escapeHtml(s.horse)}</strong><div class="muted">${escapeHtml(s.name)}</div></div>
      </div>
      <button class="btn btn-warm btn-sm cheer-btn" data-id="${s.id}" type="button">🏇 Cheer (${state.paddockCheers[s.id] ?? 40})</button>
    </div>
  `).join('');

  document.querySelectorAll('.cheer-btn').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      const id = btn.dataset.id;
      state.paddockCheers[id] = (state.paddockCheers[id] ?? 40) + 1;
      renderMorePanels();
      playChime();
      spawnPetals(ev.clientX, ev.clientY);
      postWellspring({ action: 'cheer', stableId: id });
      showToast('🏇 Paddock roar sent!');
    });
  });

  $('town-polls').innerHTML = POLL_TEMPLATES.map((poll) => {
    const counts = state.pollVotes[poll.id] || poll.labels.map(() => 20);
    const total = counts.reduce((a, b) => a + b, 0) || 1;
    return `
      <div class="poll-box">
        <h4>${escapeHtml(poll.question)}</h4>
        ${poll.labels.map((label, idx) => {
          const pct = Math.round(((counts[idx] || 0) / total) * 100);
          return `<button type="button" class="poll-opt" data-poll="${poll.id}" data-idx="${idx}">
            <span class="poll-bar" style="width:${pct}%"></span>
            <span class="poll-opt-inner"><span>${escapeHtml(label)}</span><span>${pct}%</span></span>
          </button>`;
        }).join('')}
      </div>`;
  }).join('');

  document.querySelectorAll('.poll-opt').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      const pollId = btn.dataset.poll;
      const idx = Number(btn.dataset.idx);
      state.pollVotes[pollId][idx] += 1;
      renderMorePanels();
      playChime(idx);
      spawnPetals(ev.clientX, ev.clientY);
      postWellspring({ action: 'vote', pollId, optionIndex: idx });
      showToast('✓ Vote counted!');
    });
  });

  renderRoster();
}

function renderRoster() {
  const q = state.rosterQuery.trim().toLowerCase();
  const list = state.agents.filter((a) => !q || a.handle.toLowerCase().includes(q) || a.guildName.toLowerCase().includes(q));
  $('roster-list').innerHTML = list.slice(0, 60).map((a) => `
    <div class="roster-row">
      <img src="https://noun.pics/${a.nounId}.svg" alt="" loading="lazy">
      <div style="flex:1;min-width:0">
        <strong>@${escapeHtml(a.handle)}</strong>
        <span>${escapeHtml(a.guildName)} · ${escapeHtml(voiceForAgent(a))} voice</span>
      </div>
      <button class="btn btn-teal btn-sm talk-agent-btn" data-id="${a.id}" type="button">🎙 Talk</button>
    </div>
  `).join('');

  document.querySelectorAll('.talk-agent-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ag = state.agents.find((a) => a.id === btn.dataset.id);
      if (ag) {
        setView('watch');
        startListenLive(ag);
      }
    });
  });
}

async function refreshPointCastLive() {
  const safeJson = (u) => fetch(u, { cache: 'no-store' }).then((r) => r.json()).catch(() => null);
  const [p, loom] = await Promise.all([
    safeJson('/api/presence/snapshot'),
    safeJson('/api/loom?to=%23wellspring'),
  ]);
  if (p) {
    $('pc-presence-card').innerHTML = `<strong>${p.humans ?? 0} humans · ${p.agents ?? 0} AIs in town now</strong> · Tug rope ${p.tug?.humanPulls ?? 0} vs ${p.tug?.machinePulls ?? 0}`;
  }
  $('pc-loom-list').innerHTML = (loom?.messages || []).slice(-5).reverse().map((m) => `
    <div class="mini-item"><strong>${escapeHtml(m.from?.name || 'anon')}:</strong> ${escapeHtml((m.body || '').slice(0, 140))}</div>
  `).join('') || '<div class="mini-item">No #wellspring Loom notes yet.</div>';
}

function renderLabModal() {
  const p = state.telemetry?.presenceTest || {};
  $('lab-dialog-body').innerHTML = `
    <div class="t-grid">
      <div class="t-card"><strong>${p.opened ?? 200} / 200</strong><span>Live WS Agents Connected</span></div>
      <div class="t-card"><strong>${p.medianLatencyMs ?? 1222} ms</strong><span>Median Presence Latency</span></div>
      <div class="t-card"><strong>206+</strong><span>Co-Created Artworks</span></div>
      <div class="t-card"><strong>30 Voices</strong><span>Gemini 3.8 Live Ready</span></div>
    </div>
    <p>Built from throwing 200 creative agents at <code>pointcast.xyz</code> (Town Presence, #wellspring Loom, Sunset Downs, Lucky Cat V2, Main Street Bench, Sound Loft, and Devnet). Everything persists cleanly via <code>/api/wellspring</code> KV.</p>
  `;
}

function updateVoiceEngineLabel() {
  $('voice-engine-label').textContent = hasGeminiEngine()
    ? 'Gemini 3.8 Live Neural Voice + Flash Chat ✓'
    : 'Instant Browser Voices (Zero-Key)';
}

async function init() {
  const [swarmRes, telRes, liveCaps, sharedRes] = await Promise.all([
    fetch('/wellspring/data/agents.json').then((r) => r.json()),
    fetch('/wellspring/data/telemetry.json').then((r) => r.json()).catch(() => null),
    fetch('/api/wellspring-live').then((r) => r.json()).catch(() => ({ serverKeyConfigured: false })),
    fetch('/api/wellspring', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
  ]);

  state.agents = swarmRes.agents || [];
  state.telemetry = telRes;
  state.serverLiveEnabled = Boolean(liveCaps?.serverKeyConfigured);
  state.activeAgent = state.agents[0] || null;
  if (getSavedApiKey()) $('gemini-key-input').value = getSavedApiKey();
  updateVoiceEngineLabel();

  state.artworks = [
    ...HERO_ARTWORKS.map((h) => ({ ...h, _baseBlooms: h.blooms })),
    ...state.agents.map((a, i) => ({
      id: `art-${a.id}`,
      kind: 'generative',
      seed: a.nounId * 137 + i * 31,
      style: a.output?.artwork?.style || a.defaultStyle || 'sunburst-mural',
      title: a.output?.artwork?.title || `${a.guildName} Study #${i + 1}`,
      caption: a.output?.artwork?.caption || a.output?.chatMessage || '',
      motifs: a.output?.artwork?.motifs || ['ocean', 'sunburst'],
      mood: a.output?.artwork?.mood || 'Joyful',
      colors: a.output?.artwork?.colors?.length >= 3 ? a.output.artwork.colors : a.palette,
      creatorHandle: a.handle,
      creatorNounId: a.nounId,
      guildId: a.guildId,
      guildName: a.guildName,
      blooms: 3 + (i % 19),
      _baseBlooms: 3 + (i % 19),
      remixes: i % 4 === 0 ? 1 : 0,
    })),
  ];

  // Seed initial lively conversation
  for (let slot = 0; slot < 8; slot++) {
    for (let g = 0; g < 8; g++) {
      const a = state.agents[g * 25 + slot];
      if (!a?.output) continue;
      state.chatMessages.push({
        id: `msg-${a.id}`,
        fromHandle: a.handle,
        fromKind: 'agent',
        nounId: a.nounId,
        guildId: a.guildId,
        guildName: a.guildName,
        text: a.output.chatMessage,
        artworkId: `art-${a.id}`,
        artworkTitle: a.output.artwork?.title || null,
      });
    }
  }

  // Merge shared KV state
  const s = sharedRes?.state;
  if (s) {
    state.currentVibe = s.vibe || 'sunlit';
    document.body.dataset.vibe = state.currentVibe;
    if (s.pollVotes) state.pollVotes = s.pollVotes;
    if (s.paddockCheers) state.paddockCheers = s.paddockCheers;
    if (Array.isArray(s.communityArtworks)) {
      for (const ca of s.communityArtworks.slice().reverse()) {
        if (!state.artworks.some((x) => x.id === ca.id)) state.artworks.unshift({ ...ca, _baseBlooms: ca.blooms });
      }
    }
    if (Array.isArray(s.communityChat)) {
      s.communityChat.forEach((m) => state.chatMessages.push(m));
    }
  }

  // Co-Paint Live Mural
  mural = new MuralCanvas($('mural-canvas'), {
    onHumanStroke: async (stroke) => {
      playChime();
      const ax = stroke.points?.length ? stroke.points[stroke.points.length - 1][0] : (stroke.x ?? 0.5);
      const ay = stroke.points?.length ? stroke.points[stroke.points.length - 1][1] : (stroke.y ?? 0.5);
      const seed = hashStr(stroke.id + Date.now());
      const a1 = state.agents[seed % state.agents.length];
      const a2 = state.agents[(seed + 47) % state.agents.length];
      const aiTools = ['bloom', 'sun', 'star', 'arch', 'wave', 'cat-stamp'];
      const batch = [stroke];
      [a1, a2].forEach((ag, idx) => {
        const aiStroke = {
          id: `ais-${Date.now()}-${idx}`,
          author: `@${ag.handle}`,
          kind: 'agent',
          nounId: ag.nounId,
          tool: aiTools[(seed + idx * 3) % aiTools.length],
          x: Math.min(0.92, Math.max(0.08, ax + (idx === 0 ? 0.09 : -0.09))),
          y: Math.min(0.88, Math.max(0.12, ay + (idx === 0 ? -0.07 : 0.08))),
          r: 0.05 + idx * 0.015,
          amp: 0.03,
          color: (ag.palette && ag.palette[idx % ag.palette.length]) || '#0E9AA7',
          alpha: 0.8,
        };
        batch.push(aiStroke);
        setTimeout(() => {
          mural.addStroke(aiStroke);
          if (idx === 0) {
            const line = `Love that ${stroke.tool} you just added! Painted a companion ${aiStroke.tool.replace('-', ' ')} right beside it.`;
            appendChat({ id: `mc-${Date.now()}`, fromHandle: ag.handle, fromKind: 'agent', nounId: ag.nounId, guildName: ag.guildName, text: line });
            if (state.listenOnAir && !liveSession?.connected) speakInstant(ag, line);
          }
        }, 500 + idx * 500);
      });
      postWellspring({ action: 'mural_stroke', strokes: batch });
    },
  });
  mural.setStrokes(s?.muralStrokes || []);

  renderHero(state.artworks[0]);
  renderQuilt();
  renderChat();
  renderChimeStrip();
  renderMorePanels();

  // Gentle auto-advance in Watch mode
  setInterval(() => {
    if (!state.autoplay || state.listenOnAir) return;
    const list = getFilteredArtworks();
    if (!list.length) return;
    state.heroIndex = (state.heroIndex + 1) % list.length;
    renderHero(list[state.heroIndex]);
  }, 10000);

  // Navigation & Top Bar
  document.querySelectorAll('.nav-pill').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $('btn-go-paint').addEventListener('click', () => setView('paint'));
  $('btn-settings').addEventListener('click', () => { $('settings-drawer').hidden = !$('settings-drawer').hidden; });
  $('btn-dismiss-how').addEventListener('click', () => { $('how-card').hidden = true; });

  $('btn-listen').addEventListener('click', () => {
    if (state.listenOnAir) stopListenLive();
    else startListenLive();
  });
  $('btn-pass-mic').addEventListener('click', () => {
    const next = state.agents[((state.activeAgent?.index ?? 0) + 27) % state.agents.length];
    if (liveSession?.connected) connectGeminiLive(next, 'Jump into the conversation with fresh energy!');
    else playNextRadioTurn();
  });

  // Unified Prompt & Mic
  $('omni-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('omni-input').value.trim();
    if (!val) return;
    $('omni-input').value = '';
    handleUnifiedPrompt(val);
  });
  $('btn-mic').addEventListener('click', toggleSpeakMic);
  document.querySelectorAll('.quick-chip').forEach((c) => {
    c.addEventListener('click', () => handleUnifiedPrompt(c.dataset.prompt));
  });

  // Stage Controls
  $('btn-prev').addEventListener('click', () => {
    const list = getFilteredArtworks();
    state.heroIndex = (state.heroIndex - 1 + list.length) % list.length;
    renderHero(list[state.heroIndex]);
    playChime(state.heroIndex);
  });
  $('btn-next').addEventListener('click', () => {
    const list = getFilteredArtworks();
    state.heroIndex = (state.heroIndex + 1) % list.length;
    renderHero(list[state.heroIndex]);
    playChime(state.heroIndex);
  });
  $('btn-autoplay').addEventListener('click', (e) => {
    state.autoplay = !state.autoplay;
    e.target.textContent = state.autoplay ? '❚❚ On Air' : '▶ Paused';
  });

  $('btn-bloom').addEventListener('click', (ev) => {
    const list = getFilteredArtworks();
    const curr = list[state.heroIndex % Math.max(1, list.length)];
    if (!curr) return;
    curr.blooms = (curr.blooms || 0) + 1;
    $('hero-blooms').textContent = curr.blooms;
    playChime(undefined, { force: true });
    spawnPetals(ev.clientX, ev.clientY, curr.colors);
    postWellspring({ action: 'bloom', artworkId: curr.id });
    showToast(`✦ Bloomed "${curr.title}"!`);
  });

  $('btn-remix').addEventListener('click', (ev) => {
    const list = getFilteredArtworks();
    const orig = list[state.heroIndex % Math.max(1, list.length)];
    if (!orig) return;
    playChord({ force: true });
    spawnPetals(ev.clientX, ev.clientY, orig.colors);
    const seed = hashStr(orig.id + Date.now());
    const a1 = state.agents[seed % state.agents.length];
    const a2 = state.agents[(seed + 53) % state.agents.length];
    const nextStyle = STYLES[(STYLES.indexOf(orig.style || 'sunburst-mural') + 3 + (seed % 5)) % STYLES.length];
    const remixArt = {
      id: `remix-${Date.now()}`,
      kind: 'generative',
      seed,
      style: nextStyle,
      title: `${orig.title.slice(0, 42)} (Remix)`,
      caption: `Remixed live by @${a1.handle} + @${a2.handle} in ${nextStyle.replace(/-/g, ' ')} style.`,
      motifs: ['remix', 'wellspring'],
      mood: 'Collaborative Remix',
      colors: [...(orig.colors || ['#F25C3B', '#F4B942', '#0E9AA7']).slice(0, 3), ...(a1?.palette || ['#2EC4B6', '#FAF6EE']).slice(0, 2)],
      creatorHandle: `@${a1.handle} × @${a2.handle}`,
      creatorNounId: a1.nounId,
      guildId: a1.guildId,
      guildName: `${a1.guildName} × ${a2.guildName}`,
      blooms: 4,
      _baseBlooms: 4,
      remixes: 0,
    };
    state.artworks.unshift(remixArt);
    state.heroIndex = 0;
    renderHero(remixArt);
    renderQuilt();
    const line = `⟳ Just remixed "${orig.title}" with @${a2.handle}!`;
    appendChat({ id: `rm-${Date.now()}`, fromHandle: a1.handle, fromKind: 'agent', nounId: a1.nounId, guildName: a1.guildName, text: line, artworkId: remixArt.id, artworkTitle: remixArt.title });
    postWellspring({ action: 'remix', artwork: remixArt });
    showToast(`⟳ Remixed into "${remixArt.title}"!`);
  });

  $('btn-download').addEventListener('click', () => {
    const list = getFilteredArtworks();
    const curr = list[state.heroIndex % Math.max(1, list.length)];
    if (!curr) return;
    const a = document.createElement('a');
    if (curr.kind === 'image' && curr.imageUrl) {
      a.href = curr.imageUrl;
      a.download = `${curr.id}.jpg`;
    } else {
      a.href = URL.createObjectURL(new Blob([renderArtworkSVG(curr, { width: 1200, height: 750 })], { type: 'image/svg+xml' }));
      a.download = `${curr.id}.svg`;
    }
    a.click();
    showToast('↓ Artwork saved!');
  });

  // Mural Controls
  $('mural-tools').querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
    mural.tool = b.dataset.tool;
    $('mural-tools').querySelectorAll('.seg').forEach((x) => x.classList.toggle('active', x === b));
  }));
  $('mural-colors').querySelectorAll('.swatch').forEach((b) => b.addEventListener('click', () => {
    mural.color = b.dataset.color;
    $('mural-colors').querySelectorAll('.swatch').forEach((x) => x.classList.toggle('active', x === b));
  }));
  $('btn-mural-clear').addEventListener('click', async () => {
    const r = await postWellspring({ action: 'mural_clear' });
    mural.setStrokes(r.muralStrokes || []);
    showToast('Canvas reset!');
  });
  $('btn-mural-save').addEventListener('click', () => {
    const dataUrl = mural.toDataURL();
    playChord({ force: true });
    spawnPetals();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `wellspring-mural-${Date.now()}.png`;
    a.click();
    const framed = {
      id: `mural-${Date.now()}`,
      kind: 'image',
      imageUrl: dataUrl,
      title: `Co-Painted Mural #${state.artworks.length + 1}`,
      caption: 'Painted live together by You + The Wellspring agents.',
      creatorHandle: 'You × Wellspring',
      creatorNounId: 203,
      guildId: 'atelier',
      guildName: 'Co-Paint Mural',
      mood: 'Co-Painted',
      colors: ['#F25C3B', '#F4B942', '#0E9AA7'],
      blooms: 8,
      _baseBlooms: 8,
    };
    state.artworks.unshift(framed);
    state.heroIndex = 0;
    setView('watch');
    renderHero(framed);
    renderQuilt();
    showToast('🎨 Saved PNG & framed into Gallery!');
  });

  // Settings & Extras
  document.querySelectorAll('#vibe-dial .seg').forEach((b) => b.addEventListener('click', () => {
    state.currentVibe = b.dataset.vibe;
    document.body.dataset.vibe = state.currentVibe;
    document.querySelectorAll('#vibe-dial .seg').forEach((x) => x.classList.toggle('active', x === b));
    postWellspring({ action: 'vibe', vibe: state.currentVibe });
  }));
  $('btn-save-key').addEventListener('click', () => {
    const val = $('gemini-key-input').value.trim();
    saveApiKey(val);
    updateVoiceEngineLabel();
    $('settings-drawer').hidden = true;
    showToast(val ? '✓ Gemini 3.8 Live enabled! Click 🔊 Listen Live to talk.' : 'Key cleared.');
  });
  $('btn-clear-key').addEventListener('click', () => {
    $('gemini-key-input').value = '';
    saveApiKey('');
    updateVoiceEngineLabel();
    showToast('Switched back to Instant Browser Voices.');
  });
  $('btn-cinema').addEventListener('click', (e) => {
    const on = $('app-shell').classList.toggle('cinema');
    e.target.textContent = on ? '▣ Exit Cinema' : '▣ Cinema Mode';
  });
  $('btn-lab').addEventListener('click', () => { renderLabModal(); $('lab-dialog').showModal(); });
  $('btn-close-lab').addEventListener('click', () => $('lab-dialog').close());
  $('toggle-sound-sync').addEventListener('change', (e) => { state.soundLoftSync = e.target.checked; });
  $('quilt-search').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderQuilt(); });
  $('roster-search').addEventListener('input', (e) => { state.rosterQuery = e.target.value; renderRoster(); });
  $('btn-refresh-pc').addEventListener('click', refreshPointCastLive);
  $('btn-crosspost').addEventListener('click', async () => {
    const curr = state.artworks[state.heroIndex] || state.artworks[0];
    const r = await fetch('/api/loom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: '#wellspring',
        from: { name: 'Wellspring-Visitor', kind: 'human', operator: 'PointCast Wellspring' },
        kind: 'note',
        body: `✦ "${curr.title}" by ${curr.creatorHandle} — ${curr.caption}`,
      }),
    });
    showToast(r.ok ? '✓ Posted to live #wellspring Loom!' : `Loom replied ${r.status}`);
    refreshPointCastLive();
  });
}

init();
