/**
 * PointCast // Nouns Money — Banknote Crest & Series Note Generator
 *
 * Deterministically assigns each phone (from its Tezos `tz1` address) a
 * Nouns Money house-note crest & guilloche seal — zero noggles, inspired by
 * PointCast's Nouns Money Series 1 paper notes (Enjoy., KansasDAO Blue Note,
 * Nouns Reserve, Mint Press, Patio Press).
 */

export const HOUSE_NOTES = [
  {
    id: 'nouns-reserve',
    name: 'Nouns Reserve',
    series: 'SERIES 01',
    bg: '#e9f3e8',
    ink: '#163828',
    accent: '#2d6a4f',
    seal: '#d4a017',
    glyph: 'reserve',
  },
  {
    id: 'kansas-blue',
    name: 'KansasDAO Blue',
    series: 'BLUE NOTE',
    bg: '#e6effa',
    ink: '#132a4a',
    accent: '#1d4ed8',
    seal: '#f59e0b',
    glyph: 'star',
  },
  {
    id: 'enjoy-house',
    name: 'Enjoy. House',
    series: 'HOUSE NOTE',
    bg: '#fdf2e9',
    ink: '#3d1e12',
    accent: '#c2410c',
    seal: '#eab308',
    glyph: 'sun',
  },
  {
    id: 'pointcast-mint',
    name: 'PointCast Mint',
    series: 'MINT PROOF',
    bg: '#f3efe4',
    ink: '#18181b',
    accent: '#0f766e',
    seal: '#d97706',
    glyph: 'diamond',
  },
  {
    id: 'crimson-press',
    name: 'Evening Press',
    series: 'NIGHT NOTE',
    bg: '#fcebec',
    ink: '#3f1219',
    accent: '#b91c1c',
    seal: '#ca8a04',
    glyph: 'crest',
  },
  {
    id: 'gold-treasury',
    name: 'Table Treasury',
    series: 'GOLD NOTE',
    bg: '#fef7dd',
    ink: '#3a2a0a',
    accent: '#b45309',
    seal: '#1d4ed8',
    glyph: 'coin',
  },
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getNoteTraits(seedStr, variant = 0) {
  const h1 = hashString(`${seedStr}:${variant}`);
  const h2 = hashString(`serial:${seedStr}:${variant * 7 + 3}`);
  const note = HOUSE_NOTES[h1 % HOUSE_NOTES.length];
  const serial = String((h2 % 8999) + 1000);
  const denom = [1, 2, 5, 10, 20, 50][h2 % 6];
  return { note, serial, denom };
}

/** Back-compat alias kept for existing imports */
export const getNounTraits = getNoteTraits;

function renderGlyph(glyph, ink, accent, seal) {
  switch (glyph) {
    case 'star':
      return `<polygon points="16,5 18.9,12.2 26.5,12.7 20.6,17.5 22.5,25 16,20.8 9.5,25 11.4,17.5 5.5,12.7 13.1,12.2" fill="${accent}" stroke="${ink}" stroke-width="1.3"/>
              <circle cx="16" cy="16" r="2.6" fill="${seal}"/>`;
    case 'sun':
      return `<circle cx="16" cy="16" r="6.5" fill="${seal}" stroke="${ink}" stroke-width="1.4"/>
              <circle cx="16" cy="16" r="3" fill="${accent}"/>
              <path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.2 2.2M22.3 22.3l2.2 2.2M24.5 7.5l-2.2 2.2M9.7 22.3l-2.2 2.2" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>`;
    case 'diamond':
      return `<polygon points="16,4.5 26.5,16 16,27.5 5.5,16" fill="${accent}" stroke="${ink}" stroke-width="1.4"/>
              <polygon points="16,9.5 21.5,16 16,22.5 10.5,16" fill="${seal}" stroke="${ink}" stroke-width="1"/>`;
    case 'crest':
      return `<path d="M7.5 7h17v10c0 5-4 8.5-8.5 10C11.5 25.5 7.5 22 7.5 17V7z" fill="${accent}" stroke="${ink}" stroke-width="1.4"/>
              <path d="M11 11h10v5c0 2.6-2 4.6-5 5.8-3-1.2-5-3.2-5-5.8v-5z" fill="${seal}"/>`;
    case 'coin':
      return `<circle cx="16" cy="16" r="9.5" fill="${seal}" stroke="${ink}" stroke-width="1.4"/>
              <circle cx="16" cy="16" r="6.8" fill="none" stroke="${ink}" stroke-width="1" stroke-dasharray="2 1.5"/>
              <text x="16" y="20" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="900" fill="${ink}">ꜩ</text>`;
    case 'reserve':
    default:
      return `<rect x="6.5" y="7" width="19" height="18" rx="3" fill="${accent}" stroke="${ink}" stroke-width="1.4"/>
              <circle cx="16" cy="16" r="5.5" fill="${seal}" stroke="${ink}" stroke-width="1.2"/>
              <circle cx="16" cy="16" r="2" fill="${ink}"/>`;
  }
}

/**
 * Renders a crisp banknote medallion crest SVG (32x32 viewBox) for a member.
 */
export function renderNounSvg(seedStr, { variant = 0, size = 64, rounded = true } = {}) {
  const { note } = getNoteTraits(seedStr || 'note', variant);
  const r = rounded ? 5 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}" class="note-crest-svg">
    <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="${r}" fill="${note.bg}" stroke="${note.ink}" stroke-width="1.5"/>
    <rect x="3" y="3" width="26" height="26" rx="${Math.max(0, r - 2)}" fill="none" stroke="${note.accent}" stroke-width="0.9" stroke-dasharray="2 1.5" opacity="0.65"/>
    ${renderGlyph(note.glyph, note.ink, note.accent, note.seal)}
  </svg>`;
}

/**
 * Renders a horizontal Nouns Money paper banknote SVG (for Pass the Note & Stamps).
 */
export function renderBanknoteSvg(seedStr, { variant = 0, title = 'TABLE HOUSE NOTE', amount = '', serialOverride = '' } = {}) {
  const { note, serial, denom } = getNoteTraits(seedStr || 'house', variant);
  const sn = serialOverride || `NM-${serial}`;
  const valLabel = amount || `${denom} ꜩ`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 154" class="banknote-svg">
    <rect x="3" y="3" width="314" height="148" rx="12" fill="${note.bg}" stroke="${note.ink}" stroke-width="3"/>
    <rect x="10" y="10" width="300" height="134" rx="8" fill="none" stroke="${note.accent}" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="16" y="16" width="288" height="122" rx="5" fill="none" stroke="${note.ink}" stroke-width="1"/>
    <text x="26" y="34" font-family="ui-monospace, monospace" font-size="9.5" font-weight="800" fill="${note.accent}" letter-spacing="1.2">POINTCAST // NOUNS MONEY</text>
    <text x="294" y="34" font-family="ui-monospace, monospace" font-size="9.5" font-weight="800" fill="${note.ink}" text-anchor="end">${escapeXml(sn)}</text>
    <g transform="translate(26, 48) scale(1.85)">${renderGlyph(note.glyph, note.ink, note.accent, note.seal)}</g>
    <text x="102" y="72" font-family="Georgia, 'Times New Roman', serif" font-size="18" font-weight="800" fill="${note.ink}">${escapeXml(note.name)}</text>
    <text x="102" y="92" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${note.accent}">${escapeXml(title.slice(0, 26))}</text>
    <rect x="226" y="54" width="68" height="44" rx="8" fill="${note.ink}"/>
    <text x="260" y="83" font-family="ui-monospace, monospace" font-size="18" font-weight="900" fill="${note.bg}" text-anchor="middle">${escapeXml(valLabel)}</text>
    <line x1="26" y1="118" x2="294" y2="118" stroke="${note.ink}" stroke-width="0.9" opacity="0.35"/>
    <text x="26" y="131" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="${note.ink}">${escapeXml(note.series)} · LOCAL TABLE EDITION</text>
    <text x="294" y="131" font-family="ui-monospace, monospace" font-size="8.5" font-weight="700" fill="${note.accent}" text-anchor="end">ZERO CASH · ART &amp; TAB</text>
  </svg>`;
}

/**
 * Computes minimum peer-to-peer settlements so friends know exactly who owes whom.
 * Each member has `{ tz1, handle, paid }` (in XTZ).
 */
export function computePotSettlement(members) {
  if (!members || members.length === 0) {
    return { total: 0, perPerson: 0, transfers: [] };
  }
  const total = round2(members.reduce((sum, m) => sum + (Number(m.paid) || 0), 0));
  const perPerson = round2(total / members.length);

  const debtors = [];
  const creditors = [];
  for (const m of members) {
    const diff = round2((Number(m.paid) || 0) - perPerson);
    if (diff < -0.01) debtors.push({ ...m, owes: -diff });
    else if (diff > 0.01) creditors.push({ ...m, gets: diff });
  }

  debtors.sort((a, b) => b.owes - a.owes);
  creditors.sort((a, b) => b.gets - a.gets);

  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i];
    const c = creditors[j];
    const amt = round2(Math.min(d.owes, c.gets));
    if (amt > 0.01) {
      transfers.push({
        fromHandle: d.handle,
        fromTz1: d.tz1,
        toHandle: c.handle,
        toTz1: c.tz1,
        amount: amt,
      });
    }
    d.owes = round2(d.owes - amt);
    c.gets = round2(c.gets - amt);
    if (d.owes <= 0.01) i++;
    if (c.gets <= 0.01) j++;
  }

  return { total, perPerson, transfers };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function escapeXml(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
}
