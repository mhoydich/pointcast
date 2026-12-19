/**
 * Screen 1: POT — Nouns Money (Shared Table Treasury + Quick Table Props)
 *
 * Pitch XTZ (ꜩ) into the shared Nouns Money Table Pot across phones, fire off
 * quick dinner/bar proposals that friends vote FOR / NO phone-to-phone, and
 * settle up at the end of the night with minimum transfers + Tezos pay QRs.
 */

import { signPayload, buildTezosReceipt, shortTz } from '../tezos-crypto.js';
import { renderNounSvg, computePotSettlement } from '../noun-avatar.js';
import { renderQRSvg } from '../qr.js';

const PROP_PRESETS = [
  { title: 'Nachos for the table', cost: 4 },
  { title: 'Next round of drinks', cost: 8 },
  { title: 'Go to karaoke next', cost: 0 },
  { title: 'Late night tacos', cost: 6 },
];

export function createPotMode(ctx) {
  const { mesh, getIdentity, onSaveReceipt, toast, haptic, playCoinSfx, playWinSfx } = ctx;

  const state = {
    /** @type {Map<string, number>} tz1 -> total XTZ pitched in */
    contributions: new Map(),
    props: [],
    draftTitle: '',
    draftCost: '',
    settleOpen: false,
    activePayTransfer: null,
  };

  let container = null;

  function getMemberBalances() {
    return mesh.getAllMembersIncludingSelf().map((m) => ({
      ...m,
      paid: Number(state.contributions.get(m.tz1) || 0),
    }));
  }

  function getPotSummary() {
    const members = getMemberBalances();
    const pitched = Math.round(members.reduce((s, m) => s + m.paid, 0) * 100) / 100;
    const spent = Math.round(
      state.props.filter((p) => p.status === 'passed').reduce((s, p) => s + (p.cost || 0), 0) * 100
    ) / 100;
    const remaining = Math.max(0, Math.round((pitched - spent) * 100) / 100);
    return { members, pitched, spent, remaining };
  }

  async function pitchCoins(amount) {
    const id = getIdentity();
    const prev = state.contributions.get(id.tz1) || 0;
    const next = Math.round((prev + amount) * 100) / 100;
    state.contributions.set(id.tz1, next);

    const payload = { tz1: id.tz1, handle: id.handle, delta: amount, total: next, ts: Date.now() };
    const sig = await signPayload(id, payload);
    mesh.broadcast('pot:pitch', { ...payload, edsig: sig.edsig, edpk: sig.edpk });

    playCoinSfx();
    haptic(18);
    toast(`+${amount} ꜩ added to the Nouns Money Pot`);
    render();
  }

  async function submitProp(title, costNum) {
    const cleanTitle = (title || state.draftTitle || '').trim();
    if (!cleanTitle) {
      toast('Type a quick table prop first!', 'warn');
      return;
    }
    const cost = Math.max(0, Number(costNum ?? state.draftCost) || 0);
    const id = getIdentity();
    const propId = `prop_${Date.now().toString(36)}`;
    const sig = await signPayload(id, { propId, vote: 'for', tz1: id.tz1 });

    const prop = {
      id: propId,
      title: cleanTitle,
      cost,
      proposer: id.handle,
      proposerTz1: id.tz1,
      votes: {
        [id.tz1]: { vote: 'for', handle: id.handle, edsig: sig.edsig, edpk: sig.edpk },
      },
      status: 'open',
    };
    evaluatePropStatus(prop);
    state.props.unshift(prop);
    state.props = state.props.slice(0, 8);
    state.draftTitle = '';
    state.draftCost = '';

    mesh.broadcast('pot:prop-new', { prop });
    haptic(22);
    toast(`Table Prop #${state.props.length} live on every phone`);
    render();
  }

  async function castVote(propId, vote) {
    const prop = state.props.find((p) => p.id === propId);
    if (!prop || prop.status !== 'open') return;
    const id = getIdentity();
    const sig = await signPayload(id, { propId, vote, tz1: id.tz1 });
    prop.votes[id.tz1] = { vote, handle: id.handle, edsig: sig.edsig, edpk: sig.edpk };
    const prevStatus = prop.status;
    evaluatePropStatus(prop);

    mesh.broadcast('pot:prop-vote', { propId, tz1: id.tz1, entry: prop.votes[id.tz1] });
    haptic(16);
    if (prevStatus === 'open' && prop.status === 'passed') {
      playWinSfx();
      toast(`PASSED: "${prop.title}"`);
    } else {
      toast(`Voted ${vote.toUpperCase()} on "${prop.title}"`);
    }
    render();
  }

  function evaluatePropStatus(prop) {
    if (prop.status !== 'open') return;
    const totalPhones = Math.max(1, mesh.getAllMembersIncludingSelf().length);
    const needed = Math.floor(totalPhones / 2) + 1;
    const entries = Object.values(prop.votes);
    const forVotes = entries.filter((v) => v.vote === 'for').length;
    const againstVotes = entries.filter((v) => v.vote === 'against').length;

    if (forVotes >= needed) prop.status = 'passed';
    else if (againstVotes >= needed) prop.status = 'failed';
  }

  async function savePotReceipt() {
    const id = getIdentity();
    const { members, pitched, spent } = getPotSummary();
    const settlement = computePotSettlement(members);
    const sig = await signPayload(id, {
      roomCode: mesh.roomCode,
      pitched,
      spent,
      transfers: settlement.transfers,
    });
    const receipt = await buildTezosReceipt({
      kind: 'nouns-money-pot',
      title: `Nouns Money Table Pot (${pitched} ꜩ)`,
      roomCode: mesh.roomCode,
      witnesses: [{ tz1: sig.tz1, edpk: sig.edpk, edsig: sig.edsig, handle: id.handle }],
      artifactData: {
        pitchedXtz: pitched,
        spentXtz: spent,
        passedProps: state.props.filter((p) => p.status === 'passed').map((p) => ({ title: p.title, cost: p.cost })),
        settlement,
      },
    });
    onSaveReceipt(receipt);
    toast('Saved Table Pot ledger to Tezos Receipts');
  }

  function render() {
    if (!container) return;
    const { members, pitched, spent, remaining } = getPotSummary();
    const settlement = computePotSettlement(members);
    const myTz = getIdentity().tz1;

    container.innerHTML = `
      <section class="hero-pot">
        <div class="pot-top-row">
          <span class="pill-tag pill-green">NOUNS MONEY // TABLE POT</span>
          <button type="button" class="mini-link" id="pot-settle-btn">
            ${state.settleOpen ? 'Hide Split' : 'Settle Up ꜩ'}
          </button>
        </div>

        <div class="pot-amount-row">
          <div class="pot-number">${remaining.toFixed(1)} <span class="xtz-sym">ꜩ</span></div>
          <div class="pot-sub">
            <span>${pitched.toFixed(1)} ꜩ in</span>
            <span>·</span>
            <span>${spent.toFixed(1)} ꜩ spent</span>
          </div>
        </div>

        <div class="coin-btn-row">
          <button type="button" class="nbtn nbtn-gold" data-pitch="1">+1 ꜩ</button>
          <button type="button" class="nbtn nbtn-gold" data-pitch="5">+5 ꜩ</button>
          <button type="button" class="nbtn nbtn-gold" data-pitch="10">+10 ꜩ</button>
        </div>

        <div class="crew-row">
          ${members
            .map(
              (m) => `<div class="crew-chip ${m.isSelf ? 'is-self' : ''}">
                ${renderNounSvg(m.tz1, { variant: m.nounVariant || 0, size: 42 })}
                <div class="crew-name">${escapeHtml(m.handle)}</div>
                <div class="crew-amt">${m.paid.toFixed(1)} ꜩ</div>
              </div>`
            )
            .join('')}
          <button type="button" class="crew-add" id="pot-add-friend">
            <span class="plus-big">+</span>
            <span>Add Friend</span>
          </button>
        </div>
      </section>

      ${
        state.settleOpen
          ? `<section class="ncard settle-card">
              <div class="ncard-head">
                <h3>Split &amp; Settle (Tezos)</h3>
                <span class="pill-tag pill-blue">${settlement.perPerson.toFixed(2)} ꜩ / person</span>
              </div>
              ${
                settlement.transfers.length === 0
                  ? `<p class="sub-copy">Everyone is square! Drop coins above to track who covered what.</p>`
                  : `<div class="transfer-list">
                      ${settlement.transfers
                        .map(
                          (t, idx) => `<div class="transfer-row">
                            <div>
                              <strong>${escapeHtml(t.fromHandle)}</strong> → <strong>${escapeHtml(t.toHandle)}</strong>
                              <div class="tiny-mono">${t.amount.toFixed(2)} ꜩ to ${shortTz(t.toTz1)}</div>
                            </div>
                            <button type="button" class="nbtn nbtn-blue nbtn-sm pay-qr-btn" data-tidx="${idx}">Pay QR</button>
                          </div>`
                        )
                        .join('')}
                    </div>`
              }
              ${
                state.activePayTransfer
                  ? `<div class="pay-qr-box">
                      <div class="ncard-head">
                        <strong>Scan with Temple / Kukai / Umami</strong>
                        <button type="button" class="mini-link" id="pay-qr-close">Close</button>
                      </div>
                      <div class="qr-center">${renderQRSvg(`tezos:${state.activePayTransfer.toTz1}?amount=${state.activePayTransfer.amount}`, { pixelSize: 185, fg: '#162820', bg: '#ffffff' })}</div>
                      <div class="tiny-mono center">${state.activePayTransfer.amount} ꜩ → ${state.activePayTransfer.toTz1}</div>
                    </div>`
                  : ''
              }
              <button type="button" class="nbtn nbtn-ink nbtn-sm" id="pot-save-receipt">Save Tab to Tezos Receipts</button>
            </section>`
          : ''
      }

      <section class="ncard">
        <div class="ncard-head">
          <h3>Table Props</h3>
          <span class="tiny-mono">PHONE-TO-PHONE VOTE</span>
        </div>

        <div class="preset-chips">
          ${PROP_PRESETS.map(
            (pr, i) =>
              `<button type="button" class="preset-chip" data-preset="${i}">${escapeHtml(pr.title)}${pr.cost ? ` · ${pr.cost} ꜩ` : ''}</button>`
          ).join('')}
        </div>

        <div class="prop-form">
          <input id="prop-title" type="text" maxlength="44" value="${escapeAttr(state.draftTitle)}" placeholder="Propose something for the table…" />
          <input id="prop-cost" type="number" min="0" step="0.5" value="${escapeAttr(state.draftCost)}" placeholder="ꜩ" class="cost-input" />
          <button type="button" class="nbtn nbtn-green" id="prop-submit">Go</button>
        </div>

        <div class="prop-list">
          ${
            state.props.length === 0
              ? `<p class="sub-copy">Tap a quick preset or pitch an idea — every friend's phone votes FOR or NO.</p>`
              : state.props
                  .map((p) => {
                    const votes = Object.values(p.votes);
                    const forCount = votes.filter((v) => v.vote === 'for').length;
                    const againstCount = votes.filter((v) => v.vote === 'against').length;
                    const myVote = p.votes[myTz]?.vote;
                    return `<div class="prop-item status-${p.status}">
                      <div class="prop-top">
                        <div>
                          <div class="prop-title">${escapeHtml(p.title)}</div>
                          <div class="tiny-mono">by ${escapeHtml(p.proposer)}${p.cost ? ` · ${p.cost} ꜩ from pot` : ''}</div>
                        </div>
                        <span class="status-pill st-${p.status}">${p.status.toUpperCase()}</span>
                      </div>
                      <div class="vote-bar-row">
                        <button type="button" class="vote-btn vote-for ${myVote === 'for' ? 'picked' : ''}" data-prop="${p.id}" data-v="for" ${p.status !== 'open' ? 'disabled' : ''}>
                          ✓ FOR (${forCount})
                        </button>
                        <button type="button" class="vote-btn vote-no ${myVote === 'against' ? 'picked' : ''}" data-prop="${p.id}" data-v="against" ${p.status !== 'open' ? 'disabled' : ''}>
                          ✕ NO (${againstCount})
                        </button>
                      </div>
                    </div>`;
                  })
                  .join('')
          }
        </div>
      </section>
    `;

    container.querySelectorAll('[data-pitch]').forEach((btn) => {
      btn.addEventListener('click', () => pitchCoins(Number(btn.dataset.pitch)));
    });
    container.querySelector('#pot-add-friend')?.addEventListener('click', () => ctx.openInviteModal());
    container.querySelector('#pot-settle-btn')?.addEventListener('click', () => {
      state.settleOpen = !state.settleOpen;
      state.activePayTransfer = null;
      render();
    });
    container.querySelectorAll('.pay-qr-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activePayTransfer = settlement.transfers[Number(btn.dataset.tidx)] || null;
        render();
      });
    });
    container.querySelector('#pay-qr-close')?.addEventListener('click', () => {
      state.activePayTransfer = null;
      render();
    });
    container.querySelector('#pot-save-receipt')?.addEventListener('click', savePotReceipt);

    container.querySelectorAll('.preset-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = PROP_PRESETS[Number(btn.dataset.preset)];
        if (pr) submitProp(pr.title, pr.cost);
      });
    });
    container.querySelector('#prop-title')?.addEventListener('input', (e) => (state.draftTitle = e.target.value));
    container.querySelector('#prop-cost')?.addEventListener('input', (e) => (state.draftCost = e.target.value));
    container.querySelector('#prop-submit')?.addEventListener('click', () => submitProp());

    container.querySelectorAll('.vote-btn').forEach((btn) => {
      btn.addEventListener('click', () => castVote(btn.dataset.prop, btn.dataset.v));
    });
  }

  mesh.addEventListener('message', (ev) => {
    const env = ev.detail;
    if (env.topic === 'pot:pitch' && env.payload) {
      state.contributions.set(env.payload.tz1, env.payload.total);
      playCoinSfx();
      toast(`${env.payload.handle} added +${env.payload.delta} ꜩ to the pot`);
      render();
    } else if (env.topic === 'pot:prop-new' && env.payload?.prop) {
      const incoming = env.payload.prop;
      if (!state.props.some((p) => p.id === incoming.id)) {
        state.props.unshift(incoming);
        state.props = state.props.slice(0, 8);
        haptic(20);
        toast(`New Table Prop: "${incoming.title}"`);
        render();
      }
    } else if (env.topic === 'pot:prop-vote' && env.payload) {
      const prop = state.props.find((p) => p.id === env.payload.propId);
      if (prop && env.payload.entry) {
        const prev = prop.status;
        prop.votes[env.payload.tz1] = env.payload.entry;
        evaluatePropStatus(prop);
        if (prev === 'open' && prop.status === 'passed') {
          playWinSfx();
          toast(`PASSED: "${prop.title}"`);
        }
        render();
      }
    } else if (env.topic === 'pot:sync-req') {
      const myPaid = state.contributions.get(getIdentity().tz1) || 0;
      if (myPaid > 0) {
        mesh.sendTo(env.from, 'pot:pitch', {
          tz1: getIdentity().tz1,
          handle: getIdentity().handle,
          delta: myPaid,
          total: myPaid,
        });
      }
    }
  });

  mesh.addEventListener('peers', () => render());
  mesh.addEventListener('peer-connected', () => {
    mesh.broadcast('pot:sync-req', {});
  });

  return {
    getSummary: getPotSummary,
    getPassedProps: () => state.props.filter((p) => p.status === 'passed'),
    mount(el) {
      container = el;
      render();
    },
    unmount() {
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
