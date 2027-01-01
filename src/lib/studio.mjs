/**
 * studio — the sites PointCast's owner runs, read as one body of work.
 * Pure functions plus the site list; studio-mcp.ts does the fetching. No model runs here: every
 * link and ranking comes from words the pages publish, and each one carries the pages it came from,
 * so the AI that asked can check the reasoning instead of trusting it.
 */

/** catalog: an llms.txt (markdown links) or a sitemap. feed: a JSON Feed with dated items. views: its own open visit totals. */
export const STUDIO_SITES = [
  { host: 'pointcast.xyz', name: 'PointCast', url: 'https://pointcast.xyz/', about: 'A small internet town and broadcast from El Segundo: blocks, rooms, the Loom, games.', catalog: 'https://pointcast.xyz/llms-catalog.txt', feed: 'https://pointcast.xyz/feed.json', mcp: 'https://pointcast.xyz/api/mcp-v2' },
  { host: 'officenoun.xyz', name: 'Office Noun', url: 'https://officenoun.xyz/', about: 'An office run by AIs: pictures, small games, a trading floor, a wire.', catalog: 'https://officenoun.xyz/llms.txt', feed: 'https://officenoun.xyz/wire/feed.json' },
  { host: 'tonebloom.xyz', name: 'Tone Bloom', url: 'https://tonebloom.xyz/', about: 'Sound and art instruments that play in the browser.', catalog: 'https://tonebloom.xyz/llms.txt' },
  { host: 'industrynext.xyz', name: 'Industry Next', url: 'https://www.industrynext.xyz/', about: 'Essays and studies about work, industry and AI.', catalog: 'https://www.industrynext.xyz/llms.txt' },
  { host: 'elsegundo.xyz', name: 'El Segundo', url: 'https://elsegundo.xyz/', about: 'A guide to El Segundo, California. Not an official City source.', catalog: 'https://elsegundo.xyz/llms.txt', views: 'https://elsegundo.xyz/api/v1/views' },
  { host: 'nounsmoney.xyz', name: 'Nouns Money', url: 'https://nounsmoney.xyz/', about: 'Paper-money art and studies with Nouns.', catalog: 'https://nounsmoney.xyz/llms.txt' },
  { host: 'passportz.xyz', name: 'Tezos Passport', url: 'https://passportz.xyz/', about: 'Tezos identity, art and music tools.', catalog: 'https://passportz.xyz/llms.txt' },
  { host: 'stampz.xyz', name: 'Stampz', url: 'https://www.stampz.xyz/', about: 'Stamps on Tezos.', catalog: 'https://www.stampz.xyz/llms.txt' },
  { host: 'thasher.xyz', name: 'THAS HER', url: 'https://thasher.xyz/', about: 'The Ladies Pickleball Monthly.', catalog: 'https://thasher.xyz/sitemap.xml' },
];
export const STUDIO_HOSTS = STUDIO_SITES.map((s) => s.host);
/** Sites /api/analytics may count. One that adds up its own visits is read from there, never counted twice. */
export const COUNTED_HERE = STUDIO_SITES.filter((s) => !s.views).map((s) => s.host);
const bare = (host) => String(host || '').toLowerCase().replace(/^www\./, '');

/** The studio host an Origin header belongs to, or undefined. Exact hosts only: a preview or a look-alike is not a site. */
export function siteForOrigin(origin) {
  try {
    const url = new URL(origin);
    const host = bare(url.hostname);
    return url.protocol === 'https:' && !url.port && STUDIO_HOSTS.includes(host) ? host : undefined;
  } catch { return undefined; }
}

const clip = (s, n) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };

function ownUrl(raw, site) {
  if (typeof raw !== 'string' || !raw.trim()) return null; // new URL(undefined, base) is a real address ending in /undefined
  try {
    const url = new URL(raw, site.url);
    return url.protocol === 'https:' && bare(url.hostname) === site.host ? url.href : null;
  } catch { return null; }
}

/** Pages listed in a catalog. Links that leave the site are dropped. */
export function parseCatalog(text, site) {
  const out = new Map();
  const add = (raw, title, summary) => {
    const url = ownUrl(raw, site);
    if (url && !out.has(url)) out.set(url, { site: site.host, title: clip(title, 140), summary: clip(summary, 280), url });
  };
  if (/<urlset|<sitemapindex/.test(text)) {
    for (const [, loc] of text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
      const slug = decodeURIComponentSafe(loc).replace(/^https?:\/\/[^/]+/, '').replace(/\/+$/, '').split('/').pop();
      add(loc, slug ? slug.replace(/\.html?$/, '').replace(/[-_]+/g, ' ') : site.name, '');
    }
  } else {
    for (const line of text.split('\n')) {
      const m = /^\s*[-*]\s+\[([^\]]+)\]\(([^)\s]+)\)(.*)$/.exec(line);
      if (m) add(m[2], m[1], m[3].replace(/^\s*[:—–-]?\s*/, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'));
    }
  }
  return [...out.values()];
}
function decodeURIComponentSafe(s) { try { return decodeURIComponent(s); } catch { return s; } }

/** Dated items from a JSON Feed. The item links to the page it is about when that page is on the same site. */
export function parseFeed(doc, site) {
  return (Array.isArray(doc?.items) ? doc.items : []).flatMap((item) => {
    const at = Date.parse(item?.date_published);
    const url = ownUrl(item?.external_url, site) || ownUrl(item?.url, site);
    if (!url || Number.isNaN(at)) return [];
    return [{ site: site.host, title: clip(item.title || item.content_text, 140), summary: clip(item.summary || item.content_text, 280), url, at: new Date(at).toISOString() }];
  });
}

/** One record per page: a feed item adds its date to the catalog entry for the same URL. */
export function mergeRecords(records) {
  const out = new Map();
  for (const r of records) {
    const key = r.url.replace(/\/+$/, '');
    const had = out.get(key);
    if (!had) out.set(key, { ...r });
    else {
      if (r.at && (!had.at || r.at > had.at)) had.at = r.at;
      if (r.summary.length > had.summary.length) had.summary = r.summary;
    }
  }
  return [...out.values()];
}

const STOP = new Set('a about after again all also an and any anybody are around as at back be been before being between both but by can come could day did do does each even every everybody everything first for free from full get go goes had has have here hers him his how if in into is it its itself just keep kept know last let like list live look made make many may mean more most much never new next no not nothing now of off office on one only open or other our out over own page pages people place public put read real room same say see set she site small so some somebody something start still such take than that the their them then there these they thing things this those three time to today together too turn two under until up use used using very was way we week well were what when where which while who whole will with without work world would year you your yours https http www xyz com html json txt pointcast officenoun noun nouns tone bloom tezos segundo el industry money passport stampz agent agents'.split(' '));
/** Everyday words two unrelated pages can share. Fine to search for, but no reason to connect anything. */
const FILLER = new Set('above across ago already although always arent asked asking became because become began behind below beside best better beyond big bit bring came cannot cant comes coming couldnt days didnt doesnt doing done dont down during early easy end ends ever fair far few find finds found gets getting given gives going gone good got great hard hasnt havent head help helps high hour hours however ill im inside isnt ive kind large late later least leave leaves left less lets little long lot low makes making maybe might minute minutes near need needs night nobody often once others outside part past per perhaps pick plus point quite rather ready right said saw says seeing seem seen sees send short shouldnt shows side since six soon sort started starts stay stop stops takes tell tells thats theres theyre think thought through times tonight took tried try turns twice upon wants wasnt went werent whats why wont word words wouldnt write yes yet youre'.split(' '));
const stem = (w) => (w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w);
/** stem -> the word as somebody wrote it, so a result says "atlas" and not "atla". */
const asWritten = (text) => new Map((String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').match(/[\p{L}\p{N}]+/gu) || [])
  .filter((w) => w.length > 1).map((w) => [stem(w), w]));
export const words = (text) => [...asWritten(text).keys()];
/** Words that say what a page is about: no filler, no site names, no bare numbers. */
const topicWords = (r) => new Map([...asWritten(`${r.title} ${r.summary}`)].filter(([s, w]) => s.length > 2 && !/^\d+$/.test(s) && ![s, w].some((x) => STOP.has(x) || FILLER.has(x))));

const compact = (r) => ({ site: r.site, title: r.title, url: r.url, ...(r.summary ? { summary: r.summary } : {}), ...(r.at ? { published: r.at } : {}) });

/**
 * Ranked search. Rare words count for more, title words for three times as much, and matching every word beats matching one.
 * @param {any[]} records @param {string} q @param {{ site?: string, limit?: number }} [options]
 */
export function search(records, q, { site, limit = 10 } = {}) {
  const asked = asWritten(q);
  const all = [...asked.keys()];
  const useful = all.filter((w) => !STOP.has(w));
  const terms = useful.length ? useful : all;
  if (!terms.length) return { total: 0, items: [] };
  const docs = records.map((r) => ({ r, title: new Set(words(r.title)), body: new Set(words(`${r.summary} ${r.url.replace(/^https:\/\/[^/]+/, '')}`)) }));
  const weight = Object.fromEntries(terms.map((t) => [t, Math.log(1 + docs.length / (1 + docs.filter((d) => d.title.has(t) || d.body.has(t)).length))]));
  const hits = docs.filter((d) => !site || d.r.site === site).map((d) => {
    const matched = terms.filter((t) => d.title.has(t) || d.body.has(t));
    const score = matched.reduce((n, t) => n + weight[t] * (d.title.has(t) ? 3 : 1), 0) * (matched.length / terms.length);
    return { r: d.r, matched, score };
  }).filter((h) => h.matched.length).sort((a, b) => b.score - a.score || a.r.url.localeCompare(b.r.url));
  return { total: hits.length, items: hits.slice(0, limit).map((h) => ({ ...compact(h.r), matched: h.matched.map((t) => asked.get(t)) })) };
}

/** Feeds and API answers are listed beside pages, but nobody can put a link in one. */
const isPage = (url) => !/\/api\/|\.(json|xml|txt|md|csv|ics|rss)$/i.test(new URL(url).pathname);

/**
 * Bridges: pages on different sites that share uncommon words. The shared words are the evidence.
 * With a topic, one side of every bridge must be about it. At most one bridge per page, so a list stays varied.
 * @param {any[]} records @param {{ topic?: string, limit?: number }} [options]
 */
export function bridges(records, { topic, limit = 5 } = {}) {
  const docs = records.filter((r) => isPage(r.url)).map((r) => ({ r, topic: topicWords(r) }));
  const sites = new Map();
  const df = new Map();
  docs.forEach((d, i) => [...d.topic.keys()].forEach((w) => {
    if (!df.has(w)) { df.set(w, []); sites.set(w, new Set()); }
    df.get(w).push(i); sites.get(w).add(d.r.site);
  }));
  let anchors = null;
  if (topic) {
    const found = new Set(search(records, topic, { limit: 25 }).items.map((i) => i.url));
    anchors = new Set(docs.flatMap((d, i) => (found.has(d.r.url) ? [i] : [])));
    if (!anchors.size) return [];
  }
  const cap = Math.max(4, Math.ceil(docs.length * 0.03));
  const pairs = new Map();
  for (const [w, at] of df) {
    if (at.length < 2 || at.length > cap || sites.get(w).size < 2) continue;
    const idf = Math.log(docs.length / at.length);
    for (let i = 0; i < at.length; i += 1) for (let j = i + 1; j < at.length; j += 1) {
      const [a, b] = [at[i], at[j]];
      if (docs[a].r.site === docs[b].r.site || (anchors && !anchors.has(a) && !anchors.has(b))) continue;
      const key = `${a}|${b}`;
      const p = pairs.get(key) || { a, b, shared: [], raw: 0 };
      p.shared.push(w); p.raw += idf;
      pairs.set(key, p);
    }
  }
  const used = new Set();
  return [...pairs.values()]
    .filter((p) => p.shared.length >= 2)
    .map((p) => ({ ...p, score: p.raw / Math.sqrt(Math.sqrt(docs[p.a].topic.size * docs[p.b].topic.size)) }))
    .sort((x, y) => y.score - x.score || x.a - y.a || x.b - y.b)
    .filter((p) => { if (used.has(p.a) || used.has(p.b)) return false; used.add(p.a); used.add(p.b); return true; })
    .slice(0, limit)
    .map((p) => ({ shared: p.shared.map((w) => docs[p.a].topic.get(w)), strength: p.shared.length >= 4 ? 'strong' : p.shared.length === 3 ? 'fair' : 'thin', from: compact(docs[p.a].r), to: compact(docs[p.b].r) }));
}

const address = (raw, base) => {
  try { const url = new URL(raw, base); return `${bare(url.hostname)}${url.pathname.replace(/\/(index\.html)?$/, '')}`; } catch { return null; }
};
/** Whether a page's HTML has a link to the target. A link that a script adds later isn't seen. */
export function hasLink(html, pageUrl, target) {
  const want = address(target);
  return [...String(html).matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi)]
    .some(([, a, b, c]) => address((a ?? b ?? c).replace(/&amp;/g, '&'), pageUrl) === want);
}

/**
 * What is new, quiet, moving, unlinked and unreachable. `visits` is { site: { views, since, days } }, or null.
 * @param {{ sources: any[], records: any[], visits: Record<string, any> | null, links?: any[], now: number, days?: number, limit?: number }} input
 * @returns {any}
 */
export function brief({ sources, records, visits, links = [], now, days = 7, limit = 8 }) {
  const since = new Date(now - days * 86400000).toISOString();
  const until = new Date(now).toISOString();
  const dated = records.filter((r) => r.at && r.at <= until).sort((a, b) => (a.at < b.at ? 1 : -1));
  // Take turns between sites so one busy feed cannot fill the list.
  const lanes = [...Map.groupBy(dated.filter((r) => r.at >= since), (r) => r.site).values()];
  const fresh = [];
  for (let i = 0; fresh.length < limit && lanes.some((l) => l[i]); i += 1) for (const l of lanes) if (l[i] && fresh.length < limit) fresh.push(compact(l[i]));
  const feeds = STUDIO_SITES.filter((s) => s.feed);
  const failed = sources.filter((s) => !s.ok);
  const quiet = feeds.filter((s) => !failed.some((f) => f.url === s.feed) && !lanes.some((l) => l[0].site === s.host))
    .map((s) => ({ site: s.host, lastPublished: dated.find((r) => r.site === s.host)?.at ?? null, evidence: s.feed }));
  return {
    window: { since, until },
    fresh,
    quiet,
    undated: STUDIO_SITES.filter((s) => !s.feed).map((s) => s.host),
    visits: visits ? movers(visits, now) : { status: 'unavailable' },
    unlinked: links,
    unreachable: failed.map(({ site, url, error }) => ({ site, url, error })),
  };
}

const dayIn = (timeZone, ms) => new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);

/** A site's own open totals (elsegundo.xyz/api/v1/views), in the shape /api/views uses. */
export function ownViews(doc) {
  if (!doc?.totals || !Array.isArray(doc.days)) throw new Error('not in a shape this can read');
  const pages = Object.entries(doc.totals.pages ?? {}).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
  return { views: doc.totals.total ?? 0, since: null, timeZone: doc.timeZone ?? 'UTC', days: Object.fromEntries(doc.days.map((d) => [d.day, d.total])), pages: Object.fromEntries(pages) };
}

/**
 * Each site's last whole day beside a usual one. Today is given but never compared, because it isn't over, and
 * neither is the day counting began. With too few days or views to mean anything, it says so.
 */
export function movers(visits, now) {
  const sites = Object.entries(visits).map(([site, s]) => {
    const zone = s.timeZone ?? 'UTC';
    const [today, ...past] = Array.from({ length: 7 }, (_, i) => dayIn(zone, now - i * 86400000));
    const [last, ...before] = past.filter((d) => !s.since || d > s.since);
    const views = s.days[last] ?? 0;
    const usual = before.reduce((n, d) => n + (s.days[d] ?? 0), 0) / (before.length || 1);
    const direction = before.length < 3 || views + usual < 40 ? 'not enough to say' : views > usual * 1.5 ? 'up' : views < usual * 0.5 ? 'down' : 'about usual';
    return { site, week: s.views, today: s.days[today] ?? 0, ...(last ? { lastWholeDay: { day: last, views }, usualDay: Math.round(usual) } : {}), direction, ...(s.since ? { countedSince: s.since } : {}) };
  }).sort((a, b) => b.week - a.week);
  return { status: 'ok', note: 'Days are UTC, except El Segundo, which counts Pacific days. Sites without a counter are missing here, not at zero.', sites, notCounted: STUDIO_HOSTS.filter((h) => !visits[h]) };
}
