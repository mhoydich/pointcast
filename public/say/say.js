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
  // the first tap picks up the whole example, and Safari puts its caret down after that, so it's asked again on the click
  let fresh; const whole = () => { const r = document.createRange(); r.selectNodeContents(e); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  e.onfocus = () => { fresh = true; whole(); }; e.onclick = () => { if (fresh) { whole(); setTimeout(whole, 40); } fresh = false; };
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
const SKIP = new Set('a an the to of and or in on at is it its im i my me you your we our for with that this what whats how do does did say said tell text send message someone somebody who when has have had was were be been just not dont cant so if about from he she they them his her their friend friends un una el la los las lo le les de del y o en es se me mi mis tu tus su sus que como para por con cuando al ha han he hay ya no digo decir decirle mensaje mandar escribir alguien amiga amigo quien getting got gets get going gone really very quiero esta estan este muy'.split(' '));
const items = $$('#moments li').map((li) => ({ a: $('a', li), id: $('a', li).pathname.split('/').at(-2), hay: clean(`${$('a', li).textContent} ${li.closest('section').querySelector('h2').textContent}`).split(' '), more: clean(li.dataset.find).split(' ') })), found = $('#found'), moments = $('#moments');
/* the same word, or the start of it, or one slip of the thumb away */
const same = (w, x) => w === x || Math.min(w.length, x.length) > 3 && Math.abs(w.length - x.length) < 4 && (x.startsWith(w) || w.startsWith(x));
const slip = (a, b) => { if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const [x, y] = [a.slice(i), b.slice(i)]; return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2); };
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
  const all = clean(q.value).split(' ').filter(Boolean), some = all.filter((w) => w.length > 1 && !SKIP.has(w)), use = some.length ? some : all.filter((w) => w.length > 2), score = new Map(items.map((it) => [it.id, 0]));
  for (const w of new Set(use)) {
    const hits = items.map((it) => (it.hay.some((x) => same(w, x)) ? 3 : it.more.some((x) => same(w, x)) ? 2 : it.hay.some((x) => slip(w, x)) || it.more.some((x) => slip(w, x)) ? 1 : 0)), rare = Math.log(1 + items.length / hits.filter(Boolean).length);
    hits.forEach((n, i) => { if (n) score.set(items[i].id, score.get(items[i].id) + n * rare); });
  }
  const best = Math.max(...score.values()), lost = /\b(killed (him|her|them)sel|took (his|her|their) own|suicid|se quit[oó] la vida|se mat[oó]\b)/i.test(q.value);
  let list = items.filter((it) => score.get(it.id) > 0 && score.get(it.id) >= best * .5).sort((a, b) => score.get(b.id) - score.get(a.id)).slice(0, 7);
  const first = [...(lost ? ['died'] : []), ...(r && !r.after ? ['low', 'not-okay'] : [])];
  if (first.length) list = [...first.map((id) => items.find((it) => it.id === id)), ...(r && !r.after ? [] : list.filter((it) => !first.includes(it.id)))].slice(0, 7);
  const any = use.length > 0 || !!r; moments.hidden = any; found.hidden = !any || !list.length; $('#none').hidden = !any || list.length > 0;
  found.replaceChildren(...list.map((it) => { const li = document.createElement('li'); li.append(it.a.cloneNode(true)); return li; }));
}
q.oninput = (e) => { load(); clearTimeout(waiting); if (!q.value.trim()) heard = null; waiting = setTimeout(() => { listen(); show(); if (q.value.trim() && !notice.dataset.mode) tell($$('a', found).slice(0, 3).map((a) => a.textContent).join('. ') || $('#none').textContent); }, 600); if (!e.isComposing) show(); };
q.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { load(); listen(); show(); q.blur(); } };
onpagehide = () => { q.value = ''; heard = plain = null; clearTimeout(waiting); };
if (q.value) { load(); listen(); show(); }
})();
