import {
  connectPinned,
  keyFromSeed,
  makeNet,
  newSeedHex,
  signAndSend,
  cleanText,
  cleanBlock,
  shortAddr,
  utc,
} from '../chain/apps/chain-kit.js';
import { hashFile, hashText, stampHash } from '../chain/apps/notary.js';
import {
  generateTezosIdentity,
  restoreTezosIdentity,
  signPayload,
  buildTezosReceipt,
  sha256Hex,
  shortTz,
} from '../nouns-money/table/js/tezos-crypto.js';
import { LocalMesh, randomRoomCode } from '../nouns-money/table/js/mesh.js';
import { renderQRSvg } from '../nouns-money/table/js/qr.js';

const DEVNET_API = 'https://pointcast-devnet.mhoydich.workers.dev';
const DEVNET_GENESIS = 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280';
const NEIGHBORS_CHANNEL = 'NEIGHBORS';
const ID_STORAGE_KEY = 'pointcast_people_identity_v1';
const SEED_STORAGE_KEY = 'pointcast_people_chain_seed_v1';
const BOARD_CACHE_KEY = 'pointcast_people_board_cache_v1';

const $ = (id) => document.getElementById(id);

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function downloadBlob(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function setStatus(node, text, state = '') {
  node.textContent = text;
  node.className = 'status' + (state ? ' ' + state : '');
}

// ============================================================================
// Device Identity (Tezos Ed25519 + PointCast Chain Seed — stays on device)
// ============================================================================

let identity = null;
let chainKey = null;

async function ensureIdentity() {
  try {
    const saved = localStorage.getItem(ID_STORAGE_KEY);
    if (saved) identity = await restoreTezosIdentity(JSON.parse(saved));
  } catch {
    identity = null;
  }
  if (!identity) {
    identity = await generateTezosIdentity('Neighbor');
    try {
      localStorage.setItem(ID_STORAGE_KEY, JSON.stringify(identity.serialized));
    } catch { /* private browsing */ }
  }
  $('user-handle').value = identity.handle || 'Neighbor';
  $('id-tz1').textContent = shortTz(identity.tz1);
  $('id-tz1').title = identity.tz1;
}

async function getChainKey() {
  if (chainKey) return chainKey;
  let seed = '';
  try {
    seed = localStorage.getItem(SEED_STORAGE_KEY) || '';
  } catch { /* ignore */ }
  if (!/^[0-9a-f]{64}$/.test(seed)) {
    seed = newSeedHex();
    try {
      localStorage.setItem(SEED_STORAGE_KEY, seed);
    } catch { /* ignore */ }
  }
  chainKey = await keyFromSeed(seed);
  return chainKey;
}

$('save-handle').onclick = () => {
  if (!identity) return;
  const next = cleanText($('user-handle').value, 28) || 'Neighbor';
  identity.handle = next;
  if (identity.serialized) {
    identity.serialized.handle = next;
    try {
      localStorage.setItem(ID_STORAGE_KEY, JSON.stringify(identity.serialized));
    } catch { /* ignore */ }
  }
  if (mesh) {
    mesh.identity.handle = next;
    mesh.broadcast('mesh:meta', mesh.getMeta());
    renderPeers();
  }
  $('save-handle').textContent = 'Saved ✓';
  setTimeout(() => { $('save-handle').textContent = 'Save'; }, 1400);
};

// ============================================================================
// Tab Routing (preserves #hash & ?room=CODE)
// ============================================================================

const VALID_TABS = ['proof', 'club', 'board', 'pass', 'page'];
let activeTab = 'proof';
let boardLoaded = false;

function activateTab(tab, updateHash = true) {
  if (!VALID_TABS.includes(tab)) tab = 'proof';
  activeTab = tab;
  document.querySelectorAll('.tab').forEach((btn) => {
    const on = btn.dataset.tab === tab;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  VALID_TABS.forEach((id) => {
    $('panel-' + id).classList.toggle('hidden', id !== tab);
  });
  if (updateHash) {
    const url = new URL(location.href);
    url.hash = tab;
    history.replaceState(null, '', url.toString());
  }
  if (tab === 'club') initClubIfNeeded();
  if (tab === 'board' && !boardLoaded) loadBoardFeed();
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.onclick = () => activateTab(btn.dataset.tab);
});

// ============================================================================
// 1. SAVE PROOF (Private SHA-256 + Real PointCast Devnet-2 Notary Stamp)
// ============================================================================

let currentProof = null;
let selectedProofFile = null;

const dropzone = $('proof-dropzone');
const fileInput = $('proof-file');

function setSelectedFile(f) {
  selectedProofFile = f || null;
  $('proof-file-name').textContent = f ? `${f.name} (${f.size.toLocaleString()} bytes)` : 'Drop any file here, or click to choose';
  if (f && !$('proof-label').value.trim()) {
    $('proof-label').value = f.name.slice(0, 60);
  }
}

fileInput.onchange = () => setSelectedFile(fileInput.files?.[0]);
dropzone.ondragover = (e) => { e.preventDefault(); dropzone.classList.add('drag'); };
dropzone.ondragleave = () => dropzone.classList.remove('drag');
dropzone.ondrop = (e) => {
  e.preventDefault();
  dropzone.classList.remove('drag');
  if (e.dataTransfer?.files?.[0]) setSelectedFile(e.dataTransfer.files[0]);
};

function buildProofHtml(proof) {
  const stampedBlock = proof.receipt
    ? `<p><strong>PointCast Chain Stamp:</strong> Block #${proof.receipt.stamp.height} · Tx <code>${esc(proof.receipt.stamp.tx)}</code></p>`
    : '<p><strong>Mode:</strong> Local client-side Proof Card (not stamped on chain yet)</p>';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Proof Card — ${esc(proof.name)}</title></head><body style="font-family:system-ui,sans-serif;background:#f6f2e8;color:#16221c;max-width:620px;margin:40px auto;padding:24px;border:2px solid #16221c;border-radius:10px;"><p style="font-size:11px;letter-spacing:.1em;font-weight:700;color:#184b37;margin:0 0 8px;">POINTCAST PEOPLE’S WEB · PROOF CARD</p><h1 style="font-family:Georgia,serif;margin:0 0 12px;">${esc(proof.name)}</h1><p><strong>Created:</strong> ${esc(proof.created)}</p><p><strong>Size:</strong> ${proof.bytes.toLocaleString()} bytes (original file never uploaded)</p><p><strong>SHA-256:</strong><br><code style="word-break:break-all;background:#fff;padding:6px 8px;display:block;border:1px solid #d6cfc0;margin-top:4px;">${esc(proof.sha256)}</code></p>${stampedBlock}<p style="font-size:12px;color:#556159;margin-top:20px;">Keep this card with your original file. Re-hash the original file anywhere to confirm an exact byte-for-byte match.</p></body></html>`;
}

function renderProofCard() {
  if (!currentProof) return;
  const p = currentProof;
  const box = $('proof-card-box');
  const stamped = Boolean(p.receipt);
  box.innerHTML = `
    <div class="row-between">
      <div class="card-kicker">PROOF CARD</div>
      <span class="proof-badge ${stamped ? 'stamped' : ''}">${stamped ? 'STAMPED · BLOCK ' + p.receipt.stamp.height : 'HASHED ON DEVICE'}</span>
    </div>
    <strong style="font-family:var(--serif);font-size:20px;">${esc(p.name)}</strong>
    <div class="proof-meta">
      <div><strong>Time:</strong> ${esc(p.created)}</div>
      <div><strong>Size:</strong> ${p.bytes.toLocaleString()} bytes · File never left your device</div>
      ${p.note ? `<div><strong>Note:</strong> ${esc(p.note)}</div>` : ''}
      ${stamped ? `<div><strong>Chain block:</strong> <a href="/chain/verify-a-block/#b=${p.receipt.stamp.height}">Verify block #${p.receipt.stamp.height} ↗</a></div>` : ''}
    </div>
    <div class="hash-strip mono">sha256:${esc(p.sha256)}</div>
    <div class="btn-row">
      <button type="button" class="btn-secondary" id="dl-proof-html">Download Proof Card (.html) ↓</button>
      <button type="button" class="btn-ghost" id="dl-proof-json">Download Receipt (.json) ↓</button>
    </div>
  `;
  $('dl-proof-html').onclick = () => downloadBlob('proof-card-' + p.sha256.slice(0, 10) + '.html', buildProofHtml(p), 'text/html');
  $('dl-proof-json').onclick = () => downloadBlob('proof-receipt-' + p.sha256.slice(0, 10) + '.json', JSON.stringify(p.receipt || p, null, 2), 'application/json');
}

$('proof-hash-btn').onclick = async () => {
  try {
    const label = cleanText($('proof-label').value, 60);
    const noteText = $('proof-text').value;
    let res;
    let name;
    let note = '';
    if (selectedProofFile) {
      res = await hashFile(selectedProofFile);
      name = label || selectedProofFile.name.slice(0, 60);
      note = cleanText(noteText, 140);
    } else if (noteText.trim()) {
      res = await hashText(noteText);
      name = label || 'Written Note';
      note = cleanText(noteText, 140);
    } else {
      setStatus($('proof-status'), 'Drop a file or type a note first.', 'bad');
      return;
    }
    currentProof = {
      name,
      note,
      sha256: res.sha256,
      bytes: res.bytes,
      created: utc(Date.now()),
      receipt: null,
    };
    $('verify-hash-input').value = res.sha256;
    $('proof-stamp-btn').disabled = false;
    renderProofCard();
    setStatus($('proof-status'), 'Proof Card ready. Download it now or stamp its hash on PointCast Chain.', 'good');
  } catch (e) {
    setStatus($('proof-status'), e.message || 'Could not hash that file.', 'bad');
  }
};

$('proof-stamp-btn').onclick = async () => {
  if (!currentProof) return;
  const btn = $('proof-stamp-btn');
  btn.disabled = true;
  setStatus($('proof-status'), 'Connecting to PointCast Chain…');
  try {
    const key = await getChainKey();
    const chain = await connectPinned(DEVNET_API, { pinned: DEVNET_GENESIS });
    const net = makeNet(DEVNET_API);
    const stamped = await stampHash({
      chain,
      net,
      key,
      sha256: currentProof.sha256,
      bytes: currentProof.bytes,
      name: currentProof.name,
      note: currentProof.note,
      onStage: (s) => setStatus($('proof-status'), 'Sealing on PointCast Chain (' + s + ')…'),
    });
    currentProof.receipt = stamped.receipt;
    renderProofCard();
    setStatus($('proof-status'), `Stamped in block #${stamped.height}! Download your receipt to keep.`, 'good');
  } catch (e) {
    setStatus($('proof-status'), 'Could not reach PointCast Chain right now (' + (e.message || 'offline') + '). Your local Proof Card still works offline.', 'bad');
  } finally {
    btn.disabled = false;
  }
};

$('verify-file-input').onchange = async function () {
  const f = this.files?.[0];
  if (!f) return;
  const want = $('verify-hash-input').value.trim().toLowerCase().replace(/^sha-?256[:= ]\s*/, '');
  if (!/^[0-9a-f]{64}$/.test(want)) {
    setStatus($('verify-status'), 'Paste a valid 64-character SHA-256 hash first.', 'bad');
    return;
  }
  try {
    const got = await hashFile(f);
    if (got.sha256 === want) {
      setStatus($('verify-status'), `Exact match! "${f.name}" matches the Proof Card byte for byte.`, 'good');
    } else {
      setStatus($('verify-status'), `No match. "${f.name}" hashes to ${got.sha256.slice(0, 16)}… instead of ${want.slice(0, 16)}…`, 'bad');
    }
  } catch (e) {
    setStatus($('verify-status'), e.message || 'Could not read file.', 'bad');
  }
};

// ============================================================================
// 2. LOCAL CLUB QR ROOM (Live Phone-to-Phone Mesh + Open-Play Queue + Vote)
// ============================================================================

let mesh = null;
const clubState = {
  onCourt: ['Court Open'],
  queue: [],
  polls: [
    { id: 'v1', label: 'One more game to 11', votes: 0 },
    { id: 'v2', label: 'Mix partners next round', votes: 0 },
    { id: 'v3', label: 'Coffee or tacos after', votes: 0 },
  ],
};

function getRequestedRoom() {
  const q = new URLSearchParams(location.search).get('room');
  return q ? q.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 14) : '';
}

function renderClubQr() {
  if (!mesh) return;
  const url = new URL(location.href);
  url.searchParams.set('room', mesh.roomCode);
  url.hash = 'club';
  $('club-qr').innerHTML = renderQRSvg(url.toString(), { fg: '#16221c', bg: '#f6f2e8', quiet: 3, pixelSize: 196 });
  $('club-room-input').value = mesh.roomCode;
  $('club-copy-link').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.toString());
      $('club-copy-link').textContent = 'Invite Link Copied ✓';
      setTimeout(() => { $('club-copy-link').textContent = 'Copy Invite Link'; }, 1600);
    } catch {
      window.prompt('Copy invite link:', url.toString());
    }
  };
}

function renderPeers() {
  if (!mesh) return;
  const members = mesh.getAllMembersIncludingSelf();
  $('club-peer-count').textContent = String(members.length);
  $('club-peers').innerHTML = members
    .map((m) => `<span class="peer-chip">${esc(m.handle || 'Neighbor')}${m.isSelf ? ' (you)' : ''}</span>`)
    .join('');
}

function renderClub() {
  const playing = clubState.onCourt.filter(Boolean);
  $('club-on-court').innerHTML = `
    <div class="label">CURRENTLY UP</div>
    <div class="names">${playing.length ? playing.map(esc).join(' · ') : 'Waiting for players'}</div>
  `;
  $('club-queue-list').innerHTML = clubState.queue.length
    ? clubState.queue
        .map((name, i) => `
          <div class="queue-row">
            <span><strong class="mono muted">#${i + 1}</strong> ${esc(name)}</span>
            ${i < 4 ? '<span class="queue-next">Next 4</span>' : ''}
          </div>
        `)
        .join('')
    : '<div class="small muted">Rack is empty — add names below.</div>';

  $('club-polls').innerHTML = clubState.polls
    .map((p) => `
      <button type="button" class="poll-btn" data-poll-id="${esc(p.id)}">
        <span>${esc(p.label)}</span>
        <span class="poll-count">${p.votes}</span>
      </button>
    `)
    .join('');
  $('club-polls').querySelectorAll('[data-poll-id]').forEach((btn) => {
    btn.onclick = () => {
      const item = clubState.polls.find((x) => x.id === btn.dataset.pollId);
      if (!item) return;
      item.votes += 1;
      broadcastClubState();
      renderClub();
    };
  });
}

function broadcastClubState() {
  if (!mesh) return;
  mesh.broadcast('club:state', {
    onCourt: clubState.onCourt,
    queue: clubState.queue,
    polls: clubState.polls,
    ts: Date.now(),
  });
}

function initClubIfNeeded() {
  if (mesh || !identity) return;
  const room = getRequestedRoom() || randomRoomCode();
  mesh = new LocalMesh({ identity, roomCode: room });
  if (!clubState.queue.length && clubState.onCourt[0] === 'Court Open') {
    clubState.queue = [identity.handle || 'Neighbor'];
  }
  mesh.addEventListener('status', (e) => {
    const st = e.detail;
    const badge = $('club-status-badge');
    if (st.wsConnected || st.peerCount > 0) {
      badge.textContent = st.peerCount > 0 ? `Live · ${st.peerCount + 1} phones` : 'Room Live';
      badge.className = 'badge live';
    } else {
      badge.textContent = 'Local Tab Mode';
      badge.className = 'badge';
    }
  });
  mesh.addEventListener('peers', () => {
    renderPeers();
    broadcastClubState();
  });
  mesh.addEventListener('message', (e) => {
    const env = e.detail;
    if (env?.topic === 'club:state' && env.payload) {
      if (Array.isArray(env.payload.onCourt)) clubState.onCourt = env.payload.onCourt.slice(0, 8);
      if (Array.isArray(env.payload.queue)) clubState.queue = env.payload.queue.slice(0, 40);
      if (Array.isArray(env.payload.polls)) clubState.polls = env.payload.polls.slice(0, 12);
      renderClub();
    }
  });
  mesh.connect(room);
  renderClubQr();
  renderPeers();
  renderClub();
}

$('club-join-btn').onclick = () => {
  initClubIfNeeded();
  const code = $('club-room-input').value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 14);
  if (!code || !mesh) return;
  mesh.connect(code);
  renderClubQr();
  renderPeers();
};

$('club-new-btn').onclick = () => {
  initClubIfNeeded();
  const code = randomRoomCode();
  mesh.connect(code);
  renderClubQr();
  renderPeers();
};

$('club-add-form').onsubmit = (e) => {
  e.preventDefault();
  initClubIfNeeded();
  const name = cleanText($('club-player-input').value, 28);
  if (!name) return;
  clubState.queue.push(name);
  $('club-player-input').value = '';
  broadcastClubState();
  renderClub();
};

$('club-rotate-btn').onclick = () => {
  initClubIfNeeded();
  const next = clubState.queue.splice(0, 4);
  if (!next.length) return;
  const prev = clubState.onCourt.filter((n) => n && n !== 'Court Open');
  clubState.queue.push(...prev);
  clubState.onCourt = next;
  broadcastClubState();
  renderClub();
};

$('club-poll-form').onsubmit = (e) => {
  e.preventDefault();
  initClubIfNeeded();
  const label = cleanText($('club-poll-input').value, 64);
  if (!label) return;
  clubState.polls.push({ id: 'v_' + Date.now().toString(36), label, votes: 1 });
  $('club-poll-input').value = '';
  broadcastClubState();
  renderClub();
};

$('club-export-btn').onclick = async () => {
  initClubIfNeeded();
  const payload = {
    schema: 'pointcast.club-session/v1',
    roomCode: mesh.roomCode,
    onCourt: clubState.onCourt,
    queue: clubState.queue,
    polls: clubState.polls,
    members: mesh.getAllMembersIncludingSelf().map((m) => ({ handle: m.handle, tz1: m.tz1 })),
  };
  const sig = await signPayload(identity, payload);
  const receipt = await buildTezosReceipt({
    kind: 'club-session',
    title: `Local Club Session (${mesh.roomCode})`,
    roomCode: mesh.roomCode,
    artifactData: payload,
    witnesses: [{ tz1: sig.tz1, edpk: sig.edpk, edsig: sig.edsig, handle: identity.handle }],
  });
  downloadBlob(`club-session-${mesh.roomCode.toLowerCase()}.json`, JSON.stringify(receipt, null, 2), 'application/json');
};

// ============================================================================
// 3. NEIGHBOR BOARD (PointCast Chain channel NEIGHBORS + local fallback)
// ============================================================================

const BOARD_CATEGORIES = ['All', 'Courts', 'Free Stuff', 'Neighbors', 'Local Event'];
let activeBoardFilter = 'All';
let boardPosts = [];

function loadCachedPosts() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOARD_CACHE_KEY) || '[]');
    if (Array.isArray(raw)) return raw;
  } catch { /* ignore */ }
  return [];
}

function saveCachedPosts(list) {
  try {
    localStorage.setItem(BOARD_CACHE_KEY, JSON.stringify(list.slice(0, 40)));
  } catch { /* ignore */ }
}

function parseNeighborBody(body) {
  const lines = String(body || '').split('\n');
  let cat = 'Neighbors';
  let place = '';
  let author = '';
  let start = 0;
  for (let i = 0; i < Math.min(4, lines.length); i++) {
    if (lines[i].startsWith('category:')) { cat = cleanText(lines[i].slice(9), 24) || cat; start = i + 1; }
    else if (lines[i].startsWith('place:')) { place = cleanText(lines[i].slice(6), 40); start = i + 1; }
    else if (lines[i].startsWith('author:')) { author = cleanText(lines[i].slice(7), 28); start = i + 1; }
    else break;
  }
  const msg = cleanBlock(lines.slice(start).join('\n'), 280);
  return { cat, place, author, msg };
}

function renderBoardFilters() {
  $('board-filters').innerHTML = BOARD_CATEGORIES.map(
    (c) => `<button type="button" class="filter-pill ${activeBoardFilter === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join('');
  $('board-filters').querySelectorAll('[data-cat]').forEach((b) => {
    b.onclick = () => {
      activeBoardFilter = b.dataset.cat;
      renderBoardFilters();
      renderBoardList();
    };
  });
}

function renderBoardList() {
  const list = activeBoardFilter === 'All' ? boardPosts : boardPosts.filter((p) => p.cat === activeBoardFilter);
  if (!list.length) {
    $('board-list').innerHTML = '<div class="card muted">No notes in this category yet. Be the first neighbor to post on the left.</div>';
    return;
  }
  $('board-list').innerHTML = list
    .map(
      (p) => `
      <article class="post-card">
        <div class="post-top">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="post-cat">${esc(p.cat)}</span>
            <strong>${esc(p.author || 'Neighbor')}</strong>
            ${p.place ? `<span class="muted">· ${esc(p.place)}</span>` : ''}
          </div>
          <span class="post-source">${p.height ? `Chain block #${p.height}` : 'Saved locally'}</span>
        </div>
        <p class="post-body">${esc(p.msg)}</p>
        <div class="post-foot">
          <span>${esc(p.time || '')}</span>
          ${p.sender ? `<span class="mono">${esc(shortAddr(p.sender))}</span>` : ''}
        </div>
      </article>
    `
    )
    .join('');
}

async function loadBoardFeed() {
  boardLoaded = true;
  renderBoardFilters();
  const cached = loadCachedPosts();
  if (cached.length) {
    boardPosts = cached;
    renderBoardList();
  }
  try {
    const net = makeNet(DEVNET_API);
    const page = await net.get('/feed?limit=80');
    const chainPosts = [];
    for (const b of Array.isArray(page?.blocks) ? page.blocks : []) {
      for (const tx of Array.isArray(b?.txs) ? b.txs : []) {
        if (tx?.kind === 'publish_block' && tx?.payload?.channel === NEIGHBORS_CHANNEL) {
          const parsed = parseNeighborBody(tx.payload.body);
          if (parsed.msg) {
            chainPosts.push({
              id: tx.hash,
              ...parsed,
              height: b.height,
              sender: tx.sender,
              time: utc(b.timestamp),
            });
          }
        }
      }
    }
    // Merge chain posts with any local-only posts
    const seen = new Set(chainPosts.map((p) => p.msg + '|' + p.author));
    const localOnly = cached.filter((p) => !p.height && !seen.has(p.msg + '|' + p.author));
    boardPosts = [...localOnly, ...chainPosts];
    renderBoardList();
  } catch {
    if (!boardPosts.length) {
      $('board-list').innerHTML = '<div class="card muted">Offline mode — posts you write here stay saved on your device until PointCast Chain is reachable.</div>';
    }
  }
}

$('board-refresh-btn').onclick = () => {
  setStatus($('board-status'), 'Refreshing…');
  loadBoardFeed().then(() => setStatus($('board-status'), 'Board up to date.', 'good'));
};

$('board-form').onsubmit = async (e) => {
  e.preventDefault();
  const cat = $('board-cat').value;
  const place = cleanText($('board-place').value, 40);
  const msg = cleanBlock($('board-msg').value, 280);
  const author = cleanText($('user-handle').value, 28) || 'Neighbor';
  if (!msg) {
    setStatus($('board-status'), 'Write a short message first.', 'bad');
    return;
  }

  const localPost = {
    id: 'local_' + Date.now().toString(36),
    cat,
    place,
    author,
    msg,
    height: null,
    sender: identity?.tz1 || '',
    time: utc(Date.now()),
  };
  boardPosts.unshift(localPost);
  saveCachedPosts(boardPosts);
  $('board-msg').value = '';
  renderBoardList();
  setStatus($('board-status'), 'Saved locally. Publishing to PointCast Chain…');

  try {
    const key = await getChainKey();
    const chain = await connectPinned(DEVNET_API, { pinned: DEVNET_GENESIS });
    const body = `category:${cat}\nplace:${place}\nauthor:${author}\n${msg}`;
    const tx = await chain.buildPublish({
      sender: key.sender,
      channel: NEIGHBORS_CHANNEL,
      title: cleanText(`${cat}: ${msg}`, 80),
      body,
    });
    const done = await signAndSend(chain, key, tx, {
      onStage: (s) => setStatus($('board-status'), 'Publishing to NEIGHBORS (' + s + ')…'),
    });
    localPost.height = done.height;
    localPost.sender = key.sender;
    saveCachedPosts(boardPosts);
    renderBoardList();
    setStatus($('board-status'), `Live on PointCast Chain in block #${done.height}!`, 'good');
  } catch (err) {
    setStatus($('board-status'), 'Saved on this device (chain unreachable: ' + (err.message || 'offline') + ').', 'bad');
  }
};

$('board-shortwave-btn').onclick = async () => {
  const place = cleanText($('board-place').value, 40);
  const msg = cleanBlock($('board-msg').value, 240) || 'Hello from PointCast People’s Web';
  const swText = `! ${place ? '[' + place + '] ' : ''}${msg}`;
  try {
    await navigator.clipboard.writeText(swText);
    setStatus($('board-status'), 'Copied "!" message for Tezos Shortwave — opening /shortwave/…', 'good');
  } catch { /* ignore */ }
  window.open('/shortwave/', '_blank', 'noopener');
};

// ============================================================================
// 4. LOCAL CLUB & SHOP PASS (Portable Signed SVG + TZIP-21 JSON Receipt)
// ============================================================================

const PASS_THEMES = {
  forest: { bg: '#184b37', fg: '#f6f2e8', accent: '#d9e854', sub: '#c9ded4' },
  crimson: { bg: '#a9241e', fg: '#faf5ea', accent: '#f7d560', sub: '#f3d0cc' },
  cobalt: { bg: '#1d4c73', fg: '#f5f8fc', accent: '#f4c95d', sub: '#c8ddec' },
  ink: { bg: '#181c1a', fg: '#f6f2e8', accent: '#e09f3e', sub: '#bcc5bf' },
};

let passVisits = 1;
let passSignedReceipt = null;

function getPassData() {
  return {
    org: cleanText($('pass-org').value, 40) || 'Local Club',
    title: cleanText($('pass-title').value, 44) || 'Member Pass',
    perk: cleanText($('pass-perk').value, 90) || 'Good for neighborhood perks & open play.',
    serial: cleanText($('pass-serial').value, 16) || '#001',
    theme: $('pass-theme').value || 'forest',
    visits: passVisits,
    issuerTz1: identity?.tz1 || 'tz1-local',
    issuerHandle: identity?.handle || 'Neighbor',
  };
}

function wrapWords(text, maxChars) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const trial = cur ? cur + ' ' + w : w;
    if (trial.length <= maxChars) cur = trial;
    else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function buildPassSvg(d) {
  const t = PASS_THEMES[d.theme] || PASS_THEMES.forest;
  const verifyUrl = `https://pointcast.xyz/people/#pass`;
  const qrSvg = renderQRSvg(verifyUrl, { fg: t.bg, bg: '#ffffff', quiet: 2, pixelSize: 74 })
    .replace('<svg ', '<svg x="339" y="167" width="74" height="74" ');
  const perkLines = wrapWords(d.perk, 50).slice(0, 2);
  const stamps = Array.from({ length: 5 }, (_, i) => {
    const cx = 36 + i * 44;
    const filled = i < d.visits;
    return `<circle cx="${cx}" cy="204" r="15" fill="${filled ? t.accent : 'none'}" stroke="${t.accent}" stroke-width="2"/>
      <text x="${cx}" y="209" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="${filled ? '#16221c' : t.fg}" text-anchor="middle">${filled ? '✓' : i + 1}</text>`;
  }).join('');

  const sigLine = passSignedReceipt
    ? `SIGNED · ${passSignedReceipt.sha256.slice(0, 18)}…`
    : `ISSUER · ${shortTz(d.issuerTz1)}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 264">
    <rect width="440" height="264" rx="16" fill="${t.bg}"/>
    <rect x="10" y="10" width="420" height="244" rx="11" fill="none" stroke="${t.sub}" stroke-opacity="0.35" stroke-width="1.2"/>
    <text x="24" y="38" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="${t.accent}" letter-spacing="1.2">${esc(d.org.toUpperCase())}</text>
    <text x="416" y="38" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="${t.fg}" text-anchor="end">${esc(d.serial)}</text>
    <text x="24" y="76" font-family="Georgia,serif" font-size="24" font-weight="700" fill="${t.fg}">${esc(d.title.slice(0, 28))}</text>
    <text x="24" y="104" font-family="system-ui,sans-serif" font-size="12.5" fill="${t.sub}">${esc(perkLines[0] || '')}</text>
    <text x="24" y="122" font-family="system-ui,sans-serif" font-size="12.5" fill="${t.sub}">${esc(perkLines[1] || '')}</text>
    <line x1="24" y1="154" x2="416" y2="154" stroke="${t.sub}" stroke-opacity="0.3" stroke-dasharray="4 4"/>
    <text x="24" y="177" font-family="ui-monospace,monospace" font-size="10" font-weight="700" fill="${t.sub}" letter-spacing="0.8">VISITS STAMPED (${d.visits}/5)</text>
    ${stamps}
    <rect x="336" y="164" width="80" height="80" rx="8" fill="#ffffff"/>
    ${qrSvg}
    <text x="24" y="244" font-family="ui-monospace,monospace" font-size="10" fill="${t.sub}">${esc(sigLine)}</text>
  </svg>`;
}

function renderPassPreview() {
  $('pass-preview-wrap').innerHTML = buildPassSvg(getPassData());
}

['pass-org', 'pass-title', 'pass-perk', 'pass-serial', 'pass-theme'].forEach((id) => {
  $(id).addEventListener('input', () => {
    passSignedReceipt = null;
    renderPassPreview();
  });
});

$('pass-stamp-visit-btn').onclick = () => {
  passVisits = passVisits >= 5 ? 1 : passVisits + 1;
  renderPassPreview();
};

$('pass-sign-btn').onclick = async () => {
  const data = getPassData();
  const sig = await signPayload(identity, data);
  passSignedReceipt = await buildTezosReceipt({
    kind: 'local-club-pass',
    title: `${data.org} — ${data.title} (${data.serial})`,
    roomCode: 'PASS',
    artifactData: { ...data, standard: 'TZIP-21-compatible' },
    witnesses: [{ tz1: sig.tz1, edpk: sig.edpk, edsig: sig.edsig, handle: identity.handle }],
  });
  renderPassPreview();
  setStatus($('pass-status'), `Pass signed by ${shortTz(sig.tz1)}! Download the SVG or JSON receipt.`, 'good');
};

$('pass-dl-svg').onclick = () => {
  const d = getPassData();
  downloadBlob((d.org.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'club-pass') + '.svg', buildPassSvg(d), 'image/svg+xml');
};

$('pass-dl-json').onclick = async () => {
  if (!passSignedReceipt) await $('pass-sign-btn').onclick();
  downloadBlob('club-pass-receipt.json', JSON.stringify(passSignedReceipt, null, 2), 'application/json');
};

// ============================================================================
// 5. PORTABLE PAGE BUILDER ("Take Your Page With You")
// ============================================================================

const PAGE_THEMES = {
  paper: { bg: '#f6f2e8', card: '#fffdf7', fg: '#16221c', muted: '#556159', accent: '#184b37', line: '#d6cfc0' },
  court: { bg: '#163f2e', card: '#1e523d', fg: '#f6f2e8', muted: '#c9ded4', accent: '#d9e854', line: '#2f6b52' },
  crimson: { bg: '#fbf7ef', card: '#ffffff', fg: '#171717', muted: '#5c5852', accent: '#c83228', line: '#e0d8c8' },
  night: { bg: '#0f1722', card: '#182436', fg: '#f1f5f9', muted: '#94a3b8', accent: '#5eead4', line: '#293a52' },
};

let lastPortableHtml = '';
let lastPortableSha = '';

function buildPortablePageHtml() {
  const title = cleanText($('pg-title').value, 60) || 'My Portable Page';
  const desc = cleanText($('pg-desc').value, 160);
  const meta = cleanText($('pg-meta').value, 100);
  const t = PAGE_THEMES[$('pg-theme').value] || PAGE_THEMES.paper;
  const links = $('pg-links')
    .value.split('\n')
    .map((line) => line.split('|').map((s) => s.trim()))
    .filter(([label, href]) => label && /^https?:\/\//i.test(href || ''));

  const linksMarkup = links
    .map(
      ([label, href]) =>
        `<a href="${esc(href)}" style="display:flex;justify-content:space-between;align-items:center;padding:13px 16px;margin:10px 0;background:${t.card};color:${t.fg};border:1px solid ${t.line};border-radius:10px;text-decoration:none;font-weight:700;"><span>${esc(label)}</span><span style="color:${t.accent};">→</span></a>`
    )
    .join('\n');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head><body style="margin:0;background:${t.bg};color:${t.fg};font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;line-height:1.5;"><main style="max-width:560px;margin:0 auto;padding:48px 20px;"><p style="margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:.12em;color:${t.accent};">PORTABLE WEB PAGE</p><h1 style="margin:0 0 10px;font-family:Georgia,serif;font-size:34px;line-height:1.1;">${esc(title)}</h1>${desc ? `<p style="margin:0 0 14px;color:${t.muted};font-size:16px;">${esc(desc)}</p>` : ''}${meta ? `<div style="display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid ${t.line};background:${t.card};font-size:13px;font-weight:600;margin-bottom:22px;">${esc(meta)}</div>` : ''}<div>${linksMarkup}</div><footer style="margin-top:36px;padding-top:16px;border-top:1px solid ${t.line};font-size:12px;color:${t.muted};">Single-file portable page · Zero trackers · Host anywhere.</footer></main></body></html>`;
}

async function updatePortablePreview() {
  lastPortableHtml = buildPortablePageHtml();
  $('pg-preview-frame').srcdoc = lastPortableHtml;
  lastPortableSha = await sha256Hex(lastPortableHtml);
  $('pg-hash-readout').textContent = `SHA-256: ${lastPortableSha} (${new TextEncoder().encode(lastPortableHtml).length.toLocaleString()} bytes)`;
}

['pg-title', 'pg-theme', 'pg-desc', 'pg-meta', 'pg-links'].forEach((id) => {
  $(id).addEventListener('input', updatePortablePreview);
});

$('pg-download-btn').onclick = () => {
  const slug = cleanText($('pg-title').value, 40).toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'my-page';
  downloadBlob(slug + '.html', lastPortableHtml, 'text/html');
  setStatus($('pg-status'), `Downloaded ${slug}.html — ready to host anywhere.`, 'good');
};

$('pg-seal-btn').onclick = async () => {
  const btn = $('pg-seal-btn');
  btn.disabled = true;
  setStatus($('pg-status'), 'Sealing page hash on PointCast Chain…');
  try {
    const key = await getChainKey();
    const chain = await connectPinned(DEVNET_API, { pinned: DEVNET_GENESIS });
    const net = makeNet(DEVNET_API);
    const bytes = new TextEncoder().encode(lastPortableHtml).length;
    const title = cleanText($('pg-title').value, 60) || 'Portable Page';
    const stamped = await stampHash({
      chain,
      net,
      key,
      sha256: lastPortableSha,
      bytes,
      name: title + '.html',
      note: 'Portable single-file web page built on pointcast.xyz/people/',
      onStage: (s) => setStatus($('pg-status'), 'Sealing on PointCast Chain (' + s + ')…'),
    });
    setStatus($('pg-status'), `Page hash sealed in block #${stamped.height}!`, 'good');
  } catch (e) {
    setStatus($('pg-status'), 'Could not seal right now (' + (e.message || 'offline') + '). Your downloaded .html still works anywhere.', 'bad');
  } finally {
    btn.disabled = false;
  }
};

// ============================================================================
// Boot
// ============================================================================

async function boot() {
  await ensureIdentity();
  renderPassPreview();
  await updatePortablePreview();
  const initialHash = location.hash.replace(/^#/, '');
  if (getRequestedRoom()) activateTab('club', false);
  else if (VALID_TABS.includes(initialHash)) activateTab(initialHash, false);
  else activateTab('proof', false);
}

boot();
