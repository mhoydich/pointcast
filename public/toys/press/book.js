/*!
 * Press books: levels in chapters, a line to read on each, a contents page that fills in.
 *
 *   const book = createBook(toy, { chapters, setup });
 *   chapters: [{ name, rule, color, pal, after, levels: [{ name, line, ...anything }] }]
 *   setup(level, ctx) builds the level with toy.add / toy.addSlot and returns the handlers it wants:
 *     { press(item), grab(item), move(item, speed), drop(item, slot), alldown(), auto() }
 *   ctx: { win(), later(fn, ms), n, level, chapter }
 *
 * The book keeps your place, shows a page between chapters, and lists everything in Contents. CC0.
 */
export const PRESS_LINKS = [
  { id: 'press', label: 'Press', href: '/toys/press/' },
  { id: 'press-money', label: 'Money', href: '/toys/press/money/' },
  { id: 'press-prosperity', label: 'Orchard', href: '/toys/press/prosperity/' },
  { id: 'press-stillness', label: 'Stillness', href: '/toys/press/stillness/' },
  { id: 'press-ladder', label: 'Ladder', href: '/toys/press/ladder/' },
  { id: 'press-far-side', label: 'Far Side', href: '/toys/press/far-side/' },
  { id: 'press-short-song', label: 'Short Song', href: '/toys/press/short-song/' },
  { id: 'press-pairs', label: 'Pairs', href: '/toys/press/pairs/' },
  { id: 'press-one-line', label: 'One Line', href: '/toys/press/one-line/' },
  { id: 'press-cairn', label: 'Cairn', href: '/toys/press/cairn/' },
  { id: 'press-last-stone', label: 'Last Stone', href: '/toys/press/last-stone/' },
  { id: 'candles', label: 'Candles', href: '/pray/candles/' }
];

/* a short link row for one set: all sets, the one before, this one, the one after */
export function pressLinks(id) {
  const i = PRESS_LINKS.findIndex((l) => l.id === id), n = PRESS_LINKS.length;
  if (i < 0) return PRESS_LINKS;
  return [{ id: 'press-sets', label: 'All sets', href: '/toys/press/sets/' }, PRESS_LINKS[(i + n - 1) % n], PRESS_LINKS[i], PRESS_LINKS[(i + 1) % n]];
}
/* the daily board: one set a day, and the same board for everyone on that date */
export const DAILY_SETS = ['press-money', 'press-far-side', 'press-one-line', 'press-pairs', 'press-cairn', 'press-prosperity', 'press-ladder', 'press-stillness', 'press-last-stone'];
export function today() { const d = new Date(), day = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 17)) / 864e5); return { day, key: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) }; }
export function dailySet(day) { const id = DAILY_SETS[((day % DAILY_SETS.length) + DAILY_SETS.length) % DAILY_SETS.length]; return PRESS_LINKS.find((l) => l.id === id); }
function seedRandom(seed) { let a = seed >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const CSS = `
.sheet{position:fixed;inset:0;z-index:6;display:none;align-items:flex-end;justify-content:center;background:rgba(14,10,8,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  font:500 16px/1.45 ui-rounded,"SF Pro Rounded","Nunito","Avenir Next",system-ui,sans-serif;color:#3a2a1c}
.sheet.is-on{display:flex}
.sheet-in{width:min(100%,520px);max-height:88dvh;overflow:auto;-webkit-overflow-scrolling:touch;background:#fffaf0;border-radius:28px 28px 0 0;
  padding:22px 22px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.25)}
@media (min-width:560px){.sheet{align-items:center}.sheet-in{border-radius:28px}}
.sheet h2{margin:0 0 2px;font-weight:800;font-size:26px;line-height:1.15;letter-spacing:-.01em}
.sheet .kick{margin:0 0 6px;font:700 12px/1.3 ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;opacity:.6}
.sheet p{margin:10px 0}
.sheet .go{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin-top:14px;border:0;border-radius:999px;
  background:var(--c,#e8902c);color:#241505;font-family:inherit;font-weight:800;font-size:17px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.16)}
.sheet .go:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.16)}
.sheet .go.quiet{background:transparent;box-shadow:inset 0 0 0 2px rgba(58,42,28,.16);color:inherit}
.sheet button:focus-visible,.sheet a:focus-visible{outline:3px solid #e8902c;outline-offset:2px}
.toc h3{margin:18px 0 4px;font-weight:800;font-size:15px;line-height:1.2}
.toc h3 small{font-weight:600;opacity:.6;margin-left:6px}
.toc ol{list-style:none;margin:0;padding:0}
.toc button{display:grid;grid-template-columns:34px 1fr;gap:2px 6px;width:100%;min-height:48px;padding:7px 8px;border:0;border-radius:12px;background:transparent;text-align:left;font:inherit;color:inherit;cursor:pointer}
.toc button:not(:disabled):active{background:rgba(58,42,28,.08)}
.toc button i{grid-row:span 2;align-self:center;font:700 13px/1 ui-monospace,Menlo,monospace;font-style:normal;opacity:.55}
.toc button b{font-weight:800}
.toc button span{grid-column:2;font-size:14px;opacity:.72}
.toc button:disabled{opacity:.38;cursor:default}
.toc button.is-here b::after{content:" · here";font-weight:600;opacity:.6}
.toc .more{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.toc .more a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;box-shadow:inset 0 0 0 2px rgba(58,42,28,.16);color:inherit;text-decoration:none;font-weight:700;font-size:14px}
`;

export function createBook(toy, opt) {
  const chapters = opt.chapters;
  const levels = chapters.flatMap((c, ci) => c.levels.map((l, li) => Object.assign({ ci, li }, l)));
  const q = new URLSearchParams(location.search);
  let best = toy.store.get('best', 0);
  let at = Math.max(0, toy.store.get('at', 0)); if (!opt.endless || best < levels.length) at = Math.min(levels.length - 1, at);
  if (q.has('level')) at = Math.max(0, Math.min(opt.endless ? 1e6 : levels.length - 1, (parseInt(q.get('level'), 10) || 1) - 1));
  let gen = 0, busy = false, cur = {};
  const daily = q.has('daily') && opt.endless ? today() : null;     // ?daily: today's board, the same for everyone
  if (daily) at = levels.length + (((daily.day % 30) + 30) % 30);

  /* the sheet: chapter pages and the contents */
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'sheetTitle');
  const sheetIn = document.createElement('div'); sheetIn.className = 'sheet-in'; sheet.appendChild(sheetIn); document.body.appendChild(sheet);
  const h = (tag, attrs, ...kids) => { const n = document.createElement(tag); Object.entries(attrs || {}).forEach(([a, v]) => { if (a === 'class') n.className = v; else if (a === 'text') n.textContent = v; else n.setAttribute(a, v); }); kids.forEach((c) => c && n.append(c)); return n; };
  let opener = null;
  function openSheet(...kids) { opener = document.activeElement; sheetIn.replaceChildren(...kids.filter(Boolean)); sheet.classList.add('is-on'); sheetIn.scrollTop = 0; const f = sheetIn.querySelector('.is-here, .go'); if (f) f.focus(); }
  function closeSheet() { sheet.classList.remove('is-on'); if (opener && opener.focus) opener.focus(); }
  sheet.addEventListener('click', (e) => { if (e.target === sheet && !sheet.dataset.hold) closeSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('is-on') && !sheet.dataset.hold) closeSheet(); });
  const goBtn = (text, fn, quiet) => { const b = h('button', { class: 'go' + (quiet ? ' quiet' : ''), type: 'button', text }); b.addEventListener('click', fn); return b; };

  const later = (fn, ms) => { const g = gen; setTimeout(() => { if (g === gen) fn(); }, ms); };

  /* unlimited boards: after the book ends, opt.endless(k) makes board k, for ever */
  const endless = opt.endless ? (k) => Object.assign({ ci: chapters.length - 1, li: -1, more: k }, opt.endless(k)) : null;
  const levelAt = (n) => (n < levels.length ? levels[n] : endless(n - levels.length));
  function build(n) {
    gen++; at = n; busy = false; if (!daily) toy.store.set('at', at);
    if (daily) seedRandom(daily.day * 7919 + 104729);
    const L = levelAt(n), C = chapters[L.ci];
    if (daily) { L.name = 'Daily board'; }
    toy.clear(); toy.setPalette(L.pal || C.pal);
    toy.setTitle(L.name); toy.setHint(L.line);
    toy.setStatus(daily ? 'Daily · ' + daily.label : L.more != null ? 'Endless · board ' + (L.more + 1) : (n + 1) + ' of ' + levels.length + (chapters.length > 1 ? ' · ' + C.name : ''));
    toy.setPips(0, 0);
    cur = opt.setup(L, { n, level: L, chapter: C, later, win, busy: () => busy }) || {};
    toy.fit();
  }
  function win() {
    if (busy) return; busy = true;
    if (!daily) { best = Math.max(best, at + 1); toy.store.set('best', best); }
    toy.sound.play('chime'); toy.items.forEach((it, i) => later(() => toy.burst(it, 2), i * 20));
    const L = levelAt(at), last = L.li === chapters[L.ci].levels.length - 1;
    later(() => { if (daily) dailyCard(); else if (last) chapterCard(L.ci); else build(at + 1); }, toy.still ? 900 : 1400);
  }
  ['press', 'grab', 'move', 'drop', 'alldown'].forEach((name) => toy.on(name, (...a) => { if (!busy && cur[name]) cur[name](...a); }));

  function chapterCard(ci) {
    const C = chapters[ci], next = chapters[ci + 1];
    sheet.dataset.hold = '1'; sheetIn.style.setProperty('--c', (next || C).color);
    const done = () => { delete sheet.dataset.hold; closeSheet(); };
    openSheet(
      h('p', { class: 'kick', text: next ? 'End of chapter ' + (ci + 1) + ' of ' + chapters.length : 'The end' }),
      h('h2', { id: 'sheetTitle', text: next ? C.name + ', done.' : (opt.endTitle || 'All ' + levels.length + '.') }),
      h('p', { text: C.after }),
      next ? h('p', { text: 'Next: ' + next.name + '. ' + next.rule }) : null,
      next ? goBtn('Keep going', () => { done(); build(at + 1); }) : goBtn('Start again from the first', () => { done(); build(0); }, !!endless),
      !next && endless ? goBtn('Keep going: endless boards', () => { done(); build(levels.length); }) : null,
      next ? null : goBtn('Read the contents', () => { done(); build(at); contents(); }, true)
    );
  }
  function dailyCard() {
    let rec = {}; try { rec = JSON.parse(localStorage.getItem('pc-press-daily') || '{}'); } catch (e) { /* */ }
    if (rec.last !== daily.key) { const y = new Date(); y.setDate(y.getDate() - 1); const yk = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0'); rec = { last: daily.key, streak: rec.last === yk ? (rec.streak || 0) + 1 : 1, total: (rec.total || 0) + 1 }; try { localStorage.setItem('pc-press-daily', JSON.stringify(rec)); } catch (e) { /* */ } }
    const next = dailySet(daily.day + 1), text = 'Press daily · ' + daily.label + ' · ' + (opt.title || 'Press') + ' · day ' + rec.streak;
    sheet.dataset.hold = '1'; sheetIn.style.setProperty('--c', chapters[0].color);
    const done = () => { delete sheet.dataset.hold; closeSheet(); };
    openSheet(
      h('p', { class: 'kick', text: 'Daily board · ' + daily.label }),
      h('h2', { id: 'sheetTitle', text: 'Done for today.' }),
      h('p', { text: rec.streak > 1 ? rec.streak + ' days in a row. ' + rec.total + ' daily boards in all.' : 'That is day one. Everybody who played today got this same board.' }),
      h('p', { text: 'Tomorrow it is ' + next.label + '.' }),
      goBtn('Share today', () => { const url = location.origin + '/toys/press/daily/'; if (navigator.share) navigator.share({ title: 'Press daily', text, url }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url).then(() => toy.say('Copied')); }),
      goBtn('Play the whole set', () => { done(); location.href = location.pathname; }, true),
      goBtn('All sets', () => { location.href = '/toys/press/sets/'; }, true)
    );
  }
  function contents() {
    sheetIn.style.setProperty('--c', chapters[levels[at].ci].color);
    const box = h('div', { class: 'toc' }, h('p', { class: 'kick', text: best + ' of ' + levels.length + ' done' }), h('h2', { id: 'sheetTitle', text: opt.title || 'Contents' }));
    let n = 0;
    chapters.forEach((C, ci) => {
      if (chapters.length > 1) box.append(h('h3', { text: (ci + 1) + '. ' + C.name }, h('small', { text: C.rule })));
      const ol = h('ol');
      C.levels.forEach((l) => {
        const k = n++, open = k <= best;
        const b = h('button', { type: 'button', class: k === at ? 'is-here' : '' }, h('i', { text: String(k + 1).padStart(2, '0') }), h('b', { text: open ? l.name : 'Not yet' }), h('span', { text: k < best ? l.line : open ? 'Up next.' : '' }));
        b.disabled = !open; b.addEventListener('click', () => { closeSheet(); build(k); });
        ol.append(h('li', null, b));
      });
      box.append(ol);
    });
    if (endless && best >= levels.length) { const b = goBtn('Endless boards' + (at >= levels.length ? ' · you are on ' + (at - levels.length + 1) : ''), () => { closeSheet(); build(Math.max(at, levels.length)); }); box.append(b); }
    const more = h('div', { class: 'more' });
    more.append(h('a', { href: '/toys/press/daily/', text: 'Today’s daily' }), h('a', { href: '/toys/press/sets/', text: 'All sets' }));
    (opt.links || PRESS_LINKS).forEach((l) => { if (l.id !== toy.id) more.append(h('a', { href: l.href, text: l.label })); });
    box.append(more);
    openSheet(box, goBtn('Close', closeSheet, true));
  }
  toy.tool('Contents', '☰', contents);

  if (q.has('test')) window.__book = { count: levels.length, at: () => at, auto: () => cur.auto && cur.auto(), sheetOn: () => sheet.classList.contains('is-on'), next: () => sheet.querySelector('.go').click(), title: () => (sheet.querySelector('h2') || {}).textContent };
  return { levels, start() { build(at); toy.ready(); }, build, contents, get at() { return at; } };
}
