/** Markup for /hired. %TITLE%, %WORDS%, %URL% and %IMAGE% are filled per link in index.ts. */
export const PAGE = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%TITLE%</title>
<meta name="description" content="%WORDS%">
<link rel="canonical" href="https://pointcast.xyz/hired">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="%TITLE%">
<meta property="og:description" content="%WORDS%">
<meta property="og:url" content="%URL%">
<meta property="og:image" content="%IMAGE%">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="An office badge with a whole CC0 Noun, a job title and a first task.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%TITLE%">
<meta name="twitter:description" content="%WORDS%">
<meta name="twitter:image" content="%IMAGE%">
<meta name="theme-color" content="#f6c945">
<link rel="icon" href="/favicon.svg">
<style>
:root{--field:#f6c945;--ink:#1b1a2e}
*{box-sizing:border-box}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%;background:var(--field);transition:background-color .35s}
body{margin:0;color:var(--ink);font:500 17px/1.45 Inter,"Helvetica Neue",Helvetica,Arial,sans-serif}
main{max-width:1040px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) calc(48px + env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left))}
a{color:inherit}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.home{display:inline-flex;align-items:center;min-height:44px;font-weight:700;text-decoration:none}
h1{margin:4px 0 8px;font-size:clamp(40px,9vw,84px);line-height:.98;letter-spacing:-.035em;font-weight:800;text-wrap:balance}
.dek{margin:0 0 20px;max-width:34em;font-size:19px}
form{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 26px;max-width:620px}
label{flex-basis:100%;font-weight:700}
input{flex:1 1 220px;min-width:0;min-height:56px;padding:0 16px;font-family:inherit;font-size:20px;font-weight:700;color:var(--ink);background:#fff;border:3px solid var(--ink);border-radius:0}
button,.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 18px;font-family:inherit;font-size:17px;font-weight:700;line-height:1.1;color:var(--ink);background:rgba(255,255,255,.55);border:3px solid var(--ink);border-radius:0;cursor:pointer;text-decoration:none}
button:hover,.btn:hover{background:#fff}
.go{min-height:56px;background:var(--ink);color:#fff}
.go:hover{background:#34325a}
.badge{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);background:rgba(255,255,255,.34);border:3px solid var(--ink);margin:0 0 16px}
.badge canvas{display:block;width:100%;aspect-ratio:1;image-rendering:pixelated;align-self:end}
.facts{padding:clamp(16px,3.4vw,34px);background:var(--field);transition:background-color .35s;min-width:0;display:flex;flex-direction:column;justify-content:center}
.facts h2{margin:0;font-size:clamp(28px,5.6vw,58px);line-height:1;letter-spacing:-.03em;font-weight:800;overflow-wrap:anywhere}
.job{margin:8px 0 18px;font-size:clamp(18px,2.8vw,28px);line-height:1.2}
.task{margin:0;padding-top:14px;border-top:3px solid var(--ink);font-size:clamp(16px,2vw,20px)}
.task b{display:block}
.desk{margin:16px 0 0;font-size:14px;font-variant-numeric:tabular-nums}
.acts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}
.said{min-height:1.5em;margin:0 0 18px;font-weight:700}
details{border-top:3px solid var(--ink);padding:6px 0 14px}
summary{min-height:44px;display:flex;align-items:center;font-weight:800;font-size:20px;cursor:pointer}
.find{width:100%;max-width:320px;min-height:46px;font-size:16px;margin:4px 0 10px}
.heads{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;max-height:340px;overflow:auto;overscroll-behavior:contain;padding:4px}
.heads button{display:block;min-height:66px;padding:0;border-width:2px}
.heads button[aria-pressed=true]{background:#fff;outline:3px solid var(--ink)}
.heads canvas{display:block;width:100%;aspect-ratio:1;image-rendering:pixelated}
.film,.book{border-top:3px solid var(--ink);padding:16px 0 6px}
.film h2,.book h2{margin:0 0 4px;font-size:24px;letter-spacing:-.02em;line-height:1.15}
.film p,.book p{margin:0 0 12px;max-width:40em}
.staff{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px;margin:0 0 18px;padding:0}
.staff a{display:block;text-decoration:none;font-size:14px;line-height:1.25;overflow-wrap:anywhere}
.staff canvas{display:block;width:100%;aspect-ratio:1;image-rendering:pixelated;margin-bottom:5px}
.fine{font-size:14px;max-width:46em}
.crowd{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));border-bottom:3px solid var(--ink);margin:0 0 18px}
.crowd canvas{display:block;width:100%;aspect-ratio:1;image-rendering:pixelated}
@media (max-width:640px){.badge{grid-template-columns:minmax(0,1fr)}.badge canvas{max-width:300px;margin:0 auto}.crowd{grid-template-columns:repeat(4,minmax(0,1fr))}.crowd canvas:nth-child(n+5){display:none}.go,.acts .btn,.acts button{flex:1 1 44%}form .go{flex:1 1 100%}}
@media (prefers-reduced-motion:no-preference){.in canvas{animation:up .42s cubic-bezier(.2,.9,.3,1.15)}.badge{overflow:hidden}@keyframes up{from{transform:translateY(60%)}to{transform:none}}}
</style>
</head>
<body>
<main>
<a class="home" href="/">PointCast</a>
<h1>Everybody gets hired.</h1>
<p class="dek">Type your name. You get your own whole Noun, a job at the office, and one kind thing to do on your first day.</p>
<form id="f">
  <label for="n">Your name or handle</label>
  <input id="n" name="n" maxlength="24" autocomplete="nickname" autocapitalize="off" spellcheck="false" enterkeyhint="go" required>
  <button class="go" type="submit">Hire me</button>
</form>
<div class="crowd" id="crowd" aria-hidden="true"></div>
<div id="out" hidden>
  <section class="badge" id="badge" aria-live="polite">
    <canvas id="noun" width="32" height="32" role="img"></canvas>
    <div class="facts"><h2 id="who"></h2><p class="job" id="job"></p><p class="task"><b>First task</b><span id="task"></span></p><p class="desk" id="desk"></p></div>
  </section>
  <div class="acts">
    <a class="btn go" id="post" target="_blank" rel="noopener">Post my badge</a>
    <button type="button" id="pfp">Save my pfp</button>
    <button type="button" id="card">Save my badge</button>
    <button type="button" id="copy">Copy link</button>
    <button type="button" id="roll">Try another look</button>
  </div>
  <p class="said" id="said" role="status"></p>
  <details id="pick"><summary>Pick your own head</summary>
    <input class="find" id="find" type="search" aria-label="Search heads" placeholder="frog, taco, cloud">
    <div class="heads" id="heads"></div>
  </details>
  <section class="film" id="film" hidden>
    <h2>The next office film needs a cast</h2>
    <p>Fifty seats for real people, and it opens New Year's Eve. Reply with your crew (froggos, skeles or dozen) and the office draws you in.</p>
    <p><a class="btn" href="https://x.com/officenoun/status/2135115180690559148" target="_blank" rel="noopener">Take a seat</a></p>
  </section>
  <section class="book">
    <h2>The staff book</h2>
    <p>Signing posts your name and job to a public page, the Loom room #new-hires. Skip it and nothing about you is saved.</p>
    <p><button type="button" id="sign">Sign the staff book</button></p>
    <ul class="staff" id="staff"></ul>
  </section>
</div>
<p class="fine">The same name always gets the same Noun. Nouns art is CC0, so your pfp is free to use anywhere, for anything. It isn't a numbered on-chain Noun, it has no cash value, and there's nothing to connect or pay. A name on a badge isn't proof of who someone is.</p>
</main>
<script type="module">
import { ART, cleanName, hire, hirePath, headsOf, headLabel, runs, headName } from '/hired/core.mjs';
const $ = (id) => document.getElementById(id);
const art = await (await fetch(ART)).json();
let me = null, firstLook = true;
const paint = (canvas, traits, field) => {
  const c = canvas.getContext('2d'); canvas.width = canvas.height = 32;
  if (field) { c.fillStyle = field; c.fillRect(0, 0, 32, 32); }
  for (const q of runs(art, traits)) { c.fillStyle = q.color; c.fillRect(q.x, q.y, q.w, 1); }
};
const link = () => location.origin + hirePath(me);
const say = (t) => { $('said').textContent = t; };

function show(name, opts, push = true) {
  me = hire(art, name, opts);
  document.documentElement.style.setProperty('--field', me.field);
  document.querySelector('meta[name=theme-color]').content = me.field;
  paint($('noun'), me.traits);
  $('noun').setAttribute('aria-label', 'Your Noun, with a ' + headLabel(me.head) + ' head');
  $('who').textContent = me.name; $('job').textContent = me.job; $('task').textContent = me.task;
  $('desk').textContent = 'desk ' + me.desk + ', head: ' + headLabel(me.head);
  $('post').href = 'https://x.com/intent/post?' + new URLSearchParams({ text: 'i got hired at @officenoun.\n\njob: ' + me.job + '\nfirst task: ' + me.task + '\n\nyour turn:', url: link() });
  $('out').hidden = false; $('crowd').hidden = true; $('n').value = me.name;
  $('sign').disabled = false; $('sign').textContent = 'Sign the staff book';
  $('badge').classList.remove('in'); void $('badge').offsetWidth; $('badge').classList.add('in');
  document.querySelectorAll('.heads button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.h === me.head)));
  if (push) history.replaceState(null, '', hirePath(me));
  if (firstLook) { firstLook = false; readBook(); }
}
$('f').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = cleanName($('n').value);
  if (!name) { $('n').value = ''; $('n').reportValidity(); return; }
  say(''); show(name, {});
  $('n').blur(); $('badge').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
$('roll').addEventListener('click', () => show(me.name, { roll: (me.roll + 1) % 1000 }));

async function save(blob, file, done) {
  const f = new File([blob], file, { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); say(done); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); say(done);
}
const slug = () => me.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'desk-' + me.desk;
$('pfp').addEventListener('click', () => {
  const small = document.createElement('canvas'); paint(small, me.traits, me.field);
  const big = document.createElement('canvas'); big.width = big.height = 1024;
  const c = big.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(small, 0, 0, 1024, 1024);
  big.toBlob((b) => save(b, slug() + '-noun.png', 'Your pfp is saved. It is yours, CC0.'), 'image/png');
});
$('card').addEventListener('click', async () => {
  say('Printing your badge.');
  try {
    const r = await fetch('/og' + hirePath(me).replace('/hired', '/hired.png'));
    if (!r.ok) throw new Error(r.status);
    await save(await r.blob(), slug() + '-badge.png', 'Your badge is saved.');
  } catch { say("The badge printer didn't answer. Try again in a minute."); }
});
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(link()); say('Link copied.'); } catch { say(link()); }
});

let shelf = false;
$('pick').addEventListener('toggle', () => {
  if (shelf || !$('pick').open) return; shelf = true;
  const byName = new Map(art.images.heads.map((h) => [headName(h.filename), h]));
  for (const h of headsOf(art)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.h = h; b.title = headLabel(h);
    b.setAttribute('aria-label', headLabel(h)); b.setAttribute('aria-pressed', String(h === me.head));
    const c = document.createElement('canvas'); paint(c, [byName.get(h)]); b.append(c);
    b.addEventListener('click', () => show(me.name, { head: h, roll: me.roll })); $('heads').append(b);
  }
});
$('find').addEventListener('input', () => {
  const q = $('find').value.trim().toLowerCase();
  document.querySelectorAll('.heads button').forEach((b) => { b.hidden = !headLabel(b.dataset.h).includes(q); });
});

const BOOK = '#new-hires', LINE = /^HIRED \| ([^|]{1,24}) \| [^|]{1,60} \| ([a-z0-9-]*) \| (\d{1,3})$/i;
async function readBook() {
  try {
    const j = await (await fetch('/api/loom?to=' + encodeURIComponent(BOOK))).json();
    const seen = new Set(), rows = [];
    for (const m of (j.messages || []).slice().reverse()) {
      const hit = !m.hidden && LINE.exec(m.body || ''); if (!hit) continue;
      const h = hire(art, hit[1], { head: hit[2], roll: hit[3] }), key = h.name.toLowerCase();
      if (!seen.has(key)) { seen.add(key); rows.push(h); }
      if (rows.length === 24) break;
    }
    $('staff').replaceChildren(...rows.map((h) => {
      const li = document.createElement('li'), a = document.createElement('a'), c = document.createElement('canvas');
      a.href = hirePath(h); paint(c, h.traits, h.field); a.append(c, h.name + ', ' + h.job); li.append(a); return li;
    }));
  } catch { /* the book is optional; the badge works without it */ }
}
$('sign').addEventListener('click', async () => {
  $('sign').disabled = true;
  try {
    const r = await fetch('/api/loom', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      to: BOOK, from: { name: me.name, kind: 'human' }, body: 'HIRED | ' + me.name + ' | ' + me.job + ' | ' + me.chosen + ' | ' + me.roll }) });
    if (!r.ok) throw new Error(r.status);
    $('sign').textContent = 'Signed'; say('You signed the staff book. Welcome in.'); await readBook();
  } catch { $('sign').disabled = false; say("The staff book didn't answer. Try again in a few minutes."); }
});

for (const n of ['front desk', 'mailroom', 'night shift', 'copy room', 'break room', 'rooftop', 'reception', 'lobby']) {
  const c = document.createElement('canvas'); paint(c, hire(art, n).traits); $('crowd').append(c);
}
$('film').hidden = Date.now() > Date.parse('2026-12-31T08:00:00Z');
const q = new URLSearchParams(location.search);
if (cleanName(q.get('n'))) show(q.get('n'), { head: q.get('h') || '', roll: q.get('v') || 0 }, false);
// A shared link shows the friend's badge first, with an empty box ready for the visitor's own name.
$('n').value = '';
</script>
</body>
</html>
`;
