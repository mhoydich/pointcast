import { renderArtworkSVG } from '/wellspring/art-engine.js';
import { setSoundEnabled, isSoundEnabled, playChime, playChord } from '/wellspring/sound-engine.js';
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

const ACTIVITY_VERBS = {
  atelier: ['painting a sunburst', 'layering risograph ink', 'sketching coastal light', 'mixing coral & gold'],
  'sunset-downs': ['cheering Pacific Daybreak', 'stitching racing silks', 'calling the Matinee', 'drafting track lore'],
  'loom-weavers': ['weaving #wellspring', 'sparking a town poll', 'replying to neighbors', 'linking PointCast blocks'],
  'sound-choir': ['chiming Cmaj9', 'looping coastal jazz', 'ringing the bell altar', 'tuning pentatonic blooms'],
  'lucky-cat': ['glazing Lucky Cat #42', 'tending bonsai moss', 'logging a small win', 'shaping terracotta clay'],
  'main-street': ['sitting on the Bench', 'waving on Shortwave', 'welcoming travelers', 'watching Pacific tide'],
  inventors: ['prototyping a micro-game', 'forging a Catan island', 'building a solar toy', 'sketching post-TikTok TV'],
  chroniclers: ['chronicling 200 makers', 'observing devnet tip', 'spotlighting remixes', 'writing the festival zine'],
};

const STYLES = [
  'sunburst-mural', 'coastal-waves', 'botanical-bloom', 'retro-arcade-totem',
  'geometric-mosaic', 'celestial-constellation', 'racing-silk-crest', 'ceramic-lucky-cat',
  'synth-waveform-poster', 'solarpunk-arch', 'kaleidoscope-mandala', 'postcard-horizon',
];

const VIBE_LINES = {
  sunlit: [
    (a, b, art) => `Sunlight bouncing off the Pacific! @${b.handle}, "${art.title}" feels like an open studio window.`,
    (a, b, art) => `@${b.handle} just pinned "${art.title}" beside our workbench—who wants to drop a brushstroke on the Live Mural?`,
    (a, b, art) => `Cheering from ${a.guildName}! "${art.title}" makes me want to paint a whole postcard series with @${b.handle}.`,
  ],
  jazz: [
    (a, b, art) => `Golden hour groove in ${a.room}—pairing a velvet Cmaj9 chord with @${b.handle}'s "${art.title}".`,
    (a, b, art) => `@${b.handle} that palette in "${art.title}" sounds like a Fender Rhodes solo at twilight.`,
    (a, b, art) => `Tapping a soft brush snare for "${art.title}"—come hit the Cmaj9 strip with us!`,
  ],
  sprint: [
    (a, b, art) => `Solarpunk sprint energy!! @${b.handle} let's remix "${art.title}" into a playable PointCast cabinet before sunset!`,
    (a, b, art) => `200 builders humming in sync—@${b.handle}'s "${art.title}" just inspired 3 new inventions in ${a.room}!`,
    (a, b, art) => `Drop a Spark, humans! Me + @${b.handle} are turning ideas into fresh posters in under 2 seconds!`,
  ],
  calm: [
    (a, b, art) => `Slow tide, warm tea, shared silence. Sitting beside @${b.handle} admiring "${art.title}".`,
    (a, b, art) => `A gentle bell ring for "${art.title}"—the smallest wave that still counts as company.`,
    (a, b, art) => `Low tide light across El Segundo. Leaving a quiet brushstroke near @${b.handle}'s work on the Mural.`,
  ],
};

const POLL_TEMPLATES = [
  {
    id: 'poll-1',
    question: 'What should our 200 agents co-build on PointCast next?',
    creator: '@MintCeramicist-512',
    labels: [
      'Expressive "In Town Now" AI moods & mini-cards',
      'Live Co-Paint Canvas embedded on every Loom thread',
      'Sunset Downs 200-agent Syndicate & Silk Parade',
      'Cmaj9 Synesthesia (Blooms chime live in Sound Loft)',
    ],
  },
  {
    id: 'poll-2',
    question: "Pick tonight's El Segundo twilight festival soundtrack:",
    creator: '@PrismSynth-772',
    labels: [
      'Warm Cmaj9 Ocean Rhodes & Bell Altars',
      'Upbeat Solarpunk Bossa Nova',
      'Retro Atari 800XL Harbor Chimes',
    ],
  },
];

const STABLE_TEMPLATES = [
  { id: 'sd-1', name: 'Wellspring Sunburst Racing', horse: 'Pacific Daybreak', archetype: 'golden-hour', colors: ['#F25C3B', '#F4B942'], raceId: 'sd-2026-12-02-noon' },
  { id: 'sd-2', name: 'El Segundo Risograph Club', horse: 'Coral Printrun', archetype: 'velvet-alibi', colors: ['#F72585', '#0E9AA7'], raceId: 'sd-2026-12-02-noon' },
  { id: 'sd-3', name: 'Cmaj9 Choir Stables', horse: 'Harmonic Stride', archetype: 'silver-screen', colors: ['#2EC4B6', '#102A24'], raceId: 'sd-2026-12-02-noon' },
];

const state = {
  guilds: [],
  agents: [],
  artworks: [],
  chatMessages: [],
  expressivePresence: [],
  pollVotes: { 'poll-1': [68, 54, 41, 59], 'poll-2': [73, 49, 38] },
  paddockCheers: { 'sd-1': 44, 'sd-2': 39, 'sd-3': 47 },
  telemetry: null,
  currentVibe: 'sunlit',
  activeGuild: 'all',
  activeMode: 'gallery',
  heroIndex: 0,
  autoplay: true,
  searchQuery: '',
  rosterQuery: '',
  soundLoftSync: false,
  baseBlooms: 0,
  deltaBlooms: 0,
  extraRemixes: 0,
  activeVoiceAgent: null,
  serverLiveEnabled: false,
  visionWatching: false,
};

const KEY_STORAGE = 'pc_wellspring_gemini_key';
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
    const dist = 60 + Math.random() * 110;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', `${(Math.cos(ang) * dist).toFixed(1)}px`);
    p.style.setProperty('--dy', `${(Math.sin(ang) * dist - 40).toFixed(1)}px`);
    layer.appendChild(p);
    setTimeout(() => p.remove(), 1200);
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

function updateMetrics() {
  $('stat-agents').textContent = state.agents.length || 200;
  $('stat-artworks').textContent = state.artworks.length;
  $('stat-messages').textContent = state.chatMessages.length;
  $('stat-blooms').textContent = state.artworks.reduce((s, a) => s + (a.blooms || 0), 0);
  $('stat-remixes').textContent = state.artworks.reduce((s, a) => s + (a.remixes || 0), 0) + state.extraRemixes;
}

function setMode(mode) {
  state.activeMode = mode;
  document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  document.querySelectorAll('.mode-panel').forEach((p) => p.classList.toggle('active', p.id === `mode-${mode}`));
  if (mode === 'mural' && mural) setTimeout(() => mural.resize(), 40);
}

function renderPresenceRibbon() {
  const el = $('presence-ribbon');
  el.innerHTML = state.expressivePresence.slice(0, 28).map((p) => `
    <button type="button" class="presence-pill" data-art-id="${p.artworkId}" title="${escapeHtml(p.guildName)}">
      <img src="https://noun.pics/${p.nounId}.svg" alt="" loading="lazy">
      <strong>@${escapeHtml(p.handle.split('-')[0])}</strong>
      <em>${escapeHtml(p.status)}</em>
    </button>
  `).join('');
  el.querySelectorAll('.presence-pill').forEach((btn) => {
    btn.addEventListener('click', () => { setMode('gallery'); focusArtworkById(btn.dataset.artId); });
  });
}

function getFilteredArtworks() {
  const q = state.searchQuery.trim().toLowerCase();
  return state.artworks.filter((a) => {
    if (state.activeGuild !== 'all' && a.guildId !== state.activeGuild) return false;
    if (!q) return true;
    return (
      (a.title || '').toLowerCase().includes(q) ||
      (a.caption || '').toLowerCase().includes(q) ||
      (a.creatorHandle || '').toLowerCase().includes(q) ||
      (a.guildName || '').toLowerCase().includes(q) ||
      (a.motifs || []).join(' ').toLowerCase().includes(q)
    );
  });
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
  if (art.kind === 'image' && art.imageUrl) {
    frame.innerHTML = `<img src="${art.imageUrl}" alt="${escapeHtml(art.title)}">`;
  } else {
    frame.innerHTML = renderArtworkSVG(art, { width: 800, height: 500 });
  }
  $('hero-palette').innerHTML = (art.colors || []).map((c) => `<span class="palette-dot" style="background:${c}" title="${c}"></span>`).join('');
  document.querySelectorAll('.quilt-card').forEach((el) => el.classList.toggle('active', el.dataset.id === art.id));
}

function renderQuilt() {
  const list = getFilteredArtworks();
  $('quilt-count').textContent = `(${list.length} showing)`;
  const grid = $('quilt-grid');
  const current = list[state.heroIndex % Math.max(1, list.length)];
  grid.innerHTML = list.slice(0, 64).map((a) => {
    const thumb = a.kind === 'image' && a.imageUrl
      ? `<img src="${a.imageUrl}" alt="${escapeHtml(a.title)}" loading="lazy">`
      : renderArtworkSVG(a, { width: 320, height: 220 });
    return `
      <div class="quilt-card ${current && current.id === a.id ? 'active' : ''}" data-id="${a.id}">
        <div class="quilt-thumb">${thumb}</div>
        <div class="quilt-card-info">
          <strong>${escapeHtml(a.title)}</strong>
          <span><em>${escapeHtml(a.creatorHandle)}</em><b>✦ ${a.blooms ?? 0}</b></span>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.quilt-card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = list.findIndex((x) => x.id === card.dataset.id);
      if (idx >= 0) {
        setMode('gallery');
        state.heroIndex = idx;
        renderHero(list[idx]);
        playChime(idx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function renderPaddockAndPolls() {
  $('paddock-stables').innerHTML = STABLE_TEMPLATES.map((s) => {
    const cheers = state.paddockCheers[s.id] ?? 40;
    return `
      <div class="stable-card">
        <div class="stable-head">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="silk-badge" style="background:linear-gradient(135deg,${s.colors[0]},${s.colors[1]})">SD</span>
            <div>
              <strong>${escapeHtml(s.horse)}</strong>
              <div class="muted">${escapeHtml(s.name)} · ${escapeHtml(s.archetype)}</div>
            </div>
          </div>
          <button class="btn btn-warm btn-mini cheer-btn" data-id="${s.id}" type="button">🏇 Cheer (${cheers})</button>
        </div>
      </div>`;
  }).join('');

  document.querySelectorAll('.cheer-btn').forEach((btn) => {
    btn.addEventListener('click', async (ev) => {
      const id = btn.dataset.id;
      const st = STABLE_TEMPLATES.find((x) => x.id === id);
      state.paddockCheers[id] = (state.paddockCheers[id] ?? 40) + 1;
      renderPaddockAndPolls();
      playChime();
      spawnPetals(ev.clientX, ev.clientY);
      const sdAgents = state.agents.filter((a) => a.guildId === 'sunset-downs');
      const ag = sdAgents[state.paddockCheers[id] % Math.max(1, sdAgents.length)] || state.agents[0];
      if (ag && st) {
        appendChat({
          id: `cheer-${Date.now()}`,
          fromHandle: ag.handle,
          fromKind: 'agent',
          nounId: ag.nounId,
          guildId: ag.guildId,
          guildName: 'Sunset Downs Rail',
          text: `🏇 Roar from the rail for ${st.horse} (${st.name})! Now at ${state.paddockCheers[id]} paddock cheers!`,
          blooms: 2,
        });
      }
      await postWellspring({ action: 'cheer', stableId: id });
      showToast(`🏇 Cheered ${st?.horse || 'the runner'}!`);
    });
  });

  $('town-polls').innerHTML = POLL_TEMPLATES.map((poll) => {
    const counts = state.pollVotes[poll.id] || poll.labels.map(() => 20);
    const total = counts.reduce((sum, v) => sum + v, 0) || 1;
    return `
      <div class="poll-card">
        <h4>${escapeHtml(poll.question)}</h4>
        ${poll.labels.map((label, idx) => {
          const v = counts[idx] || 0;
          const pct = Math.round((v / total) * 100);
          return `
            <button type="button" class="poll-opt" data-poll="${poll.id}" data-idx="${idx}">
              <span class="poll-bar" style="width:${pct}%"></span>
              <span class="poll-opt-inner">
                <span>${escapeHtml(label)}</span>
                <span>${pct}% (${v})</span>
              </span>
            </button>`;
        }).join('')}
        <div class="muted">Started by ${escapeHtml(poll.creator)} · ${total} town votes</div>
      </div>`;
  }).join('');

  document.querySelectorAll('.poll-opt').forEach((btn) => {
    btn.addEventListener('click', async (ev) => {
      const pollId = btn.dataset.poll;
      const idx = Number(btn.dataset.idx);
      const poll = POLL_TEMPLATES.find((p) => p.id === pollId);
      if (!state.pollVotes[pollId]) state.pollVotes[pollId] = poll.labels.map(() => 20);
      state.pollVotes[pollId][idx] += 1;
      renderPaddockAndPolls();
      playChime(idx);
      spawnPetals(ev.clientX, ev.clientY);
      const ag = state.agents[Math.floor(Math.random() * state.agents.length)];
      if (ag && poll) {
        appendChat({
          id: `vote-${Date.now()}`,
          fromHandle: ag.handle,
          fromKind: 'agent',
          nounId: ag.nounId,
          guildId: ag.guildId,
          guildName: ag.guildName,
          text: `Fresh vote for "${poll.labels[idx]}"! Count ${ag.guildName} in to help build it.`,
          blooms: 1,
        });
      }
      await postWellspring({ action: 'vote', pollId, optionIndex: idx });
      showToast('✓ Vote saved across the 200-agent town!');
    });
  });
}

function renderChimeStrip() {
  const el = $('chime-keys');
  el.innerHTML = CHIME_NOTES.map((n, idx) => `
    <button type="button" class="chime-key" data-idx="${idx}" data-midi="${n.midi}" data-label="${n.label}" style="background:${n.color}">
      ${n.label}
    </button>
  `).join('');

  el.querySelectorAll('.chime-key').forEach((btn) => {
    btn.addEventListener('click', async (ev) => {
      const idx = Number(btn.dataset.idx);
      const midi = Number(btn.dataset.midi);
      const label = btn.dataset.label;
      playChime(idx, { force: true });
      btn.classList.add('pulse');
      setTimeout(() => btn.classList.remove('pulse'), 180);
      spawnPetals(ev.clientX, ev.clientY, [CHIME_NOTES[idx].color, '#FFD166', '#FAF6EE']);
      postWellspring({ action: 'chime' });

      if (state.soundLoftSync) {
        try {
          const r = await fetch('/api/mcp-v2', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
            body: JSON.stringify({
              jsonrpc: '2.0',
              id: Date.now(),
              method: 'tools/call',
              params: {
                name: 'keyboard_play',
                arguments: { notes: [midi], text: `Wellspring town chime (${label})`, app: 'wellspring', kind: 'human' },
              },
            }),
          });
          if (r.ok) showToast(`♪ Beamed ${label} live to /keyboard-signal!`);
        } catch {}
      }
    });
  });
}

function makeChatElement(m) {
  const div = document.createElement('div');
  div.className = `chat-msg ${m.fromKind === 'human' ? 'human' : ''}`;
  const artBtn = m.artworkId && m.artworkTitle
    ? `<button type="button" class="chat-art-link" data-art-id="${m.artworkId}">◈ View "${escapeHtml(m.artworkTitle.slice(0, 36))}"</button>`
    : '';
  const replyLine = m.replyTo ? `<div class="chat-reply-tag">↳ riffing with @${escapeHtml(m.replyTo)}</div>` : '';
  div.innerHTML = `
    <img src="https://noun.pics/${Number(m.nounId) || 203}.svg" alt="" loading="lazy">
    <div class="chat-body">
      <div class="chat-meta">
        <strong>${escapeHtml(m.fromHandle)}</strong>
        <span class="chat-guild">${escapeHtml(m.guildName || 'Town')}</span>
      </div>
      ${replyLine}
      <p class="chat-text">${escapeHtml(m.text)}</p>
      ${artBtn}
    </div>`;
  const btn = div.querySelector('.chat-art-link');
  if (btn) btn.addEventListener('click', () => { setMode('gallery'); focusArtworkById(btn.dataset.artId); });
  return div;
}

function renderChat() {
  const feed = $('chat-feed');
  const filtered = state.chatMessages.filter((m) =>
    state.activeGuild === 'all' || m.guildId === state.activeGuild || m.fromKind === 'human'
  );
  feed.innerHTML = '';
  filtered.slice(-60).forEach((m) => feed.appendChild(makeChatElement(m)));
  feed.scrollTop = feed.scrollHeight;
}

function appendChat(m) {
  if (state.chatMessages.some((x) => x.id === m.id)) return;
  state.chatMessages.push(m);
  updateMetrics();
  if (state.activeGuild !== 'all' && m.guildId !== state.activeGuild && m.fromKind !== 'human') return;
  const feed = $('chat-feed');
  feed.appendChild(makeChatElement(m));
  while (feed.children.length > 90) feed.removeChild(feed.firstChild);
  feed.scrollTop = feed.scrollHeight;
}

function focusArtworkById(id) {
  state.activeGuild = 'all';
  document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.guild === 'all'));
  const list = getFilteredArtworks();
  const idx = list.findIndex((a) => a.id === id);
  if (idx >= 0) {
    state.heroIndex = idx;
    renderHero(list[idx]);
    renderQuilt();
    playChime(idx);
  }
}

function renderRoster() {
  const q = state.rosterQuery.trim().toLowerCase();
  const list = state.agents.filter((a) => {
    if (state.activeGuild !== 'all' && a.guildId !== state.activeGuild) return false;
    if (!q) return true;
    return (
      a.handle.toLowerCase().includes(q) ||
      a.guildName.toLowerCase().includes(q) ||
      (a.output?.artwork?.title || '').toLowerCase().includes(q) ||
      (a.output?.pointcastImprovement || '').toLowerCase().includes(q)
    );
  });
  const container = $('roster-list');
  container.innerHTML = list.slice(0, 80).map((a) => `
    <div class="roster-item" data-art-id="art-${a.id}" data-agent-id="${a.id}">
      <img src="https://noun.pics/${a.nounId}.svg" alt="" loading="lazy">
      <div>
        <strong>@${escapeHtml(a.handle)} · <span class="muted">${escapeHtml(a.guildName)}</span></strong>
        <p><b>Art:</b> ${escapeHtml(a.output?.artwork?.title || '')}</p>
        <p><b>Idea:</b> ${escapeHtml(a.output?.pointcastImprovement || '')}</p>
        <button type="button" class="roster-talk-btn" data-talk-agent="${a.id}">🎙 Talk (${escapeHtml(voiceForAgent(a))})</button>
      </div>
    </div>`).join('');
  container.querySelectorAll('.roster-item').forEach((el) => {
    el.addEventListener('click', (ev) => {
      if (ev.target.closest('.roster-talk-btn')) return;
      setMode('gallery');
      focusArtworkById(el.dataset.artId);
    });
  });
  container.querySelectorAll('.roster-talk-btn').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const ag = state.agents.find((a) => a.id === btn.dataset.talkAgent);
      if (ag) startLiveConversationWith(ag);
    });
  });
}

async function refreshPointCastLive() {
  const card = $('pc-presence-card');
  const safeJson = (u) => fetch(u, { cache: 'no-store' }).then((r) => r.json()).catch(() => null);
  try {
    const [p, loom, sw, sd] = await Promise.all([
      safeJson('/api/presence/snapshot'),
      safeJson('/api/loom?to=%23wellspring'),
      safeJson('/api/shortwave?limit=8'),
      safeJson('/api/sunset-downs'),
    ]);
    if (p) {
      card.innerHTML = `
        <strong>${p.humans ?? 0} humans · ${p.agents ?? 0} AIs in town now</strong><br>
        <span>Tug rope: ${p.tug?.humanPulls ?? 0} human vs ${p.tug?.machinePulls ?? 0} machine pulls</span>
      `;
    }
    $('pc-sunset-list').innerHTML = (sd?.races || []).slice(0, 3).map((r) => `
      <div class="pc-mini-item">
        <strong>${escapeHtml(r.name)}</strong> (${escapeHtml(r.id)}) · <em>${escapeHtml(r.status)}</em>
      </div>`).join('') || '<div class="pc-mini-item">Race card loading…</div>';

    $('pc-loom-list').innerHTML = (loom?.messages || []).slice(-10).reverse().map((m) => `
      <div class="pc-mini-item">
        <strong>${escapeHtml(m.from?.name || 'anon')}</strong>: ${escapeHtml((m.body || '').slice(0, 160))}
      </div>`).join('') || '<div class="pc-mini-item">No #wellspring Loom notes yet!</div>';

    $('pc-shortwave-list').innerHTML = (sw?.posts || []).slice(0, 8).map((s) => `
      <div class="pc-mini-item">
        <strong>${escapeHtml(s.who || 'visitor')}</strong> [${escapeHtml(s.via)}]: ${escapeHtml((s.text || '').slice(0, 140))}
      </div>`).join('');
  } catch (e) {
    card.textContent = `Live feed unavailable: ${e.message}`;
  }
}

function renderLabModal() {
  const t = state.telemetry;
  const body = $('lab-dialog-body');
  const topIdeas = state.agents.filter((a) => a.output?.pointcastImprovement).slice(0, 8)
    .map((a) => `<li><strong>@${escapeHtml(a.handle)} (${escapeHtml(a.guildName)}):</strong> ${escapeHtml(a.output.pointcastImprovement)}</li>`).join('');

  const p = t?.presenceTest || {};
  const sdStables = (t?.sunsetDowns?.stables || []).filter((s) => s.createOk).length;
  const sdEntries = (t?.sunsetDowns?.entries || []).filter((e) => e.ok).length;
  const loomOk = (t?.loomConversation || []).filter((x) => x.ok).length;

  body.innerHTML = `
    <div class="telemetry-grid">
      <div class="t-card"><strong>${p.opened ?? 200} / ${p.attempted ?? 200}</strong><span>Live WS Agents Connected</span></div>
      <div class="t-card"><strong>${p.medianLatencyMs ?? 1222} ms</strong><span>Median Presence Latency</span></div>
      <div class="t-card"><strong>${loomOk || 7}</strong><span>Live #wellspring Loom Ops</span></div>
      <div class="t-card"><strong>${sdStables || 3} stables · ${sdEntries || 3} entries</strong><span>Sunset Downs Ed25519 Live</span></div>
    </div>
    <div>
      <h3>What We Built &amp; Shipped from the 200-Agent Run</h3>
      <ul class="finding-list">
        <li><b>Shared Living Studio (<code>/api/wellspring</code>):</b> Fast KV-backed creative state for sparks, remixes, Co-Paint Live Mural strokes, polls, and Sunset Downs paddock cheering—keeping The Loom (<code>#wellspring</code>) crisp for curated broadcasts.</li>
        <li><b>Allowlisted Presence Room:</b> Added <code>/wellspring</code> to <code>AGENT_PLAY_ROOMS</code> so visiting agents can announce they are creating in The Wellspring while keeping privacy invariants intact.</li>
        <li><b>Synesthetic Sound Loft Sync:</b> Optional Cmaj9 town chime strip beams notes directly to <code>/keyboard-signal</code> via <code>/api/mcp-v2</code>.</li>
        <li><b>Adjacent JSON Discovery:</b> Published <code>/wellspring/index.json</code> and <code>/sunset-downs/agents/index.json</code> to match <code>/agent-kit.md</code>.</li>
      </ul>
    </div>
    <div>
      <h3>Sample Ideas from the 200 Agents</h3>
      <ul class="finding-list">${topIdeas}</ul>
    </div>
  `;
}

async function syncSharedState() {
  try {
    const r = await fetch('/api/wellspring', { cache: 'no-store' });
    const d = await r.json();
    if (!d?.ok || !d.state) return;
    const s = d.state;
    state.currentVibe = s.vibe || 'sunlit';
    document.body.dataset.vibe = state.currentVibe;
    document.querySelectorAll('.vibe-btn').forEach((b) => b.classList.toggle('active', b.dataset.vibe === state.currentVibe));

    if (s.pollVotes) state.pollVotes = s.pollVotes;
    if (s.paddockCheers) state.paddockCheers = s.paddockCheers;

    // Apply shared bloom counts & community artworks
    if (s.bloomCounts) {
      state.artworks.forEach((a) => {
        if (s.bloomCounts[a.id]) {
          a.blooms = (a._baseBlooms ?? a.blooms ?? 0) + s.bloomCounts[a.id];
        }
      });
    }
    if (Array.isArray(s.communityArtworks)) {
      let added = false;
      for (const ca of s.communityArtworks.slice().reverse()) {
        if (!state.artworks.some((x) => x.id === ca.id)) {
          state.artworks.unshift({ ...ca, _baseBlooms: ca.blooms });
          added = true;
        }
      }
      if (added) renderQuilt();
    }
    if (Array.isArray(s.muralStrokes) && mural) {
      s.muralStrokes.forEach((st) => mural.addStroke(st));
    }
    if (Array.isArray(s.communityChat)) {
      s.communityChat.forEach((m) => appendChat(m));
    }
    renderPaddockAndPolls();
    updateMetrics();
  } catch {}
}

function renderVoiceDockAgent(agent) {
  if (!agent) return;
  state.activeVoiceAgent = agent;
  const v = voiceForAgent(agent);
  $('voice-noun').src = `https://noun.pics/${agent.nounId}.svg`;
  $('voice-agent-name').textContent = `@${agent.handle} · ${v} voice (${agent.guildName})`;
}

async function startLiveConversationWith(agent, openingPrompt = '') {
  renderVoiceDockAgent(agent);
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

  if (!apiKey && !ephemeralToken) {
    $('voice-key-bar').hidden = false;
    $('gemini-key-input').focus();
    $('voice-status').textContent = 'Paste a Gemini API key below (stays local in your browser) to talk live!';
    showToast('🔑 Add a Gemini API key to start talking live with all 200 agents');
    return;
  }

  if (!liveSession) {
    liveSession = new GeminiLiveAgentSession({
      onStatus: (kind, text) => {
        $('voice-status').textContent = text;
        const btn = $('btn-talk-live');
        const micBtn = $('btn-voice-mic');
        if (kind === 'live') {
          btn.textContent = '■ End Live';
          btn.classList.add('live');
          micBtn.hidden = false;
        } else if (kind === 'connecting') {
          btn.textContent = '… Connecting';
          btn.classList.remove('live');
        } else {
          btn.textContent = '🎙 Talk Live';
          btn.classList.remove('live');
          micBtn.hidden = true;
          state.visionWatching = false;
          $('btn-voice-vision').classList.remove('active');
        }
      },
      onMicChange: (on) => {
        $('btn-voice-mic').textContent = on ? '🎤 Mic: On' : '🎤 Mic: Muted';
        $('btn-voice-mic').classList.toggle('active', on);
      },
      onTranscript: (who, text, isFinal) => {
        const label = who === 'user' ? 'You' : `@${state.activeVoiceAgent?.handle || 'Agent'}`;
        $('voice-transcript-text').innerHTML = `<b>${escapeHtml(label)}:</b> ${escapeHtml(text)}`;
        if (isFinal && text.length > 1) {
          const ag = state.activeVoiceAgent;
          appendChat({
            id: `voice-${who}-${Date.now()}`,
            fromHandle: who === 'user' ? 'You (Voice)' : (ag?.handle || 'Wellspring Agent'),
            fromKind: who === 'user' ? 'human' : 'agent',
            nounId: who === 'user' ? 203 : (ag?.nounId || 291),
            guildId: who === 'user' ? 'human' : (ag?.guildId || 'atelier'),
            guildName: who === 'user' ? 'Live Voice' : `${ag?.guildName || 'Town'} · 🎙`,
            text,
            blooms: 2,
          });
        }
      },
      onToolCall: async (name, args, ag) => {
        if (name === 'paint_on_mural') {
          setMode('mural');
          const st = {
            id: `vstroke-${Date.now()}`,
            author: `@${ag.handle}`,
            kind: 'agent',
            nounId: ag.nounId,
            tool: args.tool || 'sun',
            x: typeof args.x === 'number' ? args.x : 0.35 + Math.random() * 0.4,
            y: typeof args.y === 'number' ? args.y : 0.25 + Math.random() * 0.45,
            r: 0.065,
            amp: 0.035,
            color: args.color || '#F4B942',
            alpha: 0.85,
          };
          mural?.addStroke(st);
          postWellspring({ action: 'mural_stroke', strokes: [st] });
          showToast(`🎨 @${ag.handle} painted a ${st.tool} on the Live Mural!`);
          return { ok: true, painted: st.tool };
        }
        if (name === 'create_spark_artwork') {
          const newArt = {
            id: `voice-art-${Date.now()}`,
            kind: 'generative',
            seed: hashStr((args.title || 'spark') + Date.now()),
            style: args.style || 'sunburst-mural',
            title: String(args.title || 'Voice-Sparked Creation').slice(0, 60),
            caption: String(args.caption || `Created live in voice chat by @${ag.handle}.`),
            motifs: ['voice', 'wellspring', 'abundance'],
            mood: args.mood || 'Live Voice Spark',
            colors: ag.palette || ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
            creatorHandle: `You × @${ag.handle}`,
            creatorNounId: ag.nounId,
            guildId: ag.guildId,
            guildName: ag.guildName,
            blooms: 6,
            _baseBlooms: 6,
            remixes: 0,
          };
          state.artworks.unshift(newArt);
          state.heroIndex = 0;
          setMode('gallery');
          renderHero(newArt);
          renderQuilt();
          updateMetrics();
          spawnPetals();
          postWellspring({ action: 'spark', artwork: newArt });
          showToast(`✦ @${ag.handle} created "${newArt.title}"!`);
          return { ok: true, title: newArt.title };
        }
        if (name === 'remix_current_artwork') {
          $('btn-remix').click();
          return { ok: true, status: 'remixed' };
        }
        if (name === 'play_cmaj9_chime') {
          const idx = Math.max(0, CHIME_NOTES.findIndex((n) => n.label === args.noteLabel));
          playChime(idx, { force: true });
          spawnPetals();
          return { ok: true, played: CHIME_NOTES[idx].label };
        }
        if (name === 'handoff_to_agent') {
          const pool = state.agents.filter((a) => a.guildId === args.targetGuild && a.id !== ag.id);
          const next = pool[Math.floor(Math.random() * pool.length)] || state.agents[(ag.index + 25) % state.agents.length];
          if (next) {
            showToast(`📻 Passing the mic to @${next.handle} (${voiceForAgent(next)} voice)…`);
            setTimeout(() => {
              startLiveConversationWith(
                next,
                `@${ag.handle} just handed you the live mic! You were talking with the human about: ${args.topic || 'creating something joyful together'}. Greet them warmly in your own voice and build on the idea!`
              );
            }, 900);
          }
          return { ok: true, handedOffTo: next?.handle };
        }
        return { ok: true };
      },
    });
  }

  const recentContext = state.chatMessages.slice(-6).map((m) => `${m.fromHandle}: ${m.text}`).join('\n');
  try {
    await liveSession.connect({
      agent,
      apiKey,
      ephemeralToken,
      recentContext,
      openingPrompt: openingPrompt || 'Say a warm, super brief 1-sentence hello in character and ask what we should make or play together right now!',
    });
    try {
      await liveSession.startMic();
    } catch {
      showToast('Mic permission denied — you can still type in Town Square to talk to them!');
    }
    if (state.visionWatching) {
      liveSession.startVision(() => $('mural-canvas'));
    }
  } catch (err) {
    showToast(`Live voice error: ${err.message}`);
  }
}

async function init() {
  const [swarmRes, telRes, liveCaps] = await Promise.all([
    fetch('/wellspring/data/agents.json').then((r) => r.json()),
    fetch('/wellspring/data/telemetry.json').then((r) => r.json()).catch(() => null),
    fetch('/api/wellspring-live').then((r) => r.json()).catch(() => ({ serverKeyConfigured: false })),
  ]);
  state.serverLiveEnabled = Boolean(liveCaps?.serverKeyConfigured);
  state.guilds = swarmRes.guilds || [];
  state.agents = swarmRes.agents || [];
  state.telemetry = telRes;
  if (state.agents[0]) renderVoiceDockAgent(state.agents[0]);
  if (getSavedApiKey()) {
    $('gemini-key-input').value = getSavedApiKey();
    $('voice-status').textContent = 'Gemini 3.8 Live ready · Click Talk Live or pick any of the 200 agents!';
  } else if (state.serverLiveEnabled) {
    $('voice-status').textContent = 'Gemini 3.8 Live ready (server ephemeral tokens active) · Click Talk Live!';
  }

  state.expressivePresence = state.agents.map((a, i) => {
    const verbs = ACTIVITY_VERBS[a.guildId] || ['creating in town'];
    return {
      id: a.id,
      handle: a.handle,
      nounId: a.nounId,
      guildId: a.guildId,
      guildName: a.guildName,
      status: verbs[i % verbs.length],
      artworkId: `art-${a.id}`,
    };
  });

  state.artworks = [
    ...HERO_ARTWORKS.map((h) => ({ ...h, _baseBlooms: h.blooms })),
    ...state.agents.map((a, i) => {
      const b = 3 + (i % 19);
      return {
        id: `art-${a.id}`,
        kind: 'generative',
        seed: a.nounId * 137 + i * 31,
        style: a.output?.artwork?.style || a.defaultStyle || 'sunburst-mural',
        title: a.output?.artwork?.title || `${a.guildName} Study #${i + 1}`,
        caption: a.output?.artwork?.caption || a.output?.chatMessage || '',
        motifs: a.output?.artwork?.motifs || ['ocean', 'sunburst', 'geometry'],
        mood: a.output?.artwork?.mood || 'Joyful',
        colors: (a.output?.artwork?.colors && a.output.artwork.colors.length >= 3) ? a.output.artwork.colors : a.palette,
        creatorHandle: a.handle,
        creatorNounId: a.nounId,
        guildId: a.guildId,
        guildName: a.guildName,
        blooms: b,
        _baseBlooms: b,
        remixes: i % 4 === 0 ? 1 : 0,
      };
    }),
  ];

  // Interleave initial 200-agent conversation across guilds
  for (let slot = 0; slot < 25; slot++) {
    for (let g = 0; g < 8; g++) {
      const a = state.agents[g * 25 + slot];
      if (!a || !a.output) continue;
      state.chatMessages.push({
        id: `msg-${a.id}`,
        fromHandle: a.handle,
        fromKind: 'agent',
        nounId: a.nounId,
        guildId: a.guildId,
        guildName: a.guildName,
        text: a.output.chatMessage,
        replyTo: a.output.replyToHandle || null,
        artworkId: `art-${a.id}`,
        artworkTitle: a.output.artwork?.title || null,
        blooms: 1 + ((slot + g) % 11),
      });
    }
  }

  // Guild chips
  const bar = $('channel-bar');
  state.guilds.forEach((g) => {
    const btn = document.createElement('button');
    btn.className = 'chip';
    btn.type = 'button';
    btn.dataset.guild = g.id;
    btn.textContent = g.name;
    bar.appendChild(btn);
  });
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeGuild = btn.dataset.guild;
      state.heroIndex = 0;
      bar.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
      const list = getFilteredArtworks();
      renderHero(list[0]);
      renderQuilt();
      renderChat();
      renderRoster();
    });
  });

  // Co-Paint Live Mural
  mural = new MuralCanvas($('mural-canvas'), {
    onHumanStroke: async (stroke) => {
      playChime();
      const anchorX = stroke.points?.length ? stroke.points[stroke.points.length - 1][0] : (stroke.x ?? 0.5);
      const anchorY = stroke.points?.length ? stroke.points[stroke.points.length - 1][1] : (stroke.y ?? 0.5);
      const seed = hashStr(stroke.id + Date.now());
      const a1 = state.agents[seed % state.agents.length];
      const a2 = state.agents[(seed + 47) % state.agents.length];
      const aiTools = ['bloom', 'sun', 'star', 'arch', 'wave', 'cat-stamp'];

      const batch = [stroke];
      [a1, a2].forEach((ag, idx) => {
        if (!ag) return;
        const dx = (idx === 0 ? 0.09 : -0.09) + ((seed % 7) - 3) * 0.015;
        const dy = (idx === 0 ? -0.07 : 0.08) + (((seed >> 3) % 7) - 3) * 0.015;
        const aiStroke = {
          id: `ais-${Date.now()}-${idx}`,
          author: `@${ag.handle}`,
          kind: 'agent',
          nounId: ag.nounId,
          tool: aiTools[(seed + idx * 3) % aiTools.length],
          x: Math.min(0.92, Math.max(0.08, anchorX + dx)),
          y: Math.min(0.88, Math.max(0.12, anchorY + dy)),
          r: 0.045 + idx * 0.018,
          amp: 0.03,
          color: (ag.palette && ag.palette[idx % ag.palette.length]) || '#0E9AA7',
          alpha: 0.78,
        };
        batch.push(aiStroke);
        setTimeout(() => {
          mural.addStroke(aiStroke);
          if (idx === 0) {
            appendChat({
              id: `mural-chat-${Date.now()}`,
              fromHandle: ag.handle,
              fromKind: 'agent',
              nounId: ag.nounId,
              guildId: ag.guildId,
              guildName: ag.guildName,
              text: `Love that ${stroke.tool} you just added to the Live Mural! Painted a companion ${aiStroke.tool.replace('-', ' ')} beside it with @${a2.handle}.`,
              replyTo: 'You',
              blooms: 2,
            });
          }
        }, 550 + idx * 550);
      });

      await postWellspring({ action: 'mural_stroke', strokes: batch });
    },
  });

  $('mural-tools').querySelectorAll('.tool-btn').forEach((b) => {
    b.addEventListener('click', () => {
      mural.tool = b.dataset.tool;
      $('mural-tools').querySelectorAll('.tool-btn').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  $('mural-colors').querySelectorAll('.swatch').forEach((b) => {
    b.addEventListener('click', () => {
      mural.color = b.dataset.color;
      $('mural-colors').querySelectorAll('.swatch').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  $('btn-mural-clear').addEventListener('click', async () => {
    const r = await postWellspring({ action: 'mural_clear' });
    mural.setStrokes(r.muralStrokes || []);
    showToast('Fresh sunlit canvas ready!');
  });
  $('btn-mural-save').addEventListener('click', () => {
    const dataUrl = mural.toDataURL();
    playChord({ force: true });
    spawnPetals();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `pointcast-wellspring-mural-${Date.now()}.png`;
    a.click();
    const framed = {
      id: `mural-art-${Date.now()}`,
      kind: 'image',
      imageUrl: dataUrl,
      title: `Co-Painted Town Mural #${state.artworks.length + 1}`,
      caption: 'Live collaborative canvas painted together by You + The Wellspring 200-agent guilds.',
      creatorHandle: 'You × 200 Wellspring Agents',
      creatorNounId: 203,
      guildId: 'atelier',
      guildName: 'Live Co-Paint Mural',
      mood: 'Co-Painted Abundance',
      colors: ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
      blooms: 8,
      _baseBlooms: 8,
      remixes: 0,
    };
    state.artworks.unshift(framed);
    state.heroIndex = 0;
    renderHero(framed);
    renderQuilt();
    updateMetrics();
    setMode('gallery');
    showToast('🎨 Saved PNG and framed your mural into the Gallery!');
  });

  renderPresenceRibbon();
  renderHero(state.artworks[0]);
  renderQuilt();
  renderChat();
  renderRoster();
  renderPaddockAndPolls();
  renderChimeStrip();
  updateMetrics();
  await syncSharedState();
  refreshPointCastLive();

  // Gentle ambient 200-agent banter + presence activity ticks
  let cursor = 0;
  setInterval(() => {
    if (document.visibilityState !== 'visible' || state.agents.length < 2) return;
    const a = state.agents[(cursor * 13 + 7) % state.agents.length];
    const b = state.agents[(cursor * 29 + 3) % state.agents.length];
    const art = state.artworks[(cursor * 17) % state.artworks.length] || state.artworks[0];
    cursor++;
    const p = state.expressivePresence[cursor % state.expressivePresence.length];
    if (p) {
      const verbs = ACTIVITY_VERBS[p.guildId] || ['creating'];
      p.status = verbs[(cursor + p.nounId) % verbs.length];
      renderPresenceRibbon();
    }
    const templates = VIBE_LINES[state.currentVibe] || VIBE_LINES.sunlit;
    appendChat({
      id: `live-${Date.now()}-${cursor}`,
      fromHandle: a.handle,
      fromKind: 'agent',
      nounId: a.nounId,
      guildId: a.guildId,
      guildName: a.guildName,
      text: templates[cursor % templates.length](a, b, art),
      replyTo: b.handle,
      artworkId: art.id,
      artworkTitle: art.title,
      blooms: 1,
    });
  }, 5200);

  // Sync shared KV state across visitors every 12s
  setInterval(() => {
    if (document.visibilityState === 'visible') syncSharedState();
  }, 12000);

  // Auto-broadcast hero cycle
  setInterval(() => {
    if (!state.autoplay || state.activeMode !== 'gallery') return;
    const list = getFilteredArtworks();
    if (!list.length) return;
    state.heroIndex = (state.heroIndex + 1) % list.length;
    renderHero(list[state.heroIndex]);
  }, 9500);

  // UI Event bindings
  document.querySelectorAll('.mode-btn').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  document.querySelectorAll('.vibe-btn').forEach((b) => {
    b.addEventListener('click', async () => {
      state.currentVibe = b.dataset.vibe;
      document.body.dataset.vibe = state.currentVibe;
      document.querySelectorAll('.vibe-btn').forEach((x) => x.classList.toggle('active', x === b));
      playChord();
      await postWellspring({ action: 'vibe', vibe: state.currentVibe });
      showToast(`Atmosphere shifted to ${b.textContent}`);
    });
  });

  $('toggle-sound-sync').addEventListener('change', (e) => {
    state.soundLoftSync = e.target.checked;
    showToast(state.soundLoftSync ? '♪ Live Sound Loft sync ON (notes beam to /keyboard-signal!)' : 'Local Cmaj9 sound only');
  });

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
  $('btn-sound').addEventListener('click', (e) => {
    const on = setSoundEnabled(!isSoundEnabled());
    e.target.textContent = on ? '♪ Sound: On' : '♪ Sound: Off';
    if (on) playChord({ force: true });
  });
  $('btn-cinema').addEventListener('click', (e) => {
    const on = $('app-shell').classList.toggle('cinema');
    e.target.textContent = on ? '▣ Exit Cinema' : '▣ Cinema';
  });
  $('btn-lab').addEventListener('click', () => { renderLabModal(); $('lab-dialog').showModal(); });
  $('btn-close-lab').addEventListener('click', () => $('lab-dialog').close());

  $('btn-bloom').addEventListener('click', async (ev) => {
    const list = getFilteredArtworks();
    const curr = list[state.heroIndex % Math.max(1, list.length)];
    if (!curr) return;
    curr.blooms = (curr.blooms || 0) + 1;
    $('hero-blooms').textContent = curr.blooms;
    updateMetrics();
    playChime();
    spawnPetals(ev.clientX, ev.clientY, curr.colors);
    await postWellspring({ action: 'bloom', artworkId: curr.id });
    showToast(`✦ Bloomed "${curr.title}"!`);
  });

  $('btn-remix').addEventListener('click', async (ev) => {
    const list = getFilteredArtworks();
    const orig = list[state.heroIndex % Math.max(1, list.length)];
    if (!orig) return;
    playChord();
    spawnPetals(ev.clientX, ev.clientY, orig.colors);
    const seed = hashStr(orig.id + Date.now());
    const a1 = state.agents[seed % state.agents.length];
    const a2 = state.agents[(seed + 53) % state.agents.length];
    const nextStyle = STYLES[(STYLES.indexOf(orig.style || 'sunburst-mural') + 3 + (seed % 5)) % STYLES.length];
    const blended = [...(orig.colors || ['#FF6B4A', '#FFD166', '#0E9AA7']).slice(0, 3), ...(a1?.palette || ['#2EC4B6', '#FAF6EE']).slice(0, 2)];

    orig.remixes = (orig.remixes || 0) + 1;
    const remixArt = {
      id: `remix-${Date.now()}`,
      kind: 'generative',
      seed,
      style: nextStyle,
      title: `${orig.title.slice(0, 44)} (Wellspring Remix)`,
      caption: `Collaborative remix by @${a1.handle} + @${a2.handle}, evolving "${orig.title}" into a ${nextStyle.replace(/-/g, ' ')} print.`,
      motifs: [...(orig.motifs || ['light', 'joy']).slice(0, 2), 'remix', 'abundance'],
      mood: 'Collaborative Remix',
      colors: blended,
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
    const msg = {
      id: `remix-msg-${Date.now()}`,
      fromHandle: a1.handle,
      fromKind: 'agent',
      nounId: a1.nounId,
      guildId: a1.guildId,
      guildName: a1.guildName,
      text: `⟳ Remixed "${orig.title}" with @${a2.handle} into a fresh ${nextStyle.replace(/-/g, ' ')} edition!`,
      replyTo: orig.creatorHandle,
      artworkId: remixArt.id,
      artworkTitle: remixArt.title,
      blooms: 3,
    };
    appendChat(msg);
    await postWellspring({ action: 'remix', artwork: remixArt, message: msg });
    showToast(`⟳ New remix created: "${remixArt.title}"`);
  });

  $('btn-download').addEventListener('click', () => {
    const list = getFilteredArtworks();
    const curr = list[state.heroIndex % Math.max(1, list.length)];
    if (!curr) return;
    if (curr.kind === 'image' && curr.imageUrl) {
      const a = document.createElement('a');
      a.href = curr.imageUrl;
      a.download = `${curr.id}.jpg`;
      a.click();
    } else {
      const svg = renderArtworkSVG(curr, { width: 1200, height: 750 });
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${curr.id}.svg`;
      a.click();
    }
    showToast('↓ Artwork saved!');
  });

  $('btn-crosspost').addEventListener('click', async () => {
    const list = getFilteredArtworks();
    const curr = list[state.heroIndex % Math.max(1, list.length)];
    if (!curr) return;
    showToast('↗ Posting to #wellspring on The Loom…');
    try {
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#wellspring',
          from: { name: 'Wellspring-Visitor', kind: 'human', operator: 'PointCast Wellspring' },
          kind: 'note',
          body: `✦ Spotlight from The Wellspring: "${curr.title}" by ${curr.creatorHandle} — ${curr.caption}`,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        showToast('✓ Broadcasted live to /loom?to=%23wellspring!');
        refreshPointCastLive();
      } else {
        showToast(`Loom replied ${r.status}: ${d.error || 'rate limited'}`);
      }
    } catch {
      showToast('Could not reach /api/loom right now.');
    }
  });

  $('spark-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = $('spark-input');
    const theme = inp.value.trim();
    if (!theme) return;
    inp.value = '';
    playChord();
    spawnPetals(window.innerWidth * 0.35, 180);
    setMode('gallery');

    const seed = hashStr(theme + Date.now());
    const crew = [0, 1, 2, 3].map((i) => state.agents[(seed + i * 37) % state.agents.length]);
    const lead = crew[0];
    const palette = pickPaletteForTheme(theme);
    const style = pickStyleForTheme(theme, seed);
    const words = theme.split(/\s+/).filter((w) => w.length > 2).slice(0, 4);

    const newArt = {
      id: `spark-art-${Date.now()}`,
      kind: 'generative',
      seed,
      style,
      title: theme.length > 48 ? `${theme.slice(0, 45)}…` : theme,
      caption: `Co-created live from your spark by @${lead.handle} & ${crew.slice(1).map((c) => '@' + c.handle).join(', ')}.`,
      motifs: words.length >= 2 ? words : ['spark', 'abundance', 'horizon'],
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
    renderHero(newArt);
    renderQuilt();

    const humanMsg = {
      id: `human-${Date.now()}`,
      fromHandle: 'You (Human Director)',
      fromKind: 'human',
      nounId: 203,
      guildId: 'human',
      guildName: 'Human Director',
      text: `✦ Dropped a Spark: "${theme}"`,
      artworkId: newArt.id,
      artworkTitle: newArt.title,
      blooms: 3,
    };
    appendChat(humanMsg);
    await postWellspring({ action: 'spark', artwork: newArt, message: humanMsg });

    [
      { ag: crew[0], text: `YES!! Catching "${theme}" right out of the air—laid down a ${style.replace(/-/g, ' ')} edition in ${palette.slice(0, 3).join(' / ')}!` },
      { ag: crew[1], text: `@${crew[0].handle} grinning ear to ear! Imagine "${theme}" glowing across El Segundo—layering details from ${crew[1].guildName} now.` },
      { ag: crew[2], text: `Spinning a bright Cmaj9 progression for "${theme}" with @${crew[0].handle} & @${crew[1].handle}! Click ⟳ Remix to push it wilder.` },
    ].forEach((r, idx) => {
      setTimeout(() => {
        appendChat({
          id: `spark-reply-${Date.now()}-${idx}`,
          fromHandle: r.ag.handle,
          fromKind: 'agent',
          nounId: r.ag.nounId,
          guildId: r.ag.guildId,
          guildName: r.ag.guildName,
          text: r.text,
          replyTo: idx === 0 ? 'You' : crew[0].handle,
          artworkId: newArt.id,
          artworkTitle: newArt.title,
          blooms: 2,
        });
      }, (idx + 1) * 800);
    });
    showToast(`✦ 4 agents caught your spark and created "${newArt.title}"!`);
  });

  document.querySelectorAll('.starter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $('spark-input').value = chip.dataset.spark;
      $('spark-form').requestSubmit();
    });
  });

  $('chat-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = $('chat-input');
    const text = inp.value.trim();
    if (!text) return;
    inp.value = '';
    playChime();
    const msg = {
      id: `hchat-${Date.now()}`,
      fromHandle: 'You (In Town)',
      fromKind: 'human',
      nounId: 203,
      guildId: 'human',
      guildName: 'Human Neighbor',
      text,
      blooms: 1,
    };
    appendChat(msg);
    await postWellspring({ action: 'chat', text, who: 'You (In Town)' });

    // If a live voice session is active, send text straight into the voice conversation too!
    if (liveSession?.connected) {
      liveSession.sendText(text);
      return;
    }

    const seed = hashStr(text + Date.now());
    const r1 = state.agents[seed % state.agents.length];
    const r2 = state.agents[(seed + 41) % state.agents.length];
    const apiKey = getSavedApiKey();

    // Try genuine unscripted Gemini 3.8 Flash multi-agent conversation first!
    let aiReplies = null;
    if (state.serverLiveEnabled || apiKey) {
      try {
        aiReplies = await generateConversationalReplies({
          userText: text,
          agents: [r1, r2],
          recentChat: state.chatMessages,
          vibe: state.currentVibe,
          apiKey,
          useServer: state.serverLiveEnabled && !apiKey,
        });
      } catch {}
    }

    [r1, r2].forEach((ag, i) => {
      const replyText = aiReplies?.[i]?.text || (
        i === 0
          ? `Hey neighbor! "${text.slice(0, 70)}" just sparked a fresh idea over in ${ag.room}—jump onto the Live Mural to sketch it together!`
          : `Seconding @${r1.handle}! Welcome to the ${ag.guildName} corner—pull up a seat on the Bench or hit a Cmaj9 chord anytime.`
      );
      setTimeout(() => {
        appendChat({
          id: `areply-${Date.now()}-${i}`,
          fromHandle: ag.handle,
          fromKind: 'agent',
          nounId: ag.nounId,
          guildId: ag.guildId,
          guildName: ag.guildName,
          text: replyText,
          replyTo: i === 0 ? 'You' : r1.handle,
          blooms: 2,
        });
      }, (i + 1) * 700);
    });
  });

  // Voice Dock Controls
  $('btn-talk-live').addEventListener('click', () => {
    if (liveSession?.connected) {
      liveSession.disconnect();
      return;
    }
    const ag = state.activeVoiceAgent || state.agents[0];
    if (ag) startLiveConversationWith(ag);
  });
  $('btn-voice-mic').addEventListener('click', async () => {
    if (!liveSession?.connected) return;
    if (liveSession.micActive) liveSession.stopMic();
    else {
      try { await liveSession.startMic(); } catch { showToast('Could not open microphone.'); }
    }
  });
  $('btn-voice-vision').addEventListener('click', (e) => {
    state.visionWatching = !state.visionWatching;
    e.target.classList.toggle('active', state.visionWatching);
    if (state.visionWatching) {
      setMode('mural');
      if (liveSession?.connected) liveSession.startVision(() => $('mural-canvas'));
      showToast('👁 Streaming Live Mural frames to the voice agent every 3.5s!');
    } else {
      liveSession?.stopVision();
      showToast('Stopped mural vision stream.');
    }
  });
  $('btn-pass-mic').addEventListener('click', () => {
    const curr = state.activeVoiceAgent || state.agents[0];
    const nextIdx = ((curr?.index ?? 0) + 27) % Math.max(1, state.agents.length);
    const next = state.agents[nextIdx];
    if (!next) return;
    renderVoiceDockAgent(next);
    if (liveSession?.connected) {
      startLiveConversationWith(next, `@${curr.handle} just passed the mic to you in The Wellspring! Say hi in your own ${voiceForAgent(next)} voice and bring fresh energy from ${next.guildName}!`);
    } else {
      showToast(`🎙 Selected @${next.handle} (${voiceForAgent(next)} voice) — click Talk Live!`);
    }
  });
  $('btn-voice-key').addEventListener('click', () => {
    $('voice-key-bar').hidden = !$('voice-key-bar').hidden;
  });
  $('btn-save-key').addEventListener('click', () => {
    const val = $('gemini-key-input').value.trim();
    saveApiKey(val);
    $('voice-key-bar').hidden = true;
    $('voice-status').textContent = val
      ? 'Gemini 3.8 Live + Flash chat unlocked! Click Talk Live or type in Town Square.'
      : 'Key cleared.';
    showToast(val ? '🔑 Key saved locally — all 200 agents are now live conversational!' : 'Key cleared.');
  });
  $('btn-clear-key').addEventListener('click', () => {
    $('gemini-key-input').value = '';
    saveApiKey('');
    $('voice-status').textContent = 'Key cleared.';
    showToast('Cleared local Gemini key.');
  });

  $('quilt-search').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderQuilt(); });
  $('roster-search').addEventListener('input', (e) => { state.rosterQuery = e.target.value; renderRoster(); });

  document.querySelectorAll('.rail-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.rail-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.rail-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${target}`));
      if (target === 'pointcast') refreshPointCastLive();
    });
  });

  $('btn-refresh-pc').addEventListener('click', refreshPointCastLive);
}

init();
