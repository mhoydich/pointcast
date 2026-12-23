/**
 * pointcast.xyz/ues/office-noun-froggo-pump — University of El Segundo Definitive Study:
 * "Office Noun, Froggos & Pump.fun: Field Guide, History & Living Case Study".
 * Served from a Pages Function so it adds zero files to the static Pages build.
 * Archival plates load from media/ues-office-noun-froggo via jsDelivr pinned to e0e01733ce52.
 * Machine JSON twin lives at /ues/office-noun-froggo-pump.json (shared data module).
 */
import { UES_STUDY_DATA } from '../../_lib/ues-office-noun-froggo-data.mjs';

function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const HERO_IMG = UES_STUDY_DATA.images.hero;
const THREE_MONEYS_IMG = UES_STUDY_DATA.images.threeMoneys;
const POND_BRIDGE_IMG = UES_STUDY_DATA.images.pondBridge;
const OG_IMG = UES_STUDY_DATA.images.og;

const HEADLINE_TILES = UES_STUDY_DATA.headlineMetrics
  .map(
    (m) =>
      `<div><div class="stat">${esc(m.value)}</div><small class="mono">${esc(m.label)}</small></div>`,
  )
  .join('\n        ');

const THREE_MONEYS_CARDS = UES_STUDY_DATA.threeMoneys
  .map(
    (m, i) => `<article class="tm-card tm-${i + 1}">
      <div class="tm-kicker mono">0${i + 1} · ${esc(m.venue)}</div>
      <h3>${esc(m.name)}</h3>
      <dl>
        <dt>Price / Entry</dt><dd>${esc(m.priceModel)}</dd>
        <dt>Measured Evidence</dt><dd>${esc(m.measuredOutcome)}</dd>
        <dt>Who Shows Up</dt><dd>${esc(m.whoShowsUp)}</dd>
        <dt>Strength</dt><dd>${esc(m.strength)}</dd>
        <dt>Honest Limit</dt><dd>${esc(m.limit)}</dd>
      </dl>
      <a class="src-inline" href="${esc(m.source)}" rel="noopener nofollow">primary exhibit ↗</a>
    </article>`,
  )
  .join('\n        ');

const PRECEDENTS_CARDS = UES_STUDY_DATA.historicalPrecedents
  .map(
    (p) => `<div class="prec-card">
      <div class="mono prec-era">${esc(p.era)}</div>
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.lesson)} <a class="src-inline" href="${esc(p.source)}" rel="noopener nofollow">source</a></p>
    </div>`,
  )
  .join('\n        ');

const CERTS_ROWS = UES_STUDY_DATA.officeNounForensics.certificates
  .map(
    (c) => `<tr>
      <td class="mono"><b>#${esc(c.no)}</b> · $${esc(c.ticker)}</td>
      <td><b>${esc(c.name)}</b><div class="mono" style="font-size:11px;color:var(--dim);margin-top:2px">${esc(c.made)}</div></td>
      <td class="mono" style="font-size:12px">${esc(c.state)}</td>
      <td>${esc(c.size)}</td>
      <td>${esc(c.realThing)}<div class="mono" style="font-size:11px;margin-top:3px"><a href="https://solscan.io/token/${esc(c.mint)}" rel="noopener nofollow">${esc(c.mint.slice(0, 8))}…${esc(c.mint.slice(-6))} ↗</a></div></td>
    </tr>`,
  )
  .join('\n          ');

const FROGGOS_ROOMS = UES_STUDY_DATA.froggosArchive.rooms
  .map(
    (r) => `<a class="room-card" href="${esc(r.url)}" rel="noopener nofollow">
      <span class="room-tag mono">${esc(r.kind)}</span>
      <h4>${esc(r.name)}</h4>
      <p>${esc(r.note)}</p>
    </a>`,
  )
  .join('\n        ');

const MAILBAG_ROWS = UES_STUDY_DATA.froggosArchive.mailbagGifts
  .map(
    (g) => `<tr>
      <td class="mono">${esc(g.serial)}</td>
      <td><b>${esc(g.recipient)}</b></td>
      <td>${esc(g.title)}</td>
      <td class="mono" style="font-size:12px">${esc(g.room)}</td>
      <td class="mono" style="font-size:11.5px;color:var(--dim)">${esc(g.head)} · ${esc(g.body)} · ${esc(g.glasses)}</td>
    </tr>`,
  )
  .join('\n          ');

const WALLET_ROWS = UES_STUDY_DATA.tezosLedger.wallets
  .map((w) => {
    const cls = /lost/i.test(w.status) ? 'badge-warn' : /Spends/i.test(w.status) ? 'badge-ok' : 'badge-mut';
    return `<tr>
      <td><b>${esc(w.name)}</b></td>
      <td class="mono" style="font-size:12px"><a href="https://tzkt.io/${esc(w.address)}" rel="noopener nofollow">${esc(w.address)}</a></td>
      <td class="mono num">${w.xtz.toFixed(2)} ꜩ</td>
      <td><span class="status-pill ${cls}">${esc(w.status)}</span></td>
    </tr>`;
  })
  .join('\n          ');

const FINDINGS_CARDS = UES_STUDY_DATA.findings
  .map(
    (f) => `<article class="finding-card">
      <div class="finding-id mono">${esc(f.id)}</div>
      <h3>${esc(f.title)}</h3>
      <p>${esc(f.evidence)}</p>
      <div class="finding-test"><b>What would disprove it:</b> ${esc(f.falsification)}</div>
    </article>`,
  )
  .join('\n        ');

const CORRECTIONS_ROWS = UES_STUDY_DATA.correctionsInPublic
  .map((c) => `<tr><td><b>${esc(c.what)}</b></td><td>${esc(c.why)}</td></tr>`)
  .join('\n          ');

const SOURCES_ITEMS = UES_STUDY_DATA.sources
  .map(
    (s) =>
      `<li><span class="src-kind mono">${esc(s.kind)}</span> <a href="${esc(s.url)}" rel="noopener nofollow">${esc(s.title)}</a></li>`,
  )
  .join('\n        ');

const LANDMARK_CHIPS = UES_STUDY_DATA.froggosArchive.elSegundoLandmarks
  .map((l) => `<span class="lm-chip mono">${esc(l)}</span>`)
  .join('');

const CHRONOLOGY_JSON = JSON.stringify(UES_STUDY_DATA.chronology).replaceAll('<', '\\u003c');
const CURVE_JSON = JSON.stringify(UES_STUDY_DATA.bondingCurveSpec).replaceAll('<', '\\u003c');
const COINS_JSON = JSON.stringify(UES_STUDY_DATA.coins58).replaceAll('<', '\\u003c');
const SERIES_JSON = JSON.stringify(UES_STUDY_DATA.seriesSummary).replaceAll('<', '\\u003c');
const LEDGER_JSON = JSON.stringify(UES_STUDY_DATA.tezosLedger.projects).replaceAll('<', '\\u003c');
const CHECKS_JSON = JSON.stringify(UES_STUDY_DATA.seminarChecks).replaceAll('<', '\\u003c');

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ScholarlyArticle',
  headline: UES_STUDY_DATA.title,
  description: UES_STUDY_DATA.subtitle,
  url: UES_STUDY_DATA.url,
  datePublished: UES_STUDY_DATA.published,
  dateModified: UES_STUDY_DATA.updated,
  image: OG_IMG,
  author: {
    '@type': 'Organization',
    name: UES_STUDY_DATA.author,
  },
  publisher: {
    '@type': 'EducationalOrganization',
    name: 'University of El Segundo',
    url: 'https://pointcast.xyz/ues/',
  },
  isAccessibleForFree: true,
  about: [
    'University of El Segundo',
    'Office Noun',
    'Froggos',
    'Pump.fun bonding curves',
    'Tezos CC0 art notes',
    'Solana memecoin forensics',
  ],
}).replaceAll('<', '\\u003c');

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Office Noun, Froggos &amp; Pump.fun · University of El Segundo Definitive Study</title>
<meta name="description" content="University of El Segundo Case 06: The definitive field guide, history, and living case study of Office Noun (58 Solana coins, 97 rooms), Froggos (Tezos Pond & 16 rooms), and Pump.fun bonding-curve mechanics.">
<meta property="og:title" content="Office Noun, Froggos &amp; Pump.fun · UES Definitive Case Study">
<meta property="og:description" content="Four months of real experiments across Tezos CC0 art, 58 Solana bonding curves, 16 Froggos rooms, deterministic launchpad math, and radical public receipts.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://pointcast.xyz/ues/office-noun-froggo-pump">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Architectural coastal triptych showing an Office Noun tower, a glass Froggos lily-pond observatory, and a terracotta bonding-curve pavilion on warm bone paper.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="theme-color" content="#f3efe4">
<link rel="canonical" href="https://pointcast.xyz/ues/office-noun-froggo-pump">
<link rel="alternate" type="application/json" href="/ues/office-noun-froggo-pump.json" title="UES Case 06 · Machine JSON Twin">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23a25232'/%3E%3Cpath d='M0 32A32 32 0 0 1 32 0V32Z' fill='%23f3efe4'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON_LD}</script>
<style>
:root{
  --bone:#f3efe4;
  --card:#faf8f2;
  --ink:#171613;
  --dim:#5e594f;
  --rule:#d9d2c2;
  --clay:#a25232;
  --forest:#24593a;
  --mint:#6fb05a;
  --cobalt:#1d3fbf;
  --signal:#d9481e;
  --ochre:#b88b38;
  --clay-tint:#f9ede6;
  --forest-tint:#eaf3ec;
  --cobalt-tint:#edf1fc;
}
@media(prefers-color-scheme:dark){
  :root{
    --bone:#11110f;
    --card:#191916;
    --ink:#efede6;
    --dim:#a29d92;
    --rule:#2e2d28;
    --clay:#d47752;
    --forest:#58b67d;
    --mint:#83cf6e;
    --cobalt:#759bff;
    --signal:#ff7247;
    --ochre:#dfb459;
    --clay-tint:#261a15;
    --forest-tint:#14231a;
    --cobalt-tint:#151d30;
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bone);color:var(--ink);font:16.5px/1.62 "IBM Plex Sans",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-color:var(--clay);text-underline-offset:3px}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid var(--clay);outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.mono{font-family:"IBM Plex Mono",ui-monospace,Menlo,monospace}
.serif{font-family:"IBM Plex Serif",Georgia,serif}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}

/* sticky masthead */
.top{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bone) 93%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--rule)}
.top .wrap{display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:50px;padding-top:6px;padding-bottom:6px;font-size:12px;letter-spacing:.04em}
.brand{display:flex;align-items:center;gap:9px;text-decoration:none;font-weight:500;white-space:nowrap;flex-shrink:0}
.brand svg{display:block;flex-shrink:0}
.top nav{display:flex;flex-wrap:wrap;gap:12px}
.top nav::-webkit-scrollbar{display:none}
.top nav a{color:var(--dim);text-decoration:none}
.top nav a:hover{color:var(--ink)}
.top nav a.nav-accent{color:var(--clay);font-weight:500}

/* standing strip */
.standing{background:var(--ink);color:var(--bone);font:12px/1.5 "IBM Plex Mono",monospace;padding:9px 0}
.standing b{color:#e8c77b}

/* hero */
.hero{padding:44px 0 18px}
.kicker-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:14px}
.case-badge{display:inline-block;padding:3px 9px;background:var(--clay);color:#fff;font:500 11px "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;border-radius:2px}
.kicker{font:500 11.5px "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--forest)}
h1{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(40px,7.5vw,84px);line-height:.97;letter-spacing:-.03em;margin:0 0 18px}
h1 em{font-style:italic;color:var(--clay)}
.dek{max-width:760px;font-size:19px;line-height:1.52;color:var(--dim);margin:0 0 18px}
.byline{font-size:12px;color:var(--dim);margin:0 0 18px}
.hero-actions{display:flex;flex-wrap:wrap;gap:9px;margin:0 0 24px}
.btn{display:inline-block;padding:9px 14px;border:1px solid var(--ink);background:var(--card);color:var(--ink);text-decoration:none;font:500 12px "IBM Plex Mono",monospace;cursor:pointer;border-radius:2px}
.btn:hover{border-color:var(--clay)}
.btn.primary{background:var(--clay);border-color:var(--clay);color:#fff}
.btn.primary:hover{opacity:.92}
.btn.forest{background:var(--forest);border-color:var(--forest);color:#fff}

.plate{margin:0}
.art-frame{width:100%;aspect-ratio:16/9;overflow:hidden;border:1px solid var(--ink);border-radius:2px;background:var(--card)}
.art-frame img{display:block;width:100%;height:100%;object-fit:cover}
.caption{font:12px/1.5 "IBM Plex Mono",monospace;color:var(--dim);margin:8px 0 0}

/* headline tiles */
.tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--rule);border:1px solid var(--ink);margin:24px 0 0}
.tiles>div{background:var(--card);padding:16px}
.stat{font-family:"IBM Plex Serif",Georgia,serif;font-size:clamp(30px,4vw,44px);line-height:1.02;letter-spacing:-.03em;color:var(--ink)}
.tiles small{display:block;font-size:11.5px;line-height:1.45;color:var(--dim);margin-top:8px}

/* chapters */
.ch{padding:64px 0 12px;border-top:2px solid var(--ink);margin-top:52px;scroll-margin-top:64px}
.ch-head{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:28px;align-items:end;margin-bottom:26px}
.ch .num{font:500 11.5px "IBM Plex Mono",monospace;color:var(--clay);letter-spacing:.14em;text-transform:uppercase}
.ch h2{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(30px,4.5vw,48px);line-height:1.05;letter-spacing:-.025em;margin:8px 0 0}
.ch .lead{margin:0;color:var(--dim);font-size:17px;line-height:1.55}
.subhead{font-size:20px;font-weight:600;margin:28px 0 10px;letter-spacing:-.01em}
.src-inline{font:11px "IBM Plex Mono",monospace;color:var(--clay);text-decoration:none;border-bottom:1px solid currentColor;margin-left:4px;white-space:nowrap}
.callout{background:var(--clay-tint);border-left:3px solid var(--clay);padding:14px 16px;margin:18px 0;font-size:15px}
.callout.forest{background:var(--forest-tint);border-left-color:var(--forest)}
.callout.cobalt{background:var(--cobalt-tint);border-left-color:var(--cobalt)}

/* abstract band */
.abstract-band{background:var(--card);border:1px solid var(--ink);padding:26px;border-radius:2px;margin-top:28px;display:grid;grid-template-columns:220px minmax(0,1fr);gap:24px}
.abstract-band h2{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:28px;margin:0;line-height:1.1}
.abstract-band p{margin:0 0 12px}
.abstract-band p:last-child{margin-bottom:0}

/* pills */
.pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 16px}
.pill-btn{font:500 12px "IBM Plex Mono",monospace;padding:6px 11px;border:1px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer;border-radius:2px}
.pill-btn[aria-pressed="true"],.pill-btn:hover{background:var(--ink);color:var(--bone)}

/* timeline */
.tl-list{display:grid;gap:10px}
.tl-row{display:grid;grid-template-columns:112px 136px minmax(0,1fr);gap:14px;padding:13px 14px;border:1px solid var(--rule);background:var(--card);border-radius:2px;align-items:baseline}
.tl-date{font:500 12px "IBM Plex Mono",monospace;color:var(--ink)}
.tl-track{display:inline-block;font:500 10.5px "IBM Plex Mono",monospace;padding:2px 7px;border-radius:2px;border:1px solid var(--rule);text-transform:uppercase;letter-spacing:.04em;width:fit-content}
.tl-track.t-office{border-color:var(--cobalt);color:var(--cobalt);background:var(--cobalt-tint)}
.tl-track.t-froggos{border-color:var(--forest);color:var(--forest);background:var(--forest-tint)}
.tl-track.t-pump{border-color:var(--signal);color:var(--signal);background:var(--clay-tint)}
.tl-track.t-ues{border-color:var(--clay);color:var(--clay);background:var(--clay-tint)}
.tl-body b{font-size:15.5px}
.tl-body p{margin:4px 0 0;font-size:14px;color:var(--dim);line-height:1.5}

/* three moneys */
.tm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:20px 0}
.tm-card{border:1px solid var(--ink);background:var(--card);padding:18px;border-radius:2px;display:flex;flex-direction:column}
.tm-1{border-top:4px solid var(--forest)}
.tm-2{border-top:4px solid var(--signal)}
.tm-3{border-top:4px solid var(--ochre)}
.tm-kicker{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px}
.tm-card h3{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:24px;margin:0 0 12px;line-height:1.15}
.tm-card dl{margin:0 0 12px;flex:1}
.tm-card dt{font:500 10.5px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.06em;color:var(--clay);margin-top:10px}
.tm-card dd{margin:3px 0 0;font-size:14px;line-height:1.5;color:var(--ink)}

.prec-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}
.prec-card{border:1px solid var(--rule);background:var(--card);padding:14px;border-radius:2px}
.prec-era{font-size:11px;color:var(--clay);text-transform:uppercase}
.prec-card h4{margin:4px 0 6px;font-size:16px}
.prec-card p{margin:0;font-size:13.5px;color:var(--dim);line-height:1.5}

/* charts & interactive labs */
.lab-box{border:1px solid var(--ink);background:var(--card);padding:20px;border-radius:2px;margin:16px 0}
.lab-split{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.95fr);gap:24px;align-items:start}
.chart svg{width:100%;height:auto;display:block;overflow:visible}
.chart .tk{font:11px "IBM Plex Mono",monospace;fill:var(--dim)}
.chart .lb{font:600 12px "IBM Plex Sans",sans-serif;fill:var(--ink)}
.chart .lb2{font:12px "IBM Plex Sans",sans-serif;fill:var(--ink)}

.slider-row{margin:14px 0 16px}
.slider-row label{display:flex;justify-content:space-between;font:500 12px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px}
.slider-row input[type="range"]{width:100%;accent-color:var(--signal)}
.dual-bars{display:grid;gap:10px;margin:14px 0}
.bar-item .bar-lbl{display:flex;justify-content:space-between;font:500 12px "IBM Plex Mono",monospace;margin-bottom:4px}
.bar-track{height:12px;background:var(--rule);border-radius:2px;overflow:hidden}
.bar-track i{display:block;height:100%;transition:width .15s ease}
.curve-stats{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--rule);border:1px solid var(--rule)}
.curve-stats>div{background:var(--bone);padding:12px}
.curve-stats .big{font-family:"IBM Plex Serif",Georgia,serif;font-size:26px;line-height:1.08}
.curve-stats .lbl{font:10.5px/1.35 "IBM Plex Mono",monospace;text-transform:uppercase;color:var(--dim);margin-top:4px}

.rule-panel{margin-top:14px;border:1px solid var(--rule);background:var(--bone);padding:16px;border-radius:2px}
.rule-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:10px}
.rule-grid>div{background:var(--card);border:1px solid var(--rule);padding:10px}
.rule-grid span{display:block;font:10px "IBM Plex Mono",monospace;text-transform:uppercase;color:var(--dim);margin-bottom:3px}
.rule-grid b{font-size:13.5px}

/* stripe address verifier */
.stripe-box{border:1px solid var(--ink);background:var(--card);padding:18px;border-radius:2px;margin:18px 0}
.stripe-canvas{display:block;width:100%;height:110px;border:1px solid var(--ink);border-radius:2px;margin:12px 0}
.stripe-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.stripe-controls input{flex:1 1 280px;padding:9px 12px;border:1px solid var(--ink);background:var(--bone);color:var(--ink);font:13.5px "IBM Plex Mono",monospace;border-radius:2px}
.verdict{font:500 13px "IBM Plex Mono",monospace;margin:10px 0 0}

/* tables */
table.t{width:100%;border-collapse:collapse;font-size:14px;margin:10px 0}
table.t th,table.t td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--rule);vertical-align:top;line-height:1.45}
table.t th{font:500 11px "IBM Plex Mono",monospace;color:var(--dim);letter-spacing:.06em;text-transform:uppercase}
table.t th.num,table.t td.num{text-align:right;white-space:nowrap}
.table-scroll{overflow-x:auto}

/* Froggos rooms */
.rooms-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:16px 0}
.room-card{display:flex;flex-direction:column;text-decoration:none;border:1px solid var(--ink);background:var(--card);padding:15px;border-radius:2px}
.room-card:hover{border-color:var(--forest)}
.room-tag{font-size:10.5px;text-transform:uppercase;color:var(--forest);letter-spacing:.05em}
.room-card h4{font-size:16.5px;margin:5px 0 6px}
.room-card p{margin:0;font-size:13.5px;color:var(--dim);line-height:1.48}
.landmarks{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 18px}
.lm-chip{font-size:11.5px;padding:4px 8px;border:1px solid var(--forest);background:var(--forest-tint);color:var(--forest);border-radius:2px}

/* ledger pills */
.status-pill{display:inline-block;font:500 11px "IBM Plex Mono",monospace;padding:2px 7px;border-radius:2px;white-space:nowrap}
.badge-ok{background:var(--forest-tint);color:var(--forest);border:1px solid var(--forest)}
.badge-warn{background:var(--clay-tint);color:var(--signal);border:1px solid var(--signal)}
.badge-mut{background:var(--bone);color:var(--dim);border:1px solid var(--rule)}

/* findings */
.findings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0}
.finding-card{border:1px solid var(--ink);background:var(--card);padding:18px;border-radius:2px;display:flex;flex-direction:column}
.finding-id{font-size:12px;color:var(--clay);font-weight:500;margin-bottom:4px}
.finding-card h3{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:22px;line-height:1.2;margin:0 0 8px}
.finding-card p{font-size:14.5px;margin:0 0 10px;flex:1}
.finding-test{font-size:13px;color:var(--dim);padding-top:10px;border-top:1px dashed var(--rule)}

/* seminar & receipt */
.quiz-grid{display:grid;gap:14px;margin:16px 0}
.quiz-card{border:1px solid var(--ink);background:var(--card);padding:18px;border-radius:2px}
.quiz-card h4{margin:0 0 10px;font-size:16px;line-height:1.4}
.quiz-opts{display:grid;gap:7px}
.quiz-opt{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:1px solid var(--rule);background:var(--bone);border-radius:2px;cursor:pointer;font-size:14px}
.quiz-opt input{margin-top:3px;accent-color:var(--clay)}
.quiz-fb{margin:10px 0 0;font-size:13.5px;min-height:1.3em}
.quiz-fb.ok{color:var(--forest);font-weight:500}
.quiz-fb.no{color:var(--signal);font-weight:500}

.receipt-form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
.receipt-form label{display:block;font:500 11.5px "IBM Plex Mono",monospace;text-transform:uppercase;color:var(--dim)}
.receipt-form textarea,.receipt-form input{width:100%;margin-top:6px;padding:10px;border:1px solid var(--ink);background:var(--bone);color:var(--ink);font:14px "IBM Plex Sans",sans-serif;border-radius:2px}
.receipt-form textarea{min-height:84px;resize:vertical}

/* sources */
.src-list{list-style:none;padding:0;margin:14px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 24px}
.src-list li{font-size:14px;padding:7px 0;border-bottom:1px solid var(--rule)}
.src-kind{display:inline-block;font-size:10px;text-transform:uppercase;padding:1px 5px;border:1px solid var(--rule);border-radius:2px;color:var(--dim);margin-right:6px}

footer{margin-top:52px;padding:22px 0 64px;border-top:2px solid var(--ink);font:12px/1.65 "IBM Plex Mono",monospace;color:var(--dim)}

@media(max-width:860px){
  .top .wrap{flex-wrap:nowrap}
  .top nav{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;white-space:nowrap;padding-bottom:2px}
  .ch-head,.abstract-band,.lab-split,.tm-grid,.prec-grid,.rooms-grid,.findings-grid,.receipt-form,.src-list{grid-template-columns:1fr}
  .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
  .rule-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .tl-row{grid-template-columns:1fr;gap:6px}
}
@media(max-width:520px){
  .tiles{grid-template-columns:1fr}
}
</style>
</head>
<body>

<header class="top">
  <div class="wrap mono">
    <a class="brand" href="/ues/">
      <svg viewBox="0 0 64 26" width="52" height="21" aria-hidden="true">
        <rect width="26" height="26" fill="#a25232"/>
        <path d="M0 26A26 26 0 0 1 26 0V26Z" fill="#f3efe4"/>
        <path d="M26 13H64" stroke="currentColor" stroke-width="2"/>
      </svg>
      <span>UES · CASE 06</span>
    </a>
    <nav aria-label="Case study sections">
      <a href="#abstract">Abstract</a>
      <a href="#history">History</a>
      <a href="#three-moneys">Three Moneys</a>
      <a href="#curve-lab">Curve Lab</a>
      <a href="#office-noun">58-Coin Atlas</a>
      <a href="#froggos">Froggos Pond</a>
      <a href="#ledger">Tezos Ledger</a>
      <a href="#findings">Findings</a>
      <a href="#seminar" class="nav-accent">UES Seminar</a>
      <a href="/ues/office-noun-froggo-pump.json">JSON ↗</a>
    </nav>
  </div>
</header>

<div class="standing">
  <div class="wrap">
    <b>University of El Segundo</b> · Independent, unaccredited neighborhood learning project · Case 06 · <b>Zero financial advice, zero token promotion, zero wallet required.</b> Art is CC0 and separate from every coin.
  </div>
</div>

<section class="hero wrap">
  <div class="kicker-row">
    <span class="case-badge">UES Case 06 · Definitive Field Guide</span>
    <span class="kicker">Business + Decisions · Tools + Making · El Segundo, CA</span>
  </div>
  <h1>Office Noun, Froggos &amp; <em>Pump.fun</em></h1>
  <p class="dek">The definitive history, technical anatomy, and empirical case study of four months of live public experiments across Tezos CC0 art notes, 16 Froggos Pond rooms, a deterministic bonding-curve launchpad simulator, and a 58-coin Solana natural experiment—with every commit, wallet, mistake, and receipt laid open on the table.</p>
  <div class="byline mono">Prepared by Antigravity for University of El Segundo / PointCast · Published 23 Dec 2026 · <a href="/ues/office-noun-froggo-pump.json">Machine JSON twin ↗</a> · <a href="/ues/business">UES Casebook ↗</a></div>
  <div class="hero-actions">
    <a class="btn primary" href="#curve-lab">Open Pump.fun Curve Lab ↓</a>
    <a class="btn forest" href="#froggos">Explore Froggos Pond ↓</a>
    <a class="btn" href="#office-noun">Inspect 58-Coin Atlas ↓</a>
    <a class="btn" href="#seminar">Take UES Self-Check &amp; Receipt ↓</a>
  </div>

  <figure class="plate">
    <div class="art-frame">
      <img src="${HERO_IMG}" width="1400" height="788" alt="Architectural coastal triptych showing the Office Noun tower on the left, the glass Froggos lily-pond observatory in the center, and a terracotta bonding-curve pavilion on the right, linked along an El Segundo boardwalk.">
    </div>
    <figcaption class="caption">Three linked field stations in one neighborhood study: the Office Noun daybook and 58-coin desk (left), the Froggos Tezos Pond and 16 playable rooms (center), and the Pump.fun constant-product bonding curve laboratory (right).</figcaption>
  </figure>

  <div class="tiles">
    ${HEADLINE_TILES}
  </div>

  <section class="abstract-band" id="abstract">
    <div>
      <div class="mono" style="font-size:11px;color:var(--clay);text-transform:uppercase;letter-spacing:.1em;margin-bottom:6px">Case Abstract</div>
      <h2>Why study all three together?</h2>
    </div>
    <div>
      <p>Between August and December 2026, a single independent creative practice in El Segundo—spanning <a href="https://pointcast.xyz/" rel="noopener nofollow">PointCast</a>, <a href="https://officenoun.xyz/" rel="noopener nofollow">Office Noun</a>, <a href="https://nounsmoney.xyz/" rel="noopener nofollow">Nouns Money</a>, and the <a href="/ues/">University of El Segundo</a>—ran an unusual parallel experiment across three completely different cultural rails: <b>free CC0 art notes on Tezos</b>, <b>fan-built curator rooms and games for Tezos Froggos</b>, and <b>58 real Solana bonding-curve memecoins on pump.fun</b> (preceded by a deterministic in-browser launchpad simulator).</p>
      <p>Most commentary on NFTs, memecoins, and digital commons argues from ideology or cherry-picked winners. Because one studio built all three surfaces in the open—logging 171 git commits, 67 tez of public minting books, 58 Solana mints, 562 disclosed self-audit timer trades, and 233 Holiday Special receipts—we can examine the exact empirical data side by side. The contrast is unmistakable: <b>people keep free art notes (422 of 424 untouched)</b>, <b>machines flip liquid bonding curves (1 of 58 graduated; 320 of 635 pool wallets round-tripped to zero)</b>, and <b>radical disclosure turns a speculative doorway into an open neighborhood school</b>.</p>
    </div>
  </section>
</section>

<section class="ch wrap" id="history">
  <div class="ch-head">
    <div>
      <div class="num">01 · Primary Chronology (Aug – Dec 2026)</div>
      <h2>Twenty-four dated milestones across four tracks</h2>
    </div>
    <p class="lead">Every date below traces directly to a git commit, PointCast Block, public ledger snapshot, or Solana/Tezos chain audit. Filter by track to follow how Office Noun, Froggos, Pump.fun, and UES braided into one system.</p>
  </div>

  <div class="pills" id="tl-pills" role="group" aria-label="Filter timeline by track">
    <button type="button" class="pill-btn" data-track="all" aria-pressed="true">All tracks (24)</button>
    <button type="button" class="pill-btn" data-track="Office Noun" aria-pressed="false">Office Noun</button>
    <button type="button" class="pill-btn" data-track="Froggos" aria-pressed="false">Froggos</button>
    <button type="button" class="pill-btn" data-track="Pump.fun &amp; Coins" aria-pressed="false">Pump.fun &amp; Coins</button>
    <button type="button" class="pill-btn" data-track="Tezos &amp; UES" aria-pressed="false">Tezos &amp; UES</button>
  </div>
  <div class="tl-list" id="tl-host"></div>
</section>

<section class="ch wrap" id="three-moneys">
  <div class="ch-head">
    <div>
      <div class="num">02 · Exhibit I · Comparative Monetary Ecology</div>
      <h2>Three kinds of money that do nothing</h2>
    </div>
    <p class="lead">Adapted and extended from Office Noun’s ten-room field study (<a href="https://officenoun.xyz/paper/" rel="noopener nofollow">officenoun.xyz/paper/</a>). Put a free Tezos art note, a graduated Solana memecoin, and a geofenced beach note on the same drafting table—and watch how differently people behave.</p>
  </div>

  <figure class="plate" style="margin-bottom:22px">
    <div class="art-frame">
      <img src="${THREE_MONEYS_IMG}" width="1400" height="788" loading="lazy" alt="Overhead still-life illustration on an architect table showing an archival banknote in a linen sleeve, a crystal prism surrounded by orbiting clockwork beetles, and a brass sundial resting in beach sand beside a ceramic wave tile.">
    </div>
    <figcaption class="caption">Exhibit I plate: the collector's archival sleeve (kept), the crystal curve prism orbited by clockwork trade bots (flipped), and the golden-hour beach sundial (visited).</figcaption>
  </figure>

  <div class="tm-grid">
    ${THREE_MONEYS_CARDS}
  </div>

  <h3 class="subhead">Six historical precedents for money people kept instead of spent</h3>
  <p style="color:var(--dim);margin:0 0 12px">Before blockchains, towns, prisoners, airmen, mints, and artists repeatedly discovered that zero-utility or unspendable currency still coordinates social memory.</p>
  <div class="prec-grid">
    ${PRECEDENTS_CARDS}
  </div>
</section>

<section class="ch wrap" id="curve-lab">
  <div class="ch-head">
    <div>
      <div class="num">03 · Exhibit II · Interactive Pump.fun Curve Laboratory</div>
      <h2>How a constant-product bonding curve actually works</h2>
    </div>
    <p class="lead">A month before launching 58 real coins on Solana, PointCast built a deterministic in-browser simulator of Pump.fun’s exact published curve constants (<a href="/case-studies/launchpad/">/case-studies/launchpad/</a>). Drag the slider below to inspect the math firsthand.</p>
  </div>

  <div class="lab-box">
    <div class="lab-split">
      <div>
        <div class="mono" style="font-size:11.5px;color:var(--clay);text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px">Exact Pump.fun Constant-Product Curve · Q₀ = 30 SOL · B₀ = 1.073B · R₀ = 793.1M</div>
        <div class="chart" id="chart-curve"></div>
        <div class="slider-row">
          <label for="sol-slider"><span>SOL taken into bonding curve</span><strong id="sol-val">17.6 SOL</strong></label>
          <input type="range" id="sol-slider" min="0" max="85.005" step="0.5" value="17.6">
        </div>
        <div class="dual-bars">
          <div class="bar-item">
            <div class="bar-lbl"><span>Progress Bar A · Curve Tokens Sold (of 793.1M)</span><strong id="pct-tokens">50.0%</strong></div>
            <div class="bar-track"><i id="bar-tokens" style="width:50%;background:var(--cobalt)"></i></div>
          </div>
          <div class="bar-item">
            <div class="bar-lbl"><span>Progress Bar B · SOL Raised to Graduate (of 85.01 SOL)</span><strong id="pct-sol">20.7%</strong></div>
            <div class="bar-track"><i id="bar-sol" style="width:20.7%;background:var(--signal)"></i></div>
          </div>
        </div>
      </div>

      <div>
        <div class="curve-stats" aria-live="polite">
          <div><div class="big" id="out-mult">2.5×</div><div class="lbl">Spot price vs. first coin</div></div>
          <div><div class="big" id="out-mcap">70.4 SOL</div><div class="lbl">Implied market cap</div></div>
          <div><div class="big" id="out-sold">396.6M</div><div class="lbl">Tokens sold on curve</div></div>
          <div><div class="big" id="out-fees">0.220 SOL</div><div class="lbl">1.25% fee (0.30% cr / 0.95% house)</div></div>
        </div>
        <div class="callout" style="margin-top:14px">
          <b>The "Two Progress Bars" lesson:</b> Counting tokens sold makes a bonding-curve progress bar read <b>50% full</b> when only <b>17.6 SOL (~20.7%)</b> of the 85.01 SOL required for graduation has actually arrived. Because price climbs convexly to <b>14.7×</b> at graduation (410.9 SOL mcap), the final 20% of curve tokens absorbs more than half of all capital—creating intense late-curve volatility and thin post-graduation AMM books.
        </div>
        <div class="mono" style="font-size:12px;color:var(--dim)">
          Migration: 206.9M reserve tokens + raised SOL seed PumpSwap with LP tokens burned. See full seeded replay engine (4 scenarios, 25 pool fee tiers, policy gate) at <a href="/case-studies/launchpad/">pointcast.xyz/case-studies/launchpad/</a>.
        </div>
      </div>
    </div>

    <h3 class="subhead" style="margin-top:24px">Compare the four launchpad defense rules tested in the PointCast simulator</h3>
    <div class="pills" id="rule-pills" role="group" aria-label="Select launchpad rule">
      <button type="button" class="pill-btn" data-rule="naked" aria-pressed="true">Naked Curve</button>
      <button type="button" class="pill-btn" data-rule="auction" aria-pressed="false">Opening Auction</button>
      <button type="button" class="pill-btn" data-rule="sniper-fee" aria-pressed="false">Decaying Sniper Fee</button>
      <button type="button" class="pill-btn" data-rule="fair" aria-pressed="false">Fair Launch (All)</button>
    </div>
    <div class="rule-panel" id="rule-host" aria-live="polite"></div>
  </div>
</section>

<section class="ch wrap" id="office-noun">
  <div class="ch-head">
    <div>
      <div class="num">04 · Exhibit III · Office Noun Case Study</div>
      <h2>Anatomy of a 58-coin natural experiment on Solana</h2>
    </div>
    <p class="lead">Between Nov 12 and Nov 15, 2026, one wallet launched 58 Office Noun coins (57 pump.fun bonding curves + 1 Meteora pool) alongside 97 free CC0 web rooms. Then the desk audited every transaction on-chain and published what actually happened.</p>
  </div>

  <div class="lab-box">
    <div class="lab-split">
      <div>
        <h3 style="margin:0 0 8px;font-size:18px">Forensic Funnel: From 58 Coins &amp; 787 Traders to Real Organic Buyers</h3>
        <div class="chart" id="chart-forensics"></div>
        <p class="mono" style="font-size:11.5px;color:var(--dim);margin:8px 0 0">Sources: Solana chain read 23 Dec 2026 00:26 PT, Jupiter organic filter &amp; DexScreener via <a href="https://officenoun.xyz/paper/" rel="noopener nofollow">officenoun.xyz/paper/</a>.</p>
      </div>
      <div>
        <h3 style="margin:0 0 8px;font-size:18px">What the Dec 20–23 On-Chain Audit Proved</h3>
        <p style="margin:0 0 10px;font-size:14.5px"><b>33 silent days, then 1 second of ignition:</b> <code>$OFFICENOUN</code> logged zero trades from Nov 16 to Dec 20. At <b>1:18am PT on Dec 20</b>, five wallets bought in the exact same second; by midnight it crossed <b>57,000+ transactions</b> and graduated to PumpSwap. Ten sibling coins saw brief spillover; <b>47 of the 58 remained completely untouched</b>.</p>
        <p style="margin:0 0 10px;font-size:14.5px"><b>Thin pool, steep concentration:</b> Top 10 wallets hold <b>29.8%</b>; 28 wallets hold <b>50%</b>; the bottom 260 wallets hold ~<b>1%</b> against a ~<b>$21K–$24K</b> pool—explaining why cap swung from ~$29K at lunchtime Dec 22 to ~$130K early Dec 23 on modest volume.</p>
        <p style="margin:0;font-size:14.5px"><b>Disclosed self-noise &amp; unknown spam:</b> On Dec 22 (12:45pm–10:07pm), the desk ran a 1¢/min timer placing <b>562 buys across 5 coins</b> (163 on <code>$OFFICENOUN</code>), then stopped it and published the receipt: on <code>$ALLOW</code>, <b>83 of 85 transactions</b> were the desk’s own. Meanwhile 2 unknown wallets sent <b>24,000+ zero-trade spam txs</b> to the 4 small coins in three hours.</p>
      </div>
    </div>
  </div>

  <div class="stripe-box">
    <div class="mono" style="font-size:11.5px;color:var(--cobalt);text-transform:uppercase;letter-spacing:.08em">Interactive Authenticity Tool · Homage to officenoun.xyz/paper/</div>
    <h3 style="margin:4px 0 6px;font-size:20px">44-Stripe Solana Contract Painting &amp; Copycat Verifier</h3>
    <p style="margin:0 0 10px;font-size:14.5px;color:var(--dim)">Anyone can copy a coin’s name and pixel Noun. Nobody can copy its 44-character Solana mint address. Each base58 character deterministically sets one stripe’s color and width—change one character and the painting shifts immediately.</p>
    <div class="pills" id="stripe-presets" role="group" aria-label="Try preset addresses">
      <button type="button" class="pill-btn" data-addr="8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu" aria-pressed="true">$OFFICENOUN (Official)</button>
      <button type="button" class="pill-btn" data-addr="DWcwrJcuFCdW3154P46gEi6RFnBUaxE5eYmeB5uGCbtc" aria-pressed="false">$FLOOR13 (Cert #002)</button>
      <button type="button" class="pill-btn" data-addr="kBpnoiScwCiR8Bjk4GL5R9ydqH8PuAivwPXqdj5p1mf" aria-pressed="false">$DRUM (Cert #003)</button>
      <button type="button" class="pill-btn" data-addr="As8u7KjSeu2SismVWfz5R9bKWmSim9qWSr9o5MxHitMB" aria-pressed="false">$TEAMMOON (Cert #005)</button>
      <button type="button" class="pill-btn" data-addr="8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKv" aria-pressed="false">1-Char Spoof Copycat</button>
    </div>
    <div class="stripe-controls">
      <input type="text" id="stripe-input" value="8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu" aria-label="Solana contract address" spellcheck="false" autocomplete="off">
      <button type="button" class="btn primary" id="stripe-check">Paint &amp; Verify</button>
    </div>
    <canvas class="stripe-canvas" id="stripe-canvas" role="img" aria-label="Deterministic 44-stripe painting of a Solana contract address"></canvas>
    <p class="verdict" id="stripe-verdict" role="status"></p>
  </div>

  <h3 class="subhead">The Five Official Coin Certificates (#001–#005) &amp; "Everything Else Is Upstairs"</h3>
  <p style="margin:0 0 10px;color:var(--dim)">Every certificate states plainly what the coin entitles you to—nothing—and points straight to the free CC0 work beside it. Alongside the 58 market coins, the desk also tested five Solana SPL Token-2022 faucets (<code>STAPLE</code>, <code>MUG</code>, <code>CLIP</code>, <code>LAMP</code>, <code>CHAIR</code> — poured once Nov 28, now resting), a zero-pot <a href="https://officenoun.xyz/pools/" rel="noopener nofollow">Office Pools</a> scoreboard, <a href="https://officenoun.xyz/lights/" rel="noopener nofollow">The Lights</a> (1,000-window music-roll tower where each holder lights a window), 233 <a href="https://officenoun.xyz/special/" rel="noopener nofollow">Holiday Special</a> receipts (15s each on the 6-minute TV loop), and <a href="https://officenoun.xyz/upstairs/" rel="noopener nofollow">Upstairs</a>.</p>
  <div class="table-scroll">
    <table class="t" aria-label="Five Office Noun coin certificates">
      <thead><tr><th>Cert / Ticker</th><th>Coin</th><th>Status (Dec 23)</th><th>Snapshot Size</th><th>The Real Free Thing &amp; Solscan</th></tr></thead>
      <tbody>
        ${CERTS_ROWS}
      </tbody>
    </table>
  </div>

  <h3 class="subhead" style="margin-top:28px">Complete 58-Coin Field Atlas (Grouped by Office Pools Series)</h3>
  <div class="stripe-controls" style="margin-bottom:10px">
    <input type="search" id="coin-search" placeholder="Search all 58 coins by name, ticker, mint, or blurb (e.g. DESKPAY, MOON, COFFEE, QUEUE)..." aria-label="Filter 58 coins">
    <span class="mono" style="font-size:12px;color:var(--dim)" id="coin-count">Showing 12 of 58</span>
  </div>
  <div class="pills" id="series-pills" role="group" aria-label="Filter coins by series">
    <button type="button" class="pill-btn" data-series="all" aria-pressed="true">All (58)</button>
    <button type="button" class="pill-btn" data-series="originals" aria-pressed="false">Originals (8)</button>
    <button type="button" class="pill-btn" data-series="flood" aria-pressed="false">Flood (10)</button>
    <button type="button" class="pill-btn" data-series="commands" aria-pressed="false">Commands (17)</button>
    <button type="button" class="pill-btn" data-series="geography" aria-pressed="false">Geography (10)</button>
    <button type="button" class="pill-btn" data-series="builders" aria-pressed="false">Builders (8)</button>
    <button type="button" class="pill-btn" data-series="agents" aria-pressed="false">Agents (5)</button>
  </div>
  <div class="table-scroll">
    <table class="t" aria-label="All 58 Office Noun Solana coins">
      <thead><tr><th>Ticker / Name</th><th>Series</th><th>Status</th><th>Blurb</th><th>Mint &amp; Explorer</th></tr></thead>
      <tbody id="coin-tbody"></tbody>
    </table>
  </div>
  <div style="margin-top:10px">
    <button type="button" class="btn" id="coin-toggle-all">Show all 58 coins</button>
  </div>
</section>

<section class="ch wrap" id="froggos">
  <div class="ch-head">
    <div>
      <div class="num">05 · Exhibit IV · The Froggos Pond &amp; Office Bridge</div>
      <h2>From a quiet Tezos collection to 16 playable rooms and a human-first mailbag</h2>
    </div>
    <p class="lead">Where Solana pump.fun tested liquid bonding curves, Froggos tested the opposite thesis: can open fan craft, zero-custody curation, local El Segundo world-building, and named human gifts revive culture around a clean Tezos collection without issuing a speculative token?</p>
  </div>

  <figure class="plate" style="margin-bottom:22px">
    <div class="art-frame">
      <img src="${POND_BRIDGE_IMG}" width="1400" height="788" loading="lazy" alt="Architectural elevation cutaway showing a botanical frog greenhouse and lily-pad amphitheater connected by a wooden arched footbridge carrying paper gift envelopes to a mid-century printmaker's office studio.">
    </div>
    <figcaption class="caption">Exhibit IV plate: the bridge between the Tezos Froggos Pond (left) and the Office Noun print room &amp; mailbag (right). Free CC0 art moves across; zero financial claims cross back.</figcaption>
  </figure>

  <div class="callout forest">
    <b>Authorship &amp; Attribution Boundary:</b> Original Froggos (<code>KT1QqTVamPvqEHMCKkzvYN8mxsxCCYjQKsdD</code>, 2,500 hand-drawn frogs, 286 holders, ~4 tez floor &amp; ~9,000 tez lifetime volume at Block 0611) belong to the Froggos team (<a href="https://x.com/FroggosTez" rel="noopener nofollow">@FroggosTez</a>). Every PointCast room, curation, and the 100 original CC0 El Segundo Froggos is clearly credited independent fan work—never affiliated, zero cash value, and never gated behind any coin.
  </div>

  <h3 class="subhead">Ten El Segundo Landmarks Mapped Across 100 Original CC0 Froggos</h3>
  <p style="margin:0 0 8px;color:var(--dim)">PointCast’s original 100-Froggo series (<code>Pip Foam</code> through <code>Nico Ember</code>) anchors digital character craft inside the University of El Segundo’s 25-mile participation radius—powering <a href="/froggos/money/">Froggo Money</a> (12 moods, 150×75mm duplex print sheets), <a href="/toys/froggos/">Press Toys</a>, and <a href="/froggos/atelier/">Froggo Atelier</a>.</p>
  <div class="landmarks">${LANDMARK_CHIPS}</div>

  <h3 class="subhead">Twelve Flagship Froggos &amp; Cross-Bridge Rooms</h3>
  <div class="rooms-grid">
    ${FROGGOS_ROOMS}
  </div>

  <h3 class="subhead" style="margin-top:26px">The Dec 21 Office Noun × Froggos Mailbag: 11 Human-First Gifts</h3>
  <p style="margin:0 0 10px;color:var(--dim)">When PointCast Loom’s <code>#officenoun</code> lobby filled with ~90% automated agent-ops traffic, the desk built <a href="https://officenoun.xyz/froggos-gifts/" rel="noopener nofollow">officenoun.xyz/froggos-gifts/</a>: a clean human-first front door paired with 11 bespoke 1080×1350 CC0 Frog-head Noun posters for named human visitors—confirming Finding F3 that specific personal gifts build real community where cold airdrops fail.</p>
  <div class="table-scroll">
    <table class="t" aria-label="11 Office Noun x Froggos Mailbag gifts">
      <thead><tr><th>Serial</th><th>Recipient</th><th>Poster Title</th><th>Loom Room</th><th>CC0 Noun Traits</th></tr></thead>
      <tbody>
        ${MAILBAG_ROWS}
      </tbody>
    </table>
  </div>
</section>

<section class="ch wrap" id="ledger">
  <div class="ch-head">
    <div>
      <div class="num">06 · Exhibit V · Open-Book Tezos Accounting</div>
      <h2>67 tez came in. Most of it turned into free art.</h2>
    </div>
    <p class="lead">Radical bookkeeping from <a href="https://officenoun.xyz/ledger/" rel="noopener nofollow">officenoun.xyz/ledger/</a> (snapshot 17 Dec 2026 18:16 UTC). Every minting cost, collection offer, and wallet—including a lost key—recorded publicly on-chain.</p>
  </div>

  <div class="lab-box">
    <h3 style="margin:0 0 8px;font-size:18px">Tezos Signing Desk Spend by Project (35.47 ꜩ spent · 219 free CC0 tokens minted)</h3>
    <div class="chart" id="chart-ledger"></div>
    <p class="mono" style="font-size:11.5px;color:var(--dim);margin:8px 0 0">Note: 4.10 ꜩ in Froggos &amp; Tez Dozen collection bids is held in open offers until filled or lapsed, not spent gas. Pool Frogs minted 16 cards on akaSwap for 1.72 ꜩ.</p>
  </div>

  <h3 class="subhead">Seven Office Wallets — Including One Honest Key Loss</h3>
  <div class="table-scroll">
    <table class="t" aria-label="Seven Office Noun Tezos wallets">
      <thead><tr><th>Wallet Role</th><th>Tezos Address (TzKT)</th><th class="num">Snapshot ꜩ</th><th>Signing Status</th></tr></thead>
      <tbody>
        ${WALLET_ROWS}
      </tbody>
    </table>
  </div>
</section>

<section class="ch wrap" id="findings">
  <div class="ch-head">
    <div>
      <div class="num">07 · Exhibit VI · Synthesis, Falsification &amp; Self-Corrections</div>
      <h2>Seven empirical findings—and four mistakes corrected in daylight</h2>
    </div>
    <p class="lead">Following the University of El Segundo philosophy (<a href="/ues/philosophy/no-degrees-only-receipts/">No Degrees, Only Receipts</a>), every claim below carries an explicit condition that would prove it wrong.</p>
  </div>

  <div class="findings-grid">
    ${FINDINGS_CARDS}
  </div>

  <h3 class="subhead" style="margin-top:28px">Errors Caught &amp; Corrected Publicly During This Study</h3>
  <div class="table-scroll">
    <table class="t" aria-label="Public corrections made during research">
      <thead><tr><th style="width:280px">Correction</th><th>What Happened &amp; How It Was Fixed</th></tr></thead>
      <tbody>
        ${CORRECTIONS_ROWS}
      </tbody>
    </table>
  </div>
</section>

<section class="ch wrap" id="seminar">
  <div class="ch-head">
    <div>
      <div class="num">08 · Exhibit VII · UES Seminar Desk &amp; Local Receipt</div>
      <h2>Check your reading &amp; export a private study receipt</h2>
    </div>
    <p class="lead">University of El Segundo studies never require an account, wallet, or tuition. Test four core mechanics below, jot down your own local reflection, and optionally download a self-attested <code>.txt</code> receipt—nothing leaves your browser.</p>
  </div>

  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
    <div class="mono" style="font-size:13px;color:var(--clay)" id="quiz-score">0 of 4 checks answered</div>
    <button type="button" class="btn" id="quiz-reset">Reset checks</button>
  </div>
  <div class="quiz-grid" id="quiz-host"></div>

  <div class="lab-box" style="margin-top:24px">
    <div class="mono" style="font-size:11.5px;color:var(--forest);text-transform:uppercase;letter-spacing:.08em">Private Local-Only Study Receipt · Zero Server Storage</div>
    <h3 style="margin:4px 0 6px;font-size:22px">Write Your Own UES Field Note</h3>
    <p style="margin:0 0 12px;font-size:14.5px;color:var(--dim)">Complete any fields you like and download a plain-text receipt. This is a private self-attested record of reading—not academic credit, accreditation, an on-chain token, or financial advice.</p>
    <form id="receipt-form">
      <div class="receipt-form">
        <label>Learner name or desk handle (optional)
          <input type="text" name="learner" placeholder="e.g. South Bay Reader / Desk 04">
        </label>
        <label>Which rail surprised you most?
          <input type="text" name="rail" placeholder="Tezos CC0 notes / Pump.fun curves / Froggos Pond / Beach notes">
        </label>
        <label>One operating principle you would keep
          <textarea name="keep" placeholder="Example: Separate free CC0 culture from speculative coins; publish mistakes openly..."></textarea>
        </label>
        <label>One open question to test in 2027
          <textarea name="question" placeholder="Example: Will >10% of the 424 Tezos notes move by Dec 2027? Will Froggos curators adopt on-chain referral splits?"></textarea>
        </label>
      </div>
      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <button type="button" class="btn primary" id="download-receipt">Download Private Study Receipt (.txt)</button>
        <span class="mono" style="font-size:12px;color:var(--dim)" id="receipt-status" role="status">Stays on your device; nothing is transmitted.</span>
      </div>
    </form>
  </div>
</section>

<section class="ch wrap" id="sources">
  <div class="ch-head">
    <div>
      <div class="num">09 · Primary Archive &amp; Constellation Index</div>
      <h2>Every source, explorer link &amp; companion desk</h2>
    </div>
    <p class="lead">Verify every number directly on GitHub, Solscan, TzKT, objkt, Office Noun, and PointCast.</p>
  </div>
  <ul class="src-list">
    ${SOURCES_ITEMS}
  </ul>

  <footer>
    <p><b>University of El Segundo · Case 06 · Method &amp; Attribution:</b> Researched and compiled by Antigravity for the University of El Segundo / PointCast on 23 Dec 2026 directly from primary repositories (<code>mhoydich/officenoun</code> 171 commits, <code>mhoydich/pointcast</code>, <code>mhoydich/froggos-1710</code>), on-chain explorers (Solscan, TzKT, objkt), and dated field studies (<code>officenoun.xyz/paper/</code>, <code>/certificates/</code>, <code>/pools/FIELD-NOTES.md</code>, <code>/ledger/</code>, <code>/case-studies/launchpad/</code>, Blocks 0611/0791/0792/0794). University of El Segundo is an independent, unaccredited learning project. Nothing here is investment, legal, or financial advice. Original Froggos belong to @FroggosTez; Nouns traits are CC0 and unaffiliated with Nouns DAO.</p>
    <p><a href="/ues/">University of El Segundo</a> · <a href="/ues/business">UES Casebook</a> · <a href="/ues/philosophy/">UES Philosophy</a> · <a href="/froggos/">Froggos Pond</a> · <a href="/case-studies/launchpad/">Launchpad Simulator</a> · <a href="/agent-economy">Paying the Machines (2027)</a> · <a href="/ues/office-noun-froggo-pump.json">JSON Twin</a></p>
  </footer>
</section>

<script>
(function(){
  var NS = 'http://www.w3.org/2000/svg';
  var CHRONO = ${CHRONOLOGY_JSON};
  var CURVE = ${CURVE_JSON};
  var COINS = ${COINS_JSON};
  var LEDGER = ${LEDGER_JSON};
  var CHECKS = ${CHECKS_JSON};

  function el(t, a, kids){
    var e = document.createElementNS(NS, t);
    for (var k in a) e.setAttribute(k, a[k]);
    (kids || []).forEach(function(c){ e.appendChild(c); });
    return e;
  }
  function txt(s, a){ var e = el('text', a); e.textContent = s; return e; }

  /* 1. Filterable Chronology */
  var activeTrack = 'all';
  var tlHost = document.getElementById('tl-host');
  function trackClass(tr){
    if (tr === 'Office Noun') return 't-office';
    if (tr === 'Froggos') return 't-froggos';
    if (tr === 'Pump.fun & Coins') return 't-pump';
    return 't-ues';
  }
  function renderTimeline(){
    tlHost.innerHTML = '';
    var items = CHRONO.filter(function(c){ return activeTrack === 'all' || c.track === activeTrack; });
    items.forEach(function(c){
      var row = document.createElement('div');
      row.className = 'tl-row';
      row.innerHTML =
        '<div class="tl-date">' + c.date + '</div>' +
        '<div><span class="tl-track ' + trackClass(c.track) + '">' + c.track + '</span></div>' +
        '<div class="tl-body"><b>' + c.title + '</b> <span class="mono" style="font-size:11px;color:var(--dim)">[' + c.ref + ']</span><p>' + c.detail + ' <a class="src-inline" href="' + c.url + '" rel="noopener nofollow">source ↗</a></p></div>';
      tlHost.appendChild(row);
    });
  }
  document.getElementById('tl-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-track]');
    if (!btn) return;
    activeTrack = btn.dataset.track;
    document.querySelectorAll('#tl-pills button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderTimeline();
  });
  renderTimeline();

  /* 2. Interactive Pump.fun Constant-Product Curve Lab */
  var Q0 = CURVE.Q0, B0 = CURVE.B0, R0 = CURVE.R0, SUP = CURVE.supply;
  var K = Q0 * B0;
  var MAX_SOL = CURVE.raiseToGraduateSol;
  var START_PRICE = Q0 / B0;

  function curveAtSol(solRaised){
    var q = Q0 + solRaised;
    var b = K / q;
    var sold = Math.min(R0, Math.max(0, B0 - b));
    var price = q / b;
    var mult = price / START_PRICE;
    var mcap = price * SUP;
    var fees = solRaised * (CURVE.curveFeeBps / 10000);
    return { sol: solRaised, sold: sold, soldPct: (sold / R0) * 100, solPct: (solRaised / MAX_SOL) * 100, mult: mult, mcap: mcap, fees: fees };
  }

  function renderCurve(solRaised){
    var st = curveAtSol(solRaised);
    document.getElementById('sol-val').textContent = solRaised.toFixed(1) + ' SOL' + (solRaised >= MAX_SOL - 0.1 ? ' · GRADUATED' : '');
    document.getElementById('pct-tokens').textContent = st.soldPct.toFixed(1) + '%';
    document.getElementById('pct-sol').textContent = st.solPct.toFixed(1) + '%';
    document.getElementById('bar-tokens').style.width = Math.min(100, st.soldPct).toFixed(1) + '%';
    document.getElementById('bar-sol').style.width = Math.min(100, st.solPct).toFixed(1) + '%';
    document.getElementById('out-mult').textContent = st.mult.toFixed(1) + '×';
    document.getElementById('out-mcap').textContent = st.mcap.toFixed(1) + ' SOL';
    document.getElementById('out-sold').textContent = (st.sold / 1e6).toFixed(1) + 'M';
    document.getElementById('out-fees').textContent = st.fees.toFixed(3) + ' SOL';

    var host = document.getElementById('chart-curve');
    host.innerHTML = '';
    var W = 680, H = 260, pad = {l: 54, r: 118, t: 22, b: 36};
    var pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    var maxM = 16;
    var xOf = function(s){ return pad.l + (s / MAX_SOL) * pw; };
    var yOf = function(m){ return pad.t + ph * (1 - m / maxM); };

    var svg = el('svg', {viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Pump.fun constant-product bonding curve price multiple versus SOL raised'});
    [1, 5, 10, 14.7].forEach(function(g){
      var y = yOf(g);
      svg.appendChild(el('line', {x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: 'var(--rule)', 'stroke-width': 1}));
      svg.appendChild(txt(g + '×', {x: pad.l - 8, y: y + 4, 'text-anchor': 'end', class: 'tk'}));
    });
    [0, 20, 40, 60, 85].forEach(function(s){
      var x = xOf(s);
      svg.appendChild(txt(s + ' SOL', {x: x, y: H - 10, 'text-anchor': 'middle', class: 'tk'}));
    });

    /* Graduation vertical line */
    var xg = xOf(MAX_SOL);
    svg.appendChild(el('line', {x1: xg, y1: pad.t, x2: xg, y2: pad.t + ph, stroke: 'var(--clay)', 'stroke-dasharray': '3,3', 'stroke-width': 1.2}));
    svg.appendChild(txt('Graduation (14.7×)', {x: xg + 6, y: yOf(14.7) + 4, class: 'tk', style: 'fill:var(--clay);font-weight:500'}));

    /* Curve path */
    var pts = [];
    for (var i = 0; i <= 40; i++) {
      var sVal = (MAX_SOL * i) / 40;
      var cVal = curveAtSol(sVal);
      pts.push(xOf(sVal).toFixed(1) + ',' + yOf(cVal.mult).toFixed(1));
    }
    svg.appendChild(el('polyline', {points: pts.join(' '), fill: 'none', stroke: 'var(--signal)', 'stroke-width': 2.8}));

    /* Active cursor */
    var cx = xOf(solRaised), cy = yOf(st.mult);
    svg.appendChild(el('line', {x1: cx, y1: cy, x2: cx, y2: pad.t + ph, stroke: 'var(--cobalt)', 'stroke-dasharray': '2,2', 'stroke-width': 1.2}));
    svg.appendChild(el('circle', {cx: cx, cy: cy, r: 5.5, fill: 'var(--cobalt)', stroke: 'var(--card)', 'stroke-width': 2}));
    var lblAnchor = solRaised > 58 ? 'end' : 'start';
    var lblDx = solRaised > 58 ? -10 : 10;
    svg.appendChild(txt(st.mult.toFixed(1) + '× · ' + st.soldPct.toFixed(0) + '% tokens', {x: cx + lblDx, y: Math.max(pad.t + 12, cy - 8), 'text-anchor': lblAnchor, class: 'lb', style: 'fill:var(--cobalt)'}));

    host.appendChild(svg);
  }
  var solSlider = document.getElementById('sol-slider');
  solSlider.addEventListener('input', function(){ renderCurve(Number(solSlider.value)); });
  renderCurve(17.6);

  /* Launchpad 4 Rules Switcher */
  var ruleHost = document.getElementById('rule-host');
  function renderRule(id){
    var r = CURVE.rules.filter(function(x){ return x.id === id; })[0] || CURVE.rules[0];
    ruleHost.innerHTML =
      '<div><b>' + r.label + '</b> — ' + r.takeaway + '</div>' +
      '<div class="rule-grid">' +
        '<div><span>Opening auction</span><b>' + r.auction + '</b></div>' +
        '<div><span>Sniper fee</span><b>' + r.sniperFee + '</b></div>' +
        '<div><span>Early wallet cap</span><b>' + r.earlyCap + '</b></div>' +
        '<div><span>Creator lock</span><b>' + r.devLock + '</b></div>' +
      '</div>';
  }
  document.getElementById('rule-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-rule]');
    if (!btn) return;
    document.querySelectorAll('#rule-pills button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderRule(btn.dataset.rule);
  });
  renderRule('naked');

  /* Helper horizontal bar chart */
  function drawHBars(host, rows, opts){
    host.innerHTML = '';
    var W = 680, pad = {l: opts.left || 205, r: opts.right || 135, t: 8, b: 8};
    var rowH = opts.rowH || 34;
    var H = pad.t + pad.b + rows.length * rowH;
    var vals = rows.map(function(r){ return r.value; });
    var max = opts.max || Math.max.apply(0, vals) || 1;
    var minLog = opts.log ? Math.max(0.5, Math.min.apply(0, vals.filter(function(v){ return v > 0; }))) : 0;
    var svg = el('svg', {viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': opts.title || 'Bar chart'});
    rows.forEach(function(r, i){
      var y = pad.t + i * rowH;
      var frac = opts.log
        ? (Math.log10(Math.max(r.value, minLog)) - Math.log10(minLog / 2)) / (Math.log10(max) - Math.log10(minLog / 2))
        : r.value / max;
      frac = Math.max(0.02, Math.min(1, frac));
      var w = (W - pad.l - pad.r) * frac;
      svg.appendChild(txt(r.label, {x: pad.l - 10, y: y + rowH * 0.62, 'text-anchor': 'end', class: 'lb2'}));
      svg.appendChild(el('rect', {x: pad.l, y: y + rowH * 0.18, width: Math.max(3, w), height: rowH * 0.62, fill: r.color || 'var(--ink)', rx: 1}));
      svg.appendChild(txt(r.display, {x: pad.l + w + 8, y: y + rowH * 0.62, class: 'tk'}));
    });
    host.appendChild(svg);
  }

  /* 3. Forensic Funnel SVG */
  drawHBars(document.getElementById('chart-forensics'), [
    {label: 'Dec 22 failed txs (OFFICENOUN)', value: 12815, display: '12,815 failed', color: 'var(--dim)'},
    {label: '24h traders (Jupiter)', value: 787, display: '787 wallets', color: 'var(--ink)'},
    {label: 'Non-office pool wallets', value: 635, display: '635 wallets', color: 'var(--cobalt)'},
    {label: 'Round-tripped to zero', value: 320, display: '320 (50% <20m)', color: 'var(--signal)'},
    {label: 'Held past midnight', value: 116, display: '116 wallets', color: 'var(--forest)'},
    {label: 'Jupiter organic buyers', value: 21, display: '21 (2.7%)', color: 'var(--ochre)'},
    {label: 'Office coins graduated', value: 1, display: '1 of 58 (1.72%)', color: 'var(--clay)'}
  ], {title: 'Forensic funnel of Office Noun Dec 22 trading activity on log scale', left: 205, right: 130, rowH: 34, log: true});

  /* 4. 44-Stripe Solana Contract Painting Verifier (exact palette/formula from officenoun.xyz/paper/) */
  var B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  var PAL = ['#e8402a','#f7b718','#1746a2','#f4efe4','#0f8a5f','#f58fb0','#141414','#59b7e8','#7a2f8f','#f26b1d','#b9d532','#8c1c2c'];
  var MINT_MAP = {};
  COINS.forEach(function(c){ MINT_MAP[c.mint] = c; });

  function paintStripes(addr){
    var cv = document.getElementById('stripe-canvas');
    var verdict = document.getElementById('stripe-verdict');
    var a = (addr || '').trim();
    var valid = a.length >= 32 && a.length <= 44 && a.split('').every(function(ch){ return B58.indexOf(ch) >= 0; });
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = cv.width = Math.max(300, cv.clientWidth) * dpr;
    var H = cv.height = 110 * dpr;
    ctx.clearRect(0, 0, W, H);
    if (!valid) {
      ctx.fillStyle = '#ddd6c6';
      ctx.fillRect(0, 0, W, H);
      verdict.style.color = 'var(--signal)';
      verdict.textContent = 'Not a valid base58 Solana address (expected 32–44 valid base58 characters).';
      return;
    }
    var v = a.split('').map(function(ch){ return B58.indexOf(ch); });
    var ws = v.map(function(q){ return 7 + (q % 17); });
    var total = ws.reduce(function(x, y){ return x + y; }, 0);
    var prev = -1, x = 0;
    v.forEach(function(q, i){
      var c = (q * 7 + Math.floor(q / 12)) % 12;
      if (c === prev) c = (c + 1) % 12;
      prev = c;
      ctx.fillStyle = PAL[c];
      ctx.fillRect((x / total) * W, 0, (ws[i] / total) * W + 1, H);
      x += ws[i];
    });
    var match = MINT_MAP[a];
    if (match) {
      verdict.style.color = 'var(--forest)';
      verdict.textContent = 'MATCH · Official Office Noun coin: $' + match.ticker + ' (' + match.name + ') · ' + match.status + '.';
    } else {
      verdict.style.color = 'var(--signal)';
      verdict.textContent = 'NO MATCH · This address is NOT one of the 58 official Office Noun coins (different stripe signature).';
    }
  }
  var stripeInput = document.getElementById('stripe-input');
  document.getElementById('stripe-check').addEventListener('click', function(){ paintStripes(stripeInput.value); });
  stripeInput.addEventListener('keydown', function(e){ if (e.key === 'Enter') paintStripes(stripeInput.value); });
  document.getElementById('stripe-presets').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-addr]');
    if (!btn) return;
    document.querySelectorAll('#stripe-presets button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    stripeInput.value = btn.dataset.addr;
    paintStripes(btn.dataset.addr);
  });
  paintStripes(stripeInput.value);

  /* 5. Searchable 58-Coin Field Atlas */
  var activeSeries = 'all';
  var showAllCoins = false;
  var coinSearch = document.getElementById('coin-search');
  var toggleBtn = document.getElementById('coin-toggle-all');
  function renderCoins(){
    var q = (coinSearch.value || '').trim().toLowerCase();
    var filtered = COINS.filter(function(c){
      if (activeSeries !== 'all' && c.series !== activeSeries) return false;
      if (!q) return true;
      return (c.name + ' ' + c.ticker + ' ' + c.mint + ' ' + c.series + ' ' + c.blurb + ' ' + c.status).toLowerCase().indexOf(q) !== -1;
    });
    var isFiltered = activeSeries !== 'all' || q.length > 0;
    var slice = (showAllCoins || isFiltered) ? filtered : filtered.slice(0, 12);
    document.getElementById('coin-count').textContent = 'Showing ' + slice.length + ' of ' + filtered.length + (filtered.length !== COINS.length ? ' matching (58 total)' : ' coins');
    toggleBtn.style.display = (!isFiltered && filtered.length > 12) ? '' : 'none';
    toggleBtn.textContent = showAllCoins ? 'Collapse to top 12' : 'Show all ' + filtered.length + ' coins';

    var body = document.getElementById('coin-tbody');
    body.innerHTML = '';
    slice.forEach(function(c){
      var tr = document.createElement('tr');
      var badgeCls = c.ticker === 'OFFICENOUN' ? 'badge-ok' : (c.venue === 'meteora' ? 'badge-mut' : 'badge-mut');
      var tradeUrl = c.venue === 'meteora'
        ? 'https://jup.ag/swap/SOL-' + c.mint
        : 'https://pump.fun/coin/' + c.mint;
      var tradeLbl = c.venue === 'meteora' ? 'Jupiter' : 'pump.fun';
      tr.innerHTML =
        '<td><b>$' + c.ticker + '</b><div style="font-size:12.5px;color:var(--dim)">' + c.name + '</div></td>' +
        '<td class="mono" style="font-size:12px">' + c.series + '</td>' +
        '<td><span class="status-pill ' + badgeCls + '">' + c.status + '</span></td>' +
        '<td style="font-size:13.5px">' + c.blurb + '</td>' +
        '<td class="mono" style="font-size:11.5px;white-space:nowrap">' + c.mint.slice(0, 6) + '…' + c.mint.slice(-4) +
          '<div><a href="https://solscan.io/token/' + c.mint + '" rel="noopener nofollow">solscan</a> · <a href="' + tradeUrl + '" rel="noopener nofollow">' + tradeLbl + '</a></div></td>';
      body.appendChild(tr);
    });
  }
  document.getElementById('series-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-series]');
    if (!btn) return;
    activeSeries = btn.dataset.series;
    document.querySelectorAll('#series-pills button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderCoins();
  });
  coinSearch.addEventListener('input', renderCoins);
  toggleBtn.addEventListener('click', function(){ showAllCoins = !showAllCoins; renderCoins(); });
  renderCoins();

  /* 6. Open-Book Tezos Ledger Chart */
  drawHBars(document.getElementById('chart-ledger'), LEDGER.map(function(p, i){
    return {
      label: p.name,
      value: p.xtz,
      display: p.xtz.toFixed(2) + ' ꜩ (' + p.date + ')',
      color: /Frog/i.test(p.name) ? 'var(--forest)' : (i === 0 ? 'var(--clay)' : 'var(--cobalt)')
    };
  }), {title: 'Tezos signing desk spend by project in tez', left: 205, right: 135, rowH: 34});

  /* 7. UES Seminar Self-Check Quiz */
  var quizHost = document.getElementById('quiz-host');
  var quizState = {};
  function updateQuizScore(){
    var answered = Object.keys(quizState).length;
    var right = Object.keys(quizState).filter(function(k){ return quizState[k]; }).length;
    document.getElementById('quiz-score').textContent = answered + ' of ' + CHECKS.length + ' checks answered · ' + right + ' understood';
  }
  function buildQuiz(){
    quizHost.innerHTML = '';
    quizState = {};
    CHECKS.forEach(function(q, idx){
      var card = document.createElement('div');
      card.className = 'quiz-card';
      var optsHtml = q.options.map(function(o){
        return '<label class="quiz-opt"><input type="radio" name="' + q.id + '" value="' + o.value + '"><span>' + o.label + '</span></label>';
      }).join('');
      card.innerHTML =
        '<div class="mono" style="font-size:11px;color:var(--clay);margin-bottom:4px">CHECK 0' + (idx + 1) + '</div>' +
        '<h4>' + q.question + '</h4>' +
        '<div class="quiz-opts">' + optsHtml + '</div>' +
        '<p class="quiz-fb" id="fb-' + q.id + '" role="status"></p>';
      card.addEventListener('change', function(ev){
        var val = ev.target.value;
        var fb = document.getElementById('fb-' + q.id);
        var ok = val === q.answer;
        quizState[q.id] = ok;
        fb.className = 'quiz-fb ' + (ok ? 'ok' : 'no');
        fb.textContent = ok ? q.explanation : 'Not quite — revisit the exhibit above and try another option.';
        updateQuizScore();
      });
      quizHost.appendChild(card);
    });
    updateQuizScore();
  }
  document.getElementById('quiz-reset').addEventListener('click', buildQuiz);
  buildQuiz();

  /* 8. Private Local-Only UES Study Receipt Exporter */
  document.getElementById('download-receipt').addEventListener('click', function(){
    var form = document.getElementById('receipt-form');
    var fd = new FormData(form);
    var right = Object.keys(quizState).filter(function(k){ return quizState[k]; }).length;
    var lines = [
      'UNIVERSITY OF EL SEGUNDO · PRIVATE STUDY RECEIPT',
      'Study: Case 06 — Office Noun, Froggos & Pump.fun (pointcast.xyz/ues/office-noun-froggo-pump)',
      'Issued locally: ' + new Date().toISOString(),
      'Learner / Desk: ' + (String(fd.get('learner') || '').trim() || '(anonymous local reader)'),
      'Self-Check Score: ' + right + ' of ' + CHECKS.length + ' understood',
      '',
      'Rail that surprised me most:',
      String(fd.get('rail') || '').trim() || '(not filled in)',
      '',
      'Operating principle I would keep:',
      String(fd.get('keep') || '').trim() || '(not filled in)',
      '',
      'Open question to test in 2027:',
      String(fd.get('question') || '').trim() || '(not filled in)',
      '',
      '---',
      'UES Philosophy 001 (No Degrees, Only Receipts): This receipt is self-attested and stays on your device.',
      'Not academic credit, accreditation, an on-chain credential, or investment advice.'
    ];
    var blob = new Blob([lines.join('\\n') + '\\n'], {type: 'text/plain;charset=utf-8'});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'ues-office-noun-froggo-study-receipt.txt';
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
    document.getElementById('receipt-status').textContent = 'Private receipt downloaded locally (ues-office-noun-froggo-study-receipt.txt).';
  });
})();
</script>
</body>
</html>
`;

export const onRequestGet: PagesFunction = () =>
  new Response(HTML, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
