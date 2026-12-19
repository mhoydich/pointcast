/**
 * Screen 2: PASS — Pass the Note (Phone-to-Phone Nouns Money Bar Game)
 *
 * Pass a hot Nouns Money house note around the table before the hidden fuse
 * pops! Whoever gets caught holding the note either buys the next round, pays
 * appetizers, or claims the Table Pot — with an automatic signed Tezos IOU.
 */

import { signPayload, buildTezosReceipt } from '../tezos-crypto.js';
import { renderNounSvg, renderBanknoteSvg } from '../noun-avatar.js';

const STAKES = [
  'Buys Next Round',
  'Wins Table Pot',
  'Pays Appetizers',
];

export function createTossMode(ctx) {
  const { mesh, getIdentity, chirp, onSaveReceipt, toast, haptic, playCoinSfx, playBoomSfx } = ctx;

  const state = {
    stake: STAKES[0],
    active: false,
    roundId: null,
    holderPeerId: null,
    holderHandle: '',
    holderTz1: '',
    holderVariant: 0,
    passes: 0,
    detonateAt: 0,
    result: null,
  };

  let container = null;
  let fuseTimer = null;

  function startRound() {
    const id = getIdentity();
    const fuseMs = 7500 + Math.floor(Math.random() * 8500);
    state.roundId = `nm_${Date.now().toString(36)}`;
    state.active = true;
    state.holderPeerId = mesh.peerId;
    state.holderHandle = id.handle;
    state.holderTz1 = id.tz1;
    state.holderVariant = id.nounVariant || 0;
    state.passes = 0;
    state.detonateAt = mesh.getMeshTime() + fuseMs;
    state.result = null;

    mesh.broadcast('toss:sync', {
      roundId: state.roundId,
      holderPeerId: state.holderPeerId,
      holderHandle: state.holderHandle,
      holderTz1: state.holderTz1,
      holderVariant: state.holderVariant,
      passes: 0,
      detonateAt: state.detonateAt,
      stake: state.stake,
    });
    playCoinSfx();
    haptic([20, 30, 20]);
    watchFuse();
    render();
  }

  function watchFuse() {
    if (fuseTimer) clearInterval(fuseTimer);
    fuseTimer = setInterval(() => {
      if (!state.active) {
        clearInterval(fuseTimer);
        fuseTimer = null;
        return;
      }
      if (state.detonateAt - mesh.getMeshTime() <= 0) {
        clearInterval(fuseTimer);
        fuseTimer = null;
        if (state.holderPeerId === mesh.peerId) {
          popOnMe();
        }
      }
    }, 90);
  }

  function tossTo(peer) {
    if (!state.active || state.holderPeerId !== mesh.peerId) return;
    state.holderPeerId = peer.peerId;
    state.holderHandle = peer.handle;
    state.holderTz1 = peer.tz1;
    state.holderVariant = peer.nounVariant || 0;
    state.passes += 1;

    mesh.broadcast('toss:sync', {
      roundId: state.roundId,
      holderPeerId: peer.peerId,
      holderHandle: peer.handle,
      holderTz1: peer.tz1,
      holderVariant: peer.nounVariant || 0,
      passes: state.passes,
      detonateAt: state.detonateAt,
      stake: state.stake,
    });
    playCoinSfx();
    haptic(18);
    toast(`Passed house note → ${peer.handle}`);
    render();
  }

  async function chirpRandomToss() {
    const peers = Array.from(mesh.peers.values());
    chirp.transmit(`PC:NOTE:${state.roundId}:${state.passes + 1}`, 'musical').catch(() => {});
    if (peers.length > 0) {
      const target = peers[Math.floor(Math.random() * peers.length)];
      tossTo(target);
    } else {
      toast('Chirped note! Link a friend phone to pass it across the table.');
    }
  }

  async function popOnMe() {
    state.active = false;
    const id = getIdentity();
    playBoomSfx();
    haptic([80, 40, 120]);

    const body = {
      schema: 'pointcast.nouns-money-pass/v1',
      roundId: state.roundId,
      roomCode: mesh.roomCode,
      caughtHandle: id.handle,
      caughtTz1: id.tz1,
      stake: state.stake,
      passes: state.passes,
      ts: new Date().toISOString(),
    };
    const sig = await signPayload(id, body);
    const receipt = await buildTezosReceipt({
      kind: 'pass-the-note',
      title: `${id.handle} — ${state.stake}`,
      roomCode: mesh.roomCode,
      witnesses: [{ tz1: sig.tz1, edpk: sig.edpk, edsig: sig.edsig, handle: id.handle }],
      artifactData: body,
    });
    state.result = {
      handle: id.handle,
      tz1: id.tz1,
      variant: id.nounVariant || 0,
      stake: state.stake,
      passes: state.passes,
      receipt,
    };
    onSaveReceipt(receipt);
    mesh.broadcast('toss:pop', { result: state.result });
    render();
  }

  function render() {
    if (!container) return;
    const peers = Array.from(mesh.peers.values());
    const id = getIdentity();
    const iHaveIt = state.active && state.holderPeerId === mesh.peerId;

    container.innerHTML = `
      <section class="ncard toss-stage ${iHaveIt ? 'hot-note' : ''}">
        <div class="ncard-head">
          <span class="pill-tag ${iHaveIt ? 'pill-white' : 'pill-green'}">PASS THE NOTE</span>
          <span class="tiny-mono">${state.active ? `${state.passes} PASSES` : 'PHONE-TO-PHONE'}</span>
        </div>

        ${
          !state.active
            ? `<div class="toss-idle">
                <div class="banknote-wrap">
                  ${renderBanknoteSvg(id.tz1, { variant: id.nounVariant || 0, title: state.stake.toUpperCase(), amount: 'LIVE' })}
                </div>
                <h2>Pass the House Note</h2>
                <p class="sub-copy">Pass the live Nouns Money note phone-to-phone before the hidden timer locks it.</p>

                <div class="stake-row">
                  ${STAKES.map(
                    (s) =>
                      `<button type="button" class="stake-pill ${s === state.stake ? 'active' : ''}" data-stake="${escapeAttr(s)}">${escapeHtml(s)}</button>`
                  ).join('')}
                </div>

                <button type="button" class="nbtn nbtn-green nbtn-xl" id="toss-start">START PASS</button>
              </div>`
            : iHaveIt
            ? `<div class="toss-hot">
                <div class="banknote-wrap shake">
                  ${renderBanknoteSvg(id.tz1, { variant: id.nounVariant || 0, title: state.stake.toUpperCase(), amount: 'HOT' })}
                </div>
                <h2>YOU HOLD THE NOTE — PASS IT!</h2>
                <div class="toss-targets">
                  ${
                    peers.length > 0
                      ? peers
                          .map(
                            (p) => `<button type="button" class="toss-friend-btn" data-peer="${p.peerId}">
                              ${renderNounSvg(p.tz1, { variant: p.nounVariant || 0, size: 42 })}
                              <span>PASS → ${escapeHtml(p.handle)}</span>
                            </button>`
                          )
                          .join('')
                      : `<button type="button" class="nbtn nbtn-gold" id="toss-add-friend">+ Add Friend Phone to Pass</button>`
                  }
                </div>
                <button type="button" class="nbtn nbtn-ink nbtn-sm" id="toss-chirp">))) Chirp Random Pass</button>
              </div>`
            : `<div class="toss-safe">
                ${renderNounSvg(state.holderTz1 || 'note', { variant: state.holderVariant, size: 84 })}
                <h2>${escapeHtml(state.holderHandle)} is holding the note!</h2>
                <span class="status-pill st-passed">SAFE FOR NOW</span>
              </div>`
        }

        ${
          state.result
            ? `<div class="toss-result">
                ${renderNounSvg(state.result.tz1, { variant: state.result.variant, size: 58 })}
                <div class="result-copy">
                  <div class="result-title">${escapeHtml(state.result.handle)}: ${escapeHtml(state.result.stake)}!</div>
                  <div class="tiny-mono">Signed Tezos IOU saved · ${state.result.passes} passes</div>
                  <a class="mini-link" href="${state.result.receipt.tzStampUrl}" target="_blank" rel="noopener">Proof on TzStamp ↗</a>
                </div>
              </div>`
            : ''
        }
      </section>
    `;

    container.querySelectorAll('.stake-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.stake = btn.dataset.stake;
        render();
      });
    });
    container.querySelector('#toss-start')?.addEventListener('click', startRound);
    container.querySelectorAll('.toss-friend-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const peer = mesh.peers.get(btn.dataset.peer);
        if (peer) tossTo(peer);
      });
    });
    container.querySelector('#toss-chirp')?.addEventListener('click', chirpRandomToss);
    container.querySelector('#toss-add-friend')?.addEventListener('click', () => ctx.openInviteModal());
  }

  mesh.addEventListener('message', (ev) => {
    const env = ev.detail;
    if (env.topic === 'toss:sync' && env.payload) {
      const p = env.payload;
      state.active = true;
      state.roundId = p.roundId;
      state.holderPeerId = p.holderPeerId;
      state.holderHandle = p.holderHandle;
      state.holderTz1 = p.holderTz1;
      state.holderVariant = p.holderVariant || 0;
      state.passes = p.passes;
      state.detonateAt = p.detonateAt;
      state.stake = p.stake || state.stake;
      state.result = null;
      if (state.holderPeerId === mesh.peerId) {
        haptic([40, 20, 40]);
        playCoinSfx();
        toast('YOU CAUGHT THE HOUSE NOTE! PASS IT!', 'warn');
      }
      watchFuse();
      render();
    } else if (env.topic === 'toss:pop' && env.payload?.result) {
      state.active = false;
      state.result = env.payload.result;
      if (state.result.receipt) onSaveReceipt(state.result.receipt);
      playBoomSfx();
      toast(`${state.result.handle} — ${state.result.stake}!`);
      render();
    }
  });

  mesh.addEventListener('peers', () => render());

  return {
    mount(el) {
      container = el;
      render();
    },
    unmount() {
      if (fuseTimer) clearInterval(fuseTimer);
      container = null;
    },
    render,
  };
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
}
function escapeAttr(s) {
  return escapeHtml(s);
}
