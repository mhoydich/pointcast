/**
 * Screen 3: NOTE — 1-Tap Co-Signed PointCast × Nouns Money Night Edition Note
 *
 * Stitches every friend's banknote crest + Table Pot total + passed Table Props
 * into a collectible PointCast × Nouns Money paper note, co-signed across phones
 * with Ed25519 and ready to anchor on Tezos (TzStamp / Passport).
 */

import { signPayload, verifyPayloadSignature, buildTezosReceipt, shortTz } from '../tezos-crypto.js';
import { renderNounSvg } from '../noun-avatar.js';

export function createStampMode(ctx) {
  const { mesh, getIdentity, getPotMode, onSaveReceipt, toast, haptic, playWinSfx } = ctx;

  const state = {
    title: 'Friday House Note',
    witnesses: new Map(),
    receipt: null,
  };

  let container = null;

  async function coSignNight() {
    const id = getIdentity();
    const pot = getPotMode().getSummary();
    const attestation = {
      schema: 'pointcast.nouns-money-note/v1',
      roomCode: mesh.roomCode,
      title: state.title.trim() || 'PointCast House Note',
      potTotalXtz: pot.pitched,
      signerTz1: id.tz1,
      handle: id.handle,
      variant: id.nounVariant || 0,
      date: new Date().toISOString().slice(0, 10),
    };
    const sig = await signPayload(id, attestation);
    const entry = {
      attestation,
      tz1: sig.tz1,
      edpk: sig.edpk,
      edsig: sig.edsig,
      handle: id.handle,
      variant: id.nounVariant || 0,
    };
    state.witnesses.set(id.tz1, entry);
    mesh.broadcast('nstamp:sign', { title: state.title, entry });

    const allWitnesses = Array.from(state.witnesses.values());
    const passedProps = getPotMode().getPassedProps().map((p) => p.title);
    const receipt = await buildTezosReceipt({
      kind: 'nouns-money-edition',
      title: state.title.trim() || `House Note (${mesh.roomCode})`,
      roomCode: mesh.roomCode,
      witnesses: allWitnesses,
      artifactData: {
        potTotalXtz: pot.pitched,
        passedProps,
        signers: allWitnesses.map((w) => ({ handle: w.handle, tz1: w.tz1, variant: w.variant })),
      },
    });
    state.receipt = receipt;
    onSaveReceipt(receipt);
    playWinSfx();
    haptic([20, 35, 20]);
    toast('Co-signed Nouns Money Edition for Tezos');
    render();
  }

  function buildPosterSvg() {
    const members = mesh.getAllMembersIncludingSelf();
    const pot = getPotMode().getSummary();
    const passed = getPotMode().getPassedProps();
    const w = 328;
    const crestSize = 54;
    const cols = Math.min(4, Math.max(1, members.length));
    const rows = Math.ceil(members.length / cols);
    const rowW = cols * crestSize + (cols - 1) * 10;
    const startX = (w - rowW) / 2;
    const h = 118 + rows * (crestSize + 24) + 58;

    const crewMarkup = members
      .map((m, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = startX + col * (crestSize + 10);
        const y = 84 + row * (crestSize + 24);
        const signed = state.witnesses.has(m.tz1);
        const inner = renderNounSvg(m.tz1, { variant: m.nounVariant || 0, size: crestSize, rounded: true })
          .replace(/^<svg[^>]*>/, '')
          .replace(/<\/svg>$/, '');
        return `
          <g transform="translate(${x}, ${y})">
            <svg width="${crestSize}" height="${crestSize}" viewBox="0 0 32 32">${inner}</svg>
            ${signed ? `<circle cx="${crestSize - 3}" cy="3" r="7.5" fill="#16a34a" stroke="#162820" stroke-width="1.8"/><text x="${crestSize - 3}" y="6.5" font-size="9.5" font-weight="900" fill="#ffffff" text-anchor="middle">✓</text>` : ''}
            <text x="${crestSize / 2}" y="${crestSize + 14}" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="#162820" text-anchor="middle">${escapeXml(m.handle.slice(0, 10))}</text>
          </g>
        `;
      })
      .join('');

    const footerNote = passed.length
      ? `${passed.length} PROP(S) PASSED · ${pot.pitched.toFixed(1)} ꜩ TABLE POT`
      : `${pot.pitched.toFixed(1)} ꜩ TABLE POT · ${members.length} SIGNER(S)`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="poster-svg">
      <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="14" fill="#f4efe2" stroke="#162820" stroke-width="3.5"/>
      <rect x="11" y="11" width="${w - 22}" height="${h - 22}" rx="9" fill="none" stroke="#2d6a4f" stroke-width="1.4" stroke-dasharray="5 3"/>
      <rect x="18" y="18" width="${w - 36}" height="28" rx="6" fill="#162820"/>
      <text x="28" y="36" font-family="ui-monospace, monospace" font-size="10.5" font-weight="800" fill="#f4efe2" letter-spacing="1">POINTCAST // NOUNS MONEY</text>
      <text x="${w - 28}" y="36" font-family="ui-monospace, monospace" font-size="10" font-weight="800" fill="#f2c94c" text-anchor="end">${escapeXml(mesh.roomCode)}</text>
      <text x="${w / 2}" y="68" font-family="Georgia, 'Times New Roman', serif" font-size="18" font-weight="800" fill="#162820" text-anchor="middle">${escapeXml((state.title || 'Friday House Note').slice(0, 26))}</text>
      ${crewMarkup}
      <line x1="20" y1="${h - 48}" x2="${w - 20}" y2="${h - 48}" stroke="#162820" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="${w / 2}" y="${h - 30}" font-family="ui-monospace, monospace" font-size="9.5" font-weight="800" fill="#162820" text-anchor="middle">${escapeXml(footerNote)}</text>
      <text x="${w / 2}" y="${h - 15}" font-family="ui-monospace, monospace" font-size="8" fill="#4b5e54" text-anchor="middle">TEZOS // ${state.receipt ? state.receipt.sha256.slice(0, 18) + '…' : 'TAP CO-SIGN TO ISSUE NOTE'}</text>
    </svg>`;
  }

  function downloadSvg() {
    const blob = new Blob([buildPosterSvg()], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pointcast-nouns-money-${mesh.roomCode.toLowerCase()}.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function render() {
    if (!container) return;
    const members = mesh.getAllMembersIncludingSelf();
    const signedCount = state.witnesses.size;

    container.innerHTML = `
      <section class="ncard stamp-card">
        <div class="ncard-head">
          <span class="pill-tag pill-green">HOUSE NOTE EDITION</span>
          <span class="status-pill ${signedCount >= members.length && signedCount > 0 ? 'st-passed' : 'st-open'}">
            ${signedCount}/${members.length} SIGNED
          </span>
        </div>

        <input id="ns-title" type="text" maxlength="28" value="${escapeAttr(state.title)}" placeholder="Title tonight's house note…" class="big-input" />

        <div class="poster-wrap">${buildPosterSvg()}</div>

        <button type="button" class="nbtn nbtn-blue nbtn-xl" id="ns-sign">
          ${state.witnesses.has(getIdentity().tz1) ? '✓ Co-Signed! Tap to Update' : 'Co-Sign Note on Tezos'}
        </button>

        <div class="stamp-actions">
          <button type="button" class="nbtn nbtn-ink nbtn-sm" id="ns-download">Save Note SVG</button>
          ${
            state.receipt
              ? `<a class="nbtn nbtn-gold nbtn-sm" href="${state.receipt.tzStampUrl}" target="_blank" rel="noopener">Anchor on TzStamp ↗</a>`
              : ''
          }
        </div>
      </section>
    `;

    container.querySelector('#ns-title')?.addEventListener('input', (e) => {
      state.title = e.target.value;
    });
    container.querySelector('#ns-sign')?.addEventListener('click', coSignNight);
    container.querySelector('#ns-download')?.addEventListener('click', downloadSvg);
  }

  mesh.addEventListener('message', async (ev) => {
    const env = ev.detail;
    if (env.topic === 'nstamp:sign' && env.payload?.entry) {
      const { entry, title } = env.payload;
      const check = await verifyPayloadSignature(entry.attestation, entry);
      if (!check.valid) return;
      if (title && state.witnesses.size === 0) state.title = title;
      state.witnesses.set(entry.tz1, entry);
      toast(`${entry.handle || shortTz(entry.tz1)} co-signed the house note ✓`);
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
function escapeXml(s) {
  return escapeHtml(s);
}
