/* What each small gift here needs on a phone: pointcast.xyz/hi/
 * Astra (GPT-6.3) went over the sparkler, the cookie and the toast line by line for iPhones on December 26, 2026, and this is that work in one file, so each of them gets every fix.
 * It loads before the page's own script, and it talks to nobody. */
const GIFT = (() => {
'use strict';
const $ = (s) => document.querySelector(s), now = () => performance.now() / 1000;

/* Links. What somebody wrote goes after the #, in letters no messaging app trips over and with its end marked, so a link that lost a piece on the way can be told from a whole one.
 * A period or a bracket stuck on by the sentence around it is taken off again. Links sent before December 26 still open. */
const STUCK = /[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u;
const seal = (p) => `v2_${p}_end`;
function payload(limit = 4096) {
  const raw = location.hash.slice(1); if (raw.length > limit) throw 0;
  const s = decodeURIComponent(raw).replace(STUCK, ''); if (!s.startsWith('v2_')) return s;
  if (!/^v2_[\w-]+_end$/.test(s)) throw 0; return s.slice(3, -4);
}
const write = (value) => seal(btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value)))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, ''));
function read() {
  const raw = location.hash.slice(1); if (raw.length > 4096) throw 0;
  if (!decodeURIComponent(raw).startsWith('v2_')) {
    let s = decodeURIComponent(raw); try { return JSON.parse(s); } catch { s = s.replace(/(\])[\s.,!?:;)}'"’”。，、…»›」』】）〉》،؛؟]+$/u, '$1'); }
    try { return JSON.parse(s); } catch { return JSON.parse(s.replace(/(\])[\s.,!?:;)\]}'"’”。，、…]+$/u, '$1')); }
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(payload().replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0))));
}

/* The share sheet, or the clipboard, or a box to copy it from by hand. The two buttons are there before the sheet opens, because in some apps' own
 * browsers it never does, and nothing says so. Closing the sheet never copies anything by itself. */
async function send(url, { info, box, shown, done }) {
  const button = (says, does) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = says; b.onclick = does; return b; };
  const byHand = () => {
    shown?.(); box.hidden = false; box.value = url; box.setAttribute('aria-label', 'the link. use copy, or press and hold'); box.focus(); box.select(); box.setSelectionRange(0, url.length); info.textContent = 'use copy or press and hold';
    if (done) info.append(' ', button('done', () => { box.hidden = true; info.textContent = ''; done(); }));
  };
  const show = button('show the link', byHand), here = () => show.parentNode === info;
  const copy = async () => { try { await navigator.clipboard.writeText(url); if (here()) info.replaceChildren('link copied ', show); } catch { if (here()) byHand(); } };
  box.hidden = true; info.replaceChildren(button('copy the link', copy), ' ', show);
  if (!navigator.share) return copy();
  try { await navigator.share({ url }); if (here()) info.replaceChildren(); } catch { /* they closed it, and the two buttons are still there */ }
}

/* One tap first. An iPhone won't start sound while a finger is still down, so the match gets struck, the cookie unwrapped, the glass picked up, and that tap is what wakes it. With a mouse there's no need. */
function gate({ art, listen, muted, hush, enter }) {
  const start = $('#startHere'), silent = $('#silentStart'), says = start.firstElementChild, caption = says.textContent, touch = matchMedia('(any-pointer:coarse)').matches; let ticket = 0;
  const still = (v) => art.forEach((e) => { e.inert = v; });
  function shut() { ticket++; start.hidden = silent.hidden = true; still(false); }
  const go = () => { shut(); enter(); };
  start.onclick = () => {
    if (muted()) return go();
    const id = ++ticket, ac = listen();
    const look = () => {
      if (ticket !== id) return; if (ac?.state === 'running') return go();
      start.classList.add('retry'); start.setAttribute('aria-label', 'try the sound again'); says.textContent = 'try the sound again'; silent.hidden = false;
    };
    try { const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, ac.sampleRate); s.connect(ac.destination); s.start(); ac.resume().then(() => { if (ac.state === 'running') look(); }).catch(look); } catch { look(); }
    setTimeout(look, 650);
  };
  silent.onclick = () => { if (!muted()) hush(); go(); };
  for (const key of ['touchend', 'pointerup', 'click', 'keydown']) document.addEventListener(key, (e) => { // from then on any tap or key can wake it again
    if (!start.hidden || !e.isTrusted || muted() || document.hidden || (e.target !== art[0] && e.target !== document.body) || (e.type === 'keydown' && !['Enter', ' ', 'ArrowLeft'].includes(e.key))) return; listen();
  }, { capture: true, passive: true });
  document.addEventListener('keydown', (e) => { if (!start.hidden && e.target === document.body && ['Enter', ' '].includes(e.key) && !e.repeat) { e.preventDefault(); start.click(); } });
  return {
    open(spoken) { if (!touch) { shut(); return false; } ticket++; start.classList.remove('retry'); says.textContent = caption; start.setAttribute('aria-label', spoken || caption); silent.hidden = true; start.hidden = false; still(true); return true; },
    shut, get up() { return !start.hidden; },
  };
}

/* Sound that was playing when a call came in, or when the phone went in a pocket, is let go. The next tap starts a new one. */
function close(ac) { if (ac) { ac.onstatechange = null; if (ac.state !== 'closed') ac.close().catch(() => {}); } }
let asked = false; /* only somebody who turns the sound on by hand hears it with the ringer off */
function loud(yes) { try { const s = navigator.audioSession; if (s && (yes || (asked && s.type === 'playback'))) s.type = yes ? 'playback' : 'auto'; } catch { /* most browsers don't have it */ } asked = yes; }

/* A tab that slept picks up where it was, instead of having finished without them */
function nap(stop, wake) {
  let away;
  const sleep = () => { if (away === undefined) { away = now(); stop(); } };
  const back = () => { if (document.hidden || away === undefined) return; const gap = now() - away; away = undefined; wake(gap); };
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : back())); addEventListener('pagehide', sleep); addEventListener('pageshow', back);
}

/* A box to write in stays above the keyboard */
function fit(dialog) {
  const place = () => {
    const v = window.visualViewport; if (!dialog.open || !v || v.scale > 1.05) return;
    dialog.style.setProperty('--vh', `${Math.max(96, v.height - 24)}px`); dialog.style.setProperty('--vt', `${v.offsetTop + Math.max(12, (v.height - dialog.offsetHeight) / 2)}px`);
    const a = document.activeElement; if (!dialog.contains(a) || a === dialog) return;
    const r = a.getBoundingClientRect(), b = dialog.getBoundingClientRect(); if (r.bottom > b.bottom) dialog.scrollTop += r.bottom - b.bottom + 8; else if (r.top < b.top) dialog.scrollTop -= b.top - r.top + 8;
  };
  for (const e of ['resize', 'scroll']) window.visualViewport?.addEventListener(e, place);
  dialog.addEventListener('focusin', () => requestAnimationFrame(place));
}

/* Letters as people see them, so a family of emoji doesn't come apart at the end of a line, and which way a message runs */
const cut = globalThis.Intl?.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
const joined = /(?:\r\n|\p{Regional_Indicator}{2}|.)[\p{M}\p{Emoji_Modifier}\u{e0020}-\u{e007f}]*(?:\u200d.[\p{M}\p{Emoji_Modifier}]*)*/gsu; // nearly the same, where there's no Segmenter
const letters = (s) => (cut ? Array.from(cut.segment(s), (p) => p.segment) : s.match(joined) || []);
const way = (s) => (/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(s.match(/\p{L}/u)?.[0] || '') ? 'rtl' : 'ltr');

/* Lines break between words, never inside one, and come out about even, so there's no last line with one word on it. When there's only room for so many lines,
 * each gets a little longer and the page draws it a little narrower. A word nobody could fit on a line is the only thing that's ever cut. */
function fold(text, width, most = 99) {
  const all = letters(text.trim().replace(/\s+/g, ' ')); let run = 0, long = 0;
  for (const x of all) { run = x === ' ' ? 0 : run + 1; long = Math.max(long, run); }
  if (long <= width * 1.5) width = Math.max(width, long);
  const rows = (n) => { const left = [...all], out = []; while (left.length) { const gap = left.lastIndexOf(' ', n); out.push(left.splice(0, left.length <= n ? left.length : gap > 0 ? gap + 1 : n).join('').trim()); } return out; };
  let lines = rows(width); while (lines.length > most) lines = rows(++width);
  for (let n = width - 1, next; n >= Math.max(1, long) && (next = rows(n)).length === lines.length; n--) lines = next;
  return lines;
}

/* Somebody who needs bigger letters taps the words and gets them as real text, in the size their phone is set to */
let page, opened = 0; // the click that follows the tap that opened it can land on it too, so for a moment it doesn't listen
function plain(d) { // iPhones before iOS 15.4 have no dialog, so it's a box that behaves like one
  if (d.showModal) return d;
  let back; d.hidden = true; d.style.display = 'none'; d.setAttribute('role', 'dialog');
  d.showModal = () => { back = document.activeElement; d.hidden = false; d.open = true; d.setAttribute('open', ''); d.style.cssText = 'display:block;position:fixed;z-index:1000'; d.querySelector('input,textarea,button')?.focus(); };
  d.close = () => { if (!d.open) return; d.hidden = true; d.open = false; d.removeAttribute('open'); d.style.display = 'none'; back?.focus(); d.dispatchEvent(new Event('close')); };
  return d;
}
document.querySelectorAll?.('dialog').forEach(plain);
function bigger(text) {
  if (!page) {
    page = document.createElement('dialog'); page.id = 'bigger'; page.setAttribute('aria-label', 'in large letters'); page.innerHTML = '<p dir="auto"></p><button type="button">close</button>'; document.body.append(page);
    const shut = () => { if (now() - opened > .4) page.close(); }; page.querySelector('button').onclick = shut; page.onclick = (e) => { if (e.target === page) shut(); };
  }
  plain(page).setAttribute('aria-describedby', 'giftWords'); page.querySelector('p').id = 'giftWords'; page.querySelector('p').textContent = text; page.showModal(); opened = now();
}
const reading = () => Boolean(document.querySelector('dialog[open]'));

return { seal, payload, write, read, send, gate, close, loud, nap, fit, letters, fold, way, bigger, reading };
})();
