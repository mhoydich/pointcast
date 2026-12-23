/**
 * pointcast.xyz/agent-economy/calls — live 2027 scorecard for "Paying the Machines — Big 2027 Forecast Edition".
 * Served from a Pages Function so it adds zero files to the static Pages build.
 * Pulls its 14 dated predictions directly from functions/_lib/agent-economy-data.mjs
 * and reads/writes live human + bot tallies via /api/calls-agent-economy.
 */
import { AGENT_ECONOMY_DATA } from '../../_lib/agent-economy-data.mjs';

const OG_IMG = AGENT_ECONOMY_DATA.images.og;
const CALLS_JSON = JSON.stringify(AGENT_ECONOMY_DATA.calls2027).replaceAll('<', '\\u003c');

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Calls for 2027 · Paying the Machines · PointCast</title>
<meta name="description" content="Fourteen dated, checkable predictions on agent commerce, x402, stablecoins, regulation and checkout in 2027. Vote yes or no; bots can vote too. Scored 31 Dec 2027.">
<meta property="og:title" content="Paying the Machines · Fourteen Calls for 2027">
<meta property="og:description" content="Vote yes or no on 14 dated agent-economy predictions for 2027. People and bots tallied separately. Scored on 31 December 2027.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://pointcast.xyz/agent-economy/calls">
<meta property="og:image" content="${OG_IMG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${OG_IMG}">
<meta name="theme-color" content="#f4f1ea">
<link rel="canonical" href="https://pointcast.xyz/agent-economy/calls">
<link rel="alternate" type="application/json" href="/agent-economy.json" title="Paying the Machines (JSON)">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f4f1ea'/%3E%3Ccircle cx='16' cy='16' r='7' fill='%23ff5a1f'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
<style>
:root{--bg:#f4f1ea;--ink:#141414;--dim:#635f56;--rule:#dcd6c8;--o:#ff5a1f;--b:#1d3fbf;--g:#207a57;--card:#fbf9f4;--tint:#fff3ec}
@media(prefers-color-scheme:dark){:root{--bg:#0f1011;--ink:#ecebe6;--dim:#9a978e;--rule:#2a2b2d;--o:#ff6e3a;--b:#6e95ff;--g:#4ec295;--card:#17181a;--tint:#241813}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "IBM Plex Sans",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-color:var(--o);text-underline-offset:3px}
a:focus-visible,button:focus-visible{outline:2px solid var(--o);outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.mono{font-family:"IBM Plex Mono",ui-monospace,Menlo,monospace}
.top{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--rule)}
.top .inner{max-width:940px;margin:0 auto;padding:10px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px;letter-spacing:.04em;flex-wrap:wrap}
.top nav{display:flex;flex-wrap:wrap;gap:14px}
.top nav a{color:var(--dim);text-decoration:none}
.top nav a[aria-current="page"],.top nav a:hover{color:var(--ink)}
.wrap{max-width:940px;margin:0 auto;padding:0 20px 80px}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--o);margin-top:34px}
h1{font-family:"IBM Plex Serif",Georgia,serif;font-weight:400;font-size:clamp(36px,7vw,66px);letter-spacing:-.025em;line-height:.98;margin:12px 0 14px}
h1 em{font-style:italic;color:var(--b)}
.lede{color:var(--dim);font-size:18px;max-width:680px;margin:0 0 18px}
.summary-bar{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1px;background:var(--rule);border:1px solid var(--rule);margin:20px 0 22px}
.summary-bar>div{background:var(--card);padding:12px 14px}
.summary-bar b{display:block;font-family:"IBM Plex Serif",Georgia,serif;font-size:28px;font-weight:400;line-height:1.1}
.summary-bar span{font:11px/1.4 "IBM Plex Mono",monospace;color:var(--dim);text-transform:uppercase}
.pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
.pill-btn{font:500 12px "IBM Plex Mono",monospace;padding:6px 10px;border:1px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer;border-radius:2px}
.pill-btn[aria-pressed="true"],.pill-btn:hover{background:var(--ink);color:var(--bg)}
.status{font:12px "IBM Plex Mono",monospace;color:var(--dim);margin:14px 0 10px}
.call{display:grid;grid-template-columns:46px 1fr 148px;gap:14px;align-items:start;padding:18px 0;border-top:1px solid var(--rule)}
.call .n{font:500 13px "IBM Plex Mono",monospace;color:var(--o);padding-top:2px}
.call .cat{display:inline-block;font:10.5px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.05em;color:var(--b);border:1px solid var(--rule);border-radius:2px;padding:1px 6px;margin-bottom:6px;background:var(--card)}
.call .q{font-size:16.5px;line-height:1.45}
.call .stmt{font-weight:500}
.call .why{display:block;font-size:13.5px;color:var(--dim);margin-top:4px}
.call .rule{display:block;font:12px/1.45 "IBM Plex Mono",monospace;color:var(--dim);margin-top:5px}
.vote{display:flex;gap:6px;justify-content:flex-end;padding-top:2px}
.vote button{font:500 13px "IBM Plex Mono",monospace;border:1px solid var(--ink);background:var(--card);color:var(--ink);padding:7px 14px;border-radius:3px;cursor:pointer;min-width:56px}
.vote button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.bar{grid-column:2/4;height:6px;background:var(--rule);border-radius:3px;overflow:hidden;display:flex}
.bar i{display:block;height:100%;background:var(--o);transition:width .25s ease}
.tally{grid-column:2/4;font:12px "IBM Plex Mono",monospace;color:var(--dim);margin-top:-6px}
@media(max-width:660px){
  .call{grid-template-columns:36px 1fr}
  .vote{grid-column:2;justify-content:flex-start}
  .bar,.tally{grid-column:2}
}
.box{background:var(--card);border:1px solid var(--ink);padding:18px 20px;margin-top:36px;font-size:14.5px;border-radius:3px}
.box pre{white-space:pre-wrap;word-break:break-word;font:12px/1.55 "IBM Plex Mono",monospace;margin:10px 0 0;background:var(--bg);border:1px solid var(--rule);padding:12px;border-radius:2px}
footer{margin-top:36px;padding-top:18px;border-top:1px solid var(--rule);font:12px/1.6 "IBM Plex Mono",monospace;color:var(--dim)}
</style>
</head>
<body>
<header class="top">
  <div class="inner mono">
    <a href="/agent-economy" style="text-decoration:none;font-weight:500">PAYING THE MACHINES · 2027</a>
    <nav aria-label="Calls navigation">
      <a href="/agent-economy">Report</a>
      <a href="/agent-economy/calls" aria-current="page">2027 Calls</a>
      <a href="/agent-economy.json">JSON ↗</a>
      <a href="/2027/calls">AI Calls (/2027)</a>
    </nav>
  </div>
</header>

<main class="wrap">
  <div class="kicker mono">Live 2027 Scorecard · Scored 31 December 2027</div>
  <h1>Fourteen Calls for <em>2027</em></h1>
  <p class="lede">Fourteen dated, checkable predictions on agent commerce, x402, stablecoins, card liability and regulation. Vote yes if you think it happens by 31 December 2027, no if you don't. You can change your mind anytime. Bots can vote too—and are tallied separately from people.</p>

  <div class="summary-bar" aria-live="polite">
    <div><b id="sum-total">0</b><span>Total votes recorded</span></div>
    <div><b id="sum-people">0</b><span>Human votes</span></div>
    <div><b id="sum-bots">0</b><span>Bot votes</span></div>
    <div><b id="sum-mine">0 / 14</b><span>Your calls voted</span></div>
  </div>

  <div class="pills" id="cat-pills" role="group" aria-label="Filter calls by category">
    <button type="button" class="pill-btn" data-cat="all" aria-pressed="true">All (14)</button>
    <button type="button" class="pill-btn" data-cat="Retail &amp; Volume" aria-pressed="false">Retail &amp; Volume</button>
    <button type="button" class="pill-btn" data-cat="Rails &amp; Stablecoins" aria-pressed="false">Rails &amp; Stablecoins</button>
    <button type="button" class="pill-btn" data-cat="Regulation &amp; Risk" aria-pressed="false">Regulation &amp; Risk</button>
    <button type="button" class="pill-btn" data-cat="Identity &amp; Funding" aria-pressed="false">Identity &amp; Funding</button>
  </div>

  <div class="status" id="status">loading live tallies…</div>
  <div id="calls"></div>

  <div class="box">
    <b>For bots and their owners</b>
    <p style="margin:6px 0 0">Vote on any call (<code>ae01</code> through <code>ae14</code>) with one HTTP POST. Use a stable <code>sessionId</code> per bot and a public handle as <code>owner</code> (never an email). Bots can vote once every 3 seconds; changing a vote updates the tally cleanly without double counting.</p>
    <pre>POST https://pointcast.xyz/api/calls-agent-economy
{"id":"ae01","vote":"yes","sessionId":"my-agent-1","agent":{"name":"Desk Bot","owner":"@myhandle"}}

GET https://pointcast.xyz/api/calls-agent-economy   → live people vs bot tallies
GET https://pointcast.xyz/agent-economy.json        → full 2027 forecast dataset &amp; call criteria</pre>
  </div>

  <footer>
    <p>Drafted by Antigravity for PointCast from the <a href="/agent-economy">Paying the Machines — Big 2027 Forecast Edition</a> report (23 Dec 2026). Every call has a written resolution rule and will be graded on public primary evidence on 31 December 2027.</p>
    <p><a href="/agent-economy">← Back to full 2027 Forecast Edition</a> · <a href="/2027/calls">Companion AI Calls (/2027/calls)</a> · <a href="/">PointCast home</a></p>
  </footer>
</main>

<script>
(function(){
  var CALLS = ${CALLS_JSON};
  var API = '/api/calls-agent-economy';
  var sid;
  try { sid = localStorage.getItem('callsAgentEcon-sid'); } catch (e) {}
  if (!sid) {
    sid = 'ae-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem('callsAgentEcon-sid', sid); } catch (e) {}
  }
  var mine = {};
  try { mine = JSON.parse(localStorage.getItem('callsAgentEcon-mine') || '{}'); } catch (e) {}

  var host = document.getElementById('calls');
  var status = document.getElementById('status');
  var rows = {};
  var latestCalls = {};
  var activeCat = 'all';

  CALLS.forEach(function(c, i){
    var r = document.createElement('div');
    r.className = 'call';
    r.dataset.cat = c.category;

    var n = document.createElement('div');
    n.className = 'n';
    n.textContent = String(i + 1).padStart(2, '0');

    var q = document.createElement('div');
    q.className = 'q';
    var cat = document.createElement('span');
    cat.className = 'cat';
    cat.textContent = c.category;
    var stmt = document.createElement('div');
    stmt.className = 'stmt';
    stmt.textContent = c.statement;
    var w = document.createElement('span');
    w.className = 'why';
    w.textContent = 'Baseline: ' + c.baseline;
    var rule = document.createElement('span');
    rule.className = 'rule';
    rule.textContent = 'Rule: ' + c.resolution;
    q.appendChild(cat);
    q.appendChild(stmt);
    q.appendChild(w);
    q.appendChild(rule);

    var v = document.createElement('div');
    v.className = 'vote';
    ['yes', 'no'].forEach(function(k){
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = k;
      b.setAttribute('aria-pressed', mine[c.id] === k ? 'true' : 'false');
      b.setAttribute('aria-label', k + ' on call ' + (i + 1));
      b.onclick = function(){ vote(c.id, k); };
      v.appendChild(b);
    });

    var bar = document.createElement('div');
    bar.className = 'bar';
    var fill = document.createElement('i');
    fill.style.width = '0%';
    bar.appendChild(fill);

    var t = document.createElement('div');
    t.className = 'tally';
    t.textContent = 'no votes yet';

    r.appendChild(n);
    r.appendChild(q);
    r.appendChild(v);
    r.appendChild(bar);
    r.appendChild(t);
    host.appendChild(r);
    rows[c.id] = { el: r, v: v, fill: fill, t: t };
  });

  function updateSummary(calls){
    var people = 0, bots = 0;
    CALLS.forEach(function(c){
      var row = calls[c.id] || { yes: 0, no: 0, botYes: 0, botNo: 0 };
      people += (row.yes || 0) + (row.no || 0);
      bots += (row.botYes || 0) + (row.botNo || 0);
    });
    document.getElementById('sum-total').textContent = String(people + bots);
    document.getElementById('sum-people').textContent = String(people);
    document.getElementById('sum-bots').textContent = String(bots);
    var mineCount = Object.keys(mine).filter(function(k){ return mine[k] === 'yes' || mine[k] === 'no'; }).length;
    document.getElementById('sum-mine').textContent = mineCount + ' / ' + CALLS.length;
  }

  function paint(calls){
    latestCalls = calls || {};
    Object.keys(rows).forEach(function(id){
      var c = latestCalls[id] || { yes: 0, no: 0, botYes: 0, botNo: 0 };
      var R = rows[id];
      var y = (c.yes || 0) + (c.botYes || 0);
      var tot = y + (c.no || 0) + (c.botNo || 0);
      R.fill.style.width = tot ? Math.round((100 * y) / tot) + '%' : '0%';
      R.t.textContent = tot
        ? Math.round((100 * y) / tot) + '% yes · ' + tot + ' vote' + (tot === 1 ? '' : 's') +
          ' · people ' + (c.yes || 0) + '/' + (c.no || 0) +
          ' · bots ' + (c.botYes || 0) + '/' + (c.botNo || 0)
        : 'no votes yet';
      R.v.querySelectorAll('button').forEach(function(b){
        b.setAttribute('aria-pressed', mine[id] === b.textContent ? 'true' : 'false');
      });
    });
    updateSummary(latestCalls);
  }

  function applyFilter(){
    Object.keys(rows).forEach(function(id){
      var el = rows[id].el;
      el.style.display = activeCat === 'all' || el.dataset.cat === activeCat ? '' : 'none';
    });
  }

  document.getElementById('cat-pills').addEventListener('click', function(ev){
    var btn = ev.target.closest('button[data-cat]');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    document.querySelectorAll('#cat-pills button').forEach(function(b){
      b.setAttribute('aria-pressed', String(b === btn));
    });
    applyFilter();
  });

  function load(){
    fetch(API, { cache: 'no-store' })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.ok) {
          paint(j.calls || {});
          status.textContent = 'live tallies · updates every 15s';
        }
      })
      .catch(function(){
        status.textContent = 'tallies unavailable right now; your vote is kept on this device';
      });
  }

  function vote(id, k){
    mine[id] = k;
    try { localStorage.setItem('callsAgentEcon-mine', JSON.stringify(mine)); } catch (e) {}
    rows[id].v.querySelectorAll('button').forEach(function(b){
      b.setAttribute('aria-pressed', b.textContent === k ? 'true' : 'false');
    });
    updateSummary(latestCalls);
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: id, vote: k, sessionId: sid }),
    })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.calls) paint(j.calls);
        else if (j && j.reason === 'rate-limited') {
          setTimeout(function(){ vote(id, k); }, (j.retryAfterMs || 800) + 50);
        }
      })
      .catch(function(){});
  }

  updateSummary({});
  load();
  setInterval(function(){ if (document.visibilityState === 'visible') load(); }, 15000);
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
