/* What each small gift here needs on a phone: pointcast.xyz/hi/
 * Astra (GPT-6.3) went over the sparkler, the cookie and the toast line by line for iPhones on December 26, 2026, and this is that work in one file, so each of them gets every fix.
 * It loads before the page's own script, and it talks to nobody. */
const GIFT = (() => {
'use strict';
const $ = (s) => document.querySelector(s), now = () => performance.now() / 1000;

/* A link opened behind another tab, or inside some apps, can start before it has a size, and every drawing here begins by measuring. Start over as soon as it gets one. */
if (document.documentElement?.clientWidth === 0) addEventListener('resize', () => location.reload(), { once: true });

/* Most of the hundred have a Spanish page of their own. These don't, yet: they're the same in every language, or they ask for one themselves. */
window.AT = p => (/^(for|cards|clips|clips\/for|painted|midnights|newyear|everybody|icebreakers|sign|pass|answers)$/.test(p) ? '/' : '/es/') + p + '/';

/* The other language, for somebody whose phone speaks it, right under the way home: the page's head says where that one is. What's after the # comes along. */
{
  const other = document.querySelector('link[hreflang]'), spanish = other?.hreflang === 'en';
  if (other && /^es\b/i.test(navigator.language) !== spanish) addEventListener('DOMContentLoaded', () => {
    const home = $('#home'), at = home?.getBoundingClientRect(), a = document.createElement('a'); if (!at?.width || $('#lang')?.getClientRects().length) return; // some have a switch of their own
    a.id = $('#other') ? 'otherLanguage' : 'other'; a.lang = other.hreflang; a.textContent = spanish ? 'in english' : 'en español'; a.href = new URL(other.href).pathname; a.onclick = () => { a.href = a.pathname + location.hash; };
    const text = getComputedStyle(home), pad = parseFloat(text.paddingLeft) || 0;
    a.style.cssText = `position:absolute;z-index:3;left:${at.left + scrollX + pad}px;top:${at.top + at.height / 2 + scrollY + 4}px;padding:7px 0 11px;font:13px/18px Jost,system-ui;color:${text.color};background:none;border:0;text-decoration:underline;text-underline-offset:3px;opacity:.85;white-space:nowrap`;
    document.body.append(a);
    // when a page puts its header away for a while, this goes with it
    if (window.ResizeObserver) new ResizeObserver(() => { a.style.display = home.getClientRects().length ? '' : 'none'; }).observe(home.parentElement);
  });
}

/* Somebody may write on one of these pages that they aren't safe, or that somebody they love isn't. The front door listens for that on the phone itself, and the first time anybody types a sentence here the same two
 * listeners come along: nothing typed is sent or kept. If they hear something, one quiet line comes up under the box with somebody to call, unless the page has one up already, and it stays when the box goes.
 * It opens beside the page, so what they were writing is still there. They'll still miss things. */
{
  let ears, box, line;
  const timers = new Map(), far = /[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff]/, seen = (e) => Boolean(e?.getClientRects().length);
  const bring = () => (ears ??= ['care', 'hear'].reduce((p, f) => p.then(() => new Promise((ok) => { const s = document.createElement('script'); s.src = `/hi/${f}.js`; s.onload = s.onerror = ok; document.head.append(s); })), Promise.resolve()));
  const sure = (s) => { if (window.CARE?.(s)) return true; const h = window.HEAR?.(s); return Boolean(h && !h.after && (s.split(/\s+/).length > 3 || far.test(s) || /[\uac00-\ud7af]|scared|afraid|miedo/i.test(s))); };
  const put = () => {
    if (!box) return;
    if ([...document.querySelectorAll('a[href*="/awake/"]')].some((a) => a.parentNode !== line && seen(a)) || (seen(box) && !box.value.trim())) { line?.remove(); return; }
    if (!line) {
      const a = document.createElement('a'); line = document.createElement('p'); line.id = 'awakeLine'; line.setAttribute('role', 'status'); a.href = '/es/awake/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '¿no estás a salvo o la estás pasando mal? hay alguien despierto, a cualquier hora.';
      line.style.cssText = 'position:static;inset:auto;transform:none;float:none;grid-column:1/-1;flex:1 1 100%;width:auto;height:auto;min-height:0;max-width:100%;margin:4px 0 8px;padding:0;font:16px/1.35 Jost,system-ui;letter-spacing:0;text-transform:none;white-space:normal;background:none;border:0;box-shadow:none;opacity:1';
      a.style.cssText = 'position:static;inset:auto;transform:none;float:none;display:inline-block;width:auto;height:auto;min-width:0;max-width:100%;margin:0;padding:10px 0;color:inherit;background:none;border:0;box-shadow:none;font:inherit;text-decoration:underline;text-underline-offset:3px'; line.append(a);
    }
    let by = box.closest('label') || box; const only = (e) => [...e.parentElement.children].every((x) => x === line || x.tagName === e.tagName); // a row of boxes belongs to the page, which may count them: the line goes under the row
    while (!/^(FORM|DIALOG|MAIN|BODY)$/.test(by.parentElement?.tagName || 'BODY') && only(by)) by = by.parentElement;
    const home = seen(box) ? by.parentElement : document.querySelector('dialog[open]') || document.querySelector('main') || document.body;
    if (seen(box) ? by.nextSibling === line : seen(line)) return;
    line.style.color = getComputedStyle(home).color; if (seen(box)) by.after(line); else home.append(line);
  };
  const hear = async (b) => {
    clearTimeout(timers.get(b)); const s = b.value.trim(); let yes = false;
    if (/\s/.test(s) ? s.length > 7 : s.length > 5 && far.test(s)) { await bring(); try { yes = sure(s); } catch { /* the page goes on without them */ } }
    if (yes) { box = b; put(); } else if (box === b && seen(b)) { line?.remove(); box = null; }
  };
  const ours = (b) => b.matches?.('textarea,input[type=text],input:not([type])') && !b.readOnly && !document.querySelector('meta[http-equiv="Content-Security-Policy"]'); // the kettle lets nothing in, and listens for itself
  document.addEventListener?.('input', (e) => { const b = e.target; if (ours(b)) { clearTimeout(timers.get(b)); timers.set(b, setTimeout(hear, 700, b)); } }, true);
  document.addEventListener?.('focusout', (e) => { if (ours(e.target) && timers.has(e.target)) hear(e.target); }, true);
  const aside = (e) => { if (box) { if (e.type === 'submit' || e.target.closest?.('button')) line?.remove(); setTimeout(put, 500); } }; // out of the way while the page does what it was asked
  document.addEventListener?.('click', aside, true); document.addEventListener?.('submit', aside, true);
}

/* Links. What somebody wrote goes after the #, in letters no messaging app trips over and with its end marked, so a link that lost a piece on the way can be told from a whole one.
 * A period or a bracket stuck on by the sentence around it is taken off again. Links sent before December 26 still open. */
const STUCK = /[\s.,!?:;)\]}'"’”。，、…»›」』】）〉》،؛؟]+$/u;
const seal = (p) => `v2_${p}_end`;
function unwrap(limit){
  let s=location.hash.slice(1)
  if(s.length>limit)throw 0
  for(let i=0;i<2;i++){
    if(i&&!/^(?:%5b|%7b|%22|%76|v%|v2[%_])/i.test(s))break
    try{s=decodeURIComponent(s)}catch(e){if(!/^\s*\[/.test(s))throw e;break}
  }
  if(/^v2_/i.test(s)&&!s.startsWith('v2_'))throw 0
  return s.replace(/(_end|\])[?&](?:utm_\w+|fbclid|gclid|igsh|igshid|twclid)=[\w.%+&=-]*[)\].,!?]*$/,'$1')
}
function payload(limit=4096){
  const s=unwrap(limit).replace(STUCK,'')
  if(!s.startsWith('v2_'))return s
  if (!/^v2_[\w-]+_end$/.test(s)) throw 0; return s.slice(3, -4);
}
const write = (value) => seal(btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/, ''));
function read() {
  const s=unwrap(4096)
  if(!s.startsWith('v2_')){
    try{return JSON.parse(s)}catch(e){
      const m=s.match(STUCK)
      if(m&&/^\s*\[/.test(s))for(let i=m.index;i<s.length;i++)
        if(s[i]==']')try{return JSON.parse(s.slice(0,i+1))}catch{}
      throw e
    }
  }
  const p=payload().replace(/-/g,'+').replace(/_/g,'/'),b=atob(p)
  if(btoa(b).replace(/=+$/,'')!==p)throw 0
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(b,c=>c.charCodeAt(0))))
}

/* The share sheet, or the clipboard, or a box to copy it from by hand. The two buttons are there before the sheet opens, because in some apps' own
 * browsers it never does, and nothing says so. Closing the sheet never copies anything by itself. */
async function send(url, { info, box, shown, done }) {
  const button = (says, does) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = says; b.onclick = does; return b; };
  const byHand = () => {
    shown?.(); box.hidden = false; box.value = url; box.setAttribute('aria-label', 'el enlace. cópialo o mantén presionado'); box.focus(); box.select(); box.setSelectionRange(0, url.length); info.textContent = 'cópialo o mantén presionado';
    if (done) info.append(' ', button('listo', () => { box.hidden = true; info.textContent = ''; done(); }));
  };
  const show = button('ver el enlace', byHand), here = () => show.parentNode === info;
  const put=(...a)=>{info.textContent='';info.append(...a);info.scrollIntoView?.({block:'nearest'})}
  const copy=async()=>{
    try{await navigator.clipboard.writeText(url);if(here())put('enlace copiado ',show)}
    catch{if(here())byHand()}
  }
  box.hidden=true;put(button('copiar el enlace',copy),' ',show)
  try { if(!navigator.share)return copy(); await navigator.share({url}) } catch {}
}

/* One tap first. An iPhone won't start sound while a finger is still down, so the match gets struck, the cookie unwrapped, the glass picked up, and that tap is what wakes it. With a mouse there's no need. */
function gate({ art, listen:audio, muted, hush, enter }) {
  const listen=()=>{try{return audio()}catch{}}
  const start = $('#startHere'), silent = $('#silentStart'), says = start.firstElementChild, caption = says.textContent, touch = matchMedia('(any-pointer:coarse)').matches; let ticket = 0;
  const still = (v) => art.forEach((e) => { e.inert = v; });
  function shut() { ticket++; start.hidden = silent.hidden = true; still(false); }
  const go = () => { shut(); enter(); };
  start.onclick = () => {
    if (muted()) return go();
    const id = ++ticket, ac = listen();
    const look = () => {
      if (ticket !== id) return; if (ac?.state === 'running') return go();
      start.classList.add('retry'); start.setAttribute('aria-label', 'prueba el sonido otra vez'); says.textContent = 'prueba el sonido otra vez'; silent.hidden = false;
    };
    try { const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, ac.sampleRate); s.connect(ac.destination); s.start(); ac.resume().then(() => { if (ac.state === 'running') look(); }).catch(look); } catch { look(); }
    setTimeout(look, 650);
  };
  silent.onclick = () => { if (!muted()) hush(); go(); };
  for (const key of ['touchend', 'pointerup', 'click', 'keydown']) document.addEventListener(key, (e) => { // from then on any tap or key can wake it again
    if (!start.hidden || !e.isTrusted || muted() || document.hidden || (!Array.from(art).includes(e.target) && e.target !== document.body) || (e.type === 'keydown' && !['Enter', ' ', 'ArrowLeft'].includes(e.key))) return; listen();
  }, { capture: true, passive: true });
  document.addEventListener('keydown', (e) => { if (!start.hidden && e.target === document.body && ['Enter', ' '].includes(e.key) && !e.repeat) { e.preventDefault(); start.click(); } });
  return {
    open(spoken) { if (!touch) { shut(); return false; } ticket++; start.classList.remove('retry'); says.textContent = caption; start.setAttribute('aria-label', spoken || caption); silent.hidden = true; start.hidden = false; still(true); return true; },
    shut, get up() { return !start.hidden; },
  };
}

/* Sound that was playing when a call came in, or when the phone went in a pocket, is let go. The next tap starts a new one. */
function close(ac) { if (ac) { ac.onstatechange = null; if (ac.state !== 'closed') try{ac.close()?.catch(()=>{})}catch{} } }
let asked = false; /* only somebody who turns the sound on by hand hears it with the ringer off */
function loud(yes) { try { const s = navigator.audioSession; if (s && (yes || (asked && s.type === 'playback'))) s.type = yes ? 'playback' : 'auto'; } catch { /* most browsers don't have it */ } asked = yes; }

/* A tab that slept picks up where it was, instead of having finished without them */
function nap(stop, wake) {
  let away;
  const sleep = () => { if (away === undefined) { away = now(); stop(); } };
  const back = () => { if (document.hidden || away === undefined) return; const gap = now() - away; away = undefined; wake(gap); };
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : back())); addEventListener('pagehide', sleep); addEventListener('pageshow', back);
  if(document.hidden)queueMicrotask(()=>{if(document.hidden)sleep()})
}

/* A box to write in stays above the keyboard */
function fit(dialog) {
  const place = () => {
    const v = window.visualViewport; if (!dialog.open || !v || v.scale > 1.05) return;
    dialog.style.setProperty('--vh', `${Math.max(96, v.height - 24)}px`); dialog.style.setProperty('--vt', `${v.offsetTop + Math.max(12, (v.height - dialog.offsetHeight) / 2)}px`);
    const a = document.activeElement; if (!dialog.contains(a) || a === dialog) return;
    const r = a.getBoundingClientRect(), b = dialog.getBoundingClientRect(); if(r.height>b.height-16&&r.top<b.bottom&&r.bottom>b.top)return; if (r.bottom > b.bottom) dialog.scrollTop += r.bottom - b.bottom + 8; else if (r.top < b.top) dialog.scrollTop -= b.top - r.top + 8;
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
const recent=new Map()
function fold(text,width,most=99){
  const size=x=>Math.max(1,Math.floor(x)||1),key=[width,most,text].join('|')
  if(!recent.has(key)){
    if(recent.size>=8)recent.delete(recent.keys().next().value)
    recent.set(key,layout(text,size(width),size(most)))
  }
  return recent.get(key).slice()
}
function layout(text,width,most){
  const all = letters(text.trim().replace(/\s+/g, ' ')); let run = 0, long = 0;
  for (const x of all) { run = x === ' ' ? 0 : run + 1; long = Math.max(long, run); }
  const rows=n=>{
    let a=[],i=0
    while(i<all.length){
      let j=Math.min(i+n,all.length),k=j
      if(j<all.length)while(k>i&&all[k]!=' ')k--
      if(k>i)j=k
      a.push(all.slice(i,j).join(''))
      i=j+(all[j]==' '?1:0)
    }
    return a
  }
  let lo=long<=width*1.5?long:width,hi=all.length
  width=Math.max(lo,width)
  most=Math.min(most,rows(width).length)
  while(lo<hi){
    let n=Math.floor((lo+hi)/2)
    if(rows(n).length>most)lo=n+1
    else hi=n
  }
  let a=rows(long<=1.5*lo?Math.max(long,lo):lo)
  if(long<=1.5*lo)for(let i=a.length-1;i>0;i--){
    let s=a[i-1],k=s.lastIndexOf(' ')
    if(k>0&&letters(s.slice(0,k)).length>letters(a[i]).length){
      a[i]=s.slice(k+1)+' '+a[i];a[i-1]=s.slice(0,k)
    }
  }
  return a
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
    page = document.createElement('dialog'); page.id = 'bigger'; page.setAttribute('aria-label', 'en letra grande'); page.innerHTML = '<p dir="auto"></p><button type="button">cerrar</button>'; document.body.append(page);
    const shut = () => { if (now() - opened > .4) page.close(); }; page.querySelector('button').onclick = shut; page.onclick = (e) => { if (e.target === page) shut(); };
  }
  plain(page).setAttribute('aria-describedby', 'giftWords'); page.querySelector('p').id = 'giftWords'; page.querySelector('p').textContent = text; page.querySelector('p').tabIndex=-1; if(!page.open)page.showModal(); page.scrollTop=0; opened=now();
}
const reading = () => Boolean(document.querySelector('dialog[open]'));

return { seal, payload, write, read, send, gate, close, loud, nap, fit, letters, fold, way, bigger, reading };
})();
