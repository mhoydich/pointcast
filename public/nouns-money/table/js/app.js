/**
 * PointCast // Nouns Money — Phone-to-Phone Table Money + Tezos
 *
 * 3 simple screens built for hanging out with friends (no noggles):
 *   1. POT  — Shared Nouns Money Pot (ꜩ), Quick Table Props, & 1-Tap Tezos Split QRs
 *   2. PASS — Pass the Note phone-to-phone bar game for the pot or next round
 *   3. NOTE — 1-Tap Co-Signed PointCast × Nouns Money House Note Edition on Tezos
 */

import { generateTezosIdentity, restoreTezosIdentity, shortTz } from './tezos-crypto.js';
import { LocalMesh, randomRoomCode } from './mesh.js';
import { ChirpTransceiver } from './chirp-modem.js';
import { renderQRSvg } from './qr.js';
import { renderNounSvg, getNoteTraits } from './noun-avatar.js';
import { createPotMode } from './modes/pot.js';
import { createTossMode } from './modes/toss.js';
import { createStampMode } from './modes/stamp.js';

const STORAGE_ID_KEY = 'pointcast_nouns_money_id_v3';
const STORAGE_RECEIPTS_KEY = 'pointcast_nouns_money_receipts_v3';
const FRIEND_NAMES = ['sasha', 'kai', 'jules', 'devon', 'nico', 'mira', 'theo', 'riley'];

let sfxCtx = null;
function getSfxCtx() {
  if (!sfxCtx) {
    const Ctx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (Ctx) sfxCtx = new Ctx();
  }
  if (sfxCtx?.state === 'suspended') sfxCtx.resume().catch(() => {});
  return sfxCtx;
}

function playTone(freq, dur = 0.09, type = 'triangle', gainVal = 0.1, delay = 0) {
  try {
    const ac = getSfxCtx();
    if (!ac) return;
    const t = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gainVal, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {}
}

function playCoinSfx() {
  playTone(987.77, 0.07, 'triangle', 0.1, 0);
  playTone(1318.51, 0.16, 'triangle', 0.1, 0.065);
}

function playWinSfx() {
  playTone(523.25, 0.08, 'triangle', 0.12, 0);
  playTone(659.25, 0.08, 'triangle', 0.12, 0.08);
  playTone(783.99, 0.08, 'triangle', 0.12, 0.16);
  playTone(1046.5, 0.22, 'triangle', 0.12, 0.24);
}

function playBoomSfx() {
  playTone(160, 0.18, 'sawtooth', 0.12, 0);
  playTone(95, 0.34, 'sawtooth', 0.14, 0.12);
}

function haptic(pattern = 12) {
  try {
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch {}
}

function toast(msg, kind = 'ok') {
  const host = document.getElementById('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 240);
  }, 2800);
}

async function loadOrCreateIdentity(isSimTab) {
  if (!isSimTab) {
    try {
      const saved = localStorage.getItem(STORAGE_ID_KEY);
      if (saved) {
        const restored = await restoreTezosIdentity(JSON.parse(saved));
        if (restored.nounVariant === undefined) restored.nounVariant = 0;
        return restored;
      }
    } catch {}
  }
  const handle = isSimTab
    ? FRIEND_NAMES[Math.floor(Math.random() * FRIEND_NAMES.length)]
    : 'mike';
  const id = await generateTezosIdentity(handle);
  id.nounVariant = 0;
  if (!isSimTab) persistIdentity(id);
  return id;
}

function persistIdentity(id) {
  const { _privateKey, _publicKey, ...serializable } = id;
  try {
    localStorage.setItem(STORAGE_ID_KEY, JSON.stringify(serializable));
  } catch {}
}

function loadReceipts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_RECEIPTS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveReceiptToStorage(receipt, list) {
  if (list.some((r) => r.id === receipt.id)) return list;
  const next = [receipt, ...list].slice(0, 25);
  try {
    localStorage.setItem(STORAGE_RECEIPTS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

async function boot() {
  const params = new URLSearchParams(location.search);
  const isSimTab = params.get('sim') === '1';
  const initialRoom = (params.get('room') || 'MINT07').toUpperCase();
  const initialTab = params.get('tab') || 'pot';

  let identity = await loadOrCreateIdentity(isSimTab);
  let receipts = loadReceipts();
  let lanPrimaryUrl = `${location.origin}${location.pathname.replace(/\/index\.html$/, '/')}`;
  let micListening = false;

  if (/^(localhost|127\.0\.0\.1)/.test(location.hostname)) {
    fetch('/api/info')
      .then((r) => (r.ok ? r.json() : null))
      .then((info) => {
        if (info?.primaryUrl) lanPrimaryUrl = info.primaryUrl;
      })
      .catch(() => {});
  }

  const mesh = new LocalMesh({ identity, roomCode: initialRoom });
  const chirp = new ChirpTransceiver();

  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBody = document.getElementById('modal-body');
  const mainEl = document.getElementById('mode-stage');

  function closeModal() {
    if (micListening) {
      chirp.stopListening();
      micListening = false;
    }
    modalBackdrop?.classList.remove('open');
  }

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('open');
  }

  function onJoinRoom(code) {
    const clean = String(code || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 14);
    if (!clean) return;
    mesh.connect(clean);
    const u = new URL(location.href);
    u.searchParams.set('room', clean);
    history.replaceState(null, '', u.toString());
    toast(`Joined table ${clean}`);
    updateHeader();
    activeMode?.render?.();
  }

  const onSaveReceipt = (receipt) => {
    receipts = saveReceiptToStorage(receipt, receipts);
    updateHeader();
  };

  function openInviteModal() {
    const shareUrl = `${lanPrimaryUrl}/?room=${encodeURIComponent(mesh.roomCode)}`;
    openModal(`
      <div class="modal-head">
        <div>
          <span class="pill-tag pill-green">TABLE ${escapeHtml(mesh.roomCode)}</span>
          <h3>Add Friends Phone-to-Phone</h3>
        </div>
        <button type="button" class="nbtn nbtn-ink nbtn-xs" id="m-close">✕</button>
      </div>

      <div class="qr-box">${renderQRSvg(shareUrl, { pixelSize: 195, fg: '#162820', bg: '#ffffff' })}</div>
      <div class="tiny-mono center">${escapeHtml(shareUrl)}</div>

      <div class="modal-btn-grid">
        <button type="button" class="nbtn nbtn-gold" id="m-chirp">))) Chirp Room</button>
        <button type="button" class="nbtn nbtn-ink" id="m-listen">${micListening ? '■ Stop Mic' : '● Catch Chirp'}</button>
      </div>

      <button type="button" class="nbtn nbtn-blue" id="m-spawn">+ Add Test Friend (New Tab)</button>

      <div class="room-switch-row">
        <input id="m-room-in" type="text" maxlength="12" value="${escapeAttr(mesh.roomCode)}" placeholder="ROOM CODE" />
        <button type="button" class="nbtn nbtn-ink nbtn-sm" id="m-go">Join</button>
        <button type="button" class="nbtn nbtn-ink nbtn-sm" id="m-rand">New</button>
      </div>
    `);

    modalBody.querySelector('#m-close')?.addEventListener('click', closeModal);
    modalBody.querySelector('#m-chirp')?.addEventListener('click', async () => {
      toast(`Chirping ${mesh.roomCode} across the table…`);
      await chirp.transmit(`PC:ROOM:${mesh.roomCode}`, 'musical');
    });
    modalBody.querySelector('#m-listen')?.addEventListener('click', async () => {
      if (micListening) {
        chirp.stopListening();
        micListening = false;
        openInviteModal();
        return;
      }
      try {
        await chirp.startListening('musical', {
          onDecode: (dec) => {
            if (dec.text.startsWith('PC:ROOM:')) {
              const code = dec.text.slice('PC:ROOM:'.length).trim();
              playWinSfx();
              closeModal();
              onJoinRoom(code);
            } else {
              toast(`Caught chirp: ${dec.text}`);
            }
          },
        });
        micListening = true;
        toast('Listening for friend chirp…');
        openInviteModal();
      } catch {
        toast('Mic blocked — scan QR or type room code!', 'warn');
      }
    });
    modalBody.querySelector('#m-spawn')?.addEventListener('click', () => {
      window.open(`${location.origin}/?room=${encodeURIComponent(mesh.roomCode)}&sim=1`, '_blank');
      toast('Opened a friend tab!');
    });
    modalBody.querySelector('#m-go')?.addEventListener('click', () => {
      const v = modalBody.querySelector('#m-room-in')?.value;
      if (v) {
        onJoinRoom(v);
        closeModal();
      }
    });
    modalBody.querySelector('#m-rand')?.addEventListener('click', () => {
      onJoinRoom(randomRoomCode());
      openInviteModal();
    });
  }

  function openNoteModal() {
    const traits = getNoteTraits(identity.tz1, identity.nounVariant || 0);
    openModal(`
      <div class="modal-head">
        <div>
          <span class="pill-tag pill-green">${escapeHtml(traits.note.series)} · NM-${traits.serial}</span>
          <h3>Your House Note &amp; Tezos</h3>
        </div>
        <button type="button" class="nbtn nbtn-ink nbtn-xs" id="p-close">✕</button>
      </div>

      <div class="my-noun-hero">
        ${renderNounSvg(identity.tz1, { variant: identity.nounVariant || 0, size: 78 })}
        <div>
          <div class="trait-title">${escapeHtml(traits.note.name)}</div>
          <div class="tiny-mono">${shortTz(identity.tz1)}</div>
          <button type="button" class="nbtn nbtn-gold nbtn-xs" id="p-shuffle" style="margin-top:6px;">Switch House Note</button>
        </div>
      </div>

      <div class="prop-form">
        <input id="p-name" type="text" maxlength="16" value="${escapeAttr(identity.handle)}" placeholder="Your name" />
        <input id="p-tez" type="text" maxlength="36" value="${escapeAttr(identity.linkedTezDomain || identity.linkedWalletTz)}" placeholder="mike.tez (optional)" />
      </div>
      <button type="button" class="nbtn nbtn-blue" id="p-save">Save Profile</button>

      <div class="receipts-head">
        <strong>Saved Tezos Receipts (${receipts.length})</strong>
        <span class="tiny-mono">Offline-safe</span>
      </div>
      <div class="receipt-list">
        ${
          receipts.length === 0
            ? `<p class="sub-copy">Issue a House Note, settle a pot, or play Pass the Note — Tezos proofs queue here automatically.</p>`
            : receipts
                .map(
                  (r) => `<div class="receipt-item">
                    <div>
                      <strong>${escapeHtml(r.body.title)}</strong>
                      <div class="tiny-mono">${r.sha256.slice(0, 14)}…</div>
                    </div>
                    <a class="nbtn nbtn-gold nbtn-xs" href="${r.tzStampUrl}" target="_blank" rel="noopener">TzStamp ↗</a>
                  </div>`
                )
                .join('')
        }
      </div>
    `);

    modalBody.querySelector('#p-close')?.addEventListener('click', closeModal);
    modalBody.querySelector('#p-shuffle')?.addEventListener('click', () => {
      identity.nounVariant = ((identity.nounVariant || 0) + 1) % 60;
      if (!isSimTab) persistIdentity(identity);
      mesh.updateIdentity(identity);
      playCoinSfx();
      updateHeader();
      activeMode?.render?.();
      openNoteModal();
    });
    modalBody.querySelector('#p-save')?.addEventListener('click', () => {
      const h = modalBody.querySelector('#p-name')?.value?.trim();
      const t = modalBody.querySelector('#p-tez')?.value?.trim() || '';
      if (h) identity.handle = h;
      if (t.endsWith('.tez')) {
        identity.linkedTezDomain = t;
        identity.linkedWalletTz = '';
      } else {
        identity.linkedWalletTz = t;
        identity.linkedTezDomain = '';
      }
      if (!isSimTab) persistIdentity(identity);
      mesh.updateIdentity(identity);
      updateHeader();
      activeMode?.render?.();
      toast('Saved profile!');
      closeModal();
    });
  }

  let potMode;
  const sharedCtx = {
    mesh,
    chirp,
    getIdentity: () => identity,
    getPotMode: () => potMode,
    openInviteModal,
    onSaveReceipt,
    toast,
    haptic,
    playCoinSfx,
    playWinSfx,
    playBoomSfx,
  };

  potMode = createPotMode(sharedCtx);
  const modes = {
    pot: potMode,
    toss: createTossMode(sharedCtx),
    stamp: createStampMode(sharedCtx),
  };

  let activeTab = modes[initialTab] ? initialTab : 'pot';
  let activeMode = null;

  function switchTab(tab, { silent = false } = {}) {
    if (!modes[tab]) return;
    if (activeMode) activeMode.unmount();
    activeTab = tab;
    activeMode = modes[tab];
    activeMode.mount(mainEl);
    document.querySelectorAll('.dock-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    if (!silent) haptic(8);
  }

  function updateHeader() {
    const count = mesh.getAllMembersIncludingSelf().length;
    const roomBtn = document.getElementById('room-btn');
    const avatarBtn = document.getElementById('avatar-btn');
    if (roomBtn) {
      roomBtn.innerHTML = `<span class="live-dot ${count > 1 ? 'on' : ''}"></span>${escapeHtml(mesh.roomCode)} · ${count}`;
    }
    if (avatarBtn) {
      avatarBtn.innerHTML = `${renderNounSvg(identity.tz1, { variant: identity.nounVariant || 0, size: 30 })}<span>${escapeHtml(identity.handle)}</span>`;
    }
  }

  document.getElementById('room-btn')?.addEventListener('click', openInviteModal);
  document.getElementById('avatar-btn')?.addEventListener('click', openNoteModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.querySelectorAll('.dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  mesh.addEventListener('peers', () => updateHeader());
  mesh.addEventListener('peer-connected', (ev) => {
    if (ev.detail?.handle) {
      playCoinSfx();
      toast(`${ev.detail.handle} joined the table!`);
    }
  });

  mesh.connect();
  updateHeader();
  switchTab(activeTab, { silent: true });
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
}
function escapeAttr(s) {
  return escapeHtml(s);
}

boot();
