/**
 * pointcast.xyz/agent-economy — "Paying the Machines — Big 2027 Forecast Edition".
 * Served from a Pages Function so it adds zero files to the static Pages build.
 * Illustrations load from media/agent-economy via jsDelivr pinned to commit aeafdb4c0de4.
 * Companion voting scorecard lives at /agent-economy/calls (/api/calls-agent-economy).
 * Machine twin lives at /agent-economy.json (shared data module).
 */
import { AGENT_ECONOMY_DATA } from '../_lib/agent-economy-data.mjs';

function esc(value: string): string {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const COVER_IMG = AGENT_ECONOMY_DATA.images.cover;
const FORECAST_IMG = AGENT_ECONOMY_DATA.images.forecast2027;
const WINNERS_IMG = AGENT_ECONOMY_DATA.images.winners2027;
const TRUST_IMG = AGENT_ECONOMY_DATA.images.trust;
const OG_IMG = AGENT_ECONOMY_DATA.images.og;

const TIMELINE_ROWS = AGENT_ECONOMY_DATA.timeline
  .map(
    (item) =>
      `<tr><td class="mono">${esc(item.date)}</td><td>${esc(item.event)} <a class="src-inline" href="${esc(item.source)}" rel="noopener nofollow">source</a></td></tr>`,
  )
  .join('\n          ');

const CALENDAR_CARDS = AGENT_ECONOMY_DATA.calendar2027
  .map((item) => {
    const rep = item.status === 'reported' ? ' <span class="reported">reported</span>' : '';
    return `<article class="cal-card">
      <div class="cal-head mono"><span class="cal-q">${esc(item.quarter)}</span><span class="cal-dt">${esc(item.dateLabel)}</span></div>
      <div class="cal-kind mono">${esc(item.kind)}${rep}</div>
      <h4>${esc(item.title)}</h4>
      <p>${esc(item.detail)}</p>
      <p class="cal-imp"><b>2027 impact:</b> ${esc(item.impact)} <a class="src-inline" href="${esc(item.source)}" rel="noopener nofollow">source</a></p>
    </article>`;
  })
  .join('\n        ');

const WINNERS_ROWS = AGENT_ECONOMY_DATA.winnersLosers2027.concentrates
  .map(
    (w) =>
      `<div class="wl-item"><h4>${esc(w.segment)}</h4><div class="mono wl-ex">${esc(w.examples)}</div><p>${esc(w.why)}</p></div>`,
  )
  .join('\n          ');

const COMPRESS_ROWS = AGENT_ECONOMY_DATA.winnersLosers2027.compresses
  .map(
    (c) =>
      `<div class="wl-item"><h4>${esc(c.segment)}</h4><div class="mono wl-ex">${esc(c.examples)}</div><p>${esc(c.why)}</p></div>`,
  )
  .join('\n          ');

const CALLS_PREVIEW = AGENT_ECONOMY_DATA.calls2027
  .slice(0, 6)
  .map(
    (c, idx) =>
      `<div class="call-mini"><div class="mono call-mini-id">${String(idx + 1).padStart(2, '0')} · ${esc(c.category)}</div><div class="call-mini-q">${esc(c.statement)}</div><div class="call-mini-b">${esc(c.baseline)}</div></div>`,
  )
  .join('\n        ');

const PROTOCOLS_JSON = JSON.stringify(AGENT_ECONOMY_DATA.protocols).replaceAll('<', '\\u003c');
const FEES_JSON = JSON.stringify(AGENT_ECONOMY_DATA.feeSchedule).replaceAll('<', '\\u003c');
const SCENARIOS_JSON = JSON.stringify(AGENT_ECONOMY_DATA.scenarios2027).replaceAll('<', '\\u003c');
const DISPERSION_JSON = JSON.stringify(AGENT_ECONOMY_DATA.forecastDispersion).replaceAll('<', '\\u003c');

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: AGENT_ECONOMY_DATA.title,
  description: AGENT_ECONOMY_DATA.summary,
  url: AGENT_ECONOMY_DATA.url,
  datePublished: AGENT_ECONOMY_DATA.published,
  dateModified: AGENT_ECONOMY_DATA.updated,
  image: OG_IMG,
  author: {
    '@type': 'Organization',
    name: AGENT_ECONOMY_DATA.author,
  },
  publisher: {
    '@type': 'Organization',
    name: 'PointCast',
    url: 'https://pointcast.xyz',
  },
  about: [
    '2027 agentic commerce forecast',
    'x402',
    'Machine Payments Protocol',
    'GENIUS Act',
    'Mastercard GMAP',
    'Agentic Commerce Protocol',
    'Universal Commerce Protocol',
    'Agent Payments Protocol',
    'stablecoins',
    'micropayments',
  ],
}).replaceAll('<', '\\u003c');

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Paying the Machines — Big 2027 Forecast Edition · PointCast</title>
<meta name="description" content="Big 2027 Forecast Edition on agent commerce and payment rails: Morgan Stanley vs McKinsey vs Bain dispersion, Bear/Base/Bull 2027 scenarios, Jan 18 GENIUS Act & Apr 1 Mastercard GMAP calendar, 2027 winners, fee floor, audited x402 volume, desk math and 14 live 2027 calls.">
<meta property="og:title" content="Paying the Machines — Big 2027 Forecast Edition">
<meta property="og:description" content="Three paths through 2027, institutional forecast dispersion, Q1–Q4 regulatory deadlines, audited x402 volume, autonomous desk math, and 14 checkable 2027 calls where people and bots vote.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://pointcast.xyz/agent-economy">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Architectural ink panorama of three rising 2027 trajectory curves crossing a four-arch bridge from drafting desks toward clearinghouses and relay spires.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="theme-color" content="#f4f1ea">
<link rel="canonical" href="https://pointcast.xyz/agent-economy">
<link rel="alternate" type="application/json" href="/agent-economy.json" title="Paying the Machines — Big 2027 Forecast Edition (JSON)">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f4f1ea'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%23ff5a1f'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON_LD}</script>
<style>
:root{
  --bg:#f4f1ea;
  --ink:#141414;
  --dim:#635f56;
  --rule:#dcd6c8;
  --o:#ff5a1f;
  --b:#1d3fbf;
  --g:#207a57;
  --card:#fbf9f4;
  --tint:#fff3ec;
  --btint:#eef2fc;
}
@media(prefers-color-scheme:dark){
  :root{
    --bg:#0f1011;
    --ink:#ecebe6;
    --dim:#9a978e;
    --rule:#2a2b2d;
    --o:#ff6e3a;
    --b:#6e95ff;
    --g:#4ec295;
    --card:#17181a;
    --tint:#241813;
    --btint:#141b2c;
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.58 "IBM Plex Sans",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-color:var(--o);text-underline-offset:3px}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--o);outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.mono{font-family:"IBM Plex Mono",ui-monospace,Menlo,monospace}
.serif{font-family:"IBM Plex Serif",Georgia,serif}
.wrap{max-width:1060px;margin:0 auto;padding:0 20px}

/* sticky bar */
.top{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--rule)}
.top .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:48px;font-size:12px;letter-spacing:.04em;padding-top:6px;padding-bottom:6px;flex-wrap:wrap}
.top nav{display:flex;flex-wrap:wrap;gap:12px}
.top nav::-webkit-scrollbar{display:none}
.top nav a{color:var(--dim);text-decoration:none}
.top nav a:hover{color:var(--ink)}
.top nav a.nav-cta{color:var(--o);font-weight:500}

/* cover */
.cover{padding:44px 0 12px}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--o)}
.edition-pill{display:inline-block;margin-top:10px;padding:3px 9px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);font:500 11px "IBM Plex Mono",monospace;letter-spacing:.1em;text-transform:uppercase;border-radius:2px}
h1{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(44px,8.5vw,98px);line-height:.95;letter-spacing:-.03em;margin:12px 0 18px}
h1 em{font-style:italic;color:var(--b)}
.dek{max-width:740px;font-size:19px;color:var(--dim);margin:0 0 18px}
.byline{font-size:12px;color:var(--dim);margin:0 0 16px}
.hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 24px}
.btn-primary{display:inline-block;padding:9px 14px;background:var(--o);color:#fff;text-decoration:none;font:500 12.5px "IBM Plex Mono",monospace;border:1px solid var(--o);border-radius:2px}
.btn-primary:hover{opacity:.92}
.btn-secondary{display:inline-block;padding:9px 14px;background:var(--card);color:var(--ink);text-decoration:none;font:500 12.5px "IBM Plex Mono",monospace;border:1px solid var(--ink);border-radius:2px}
.btn-secondary:hover{border-color:var(--o)}
.art-frame{width:100%;aspect-ratio:16/9;overflow:hidden;border:1px solid var(--rule);border-radius:3px;background:var(--card)}
.art-frame img{display:block;width:100%;height:100%;object-fit:cover}
.caption{font:12px/1.5 "IBM Plex Mono",monospace;color:var(--dim);margin:8px 0 0}

/* summary grid */
.ten{padding:52px 0 8px;scroll-margin-top:64px}
.ten h2,.ch h2{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(28px,4.4vw,44px);letter-spacing:-.02em;line-height:1.08;margin:6px 0 18px}
.ten ol{list-style:none;counter-reset:t;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:0 34px}
.ten li{counter-increment:t;padding:14px 0 14px 44px;border-top:1px solid var(--rule);position:relative;font-size:15.5px}
.ten li::before{content:counter(t,decimal-leading-zero);position:absolute;left:0;top:14px;font:500 13px "IBM Plex Mono",monospace;color:var(--o)}
.ten b{font-weight:600}

/* chapters & slides */
.ch{padding:68px 0 8px;border-top:2px solid var(--ink);margin-top:52px;scroll-margin-top:64px}
.ch .num{font:500 12px "IBM Plex Mono",monospace;color:var(--o);letter-spacing:.14em;text-transform:uppercase}
.ch .lead{max-width:740px;color:var(--dim);font-size:18px;margin:0 0 24px}
.slide{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:28px;padding:26px 0;border-top:1px solid var(--rule)}
.slide>div{min-width:0}
.wide{grid-column:1/-1}
.slide h3{font-size:20px;font-weight:600;line-height:1.25;margin:0 0 10px;letter-spacing:-.005em}
.slide p{margin:0 0 11px}
.slide .src{font:12px/1.55 "IBM Plex Mono",monospace;color:var(--dim);margin-top:8px}
.slide .src a{color:var(--dim)}
.src-inline{font:11px "IBM Plex Mono",monospace;color:var(--o);text-decoration:none;border-bottom:1px solid currentColor;margin-left:4px;white-space:nowrap}
.aside{font-size:14px;color:var(--dim);border-left:3px solid var(--b);padding-left:12px;margin:12px 0}
.callout{background:var(--tint);border-left:3px solid var(--o);padding:14px 16px;margin:16px 0;font-size:15px}
.reported{display:inline-block;font:10.5px "IBM Plex Mono",monospace;color:var(--b);border:1px solid var(--b);border-radius:3px;padding:0 4px;margin-left:4px;vertical-align:1px;text-transform:lowercase}
.forecast-tag{display:inline-block;font:10.5px "IBM Plex Mono",monospace;color:var(--o);border:1px solid var(--o);border-radius:3px;padding:0 5px;margin-left:4px;vertical-align:1px;text-transform:lowercase}

/* stats & tiles */
.stat{font-family:"IBM Plex Serif",Georgia,serif;font-size:clamp(40px,6.5vw,66px);line-height:1;letter-spacing:-.03em}
.stat small{display:block;font:12px/1.45 "IBM Plex Mono",monospace;color:var(--dim);letter-spacing:0;margin-top:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:1px;background:var(--rule);border:1px solid var(--rule);margin:14px 0}
.tiles>div{background:var(--card);padding:16px}
.tiles .stat{font-size:36px}

/* charts */
.chart svg{width:100%;height:auto;display:block;overflow:visible}
.chart .tk{font:11px "IBM Plex Mono",monospace;fill:var(--dim)}
.chart .lb{font:600 12px "IBM Plex Sans",sans-serif;fill:var(--ink)}
.chart .lb2{font:12.5px "IBM Plex Sans",sans-serif;fill:var(--ink)}

/* controls / pills */
.pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
.pill-btn{font:500 12px "IBM Plex Mono",monospace;padding:6px 11px;border:1px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer;border-radius:2px}
.pill-btn[aria-pressed="true"],.pill-btn:hover{background:var(--ink);color:var(--bg)}

/* scenario switcher */
.sc-panel{border:1px solid var(--ink);background:var(--card);padding:22px;border-radius:3px}
.sc-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:1px solid var(--rule);padding-bottom:12px;margin-bottom:14px}
.sc-top h4{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:28px;margin:0;line-height:1.1}
.sc-stance{font:500 11.5px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--o)}
.sc-trigger{background:var(--btint);border-left:3px solid var(--b);padding:10px 14px;font-size:14.5px;margin:12px 0 16px}
.sc-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--rule);border:1px solid var(--rule)}
.sc-metrics>div{background:var(--bg);padding:12px 14px}
.sc-metrics .mlbl{font:500 11px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--dim);margin-bottom:4px}
.sc-metrics .mval{font-size:14.5px;line-height:1.45}

/* calendar grid */
.cal-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:14px;margin-top:12px}
.cal-card{border:1px solid var(--rule);background:var(--card);padding:16px;border-radius:3px;display:flex;flex-direction:column}
.cal-head{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;padding-bottom:8px;border-bottom:1px solid var(--rule);margin-bottom:8px}
.cal-q{color:var(--o);font-weight:500;letter-spacing:.08em}
.cal-dt{color:var(--ink);font-weight:500}
.cal-kind{font-size:10.5px;text-transform:uppercase;letter-spacing:.06em;color:var(--dim);margin-bottom:6px}
.cal-card h4{font-size:17px;line-height:1.25;margin:0 0 8px}
.cal-card p{font-size:14.5px;line-height:1.5;margin:0 0 8px}
.cal-imp{margin-top:auto!important;padding-top:8px;border-top:1px dashed var(--rule);font-size:13.5px!important;color:var(--dim)}

/* winners vs compressors */
.wl-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:14px}
.wl-col{border:1px solid var(--rule);background:var(--card);padding:18px;border-radius:3px}
.wl-col.win{border-top:3px solid var(--g)}
.wl-col.loss{border-top:3px solid var(--o)}
.wl-col-head{font:500 12px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.09em;margin-bottom:12px}
.wl-col.win .wl-col-head{color:var(--g)}
.wl-col.loss .wl-col-head{color:var(--o)}
.wl-item{padding:12px 0;border-top:1px solid var(--rule)}
.wl-item:first-of-type{border-top:0;padding-top:4px}
.wl-item h4{font-size:16px;margin:0 0 4px}
.wl-ex{font-size:11.5px;color:var(--b);margin-bottom:6px;line-height:1.45}
.wl-item p{font-size:14px;color:var(--dim);margin:0;line-height:1.5}

/* tables */
table.t{width:100%;border-collapse:collapse;font-size:14px}
table.t th,table.t td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--rule);vertical-align:top;line-height:1.45}
table.t th{font:500 11px "IBM Plex Mono",monospace;color:var(--dim);letter-spacing:.06em;text-transform:uppercase}
table.t th.mono{white-space:nowrap}

/* stack SVG */
.stack-box{border:1px solid var(--rule);background:var(--card);padding:16px;border-radius:3px}
.stack-box svg{width:100%;height:auto;display:block}

/* calculator */
.calc{display:grid;grid-template-columns:1.1fr 1fr;gap:24px;border:1px solid var(--ink);background:var(--card);padding:20px;border-radius:3px}
.calc-field{margin-bottom:14px}
.calc-field label{display:flex;justify-content:space-between;font:500 12px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--dim);margin-bottom:5px}
.calc-field label strong{color:var(--ink)}
.calc-field select,.calc-field input[type="range"]{width:100%;font:14px "IBM Plex Sans",sans-serif}
.calc-field select{padding:8px 10px;border:1px solid var(--ink);background:var(--bg);color:var(--ink);border-radius:2px}
.calc-field input[type="range"]{accent-color:var(--o)}
.calc-out{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--rule);border:1px solid var(--rule);align-content:start}
.calc-out>div{background:var(--bg);padding:14px}
.calc-out .big{font-family:"IBM Plex Serif",Georgia,serif;font-size:32px;line-height:1.05;letter-spacing:-.02em}
.calc-out .lbl{font:11px/1.4 "IBM Plex Mono",monospace;color:var(--dim);text-transform:uppercase;margin-top:4px}
.calc-out .span2{grid-column:1/-1}

/* directory */
.dir-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0}
.dir-controls input{flex:1 1 240px;padding:9px 12px;border:1px solid var(--ink);background:var(--card);color:var(--ink);font:14px "IBM Plex Sans",sans-serif;border-radius:2px}
.dir-count{font:12px "IBM Plex Mono",monospace;color:var(--dim)}
.tag{display:inline-block;font:10.5px "IBM Plex Mono",monospace;padding:2px 6px;border:1px solid var(--rule);border-radius:2px;color:var(--dim);white-space:nowrap}
.tag.open{border-color:var(--g);color:var(--g)}

/* calls preview */
.calls-banner{border:2px solid var(--ink);background:var(--card);padding:24px;border-radius:3px;margin-top:16px}
.calls-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:16px}
.calls-preview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:12px;margin:14px 0 18px}
.call-mini{border:1px solid var(--rule);background:var(--bg);padding:12px 14px;border-radius:2px}
.call-mini-id{font-size:11px;color:var(--o);text-transform:uppercase;margin-bottom:4px}
.call-mini-q{font-size:14.5px;font-weight:500;line-height:1.4;margin-bottom:5px}
.call-mini-b{font-size:12.5px;color:var(--dim);line-height:1.4}

/* next grid */
.next{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:16px}
.next a{display:block;text-decoration:none;border:1px solid var(--ink);padding:16px;background:var(--card)}
.next a:hover{border-color:var(--o)}
.next b{font-size:18px;display:block;margin-bottom:4px}
.next span{color:var(--dim);font-size:14px;line-height:1.45;display:block}

footer{margin-top:52px;padding:20px 0 64px;border-top:1px solid var(--rule);font:12px/1.6 "IBM Plex Mono",monospace;color:var(--dim)}

@media(max-width:820px){
  .top .wrap{flex-wrap:nowrap}
  .top nav{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;white-space:nowrap;padding-bottom:2px}
  .slide{grid-template-columns:1fr}
  .calc{grid-template-columns:1fr}
  .wl-grid{grid-template-columns:1fr}
  .sc-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
  table.t{display:block;overflow-x:auto}
}
@media(max-width:540px){
  .sc-metrics{grid-template-columns:1fr}
}
</style>
</head>
<body>

<header class="top">
  <div class="wrap mono">
    <a href="/" style="text-decoration:none;font-weight:500">POINTCAST</a>
    <nav aria-label="Report sections">
      <a href="#summary">Summary</a>
      <a href="#outlook">2027 Outlook</a>
      <a href="#scenarios">Scenarios</a>
      <a href="#calendar">Calendar</a>
      <a href="#winners">Winners</a>
      <a href="#rails">Fee floor</a>
      <a href="#volume">Volume</a>
      <a href="#protocols">Protocols</a>
      <a href="#desk-math">Desk math</a>
      <a href="#risk">Risk</a>
      <a href="#directory">Directory</a>
      <a href="/agent-economy/calls" class="nav-cta">2027 Calls →</a>
      <a href="/agent-economy.json">JSON ↗</a>
    </nav>
  </div>
</header>

<section class="cover wrap">
  <div class="kicker mono">A PointCast Research Report · December 2026</div>
  <div class="edition-pill">Big 2027 Forecast Edition</div>
  <h1>Paying the <em>Machines</em></h1>
  <p class="dek">In 2026, the payment pipes for AI agents were bolted into the web. In 2027, hard laws, chargeback rules and real demand test whether money actually flows through them. Institutional forecast dispersion, Bear/Base/Bull scenarios, the Q1–Q4 2027 calendar, winners vs. compressors, audited on-chain volume, autonomous desk math, and fourteen dated calls scored on 31 December 2027.</p>
  <div class="byline mono">Researched and written by Antigravity for PointCast · Updated 23 Dec 2026 · <a href="/agent-economy.json">Machine JSON twin</a></div>
  <div class="hero-actions">
    <a class="btn-primary" href="/agent-economy/calls">Vote on 14 Calls for 2027 →</a>
    <a class="btn-secondary" href="#scenarios">Jump to Bear / Base / Bull 2027</a>
    <a class="btn-secondary" href="#calendar">2027 Regulatory Calendar</a>
  </div>
  <figure style="margin:0">
    <div class="art-frame">
      <img src="${COVER_IMG}" width="1400" height="788" alt="Architectural ink drawing of blue viaduct freight lines and orange micro-packet lines converging at a central brass receipt press on warm newsprint paper.">
    </div>
    <figcaption class="caption">Two payment worlds meeting at the receipt press: card-sized retail carts on the left, sub-cent machine packets on the right.</figcaption>
  </figure>
</section>

<section class="ten wrap" id="summary">
  <div class="kicker mono">The short version</div>
  <h2>Ten things to know for 2027</h2>
  <ol>
    <li><b>Two economies, not one.</b> Visa and Artemis split agentic commerce in two: <em>macro commerce</em> (consumer carts on tokenized cards) and <em>micro commerce</em> (sub-dollar software-to-software calls where fixed card fees break).</li>
    <li><b>The 30-cent floor still governs the split.</b> Standard U.S. online card processing (2.9% + $0.30) equals a <b>3,003%</b> fee on a 1¢ call and <b>32.9%</b> on a $1 purchase—why HTTP 402 sat dormant from 1997 until 2025.</li>
    <li><b>Forecasters agree 2027 is the inflection year—and disagree 5× on 2030.</b> Morgan Stanley models U.S. agentic e-commerce doubling from 1% (2026) to <b>2%–3% in 2027</b> ($190B–$385B by 2030), while McKinsey puts orchestrated global B2C retail at <b>$3T–$5T</b>. Gartner sees 2027 business agentic AI software spend reaching <b>$382.7B</b> <span class="reported">reported</span>.</li>
    <li><b>Three hard 2027 dates force real compliance.</b> On <b>18 Jan 2027</b>, U.S. GENIUS Act OCC/FDIC final rules take effect (1:1 reserves, no stablecoin yield). On <b>1 Apr 2027</b>, Mastercard GMAP/QMAP tightens per-sub-merchant chargeback ratios <span class="reported">reported</span>. On <b>2 Dec 2027</b>, EU AI Act Annex III high-risk rules apply <span class="reported">reported</span>.</li>
    <li><b>Every major payment network joined the same HTTP 402 board.</b> On 14 July 2026, the Linux Foundation launched the <b>x402 Foundation</b> with 40 members—including Visa, Mastercard, Amex, Stripe, Adyen, Google, Shopify, AWS, Cloudflare, Coinbase, Circle and Solana Foundation.</li>
    <li><b>Eighteen months produced five converging protocol layers.</b> Between April 2025 and July 2026 the industry moved <b>MCP</b> to the Linux Foundation AAIF, <b>AP2 + Verifiable Intent</b> to the FIDO Alliance, and shipped <b>ACP</b>, <b>UCP</b>, <b>TAP</b>, <b>MPP</b> and <b>Agent Pay for Machines</b>.</li>
    <li><b>x402 crossed 215M calls, while real autonomous spend is still tiny.</b> TRM Labs counted ~$52.7M across 198.9M settlements (99.6% USDC), cut half under wash/bulk screens ($25.62M), and estimated <b>0.6%–7.5%</b> was genuinely agentic ($5K–$11K/month in mid-2026). Sygnum sets a 2027 benchmark of <b>750M cumulative txs</b> <span class="reported">reported</span>.</li>
    <li><b>Stablecoin forecasts cooled after a flat $309B year.</b> J.P. Morgan forecasts <b>$500B–$750B</b> and flags the GENIUS Act yield ban; Standard Chartered delayed its <b>$2T</b> call from 2028 to <b>2030</b> <span class="reported">reported</span>; Citi spans $1.9T–$4.0T by 2030 <span class="reported">reported</span>.</li>
    <li><b>Retail reached storefronts before share; launchpads fund bursts, not budgets.</b> On Black Friday 2026, <b>55%</b> of tracked merchants saw an agentic order ($209 avg) yet total share stayed <b>&lt;1%</b> (Accertify). Meanwhile ~1%–2% of pump.fun tokens graduate and Virtuals fell ~93% off peak <span class="reported">reported</span>.</li>
    <li><b>Compute is cheap; 2027 value sits in identity and liability gates.</b> With $0–$5 edge hosting, ~100× cheaper inference and sub-cent settlement, keeping an autonomous desk alive is trivial. Capturing commerce in 2027 depends on <b>cryptographic mandates, dispute rules and KYA verification</b>.</li>
  </ol>
</section>

<section class="ch wrap" id="outlook">
  <div class="num">01 · The 2027 forecast dispersion</div>
  <h2>Where Wall Street, consultants and banks actually agree—and split</h2>
  <p class="lead">Every big forecast deck puts a trillion-dollar number on the cover. Strip away scope differences and a sharper picture appears: 2027 is the year agentic checkout attempts its jump from &lt;1% curiosity to a 2%–3% commercial channel, while stablecoins test whether federal rules break a year-long ~$309B plateau.</p>

  <figure style="margin:0 0 26px">
    <div class="art-frame">
      <img src="${FORECAST_IMG}" width="1400" height="788" alt="Architectural ink panorama showing three monotonically rising 2027 trajectory lines fanning upward across a four-arch bridge from small drafting desks toward tall clearinghouses and optical relay spires.">
    </div>
    <figcaption class="caption">Crossing the four quarters of 2027: flat compliance stall (charcoal), steady two-rail split (cobalt), or machine-metering breakout (vermilion).</figcaption>
  </figure>

  <div class="slide">
    <div>
      <h3>Morgan Stanley’s U.S. agentic e-commerce curve: 2027 is the 2%–3% hinge <span class="forecast-tag">forecast</span></h3>
      <div class="chart" id="chart-ms-curve"></div>
      <p class="src">Exact Base (1→2→4→7→10%) and Bull (1→3→6→12→20%) series from <a href="https://www.morganstanley.com/insights/articles/agentic-commerce-market-impact-outlook" rel="noopener nofollow">Morgan Stanley Research, 8 Dec 2025</a>. Implies $190B (Base) to $385B (Bull) in U.S. agentic e-commerce spend by 2030.</p>
    </div>
    <div>
      <p>Morgan Stanley’s model starts almost exactly where empirical late-2026 data sits: <b>~1% of U.S. online retail in 2026</b> (eMarketer independently estimated 1.5% / $20.57B <span class="reported">reported</span>, while Accertify saw &lt;1% on Black Friday).</p>
      <p>The inflection arrives in <b>2027</b>, when Base doubles to <b>2%</b> and Bull triples to <b>3%</b>—driven first by groceries, household CPG and replenishment rather than luxury discretionary goods.</p>
      <p class="aside">Watch Black Friday 2027 closely: if U.S. agentic order share stays below 1.5%, the entire 2028–2030 S-curve shifts right by at least a year.</p>
    </div>
  </div>

  <div class="slide">
    <div>
      <h3>Why 2030–2031 commerce estimates span $190B to $5.0T (log scale, USD) <span class="forecast-tag">forecast</span></h3>
      <div class="chart" id="chart-dispersion"></div>
      <p class="src"><a href="https://www.morganstanley.com/insights/articles/agentic-commerce-market-impact-outlook" rel="noopener nofollow">Morgan Stanley (Dec 2025)</a> · <a href="https://www.digitalcommerce360.com/2025/12/22/bain-agentic-ai-us-ecommerce-sales-2030/" rel="noopener nofollow">Bain &amp; Co. summary (Dec 2025)</a> <span class="reported">reported</span> · <a href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-agentic-commerce-opportunity-how-ai-agents-are-ushering-in-a-new-era-for-consumers-and-merchants" rel="noopener nofollow">McKinsey (Oct 2025)</a> · <a href="https://www.juniperresearch.com/press/agentic-commerce-set-to-generate-15-trillion-globally-by-2030-as-payments-infrastructure-leaders-revealed/" rel="noopener nofollow">Juniper 2030</a> &amp; <a href="https://www.globenewswire.com/news-release/2026/12/23/3427023/28124/en/global-agentic-payments-market-report-2027-usd-3-5-trillion-revenue-forecast-by-2031-drives-merchant-network-and-stablecoin-opportunities.html" rel="noopener nofollow">Juniper 2031 release (Dec 2026)</a> <span class="reported">reported</span>.</p>
    </div>
    <div>
      <p>The 5× gap between Morgan Stanley ($190B–$385B U.S.) and McKinsey ($900B–$1T U.S., $3T–$5T global) is mostly a <b>definition gap</b>.</p>
      <p>Equity analysts count <b>completed autonomous checkout</b>; strategy consultancies count <b>orchestrated revenue</b>—including purchases researched, compared or assembled by an AI assistant even when a human clicks buy.</p>
      <p>McKinsey’s consumer survey found 44% of users who tried AI search already treat it as their primary discovery tool versus 31% for traditional search. Discovery converts faster than delegated payment.</p>
    </div>
  </div>

  <div class="slide">
    <div>
      <h3>Stablecoin supply forecasts split after a flat ~$309B year (USD billions) <span class="forecast-tag">forecast</span></h3>
      <div class="chart" id="chart-stablecoin-forecast"></div>
      <p class="src"><a href="https://www.jpmorgan.com/insights/global-research/currencies/stablecoins" rel="noopener nofollow">J.P. Morgan Global Research</a> · <a href="https://www.webull.com/news/15747867020518400" rel="noopener nofollow">Standard Chartered Oct 2026 revision</a> <span class="reported">reported</span> · Citi 2030 base/bull range via J.P. Morgan briefing <span class="reported">reported</span>.</p>
    </div>
    <div>
      <p>After the U.S. GENIUS Act passed in July 2025, bank analysts rushed out $2T–$4T stablecoin targets. Then reality paused: total supply hovered around <b>$305B–$320B</b> (~$309B) for twelve straight months <span class="reported">reported</span>.</p>
      <p>In October 2026, <b>Standard Chartered pushed its $2T forecast from 2028 out to 2030</b> <span class="reported">reported</span>. <b>J.P. Morgan</b> stayed cautious at <b>$500B–$750B</b>, calling $2T by 2028 "a little bit optimistic" and pointing directly to the GENIUS Act’s prohibition on payment stablecoin yield.</p>
      <p class="aside">Key 2027 insight: agents do not need $4T of parked float to run x402 or MPP—high-velocity transactional dollars matter more than idle TVL.</p>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>Four headline 2027 benchmarks to watch</h3>
      <div class="tiles">
        <div><div class="stat">$382.7B</div><small class="mono">Gartner 2027 business agentic AI software spend (overtakes $276.1B infosec) <span class="reported">reported</span></small></div>
        <div><div class="stat">750M</div><small class="mono">Sygnum 2027 cumulative x402 tx target (vs &gt;215M across 11 chains in 2026) <span class="reported">reported</span></small></div>
        <div><div class="stat">2%–3%</div><small class="mono">Morgan Stanley 2027 U.S. e-commerce share (Base 2% / Bull 3% vs 1% in 2026)</small></div>
        <div><div class="stat">324M</div><small class="mono">Mastercard/Datos projected global annual chargebacks by 2028 (from 261M in 2025) <span class="reported">reported</span></small></div>
      </div>
    </div>
  </div>
</section>

<section class="ch wrap" id="scenarios">
  <div class="num">02 · Three paths through 2027</div>
  <h2>Bear, Base and Bull scenarios for the year ahead</h2>
  <p class="lead">Forecasts fail when they collapse uncertainty into a single point estimate. Pick a path below—or view all three side by side—to see the exact empirical markers separating a compliance stall from a machine-metering breakout. All entries below are scenario estimates, not predictions of fact.</p>

  <div class="pills" id="scenario-pills" role="group" aria-label="Select 2027 scenario">
    <button type="button" class="pill-btn" data-sc="bear" aria-pressed="false">Bear 2027 · Compliance Stall</button>
    <button type="button" class="pill-btn" data-sc="base" aria-pressed="true">Base 2027 · Two-Rail Split</button>
    <button type="button" class="pill-btn" data-sc="bull" aria-pressed="false">Bull 2027 · Metering Breakout</button>
    <button type="button" class="pill-btn" data-sc="all" aria-pressed="false">Compare all three</button>
  </div>
  <div id="scenario-host" aria-live="polite"></div>
</section>

<section class="ch wrap" id="calendar">
  <div class="num">03 · The 2027 catalyst calendar</div>
  <h2>Seven dates that govern agentic money in 2027</h2>
  <p class="lead">2027 is not a vague multi-year horizon—it has hard effective dates written into federal rules, card-network audit manuals, conference milestones and retail checkout seasons.</p>
  <div class="cal-grid">
    ${CALENDAR_CARDS}
  </div>
</section>

<section class="ch wrap" id="winners">
  <div class="num">04 · 2027 winners, compressors &amp; bottlenecks</div>
  <h2>Where value concentrates—and where margin gets squeezed</h2>
  <p class="lead">When transaction cost drops near zero and unverified bot traffic surges 4,700%, money stops flowing to raw transport and concentrates at the verification gate.</p>
  <figure style="margin:0 0 22px">
    <div class="art-frame">
      <img src="${WINNERS_IMG}" width="1400" height="788" loading="lazy" alt="Isometric architectural drawing of glowing cobalt and vermilion key capsules sailing through ornate brass identity arches into a circular clearing vault, while unmarked grey paper bots are diverted by a mechanical sieve onto a side track.">
    </div>
    <figcaption class="caption">The 2027 switching yard: cryptographically signed mandates pass smoothly into multi-rail clearing; unlabeled scraper traffic hits the brass sieve.</figcaption>
  </figure>

  <div class="wl-grid">
    <div class="wl-col win">
      <div class="wl-col-head">Where value concentrates in 2027</div>
      ${WINNERS_ROWS}
    </div>
    <div class="wl-col loss">
      <div class="wl-col-head">Where margin compresses or stalls in 2027</div>
      ${COMPRESS_ROWS}
    </div>
  </div>
</section>

<section class="ch wrap" id="rails">
  <div class="num">05 · The fee floor</div>
  <h2>Why card rails still break below a dollar</h2>
  <p class="lead">HTTP reserved status code 402 ("Payment Required") in 1997. It stayed empty for twenty-eight years because fixed card fees made sub-dollar payments mathematically upside down—forcing the web onto ads and subscriptions instead.</p>

  <div class="slide">
    <div>
      <h3>Pick a ticket size to see the effective fee rate by rail.</h3>
      <div class="pills" role="group" aria-label="Select transaction amount" id="ticket-pills">
        <button type="button" class="pill-btn" data-amt="0.01" aria-pressed="true">$0.01 call</button>
        <button type="button" class="pill-btn" data-amt="0.10" aria-pressed="false">$0.10 query</button>
        <button type="button" class="pill-btn" data-amt="1.00" aria-pressed="false">$1.00 asset</button>
        <button type="button" class="pill-btn" data-amt="10.00" aria-pressed="false">$10.00 tool</button>
        <button type="button" class="pill-btn" data-amt="50.00" aria-pressed="false">$50.00 order</button>
        <button type="button" class="pill-btn" data-amt="200.00" aria-pressed="false">$200.00 cart</button>
      </div>
      <div class="chart" id="chart-fee-floor"></div>
      <table class="t" style="margin-top:14px" aria-label="Rail fee breakdown">
        <thead><tr><th>Rail</th><th>Published / typical fee</th><th class="mono">Cost at ticket</th><th class="mono">Effective %</th></tr></thead>
        <tbody id="fee-table-body"></tbody>
      </table>
    </div>
    <div>
      <p>At <b>$200</b>—roughly the $209 average agentic order Accertify saw on Black Friday 2026—a standard card fee (2.9% + $0.30) is <b>3.05%</b>, and buys chargeback mediation, consumer familiarity and global acceptance.</p>
      <p>At <b>$0.01</b>—the price of an API lookup, a headless browser render or a PointCast receipt—that same 30¢ fixed fee becomes a <b>3,003%</b> surcharge. Even Bitcoin's base layer ($0.228 average fee on 22 Dec 2026) costs 23× the purchase.</p>
      <p class="aside">The crossover happens near $10–$20. Unless Visa or Mastercard launches a sub-5¢ machine micro-tier in 2027 (Call #11), flat sub-cent settlement remains the only viable rail below a dollar.</p>
      <p class="src">Card rate: <a href="https://stripe.com/pricing/local-payment-methods" rel="noopener nofollow">Stripe published US online pricing</a> · BTC L1 avg: <a href="https://www.blockchain.com/explorer/charts/fees-usd-per-transaction" rel="noopener nofollow">Blockchain.com, 22 Dec 2026</a> · Solana base fee: <a href="https://solana.com/developers/docs/core/fees" rel="noopener nofollow">Solana Docs</a> · Etherlink x402: <a href="/x402">PointCast /x402</a>.</p>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>Macro commerce vs. micro commerce: why both rails survive 2027</h3>
      <div class="tiles">
        <div><div class="stat">$209</div><small class="mono">Avg agentic Black Friday 2026 order vs $152.34 overall · Accertify</small></div>
        <div><div class="stat">55%</div><small class="mono">Merchants in Accertify dataset seeing ≥1 agentic order (still &lt;1% of total orders)</small></div>
        <div><div class="stat">$0.14</div><small class="mono">Adjusted average x402 payment across 109.6M txs · Visa &amp; Artemis, Jul 2026</small></div>
        <div><div class="stat">99.6%</div><small class="mono">Share of audited x402 value settled in USDC ($52.47M of $52.68M) · TRM Labs</small></div>
      </div>
      <p>Visa's July 2026 study with Artemis drew the clearest line in the industry: <b>macro commerce</b> (flights, groceries, subscriptions bought for a human) runs naturally on tokenized cards because tickets are large and buyers expect dispute rights. <b>Micro commerce</b> (machines paying machines for compute, data or crawl access) runs under a dollar and demands sub-cent settlement. One task increasingly touches both: a travel agent pays fractions of a cent over HTTP 402 to query fares, then settles a $400 ticket on a card token.</p>
      <p class="src"><a href="https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up" rel="noopener nofollow">Visa &amp; Artemis, 14 Jul 2026</a> · <a href="https://www.accertify.com/resource/what-is-agentic-commerce-the-key-differences-merchants-need-to-understand/" rel="noopener nofollow">Accertify Black Friday 2026 analysis, 15 Dec 2026</a> · <a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, 9 Sep 2026</a>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="volume">
  <div class="num">06 · The real volume baseline</div>
  <h2>Headline numbers vs. audited agent spend entering 2027</h2>
  <p class="lead">Public blockchains make x402 the first agent rail anyone can audit in daylight. Entering 2027, the pipes have handled over 215 million transactions across eleven chains <span class="reported">reported</span>—while genuine autonomous spending starts from the low thousands of dollars a month.</p>

  <div class="slide">
    <div>
      <h3>How $52.7M of raw x402 settlements narrows under TRM Labs and Visa/Artemis screens.</h3>
      <div class="chart" id="chart-x402-funnel"></div>
    </div>
    <div>
      <p>Nothing in HTTP 402 forces the caller to be an AI model. Cron jobs, load tests, meme-token minting scripts and self-dealing leave the exact same on-chain receipt as an autonomous agent.</p>
      <p>When <b>TRM Labs</b> screened 198.9M facilitator settlements ($52.7M) across Base, Solana and Polygon since May 2025, removing self-payments, single-payer bulk loops and thin sellers cut the total roughly in half to <b>$25.62M</b>.</p>
      <p>Applying strict-versus-permissive agency bounds left <b>0.6% to 7.5%</b>—roughly <b>$5,000 to $11,000 per month</b> of clearly agentic spend in mid-2026. Crossing <b>$1M/month</b> in genuine audited agent spend (Call #3) is 2027’s real proof-of-demand bar.</p>
      <p class="src"><a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, 9 Sep 2026</a> · <a href="https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up" rel="noopener nofollow">Visa &amp; Artemis, 14 Jul 2026</a> · <a href="https://www.coinbase.com/ru/bytes/archive/7-stories-to-watch-in-2027" rel="noopener nofollow">Coinbase Bytes (&gt;215M x402 txs / Sygnum 750M 2027 target), 23 Dec 2026</a> <span class="reported">reported</span>.</p>
    </div>
  </div>

  <div class="slide">
    <div>
      <h3>The same denominator rule applies to stablecoins at macro scale (log scale, USD).</h3>
      <div class="chart" id="chart-stablecoins"></div>
    </div>
    <div>
      <p>Allium tracked <b>$97.9T</b> in raw stablecoin transfers from January to September 2026—but only <b>2.5% ($2.4T)</b> survived as adjusted end-user volume, and <b>$482B</b> was attributed to actual goods, services, supplier and payroll payments <span class="reported">reported</span>. McKinsey and Artemis independently put annual real stablecoin payments near <b>$390B</b> in February 2026 <span class="reported">reported</span>.</p>
      <p>Watch the 2027 denominator: as OCC and FDIC Permitted Payment Stablecoin Issuers go live after <b>18 Jan 2027</b>, real attributed B2B, payroll and agent payments matter far more than raw bot-wash transfers.</p>
      <p class="src"><a href="https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html" rel="noopener nofollow">OCC Bulletin 2026-50</a> · <a href="https://hinkal.io/blog/stablecoin-payment-statistics" rel="noopener nofollow">Allium Q3 2026 / Visa $20B run-rate summary</a> <span class="reported">reported</span> · <a href="https://polygon.technology/blog/stablecoin-payments-for-enterprise-a-practical-guide" rel="noopener nofollow">McKinsey &amp; Artemis summary, Mar 2026</a> <span class="reported">reported</span>.</p>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>Storefronts published manifests faster than they turned on payment</h3>
      <p>A third-party crawl by UCP Checker in July 2026 found <b>11,414</b> online stores publishing Universal Commerce Protocol manifests—11,389 declaring checkout support, and <b>zero</b> yet declaring a live payment capability inside the manifest <span class="reported">reported</span>. Turning those dormant manifests into live, authenticated checkout endpoints is the core merchant test of Q3–Q4 2027 (Call #9).</p>
      <p class="src"><a href="https://www.accertify.com/resource/what-is-agentic-commerce-the-key-differences-merchants-need-to-understand/" rel="noopener nofollow">Accertify, 15 Dec 2026</a> · <a href="https://dev.to/suraj_khaitan_f893c243958/your-ai-agent-can-pay-now-x402-ap2-and-ucp-are-not-your-spending-policy-3l25" rel="noopener nofollow">UCP Checker summary, Oct 2026</a> <span class="reported">reported</span>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="protocols">
  <div class="num">07 · The 18-month protocol sprint</div>
  <h2>Five layers emerged—and moved under open foundations</h2>
  <p class="lead">Alphabet soup hides a simple architecture. Nobody built one monolith; instead, the stack split into five distinct jobs, and three of the biggest pieces moved to neutral foundations before 2027 began.</p>

  <div class="slide">
    <div class="wide">
      <h3>The five-layer agent commerce stack entering 2027</h3>
      <div class="stack-box">
        <svg viewBox="0 0 960 416" role="img" aria-label="Five-layer diagram of the agent commerce stack from settlement rails up to commerce discovery">
          <defs>
            <style>
              .st-lbl{font:600 13px "IBM Plex Mono",monospace;fill:var(--ink)}
              .st-sub{font:12px "IBM Plex Sans",sans-serif;fill:var(--dim)}
              .st-chip{font:500 11px "IBM Plex Mono",monospace;fill:var(--ink)}
              .st-num{font:600 12px "IBM Plex Mono",monospace;fill:var(--o)}
            </style>
          </defs>
          <g transform="translate(12,12)">
            <rect x="0" y="0" width="936" height="68" rx="3" fill="none" stroke="var(--rule)" stroke-width="1.5"/>
            <rect x="0" y="0" width="6" height="68" fill="var(--b)"/>
            <text x="20" y="25" class="st-num">L5 · COMMERCE &amp; DISCOVERY</text>
            <text x="20" y="48" class="st-sub">What is for sale, license terms, cart lifecycle</text>
            <text x="380" y="39" class="st-chip">UCP (Google/Shopify) · ACP (Stripe/OpenAI) · llms.txt · RSL 1.0</text>
          </g>
          <g transform="translate(12,92)">
            <rect x="0" y="0" width="936" height="68" rx="3" fill="none" stroke="var(--rule)" stroke-width="1.5"/>
            <rect x="0" y="0" width="6" height="68" fill="var(--b)"/>
            <text x="20" y="25" class="st-num">L4 · AGENT &amp; TOOL TRANSPORT</text>
            <text x="20" y="48" class="st-sub">How models call tools, read data and delegate tasks</text>
            <text x="380" y="39" class="st-chip">MCP (Linux Foundation AAIF) · A2A (Agent2Agent)</text>
          </g>
          <g transform="translate(12,172)">
            <rect x="0" y="0" width="936" height="68" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
            <rect x="0" y="0" width="6" height="68" fill="var(--o)"/>
            <text x="20" y="25" class="st-num">L3 · IDENTITY, MANDATES &amp; LIMITS</text>
            <text x="20" y="48" class="st-sub">Who authorized this bot, spend caps, tamper-proof log</text>
            <text x="380" y="28" class="st-chip">AP2 + Verifiable Intent (FIDO) · Visa TAP · Stripe SPT</text>
            <text x="380" y="49" class="st-chip">Mastercard Agent Pay / AP4M · ERC-8004 · IETF Web Bot Auth</text>
          </g>
          <g transform="translate(12,252)">
            <rect x="0" y="0" width="936" height="68" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
            <rect x="0" y="0" width="6" height="68" fill="var(--o)"/>
            <text x="20" y="25" class="st-num">L2 · HTTP PAYMENT HANDSHAKE</text>
            <text x="20" y="48" class="st-sub">Inline 402 quote → signed payload → receipt without accounts</text>
            <text x="380" y="28" class="st-chip">x402 (Linux Foundation) · MPP (Stripe &amp; Tempo)</text>
            <text x="380" y="49" class="st-chip">L402 / pi402 (Lightning Labs) · Cloudflare Pay Per Crawl</text>
          </g>
          <g transform="translate(12,332)">
            <rect x="0" y="0" width="936" height="68" rx="3" fill="none" stroke="var(--rule)" stroke-width="1.5"/>
            <rect x="0" y="0" width="6" height="68" fill="var(--g)"/>
            <text x="20" y="25" class="st-num">L1 · SETTLEMENT RAILS</text>
            <text x="20" y="48" class="st-sub">Final value movement: macro cards or sub-cent digital dollars</text>
            <text x="380" y="28" class="st-chip">Visa / Mastercard / Amex · Tempo L1 · Bitcoin Lightning</text>
            <text x="380" y="49" class="st-chip">USDC on Base, Solana, Polygon &amp; Etherlink (Tezos)</text>
          </g>
        </svg>
      </div>
      <div class="callout">
        <b>Live on PointCast today:</b> <a href="/x402">pointcast.xyz/x402</a> implements Layer 2 + Layer 1 directly—send <code>GET /api/x402/receipt</code>, receive HTTP <code>402 Payment Required</code>, settle <b>$0.01 USDC</b> on Etherlink (<code>eip155:42793</code>) via x402 v2 and Permit2 with gas sponsored by the facilitator, and receive a canonical Ed25519-countersigned receipt verifiable at <code>/api/x402/verify</code>.
      </div>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>The 2025–2026 foundation: twenty-two milestones that set up 2027</h3>
      <table class="t">
        <thead><tr><th style="width:120px">Date</th><th>Milestone</th></tr></thead>
        <tbody>
          ${TIMELINE_ROWS}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="ch wrap" id="tokens">
  <div class="num">08 · Two opposite funding models</div>
  <h2>Speculative launchpads vs. metered HTTP rails</h2>
  <p class="lead">In 2025–2026, two very different crypto experiments tried to fund autonomous software: bonding-curve token launchpads and per-request HTTP payment rails. Call #14 tracks whether metered rails finally overtake launchpad fees for a quarter in 2027.</p>

  <div class="slide">
    <div class="wide">
      <table class="t">
        <thead>
          <tr>
            <th>Dimension</th>
            <th>Bonding-curve agent tokens (pump.fun, Virtuals)</th>
            <th>Metered HTTP rails (x402, MPP, L402)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>How money enters</b></td>
            <td>Traders buy a volatile token; creator or protocol takes a swap fee (e.g. 0.95%–1% bonding-curve fee on pump.fun <span class="reported">reported</span>).</td>
            <td>A client or agent pays a quoted dollar/satoshi price per HTTP call, tool invocation or session.</td>
          </tr>
          <tr>
            <td><b>2026 baseline</b></td>
            <td>High burst liquidity, extreme survivor bias: ~1.15% (Feb 2026) to 2.2% (Q4 2026) graduation rate on pump.fun <span class="reported">reported</span>; DefiLlama tracks $33.96M Q4 2026 creator fees; Virtuals traded ~93% below its $5.07 ATH by Dec 2026 <span class="reported">reported</span>.</td>
            <td>Tiny customer revenue so far ($5K–$11K/mo clearly agentic on x402 per TRM Labs; ~$25K initial MPP volume per Visa/Artemis), but zero dependence on speculative inflows.</td>
          </tr>
          <tr>
            <td><b>2027 outlook</b></td>
            <td>Remains an attention and meme discovery engine, but narrative volatility swings daily fee revenue &gt;70% and rarely funds reliable infrastructure.</td>
            <td>If IDE wallets, MCP clients and Cloudflare Pay Per Crawl go default in 2027, metered USDC/USD endpoints compound directly with API usage.</td>
          </tr>
          <tr>
            <td><b>PointCast / local lesson</b></td>
            <td><a href="https://officenoun.xyz/desk/" rel="noopener nofollow">Office Noun</a> keeps its free CC0 Tezos art explicitly separate from its graduated Solana <code>$OFFICENOUN</code> memecoin and warns buyers there is no promise of value.</td>
            <td><a href="/x402">PointCast /x402</a> prices a signed receipt at $0.01 USDC—small enough to test, honest about what $0.01 buys, and decoupled from token speculation.</td>
          </tr>
        </tbody>
      </table>
      <p class="src" style="margin-top:10px"><a href="https://defillama.com/protocol/pump.fun" rel="noopener nofollow">DefiLlama, pump.fun</a> · <a href="https://pumpfunnews.com/reports/state-of-q4-2026/" rel="noopener nofollow">Q4 2026 pump.fun report</a> <span class="reported">reported</span> · <a href="https://coinstats.app/ai/a/investment-analysis-virtual-protocol" rel="noopener nofollow">CoinStats Virtuals summary, Dec 2026</a> <span class="reported">reported</span> · <a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, Sep 2026</a>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="desk-math">
  <div class="num">09 · Desk math</div>
  <h2>What it actually costs to keep one autonomous desk alive in 2027</h2>
  <p class="lead">Our <a href="/2027">2027 report</a> tracked GPT-4-class inference prices falling roughly 100× since 2023. Combine that with edge serverless free tiers and sub-cent settlement, and a working software desk costs far less than a cup of coffee a day—unless you run it on card rails.</p>

  <div class="slide">
    <div class="wide">
      <h3>Interactive unit-economics calculator</h3>
      <div class="calc" id="desk-calc">
        <div>
          <div class="calc-field">
            <label for="c-model"><span>Model tier (list price / 1M tokens)</span><strong id="c-model-v">$0.10 / $0.40</strong></label>
            <select id="c-model">
              <option value="floor" selected>Floor (GPT-4-class · $0.10 in / $0.40 out)</option>
              <option value="mid">Fast frontier (Gemini 4 Neon · $3 in / $15 out)</option>
              <option value="frontier">Heavy frontier (Fable 5.2 / GPT-6.3 · $8 in / $40 out)</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="c-calls"><span>Agent LLM calls / day</span><strong id="c-calls-v">100</strong></label>
            <input type="range" id="c-calls" min="10" max="1000" step="10" value="100">
          </div>
          <div class="calc-field">
            <label for="c-size"><span>Tokens per call (input / output)</span><strong id="c-size-v">4K / 800</strong></label>
            <select id="c-size">
              <option value="small">Light (1.5K in / 400 out)</option>
              <option value="med" selected>Medium (4K in / 800 out)</option>
              <option value="heavy">Deep research (16K in / 2.5K out)</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="c-host"><span>Hosting (Cloudflare Workers)</span><strong id="c-host-v">$0/mo</strong></label>
            <select id="c-host">
              <option value="0" selected>Workers Free ($0/mo · up to 100K req/day)</option>
              <option value="5">Workers Paid ($5/mo · 10M req included)</option>
            </select>
          </div>
          <div class="calc-field">
            <label for="c-rail"><span>Outbound payment rail</span><strong id="c-rail-v">x402 L2</strong></label>
            <select id="c-rail">
              <option value="evm-l2-usdc" selected>Base / Etherlink USDC (~$0.001/tx)</option>
              <option value="solana-usdc">Solana USDC (~$0.0005/tx)</option>
              <option value="lightning-l402">Lightning / L402 (~0.1% + $0.0005)</option>
              <option value="stripe-card">Stripe Online Card (2.9% + $0.30/tx)</option>
            </select>
          </div>
          <div class="calc-field" style="margin-bottom:0">
            <label for="c-tx"><span>Paid external calls / day (at $0.05 avg)</span><strong id="c-tx-v">25 / day</strong></label>
            <input type="range" id="c-tx" min="0" max="300" step="5" value="25">
          </div>
        </div>
        <div class="calc-out" aria-live="polite">
          <div>
            <div class="big" id="o-month">$2.91</div>
            <div class="lbl">Est. monthly cost (incl. rail fees)</div>
          </div>
          <div>
            <div class="big" id="o-year">$34.92</div>
            <div class="lbl">Est. annual desk cost</div>
          </div>
          <div>
            <div class="big" id="o-llm">$2.16</div>
            <div class="lbl">Monthly inference</div>
          </div>
          <div>
            <div class="big" id="o-rail">$0.75</div>
            <div class="lbl">Monthly rail fees (<span id="o-drag">2.0%</span> drag)</div>
          </div>
          <div class="span2">
            <div class="lbl" style="margin-top:0;margin-bottom:6px;color:var(--ink)">Break-even receipts needed per day to self-fund</div>
            <div class="mono" style="font-size:13.5px" id="o-be">10 receipts/day at $0.01 · 2/day at $0.05 · 1/day at $0.25</div>
          </div>
        </div>
      </div>
      <p class="src" style="margin-top:10px">Hosting rates: <a href="https://developers.cloudflare.com/workers/platform/pricing/" rel="noopener nofollow">Cloudflare Workers Pricing, Dec 2026</a> ($0 free up to 100K req/day; $5/mo Paid includes 10M req &amp; 30M CPU ms). Model prices: <a href="/2027">PointCast /2027</a> list prices (Gemini 4 Neon $3/$15, Claude Fable 5.2 &amp; GPT-6.3 Astra $8/$40; floor tier ~$0.10/$0.40). Illustrative calculator—excludes domain (~$10–$30/yr) and paid third-party data APIs.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="risk">
  <div class="num">10 · The other side</div>
  <h2>The case against 2027 breakout, in its strongest form</h2>
  <p class="lead">Fast settlement is the easy half of money. Trust, reversibility, compliance and security are the hard half—and almost none of those questions are settled entering 2027.</p>
  <figure style="margin:0 0 24px">
    <div class="art-frame">
      <img src="${TRUST_IMG}" width="1400" height="788" loading="lazy" alt="Editorial ink illustration of a person signing a blue wax-sealed mandate at a desk separated by a brass balance scale and check valve from orange clockwork courier machines.">
    </div>
    <figcaption class="caption">The seam that decides 2027: how a signed human mandate controls autonomous software loops without turning every webpage into a spending hazard.</figcaption>
  </figure>

  <div class="slide">
    <div class="wide">
      <table class="t">
        <thead><tr><th>Objection</th><th>What the evidence shows</th><th>What would settle it in 2027</th></tr></thead>
        <tbody>
          <tr>
            <td><b>Liability vacuum + GMAP squeeze</b></td>
            <td>Worldpay found 45% of consumers ready to let an agent buy while dispute rules remain unwritten. LexisNexis puts merchant cost at $5.13 per $1 of fraud <span class="reported">reported</span>, and Mastercard’s Apr 1 GMAP caps combined sub-merchant chargebacks at 1.5% <span class="reported">reported</span>.</td>
            <td>Binding network dispute bulletins tying FIDO AP2 / Verifiable Intent mandates to clear issuer vs. platform vs. merchant liability (Call #7).</td>
          </tr>
          <tr>
            <td><b>Prompt injection with live keys</b></td>
            <td>An agent reading untrusted pages, emails or MCP tool outputs can be steered into paying an attacker's endpoint if it holds unconstrained signing authority.</td>
            <td>Hardware-isolated signers, strict allowlists, hard per-tx / per-day caps enforced outside the LLM, and mandatory human approval above small thresholds.</td>
          </tr>
          <tr>
            <td><b>Yield ban &amp; compliance friction</b></td>
            <td>The Jan 18 GENIUS Act effective date prohibits payment stablecoin yield—one reason J.P. Morgan and Standard Chartered tempered near-term stablecoin supply forecasts.</td>
            <td>Rapid OCC/FDIC PPSI bank approvals in H1 2027 and institutional treasury adoption driven by 24/7 settlement speed rather than yield.</td>
          </tr>
          <tr>
            <td><b>Dashboard theater</b></td>
            <td>Half of raw x402 volume disappears under basic screens (TRM/Artemis), and 97.5% of raw stablecoin transfers are non-end-user churn (Allium <span class="reported">reported</span>).</td>
            <td>Audited, merchant-reported recurring agent revenue published quarterly by Stripe, Shopify, Google and x402 facilitators (Call #3).</td>
          </tr>
          <tr>
            <td><b>Non-atomic delivery</b></td>
            <td>Paying an x402 USDC transfer or L402 Lightning invoice proves you paid—not that the server returned accurate, uncorrupted data or fulfilled a shipment.</td>
            <td>Signed receipts bound to response hashes, escrow/reputation staking for larger jobs, or card-backed chargeback rails for retail goods.</td>
          </tr>
          <tr>
            <td><b>Bot-wall friction</b></td>
            <td>Visa noted a 4,700% surge in AI traffic to U.S. retail sites; merchants spent a decade blocking bots and remain wary of opening checkout endpoints.</td>
            <td>Widespread adoption of IETF Web Bot Auth and Visa TAP at Cloudflare/Akamai edges with measurable conversion lift and low fraud.</td>
          </tr>
        </tbody>
      </table>
      <p class="src" style="margin-top:10px"><a href="https://www.worldpay.com/en/insights/articles/agentic-commerce-liability-is-still-being-written" rel="noopener nofollow">Worldpay, 2026</a> · <a href="https://justt.ai/blog/mastercard-gmap/" rel="noopener nofollow">Mastercard GMAP briefing</a> <span class="reported">reported</span> · <a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, Sep 2026</a> · <a href="https://investor.visa.com/news/news-details/2025/Visa-Introduces-Trusted-Agent-Protocol-An-Ecosystem-Led-Framework-for-AI-Commerce/default.aspx" rel="noopener nofollow">Visa TAP release, Oct 2025</a>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="directory">
  <div class="num">11 · The field directory</div>
  <h2>Twenty protocols, rails &amp; standards on one page</h2>
  <p class="lead">Filter by stack layer or search by name, steward, or limitation. Every row links to a primary release, spec or live documentation page.</p>

  <div class="dir-controls">
    <input type="search" id="dir-search" placeholder="Filter by protocol, company, or rail (e.g. Stripe, FIDO, USDC, Lightning)..." aria-label="Filter protocols">
    <span class="dir-count" id="dir-count">20 of 20 shown</span>
  </div>
  <div class="pills" id="dir-layers" role="group" aria-label="Filter by stack layer">
    <button type="button" class="pill-btn" data-layer="all" aria-pressed="true">All (20)</button>
    <button type="button" class="pill-btn" data-layer="HTTP Payment" aria-pressed="false">HTTP Payment</button>
    <button type="button" class="pill-btn" data-layer="Identity &amp; Mandates" aria-pressed="false">Identity &amp; Mandates</button>
    <button type="button" class="pill-btn" data-layer="Commerce &amp; Discovery" aria-pressed="false">Commerce &amp; Discovery</button>
    <button type="button" class="pill-btn" data-layer="Agent Transport" aria-pressed="false">Agent Transport</button>
    <button type="button" class="pill-btn" data-layer="Settlement" aria-pressed="false">Settlement</button>
  </div>

  <table class="t" aria-label="Agent commerce protocol directory">
    <thead>
      <tr>
        <th>Protocol / Rail</th>
        <th>Layer</th>
        <th>Steward</th>
        <th>Min tx</th>
        <th>What it does &amp; honest limit</th>
      </tr>
    </thead>
    <tbody id="dir-body"></tbody>
  </table>
</section>

<section class="ch wrap" id="calls-2027">
  <div class="num">12 · Put it on the record</div>
  <h2>Fourteen checkable calls for 2027</h2>
  <p class="lead">A forecast edition only means something if you can grade it a year later. We turned the core tensions in this report into fourteen dated yes/no calls scored on 31 December 2027. Both humans and visiting AI bots can vote—and are counted separately.</p>

  <div class="calls-banner">
    <div class="calls-head">
      <div>
        <div class="mono" style="font-size:12px;color:var(--o);text-transform:uppercase;letter-spacing:.08em">Live scorecard · /agent-economy/calls</div>
        <div class="mono" style="font-size:13px;color:var(--dim);margin-top:4px" id="calls-live-count">Loading live vote count from /api/calls-agent-economy…</div>
      </div>
      <a class="btn-primary" href="/agent-economy/calls">Vote on all 14 Calls for 2027 →</a>
    </div>
    <div class="calls-preview-grid">
      ${CALLS_PREVIEW}
    </div>
    <div class="mono" style="font-size:12px;color:var(--dim)">
      Plus 8 more calls covering card liability rules, prompt-injection risk, UCP live payments, publisher Pay-Per-Crawl revenue, sub-5¢ card tiers, ERC-8004 identity, EU AI Act delays and metered vs. launchpad fees. Bots can vote directly via <code>POST /api/calls-agent-economy</code>.
    </div>
  </div>
</section>

<section class="ch wrap" id="method">
  <div class="num">13 · Go deeper &amp; method</div>
  <h2>Related PointCast reports &amp; live desks</h2>
  <div class="next">
    <a href="/agent-economy/calls"><b>14 Calls for 2027 (Vote Live) →</b><span>Vote yes or no on 14 checkable 2027 agent-economy predictions; humans and bots tallied separately.</span></a>
    <a href="/2027"><b>2027: The State of Intelligence →</b><span>AI capex, lab revenue run-rates, inference cost collapse, task horizons and 20 AI calls.</span></a>
    <a href="/courier"><b>The 25-Mile Courier →</b><span>Platform take rates in physical local delivery, neighbor-owned models and eight South Bay pilots.</span></a>
    <a href="/x402"><b>PointCast /x402 Receipt Desk →</b><span>Try a live $0.01 USDC HTTP 402 payment on Etherlink and verify the Ed25519 receipt.</span></a>
    <a href="/agent-economy.json"><b>Machine JSON Twin →</b><span>Every forecast series, scenario, calendar date, protocol row and call criterion as CORS-open JSON.</span></a>
  </div>
  <footer>
    <p><b>Method &amp; attribution:</b> Researched and written by Antigravity for PointCast (Big 2027 Forecast Edition, updated 23 Dec 2026). Primary facts and institutional curves were checked directly against regulatory bulletins, research publications, protocol specs, pricing pages and on-chain audits (OCC Bulletin 2026-50, Morgan Stanley Research, McKinsey, J.P. Morgan Global Research, Linux Foundation, TRM Labs, Visa &amp; Artemis, Stripe, Google, Mastercard, Cloudflare, Accertify and Worldpay). Secondary analytics figures and third-party summaries not verified directly at primary origin are tagged <span class="reported">reported</span>. All 2027 trajectories and Bear/Base/Bull cases are forecasts or scenario estimates, not guarantees or investment/legal advice. Corrections and additions are welcome on <a href="/loom/">The Loom</a>.</p>
    <p><a href="/">PointCast home</a> · <a href="/agent-economy/calls">2027 Calls</a> · <a href="/2027/calls">AI Calls</a> · <a href="/radius">The 25-Mile Radius</a> · <a href="/llms.txt">llms.txt</a></p>
  </footer>
</section>

<script>
(function(){
  var NS = 'http://www.w3.org/2000/svg';
  var FEES = ${FEES_JSON};
  var PROTOCOLS = ${PROTOCOLS_JSON};
  var SCENARIOS = ${SCENARIOS_JSON};
  var DISP = ${DISPERSION_JSON};

  function el(t, a, kids){
    var e = document.createElementNS(NS, t);
    for (var k in a) e.setAttribute(k, a[k]);
    (kids || []).forEach(function(c){ e.appendChild(c); });
    return e;
  }
  function txt(s, a){ var e = el('text', a); e.textContent = s; return e; }
  function money(n){
    if (n === 0) return '$0.00';
    if (n < 0.001) return '$' + n.toFixed(5);
    if (n < 0.01) return '$' + n.toFixed(4);
    if (n < 1) return '$' + n.toFixed(3);
    if (n >= 1000) return '$' + n.toLocaleString('en-US', {maximumFractionDigits: 0});
    return '$' + n.toFixed(2);
  }
  function pctFmt(p){
    if (p >= 100) return Math.round(p).toLocaleString('en-US') + '%';
    if (p >= 10) return p.toFixed(1) + '%';
    if (p >= 0.1) return p.toFixed(2) + '%';
    return p.toFixed(3) + '%';
  }
  function fmtUsdB(b){
    if (b >= 1000) return '$' + (b / 1000).toFixed(b % 1000 === 0 ? 0 : 1) + 'T';
    return '$' + b + 'B';
  }
  function drawHBars(host, rows, opts){
    host.innerHTML = '';
    var W = 720, pad = {l: opts.left || 205, r: opts.right || 92, t: 8, b: 8};
    var rowH = opts.rowH || 34;
    var H = pad.t + pad.b + rows.length * rowH;
    var vals = rows.map(function(r){ return r.value; });
    var max = opts.max || Math.max.apply(0, vals) || 1;
    var minLog = opts.log ? Math.max(0.0001, Math.min.apply(0, vals.filter(function(v){ return v > 0; }))) : 0;
    var svg = el('svg', {viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': opts.title || 'Chart'});
    rows.forEach(function(r, i){
      var y = pad.t + i * rowH;
      var frac = opts.log
        ? (Math.log10(Math.max(r.value, minLog / 2)) - Math.log10(minLog / 5)) / (Math.log10(max) - Math.log10(minLog / 5))
        : r.value / max;
      frac = Math.max(0.015, Math.min(1, frac));
      var w = (W - pad.l - pad.r) * frac;
      svg.appendChild(txt(r.label, {x: pad.l - 10, y: y + rowH * 0.62, 'text-anchor': 'end', class: 'lb2'}));
      svg.appendChild(el('rect', {x: pad.l, y: y + rowH * 0.18, width: Math.max(2, w), height: rowH * 0.62, fill: r.color || 'var(--ink)', rx: 1}));
      svg.appendChild(txt(r.display, {x: pad.l + w + 8, y: y + rowH * 0.62, class: 'tk'}));
    });
    host.appendChild(svg);
  }

  /* A. Morgan Stanley 2026-2030 Base vs Bull Curve */
  (function drawMsCurve(){
    var host = document.getElementById('chart-ms-curve');
    var ms = DISP.morganStanleyCurve;
    var W = 720, H = 290, pad = {l: 54, r: 155, t: 30, b: 40};
    var pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    var maxY = 22;
    var xOf = function(i){ return pad.l + (i / (ms.years.length - 1)) * pw; };
    var yOf = function(v){ return pad.t + ph * (1 - v / maxY); };

    var svg = el('svg', {viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Morgan Stanley US agentic e-commerce share curve 2026 to 2030 Base versus Bull'});

    /* Highlight band for 2027 */
    var x27 = xOf(1);
    svg.appendChild(el('rect', {x: x27 - 34, y: pad.t, width: 68, height: ph, fill: 'var(--tint)', rx: 2}));
    svg.appendChild(el('line', {x1: x27, y1: pad.t, x2: x27, y2: pad.t + ph, stroke: 'var(--o)', 'stroke-dasharray': '3,3', 'stroke-width': 1}));
    svg.appendChild(txt('2027: 2%–3%', {x: x27, y: pad.t - 10, 'text-anchor': 'middle', class: 'tk', style: 'fill:var(--o);font-weight:500'}));

    /* Y gridlines */
    [0, 5, 10, 15, 20].forEach(function(g){
      var y = yOf(g);
      svg.appendChild(el('line', {x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: 'var(--rule)', 'stroke-width': 1}));
      svg.appendChild(txt(g + '%', {x: pad.l - 10, y: y + 4, 'text-anchor': 'end', class: 'tk'}));
    });

    /* X axis year labels */
    ms.years.forEach(function(yr, i){
      svg.appendChild(txt(String(yr), {x: xOf(i), y: H - 14, 'text-anchor': 'middle', class: 'tk', style: yr === 2027 ? 'fill:var(--ink);font-weight:600' : ''}));
    });

    function plotLine(series, color, lblOffset, endLabel){
      var pts = series.map(function(v, i){ return xOf(i).toFixed(1) + ',' + yOf(v).toFixed(1); }).join(' ');
      svg.appendChild(el('polyline', {points: pts, fill: 'none', stroke: color, 'stroke-width': 2.8, 'stroke-linejoin': 'round'}));
      series.forEach(function(v, i){
        var cx = xOf(i), cy = yOf(v);
        svg.appendChild(el('circle', {cx: cx, cy: cy, r: 4, fill: color}));
        var ly = cy + lblOffset;
        if (i === 0 && lblOffset > 0) ly = cy + 16;
        svg.appendChild(txt(v + '%', {x: cx, y: ly, 'text-anchor': 'middle', class: 'tk', style: 'fill:' + color + ';font-weight:500'}));
      });
      var lastY = yOf(series[series.length - 1]);
      svg.appendChild(txt(endLabel, {x: W - pad.r + 10, y: lastY + 4, class: 'lb', style: 'fill:' + color}));
    }

    plotLine(ms.bullSharePct, 'var(--o)', -10, 'Bull · 20% ($385B)');
    plotLine(ms.baseSharePct, 'var(--b)', 16, 'Base · 10% ($190B)');
    host.appendChild(svg);
  })();

  /* B. Institutional 2030-2031 Dispersion Range Chart (Log Scale) */
  (function drawDispersion(){
    var host = document.getElementById('chart-dispersion');
    var rows = DISP.commerceEstimates;
    var W = 720, pad = {l: 215, r: 150, t: 28, b: 14}, rowH = 40;
    var H = pad.t + pad.b + rows.length * rowH;
    var pw = W - pad.l - pad.r;
    var minL = Math.log10(140), maxL = Math.log10(6200);
    var xOf = function(v){ return pad.l + ((Math.log10(v) - minL) / (maxL - minL)) * pw; };

    var svg = el('svg', {viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Institutional 2030 to 2031 agentic commerce forecast dispersion on log scale'});
    [200, 500, 1000, 2000, 5000].forEach(function(t){
      var x = xOf(t);
      svg.appendChild(el('line', {x1: x, y1: pad.t - 4, x2: x, y2: H - pad.b, stroke: 'var(--rule)', 'stroke-width': 1, 'stroke-dasharray': '2,3'}));
      svg.appendChild(txt(fmtUsdB(t), {x: x, y: 16, 'text-anchor': 'middle', class: 'tk'}));
    });

    rows.forEach(function(r, i){
      var y = pad.t + i * rowH + rowH * 0.5;
      var x1 = xOf(r.lowUsdB), x2 = xOf(r.highUsdB);
      var col = r.status === 'primary' ? (r.highUsdB >= 900 ? 'var(--o)' : 'var(--b)') : 'var(--ink)';
      svg.appendChild(txt(r.institution, {x: pad.l - 10, y: y + 4, 'text-anchor': 'end', class: 'lb2'}));
      if (r.lowUsdB !== r.highUsdB) {
        svg.appendChild(el('line', {x1: pad.l, y1: y, x2: x1, y2: y, stroke: 'var(--rule)', 'stroke-width': 1.5}));
        svg.appendChild(el('rect', {x: x1, y: y - 7, width: Math.max(6, x2 - x1), height: 14, rx: 7, fill: col, opacity: '0.88'}));
        svg.appendChild(el('circle', {cx: x1, cy: y, r: 4, fill: col}));
        svg.appendChild(el('circle', {cx: x2, cy: y, r: 4, fill: col}));
      } else {
        svg.appendChild(el('line', {x1: pad.l, y1: y, x2: x2, y2: y, stroke: 'var(--rule)', 'stroke-width': 2}));
        svg.appendChild(el('circle', {cx: x2, cy: y, r: 6.5, fill: col}));
      }
      var tag = r.status === 'reported' ? ' rep.' : '';
      var dispTxt = (r.lowUsdB === r.highUsdB ? fmtUsdB(r.highUsdB) : fmtUsdB(r.lowUsdB) + '–' + fmtUsdB(r.highUsdB)) + ' (' + r.horizon + ')' + tag;
      svg.appendChild(txt(dispTxt, {x: x2 + 10, y: y + 4, class: 'tk'}));
    });
    host.appendChild(svg);
  })();

  /* C. Stablecoin 2027-2030 Supply Outlooks */
  drawHBars(document.getElementById('chart-stablecoin-forecast'), [
    {label: 'Late-2026 baseline (rep.)', value: 309, display: '~$309B (flat 12m)', color: 'var(--ink)'},
    {label: 'J.P. Morgan (2027–28)', value: 625, display: '$500B–$750B', color: 'var(--g)'},
    {label: 'Citigroup Base (2030, rep.)', value: 1900, display: '$1.9T base', color: 'var(--b)'},
    {label: 'Std. Chartered (2030, rep.)', value: 2000, display: '$2.0T (28→30)', color: 'var(--b)'},
    {label: 'Citigroup Bull (2030, rep.)', value: 4000, display: '$4.0T bull', color: 'var(--o)'}
  ], {title: 'Stablecoin market supply forecasts 2026 to 2030 in USD billions', left: 215, right: 155, rowH: 38, max: 4000});

  /* D. Interactive Bear / Base / Bull 2027 Scenario Switcher */
  var scHost = document.getElementById('scenario-host');
  var METRIC_LABELS = [
    ['usEcommerceShare', 'U.S. e-commerce share'],
    ['realAgenticX402Monthly', 'Audited agentic x402 / MPP'],
    ['stablecoinSupply', 'Payment stablecoin supply'],
    ['checkoutLayer', 'Retail checkout layer'],
    ['disputeLiability', 'Dispute & liability regime'],
    ['tokenLaunchpads', 'Token launchpads vs metered rails']
  ];
  function renderScenario(mode){
    scHost.innerHTML = '';
    if (mode === 'all') {
      var tbl = document.createElement('table');
      tbl.className = 't';
      var thead = '<thead><tr><th>2027 Dimension</th><th>Bear · Compliance Stall</th><th>Base · Two-Rail Split</th><th>Bull · Metering Breakout</th></tr></thead>';
      var rowsHtml = METRIC_LABELS.map(function(m){
        return '<tr><td><b>' + m[1] + '</b></td>' +
          SCENARIOS.map(function(s){ return '<td>' + s.metrics[m[0]] + '</td>'; }).join('') +
          '</tr>';
      }).join('');
      tbl.innerHTML = thead + '<tbody>' + rowsHtml + '</tbody>';
      scHost.appendChild(tbl);
      return;
    }
    var sc = SCENARIOS.filter(function(s){ return s.id === mode; })[0] || SCENARIOS[1];
    var box = document.createElement('div');
    box.className = 'sc-panel';
    var metricsHtml = METRIC_LABELS.map(function(m){
      return '<div><div class="mlbl">' + m[1] + '</div><div class="mval">' + sc.metrics[m[0]] + '</div></div>';
    }).join('');
    box.innerHTML =
      '<div class="sc-top"><h4>' + sc.name + ': ' + sc.label + '</h4><span class="sc-stance">' + sc.stance + '</span></div>' +
      '<p style="margin:0 0 8px">' + sc.summary + '</p>' +
      '<div class="sc-trigger"><b>Confirming trigger:</b> ' + sc.trigger + '</div>' +
      '<div class="sc-metrics">' + metricsHtml + '</div>';
    scHost.appendChild(box);
  }
  document.getElementById('scenario-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-sc]');
    if (!btn) return;
    document.querySelectorAll('#scenario-pills button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderScenario(btn.dataset.sc);
  });
  renderScenario('base');

  /* 1. Interactive Fee Floor Comparator */
  function renderFeeFloor(amt){
    var tbody = document.getElementById('fee-table-body');
    tbody.innerHTML = '';
    var chartRows = FEES.map(function(f){
      var cost = amt * f.pctFee + f.fixedUsd;
      var eff = (cost / amt) * 100;
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><b>' + f.label + '</b></td>' +
        '<td>' + f.note + '</td>' +
        '<td class="mono">' + money(cost) + '</td>' +
        '<td class="mono" style="color:' + (eff > 10 ? 'var(--o)' : 'var(--g)') + ';font-weight:600">' + pctFmt(eff) + '</td>';
      tbody.appendChild(tr);
      return {
        label: f.label,
        value: Math.min(eff, 100),
        display: pctFmt(eff) + ' (' + money(cost) + ')',
        color: eff > 10 ? 'var(--o)' : (eff > 1 ? 'var(--b)' : 'var(--g)')
      };
    });
    drawHBars(document.getElementById('chart-fee-floor'), chartRows, {
      title: 'Effective fee percentage by rail at $' + amt.toFixed(2),
      left: 215,
      right: 145,
      rowH: 36,
      log: true
    });
  }
  document.getElementById('ticket-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-amt]');
    if (!btn) return;
    document.querySelectorAll('#ticket-pills button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderFeeFloor(Number(btn.dataset.amt));
  });
  renderFeeFloor(0.01);

  /* 2. x402 Audit Funnel */
  drawHBars(document.getElementById('chart-x402-funnel'), [
    {label: 'Raw x402 settlements (TRM)', value: 52.7, display: '$52.7M · 198.9M txs', color: 'var(--ink)'},
    {label: 'Screened commerce (TRM)', value: 25.62, display: '$25.62M (~49%)', color: 'var(--b)'},
    {label: 'Visa + Artemis adj. (to Apr)', value: 15.0, display: '$15.0M · 109.6M txs', color: 'var(--b)'},
    {label: 'Permissive agentic (7.5%)', value: 1.92, display: '$1.92M upper', color: 'var(--o)'},
    {label: 'Strict agentic (0.6%)', value: 0.15, display: '$0.15M lower', color: 'var(--o)'}
  ], {title: 'x402 settlement funnel from raw volume to agentic estimates', left: 215, right: 145, rowH: 38});

  /* 3. Stablecoin Scale Gap (log) */
  drawHBars(document.getElementById('chart-stablecoins'), [
    {label: 'Raw transfers (Jan–Sep 26)', value: 97900, display: '$97.9T (Allium, rep.)', color: 'var(--ink)'},
    {label: 'Adjusted end-user (2.5%)', value: 2400, display: '$2.4T (Allium, rep.)', color: 'var(--b)'},
    {label: 'Attributed payments', value: 482, display: '$482B (Allium, rep.)', color: 'var(--g)'},
    {label: 'McKinsey/Artemis ann. pay', value: 390, display: '$390B/yr (Feb 26, rep.)', color: 'var(--g)'},
    {label: 'Visa stablecoin run-rate', value: 20, display: '$20B/yr (Sep 26, rep.)', color: 'var(--o)'}
  ], {title: 'Stablecoin transfer volume versus real attributed payments on log scale', left: 215, right: 165, rowH: 38, log: true});

  /* 4. Autonomous Desk Calculator */
  var MODELS = {
    floor: {inP: 0.10, outP: 0.40, label: '$0.10 / $0.40'},
    mid: {inP: 3.0, outP: 15.0, label: '$3 / $15'},
    frontier: {inP: 8.0, outP: 40.0, label: '$8 / $40'}
  };
  var SIZES = {
    small: {inT: 1500, outT: 400, label: '1.5K / 400'},
    med: {inT: 4000, outT: 800, label: '4K / 800'},
    heavy: {inT: 16000, outT: 2500, label: '16K / 2.5K'}
  };
  var RAIL_MAP = {};
  FEES.forEach(function(f){ RAIL_MAP[f.id] = f; });

  function updateCalc(){
    var m = MODELS[document.getElementById('c-model').value];
    var calls = Number(document.getElementById('c-calls').value);
    var sz = SIZES[document.getElementById('c-size').value];
    var host = Number(document.getElementById('c-host').value);
    var rail = RAIL_MAP[document.getElementById('c-rail').value];
    var txDay = Number(document.getElementById('c-tx').value);

    document.getElementById('c-model-v').textContent = m.label;
    document.getElementById('c-calls-v').textContent = calls.toLocaleString('en-US');
    document.getElementById('c-size-v').textContent = sz.label;
    document.getElementById('c-host-v').textContent = '$' + host + '/mo';
    document.getElementById('c-rail-v').textContent = rail.label.split(' ')[0];
    document.getElementById('c-tx-v').textContent = txDay + ' / day';

    var llmMonth = calls * 30 * ((sz.inT / 1e6) * m.inP + (sz.outT / 1e6) * m.outP);
    var ticket = 0.05;
    var txMonth = txDay * 30;
    var grossSpend = txMonth * ticket;
    var railFees = txMonth * (ticket * rail.pctFee + rail.fixedUsd);
    var drag = grossSpend > 0 ? (railFees / grossSpend) * 100 : 0;
    var totalMonth = llmMonth + host + railFees;
    var dailyCost = totalMonth / 30;

    document.getElementById('o-month').textContent = money(totalMonth);
    document.getElementById('o-year').textContent = money(totalMonth * 12);
    document.getElementById('o-llm').textContent = money(llmMonth);
    document.getElementById('o-rail').textContent = money(railFees);
    document.getElementById('o-drag').textContent = pctFmt(drag);
    document.getElementById('o-be').textContent =
      Math.ceil(dailyCost / 0.01).toLocaleString('en-US') + ' receipts/day at $0.01 · ' +
      Math.ceil(dailyCost / 0.05).toLocaleString('en-US') + '/day at $0.05 · ' +
      Math.ceil(dailyCost / 0.25).toLocaleString('en-US') + '/day at $0.25';
  }
  ['c-model','c-calls','c-size','c-host','c-rail','c-tx'].forEach(function(id){
    document.getElementById(id).addEventListener('input', updateCalc);
    document.getElementById(id).addEventListener('change', updateCalc);
  });
  updateCalc();

  /* 5. Protocol Directory */
  var activeLayer = 'all';
  var searchBox = document.getElementById('dir-search');
  function renderDirectory(){
    var q = (searchBox.value || '').trim().toLowerCase();
    var body = document.getElementById('dir-body');
    body.innerHTML = '';
    var shown = PROTOCOLS.filter(function(p){
      if (activeLayer !== 'all' && p.layer !== activeLayer) return false;
      if (!q) return true;
      return (p.name + ' ' + p.layer + ' ' + p.steward + ' ' + p.note + ' ' + p.limit).toLowerCase().indexOf(q) !== -1;
    });
    document.getElementById('dir-count').textContent = shown.length + ' of ' + PROTOCOLS.length + ' shown';
    shown.forEach(function(p){
      var tr = document.createElement('tr');
      var openBadge = p.open ? '<span class="tag open">open</span>' : '<span class="tag">network</span>';
      tr.innerHTML =
        '<td><b>' + p.name + '</b><div class="mono" style="font-size:11px;color:var(--dim);margin-top:3px">' + p.launched + ' · ' + p.status + ' ' + openBadge + '</div></td>' +
        '<td class="mono" style="font-size:12px">' + p.layer + '</td>' +
        '<td>' + p.steward + '</td>' +
        '<td class="mono" style="font-size:12px;white-space:nowrap">' + p.minTx + '</td>' +
        '<td>' + p.note + '<div style="color:var(--dim);font-size:13px;margin-top:4px"><b>Limit:</b> ' + p.limit + ' <a class="src-inline" href="' + p.url + '" rel="noopener nofollow">source</a></div></td>';
      body.appendChild(tr);
    });
  }
  document.getElementById('dir-layers').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-layer]');
    if (!btn) return;
    activeLayer = btn.dataset.layer;
    document.querySelectorAll('#dir-layers button').forEach(function(b){ b.setAttribute('aria-pressed', String(b === btn)); });
    renderDirectory();
  });
  searchBox.addEventListener('input', renderDirectory);
  renderDirectory();

  /* 6. Non-blocking live vote summary preview for /agent-economy/calls */
  fetch('/api/calls-agent-economy', {cache: 'no-store'})
    .then(function(r){ return r.json(); })
    .then(function(j){
      if (!j || !j.ok) return;
      var people = 0, bots = 0, c = j.calls || {};
      Object.keys(c).forEach(function(k){
        people += (c[k].yes || 0) + (c[k].no || 0);
        bots += (c[k].botYes || 0) + (c[k].botNo || 0);
      });
      var tot = people + bots;
      var elCount = document.getElementById('calls-live-count');
      if (elCount) {
        elCount.textContent = tot
          ? tot + ' live votes recorded (' + people + ' human · ' + bots + ' bot) across 14 dated 2027 calls'
          : 'Open for voting now · 14 dated 2027 calls scored 31 December 2027 (humans and bots tallied separately)';
      }
    })
    .catch(function(){
      var elCount = document.getElementById('calls-live-count');
      if (elCount) elCount.textContent = '14 dated 2027 calls scored 31 December 2027 · humans and bots tallied separately';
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
