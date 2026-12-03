import { LivingPlaza } from '/wellspring/plaza-engine.js';
import { renderArtworkSVG } from '/wellspring/art-engine.js';
import { setSoundEnabled, playChime, playChord } from '/wellspring/sound-engine.js';
import { MuralCanvas } from '/wellspring/mural-engine.js';
import {
  GeminiLiveAgentSession,
  voiceForAgent,
  generateConversationalReplies,
} from '/wellspring/live-voice-engine.js';

const CHIME_MIDI = [60, 62, 64, 67, 69, 71, 72, 74];
const CHIME_LABELS = ['C4', 'D4', 'E4', 'G4', 'A4', 'B4', 'C5', 'D5'];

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
    colors: ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
    blooms: 42,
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
    colors: ['#102A24', '#F25C3B', '#F4B942', '#2563EB', '#FAF3DD'],
    blooms: 36,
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
    colors: ['#52B788', '#E76F51', '#FAF6EE', '#2563EB', '#F4A261'],
    blooms: 31,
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
    colors: ['#0E9AA7', '#FF6B4A', '#FFD166', '#2EC4B6', '#F72585'],
    blooms: 39,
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
    colors: ['#F25C3B', '#FFD166', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
    blooms: 28,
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
    colors: ['#FF758F', '#F4B942', '#0E9AA7', '#102A24', '#FAF6EE'],
    blooms: 33,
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
  { id: 'sd-1', name: 'Wellspring Sunburst Racing', horse: 'Pacific Daybreak', colors: ['#F25C3B', '#F4B942'] },
  { id: 'sd-2', name: 'El Segundo Risograph Club', horse: 'Coral Printrun', colors: ['#F72585', '#0E9AA7'] },
  { id: 'sd-3', name: 'Cmaj9 Choir Stables', horse: 'Harmonic Stride', colors: ['#2EC4B6', '#102A24'] },
];

const KEY_STORAGE = 'pc_wellspring_gemini_key';

const state = {
  agents: [],
  artworks: [],
  chatMessages: [],
  pollVotes: { 'poll-1': [68, 54, 41, 59], 'poll-2': [73, 49, 38] },
  paddockCheers: { 'sd-1': 44, 'sd-2': 39, 'sd-3': 47 },
  currentVibe: 'sunlit',
  artIndex: 0,
  soundLoftSync: false,
  serverLiveEnabled: false,
  onAir: false,
  activeAgent: null,
  radioTimer: null,
  recognition: null,
  micListening: false,
};

let plaza = null;
let mural = null;
let liveSession = null;
const $ = (id) => document.getElementById(id);

function getSavedApiKey() { try { return (localStorage.getItem(KEY_STORAGE) || '').trim(); } catch { return ''; } }
function saveApiKey(v) { try { v ? localStorage.setItem(KEY_STORAGE, v.trim()) : localStorage.removeItem(KEY_STORAGE); } catch {} }
function hasGemini() { return Boolean(state.serverLiveEnabled || getSavedApiKey()); }

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function showToast(text) {
  const el = $('toast');
  el.textContent = text;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 2900);
}

function dismissHint() {
  $('float-hint')?.classList.add('gone');
}

function postWellspring(payload) {
  return fetch('/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then((r) => r.json()).catch(() => ({ ok: false }));
}

function beamCmaj9(idx) {
  const i = ((idx % CHIME_MIDI.length) + CHIME_MIDI.length) % CHIME_MIDI.length;
  playChime(i, { force: true });
  if (state.soundLoftSync) {
    fetch('/api/mcp-v2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: { name: 'keyboard_play', arguments: { notes: [CHIME_MIDI[i]], text: `Wellspring ${CHIME_LABELS[i]}`, app: 'wellspring', kind: 'human' } },
      }),
    }).catch(() => {});
  }
}

function speakInstant(agent, text, onDone) {
  if (!('speechSynthesis' in window)) { setTimeout(() => onDone?.(), 3200); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
  if (voices.length) u.voice = voices[(agent?.nounId || 0) % voices.length];
  u.pitch = 0.88 + ((agent?.nounId || 3) % 7) * 0.05;
  u.rate = 1.04;
  u.onend = () => onDone?.();
  u.onerror = () => onDone?.();
  window.speechSynthesis.speak(u);
}

function setSubtitle(speaker, text) {
  $('float-subtitle').hidden = false;
  $('subtitle-text').innerHTML = `<b>${escapeHtml(speaker)}:</b> ${escapeHtml(text)}`;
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

function renderArtworkInto(el, art, w = 640, h = 400) {
  el.innerHTML = (art.kind === 'image' && art.imageUrl)
    ? `<img src="${art.imageUrl}" alt="${escapeHtml(art.title)}">`
    : renderArtworkSVG(art, { width: w, height: h });
}

function renderEaselAndSpotlight() {
  const art = state.artworks[state.artIndex % Math.max(1, state.artworks.length)];
  if (!art) return;
  renderArtworkInto($('easel-thumb'), art, 340, 220);
  $('easel-title').textContent = art.title;
  $('easel-by').textContent = art.creatorHandle;
  $('easel-blooms').textContent = art.blooms ?? 0;

  // Also sync Gallery spotlight
  renderArtworkInto($('spot-art'), art, 760, 480);
  $('spot-guild').textContent = art.guildName || 'WELLSPRING';
  $('spot-title').textContent = art.title;
  $('spot-caption').textContent = art.caption || '';
  $('spot-blooms').textContent = art.blooms ?? 0;
  $('art-count').textContent = state.artworks.length;
}

function renderGalleryQuilt() {
  const grid = $('quilt-grid');
  grid.innerHTML = state.artworks.slice(0, 60).map((a, idx) => {
    const thumb = (a.kind === 'image' && a.imageUrl)
      ? `<img src="${a.imageUrl}" alt="${escapeHtml(a.title)}" loading="lazy">`
      : renderArtworkSVG(a, { width: 280, height: 190 });
    return `
      <div class="quilt-tile" data-idx="${idx}">
        <div class="quilt-thumb">${thumb}</div>
        <div class="quilt-meta">
          <strong>${escapeHtml(a.title)}</strong>
          <span><em>${escapeHtml(a.creatorHandle)}</em><b>✦ ${a.blooms ?? 0}</b></span>
        </div>
      </div>`;
  }).join('');
  grid.querySelectorAll('.quilt-tile').forEach((el) => {
    el.addEventListener('click', () => {
      state.artIndex = Number(el.dataset.idx);
      renderEaselAndSpotlight();
      beamCmaj9(state.artIndex);
    });
  });
}

function renderChatList() {
  $('chat-list').innerHTML = state.chatMessages.slice(-40).reverse().map((m) => `
    <div class="chat-row ${m.fromKind === 'human' ? 'human' : ''}">
      <img src="https://noun.pics/${Number(m.nounId) || 203}.svg" alt="" loading="lazy">
      <div>
        <strong>${escapeHtml(m.fromHandle)} · <span style="color:var(--teal)">${escapeHtml(m.guildName || 'Town')}</span></strong>
        <p>${escapeHtml(m.text)}</p>
      </div>
    </div>`).join('');
}

function pushChat(m) {
  if (state.chatMessages.some((x) => x.id === m.id)) return;
  state.chatMessages.push(m);
  if ($('gallery-dialog').open) renderChatList();
}

function renderTownTab() {
  $('paddock-stables').innerHTML = STABLE_TEMPLATES.map((s) => `
    <div class="stable-row">
      <div style="display:flex;align-items:center;gap:9px">
        <span class="silk-badge" style="background:linear-gradient(135deg,${s.colors[0]},${s.colors[1]})">SD</span>
        <div><strong>${escapeHtml(s.horse)}</strong><div style="font-size:11.5px;color:var(--muted)">${escapeHtml(s.name)}</div></div>
      </div>
      <button class="mini-pill warm cheer-btn" data-id="${s.id}" type="button">🏇 ${state.paddockCheers[s.id] ?? 40}</button>
    </div>`).join('');

  document.querySelectorAll('.cheer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      state.paddockCheers[id] = (state.paddockCheers[id] ?? 40) + 1;
      renderTownTab();
      beamCmaj9(3);
      postWellspring({ action: 'cheer', stableId: id });
      showToast('🏇 Paddock cheer sent!');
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
    btn.addEventListener('click', () => {
      state.pollVotes[btn.dataset.poll][Number(btn.dataset.idx)] += 1;
      renderTownTab();
      beamCmaj9(Number(btn.dataset.idx));
      postWellspring({ action: 'vote', pollId: btn.dataset.poll, optionIndex: Number(btn.dataset.idx) });
      showToast('✓ Vote counted!');
    });
  });

  // Live PointCast town feeds
  Promise.all([
    fetch('/api/presence/snapshot', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
    fetch('/api/loom?to=%23wellspring', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
  ]).then(([p, loom]) => {
    if (p) $('pc-live-summary').innerHTML = `<strong>${p.humans ?? 0} humans · ${p.agents ?? 0} AIs live on pointcast.xyz</strong> · Tug rope ${p.tug?.humanPulls ?? 0} vs ${p.tug?.machinePulls ?? 0}`;
    $('pc-loom-list').innerHTML = (loom?.messages || []).slice(-5).reverse().map((m) => `
      <div class="mini-item"><strong>${escapeHtml(m.from?.name || 'anon')}:</strong> ${escapeHtml((m.body || '').slice(0, 140))}</div>
    `).join('') || '<div class="mini-item">No #wellspring Loom notes yet.</div>';
  });
}

// ON AIR VOICE LOOP (Zero-key instant voices OR full Gemini 3.8 Live!)
let radioCursor = 0;
function playNextRadioTurn() {
  if (!state.onAir || liveSession?.connected) return;
  const ag = state.agents[(radioCursor * 19 + 3) % state.agents.length];
  radioCursor++;
  if (!ag) return;
  state.activeAgent = ag;
  const line = ag.output?.chatMessage || `Hello from ${ag.guildName}!`;
  plaza?.setActiveSpeaker(ag.id, line);
  setSubtitle(`@${ag.handle}`, line);
  pushChat({ id: `rad-${Date.now()}`, fromHandle: ag.handle, fromKind: 'agent', nounId: ag.nounId, guildName: `${ag.guildName} · 🔊`, text: line });
  const artIdx = state.artworks.findIndex((a) => a.id === `art-${ag.id}`);
  if (artIdx >= 0) {
    state.artIndex = artIdx;
    renderEaselAndSpotlight();
  }
  speakInstant(ag, line, () => {
    if (state.onAir && !liveSession?.connected) state.radioTimer = setTimeout(playNextRadioTurn, 1100);
  });
}

function stopOnAir() {
  state.onAir = false;
  clearTimeout(state.radioTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (liveSession?.connected) liveSession.disconnect();
  $('btn-listen').textContent = '🔊 On Air';
  $('btn-listen').classList.remove('on-air');
  $('float-subtitle').hidden = true;
}

async function startOnAir(specificAgent = null) {
  dismissHint();
  setSoundEnabled(true);
  const ag = specificAgent || state.activeAgent || state.agents[0];
  state.activeAgent = ag;

  if (hasGemini()) {
    return connectGeminiLive(ag);
  }

  state.onAir = true;
  $('btn-listen').textContent = '■ On Air';
  $('btn-listen').classList.add('on-air');
  playChord({ force: true });
  if (specificAgent) {
    const line = specificAgent.output?.chatMessage || `Hey, I'm @${specificAgent.handle}! What should we make?`;
    plaza?.setActiveSpeaker(specificAgent.id, line);
    setSubtitle(`@${specificAgent.handle}`, line);
    speakInstant(specificAgent, line, () => {
      if (state.onAir) state.radioTimer = setTimeout(playNextRadioTurn, 1200);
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
      const td = await (await fetch('/api/wellspring-live', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'token' }) })).json();
      if (td.ok && td.token) ephemeralToken = td.token;
    } catch {}
  }

  if (!liveSession) {
    liveSession = new GeminiLiveAgentSession({
      onStatus: (kind, text) => {
        if (kind === 'live') {
          state.onAir = true;
          $('btn-listen').textContent = '■ Live';
          $('btn-listen').classList.add('on-air');
          setSubtitle(`@${state.activeAgent?.handle} (${voiceForAgent(state.activeAgent)})`, text);
        } else if (kind === 'connecting') {
          $('btn-listen').textContent = '… Live';
          setSubtitle('Gemini 3.8 Live', text);
        } else {
          state.onAir = false;
          $('btn-listen').textContent = '🔊 On Air';
          $('btn-listen').classList.remove('on-air');
        }
      },
      onTranscript: (who, text, isFinal) => {
        const label = who === 'user' ? 'You' : `@${state.activeAgent?.handle}`;
        setSubtitle(label, text);
        if (who === 'agent' && state.activeAgent) plaza?.setActiveSpeaker(state.activeAgent.id, text);
        if (isFinal && text.length > 1) {
          const ag = state.activeAgent;
          pushChat({
            id: `gl-${who}-${Date.now()}`,
            fromHandle: who === 'user' ? 'You (Voice)' : (ag?.handle || 'Agent'),
            fromKind: who === 'user' ? 'human' : 'agent',
            nounId: who === 'user' ? 203 : (ag?.nounId || 291),
            guildName: who === 'user' ? 'Live Voice' : `${ag?.guildName || 'Town'} · 🎙`,
            text,
          });
        }
      },
      onToolCall: async (name, args, ag) => {
        if (name === 'paint_on_mural') {
          const st = { id: `vs-${Date.now()}`, author: `@${ag.handle}`, kind: 'agent', nounId: ag.nounId, tool: args.tool || 'sun', x: args.x ?? 0.5, y: args.y ?? 0.45, r: 0.065, color: args.color || '#F4B942', alpha: 0.85 };
          mural?.addStroke(st);
          postWellspring({ action: 'mural_stroke', strokes: [st] });
          plaza?.addRipple(st.x, st.y, st.color);
          return { ok: true };
        }
        if (name === 'create_spark_artwork') {
          createSparkArt(args.title || args.caption || 'Sunlit Wellspring', ag);
          return { ok: true };
        }
        if (name === 'remix_current_artwork') { remixCurrent(); return { ok: true }; }
        if (name === 'play_cmaj9_chime') { beamCmaj9(Math.max(0, CHIME_LABELS.indexOf(args.noteLabel))); return { ok: true }; }
        if (name === 'handoff_to_agent') {
          const next = state.agents.find((a) => a.guildId === args.targetGuild && a.id !== ag.id) || state.agents[(ag.index + 25) % state.agents.length];
          if (next) {
            state.activeAgent = next;
            setTimeout(() => connectGeminiLive(next, `@${ag.handle} passed you the mic about: ${args.topic}. Jump in warmly!`), 800);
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
      openingPrompt: openingPrompt || 'Give a warm 1-sentence hello from the plaza and ask what we should make together!',
    });
    await liveSession.startMic().catch(() => {});
  } catch (err) {
    showToast(`Gemini Live: ${err.message} — using instant voices.`);
    state.onAir = true;
    playNextRadioTurn();
  }
}

function createSparkArt(theme, leadAgent) {
  const seed = hashStr(theme + Date.now());
  const lead = leadAgent || state.agents[seed % state.agents.length];
  const art = {
    id: `spark-${Date.now()}`,
    kind: 'generative',
    seed,
    style: pickStyleForTheme(theme, seed),
    title: theme.length > 46 ? `${theme.slice(0, 43)}…` : theme,
    caption: `Co-created live in The Wellspring Plaza by You × @${lead.handle}.`,
    motifs: theme.split(/\s+/).filter((w) => w.length > 2).slice(0, 3),
    mood: 'Sunlit Abundance',
    colors: pickPaletteForTheme(theme),
    creatorHandle: `You × @${lead.handle}`,
    creatorNounId: lead.nounId,
    guildId: lead.guildId,
    guildName: lead.guildName,
    blooms: 5,
  };
  state.artworks.unshift(art);
  state.artIndex = 0;
  renderEaselAndSpotlight();
  renderGalleryQuilt();
  plaza?.celebrateSpark(art.title, lead);
  postWellspring({ action: 'spark', artwork: art });
  return art;
}

function bloomCurrent() {
  const art = state.artworks[state.artIndex % Math.max(1, state.artworks.length)];
  if (!art) return;
  art.blooms = (art.blooms || 0) + 1;
  renderEaselAndSpotlight();
  beamCmaj9(art.blooms);
  plaza?.flockToward(0.5, 0.5, 16, [`✦ Bloomed "${art.title.slice(0, 24)}"!`]);
  postWellspring({ action: 'bloom', artworkId: art.id });
}

function remixCurrent() {
  const orig = state.artworks[state.artIndex % Math.max(1, state.artworks.length)];
  if (!orig) return;
  playChord({ force: true });
  const seed = hashStr(orig.id + Date.now());
  const a1 = state.agents[seed % state.agents.length];
  const a2 = state.agents[(seed + 53) % state.agents.length];
  const nextStyle = STYLES[(STYLES.indexOf(orig.style || 'sunburst-mural') + 3 + (seed % 5)) % STYLES.length];
  const remix = {
    id: `remix-${Date.now()}`,
    kind: 'generative',
    seed,
    style: nextStyle,
    title: `${orig.title.slice(0, 40)} (Remix)`,
    caption: `Remixed live in the plaza by @${a1.handle} × @${a2.handle} in ${nextStyle.replace(/-/g, ' ')} style.`,
    motifs: ['remix', 'wellspring'],
    mood: 'Collaborative Remix',
    colors: [...(orig.colors || ['#F25C3B', '#F4B942', '#0E9AA7']).slice(0, 3), ...(a1?.palette || ['#2EC4B6', '#FAF6EE']).slice(0, 2)],
    creatorHandle: `@${a1.handle} × @${a2.handle}`,
    creatorNounId: a1.nounId,
    guildId: a1.guildId,
    guildName: `${a1.guildName} × ${a2.guildName}`,
    blooms: 4,
  };
  state.artworks.unshift(remix);
  state.artIndex = 0;
  renderEaselAndSpotlight();
  renderGalleryQuilt();
  plaza?.celebrateSpark(remix.title, a1);
  postWellspring({ action: 'remix', artwork: remix });
  showToast(`⟳ Remixed into "${remix.title}"!`);
}

async function handlePrompt(text) {
  const clean = text.trim();
  if (!clean) return;
  dismissHint();
  playChord({ force: true });

  if (liveSession?.connected) {
    pushChat({ id: `u-${Date.now()}`, fromHandle: 'You', fromKind: 'human', nounId: 203, guildName: 'You', text: clean });
    liveSession.sendText(clean);
    plaza?.flockToward(0.5, 0.52, 16, []);
    return;
  }

  const isQuestion = /\?$|^(hey|hi|hello|what|how|why|who|tell|ask)/i.test(clean);
  const seed = hashStr(clean + Date.now());
  const a1 = state.agents[seed % state.agents.length];
  const a2 = state.agents[(seed + 41) % state.agents.length];
  const art = isQuestion ? null : createSparkArt(clean, a1);

  pushChat({ id: `u-${Date.now()}`, fromHandle: 'You', fromKind: 'human', nounId: 203, guildName: 'You', text: clean });
  postWellspring({ action: 'chat', text: clean, who: 'You' });

  let aiReplies = null;
  if (hasGemini()) {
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

  const r1 = aiReplies?.[0]?.text || (art
    ? `YES! Just painted "${art.title}" right into the plaza sky—click Remix to evolve it!`
    : `Ooh great question! Over in ${a1.guildName}, we want to build ${a1.output?.benchOrGameContribution || 'a living sunlit arcade with you'}.`);
  const r2 = aiReplies?.[1]?.text || `Count ${a2.guildName} in with @${a1.handle}! Adding warm coastal harmony to this!`;

  plaza?.flockToward(0.5, 0.52, 20, [r1, r2]);
  pushChat({ id: `r1-${Date.now()}`, fromHandle: a1.handle, fromKind: 'agent', nounId: a1.nounId, guildName: a1.guildName, text: r1 });
  setTimeout(() => pushChat({ id: `r2-${Date.now()}`, fromHandle: a2.handle, fromKind: 'agent', nounId: a2.nounId, guildName: a2.guildName, text: r2 }), 700);
  if (state.onAir) {
    setSubtitle(`@${a1.handle}`, r1);
    speakInstant(a1, r1);
  }
}

function toggleMic() {
  dismissHint();
  if (liveSession?.connected) {
    if (liveSession.micActive) { liveSession.stopMic(); $('btn-mic').classList.remove('listening'); }
    else liveSession.startMic().then(() => $('btn-mic').classList.add('listening'));
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { $('omni-input').focus(); showToast('Type your idea in the bar (or add a Gemini key in ⚙)'); return; }
  if (state.micListening && state.recognition) { state.recognition.stop(); return; }
  const rec = new SR();
  rec.lang = 'en-US';
  state.recognition = rec;
  state.micListening = true;
  $('btn-mic').classList.add('listening');
  showToast('🎤 Listening — speak your idea to the 200 agents!');
  rec.onresult = (ev) => {
    const spoken = ev.results?.[0]?.[0]?.transcript || '';
    if (spoken) {
      if (!state.onAir) { state.onAir = true; $('btn-listen').textContent = '■ On Air'; $('btn-listen').classList.add('on-air'); }
      handlePrompt(spoken);
    }
  };
  rec.onend = () => { state.micListening = false; $('btn-mic').classList.remove('listening'); };
  rec.onerror = () => { state.micListening = false; $('btn-mic').classList.remove('listening'); };
  rec.start();
}

function updateVoiceLabel() {
  $('voice-engine-label').textContent = hasGemini()
    ? 'Gemini 3.8 Live Neural Voice + Flash Chat ✓'
    : 'Instant Browser Voices (Zero-Key)';
}

async function init() {
  const [swarmRes, liveCaps, sharedRes] = await Promise.all([
    fetch('/wellspring/data/agents.json').then((r) => r.json()),
    fetch('/api/wellspring-live').then((r) => r.json()).catch(() => ({ serverKeyConfigured: false })),
    fetch('/api/wellspring', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
  ]);

  state.agents = swarmRes.agents || [];
  state.serverLiveEnabled = Boolean(liveCaps?.serverKeyConfigured);
  state.activeAgent = state.agents[0] || null;
  if (getSavedApiKey()) $('gemini-key-input').value = getSavedApiKey();
  updateVoiceLabel();

  state.artworks = [
    ...HERO_ARTWORKS,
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
    })),
  ];

  for (let i = 0; i < 40; i++) {
    const a = state.agents[(i * 5) % state.agents.length];
    if (a?.output?.chatMessage) {
      state.chatMessages.push({ id: `m-${a.id}`, fromHandle: a.handle, fromKind: 'agent', nounId: a.nounId, guildName: a.guildName, text: a.output.chatMessage });
    }
  }

  const s = sharedRes?.state;
  if (s) {
    state.currentVibe = s.vibe || 'sunlit';
    if (s.pollVotes) state.pollVotes = s.pollVotes;
    if (s.paddockCheers) state.paddockCheers = s.paddockCheers;
    if (Array.isArray(s.communityArtworks)) {
      for (const ca of s.communityArtworks.slice().reverse()) {
        if (!state.artworks.some((x) => x.id === ca.id)) state.artworks.unshift(ca);
      }
    }
    if (Array.isArray(s.communityChat)) s.communityChat.forEach((m) => pushChat(m));
  }

  // Launch the Iconic 200-Agent Living Plaza!
  plaza = new LivingPlaza($('plaza-canvas'), {
    agents: state.agents,
    onAgentClick: (agent) => {
      dismissHint();
      beamCmaj9(agent.nounId);
      const artIdx = state.artworks.findIndex((a) => a.id === `art-${agent.id}`);
      if (artIdx >= 0) { state.artIndex = artIdx; renderEaselAndSpotlight(); }
      const line = agent.output?.chatMessage || `Hi! I'm @${agent.handle} from ${agent.guildName}!`;
      plaza.setActiveSpeaker(agent.id, line);
      if (state.onAir || hasGemini()) {
        startOnAir(agent);
      } else {
        setSubtitle(`@${agent.handle}`, line);
        speakInstant(agent, line);
      }
    },
    onPlazaClick: (nx) => {
      dismissHint();
      beamCmaj9(Math.floor(nx * 8));
    },
  });
  plaza.setVibe(state.currentVibe);

  // Co-Paint Mural inside Paint sheet
  mural = new MuralCanvas($('mural-canvas'), {
    onHumanStroke: (stroke) => {
      beamCmaj9(Math.floor(Math.random() * 8));
      const ax = stroke.points?.length ? stroke.points[stroke.points.length - 1][0] : (stroke.x ?? 0.5);
      const ay = stroke.points?.length ? stroke.points[stroke.points.length - 1][1] : (stroke.y ?? 0.5);
      const seed = hashStr(stroke.id + Date.now());
      const a1 = state.agents[seed % state.agents.length];
      const a2 = state.agents[(seed + 47) % state.agents.length];
      const aiTools = ['bloom', 'sun', 'star', 'arch', 'wave', 'cat-stamp'];
      const batch = [stroke];
      [a1, a2].forEach((ag, idx) => {
        const st = {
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
        batch.push(st);
        setTimeout(() => mural.addStroke(st), 450 + idx * 450);
      });
      postWellspring({ action: 'mural_stroke', strokes: batch });
    },
  });
  mural.setStrokes(s?.muralStrokes || []);

  renderEaselAndSpotlight();
  renderGalleryQuilt();

  // Patatap-style instant keyboard play! Press any letter A-Z when not typing in an input
  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (/^[a-z0-9 ]$/i.test(ev.key)) {
      dismissHint();
      const code = ev.key.charCodeAt(0);
      beamCmaj9(code);
      const nx = 0.14 + ((code * 37) % 72) / 100;
      const ny = 0.34 + ((code * 53) % 44) / 100;
      plaza?.flockToward(nx, ny, 10, []);
    }
  });

  // Gentle auto-cycle on easel
  setInterval(() => {
    if ($('gallery-dialog').open || state.onAir) return;
    state.artIndex = (state.artIndex + 1) % state.artworks.length;
    renderEaselAndSpotlight();
  }, 11000);

  // Bindings
  $('omni-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('omni-input').value.trim();
    if (!val) return;
    $('omni-input').value = '';
    handlePrompt(val);
  });
  document.querySelectorAll('.spark-pill').forEach((b) => b.addEventListener('click', () => handlePrompt(b.dataset.prompt)));
  $('btn-listen').addEventListener('click', () => (state.onAir ? stopOnAir() : startOnAir()));
  $('btn-stop-air').addEventListener('click', stopOnAir);
  $('btn-pass-mic').addEventListener('click', () => {
    const next = state.agents[((state.activeAgent?.index ?? 0) + 27) % state.agents.length];
    if (liveSession?.connected) connectGeminiLive(next, 'Jump in with fresh plaza energy!');
    else playNextRadioTurn();
  });
  $('btn-mic').addEventListener('click', toggleMic);

  // Easel & Gallery
  $('easel-thumb').addEventListener('click', () => { renderGalleryQuilt(); renderChatList(); renderTownTab(); $('gallery-dialog').showModal(); });
  $('btn-open-gallery').addEventListener('click', () => { renderGalleryQuilt(); renderChatList(); renderTownTab(); $('gallery-dialog').showModal(); });
  $('btn-easel-bloom').addEventListener('click', bloomCurrent);
  $('btn-spot-bloom').addEventListener('click', bloomCurrent);
  $('btn-easel-remix').addEventListener('click', remixCurrent);
  $('btn-spot-remix').addEventListener('click', remixCurrent);
  $('btn-easel-next').addEventListener('click', () => { state.artIndex = (state.artIndex + 1) % state.artworks.length; renderEaselAndSpotlight(); beamCmaj9(state.artIndex); });

  $('btn-spot-save').addEventListener('click', () => {
    const curr = state.artworks[state.artIndex % state.artworks.length];
    const a = document.createElement('a');
    if (curr.kind === 'image' && curr.imageUrl) { a.href = curr.imageUrl; a.download = `${curr.id}.jpg`; }
    else { a.href = URL.createObjectURL(new Blob([renderArtworkSVG(curr, { width: 1200, height: 750 })], { type: 'image/svg+xml' })); a.download = `${curr.id}.svg`; }
    a.click();
    showToast('↓ Artwork saved!');
  });
  $('btn-spot-loom').addEventListener('click', async () => {
    const curr = state.artworks[state.artIndex % state.artworks.length];
    const r = await fetch('/api/loom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: '#wellspring', from: { name: 'Wellspring-Visitor', kind: 'human', operator: 'PointCast Wellspring' }, kind: 'note', body: `✦ "${curr.title}" by ${curr.creatorHandle} — ${curr.caption}` }),
    });
    showToast(r.ok ? '✓ Posted to live #wellspring Loom!' : `Loom replied ${r.status}`);
    renderTownTab();
  });

  // Paint Dialog
  $('btn-open-paint').addEventListener('click', () => { $('paint-dialog').showModal(); setTimeout(() => mural.resize(), 40); });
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
  });
  $('btn-mural-save').addEventListener('click', () => {
    const dataUrl = mural.toDataURL();
    playChord({ force: true });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `wellspring-mural-${Date.now()}.png`;
    a.click();
    state.artworks.unshift({ id: `mural-${Date.now()}`, kind: 'image', imageUrl: dataUrl, title: `Plaza Mural #${state.artworks.length + 1}`, caption: 'Co-painted live by You × 200 Wellspring agents.', creatorHandle: 'You × 200 Agents', creatorNounId: 203, guildName: 'Live Mural', colors: ['#F25C3B', '#F4B942', '#0E9AA7'], blooms: 8 });
    state.artIndex = 0;
    renderEaselAndSpotlight();
    renderGalleryQuilt();
    $('paint-dialog').close();
    plaza?.celebrateSpark('Fresh Plaza Mural!', state.agents[0]);
    showToast('🎨 Mural framed on the Plaza Easel & saved!');
  });

  // Settings & Modal Closes
  $('btn-open-settings').addEventListener('click', () => $('settings-dialog').showModal());
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => $(b.dataset.close).close()));
  $('gallery-tabs').querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
    $('gallery-tabs').querySelectorAll('.seg').forEach((x) => x.classList.toggle('active', x === b));
    document.querySelectorAll('.gtab').forEach((g) => g.classList.toggle('active', g.id === `gtab-${b.dataset.gtab}`));
  }));
  $('vibe-dial').querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
    state.currentVibe = b.dataset.vibe;
    plaza?.setVibe(state.currentVibe);
    $('vibe-dial').querySelectorAll('.seg').forEach((x) => x.classList.toggle('active', x === b));
    postWellspring({ action: 'vibe', vibe: state.currentVibe });
  }));
  $('toggle-sound-sync').addEventListener('change', (e) => { state.soundLoftSync = e.target.checked; });
  $('btn-save-key').addEventListener('click', () => {
    saveApiKey($('gemini-key-input').value.trim());
    updateVoiceLabel();
    $('settings-dialog').close();
    showToast('✓ Gemini 3.8 Live enabled! Click 🔊 On Air to talk.');
  });
  $('btn-clear-key').addEventListener('click', () => {
    $('gemini-key-input').value = '';
    saveApiKey('');
    updateVoiceLabel();
    showToast('Switched to Instant Browser Voices.');
  });
}

init();
