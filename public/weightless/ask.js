/* One question at a time, pointcast.xyz/icebreakers/. The page works without this: every card is a link to its film.
 * Names go into the link and nowhere else. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id), ASKS = JSON.parse($('asks').textContent), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NAME_MAX = 24, SITE = 'https://pointcast.xyz';
const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();
const slug = (name) => encodeURIComponent(name.trim().replace(/ /g, '_')), who = () => cleanName($('name').value).trim(), by = () => cleanName($('from').value).trim();
const small = Object.fromEntries([...document.querySelectorAll('ul .card')].map((a) => [a.dataset.id, a])), all = Object.keys(ASKS), big = $('big'), card = big.querySelector('.card');
let id = card.dataset.id, waiting = [], busy = false;
const pathOf = (key) => { const q = new URLSearchParams(who() ? { say: key } : {}); if (by()) q.set('from', by()); return (who() ? `/for/${slug(who())}` : `/icebreakers/${ASKS[key].slug}`) + (q.size ? `?${q}` : ''); };
function show() {
  const url = SITE + pathOf(id), title = who() ? `${ASKS[id].title.replace(/[?.]$/, '')}, ${who()}${ASKS[id].title.at(-1)}` : ASKS[id].title;
  $('text').href = `sms:?&body=${encodeURIComponent(url)}`; $('post').href = `https://x.com/intent/post?${new URLSearchParams({ url })}`; $('post').setAttribute('aria-label', `post it: ${title}`); $('text').setAttribute('aria-label', `text it: ${title}`);
  $('watch').href = pathOf(id); card.href = pathOf(id); card.querySelector('.when').textContent = title; $('clip').hidden = !ASKS[id].clip; $('clip').href = `/weightless/clips/${ASKS[id].slug}.mp4`; $('clip').download = `${ASKS[id].slug}.mp4`; $('clip').textContent = 'save the video'; clip = null; $('told').textContent = ''; $('today').style.visibility = id === $('today').dataset.id ? '' : 'hidden';
  for (const [key, a] of Object.entries(small)) a.href = pathOf(key);
}
/* the big card borrows its face from the small one */
function turn(next) {
  if (busy || next === id && next === card.dataset.id) return; id = next; const from = small[id], face = () => { card.dataset.id = id; card.className = from.className; card.style.cssText = from.style.cssText; card.replaceChildren(...[...from.children].map((el) => el.cloneNode(true))); show(); };
  if (calm) return face(); busy = true; big.classList.add('out');
  setTimeout(() => { big.classList.replace('out', 'in'); face(); requestAnimationFrame(() => requestAnimationFrame(() => { big.classList.remove('in'); busy = false; })); }, 210);
}
/* shuffled, and nothing comes round again until everything has */
function another() { if (busy) return; if (!waiting.length) { waiting = all.filter((k) => k !== id); for (let i = waiting.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [waiting[i], waiting[j]] = [waiting[j], waiting[i]]; } } turn(waiting.pop()); }
$('next').addEventListener('click', another);
let x0 = null, slid = false;
big.addEventListener('pointerdown', (e) => { x0 = e.clientX; slid = false; }); addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 46) { slid = true; another(); } x0 = null; }); addEventListener('pointercancel', () => { x0 = null; });
big.addEventListener('dragstart', (e) => e.preventDefault()); card.addEventListener('click', (e) => { if (slid) { e.preventDefault(); slid = false; } });
addEventListener('keydown', (e) => { if (e.target.matches('input')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') another(); });
for (const f of ['name', 'from']) $(f).addEventListener('input', show);
for (const [key, a] of Object.entries(small)) a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); waiting = waiting.filter((k) => k !== key); turn(key); big.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); });
/* phones have a share sheet, computers have a clipboard */
const phone = Boolean(navigator.share) && matchMedia('(pointer:coarse)').matches; if (phone) $('copy').textContent = 'other ways';
$('copy').addEventListener('click', async () => { const url = SITE + pathOf(id); if (phone) { try { await navigator.share({ title: ASKS[id].title, url }); $('told').textContent = 'sent.'; } catch (e) { if (e && e.name !== 'AbortError') $('told').textContent = url; } return; } try { await navigator.clipboard.writeText(url); $('told').textContent = 'link copied.'; } catch { $('told').textContent = url; } });
/* the video, as a file. A phone hands it straight to the share sheet, but only from a fresh tap, so it takes two: one to fetch it, one to send it */
let clip = null;
$('clip').addEventListener('click', async (e) => {
  if (!phone || !navigator.canShare) return; e.preventDefault(); const name = `${ASKS[id].slug}.mp4`;
  if (clip) { try { await navigator.share({ files: [clip] }); $('told').textContent = 'sent.'; } catch (x) { if (x && x.name !== 'AbortError') location.href = $('clip').href; } return; }
  $('clip').textContent = 'getting it'; const key = id; try { const blob = await (await fetch($('clip').href)).blob(), file = new File([blob], name, { type: 'video/mp4' }); if (key !== id) return; if (!navigator.canShare({ files: [file] })) { location.href = $('clip').href; return; } clip = file; $('clip').textContent = 'send the video'; } catch { $('clip').textContent = 'save the video'; $('told').textContent = "that didn't load. try again."; }
});
show(); // the first one is today's, the same for everybody
})();
