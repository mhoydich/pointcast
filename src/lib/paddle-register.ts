// The Paddle Register — one permanent page per paddle line.
//
// The labs (John Kew, Pickleball Effect, Pickleball Studio, Matt's) measure
// paddles. The register keeps the other record: what exists, when it
// launched, where it is legal, what it is made of, what happened to it
// since, and where to read each lab's numbers. Every fact carries a source.
//
// Data: the 2026 calendar (src/data/paddle-calendar.json) plus
// src/data/paddle-register.json, which holds the per-paddle enrichment
// (variants, core layers, timeline, status, lab links), the 2024–25 backfill,
// and `recent`: paddles added after the calendar's as-of date.

import calendar from '../data/paddle-calendar.json';
import register from '../data/paddle-register.json';
import { BUILDS, hostOf, type Build } from './paddle-calendar';

export const PADDLE_REGISTER_URL = 'https://pointcast.xyz/paddles';
export const PADDLE_BAG_URL = 'https://tez-rally.pages.dev/bag/';
export const PADDLE_REGISTER_BLOCK = '0598';

export interface Variant {
  name?: string; shape?: string | null; lengthIn?: number | string | null; widthIn?: number | string | null; handleIn?: number | string | null;
  thicknessMm?: number | null; weightOz?: string | null; sw?: number | string | null; tw?: number | string | null; specSource?: string | null;
  /** Grip circumference in inches, as the maker publishes it. */
  gripIn?: number | null;
}
export interface TimelineEvent { date: string; precision?: string; kind: string; text: string; source?: string | null }
export interface LabLink { lab: string; kind?: string; url: string }
export interface Status {
  usap: string; usapSource?: string | null; upaa: string; upaaSource?: string | null;
  quiet?: boolean; patent?: string; investigation?: string | null; lifecycle?: string;
  /** The name and model number each list prints for this paddle, and the date the list says it was added. */
  usapListedAs?: string | null; usapDate?: string | null; upaaListedAs?: string | null; upaaDate?: string | null;
  /** The day each status was last compared against that body's official list. Falls back to the register's asOf. */
  usapChecked?: string | null; upaaChecked?: string | null;
}
/** A price seen on a named page on a named day; list price at launch stays in msrp. */
export interface PriceSeen { usd: number; date: string; source: string; note?: string | null }
export interface Paddle {
  id: string; brand: string; model: string; short: string; year: number;
  date: string; precision: string; dateLabel: string; status: string;
  msrp: number | null; msrpLabel?: string; build: Build; thickness: string; shapes: string;
  tech: string; specs: string; usap: string; upaa: string; certNote?: string; pro: string; take: string;
  sources: string[]; confidence: string;
  productUrl?: string | null; variants: Variant[]; core: { layers: string[]; face?: string; edge?: string; source?: string };
  timeline: TimelineEvent[]; reg: Status; labs: LabLink[]; colorways: string[]; madeIn?: string | null; warranty?: string | null; notes?: string | null;
  currentPrice?: PriceSeen | null;
}

type Raw = Record<string, any>;
const enrich = (register as Raw).enrich as Record<string, Raw>;
const backfill = ((register as Raw).backfill as Raw[]) ?? [];
// Paddles added after the 2026 calendar's snapshot date; same row shape as backfill.
const recent = ((register as Raw).recent as Raw[]) ?? [];

export const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const clean = <T,>(list: T[] | undefined | null): T[] => (Array.isArray(list) ? list.filter(Boolean) : []);
const isoDay = (v: unknown): string | null => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
const priceSeen = (v: any): PriceSeen | null =>
  v && typeof v.usd === 'number' && isoDay(v.date) && typeof v.source === 'string' && /^https:\/\//.test(v.source)
    ? { usd: v.usd, date: v.date, source: v.source, note: typeof v.note === 'string' ? v.note : null }
    : null;

function build(raw: Raw): Paddle {
  const own = enrich[raw.id];
  // backfill rows carry their own enrichment; their status object lives under statusInfo
  const e: Raw = own ?? { ...raw, status: raw.statusInfo };
  // The 2026 calendar is a dated snapshot (its meta.asOf). A row it still calls upcoming has shipped
  // once the register's own lifecycle says so; the register pages follow the register.
  if (raw.status === 'upcoming' && e.status?.lifecycle && e.status.lifecycle !== 'upcoming') raw = { ...raw, status: 'released' };
  const lifecycleFallback = raw.status === 'upcoming' ? 'upcoming' : raw.status === 'limited' ? 'limited' : 'current';
  const reg: Status = {
    usap: e.status?.usap && e.status.usap !== 'unknown' ? e.status.usap : raw.usap ?? 'unknown',
    usapSource: e.status?.usapSource ?? null,
    upaa: e.status?.upaa && e.status.upaa !== 'unknown' ? e.status.upaa : raw.upaa ?? 'unknown',
    upaaSource: e.status?.upaaSource ?? null,
    quiet: Boolean(e.status?.quiet),
    patent: e.status?.patent ?? 'none-known',
    investigation: e.status?.investigation ?? null,
    lifecycle: e.status?.lifecycle ?? lifecycleFallback,
    usapListedAs: e.status?.usapListedAs ?? null, usapDate: isoDay(e.status?.usapDate),
    upaaListedAs: e.status?.upaaListedAs ?? null, upaaDate: isoDay(e.status?.upaaDate),
    usapChecked: isoDay(e.status?.usapChecked), upaaChecked: isoDay(e.status?.upaaChecked),
  };
  const launch: TimelineEvent = {
    date: raw.date, precision: raw.precision, kind: raw.status === 'upcoming' ? 'upcoming' : 'launch',
    text: raw.status === 'upcoming' ? `On sale ${raw.dateLabel}.` : `Launch: ${raw.dateLabel}.`, source: raw.sources?.[0] ?? null,
  };
  const events = clean<TimelineEvent>(e.timeline).filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.date) && t.text);
  const hasLaunch = events.some((t) => ['launch', 'ship', 'preorder'].includes(t.kind));
  const timeline = [...events, ...(hasLaunch ? [] : [launch])].sort((a, b) => a.date.localeCompare(b.date));
  return {
    ...(raw as Paddle),
    short: raw.short || `${raw.brand} ${raw.model}`,
    year: Number(raw.date.slice(0, 4)),
    pro: raw.pro ?? '', specs: raw.specs ?? '', thickness: raw.thickness ?? '', shapes: raw.shapes ?? '',
    productUrl: e.productUrl ?? null,
    variants: clean<Variant>(e.variants),
    core: { layers: clean<string>(e.core?.layers), face: e.core?.face ?? '', edge: e.core?.edge ?? '', source: e.core?.source ?? '' },
    timeline, reg,
    labs: clean<LabLink>(e.labs).filter((l) => /^https:\/\//.test(l.url)),
    colorways: clean<string>(e.colorways), madeIn: e.madeIn ?? null, warranty: e.warranty ?? null, notes: e.notes ?? null,
    currentPrice: priceSeen(e.currentPrice),
  };
}

export const PADDLES: Paddle[] = [...backfill, ...(calendar.releases as Raw[]), ...recent]
  .map(build)
  .sort((a, b) => b.date.localeCompare(a.date));

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** A short launch label that only claims the precision the date has. */
export const whenLabel = (p: { date: string; precision: string }): string => {
  const y = p.date.slice(0, 4), m = Number(p.date.slice(5, 7)), d = Number(p.date.slice(8, 10));
  if (p.precision === 'day') return `${MON[m - 1]} ${d}, ${y}`;
  if (p.precision === 'month') return `${MON[m - 1]} ${y}`;
  return `Q${Math.ceil(m / 3)} ${y}`;
};

export const paddleById = (id: string) => PADDLES.find((p) => p.id === id);
export const paddleUrl = (p: { id: string }) => `/paddles/${p.id}`;
export const brandUrl = (brand: string) => `/paddles/brand/${slug(brand)}`;

/** The variant a page leads with: the first one that publishes its own outline. */
export const leadVariant = (p: Paddle): Variant | undefined =>
  p.variants.find((v) => typeof v.lengthIn === 'number' && typeof v.widthIn === 'number') ?? p.variants[0];

/** Distinct outlines worth drawing, one per shape, capped. */
export function plateVariants(p: Paddle, cap = 3): Variant[] {
  const seen = new Set<string>();
  const out: Variant[] = [];
  for (const v of p.variants) {
    const key = `${(v.shape || '').toLowerCase()}|${v.lengthIn}|${v.widthIn}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(v);
    if (out.length >= cap) break;
  }
  return out.length ? out : [{ shape: p.shapes, thicknessMm: Number.parseFloat(p.thickness) || null }];
}

export const CERT_WORDS: Record<string, string> = {
  yes: 'Approved', no: 'Not on the list', pending: 'Pending', split: 'Some variants', unknown: 'Not confirmed here',
};
export const PATENT_WORDS: Record<string, string> = {
  'none-known': 'No patent action known',
  'own-patent': 'Brand holds core patents',
  'licensed-joola': "Licensed under JOOLA's patents",
  'named-joola-settled': "Brand settled JOOLA's patent case",
  'named-joola-holdout': "Brand is contesting JOOLA's patent case",
  'named-joola-default': "Brand has not answered JOOLA's patent case",
};
export const LIFECYCLE_WORDS: Record<string, string> = {
  current: 'Current', limited: 'Limited run', 'phasing-out': 'Phasing out', upcoming: 'Not out yet', discontinued: 'Discontinued',
};

export interface BrandFile {
  brand: string; slug: string; paddles: Paddle[];
  file?: { hq?: string; founded?: string; owner?: string; lines?: string; pros?: string; cadence?: string; story?: string };
}
const files = [...(calendar.companies as Raw[]), ...(((register as Raw).companies as Raw[]) ?? [])];
export const BRANDS: BrandFile[] = [...new Set(PADDLES.map((p) => p.brand))]
  .sort((a, b) => a.localeCompare(b))
  .map((brand) => ({ brand, slug: slug(brand), paddles: PADDLES.filter((p) => p.brand === brand), file: files.find((c) => c.brand === brand) }));

/** Same brand first, then nearest list price in the same build. */
export function neighbours(p: Paddle, n = 6): Paddle[] {
  const sameBrand = PADDLES.filter((q) => q.brand === p.brand && q.id !== p.id);
  const nearPrice = PADDLES.filter((q) => q.brand !== p.brand && q.msrp != null && p.msrp != null)
    .sort((a, b) => Math.abs((a.msrp as number) - (p.msrp as number)) - Math.abs((b.msrp as number) - (p.msrp as number)) || b.date.localeCompare(a.date));
  return [...sameBrand, ...nearPrice].slice(0, n);
}

export const REGISTER_STATS = {
  paddles: PADDLES.length,
  brands: BRANDS.length,
  years: [...new Set(PADDLES.map((p) => p.year))].sort(),
  withOutline: PADDLES.filter((p) => p.variants.some((v) => typeof v.lengthIn === 'number' && typeof v.widthIn === 'number')).length,
  labLinks: PADDLES.reduce((sum, p) => sum + p.labs.length, 0),
  events: PADDLES.reduce((sum, p) => sum + p.timeline.length, 0),
  asOf: calendar.meta.asOf,
};

export const publicPaddle = (p: Paddle) => ({
  id: p.id, url: `${PADDLE_REGISTER_URL}/${p.id}`, brand: p.brand, model: p.model, year: p.year,
  launch: { date: p.date, precision: p.precision, label: p.dateLabel }, lifecycle: p.reg.lifecycle,
  listPriceUsd: p.msrp, listPriceLabel: p.msrpLabel ?? null, build: p.build, buildLabel: BUILDS[p.build].label,
  thickness: p.thickness, shapes: p.shapes, pro: p.pro || null, summary: p.take, construction: p.tech,
  core: p.core, variants: p.variants, status: p.reg, certNote: p.certNote ?? null, timeline: p.timeline, labs: p.labs,
  colorways: p.colorways, madeIn: p.madeIn, warranty: p.warranty, notes: p.notes, productUrl: p.productUrl, currentPrice: p.currentPrice ?? null,
  quickAnswers: quickAnswers(p),
  sources: p.sources, confidence: p.confidence, image: `https://pointcast.xyz/images/og/paddles/${p.id}.png`,
});

// ── v2 ─────────────────────────────────────────────────────────────────────

export interface Change { date: string; kind: string; paddle: string | null; text: string; source?: string | null }
export const CHANGES: Change[] = (((register as Raw).changes as Change[]) ?? [])
  .filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date) && c.text)
  .sort((a, b) => b.date.localeCompare(a.date));
export const CHANGE_WORDS: Record<string, string> = {
  added: 'ADDED', shipped: 'SHIPPED', approved: 'APPROVED', delisted: 'DELISTED', price: 'PRICE', corrected: 'CORRECTED', signed: 'SIGNED', policy: 'POLICY',
};
export const changesFor = (id: string) => CHANGES.filter((c) => c.paddle === id);

/** Legal buckets per rulebook. "on" means the source list carried it on asOf. */
export type LegalBucket = 'on' | 'some' | 'pending' | 'off' | 'unknown';
export const legalUsap = (p: Paddle): LegalBucket =>
  p.reg.usap === 'yes' ? 'on' : p.reg.usap === 'split' ? 'some' : p.reg.usap === 'pending' ? 'pending' : p.reg.usap === 'no' ? 'off' : 'unknown';
export const legalUpaa = (p: Paddle): LegalBucket =>
  p.reg.upaa === 'yes' ? 'on' : p.reg.upaa === 'split' ? 'some' : p.reg.upaa === 'pending' ? 'pending' : p.reg.upaa === 'no' ? 'off' : 'unknown';
/** Paddles legal under one rulebook and not the other, with the reason the record gives. */
export const splitRulebook = (): { paddle: Paddle; usap: LegalBucket; upaa: LegalBucket; why: string }[] =>
  PADDLES.filter((p) => (legalUsap(p) === 'off' && legalUpaa(p) === 'on') || (legalUsap(p) === 'on' && legalUpaa(p) === 'off') || legalUsap(p) === 'some' || legalUpaa(p) === 'some')
    .map((p) => ({
      paddle: p, usap: legalUsap(p), upaa: legalUpaa(p),
      why: p.certNote
        || (legalUpaa(p) === 'off' && p.reg.upaaChecked ? `No row for it on the UPA-A list read ${p.reg.upaaChecked}.` : '')
        || (legalUsap(p) === 'off' && p.reg.usapChecked ? `No entry for it on the USA Pickleball list searched ${p.reg.usapChecked}.` : '')
        || 'No reason on file.',
    }));

/** Who plays what: one row per pro named on a paddle, joined to the signings table. */
export interface ProRow { player: string; paddle: Paddle; from: string | null; note: string | null }
export const PRO_ROWS: ProRow[] = PADDLES.flatMap((p) =>
  (p.pro || '')
    .split('·')
    .map((s) => s.replace(/\(.*?\)/g, '').trim())
    .filter(Boolean)
    .map((player) => {
      const move = (calendar.moves as { player: string; from: string; to: string; note: string }[]).find((m) => m.player.split('·').map((x) => x.trim()).includes(player));
      return { player, paddle: p, from: move?.from || null, note: move?.note || null };
    }),
).sort((a, b) => a.player.localeCompare(b.player));

/** The rows a compare table needs, plain values only. */
export const compareRow = (p: Paddle) => ({
  id: p.id, brand: p.brand, model: p.model, year: p.year, url: paddleUrl(p),
  launch: whenLabel(p), price: p.msrpLabel ?? (p.msrp == null ? 'n/a' : `$${p.msrp}`), build: BUILDS[p.build].label, color: BUILDS[p.build].color,
  thickness: p.thickness || '—', shapes: p.shapes || '—', usap: CERT_WORDS[p.reg.usap], upaa: CERT_WORDS[p.reg.upaa], quiet: p.reg.quiet ? 'Listed' : 'Not listed',
  layers: p.core.layers, face: p.core.face || '—', lead: leadVariant(p),
  variants: p.variants.filter((v) => typeof v.lengthIn === 'number' || v.sw || v.tw).map((v) => ({ name: v.name || v.shape || '', dims: typeof v.lengthIn === 'number' && typeof v.widthIn === 'number' ? `${v.lengthIn} × ${v.widthIn} in` : '—', handle: typeof v.handleIn === 'number' ? `${v.handleIn} in` : '—', sw: v.sw ?? '—', tw: v.tw ?? '—', lab: v.specSource ? hostOf(v.specSource) : '' })),
  labs: p.labs.map((l) => ({ lab: l.lab, url: l.url })),
});

// ── Quick answers ──────────────────────────────────────────────────────────
// Plain-sentence answers to the questions people search about a paddle, built
// only from register fields. A question whose field is empty gets no answer:
// nothing here estimates, and the FAQ structured data on the page is made from
// exactly this list, so it can never say more than the page does.

export interface QuickAnswer { id: string; q: string; a: string; sources: string[] }

const dayLabel = (iso: string) => `${MON[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;
const oz = (w: string) => {
  const t = String(w).trim();
  if (/\boz\b/i.test(t)) return t;
  const m = /^([\d.]+(?:\s*[-–]\s*[\d.]+)?)(.*)$/.exec(t);
  return m ? `${m[1].replace(/\s*-\s*/, '–')} oz${m[2]}` : t;
};
const uniq = (list: (string | null | undefined)[]) => [...new Set(list.filter((x): x is string => typeof x === 'string' && /^https:\/\//.test(x)))];
const variantLabel = (v: Variant) => v.name || v.shape || 'This version';

/** The day an approval answer can vouch for: the record's own check against that list, else the register snapshot. */
export const statusCheckedOn = (p: Paddle, body?: 'usap' | 'upaa') =>
  (body === 'usap' ? p.reg.usapChecked : body === 'upaa' ? p.reg.upaaChecked : [p.reg.usapChecked, p.reg.upaaChecked].filter(Boolean).sort()[0]) || REGISTER_STATS.asOf;

function approvalAnswer(p: Paddle, body: 'usap' | 'upaa'): QuickAnswer | null {
  const name = `${p.brand} ${p.model}`;
  const value = body === 'usap' ? p.reg.usap : p.reg.upaa;
  const source = body === 'usap' ? p.reg.usapSource : p.reg.upaaSource;
  const listedAs = body === 'usap' ? p.reg.usapListedAs : p.reg.upaaListedAs;
  const added = body === 'usap' ? p.reg.usapDate : p.reg.upaaDate;
  const list = body === 'usap' ? "USA Pickleball's approved paddle list" : "the UPA-A certified paddle list";
  const q = body === 'usap' ? `Is the ${name} USA Pickleball approved?` : `Is the ${name} approved for the PPA Tour and MLP (UPA-A)?`;
  const checked = dayLabel(statusCheckedOn(p, body));
  const note = p.certNote ? ` ${p.certNote}` : '';
  let a: string;
  if (value === 'yes') a = `Yes. It is on ${list}${listedAs ? ` as "${listedAs}"` : ''}${added ? `, added ${dayLabel(added)}` : ''}. Status as of ${checked}.`;
  else if (value === 'no') a = `No. The register did not find it on ${list} when it checked on ${checked}.${note}`;
  else if (value === 'split') a = `Only some versions are on ${list}, as of ${checked}.${note}`;
  else if (value === 'pending') a = `Not yet. The register marks it pending for ${list} as of ${checked}.${note}`;
  else return null;
  return { id: `${body}-approved`, q, a, sources: uniq([source]) };
}

export function quickAnswers(p: Paddle): QuickAnswer[] {
  const out: QuickAnswer[] = [];
  const name = `${p.brand} ${p.model}`;
  for (const body of ['usap', 'upaa'] as const) {
    const ans = approvalAnswer(p, body);
    if (ans) out.push(ans);
  }

  // Only numbers that carry their own source answer a question.
  const weighed = p.variants.filter((v) => v.weightOz && String(v.weightOz).trim() && v.specSource && /^https:\/\//.test(v.specSource));
  if (weighed.length) {
    const hosts = [...new Set(weighed.map((v) => hostOf(v.specSource as string)))];
    const parts = weighed.map((v) => `${weighed.length > 1 ? `${variantLabel(v)}: ` : ''}${oz(String(v.weightOz))}${hosts.length > 1 ? ` (per ${hostOf(v.specSource as string)})` : ''}`);
    out.push({ id: 'weight', q: `How much does the ${name} weigh?`, a: `${weighed.length > 1 ? 'Published weights:' : 'The published weight is'} ${parts.join('; ')}${hosts.length === 1 && weighed.length > 1 ? `, all per ${hosts[0]}` : ''}. Weight varies from unit to unit.`, sources: uniq(weighed.map((v) => v.specSource)) });
  }

  const sized = p.variants.find((v) => typeof v.lengthIn === 'number' && typeof v.widthIn === 'number' && v.specSource && /^https:\/\//.test(v.specSource));
  if (sized) {
    const bits: string[] = [];
    if (typeof sized.handleIn === 'number') bits.push(`a ${sized.handleIn} in handle`);
    if (typeof sized.gripIn === 'number') bits.push(`a ${sized.gripIn} in grip circumference`);
    if (typeof sized.thicknessMm === 'number') bits.push(`a ${sized.thicknessMm} mm core`);
    const extra = bits.length ? `, with ${bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits.at(-1)}` : bits[0]}` : '';
    out.push({ id: 'size', q: `How big is the ${name}?`, a: `${p.variants.length > 1 ? `The ${variantLabel(sized)} is` : 'It is'} ${sized.lengthIn} in long and ${sized.widthIn} in wide${extra}.`, sources: uniq([sized.specSource]) });
  }

  if (p.variants.length > 1) {
    const describe = (v: Variant) => {
      const f: string[] = [];
      if (v.shape) f.push(String(v.shape).toLowerCase());
      if (typeof v.lengthIn === 'number' && typeof v.widthIn === 'number') f.push(`${v.lengthIn} × ${v.widthIn} in`);
      if (typeof v.thicknessMm === 'number') f.push(`${v.thicknessMm} mm`);
      if (v.weightOz) f.push(oz(String(v.weightOz)));
      return f.length ? `${variantLabel(v)}: ${f.join(', ')}` : '';
    };
    const sourced = p.variants.filter((v) => v.specSource && /^https:\/\//.test(v.specSource));
    const lines = sourced.map(describe).filter(Boolean);
    if (lines.length > 1) out.push({ id: 'variants', q: `What is the difference between the ${name} versions?`, a: `The register has ${p.variants.length} versions${sourced.length < p.variants.length ? `, ${sourced.length} with sourced specs` : ''}. ${lines.join('. ')}.`, sources: uniq(sourced.map((v) => v.specSource)) });
  }

  if (p.date) {
    const detail = p.dateLabel.includes('·') ? p.dateLabel.split('·').slice(1).join('·').trim() : '';
    const when = whenLabel(p);
    const a = p.status === 'upcoming'
      ? `It is due on sale ${p.precision === 'day' ? 'on' : 'in'} ${when}${detail ? ` (${detail})` : ''}.`
      : `It came out ${p.precision === 'day' ? 'on' : 'in'} ${when}${detail ? ` (${detail})` : ''}.`;
    out.push({ id: 'release', q: p.status === 'upcoming' ? `When does the ${name} come out?` : `When did the ${name} come out?`, a, sources: uniq([p.timeline.find((t) => ['launch', 'preorder', 'ship', 'upcoming'].includes(t.kind))?.source, p.sources[0]]).slice(0, 1) });
  }

  if (p.msrp != null || p.currentPrice) {
    const parts: string[] = [];
    if (p.msrp != null) parts.push(`List price at launch: ${p.msrpLabel || `$${p.msrp}`}.`);
    const cut = CHANGES.find((c) => c.paddle === p.id && c.kind === 'price');
    if (p.currentPrice) parts.push(`On ${dayLabel(p.currentPrice.date)}, ${hostOf(p.currentPrice.source)} listed it at $${p.currentPrice.usd}${p.currentPrice.note ? ` (${p.currentPrice.note})` : ''}.`);
    else if (cut) parts.push(`Price change, ${dayLabel(cut.date)}: ${cut.text}`);
    parts.push('Retail prices move; check the seller.');
    out.push({ id: 'price', q: `How much does the ${name} cost?`, a: parts.join(' '), sources: uniq([p.currentPrice?.source, cut?.source, p.productUrl]) });
  }
  return out;
}
