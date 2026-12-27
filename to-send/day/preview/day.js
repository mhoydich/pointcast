/* the day machine. three reels, one lever. Nothing is stored, and nothing is sent until somebody presses "hang it on the wall". */
import * as D from './core.js';

const $ = (id) => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)');
const LOOM = 'https://pointcast.xyz/api/loom', sheet = $('sheet'), reels = [$('r0'), $('r1'), $('r2')], lever = $('lever');
let now = null, busy = false, picture = null;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const say = (t) => { $('said').textContent = t; };

/* preview only: these need the live site, so they say so and stop */
for (const id of ['tumblr', 'x', 'hang', 'save', 'copy', 'gifpost']) $(id).addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); say('that one turns on when it goes live.'); if (id === 'gifpost') $('said').scrollIntoView({ block: 'center' }); }, true);

/* ---- today, where you are. the machine opened on a tuesday, so it can't deal anything older ---- */
function today() { const t = new Date(), z = (n) => String(n).padStart(2, '0'), on = `${t.getFullYear()}-${z(t.getMonth() + 1)}-${z(t.getDate())}`; return D.date(on) || D.date(D.FIRST_DAY); }
function draw() { const top = Math.floor(2 ** 32 / D.COUNT) * D.COUNT, a = new Uint32Array(1); do crypto.getRandomValues(a); while (a[0] >= top); return D.pull(1 + (a[0] % D.COUNT)); }

/* ---- pictures for the reels ---- */
const cache = {};
const svgURL = (inner, box) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${inner}</svg>`);
function nounURL(who) {
  if (cache['n' + who]) return cache['n' + who];
  const c = document.createElement('canvas'), g = c.getContext('2d'), px = D.pixels(who); c.width = c.height = 32;
  px.forEach((v, i) => { if (v) { g.fillStyle = D.paletteAt(v); g.fillRect(i % 32, i >> 5, 1, 1); } });
  return (cache['n' + who] = c.toDataURL());
}
const placeURL = (i) => cache['p' + i] || (cache['p' + i] = svgURL(D.place(i), '0 0 480 560'));
const ending = (what) => (/\.$/.test(D.WHAT[what]) ? D.WHAT[what] : D.WHAT[what] + '.');
function tile(reel, p) {
  const t = document.createElement('div'); t.className = 'tile s' + p.suits[reel];
  if (reel === 2) { const s = document.createElement('span'); s.textContent = ending(p.what); if (s.textContent.length > 40) s.className = 'long'; t.append(s); return t; }
  const i = new Image(); i.alt = ''; i.className = reel ? 'place' : 'noun'; i.src = reel ? placeURL(p.where) : nounURL(p.who); t.append(i); return t;
}
/* a reel at speed is a blur: soft upright streaks that barely change in brightness, so nothing flashes */
function streaks(reel) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 64; c.height = 64;
  g.fillStyle = '#ffeecb'; g.fillRect(0, 0, 64, 64);
  const tint = reel === 0 ? ['#ff9fb0', '#8fb4ff', '#ffb81f', '#79d3bd', '#b98a6a'] : reel === 1 ? ['#33488f', '#ff9fb0', '#13204d', '#8fb4ff', '#79d3bd'] : ['#13204d', '#33488f'];
  for (let x = 0; x < 64; x++) {
    const mid = reel === 2 ? Math.min(1, Math.max(0, (60 - x) / 26)) : Math.exp(-(((x - 32) / 19) ** 4)); if (mid < 0.03) continue;
    for (let y = 0; y < 64; y++) { const w = 0.5 + 0.5 * Math.sin((y / 64) * Math.PI * 4 + (reel === 2 ? 0 : x * 0.35 + reel)); g.globalAlpha = mid * (reel === 1 ? 0.2 : reel === 2 ? 0.13 : 0.5) * (0.8 + 0.2 * w); g.fillStyle = tint[(((x * 7) >> 3) + reel) % tint.length]; g.fillRect(x, y, 1, 1); }
  }
  return `url(${c.toDataURL()})`;
}
reels.forEach((r, i) => { r.querySelector('.blur').style.backgroundImage = streaks(i); });

/* ---- the sheet ---- */
function heading(d) {
  $('day').textContent = d.day + '.'; $('day').style.setProperty('--fit', (Math.min(256, 1064 / D.measure(d.day + '.', 700, -30)) / 12).toFixed(2) + 'cqw'); $('stamp').textContent = d.short;
}
function settle(r) {
  const { p, d } = r; now = r; picture = null;
  $('no').textContent = 'no. ' + D.comma(p.no); $('foot').textContent = D.footnote(p, d);
  sheet.classList.toggle('perfect', p.perfect); document.body.className = p.perfect ? 'perfect' + p.suits[0] : '';
  $('tumblr').href = D.tumblr(p, d); $('x').href = 'https://x.com/intent/post?text=' + encodeURIComponent(D.caption(p, d)) + '&url=' + encodeURIComponent(D.shareLink(p, d));
  const h = $('hang'); h.textContent = 'hang it on the wall'; h.removeAttribute('aria-disabled');
}
function names(p) { $('who').textContent = D.WHO[p.who]; $('was').textContent = `was ${D.WHERE[p.where]} and`; }
/** no spin: the office's own pull, or somebody's link */
function show(r) { heading(r.d); names(r.p); reels.forEach((el, i) => { el.querySelectorAll('.tile').forEach((t) => t.remove()); el.append(tile(i, r.p)); }); settle(r); }

async function spinReel(i, next, stopAt) {
  const el = reels[i], old = el.querySelector('.tile'), t = tile(i, next);
  if (old) old.animate([{ transform: 'none' }, { transform: 'translateY(104%)' }], { duration: 190, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' }).finished.then(() => old.remove());
  el.classList.add('spin'); await wait(stopAt);
  el.append(t);
  const land = t.animate([{ transform: 'translateY(-104%)' }, { transform: 'translateY(5%)', offset: 0.62 }, { transform: 'translateY(-1.5%)', offset: 0.84 }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.25,.7,.35,1)' });
  setTimeout(() => { sound.stop(i); if (navigator.vibrate) navigator.vibrate(12); }, 210);
  await land.finished; el.classList.remove('spin');
}
async function pull() {
  if (busy) return; busy = true;
  const d = today(), p = draw(), r = { p, d };
  say(''); $('sr').textContent = ''; $('pull').setAttribute('aria-disabled', 'true');
  document.body.className = ''; sheet.classList.remove('perfect'); heading(d); $('no').textContent = 'no. ...';
  if (calm.matches) { show(r); } else {
    sheet.classList.add('spinning'); $('who').classList.remove('on'); $('was').classList.remove('on'); $('stamp').style.visibility = 'hidden';
    const two = p.suits[0] === p.suits[1], stops = [760, 1330, two ? 2750 : 1980]; /* two of a color, so the last one takes its time */
    sound.spin(stops);
    await Promise.all([
      spinReel(0, p, stops[0]).then(() => { $('who').textContent = D.WHO[p.who]; $('who').classList.add('on'); }),
      spinReel(1, p, stops[1]).then(() => { $('was').textContent = `was ${D.WHERE[p.where]} and`; $('was').classList.add('on'); if (two) say('two of a color...'); }),
      spinReel(2, p, stops[2]),
    ]);
    sheet.classList.remove('spinning'); $('stamp').style.visibility = '';
    $('stamp').animate([{ transform: 'translate(-50%,-34%) rotate(6deg) scale(2.1)', opacity: 0 }, { transform: 'translate(-50%,-34%) rotate(-4deg) scale(.94)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-34%) rotate(-4deg)' }], { duration: 260, easing: 'ease-in' });
    settle(r); sound.stamp(p.perfect);
  }
  
  $('sr').textContent = `${d.long}. ${D.sentence(p)}${p.perfect ? ` Three of a color. A perfect ${d.day}.` : ''}`;
  say(p.perfect ? `three of a color. a perfect ${d.day}.` : ''); $('keep').hidden = false; document.querySelector('.play').classList.add('pulled');
  const b = $('pull'); b.textContent = 'pull another'; b.classList.add('two'); b.removeAttribute('aria-disabled'); busy = false;
  print().catch(() => {});
}

/* ---- the lever ---- */
const setP = (v) => lever.style.setProperty('--p', v.toFixed(3));
function ease(from, to, ms, f) { return new Promise((done) => { const t0 = performance.now(); (function step(t) { const k = Math.min(1, Math.max(0, (t - t0) / ms)); setP(from + (to - from) * f(k)); if (k < 1) requestAnimationFrame(step); else done(); })(t0); }); }
const back = (k) => 1 - Math.pow(1 - k, 3) * Math.cos(k * 7);
let from = null, p0 = 0, moved = false;
async function yank() { if (busy) return; if (!calm.matches) { sound.lever(); await ease(0, 1, 170, (k) => k * k); ease(1, 0, 620, back); } pull(); }
lever.addEventListener('pointerdown', (e) => { if (busy || e.button) return; from = e.clientY; p0 = 0; moved = false; lever.setPointerCapture(e.pointerId); });
lever.addEventListener('pointermove', (e) => { if (from === null) return; const v = Math.min(1, Math.max(0, (e.clientY - from) / Math.min(230, lever.clientHeight * 0.6))); if (v > 0.03) moved = true; p0 = v; setP(v); });
const drop = () => { if (from === null) return; from = null; const v = p0; if (!moved) return; ease(v, 0, 620, back); if (v > 0.55) { sound.lever(); pull(); } };
lever.addEventListener('pointerup', drop); lever.addEventListener('pointercancel', drop);
lever.addEventListener('click', () => { if (moved) { moved = false; return; } yank(); });
$('pull').addEventListener('click', yank);

/* ---- sound, off until somebody asks ---- */
const sound = (() => {
  let on = false, ac = null;
  const noise = (t, ms, freq, vol, q = 1) => { const n = Math.floor(ac.sampleRate * ms / 1000), b = ac.createBuffer(1, n, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.value = vol; s.connect(f).connect(g).connect(ac.destination); s.start(t); };
  const tone = (t, hz, ms, vol, type = 'triangle') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(hz, t); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + ms / 1000); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + ms / 1000); };
  const go = (f) => { if (on && ac) try { f(ac.currentTime + 0.01); } catch { /* sound is a bonus */ } };
  $('sound').addEventListener('click', () => { on = !on; if (on) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); go((t) => tone(t, 660, 90, 0.12)); } $('sound').textContent = on ? 'sound on' : 'sound off'; $('sound').setAttribute('aria-pressed', String(on)); });
  return {
    lever: () => go((t) => { noise(t, 60, 900, 0.5); noise(t + 0.12, 90, 380, 0.8); }),
    spin: (stops) => go((t) => { for (let x = 0.1; x < stops[2] / 1000; x += x > stops[1] / 1000 ? 0.1 : 0.062) noise(t + x, 18, 2300, 0.14, 3); }),
    stop: (i) => go((t) => { noise(t, 70, 240 + i * 60, 1.1); tone(t, [196, 247, 294][i], 130, 0.16); }),
    stamp: (perfect) => go((t) => { noise(t + 0.17, 90, 160, 1.6); if (perfect) [523, 659, 784, 1047, 1319].forEach((hz, i) => tone(t + 0.3 + i * 0.09, hz, 420, 0.13)); }),
  };
})();

/* ---- keeping it ---- */
/** draws the same page the server does, here, so saving never waits on anybody */
async function print() {
  const { p, d } = now, i = new Image();
  await new Promise((ok, no) => { i.onload = ok; i.onerror = no; i.src = 'data:image/svg+xml,' + encodeURIComponent(D.sheetSvg(p, d)); });
  const c = document.createElement('canvas'); c.width = 1200; c.height = 1500; c.getContext('2d').drawImage(i, 0, 0, 1200, 1500);
  const blob = await new Promise((r) => c.toBlob(r, 'image/png')); if (now.p === p) picture = new File([blob], `${d.day}-no-${p.no}.png`, { type: 'image/png' }); return picture;
}
const phone = matchMedia('(pointer: coarse)').matches;
if (phone && navigator.canShare) $('save').textContent = 'share picture';
$('save').addEventListener('click', async () => {
  const f = picture || await print(), { p, d } = now;
  if (phone && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], text: `${D.caption(p, d)}\nofficenoun.xyz/day` }); } catch { /* they changed their mind */ } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say('saved.');
});
$('copy').addEventListener('click', async () => { const l = D.shareLink(now.p, now.d); try { await navigator.clipboard.writeText(l); say('copied. it shows the picture when you send it.'); } catch { say(l); } });
$('hang').addEventListener('click', async () => {
  const b = $('hang'), r = now; if (b.getAttribute('aria-disabled')) return; b.setAttribute('aria-disabled', 'true'); b.textContent = 'hanging it...';
  try {
    const res = await fetch(LOOM, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'append', to: D.ROOM, from: { name: 'guest', kind: 'human' }, kind: 'note', body: D.wallNote(r.p, r.d) }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.ok) throw new Error(res.status === 429 ? 'the wall is busy. give it ten minutes.' : "the wall didn't take it. try once more.");
    if (now === r) b.textContent = "it's on the wall"; say('up it goes. scroll down and see.'); hung = [{ ...r, at: new Date().toISOString(), mine: true }, ...hung]; paintWall();
  } catch (e) { if (now === r) { b.textContent = 'hang it on the wall'; b.removeAttribute('aria-disabled'); } say(e instanceof TypeError ? "couldn't reach the wall. try again in a minute." : e.message); }
});

/* ---- the wall ---- */
let hung = [];
function paintWall() {
  const rows = [...hung], seen = new Set(), t = today();
  for (let i = 0; i < 7; i++) { const on = new Date(Date.parse(t.on + 'T12:00:00Z') - i * 864e5).toISOString().slice(0, 10), d = D.date(on); if (!d) break; rows.push({ p: D.pull(D.officePull(on)), d, at: on + 'T17:00:00.000Z', office: true }); }
  const ol = $('wall'); ol.textContent = '';
  rows.sort((a, b) => (a.at < b.at ? 1 : -1)).filter((r) => !seen.has(D.key(r.p, r.d)) && seen.add(D.key(r.p, r.d))).slice(0, 24).forEach((r) => {
    const li = document.createElement('li'), a = document.createElement('a'), i = new Image(), b = document.createElement('b'), s = document.createElement('small'), w = r.p.perfect;
    a.href = '#machine'; a.addEventListener('click', (e) => { e.preventDefault(); show(r); scrollTo({ top: 0, behavior: 'smooth' }); }); i.alt = ''; i.width = 536; i.height = 270; i.loading = 'lazy';
    i.src = svgURL((w ? `<rect width="1072" height="540" fill="${D.SUITS[r.p.suits[0]]}"/>` : '') + D.scene(r.p, 0, 0, 1072, 540), '0 0 1072 540');
    b.textContent = D.sentence(r.p); s.textContent = `${r.d.day}, ${r.d.short}${r.office ? ". the office's own pull." : r.mine ? '. yours.' : w ? `. a perfect ${r.d.day}.` : ''}`;
    a.append(i, b, s); li.append(a); ol.append(li);
  });
}
new IntersectionObserver((es, io) => {
  if (!es.some((e) => e.isIntersecting)) return; io.disconnect(); paintWall();
  fetch(LOOM + '?to=' + encodeURIComponent(D.ROOM), { credentials: 'omit' }).then((r) => r.json()).then((j) => { const mine = hung; hung = D.readWall(j.messages); mine.forEach((m) => { if (!hung.some((h) => D.key(h.p, h.d) === D.key(m.p, m.d))) hung.unshift(m); }); paintWall(); }).catch(() => { $('wallsay').textContent = "The wall opens when this goes live. Here's the office's own page for today."; });
}, { rootMargin: '500px' }).observe($('wallbox'));

/* ---- the one that lives on tumblr ---- */
(function () {
  const d = today(), src = d.day + '.gif', img = $('gif');
  document.querySelectorAll('.take .d').forEach((s) => { s.textContent = d.day; });
  const words = `it's ${d.day}.\nclose your eyes. count to three. open them. that was your ${d.day}. put it in the tags.\n\nor pull the lever: officenoun.xyz/day`;
  $('gifpost').href = 'https://www.tumblr.com/widgets/share/tool?' + Object.entries({ posttype: 'photo', content: D.HOME + src, caption: words, tags: [`a day at the office`, d.day, `it's ${d.day}`, 'tag game', 'gif game', 'office noun', 'nouns', 'pixel art', 'cc0'].join(','), canonicalUrl: D.HOME, 'show-via': 'false' }).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  const play = () => { img.src = src; img.alt = `A loop of the machine landing on one ${d.day} after another. Close your eyes, count to three, and open them.`; $('playgif').hidden = true; };
  if (!calm.matches) { img.loading = 'lazy'; play(); return; }
  img.src = 'data:image/svg+xml,' + encodeURIComponent(D.sheetSvg(D.pull(1), d)); img.alt = 'One page from the machine, holding still.'; $('playgif').hidden = false; $('playgif').addEventListener('click', play);
})();

/* ---- open up ---- */
$('logo').src = nounURL(D.WHO.indexOf('the calculator'));
(function () {
  const q = new URLSearchParams(location.search), linked = D.readKey(`${q.get('on')}-${q.get('no')}`), d = today();
  $('pull').textContent = `pull a ${d.day}`; $('lede').textContent = `One pull, one ${d.day} at the office. Three of a color makes it a perfect one.`;
  show(linked || { p: D.pull(D.officePull(d.on)), d });
  if (linked) { $('keep').hidden = false; document.querySelector('.play').classList.add('pulled'); $('pull').textContent = `pull your own ${d.day}`; print().catch(() => {}); } else say("this one's the office's. now you.");
  sheet.classList.add('ready');
  if (!calm.matches && !linked) setTimeout(() => { if (!busy && from === null) ease(0, 0.16, 180, (k) => k).then(() => ease(0.16, 0, 520, back)); }, 1100);
})();
