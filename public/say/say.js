/* what do i even say: pointcast.xyz/say/
 * The words are in the page. This puts a name in them, copies the one that's tapped, and looks through the list. It talks to nobody and keeps nothing. */
(() => {
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], T = document.body.dataset, told = $('#told');
document.body.classList.add('js');
for (const e of $$('.name,.tip,.find')) e.hidden = false;
const tell = (s) => { told.textContent = ''; setTimeout(() => { told.textContent = s; }, 60); };

/* The name goes in everywhere at once. Nobody's name is remembered. */
const box = $('#name'), who = $$('.who').map((e) => [e, e.textContent]);
const name = () => { const n = box.value.replace(/\s+/g, ' ').trim(); for (const [e, was] of who) { e.textContent = n || was; e.classList.toggle('known', !!n); e.dir = n ? 'auto' : ''; } };
if (box) { box.oninput = name; box.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) box.blur(); }; }

/* The parts with dots under them can be written over, right where they stand. */
for (const e of $$('.mine')) {
  const was = e.textContent; e.contentEditable = 'true'; e.spellcheck = false; e.setAttribute('role', 'textbox'); e.setAttribute('aria-label', was); e.enterKeyHint = 'done';
  e.onfocus = () => { const r = document.createRange(); r.selectNodeContents(e); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  e.onkeydown = (k) => { if (k.key === 'Enter' && !k.isComposing) { k.preventDefault(); e.blur(); } };
  e.onpaste = (k) => { k.preventDefault(); document.execCommand('insertText', false, (k.clipboardData?.getData('text/plain') ?? '').replace(/\s+/g, ' ').slice(0, 80)); };
  e.onblur = () => { const s = e.textContent.replace(/\s+/g, ' ').trim(); e.textContent = s || was; };
}

/* One tap copies the line, with the name in it. Then, where the phone can, it can go straight to somebody. */
const line = (p) => p.textContent.replace(/\s+/g, ' ').trim();
for (const li of $$('.lines li')) {
  const p = $('p', li), b = document.createElement('button'); b.type = 'button'; b.className = 'copy'; b.textContent = T.copy; li.prepend(b); let back;
  const label = () => b.setAttribute('aria-label', `${T.copy}: ${line(p)}`); label(); b.onfocus = label;
  const done = (ok) => {
    for (const other of $$('.lines li.done')) if (other !== li) { other.classList.remove('done'); $('.copy', other).textContent = T.copy; $('.note', other)?.remove(); $('.send', other)?.remove(); }
    $('.note', li)?.remove(); clearTimeout(back); li.classList.add('done');
    const bare = $$('.who:not(.known),.me', p).length > 0;
    if (ok) b.textContent = T.copied;
    if (!ok || bare) { const n = document.createElement('p'); n.className = 'note'; n.textContent = ok ? T.unnamed : T.byhand; li.append(n); }
    if (!ok) { const r = document.createRange(); r.selectNodeContents(p); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    tell(ok ? (bare ? T.unnamed : T.copied) : T.byhand);
    if (navigator.share && !$('.send', li)) { const s = document.createElement('button'); s.type = 'button'; s.className = 'send'; s.textContent = T.send; s.onclick = () => navigator.share({ text: line(p) }).catch(() => {}); li.append(s); }
    if (ok) back = setTimeout(() => { b.textContent = T.copy; }, 4000);
  };
  const copy = async () => { document.activeElement?.blur?.(); try { await navigator.clipboard.writeText(line(p)); done(true); } catch { done(false); } };
  b.onclick = copy;
  p.onclick = (e) => { if (e.target.closest('.mine') || String(getSelection()).length) return; copy(); };
}

/* The front page: what happened? It looks through the titles and the ways people have of asking. */
const q = $('#q'); if (!q) return;
const clean = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/['’]/g, '').replace(/[^\p{L}\d]+/gu, ' ').trim(), notice = $('#notice'), es = document.documentElement.lang === 'es';
const SKIP = new Set('a an the to of and or in on at is it its im i my me you your we our for with that this what whats how do does did say said tell text send message someone somebody who when has have had was were be been just not dont cant so if about from he she they them his her their friend friends un una el la los las lo le les de del y o en es se me mi mis tu tus su sus que como para por con cuando al ha han he hay ya no digo decir decirle mensaje mandar escribir alguien amiga amigo quien'.split(' '));
const items = $$('#moments li').map((li) => ({ li, id: $('a', li).pathname.split('/').at(-2), hay: ` ${clean(`${$('a', li).textContent} ${li.closest('section').querySelector('h2').textContent}`)} `, more: ` ${clean(li.dataset.find)} ` }));
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1 || a.length < 5) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++d > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } } return d + (a.length - i) + (b.length - j) <= 1; };
let heard, waiting, plain, loaded;
/* If somebody types that they, or somebody they love, may not be safe, the numbers come first. The two files that listen for it are the front door's, and they run right here on the phone. */
const load = () => { if (loaded) return; loaded = true; for (const x of ['care', 'hear']) { const s = document.createElement('script'); s.src = `/hi/${x}.js`; s.async = false; s.onload = () => { listen(); show(); }; document.body.append(s); } };
const listen = () => { clearTimeout(waiting); const x = q.value.trim(), enough = /\s/.test(x) || [...x].length > (/[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(x) ? 3 : 8); try { heard = enough ? window.HEAR?.(x) : null; } catch { heard = null; } };
const put = (e, s) => s.split(/([A-Z][a-z]{3,}(?: [A-Z][a-z]+)?(?=\s?[»”“"」』])|AYUDA)/).forEach((x, i) => { if (i % 2) { const a = document.createElement('span'); a.lang = x === 'AYUDA' ? 'es' : 'en'; a.textContent = x; x = a; } e.append(x); });
function numbers(r) {
  const here = es ? 'es' : 'en', on = r && !r.after; let L = r && (plain || r.lang) || here; const code = r ? (r.now ? '*' : on ? '!' : '+') + L : '';
  if ((notice.dataset.mode ?? '') === code) return; notice.dataset.mode = code; notice.replaceChildren(); if (!r) return;
  const says = (k) => [...$(`#${k}`).content.children].find((e) => e.lang === L)?.textContent || window.NOTICES?.[k]?.[L], kind = on ? 'aid' : 'gone'; if (!says(kind)) L = 'en';
  const [x, y, z, also, j] = says(kind).split('¦'), [tel, sms, web] = $('#calls').content.cloneNode(true).children;
  notice.lang = L; notice.dir = /^(ar|fa|he|ur)$/.test(L) ? 'rtl' : 'ltr'; tel.textContent = sms.textContent = ''; put(tel, y.replace('#', '988')); put(sms, z.replace('#', '988')); if (L === 'es') sms.href += '?&body=AYUDA'; web.textContent = j.replace('#', web.textContent);
  notice.append(x, tel, sms, also, web);
  if (on) { const a = document.createElement(r.now ? 'a' : 'small'); a.textContent = says('danger'); if (r.now) { a.href = 'tel:911'; notice.prepend(a); } else notice.append(a); }
  if (L !== 'en' && L !== here) { const a = document.createElement('button'); a.type = 'button'; a.lang = 'en'; a.textContent = 'in english'; a.onclick = () => { plain = 'en'; show(); notice.focus(); }; notice.append(a); }
}
function show() {
  let r; try { r = window.CARE?.(q.value); } catch { r = { lang: es ? 'es' : 'en' }; }
  if (!/\S/.test(q.value)) heard = plain = null;
  if (heard && (!r || r.after && !heard.after)) r = heard;
  numbers(r);
  const words = clean(q.value).split(' ').filter((w) => w.length > 1 && !SKIP.has(w)), all = clean(q.value).split(' ').filter(Boolean), use = words.length ? words : all.filter((w) => w.length > 2);
  let best = 0;
  for (const it of items) {
    it.n = 0;
    if (r && !r.after) it.n = it.id === 'low' || it.id === 'not-okay' ? 1 : 0;
    else for (const w of use) it.n += it.hay.includes(` ${w}`) ? 3 : it.more.includes(` ${w}`) ? 2 : `${it.hay}${it.more}`.split(' ').some((x) => near(w, x)) ? 1.5 : 0;
    best = Math.max(best, it.n);
  }
  const any = use.length > 0 || r;
  for (const it of items) it.li.hidden = !!any && (best ? it.n < Math.max(1.5, best * .6) && !(r && !r.after && it.n) : true);
  for (const s of $$('#moments section')) s.hidden = !$$('li', s).some((x) => !x.hidden);
  $('#none').hidden = !any || best > 0;
}
q.oninput = (e) => { load(); clearTimeout(waiting); if (!q.value.trim()) heard = null; waiting = setTimeout(() => { listen(); show(); const n = items.filter((i) => !i.li.hidden).length; if (q.value.trim() && !notice.dataset.mode) tell(n ? items.filter((i) => !i.li.hidden).slice(0, 3).map((i) => $('a', i.li).textContent).join('. ') : $('#none').textContent); }, 600); if (!e.isComposing) show(); };
q.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { load(); listen(); show(); q.blur(); } };
onpagehide = () => { q.value = ''; heard = plain = null; clearTimeout(waiting); };
if (q.value) { load(); listen(); show(); }
})();
