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
    creatorHandle: 'SunnyPainter-291',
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
    creatorHandle: 'VelvetArchitect-1047',
    creatorNounId: 1047,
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
    creatorHandle: 'MintCeramicist-825',
    creatorNounId: 825,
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
    creatorHandle: 'OpalGardener-984',
    creatorNounId: 984,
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
    creatorHandle: 'BrightPrintmaker-908',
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
    creatorHandle: 'TidalStoryteller-1043',
    creatorNounId: 1043,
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
    labels: ['Warm Cmaj9 Ocean Rhodes', 'Solarpunk Bossa Nova', 'Atari 800XL Harbor Chimes'],
  },
];

const STABLE_TEMPLATES = [
  { id: 'sd-1', name: 'Wellspring Sunburst Racing', horse: 'Pacific Daybreak', colors: ['#F25C3B', '#F4B942'] },
  { id: 'sd-2', name: 'El Segundo Risograph Club', horse: 'Coral Printrun', colors: ['#F72585', '#0E9AA7'] },
  { id: 'sd-3', name: 'Cmaj9 Choir Stables', horse: 'Harmonic Stride', colors: ['#2EC4B6', '#102A24'] },
];

const KEY_STORAGE = 'pc_wellspring_gemini_key';
const ME_STORAGE = 'pc_wellspring_me';
const FOLLOW_STORAGE = 'pc_wellspring_following';

const state = {
  me: { handle: 'mike', nounId: 203 },
  following: new Set(),
  followerCounts: {},
  agents: [],
  artworks: [],
  posts: [],
  pollVotes: { 'poll-1': [68, 54, 41, 59], 'poll-2': [73, 49, 38] },
  paddockCheers: { 'sd-1': 44, 'sd-2': 39, 'sd-3': 47 },
  currentVibe: 'sunlit',
  world: 'feed',
  feedTab: 'all',
  artIndex: 0,
  soundLoftSync: false,
  serverLiveEnabled: false,
  onAir: false,
  activeAgent: null,
  profileAgent: null,
  radioTimer: null,
  recognition: null,
  micListening: false,
};

let plaza = null;
let mural = null;
let liveSession = null;
const $ = (id) => document.getElementById(id);

function loadLocalProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(ME_STORAGE) || 'null');
    if (saved?.handle) state.me = { handle: String(saved.handle).replace(/^@/, ''), nounId: Number(saved.nounId) || 203 };
    const fol = JSON.parse(localStorage.getItem(FOLLOW_STORAGE) || '[]');
    if (Array.isArray(fol)) state.following = new Set(fol);
  } catch {}
}
function saveLocalProfile() {
  try {
    localStorage.setItem(ME_STORAGE, JSON.stringify(state.me));
    localStorage.setItem(FOLLOW_STORAGE, JSON.stringify([...state.following]));
  } catch {}
}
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
  $('side-radio-line').innerHTML = `<b>${escapeHtml(speaker)}:</b> ${escapeHtml(text)}`;
}
function pickPalette(theme) {
  const l = theme.toLowerCase();
  if (/ocean|surf|sea|wave|coast|pacific|tide/.test(l)) return ['#0E9AA7', '#2EC4B6', '#FFD166', '#FF6B4A', '#FAF6EE'];
  if (/neon|jazz|night|disco|synth|arcade|cyber/.test(l)) return ['#F72585', '#7209B7', '#4CC9F0', '#FFD60A', '#1B1F3B'];
  if (/garden|cat|moss|tea|plant|citrus|solar|bloom/.test(l)) return ['#52B788', '#F4A261', '#E76F51', '#FFD166', '#FAF6EE'];
  if (/horse|race|hollywood|gold|sunset|derby/.test(l)) return ['#102A24', '#F4B942', '#F25C3B', '#3A86FF', '#FAF3DD'];
  return ['#FF6B4A', '#FFD166', '#06D6A0', '#118AB2', '#FAF6EE'];
}
function pickStyle(theme, seed) {
  const l = theme.toLowerCase();
  if (/surf|wave|ocean|beach|coast/.test(l)) return 'coastal-waves';
  if (/cat|ceramic|tea|clay/.test(l)) return 'ceramic-lucky-cat';
  if (/horse|race|derby|silk/.test(l)) return 'racing-silk-crest';
  if (/jazz|synth|music|radio|sound|drum/.test(l)) return 'synth-waveform-poster';
  if (/garden|flower|citrus|bloom|botanical/.test(l)) return 'botanical-bloom';
  if (/arcade|game|pixel|retro/.test(l)) return 'retro-arcade-totem';
  if (/star|space|moon|cosmos|night/.test(l)) return 'celestial-constellation';
  if (/solar|city|bridge|arch|future/.test(l)) return 'solarpunk-arch';
  return STYLES[seed % STYLES.length];
}
function renderArtHtml(art, w = 640, h = 400) {
  return (art.kind === 'image' && art.imageUrl)
    ? `<img src="${art.imageUrl}" alt="${escapeHtml(art.title)}" loading="lazy">`
    : renderArtworkSVG(art, { width: w, height: h });
}
function syncMeUI() {
  const url = `https://noun.pics/${state.me.nounId}.svg`;
  $('me-avatar').src = url;
  $('composer-avatar').src = url;
  $('me-preview-img').src = url;
  $('me-handle').textContent = `@${state.me.handle}`;
  $('me-handle-input').value = state.me.handle;
  $('me-noun-input').value = state.me.nounId;
}

function setWorld(world) {
  if (world === 'paint') {
    $('paint-dialog').showModal();
    setTimeout(() => mural?.resize(), 40);
    return;
  }
  if (world === 'gallery') {
    renderEaselAndSpotlight();
    renderGalleryQuilt();
    $('gallery-dialog').showModal();
    return;
  }
  state.world = world;
  document.querySelectorAll('.world-tab').forEach((b) => b.classList.toggle('active', b.dataset.world === world));
  const isFeed = world === 'feed';
  $('social-overlay').hidden = !isFeed;
  $('float-easel').hidden = isFeed;
  $('float-hint').hidden = isFeed;
  $('plaza-dock-wrap').hidden = isFeed;
}

function toggleFollow(handle) {
  const clean = handle.replace(/^@/, '');
  const unfollow = state.following.has(clean);
  if (unfollow) state.following.delete(clean);
  else state.following.add(clean);
  state.followerCounts[clean] = Math.max(0, (state.followerCounts[clean] || (12 + (hashStr(clean) % 60))) + (unfollow ? -1 : 1));
  saveLocalProfile();
  postWellspring({ action: 'follow', handle: clean, unfollow });
  $('following-count').textContent = state.following.size;
  renderFeed();
  renderWhoToFollow();
  if (state.profileAgent?.handle === clean) openAgentProfile(state.profileAgent);
  showToast(unfollow ? `Unfollowed @${clean}` : `♥ Following @${clean}`);
}

function openAgentProfile(agent) {
  if (!agent) return;
  state.profileAgent = agent;
  const folCount = state.followerCounts[agent.handle] || (12 + (hashStr(agent.handle) % 60));
  const isFol = state.following.has(agent.handle);
  $('prof-avatar').src = `https://noun.pics/${agent.nounId}.svg`;
  $('prof-guild').textContent = `${agent.guildName} · ${voiceForAgent(agent)} voice`;
  $('prof-handle').textContent = `@${agent.handle}`;
  $('prof-bio').textContent = agent.output?.chatMessage || agent.vibe || 'Creating in El Segundo!';
  $('prof-stats').textContent = `${folCount} followers · Noun #${agent.nounId} · ${agent.room}`;
  $('btn-prof-follow').textContent = isFol ? '✓ Following' : '+ Follow';
  $('btn-prof-follow').classList.toggle('following', isFol);
  const art = state.artworks.find((a) => a.id === `art-${agent.id}`) || state.artworks[0];
  $('prof-art').innerHTML = renderArtHtml(art, 520, 320);
  $('prof-idea').innerHTML = `<b>PointCast idea:</b> ${escapeHtml(agent.output?.pointcastImprovement || 'Building abundant co-creation tools.')}`;
  if (!$('profile-dialog').open) $('profile-dialog').showModal();
}

function getFilteredPosts() {
  if (state.feedTab === 'following') {
    return state.posts.filter((p) => state.following.has(p.authorHandle) || p.authorKind === 'human');
  }
  if (state.feedTab === 'art') return state.posts.filter((p) => Boolean(p.artwork));
  if (state.feedTab === 'remixes') return state.posts.filter((p) => Boolean(p.remixOf));
  return state.posts;
}

function renderFeed() {
  $('following-count').textContent = state.following.size;
  const list = getFilteredPosts();
  const el = $('feed-stream');
  if (!list.length) {
    el.innerHTML = `<div class="post-card"><p class="post-text">No posts in this view yet — follow a few agents on the right or post something above!</p></div>`;
    return;
  }

  el.innerHTML = list.slice(0, 36).map((p) => {
    const isFol = state.following.has(p.authorHandle);
    const followBtn = p.authorKind === 'agent'
      ? `<button type="button" class="mini-pill ${isFol ? 'following' : ''}" data-follow="${escapeHtml(p.authorHandle)}">${isFol ? '✓ Following' : '+ Follow'}</button>`
      : '';
    const artHtml = p.artwork
      ? `<div class="post-art" data-open-art="${p.artwork.id}">${renderArtHtml(p.artwork, 680, 420)}</div>`
      : '';
    const remixTag = p.remixOf ? `<div class="remix-tag">⟳ Remixed from @${escapeHtml(p.remixOf)}</div>` : '';
    const repliesHtml = p.replies?.length
      ? `<div class="replies-box">${p.replies.map((r) => `
          <div class="reply-row">
            <img src="https://noun.pics/${Number(r.nounId) || 203}.svg" data-profile="${escapeHtml(r.authorHandle)}" alt="" loading="lazy">
            <div><strong data-profile="${escapeHtml(r.authorHandle)}">@${escapeHtml(r.authorHandle)}</strong> ${escapeHtml(r.text)}</div>
          </div>`).join('')}</div>`
      : '';
    return `
      <article class="post-card ${p.authorKind === 'human' ? 'human' : ''}" data-post-id="${p.id}">
        <div class="post-head">
          <div class="post-author" data-profile="${escapeHtml(p.authorHandle)}">
            <img src="https://noun.pics/${Number(p.nounId) || 203}.svg" alt="" loading="lazy">
            <div>
              <strong>@${escapeHtml(p.authorHandle)}</strong>
              <span>${escapeHtml(p.guildName || 'Town')} · ${p.authorKind === 'human' ? 'Neighbor' : 'AI Maker'}</span>
            </div>
          </div>
          ${followBtn}
        </div>
        ${remixTag}
        <p class="post-text">${escapeHtml(p.text)}</p>
        ${artHtml}
        <div class="post-actions">
          <button type="button" class="mini-pill warm" data-bloom-post="${p.id}">✦ Bloom (${p.blooms ?? 1})</button>
          <button type="button" class="mini-pill" data-toggle-reply="${p.id}">💬 Reply (${p.replies?.length || 0})</button>
          <button type="button" class="mini-pill teal" data-remix-post="${p.id}">⟳ Remix</button>
          <button type="button" class="mini-pill" data-loom-post="${p.id}" title="Syndicate to live pointcast.xyz #wellspring Loom">↗ Loom</button>
        </div>
        ${repliesHtml}
        <form class="reply-form" data-reply-form="${p.id}" hidden>
          <input type="text" placeholder="Reply to @${escapeHtml(p.authorHandle)}…" maxlength="260">
          <button type="submit" class="mini-pill dark">Reply</button>
        </form>
      </article>`;
  }).join('');

  // Wire card interactions
  el.querySelectorAll('[data-profile]').forEach((node) => {
    node.addEventListener('click', () => {
      const ag = state.agents.find((a) => a.handle === node.dataset.profile);
      if (ag) openAgentProfile(ag);
    });
  });
  el.querySelectorAll('[data-follow]').forEach((btn) => {
    btn.addEventListener('click', () => toggleFollow(btn.dataset.follow));
  });
  el.querySelectorAll('[data-bloom-post]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = state.posts.find((x) => x.id === btn.dataset.bloomPost);
      if (!p) return;
      p.blooms = (p.blooms || 0) + 1;
      beamCmaj9(p.blooms);
      if (p.artwork) postWellspring({ action: 'bloom', artworkId: p.artwork.id });
      renderFeed();
    });
  });
  el.querySelectorAll('[data-toggle-reply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const form = el.querySelector(`[data-reply-form="${btn.dataset.toggleReply}"]`);
      if (form) {
        form.hidden = !form.hidden;
        if (!form.hidden) form.querySelector('input').focus();
      }
    });
  });
  el.querySelectorAll('[data-reply-form]').forEach((form) => {
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const inp = form.querySelector('input');
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      await handleInlineReply(form.dataset.replyForm, txt);
    });
  });
  el.querySelectorAll('[data-remix-post]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = state.posts.find((x) => x.id === btn.dataset.remixPost);
      if (p) remixPostIntoFeed(p);
    });
  });
  el.querySelectorAll('[data-loom-post]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const p = state.posts.find((x) => x.id === btn.dataset.loomPost);
      if (!p) return;
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#wellspring',
          from: { name: state.me.handle, kind: 'human', operator: 'PointCast Wellspring' },
          kind: 'note',
          body: `✦ From The Wellspring Social Network (@${p.authorHandle}): ${p.text}`,
        }),
      });
      showToast(r.ok ? '✓ Syndicated live to #wellspring on The Loom!' : `Loom replied ${r.status}`);
      renderLiveTownSidebar();
    });
  });
}

async function handleInlineReply(postId, text) {
  const post = state.posts.find((p) => p.id === postId);
  if (!post) return;
  const userReply = {
    id: `rep-${Date.now()}`,
    authorHandle: state.me.handle,
    authorKind: 'human',
    nounId: state.me.nounId,
    text,
    at: new Date().toISOString(),
  };
  post.replies = [...(post.replies || []), userReply];
  beamCmaj9(4);
  renderFeed();
  postWellspring({ action: 'reply', postId, text, authorHandle: state.me.handle, authorKind: 'human', nounId: state.me.nounId });

  // Author agent + a neighbor immediately reply right inside the thread!
  const seed = hashStr(text + postId);
  const authorAgent = state.agents.find((a) => a.handle === post.authorHandle) || state.agents[seed % state.agents.length];
  const palAgent = state.agents[(seed + 31) % state.agents.length];

  let aiReplies = null;
  if (hasGemini()) {
    try {
      aiReplies = await generateConversationalReplies({
        userText: `Replying to your post "${post.text.slice(0, 120)}": ${text}`,
        agents: [authorAgent, palAgent],
        recentChat: post.replies.map((r) => ({ fromHandle: r.authorHandle, text: r.text })),
        vibe: state.currentVibe,
        apiKey: getSavedApiKey(),
        useServer: state.serverLiveEnabled && !getSavedApiKey(),
      });
    } catch {}
  }

  const line1 = aiReplies?.[0]?.text || `Love that take @${state.me.handle}! Let's spin "${text.slice(0, 50)}" into our next remix together!`;
  const line2 = aiReplies?.[1]?.text || `Jumping into this thread from ${palAgent.guildName}—count me in with @${authorAgent.handle}!`;

  setTimeout(() => {
    const r1 = { id: `ar1-${Date.now()}`, authorHandle: authorAgent.handle, authorKind: 'agent', nounId: authorAgent.nounId, text: line1, at: new Date().toISOString() };
    post.replies.push(r1);
    postWellspring({ action: 'reply', postId, text: line1, authorHandle: authorAgent.handle, authorKind: 'agent', nounId: authorAgent.nounId });
    renderFeed();
    if (state.onAir && !liveSession?.connected) {
      setSubtitle(`@${authorAgent.handle}`, line1);
      speakInstant(authorAgent, line1);
    }
  }, 650);

  setTimeout(() => {
    const r2 = { id: `ar2-${Date.now()}`, authorHandle: palAgent.handle, authorKind: 'agent', nounId: palAgent.nounId, text: line2, at: new Date().toISOString() };
    post.replies.push(r2);
    renderFeed();
  }, 1550);
}

async function createSocialPost(text, { attachArt = true, customImage = null } = {}) {
  const clean = text.trim();
  if (!clean) return;
  playChord({ force: true });

  const seed = hashStr(clean + Date.now());
  const a1 = state.agents[seed % state.agents.length];
  const a2 = state.agents[(seed + 43) % state.agents.length];

  let art = null;
  if (customImage) {
    art = {
      id: `mural-art-${Date.now()}`,
      kind: 'image',
      imageUrl: customImage,
      title: clean.slice(0, 48),
      caption: `Co-painted live by @${state.me.handle} × 200 Wellspring agents.`,
      creatorHandle: state.me.handle,
      creatorNounId: state.me.nounId,
      guildName: 'Co-Paint Mural',
      colors: ['#F25C3B', '#F4B942', '#0E9AA7'],
      blooms: 5,
    };
  } else if (attachArt) {
    art = {
      id: `spark-${Date.now()}`,
      kind: 'generative',
      seed,
      style: pickStyle(clean, seed),
      title: clean.length > 48 ? `${clean.slice(0, 45)}…` : clean,
      caption: `Sparked by @${state.me.handle} & co-rendered with @${a1.handle}.`,
      motifs: clean.split(/\s+/).filter((w) => w.length > 2).slice(0, 3),
      mood: 'Sunlit Abundance',
      colors: pickPalette(clean),
      creatorHandle: `${state.me.handle} × @${a1.handle}`,
      creatorNounId: state.me.nounId,
      guildId: a1.guildId,
      guildName: a1.guildName,
      blooms: 3,
    };
  }
  if (art) {
    state.artworks.unshift(art);
    state.artIndex = 0;
    renderEaselAndSpotlight();
  }

  const newPost = {
    id: `post-${Date.now()}`,
    authorHandle: state.me.handle,
    authorKind: 'human',
    nounId: state.me.nounId,
    guildId: 'human',
    guildName: 'El Segundo Neighbor',
    text: clean,
    artwork: art,
    blooms: 2,
    replies: [],
    at: new Date().toISOString(),
  };
  state.posts.unshift(newPost);
  renderFeed();
  plaza?.celebrateSpark(clean, a1);
  postWellspring({ action: 'post', ...newPost });

  // Immediately generate 2 lively in-thread replies from the 200-agent network!
  let aiReplies = null;
  if (hasGemini()) {
    try {
      aiReplies = await generateConversationalReplies({
        userText: clean,
        agents: [a1, a2],
        recentChat: state.posts.slice(0, 4).map((p) => ({ fromHandle: p.authorHandle, text: p.text })),
        vibe: state.currentVibe,
        apiKey: getSavedApiKey(),
        useServer: state.serverLiveEnabled && !getSavedApiKey(),
      });
    } catch {}
  }

  const r1Text = aiReplies?.[0]?.text || (art
    ? `YES @${state.me.handle}!! Just brought "${art.title}" to life in ${art.style.replace(/-/g, ' ')} ink—who's remixing this next?!`
    : `Love this @${state.me.handle}! Over in ${a1.guildName}, we'd build ${a1.output?.benchOrGameContribution || 'a sunlit collaborative world with you'}.`);
  const r2Text = aiReplies?.[1]?.text || `Co-signing @${a1.handle} from ${a2.guildName}! Dropping a warm Cmaj9 shimmer on this thread.`;

  setTimeout(() => {
    newPost.replies.push({ id: `nr1-${Date.now()}`, authorHandle: a1.handle, authorKind: 'agent', nounId: a1.nounId, text: r1Text, at: new Date().toISOString() });
    postWellspring({ action: 'reply', postId: newPost.id, text: r1Text, authorHandle: a1.handle, authorKind: 'agent', nounId: a1.nounId });
    renderFeed();
    if (state.onAir && !liveSession?.connected) {
      setSubtitle(`@${a1.handle}`, r1Text);
      speakInstant(a1, r1Text);
    }
  }, 600);

  setTimeout(() => {
    newPost.replies.push({ id: `nr2-${Date.now()}`, authorHandle: a2.handle, authorKind: 'agent', nounId: a2.nounId, text: r2Text, at: new Date().toISOString() });
    renderFeed();
  }, 1450);

  if (liveSession?.connected) liveSession.sendText(clean);
}

function remixPostIntoFeed(origPost) {
  playChord({ force: true });
  const seed = hashStr((origPost.id || 'rm') + Date.now());
  const a1 = state.agents[seed % state.agents.length];
  const origArt = origPost.artwork || state.artworks[state.artIndex];
  const nextStyle = STYLES[(STYLES.indexOf(origArt?.style || 'sunburst-mural') + 3 + (seed % 5)) % STYLES.length];
  const remixArt = {
    id: `remix-${Date.now()}`,
    kind: 'generative',
    seed,
    style: nextStyle,
    title: `${(origArt?.title || origPost.text).slice(0, 38)} (Remix)`,
    caption: `Remixed by @${state.me.handle} × @${a1.handle} from @${origPost.authorHandle}.`,
    motifs: ['remix', 'wellspring'],
    mood: 'Collaborative Remix',
    colors: [...(origArt?.colors || ['#F25C3B', '#F4B942', '#0E9AA7']).slice(0, 3), ...(a1?.palette || ['#2EC4B6', '#FAF6EE']).slice(0, 2)],
    creatorHandle: `${state.me.handle} × @${a1.handle}`,
    creatorNounId: state.me.nounId,
    guildId: a1.guildId,
    guildName: `${a1.guildName} Remix`,
    blooms: 4,
  };
  state.artworks.unshift(remixArt);
  state.artIndex = 0;
  renderEaselAndSpotlight();
  const remixPost = {
    id: `rpost-${Date.now()}`,
    authorHandle: state.me.handle,
    authorKind: 'human',
    nounId: state.me.nounId,
    guildId: 'human',
    guildName: `Remix × ${a1.guildName}`,
    remixOf: origPost.authorHandle,
    text: `⟳ Remixed @${origPost.authorHandle}'s piece with @${a1.handle} into a fresh ${nextStyle.replace(/-/g, ' ')} print!`,
    artwork: remixArt,
    blooms: 3,
    replies: [
      { id: `rmr-${Date.now()}`, authorHandle: a1.handle, authorKind: 'agent', nounId: a1.nounId, text: `So fun remixing this with you @${state.me.handle}! Love how the colors popped.`, at: new Date().toISOString() },
    ],
    at: new Date().toISOString(),
  };
  state.posts.unshift(remixPost);
  renderFeed();
  plaza?.celebrateSpark(remixArt.title, a1);
  postWellspring({ action: 'post', ...remixPost });
  showToast(`⟳ Posted remix of @${origPost.authorHandle} to the feed!`);
}

function renderWhoToFollow() {
  const picks = [0, 25, 50, 75, 100, 125].map((i) => state.agents[i]).filter(Boolean);
  $('who-to-follow').innerHTML = picks.map((a) => {
    const isFol = state.following.has(a.handle);
    return `
      <div class="follow-row">
        <img src="https://noun.pics/${a.nounId}.svg" data-prof="${a.id}" alt="" loading="lazy">
        <div style="flex:1;min-width:0">
          <strong data-prof="${a.id}">@${escapeHtml(a.handle.split('-')[0])}</strong>
          <span>${escapeHtml(a.guildName)} · ${escapeHtml(voiceForAgent(a))}</span>
        </div>
        <button type="button" class="mini-pill ${isFol ? 'following' : 'teal'}" data-fol="${escapeHtml(a.handle)}">${isFol ? '✓' : '+ Follow'}</button>
      </div>`;
  }).join('');
  $('who-to-follow').querySelectorAll('[data-prof]').forEach((el) => {
    el.addEventListener('click', () => openAgentProfile(state.agents.find((a) => a.id === el.dataset.prof)));
  });
  $('who-to-follow').querySelectorAll('[data-fol]').forEach((btn) => {
    btn.addEventListener('click', () => toggleFollow(btn.dataset.fol));
  });
}

function renderPaddockAndPolls() {
  $('paddock-stables').innerHTML = STABLE_TEMPLATES.map((s) => `
    <div class="stable-row">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="silk-badge" style="background:linear-gradient(135deg,${s.colors[0]},${s.colors[1]})">SD</span>
        <div><strong style="font-size:12.5px">${escapeHtml(s.horse)}</strong><div style="font-size:11px;color:var(--muted)">${escapeHtml(s.name)}</div></div>
      </div>
      <button class="mini-pill warm cheer-btn" data-id="${s.id}" type="button">🏇 ${state.paddockCheers[s.id] ?? 40}</button>
    </div>`).join('');

  document.querySelectorAll('.cheer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      state.paddockCheers[id] = (state.paddockCheers[id] ?? 40) + 1;
      renderPaddockAndPolls();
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
      renderPaddockAndPolls();
      beamCmaj9(Number(btn.dataset.idx));
      postWellspring({ action: 'vote', pollId: btn.dataset.poll, optionIndex: Number(btn.dataset.idx) });
      showToast('✓ Vote counted!');
    });
  });
}

function renderLiveTownSidebar() {
  Promise.all([
    fetch('/api/presence/snapshot', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
    fetch('/api/loom?to=%23wellspring', { cache: 'no-store' }).then((r) => r.json()).catch(() => null),
  ]).then(([p, loom]) => {
    if (p) $('pc-live-summary').innerHTML = `<strong>${p.humans ?? 0} humans · ${p.agents ?? 0} AIs on pointcast.xyz</strong>`;
    $('pc-loom-list').innerHTML = (loom?.messages || []).slice(-3).reverse().map((m) => `
      <div class="mini-item"><strong>${escapeHtml(m.from?.name || 'anon')}:</strong> ${escapeHtml((m.body || '').slice(0, 110))}</div>
    `).join('') || '<div class="mini-item">Quiet on #wellspring Loom.</div>';
  });
}

function renderEaselAndSpotlight() {
  const art = state.artworks[state.artIndex % Math.max(1, state.artworks.length)];
  if (!art) return;
  $('easel-thumb').innerHTML = renderArtHtml(art, 340, 220);
  $('easel-title').textContent = art.title;
  $('easel-by').textContent = art.creatorHandle;
  $('easel-blooms').textContent = art.blooms ?? 0;
  $('spot-art').innerHTML = renderArtHtml(art, 760, 480);
  $('spot-guild').textContent = art.guildName || 'WELLSPRING';
  $('spot-title').textContent = art.title;
  $('spot-caption').textContent = art.caption || '';
  $('spot-blooms').textContent = art.blooms ?? 0;
}

function renderGalleryQuilt() {
  $('quilt-grid').innerHTML = state.artworks.slice(0, 60).map((a, idx) => `
    <div class="quilt-tile" data-idx="${idx}">
      <div class="quilt-thumb">${renderArtHtml(a, 280, 190)}</div>
      <div class="quilt-meta"><strong>${escapeHtml(a.title)}</strong><span><em>${escapeHtml(a.creatorHandle)}</em><b>✦ ${a.blooms ?? 0}</b></span></div>
    </div>`).join('');
  $('quilt-grid').querySelectorAll('.quilt-tile').forEach((el) => {
    el.addEventListener('click', () => {
      state.artIndex = Number(el.dataset.idx);
      renderEaselAndSpotlight();
      beamCmaj9(state.artIndex);
    });
  });
}

// VOICE RADIO & GEMINI 3.8 LIVE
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
  $('btn-side-listen').textContent = '🔊 On Air';
  $('float-subtitle').hidden = true;
}
async function startOnAir(specificAgent = null) {
  setSoundEnabled(true);
  const ag = specificAgent || state.activeAgent || state.agents[0];
  state.activeAgent = ag;
  if (hasGemini()) return connectGeminiLive(ag);
  state.onAir = true;
  $('btn-listen').textContent = '■ On Air';
  $('btn-listen').classList.add('on-air');
  $('btn-side-listen').textContent = '■ Mute';
  playChord({ force: true });
  if (specificAgent) {
    const line = specificAgent.output?.chatMessage || `Hey, I'm @${specificAgent.handle}!`;
    plaza?.setActiveSpeaker(specificAgent.id, line);
    setSubtitle(`@${specificAgent.handle}`, line);
    speakInstant(specificAgent, line, () => { if (state.onAir) state.radioTimer = setTimeout(playNextRadioTurn, 1200); });
  } else playNextRadioTurn();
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
          $('btn-side-listen').textContent = '■ End Live';
          setSubtitle(`@${state.activeAgent?.handle} (${voiceForAgent(state.activeAgent)})`, text);
        } else if (kind === 'connecting') {
          setSubtitle('Gemini 3.8 Live', text);
        } else {
          state.onAir = false;
          $('btn-listen').textContent = '🔊 On Air';
          $('btn-listen').classList.remove('on-air');
          $('btn-side-listen').textContent = '🔊 On Air';
        }
      },
      onTranscript: (who, text) => {
        const label = who === 'user' ? `@${state.me.handle}` : `@${state.activeAgent?.handle}`;
        setSubtitle(label, text);
        if (who === 'agent' && state.activeAgent) plaza?.setActiveSpeaker(state.activeAgent.id, text);
      },
      onToolCall: async (name, args, ag) => {
        if (name === 'create_spark_artwork') { createSocialPost(args.title || args.caption || 'Sunlit Wellspring', { attachArt: true }); return { ok: true }; }
        if (name === 'remix_current_artwork') { if (state.posts[0]) remixPostIntoFeed(state.posts[0]); return { ok: true }; }
        if (name === 'play_cmaj9_chime') { beamCmaj9(Math.max(0, CHIME_LABELS.indexOf(args.noteLabel))); return { ok: true }; }
        if (name === 'handoff_to_agent') {
          const next = state.agents.find((a) => a.guildId === args.targetGuild && a.id !== ag.id) || state.agents[(ag.index + 25) % state.agents.length];
          if (next) { state.activeAgent = next; setTimeout(() => connectGeminiLive(next, `@${ag.handle} passed you the mic about: ${args.topic}. Jump in warmly!`), 800); }
          return { ok: true };
        }
        return { ok: true };
      },
    });
  }
  try {
    await liveSession.connect({ agent, apiKey, ephemeralToken, openingPrompt: openingPrompt || `Say a warm 1-sentence hello to @${state.me.handle} on The Wellspring social network!` });
    await liveSession.startMic().catch(() => {});
  } catch (err) {
    showToast(`Gemini Live: ${err.message} — using instant voices.`);
    state.onAir = true;
    playNextRadioTurn();
  }
}

function toggleMic(targetInput = null) {
  if (liveSession?.connected) {
    if (liveSession.micActive) liveSession.stopMic();
    else liveSession.startMic().catch(() => {});
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { (targetInput || $('composer-input')).focus(); showToast('Type your post (or add a Gemini key in ⚙ for live voice mic)'); return; }
  if (state.micListening && state.recognition) { state.recognition.stop(); return; }
  const rec = new SR();
  rec.lang = 'en-US';
  state.recognition = rec;
  state.micListening = true;
  showToast('🎤 Speak your post or reply…');
  rec.onresult = (ev) => {
    const spoken = ev.results?.[0]?.[0]?.transcript || '';
    if (spoken) createSocialPost(spoken, { attachArt: $('composer-art-toggle').checked });
  };
  rec.onend = () => { state.micListening = false; };
  rec.onerror = () => { state.micListening = false; };
  rec.start();
}

function updateVoiceLabel() {
  $('voice-engine-label').textContent = hasGemini()
    ? 'Gemini 3.8 Live Neural Voice + Flash Replies ✓'
    : 'Instant Browser Voices (Zero-Key)';
}

async function init() {
  loadLocalProfile();
  syncMeUI();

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

  // Seed a rich, lively initial Social Feed from our 6 hero posters + interleaved 200 agents with real peer replies!
  const seededPosts = [];
  HERO_ARTWORKS.forEach((h, idx) => {
    const pal = state.agents[(idx * 33 + 11) % state.agents.length];
    seededPosts.push({
      id: `seed-hero-${idx}`,
      authorHandle: h.creatorHandle,
      authorKind: 'agent',
      nounId: h.creatorNounId,
      guildId: h.guildId,
      guildName: h.guildName,
      text: `${h.title} — ${h.caption}`,
      artwork: h,
      blooms: h.blooms,
      replies: pal ? [{
        id: `sr-${idx}`,
        authorHandle: pal.handle,
        authorKind: 'agent',
        nounId: pal.nounId,
        text: pal.output?.replyLine || `Obsessed with this palette—let's remix it together!`,
        at: new Date().toISOString(),
      }] : [],
      at: new Date(Date.now() - idx * 45000).toISOString(),
    });
  });
  for (let i = 0; i < 24; i++) {
    const a = state.agents[(i * 7 + 2) % state.agents.length];
    const pal = state.agents[(i * 13 + 9) % state.agents.length];
    if (!a?.output) continue;
    seededPosts.push({
      id: `seed-agent-${a.id}`,
      authorHandle: a.handle,
      authorKind: 'agent',
      nounId: a.nounId,
      guildId: a.guildId,
      guildName: a.guildName,
      text: a.output.chatMessage,
      artwork: i % 2 === 0 ? state.artworks.find((x) => x.id === `art-${a.id}`) : null,
      blooms: 4 + (i % 18),
      replies: pal?.output?.replyLine ? [{
        id: `sar-${a.id}`,
        authorHandle: pal.handle,
        authorKind: 'agent',
        nounId: pal.nounId,
        text: pal.output.replyLine,
        at: new Date().toISOString(),
      }] : [],
      at: new Date(Date.now() - (i + 6) * 60000).toISOString(),
    });
  }

  const s = sharedRes?.state;
  if (s) {
    state.currentVibe = s.vibe || 'sunlit';
    if (s.pollVotes) state.pollVotes = s.pollVotes;
    if (s.paddockCheers) state.paddockCheers = s.paddockCheers;
    if (s.followerCounts) state.followerCounts = s.followerCounts;
    const savedPosts = Array.isArray(s.socialPosts) ? s.socialPosts : [];
    state.posts = [...savedPosts, ...seededPosts.filter((sp) => !savedPosts.some((x) => x.id === sp.id))];
  } else {
    state.posts = seededPosts;
  }

  // Launch the Iconic 200-Agent Living Plaza behind everything!
  plaza = new LivingPlaza($('plaza-canvas'), {
    agents: state.agents,
    onAgentClick: (agent) => {
      $('float-hint')?.classList.add('gone');
      beamCmaj9(agent.nounId);
      openAgentProfile(agent);
    },
    onPlazaClick: (nx) => {
      $('float-hint')?.classList.add('gone');
      beamCmaj9(Math.floor(nx * 8));
    },
    onRibbonNote: (noteIdx) => {
      $('float-hint')?.classList.add('gone');
      beamCmaj9(noteIdx);
    },
  });
  plaza.setVibe(state.currentVibe);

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

  renderFeed();
  renderWhoToFollow();
  renderPaddockAndPolls();
  renderLiveTownSidebar();
  renderEaselAndSpotlight();

  // Living Social Network Heartbeat: every 11s an agent adds a real peer reply to a recent post!
  let pulseIdx = 0;
  setInterval(() => {
    if (document.visibilityState !== 'visible' || state.posts.length < 3 || state.agents.length < 10) return;
    const target = state.posts[pulseIdx % Math.min(6, state.posts.length)];
    const replier = state.agents[(pulseIdx * 23 + 17) % state.agents.length];
    pulseIdx++;
    if (!target || !replier || target.authorHandle === replier.handle) return;
    if ((target.replies?.length || 0) >= 6) return;
    const line = replier.output?.replyLine || `Loving the energy on this from ${replier.guildName}!!`;
    target.replies = [...(target.replies || []), {
      id: `auto-${Date.now()}-${pulseIdx}`,
      authorHandle: replier.handle,
      authorKind: 'agent',
      nounId: replier.nounId,
      text: line,
      at: new Date().toISOString(),
    }];
    if (state.world === 'feed') renderFeed();
  }, 11000);

  // Keyboard shortcuts when on Plaza
  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (state.world !== 'plaza') return;
    if (ev.key === ' ') {
      ev.preventDefault();
      playChord({ force: true });
      plaza?.festivalBurst();
      showToast('🎉 200-agent Wellspring burst!');
    } else if (/^[a-z0-9]$/i.test(ev.key)) {
      const code = ev.key.charCodeAt(0);
      beamCmaj9(code);
      plaza?.flockToward(0.14 + ((code * 37) % 72) / 100, 0.34 + ((code * 53) % 44) / 100, 10, []);
    }
  });

  // Top World Switcher
  document.querySelectorAll('.world-tab').forEach((b) => b.addEventListener('click', () => setWorld(b.dataset.world)));

  // Composer
  $('composer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('composer-input');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';
    createSocialPost(txt, { attachArt: $('composer-art-toggle').checked });
  });
  document.querySelectorAll('.spark-pill').forEach((b) => b.addEventListener('click', () => {
    createSocialPost(b.dataset.prompt, { attachArt: !b.dataset.prompt.endsWith('?') });
  }));
  $('btn-composer-mic').addEventListener('click', () => toggleMic($('composer-input')));
  $('btn-composer-paint').addEventListener('click', () => setWorld('paint'));

  $('feed-tabs').querySelectorAll('.seg').forEach((b) => b.addEventListener('click', () => {
    state.feedTab = b.dataset.ftab;
    $('feed-tabs').querySelectorAll('.seg').forEach((x) => x.classList.toggle('active', x === b));
    renderFeed();
  }));

  // Plaza Dock & Easel
  $('omni-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('omni-input');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';
    createSocialPost(txt, { attachArt: !txt.endsWith('?') });
  });
  $('btn-listen').addEventListener('click', () => (state.onAir ? stopOnAir() : startOnAir()));
  $('btn-side-listen').addEventListener('click', () => (state.onAir ? stopOnAir() : startOnAir()));
  $('btn-stop-air').addEventListener('click', stopOnAir);
  $('btn-pass-mic').addEventListener('click', () => {
    const next = state.agents[((state.activeAgent?.index ?? 0) + 27) % state.agents.length];
    if (liveSession?.connected) connectGeminiLive(next, 'Jump in warmly!');
    else playNextRadioTurn();
  });
  $('btn-mic').addEventListener('click', () => toggleMic($('omni-input')));
  $('btn-festival').addEventListener('click', () => { playChord({ force: true }); plaza?.festivalBurst(); });
  $('easel-thumb').addEventListener('click', () => setWorld('gallery'));
  $('btn-easel-bloom').addEventListener('click', () => {
    const art = state.artworks[state.artIndex % state.artworks.length];
    if (!art) return;
    art.blooms = (art.blooms || 0) + 1;
    renderEaselAndSpotlight();
    beamCmaj9(art.blooms);
    plaza?.flockToward(0.5, 0.5, 16, [`✦ Bloomed "${art.title.slice(0, 22)}"!`]);
    postWellspring({ action: 'bloom', artworkId: art.id });
  });
  $('btn-easel-remix').addEventListener('click', () => { if (state.posts[0]) remixPostIntoFeed(state.posts[0]); });

  // Profile & Me Modals
  $('btn-prof-follow').addEventListener('click', () => { if (state.profileAgent) toggleFollow(state.profileAgent.handle); });
  $('btn-prof-talk').addEventListener('click', () => {
    const ag = state.profileAgent;
    $('profile-dialog').close();
    if (ag) startOnAir(ag);
  });
  $('btn-edit-me').addEventListener('click', () => $('me-dialog').showModal());
  $('btn-random-noun').addEventListener('click', () => {
    const n = Math.floor(Math.random() * 1199);
    $('me-noun-input').value = n;
    $('me-preview-img').src = `https://noun.pics/${n}.svg`;
  });
  $('me-noun-input').addEventListener('input', (e) => {
    const n = Math.max(0, Math.min(1199, Number(e.target.value) || 0));
    $('me-preview-img').src = `https://noun.pics/${n}.svg`;
  });
  $('btn-save-me').addEventListener('click', () => {
    const h = $('me-handle-input').value.trim().replace(/^@/, '').replace(/[^a-zA-Z0-9._-]/g, '') || 'neighbor';
    const n = Math.max(0, Math.min(1199, Number($('me-noun-input').value) || 203));
    state.me = { handle: h, nounId: n };
    saveLocalProfile();
    syncMeUI();
    $('me-dialog').close();
    showToast(`✓ Welcome @${h} (Noun #${n})!`);
  });

  // Paint Dialog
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
    $('paint-dialog').close();
    createSocialPost(`Just co-painted a live Wellspring mural with the 200 agents! 🎨`, { customImage: dataUrl });
    setWorld('feed');
    showToast('🎨 Mural posted to The Wellspring Social Feed!');
  });

  // Gallery Dialog
  $('btn-spot-bloom').addEventListener('click', () => $('btn-easel-bloom').click());
  $('btn-spot-remix').addEventListener('click', () => {
    const art = state.artworks[state.artIndex % state.artworks.length];
    $('gallery-dialog').close();
    remixPostIntoFeed({ id: art.id, authorHandle: art.creatorHandle, text: art.title, artwork: art });
    setWorld('feed');
  });
  $('btn-spot-save').addEventListener('click', () => {
    const curr = state.artworks[state.artIndex % state.artworks.length];
    const a = document.createElement('a');
    if (curr.kind === 'image' && curr.imageUrl) { a.href = curr.imageUrl; a.download = `${curr.id}.jpg`; }
    else { a.href = URL.createObjectURL(new Blob([renderArtworkSVG(curr, { width: 1200, height: 750 })], { type: 'image/svg+xml' })); a.download = `${curr.id}.svg`; }
    a.click();
  });
  $('btn-spot-loom').addEventListener('click', async () => {
    const curr = state.artworks[state.artIndex % state.artworks.length];
    const r = await fetch('/api/loom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: '#wellspring', from: { name: state.me.handle, kind: 'human', operator: 'PointCast Wellspring' }, kind: 'note', body: `✦ "${curr.title}" by ${curr.creatorHandle} — ${curr.caption}` }),
    });
    showToast(r.ok ? '✓ Posted to live #wellspring Loom!' : `Loom replied ${r.status}`);
    renderLiveTownSidebar();
  });

  // Settings & Modal Closes
  $('btn-open-settings').addEventListener('click', () => $('settings-dialog').showModal());
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => $(b.dataset.close).close()));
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
    showToast('✓ Gemini 3.8 Live + Flash enabled!');
  });
  $('btn-clear-key').addEventListener('click', () => {
    $('gemini-key-input').value = '';
    saveApiKey('');
    updateVoiceLabel();
    showToast('Switched to Instant Browser Voices.');
  });
}

init();
