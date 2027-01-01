// Dynamic hosted station surface for every personal broadcast station on PointCast:
//   /s/                     → redirect to /stations/
//   /s/<CODE>/              → public verified station page (Follow in Sparrow, Atom, key inspection)
//   /s/<CODE>/station.json  → exact compact signed pointcast.home/station/v1 packet
//   /s/<CODE>/latest.json   → native Sparrow JSON feed (matches /mh/latest.json)
//   /s/<CODE>/feed.xml      → Atom 1.0 feed (matches /mh/feed.xml)
//   /s/MH/*                 → 301 redirect to canonical /mh/*
import {
  SITE_ORIGIN, SOURCES, buildStationAtom, buildStationFeed, hydrateStoredPacket,
  isReservedCode, normalizeCode,
} from '../_lib/station-protocol.mjs';
import { readAnnouncement } from '../../public/towers/model.js';
import { getStationRow } from '../_lib/stations-store.mjs';

interface Env {
  AUTH_DB?: D1Database;
}

const HTML_HEADERS: Record<string, string> = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'",
};

const FEED_HEADERS = (contentType: string): Record<string, string> => ({
  'Content-Type': contentType,
  'Cache-Control': 'no-cache',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
});

const esc = (s: unknown): string => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const formatUtcDate = (ms: number): string =>
  new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(ms);

const formatSlot = (slot: { start: number; end: number }): string => {
  const fmt = (ms: number) => new Date(ms).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
  return `${fmt(slot.start)} – ${fmt(slot.end)}`;
};

function renderNotFoundHtml(code: string | null, reserved = false): string {
  const safeCode = code ? esc(code) : null;
  const title = safeCode
    ? (reserved ? `${safeCode} is reserved · PointCast` : `${safeCode} is open · PointCast`)
    : 'Station not found · PointCast';
  const heading = safeCode
    ? (reserved ? `${safeCode} is reserved.` : `${safeCode} is available.`)
    : 'No station at this address.';
  const dek = safeCode
    ? (reserved
      ? 'This station code is reserved for PointCast. Choose another 1–16 character code in Magpie.'
      : 'Nobody has broadcast under this station code yet. Open Magpie to sign your first show and go live here.')
    : 'Personal broadcast station codes use 1–16 uppercase letters or digits.';
  const cta = safeCode && !reserved
    ? `<a class="button primary" href="/magpie/station/#claim=${encodeURIComponent(code!)}">Start ${safeCode} in Magpie →</a>`
    : '<a class="button primary" href="/magpie/station/">Open Magpie Studio →</a>';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f7f3e8" />
  <meta name="referrer" content="no-referrer" />
  <meta name="robots" content="noindex" />
  <title>${title}</title>
  <style>
    * { box-sizing: border-box }
    :root { --paper: #f7f3e8; --ink: #123f43; --muted: #465e5c; --red: #ae391f; --rule: #b1baac;
      --mono: ui-monospace, SFMono-Regular, Consolas, monospace; --serif: Georgia, 'Times New Roman', serif;
      color-scheme: light; font: 17px/1.5 system-ui, sans-serif; background: var(--paper); color: var(--ink) }
    body { width: min(860px, 91%); margin: auto; padding: 14px 0 48px }
    .mast, nav, .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 20px }
    .mast { justify-content: space-between; padding: 6px 0 12px; border-bottom: 2px solid }
    .wordmark { font: bold italic 26px/1.2 var(--serif); letter-spacing: -.05em; text-decoration: none; color: inherit }
    nav a { font: 600 14px system-ui; color: inherit }
    main { padding: 48px 0 }
    .label { font: 650 12px/1.5 var(--mono); letter-spacing: .07em; text-transform: uppercase; color: var(--red); margin: 0 0 10px }
    h1 { font: normal clamp(40px, 7vw, 76px)/1 var(--serif); letter-spacing: -.05em; margin: 0 0 18px }
    p { max-width: 56ch; color: var(--muted); margin: 0 0 24px }
    .button { display: inline-flex; align-items: center; padding: 12px 22px; border-radius: 999px;
      border: 1.5px solid var(--ink); font: 650 15px system-ui; text-decoration: none; color: var(--ink) }
    .primary { background: var(--ink); color: var(--paper) }
    .button:hover { background: var(--red); border-color: var(--red); color: #fff }
  </style>
</head>
<body>
  <header class="mast">
    <a class="wordmark" href="/">PointCast</a>
    <nav aria-label="Stations">
      <a href="/stations/">Stations</a>
      <a href="/magpie/station/">Magpie</a>
      <a href="/sparrow/stations/">My stations</a>
    </nav>
  </header>
  <main>
    <p class="label">Personal broadcast · ${safeCode ? safeCode : 'Unclaimed'}</p>
    <h1>${heading}</h1>
    <p>${dek}</p>
    <div class="actions">
      ${cta}
      <a class="button" href="/stations/">Browse live stations</a>
    </div>
  </main>
</body>
</html>`;
}

function renderStationHtml(station: ReturnType<typeof hydrateStoredPacket>, origin: string): string {
  const code = esc(station.code);
  const basePath = `/s/${station.code}/`;
  const canonical = `${origin}${basePath}`;
  const shows = station.shows.map((show, i) => ({
    ...show,
    id: station.posts[i],
    number: i + 1,
    sourceInfo: SOURCES[show.source as keyof typeof SOURCES],
    timestamp: new Date(show.created).toISOString(),
    url: `${basePath}#post-${station.posts[i]}`,
  })).reverse();
  const latest = shows[0];
  const description = esc(latest.note || `${station.code} personal broadcast on PointCast · ${shows.length} signed ${shows.length === 1 ? 'show' : 'shows'}.`);
  const titleSize = Math.min(130, Math.floor(820 / Math.max(2, station.code.length)));

  const articles = shows.map((show) => {
    const light = readAnnouncement(show);
    const slotHtml = show.slot
      ? `<p class="small slot">Guide slot · ${esc(formatSlot(show.slot))}</p>`
      : '';
    const sourceHtml = show.sourceInfo.url
      ? `<a class="visit" href="${esc(show.sourceInfo.url)}" rel="noreferrer">Open ${esc(show.sourceInfo.name)} ↗</a>`
      : '';
    return `<article id="post-${esc(show.id)}" tabindex="-1">
      <div class="stamp">
        <a class="edition" href="#post-${esc(show.id)}" aria-label="Show ${show.number}">№ ${String(show.number).padStart(2, '0')}</a>
        <time datetime="${esc(show.timestamp)}">${esc(formatUtcDate(show.created))}</time>
      </div>
      <div>
        <p class="small source-tag">${esc(show.sourceInfo.name)}</p>
        <h3 dir="auto">${esc(show.title)}</h3>
        ${light?.card
          ? `<p dir="auto">${esc(light.card.message)}</p><a href="/towers/#light=${esc(light.payload)}">Open this light →</a><details><summary>Signed program note</summary><p class="copy" dir="auto">${esc(show.note)}</p></details>`
          : `<p class="copy" dir="auto">${esc(show.note)}</p>`}
        ${slotHtml}
        ${sourceHtml}
      </div>
      <button type="button" class="share text-btn" data-copy="${esc(origin + show.url)}" aria-label="Copy link to show ${show.number}" hidden>Copy link</button>
    </article>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#f7f3e8" />
  <meta name="referrer" content="no-referrer" />
  <title>${code} · Personal broadcast on PointCast</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:title" content="${code} · Personal broadcast on PointCast" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${SITE_ORIGIN}/mh/share.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="alternate" type="application/atom+xml" href="${basePath}feed.xml" title="${code} · Atom" />
  <link rel="alternate" type="application/json" href="${basePath}latest.json" title="${code} · Sparrow JSON" />
  <link rel="alternate" type="application/json" href="${basePath}station.json" title="${code} · Signed home station" />
  <style>
    * { box-sizing: border-box }
    :root { --paper: #f7f3e8; --ink: #123f43; --muted: #465e5c; --red: #ae391f; --sun: #ed5b33; --rule: #b1baac;
      --mono: ui-monospace, SFMono-Regular, Consolas, monospace; --serif: Georgia, 'Times New Roman', serif;
      color-scheme: light; font: 17px/1.5 system-ui, sans-serif; background: var(--paper); color: var(--ink) }
    body { width: min(1110px, 91%); margin: auto; overflow-wrap: anywhere; padding: 14px 0 26px }
    h1,h2,h3,p { margin: 0 }
    a { color: inherit; text-underline-offset: .21em; text-decoration-thickness: 1px }
    a:hover,summary:hover { color: var(--red) }
    [hidden] { display: none !important }
    :focus-visible { outline: 3px solid #0063ab; outline-offset: 4px }
    .skip:not(:focus) { position: absolute; left: -200vw }
    .mast,nav,.row,.actions,.console,.station-controls,.options,.rail { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 22px }
    .mast,.console,.options { justify-content: space-between }
    .mast { padding: 6px 0 12px; border-bottom: 2px solid; gap: 6px 12px }
    .wordmark { font: bold italic 27px/1.2 var(--serif); letter-spacing: -.056em; text-decoration: none }
    nav { font: 600 14px/1.5 system-ui; gap: 8px 18px }
    nav a { padding-block: 10px }
    footer.mast { border: 0; border-top: 2px solid; margin-top: 48px; padding-top: 16px }
    footer.mast { flex-wrap: wrap }
    .ring-road { display: flex; align-items: center; gap: 10px }
    .ring-road a { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; text-decoration: none }
    .poster { display: grid; grid-template-columns: 1.25fr 0.75fr; align-items: center; padding-block: clamp(24px, 3.5vw, 44px); gap: 18px }
    .poster img { display: block; width: 100%; height: auto }
    h1 { font: 800 clamp(46px, 11vw, ${titleSize}px)/.96 var(--serif); margin: .05em 0 .1em; letter-spacing: -.06em }
    h2,h3 { font: normal clamp(30px, 3.8vw, 48px)/1.08 var(--serif); letter-spacing: -.042em; text-wrap: balance }
    h3 { font-size: clamp(26px, 2.8vw, 38px) }
    .slogan { font: 400 clamp(17px, 2vw, 23px)/1.35 var(--serif); color: var(--muted); max-width: 44ch }
    .label, time, .number { font: 650 12px/1.5 var(--mono); letter-spacing: .065em; text-transform: uppercase }
    .label { color: var(--red) }
    .small { font-size: 14px; line-height: 1.55; color: var(--muted) }
    code { font: 14px/1.55 var(--mono); letter-spacing: -.025em; user-select: all }
    strong { font-weight: 680 }
    button,.button { display: inline-flex; gap: 9px; align-items: center; justify-content: center; padding: 12px 20px;
      border-radius: 100px; min-height: 46px; cursor: pointer; font: 650 15px/1.35 system-ui;
      background: transparent; border: 1.5px solid currentColor; color: var(--ink); text-decoration: none }
    .primary { background: var(--ink); color: var(--paper); border-color: var(--ink) }
    button:hover:not(:disabled),.button:hover { color: #fff; background: var(--red); border-color: var(--red) }
    button:disabled { opacity: .62; cursor: progress }
    .console { border-block: 2px solid; padding-block: 16px }
    #badge { font: 630 15px/1.4 system-ui }
    #badge[data-checked]::before { content: '✓ '; color: #006650 }
    .follow { font-size: 16px; padding: 14px 25px; background: var(--red); border-color: var(--red); color: var(--paper) }
    .follow:hover:not(:disabled) { background: #832c18; border-color: #832c18 }
    .follow[data-followed] { background: transparent; color: var(--ink); border-color: var(--ink) }
    .follow[data-followed]:hover:not(:disabled) { color: #fff }
    .options { margin-top: 10px; font-size: 14px }
    .status { font-size: 14px; color: var(--muted); margin-top: 10px }
    .status:empty { margin: 0 }
    .status[data-error] { color: var(--red); font-weight: 620 }
    .rail { margin: 36px 0 0; gap: 8px 18px }
    .rule { flex: 1; border-top: 1px solid var(--rule) }
    article { display: grid; grid-template-columns: 16% 1fr auto; gap: 14px 30px; padding: 26px 0 30px; scroll-margin-top: 18px }
    article + article { border-top: 1px solid var(--rule) }
    article:target { box-shadow: inset 4px 0 var(--sun); padding-left: 16px }
    .stamp { display: flex; gap: 6px; flex-direction: column; align-items: flex-start }
    .edition { text-decoration: none; font: 400 30px/1.1 var(--serif); color: var(--red); letter-spacing: -.05em }
    time { font-size: 11px; color: var(--muted) }
    .source-tag { margin-bottom: 4px }
    .copy { max-width: 62ch; margin-top: 12px; line-height: 1.6 }
    .slot { margin-top: 10px }
    .visit { display: inline-block; font-size: 15px; margin-top: 15px; font-weight: 620 }
    .share { align-self: start }
    .text-btn { border: 0; padding: 0 2px; border-radius: 4px; text-decoration: underline; text-underline-offset: .2em; min-height: auto }
    .lower { border-top: 2px solid; padding-top: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px 7% }
    .guide h2 { margin-top: 12px; font-style: italic }
    .guide p { max-width: 44ch }
    .copy + .actions,.small + .actions { margin-top: 16px }
    .address { margin: 12px 0; font-size: 14px }
    summary { cursor: pointer; padding: 13px 0; font-size: 15px; font-weight: 650 }
    details { border-top: 1px solid var(--rule); padding-bottom: 4px; scroll-margin-top: 20px }
    details[open] { padding-bottom: 18px }
    @media (max-width: 750px) {
      .poster { grid-template-columns: 1fr }
      .poster img { max-width: 300px }
      .lower { grid-template-columns: 1fr }
      article { grid-template-columns: 1fr auto; gap: 14px }
      article > div:nth-child(2) { grid-row: 2; grid-column: 1 / -1 }
      .stamp { flex-direction: row; align-items: center; gap: 14px }
      .edition { font-size: 24px }
    }
    @media (max-width: 560px) {
      body { width: auto; margin-inline: 18px; padding-top: 6px }
      .follow { width: 100% }
      code { font-size: 13px }
    }
  </style>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast">
    <a class="wordmark" href="/">PointCast</a>
    <nav aria-label="Stations">
      <a href="/stations/">Stations</a>
      <a href="/sparrow/">Sparrow</a>
      <a href="/sparrow/stations/">My stations</a>
      <a href="/magpie/station/">Magpie</a>
    </nav>
  </header>

  <main id="main">
    <section class="poster" aria-labelledby="name">
      <div>
        <p class="label">Personal broadcast · PointCast</p>
        <h1 id="name">${code}</h1>
        <p class="slogan">Signed by owner key <code>${esc(station.owner)}</code>. Independent history — check every show in your browser or take the file anywhere.</p>
      </div>
      <img src="/sparrow-stations/mh.svg" width="620" height="320" alt="Two sparrows calling across a wire" />
    </section>

    <div class="console">
      <div>
        <p id="badge" data-code="${code}" data-tip="${esc(station.tip_hash)}" data-owner="${esc(station.owner)}" data-genesis="${esc(station.genesis)}">Signed station file</p>
        <a class="small" href="#identity">Check the station key</a>
      </div>
      <div class="station-controls">
        <button class="follow primary" type="button" id="follow" hidden>Follow this station</button>
      </div>
    </div>

    <div class="options">
      <p class="small" id="local-info">Free on this device. Sparrow checks for new signed shows from this key.</p>
      <a href="#account" id="account-link">Follow on other devices</a>
    </div>
    <p class="status" id="notice" role="status"></p>
    <noscript><p class="status">Use the <a href="${basePath}feed.xml">Atom feed</a> to subscribe in a feed reader. Enable JavaScript to verify signatures in this browser.</p></noscript>

    <section class="broadcasts" aria-labelledby="on-air">
      <div class="rail">
        <h2 class="label" id="on-air">On the wire</h2>
        <div class="rule"></div>
        <span class="number">${shows.length} ${shows.length === 1 ? 'show' : 'shows'}</span>
        <button id="check" class="text-btn" type="button" hidden>Check for new shows</button>
      </div>
      ${articles}
    </section>

    <section class="lower" aria-label="Subscriptions and verification">
      <div class="guide">
        <p class="label">Your receiver</p>
        <h2>Take the signal<br />with you.</h2>
        <p class="copy small">Save the signed file and open it in Sparrow on another device. A station can leave PointCast and keep the exact same key and history.</p>
        <div class="actions">
          <a href="/sparrow/stations/" class="button">My stations</a>
          <a href="/towers/#station=${code}" class="button">Visit this tower →</a>
          <a class="small" href="${basePath}station.json" download="${code}.station.json">Save signed file ↓</a>
        </div>
      </div>
      <div>
        <details id="account">
          <summary>PointCast account</summary>
          <p class="small">Save ${code} as a bookmark on your PointCast account to find it on other signed-in devices. Device follows and local files stay on this browser.</p>
          <div class="actions">
            <a href="/auth?returnTo=${encodeURIComponent(basePath)}" id="sign-in">Sign in to PointCast</a>
            <button id="cloud" type="button" hidden>Follow with my account</button>
          </div>
          <p class="status" role="status" id="remote-status"></p>
        </details>
        <details id="identity">
          <summary>Station key and signature</summary>
          <p class="small">Compare this full address with the broadcaster through a channel you trust. Anyone can pick an unclaimed station code; only this key can extend this history.</p>
          <p class="address"><strong>${code}</strong> <code>${esc(station.owner)}</code></p>
          <p class="small">Local genesis</p><code>${esc(station.genesis)}</code>
          <p class="small">Most recent block (${station.height})</p><code>${esc(station.tip_hash)}</code>
          <p class="small copy">This is a personal PointCast home chain (<code>pointcast.home/station/v1</code>). No wallet or payment is needed. Signatures cover each note and link; linked pages are outside the signature.</p>
        </details>
        <details>
          <summary>Other ways to subscribe</summary>
          <p class="small">Paste the <a href="${basePath}feed.xml">Atom feed</a> into any reader, use <a href="${basePath}latest.json">latest.json</a> in Sparrow for Mac, or check the complete <a href="${basePath}station.json">signed station file</a> offline.</p>
        </details>
        <details>
          <summary>Start your own station</summary>
          <p class="small">Run your own personal broadcast station on PointCast with your own browser signing key — free, portable, and followable in Sparrow.</p>
          <div class="actions"><a href="/magpie/station/" class="button primary">Open Magpie Studio →</a></div>
        </details>
      </div>
    </section>
  </main>

  <footer class="mast">
    <a class="wordmark" href="${basePath}">${code}</a>
    <nav aria-label="Feeds">
      <a href="${basePath}feed.xml">Atom</a>
      <a href="${basePath}latest.json">Sparrow JSON</a>
      <a href="${basePath}station.json" download="${code}.station.json">Signed file ↓</a>
      <a href="/magpie/station/">Start a station</a>
    </nav>
    <nav aria-label="Ring Road" class="ring-road">
      <a href="/api/ring/prev?from=${code}" rel="noreferrer" aria-label="Previous light on the Ring Road">←</a>
      <a href="/towers/ring/#station=${code}"><img src="/api/ring/button/${code}" width="88" height="31" alt="Get the ${code} button for your site" loading="lazy" /></a>
      <a href="/api/ring/next?from=${code}" rel="noreferrer" aria-label="Next light on the Ring Road">→</a>
    </nav>
  </footer>
  <script type="module" src="/sparrow-stations/hosted-station.js"></script>
</body>
</html>`;
}

export const onRequest: PagesFunction<Env> = async ({ request, env, params }) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      },
    });
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD, OPTIONS' } });
  }

  const url = new URL(request.url);
  const rawParts = (params as { path?: string | string[] }).path;
  const parts = Array.isArray(rawParts)
    ? rawParts.filter(Boolean)
    : typeof rawParts === 'string'
      ? rawParts.split('/').filter(Boolean)
      : [];

  if (parts.length === 0) {
    return Response.redirect(new URL('/stations/', url.origin).toString(), 302);
  }

  const rawCode = parts[0];
  const sub = parts.slice(1).join('/');
  const code = normalizeCode(rawCode);

  if (!code) {
    return new Response(renderNotFoundHtml(null, false), { status: 404, headers: HTML_HEADERS });
  }

  // Canonical redirect for PointCast MH so /s/MH/* always points to /mh/*.
  if (code === 'MH') {
    if (sub && sub !== 'station.json' && sub !== 'latest.json' && sub !== 'feed.xml') {
      return new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    const dest = sub ? `/mh/${sub}` : '/mh/';
    return Response.redirect(new URL(dest, url.origin).toString(), 301);
  }

  // Canonicalize lowercase / slashless URLs (/s/desk8 → /s/DESK8/).
  if (parts.length === 1 && (rawCode !== code || !url.pathname.endsWith('/'))) {
    const target = new URL(`/s/${code}/`, url.origin);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  if (parts.length > 1 && rawCode !== code) {
    return Response.redirect(new URL(`/s/${code}/${sub}`, url.origin).toString(), 301);
  }

  if (isReservedCode(code)) {
    return sub
      ? Response.json({ ok: false, error: 'reserved-code', code }, { status: 404, headers: FEED_HEADERS('application/json; charset=utf-8') })
      : new Response(renderNotFoundHtml(code, true), { status: 404, headers: HTML_HEADERS });
  }

  if (!env.AUTH_DB) {
    return sub
      ? Response.json({ ok: false, error: 'storage-unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
      : new Response('Station storage is temporarily unavailable.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }

  let row: any;
  try {
    row = await getStationRow(env.AUTH_DB, code);
  } catch {
    return new Response('Station storage is temporarily unavailable.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }

  if (!row) {
    return sub
      ? Response.json({ ok: false, error: 'not-found', code }, { status: 404, headers: FEED_HEADERS('application/json; charset=utf-8') })
      : new Response(renderNotFoundHtml(code, false), { status: 404, headers: HTML_HEADERS });
  }

  if (sub === 'station.json') {
    return new Response(request.method === 'HEAD' ? null : row.packet + '\n', {
      status: 200,
      headers: FEED_HEADERS('application/json; charset=utf-8'),
    });
  }

  if (sub && sub !== 'latest.json' && sub !== 'feed.xml') {
    return new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }

  const verified = hydrateStoredPacket(row.packet, row);
  const publicOrigin = url.origin || SITE_ORIGIN;
  const basePath = `/s/${code}/`;

  if (sub === 'latest.json') {
    const feed = buildStationFeed(verified, { origin: publicOrigin, basePath });
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(feed, null, 2) + '\n', {
      status: 200,
      headers: FEED_HEADERS('application/json; charset=utf-8'),
    });
  }

  if (sub === 'feed.xml') {
    const feed = buildStationFeed(verified, { origin: publicOrigin, basePath });
    const xml = buildStationAtom(feed, { basePath });
    return new Response(request.method === 'HEAD' ? null : xml, {
      status: 200,
      headers: FEED_HEADERS('application/atom+xml; charset=utf-8'),
    });
  }

  const html = renderStationHtml(verified, publicOrigin);
  return new Response(request.method === 'HEAD' ? null : html, {
    status: 200,
    headers: HTML_HEADERS,
  });
};
