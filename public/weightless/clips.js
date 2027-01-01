/* Videos to text somebody, pointcast.xyz/clips/. The page works without this: every picture is a link to its video, and "send it" is a download.
 * With it, a tap plays the video where it is, and on a phone "send it" hands the file straight to the share sheet. */
(() => {
'use strict';
const phone = Boolean(navigator.canShare && navigator.share) && matchMedia('(pointer:coarse)').matches, told = document.getElementById('told'), files = new Map(), say = phone ? 'send it' : 'save it';
let on = null;
function stop() { if (!on) return; const { a, v } = on; on = null; v.pause(); v.remove(); a.classList.remove('on', 'still'); }
for (const a of document.querySelectorAll('.clip')) a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault();
  if (on && on.a === a) { const { v } = on; if (v.paused) v.play(); else v.pause(); a.classList.toggle('still', v.paused); return; }
  stop(); const v = document.createElement('video'); v.playsInline = true; v.src = a.dataset.play; v.poster = a.querySelector('img').src; v.addEventListener('ended', stop); on = { a, v }; a.append(v); a.classList.add('on'); const p = v.play(); if (p) p.catch((x) => { if (on && on.v === v && x.name !== 'AbortError') location.href = a.href; });
});
/* a hundred and some is a lot to scroll through, so type a word: "dentist", "mom", "rain" */
const find = document.getElementById('find'), q = document.getElementById('q'), tiles = [...document.querySelectorAll('[data-find]')], shelves = [...document.querySelectorAll('.reel')].map((ul) => ul.closest('section'));
if (find) {
  find.hidden = false; find.addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });
  const whose = [...document.querySelectorAll('.whose button')], sift = () => {
    const theirs = whose.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.name, words = q.value.toLowerCase().replace(/['’]/g, ' ').split(/[^\p{L}\p{N}]+/u).filter(Boolean); let n = 0; stop();
    for (const li of tiles) { const has = li.dataset.find.split(' '), hit = words.length ? words.every((w) => has.some((h) => h.startsWith(w))) : !li.dataset.for || li.dataset.for === theirs; li.hidden = !hit; n += hit; }
    for (const s of shelves) s.hidden = !s.querySelector('li:not([hidden])'); document.body.classList.toggle('finding', words.length > 0);
    told.textContent = !words.length ? '' : n ? `${n} of ${tiles.length}` : 'nothing for that. try another word.';
  };
  q.addEventListener('input', sift); sift();
  for (const b of whose) b.addEventListener('click', () => { for (const o of whose) o.setAttribute('aria-pressed', o === b); sift(); });
}
/* Phones only open the share sheet for a fresh tap. If the video took too long to arrive, it asks for one more */
async function get(a) { const name = a.getAttribute('download'); if (!files.has(name)) files.set(name, new File([await (await fetch(a.href)).blob()], name, { type: 'video/mp4' })); return files.get(name); }
for (const a of document.querySelectorAll('.send')) {
  a.textContent = say; if (!phone) continue;
  a.addEventListener('click', async (e) => {
    e.preventDefault(); let file; told.textContent = ''; a.textContent = 'one sec';
    try { file = await get(a); } catch { a.textContent = say; told.textContent = "that didn't load. try again."; return; }
    if (!navigator.canShare({ files: [file] })) { a.textContent = say; location.href = a.href; return; }
    try { await navigator.share({ files: [file] }); a.textContent = 'sent'; } catch (x) { a.textContent = x && x.name === 'NotAllowedError' ? 'tap again' : say; }
  });
}
})();
