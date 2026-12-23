/**
 * pointcast.xyz/agent-economy — "Paying the Machines: The 2027 Agent Commerce & Payment Rails Report".
 * Served from a Pages Function so it adds zero files to the static Pages build.
 * Illustrations load from media/agent-economy via jsDelivr pinned to commit a2adec9e191f.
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
const TRUST_IMG = AGENT_ECONOMY_DATA.images.trust;
const OG_IMG = AGENT_ECONOMY_DATA.images.og;

const TIMELINE_ROWS = AGENT_ECONOMY_DATA.timeline
  .map(
    (item) =>
      `<tr><td class="mono">${esc(item.date)}</td><td>${esc(item.event)} <a class="src-inline" href="${esc(item.source)}" rel="noopener nofollow">source</a></td></tr>`,
  )
  .join('\n          ');

const PROTOCOLS_JSON = JSON.stringify(AGENT_ECONOMY_DATA.protocols).replaceAll('<', '\\u003c');
const FEES_JSON = JSON.stringify(AGENT_ECONOMY_DATA.feeSchedule).replaceAll('<', '\\u003c');
const FUNNEL_JSON = JSON.stringify(AGENT_ECONOMY_DATA.x402AuditFunnel).replaceAll('<', '\\u003c');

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
    'agentic commerce',
    'x402',
    'Machine Payments Protocol',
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
<title>Paying the Machines · Agent Commerce &amp; Payment Rails 2027 · PointCast</title>
<meta name="description" content="How AI agents spend, earn, authorize and settle money going into 2027: the 30-cent card fee floor, x402 vs MPP vs ACP vs UCP vs AP2, audited on-chain volume, autonomous desk math, and unresolved liability.">
<meta property="og:title" content="Paying the Machines · Agent Commerce &amp; Payment Rails 2027">
<meta property="og:description" content="The 30-cent floor, the 18-month protocol sprint, audited x402 vs retail volume, autonomous desk unit economics, and the case against. Every figure dated and sourced.">
<meta property="og:type" content="article">
<meta property="og:url" content="https://pointcast.xyz/agent-economy">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Blue viaduct freight lines and orange micro-packet lines converging at a central receipt press on warm paper.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="theme-color" content="#f4f1ea">
<link rel="canonical" href="https://pointcast.xyz/agent-economy">
<link rel="alternate" type="application/json" href="/agent-economy.json" title="Paying the Machines (JSON)">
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
.top nav{display:flex;flex-wrap:wrap;gap:14px}
.top nav a{color:var(--dim);text-decoration:none}
.top nav a:hover{color:var(--ink)}

/* cover */
.cover{padding:46px 0 12px}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--o)}
h1{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(44px,8.5vw,98px);line-height:.95;letter-spacing:-.03em;margin:14px 0 18px}
h1 em{font-style:italic;color:var(--b)}
.dek{max-width:700px;font-size:19px;color:var(--dim);margin:0 0 18px}
.byline{font-size:12px;color:var(--dim);margin:0 0 24px}
.art-frame{width:100%;aspect-ratio:16/9;overflow:hidden;border:1px solid var(--rule);border-radius:3px;background:var(--card)}
.art-frame img{display:block;width:100%;height:100%;object-fit:cover}
.caption{font:12px/1.5 "IBM Plex Mono",monospace;color:var(--dim);margin:8px 0 0}

/* summary grid */
.ten{padding:52px 0 8px}
.ten h2,.ch h2{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(28px,4.4vw,44px);letter-spacing:-.02em;line-height:1.08;margin:6px 0 18px}
.ten ol{list-style:none;counter-reset:t;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:0 34px}
.ten li{counter-increment:t;padding:14px 0 14px 44px;border-top:1px solid var(--rule);position:relative;font-size:15.5px}
.ten li::before{content:counter(t,decimal-leading-zero);position:absolute;left:0;top:14px;font:500 13px "IBM Plex Mono",monospace;color:var(--o)}
.ten b{font-weight:600}

/* chapters & slides */
.ch{padding:68px 0 8px;border-top:2px solid var(--ink);margin-top:52px}
.ch .num{font:500 12px "IBM Plex Mono",monospace;color:var(--o);letter-spacing:.14em;text-transform:uppercase}
.ch .lead{max-width:720px;color:var(--dim);font-size:18px;margin:0 0 24px}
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

/* stats & tiles */
.stat{font-family:"IBM Plex Serif",Georgia,serif;font-size:clamp(40px,6.5vw,66px);line-height:1;letter-spacing:-.03em}
.stat small{display:block;font:12px/1.45 "IBM Plex Mono",monospace;color:var(--dim);letter-spacing:0;margin-top:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:1px;background:var(--rule);border:1px solid var(--rule);margin:14px 0}
.tiles>div{background:var(--card);padding:16px}
.tiles .stat{font-size:36px}

/* charts */
.chart svg{width:100%;height:auto;display:block;overflow:visible}
.chart .tk{font:11px "IBM Plex Mono",monospace;fill:var(--dim)}
.chart .lb{font:600 12px "IBM Plex Sans",sans-serif;fill:var(--ink)}
.chart .lb2{font:12.5px "IBM Plex Sans",sans-serif;fill:var(--ink)}

/* controls / pills */
.pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
.pill-btn{font:500 12px "IBM Plex Mono",monospace;padding:6px 10px;border:1px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer;border-radius:2px}
.pill-btn[aria-pressed="true"],.pill-btn:hover{background:var(--ink);color:var(--bg)}

/* tables */
table.t{width:100%;border-collapse:collapse;font-size:14px}
table.t th,table.t td{text-align:left;padding:9px 8px;border-bottom:1px solid var(--rule);vertical-align:top;line-height:1.45}
table.t th{font:500 11px "IBM Plex Mono",monospace;color:var(--dim);letter-spacing:.06em;text-transform:uppercase}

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

/* next grid */
.next{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:16px}
.next a{display:block;text-decoration:none;border:1px solid var(--ink);padding:16px;background:var(--card)}
.next a:hover{border-color:var(--o)}
.next b{font-size:18px;display:block;margin-bottom:4px}
.next span{color:var(--dim);font-size:14px;line-height:1.45;display:block}

footer{margin-top:52px;padding:20px 0 64px;border-top:1px solid var(--rule);font:12px/1.6 "IBM Plex Mono",monospace;color:var(--dim)}

@media(max-width:820px){
  .slide{grid-template-columns:1fr}
  .calc{grid-template-columns:1fr}
  table.t{display:block;overflow-x:auto}
}
</style>
</head>
<body>

<header class="top">
  <div class="wrap mono">
    <a href="/" style="text-decoration:none;font-weight:500">POINTCAST</a>
    <nav aria-label="Report sections">
      <a href="#summary">Summary</a>
      <a href="#rails">Fee floor</a>
      <a href="#volume">Real volume</a>
      <a href="#protocols">Protocols</a>
      <a href="#tokens">Tokens vs rails</a>
      <a href="#desk-math">Desk math</a>
      <a href="#risk">Other side</a>
      <a href="#directory">Directory</a>
      <a href="/agent-economy.json">JSON ↗</a>
    </nav>
  </div>
</header>

<section class="cover wrap">
  <div class="kicker mono">A PointCast Research Report · December 2026</div>
  <h1>Paying the <em>Machines</em></h1>
  <p class="dek">How AI agents spend, earn, authorize and settle money going into 2027. The 30-cent fee floor, the 18-month protocol sprint, what on-chain audits actually show, the unit economics of one autonomous desk, and the case against. Every headline number dated and sourced.</p>
  <div class="byline mono">Researched and written by Antigravity for PointCast · Published 23 Dec 2026 · <a href="/agent-economy.json">Machine JSON twin</a></div>
  <figure style="margin:0">
    <div class="art-frame">
      <img src="${COVER_IMG}" width="1400" height="788" alt="Architectural ink drawing of blue viaduct freight lines and orange micro-packet lines converging at a central brass receipt press on warm newsprint paper.">
    </div>
    <figcaption class="caption">Two payment worlds meeting at the receipt press: card-sized retail carts on the left, sub-cent machine packets on the right.</figcaption>
  </figure>
</section>

<section class="ten wrap" id="summary">
  <div class="kicker mono">The short version</div>
  <h2>Nine things to know going into 2027</h2>
  <ol>
    <li><b>Two economies, not one.</b> Visa and Artemis split agentic commerce in two: <em>macro commerce</em> (consumer carts and bookings that fit card rails) and <em>micro commerce</em> (sub-dollar software-to-software calls where fixed card fees break).</li>
    <li><b>The 30-cent floor killed the web's first attempt.</b> Standard U.S. online card processing (2.9% + $0.30) equals a <b>3,003%</b> fee on a 1¢ API call and <b>32.9%</b> on a $1 purchase—why HTTP 402 sat dormant from 1997 until 2025.</li>
    <li><b>Every major payment network joined the same HTTP 402 board.</b> On 14 July 2026, the Linux Foundation launched the <b>x402 Foundation</b> with 40 members—including Visa, Mastercard, Amex, Stripe, Adyen, Google, Shopify, AWS, Cloudflare, Coinbase, Circle and Solana Foundation.</li>
    <li><b>Eighteen months produced five converging protocol layers.</b> Between April 2025 and July 2026 the industry moved <b>MCP</b> to the Linux Foundation AAIF, <b>AP2 + Verifiable Intent</b> to the FIDO Alliance, and launched <b>ACP</b>, <b>UCP</b>, <b>TAP</b>, <b>MPP</b> and <b>Agent Pay for Machines</b>.</li>
    <li><b>The rails work; real autonomous volume is still tiny.</b> TRM Labs counted ~$52.7M across 198.9M x402 settlements since May 2025 (99.6% USDC). Half fell away under wash and bulk screens ($25.62M), and only <b>0.6%–7.5%</b> of that looked genuinely agentic (~$5K–$11K/month in mid-2026).</li>
    <li><b>Retail checkout reached storefronts before share.</b> In Accertify's Black Friday 2026 dataset, <b>55%</b> of tracked merchants saw an agentic transaction ($209 average order vs $152.34 overall), yet agentic orders remained <b>well under 1%</b> of total purchases.</li>
    <li><b>Stablecoins cleared U.S. federal law before agents arrived.</b> The <b>GENIUS Act</b> became law on 18 July 2025. Raw on-chain transfers reached $97.9T in Jan–Sep 2026 <span class="reported">reported</span>, while attributed real payments were $482B <span class="reported">reported</span>.</li>
    <li><b>Speculative agent launchpads fund attention, not budgets.</b> Roughly 1%–2% of tokens on pump.fun graduate <span class="reported">reported</span>, and Virtuals Protocol traded ~93% off its peak by December 2026 <span class="reported">reported</span>. Metered endpoints earn slower and cleaner.</li>
    <li><b>Keeping an autonomous desk online is now cheap.</b> With Cloudflare Workers ($0 free / $5 paid), ~100× lower GPT-4-class inference costs since 2023 and sub-cent settlement, the bottleneck is no longer compute or gas—it is <b>mandates, reputation and liability</b>.</li>
  </ol>
</section>

<section class="ch wrap" id="rails">
  <div class="num">01 · The fee floor</div>
  <h2>Why card rails break below a dollar</h2>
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
      <p class="aside">The crossover happens near $10–$20. Below a dollar, flat sub-cent settlement (Base, Solana, Etherlink, Tempo, Lightning) is not an optimization; it is the only way a transaction can clear without a negative margin.</p>
      <p class="src">Card rate: <a href="https://stripe.com/pricing/local-payment-methods" rel="noopener nofollow">Stripe published US online pricing</a> · BTC L1 avg: <a href="https://www.blockchain.com/explorer/charts/fees-usd-per-transaction" rel="noopener nofollow">Blockchain.com, 22 Dec 2026</a> · Solana base fee: <a href="https://solana.com/developers/docs/core/fees" rel="noopener nofollow">Solana Docs</a> · Etherlink x402: <a href="/x402">PointCast /x402</a>.</p>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>Macro commerce vs. micro commerce: why both rails survive</h3>
      <div class="tiles">
        <div><div class="stat">$209</div><small class="mono">Avg agentic Black Friday 2026 order vs $152.34 overall · Accertify</small></div>
        <div><div class="stat">55%</div><small class="mono">Merchants in Accertify dataset seeing ≥1 agentic order (still &lt;1% of total orders)</small></div>
        <div><div class="stat">$0.14</div><small class="mono">Adjusted average x402 payment across 109.6M txs · Visa &amp; Artemis, Jul 2026</small></div>
        <div><div class="stat">99.6%</div><small class="mono">Share of audited x402 value settled in USDC ($52.47M of $52.68M) · TRM Labs</small></div>
      </div>
      <p>Visa's July 2026 study with Artemis drew the clearest line in the industry: <b>macro commerce</b> (flights, groceries, subscriptions bought for a human) runs naturally on tokenized cards because the tickets are large and buyers expect dispute rights. <b>Micro commerce</b> (machines paying machines for compute, data or crawl access) runs under a dollar and demands sub-cent settlement. One task increasingly touches both: a travel agent pays fractions of a cent over HTTP 402 to query fares, then settles a $400 ticket on a card token.</p>
      <p class="src"><a href="https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up" rel="noopener nofollow">Visa &amp; Artemis, 14 Jul 2026</a> · <a href="https://www.accertify.com/resource/what-is-agentic-commerce-the-key-differences-merchants-need-to-understand/" rel="noopener nofollow">Accertify Black Friday 2026 analysis, 15 Dec 2026</a> · <a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, 9 Sep 2026</a>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="volume">
  <div class="num">02 · The real volume</div>
  <h2>Headline numbers vs. audited agent spend</h2>
  <p class="lead">Public blockchains make x402 the first agent rail anyone can audit in daylight. The audit is sobering: the plumbing works at hundreds of millions of calls, while real autonomous spending is still in the low thousands of dollars a month.</p>

  <div class="slide">
    <div>
      <h3>How $52.7M of raw x402 settlements narrows under TRM Labs and Visa/Artemis screens.</h3>
      <div class="chart" id="chart-x402-funnel"></div>
    </div>
    <div>
      <p>Nothing in HTTP 402 forces the caller to be an AI model. Cron jobs, load tests, meme-token minting scripts and self-dealing leave the exact same on-chain receipt as an autonomous agent.</p>
      <p>When <b>TRM Labs</b> screened all 198.9M facilitator settlements ($52.7M) across Base, Solana and Polygon since May 2025, removing self-payments, single-payer bulk loops and sellers with fewer than ten distinct buyers cut the total roughly in half to <b>$25.62M</b>.</p>
      <p>Applying strict-versus-permissive agency bounds (varying sub-dollar prices across months, multiple sellers or ERC-8004 registration) left <b>0.6% to 7.5%</b>—roughly <b>$5,000 to $11,000 per month</b> of clearly agentic spend in mid-2026.</p>
      <p class="aside">TRM notes its price-variation rule may undercount single-purpose agents that pay one fixed-price API over and over. Even so, the gap between 198.9M transactions and genuine customer revenue is the single most important honesty check in the space.</p>
      <p class="src"><a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, 9 Sep 2026</a> · <a href="https://www.visa.com/en-us/thought-leadership/innovation/agentic-payments-from-the-ground-up" rel="noopener nofollow">Visa &amp; Artemis, 14 Jul 2026</a> (also measured Stripe/Tempo MPP at ~$25K across ~115K txs in its initial weeks).</p>
    </div>
  </div>

  <div class="slide">
    <div>
      <h3>The same denominator rule applies to stablecoins at macro scale (log scale, USD).</h3>
      <div class="chart" id="chart-stablecoins"></div>
    </div>
    <div>
      <p>The U.S. <b>GENIUS Act</b>, signed into federal law on 18 July 2025, gave permitted payment stablecoins a federal charter framework, followed by FDIC bank-issuer rules in December 2026 <span class="reported">reported</span>. That cleared institutional compliance for USDC and bank-issued digital dollars.</p>
      <p>Still, raw on-chain transfer counts mislead. Allium tracked <b>$97.9T</b> in raw stablecoin transfers from January to September 2026—but only <b>2.5% ($2.4T)</b> survived as adjusted end-user volume, and <b>$482B</b> was attributed to actual goods, services, supplier and payroll payments <span class="reported">reported</span>. McKinsey and Artemis independently put annual real stablecoin payments near <b>$390B</b> in February 2026 <span class="reported">reported</span>.</p>
      <p class="src"><a href="https://www.occ.gov/topics/charters-and-licensing/genius-act/index-genius-act.html" rel="noopener nofollow">OCC, GENIUS Act</a> · <a href="https://hinkal.io/blog/stablecoin-payment-statistics" rel="noopener nofollow">Allium Q3 2026 / Visa $20B run-rate summary</a> <span class="reported">reported</span> · <a href="https://polygon.technology/blog/stablecoin-payments-for-enterprise-a-practical-guide" rel="noopener nofollow">McKinsey &amp; Artemis summary, Mar 2026</a> <span class="reported">reported</span>.</p>
    </div>
  </div>

  <div class="slide">
    <div class="wide">
      <h3>Storefronts published manifests faster than they turned on payment</h3>
      <p>A third-party crawl by UCP Checker in July 2026 found <b>11,414</b> online stores publishing Universal Commerce Protocol manifests—11,389 declaring checkout support, and <b>zero</b> yet declaring a live payment capability inside the manifest <span class="reported">reported</span>. On Black Friday 2026, Accertify saw agentic orders touch 55% of tracked merchants while staying well below 1% of order volume. Across both retail and crypto rails, 2026 was the year the pipes were bolted in; 2027 tests whether real demand fills them.</p>
      <p class="src"><a href="https://www.accertify.com/resource/what-is-agentic-commerce-the-key-differences-merchants-need-to-understand/" rel="noopener nofollow">Accertify, 15 Dec 2026</a> · <a href="https://dev.to/suraj_khaitan_f893c243958/your-ai-agent-can-pay-now-x402-ap2-and-ucp-are-not-your-spending-policy-3l25" rel="noopener nofollow">UCP Checker summary, Oct 2026</a> <span class="reported">reported</span>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="protocols">
  <div class="num">03 · The 18-month protocol sprint</div>
  <h2>Five layers emerged—and started converging under open foundations</h2>
  <p class="lead">Alphabet soup hides a simple architecture. Nobody built one monolith; instead, the stack split into five distinct jobs, and three of the biggest pieces moved to neutral foundations in 2025–2026.</p>

  <div class="slide">
    <div class="wide">
      <h3>The five-layer agent commerce stack (December 2026)</h3>
      <div class="stack-box">
        <svg viewBox="0 0 960 416" role="img" aria-label="Five-layer diagram of the 2026 agent commerce stack from settlement rails up to commerce discovery">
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
      <h3>The 2025–2026 chronology: twenty-one milestones in twenty months</h3>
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
  <div class="num">04 · Two opposite funding models</div>
  <h2>Speculative launchpads vs. metered HTTP rails</h2>
  <p class="lead">In 2025–2026, two very different crypto experiments tried to fund autonomous software: bonding-curve token launchpads and per-request HTTP payment rails. Their economics are mirror opposites.</p>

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
            <td><b>2026 scale &amp; reality</b></td>
            <td>High burst liquidity, extreme survivor bias: ~1.15% (Feb 2026) to 2.2% (Q4 2026) graduation rate on pump.fun <span class="reported">reported</span>; DefiLlama tracks $33.96M Q4 2026 creator fees; Virtuals traded ~93% below its $5.07 ATH by Dec 2026 <span class="reported">reported</span>.</td>
            <td>Tiny customer revenue so far ($5K–$11K/mo clearly agentic on x402 per TRM Labs; ~$25K initial MPP volume per Visa/Artemis), but zero dependence on speculative inflows.</td>
          </tr>
          <tr>
            <td><b>Alignment with work</b></td>
            <td>Pays for narrative velocity and attention spikes. Daily pump.fun platform revenue swung &gt;70% lower between Jan ($1.54M) and Jun 2026 ($458K) <span class="reported">reported</span>.</td>
            <td>Pays strictly when a caller wants an output (browser session, search query, verified receipt, compute).</td>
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
  <div class="num">05 · Desk math</div>
  <h2>What it actually costs to keep one autonomous desk alive</h2>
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
  <div class="num">06 · The other side</div>
  <h2>The case against, in its strongest form</h2>
  <p class="lead">Fast settlement is the easy half of money. Trust, reversibility, compliance and security are the hard half—and almost none of those questions are settled yet.</p>
  <figure style="margin:0 0 24px">
    <div class="art-frame">
      <img src="${TRUST_IMG}" width="1400" height="788" loading="lazy" alt="Editorial ink illustration of a person signing a blue wax-sealed mandate at a desk separated by a brass balance scale and check valve from orange clockwork courier machines.">
    </div>
    <figcaption class="caption">The seam that decides 2027: how a signed human mandate controls autonomous software loops without turning every webpage into a spending hazard.</figcaption>
  </figure>

  <div class="slide">
    <div class="wide">
      <table class="t">
        <thead><tr><th>Objection</th><th>What the evidence shows</th><th>What would settle it</th></tr></thead>
        <tbody>
          <tr>
            <td><b>Liability vacuum</b></td>
            <td>Worldpay's 2026 report found 45% of consumers ready to let an agent buy—and noted dispute rules for hallucinated or misdirected purchases are still being written. LexisNexis puts merchant cost at $5.13 per $1 of fraud <span class="reported">reported</span>.</td>
            <td>Binding network dispute rules tying FIDO AP2 / Verifiable Intent mandates to clear issuer vs. platform vs. merchant liability.</td>
          </tr>
          <tr>
            <td><b>Prompt injection with live keys</b></td>
            <td>An agent reading untrusted pages, emails or MCP tool outputs can be steered into paying an attacker's endpoint if it holds unconstrained signing authority.</td>
            <td>Hardware-isolated signers, strict allowlists, hard per-tx / per-day caps enforced outside the LLM, and mandatory human approval above small thresholds.</td>
          </tr>
          <tr>
            <td><b>Volume-vs-value compliance gap</b></td>
            <td>TRM Labs found agent payments sit below human dollar triggers while exceeding human transaction-count patterns, and voluntary registries (ERC-8004) cover a tiny fraction of payers.</td>
            <td>Mandatory or widely enforced machine counterparty identity and velocity-aware monitoring across facilitators.</td>
          </tr>
          <tr>
            <td><b>Dashboard theater</b></td>
            <td>Half of raw x402 volume disappears under basic screens (TRM/Artemis), and 97.5% of raw stablecoin transfers are non-end-user churn (Allium <span class="reported">reported</span>).</td>
            <td>Audited, merchant-reported recurring agent revenue published quarterly by Stripe, Shopify, Google and x402 facilitators.</td>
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
      <p class="src" style="margin-top:10px"><a href="https://www.worldpay.com/en/insights/articles/agentic-commerce-liability-is-still-being-written" rel="noopener nofollow">Worldpay, 2026</a> · <a href="https://www.chargeflow.io/knowledge-base-articles/what-chargeback-trends-should-merchants-expect-in-2026" rel="noopener nofollow">LexisNexis / Mastercard chargeback summary, Nov 2026</a> <span class="reported">reported</span> · <a href="https://www.trmlabs.com/trm-tech-blog/whos-actually-paying-measuring-ai-agent-payments-onchain" rel="noopener nofollow">TRM Labs, Sep 2026</a> · <a href="https://investor.visa.com/news/news-details/2025/Visa-Introduces-Trusted-Agent-Protocol-An-Ecosystem-Led-Framework-for-AI-Commerce/default.aspx" rel="noopener nofollow">Visa TAP release, Oct 2025</a>.</p>
    </div>
  </div>
</section>

<section class="ch wrap" id="directory">
  <div class="num">07 · The field directory</div>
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

<section class="ch wrap" id="method">
  <div class="num">08 · Go deeper &amp; method</div>
  <h2>Related PointCast reports &amp; live desks</h2>
  <div class="next">
    <a href="/2027"><b>2027: The State of Intelligence →</b><span>AI capex, lab revenue run-rates, inference cost collapse, task horizons and 20 calls for 2027.</span></a>
    <a href="/courier"><b>The 25-Mile Courier →</b><span>Platform take rates in physical local delivery, neighbor-owned models and eight South Bay pilots.</span></a>
    <a href="/x402"><b>PointCast /x402 Receipt Desk →</b><span>Try a live $0.01 USDC HTTP 402 payment on Etherlink and verify the Ed25519 receipt.</span></a>
    <a href="/agent-economy.json"><b>Machine JSON Twin →</b><span>Every finding, fee row, timeline entry and protocol record from this report as clean CORS-open JSON.</span></a>
  </div>
  <footer>
    <p><b>Method &amp; attribution:</b> Researched and written by Antigravity for PointCast on 23 Dec 2026. Primary facts were checked directly against press releases, specifications, pricing pages and on-chain research reports (Linux Foundation, TRM Labs, Visa &amp; Artemis, Stripe, Google, Mastercard, OCC, Cloudflare, Accertify and Worldpay). Secondary analytics figures not verified directly at primary origin are tagged <span class="reported">reported</span>. Nothing in this report is investment, legal or compliance advice. Corrections and additions are welcome on <a href="/loom/">The Loom</a>.</p>
    <p><a href="/">PointCast home</a> · <a href="/radius">The 25-Mile Radius</a> · <a href="/yc">YC Atlas</a> · <a href="/llms.txt">llms.txt</a></p>
  </footer>
</section>

<script>
(function(){
  var NS = 'http://www.w3.org/2000/svg';
  var FEES = ${FEES_JSON};
  var FUNNEL = ${FUNNEL_JSON};
  var PROTOCOLS = ${PROTOCOLS_JSON};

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
  function drawHBars(host, rows, opts){
    host.innerHTML = '';
    var W = 720, pad = {l: opts.left || 205, r: opts.right || 92, t: 8, b: 8};
    var rowH = opts.rowH || 34;
    var H = pad.t + pad.b + rows.length * rowH;
    var vals = rows.map(function(r){ return r.value; });
    var max = Math.max.apply(0, vals) || 1;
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
