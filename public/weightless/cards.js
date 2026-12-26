/* The card rack and the box, pointcast.xyz/cards/. The pages work without this: every card is a link. This opens them like cards, and packs a box.
 * Names go into the link and nowhere else. */
(() => {
'use strict';
const $ = (id) => document.getElementById(id), cards = [...document.querySelectorAll('.card')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- a box somebody was sent: the cover swings open, then the film ---- */
if (document.body.classList.contains('box')) {
  for (const a of cards) a.addEventListener('click', (e) => { if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); a.classList.add('opening'); setTimeout(() => { location.href = a.href; }, 520); });
  addEventListener('pageshow', () => cards.forEach((a) => a.classList.remove('opening')));
  return;
}

/* ---- the rack ---- */
const SETS = JSON.parse($('sets').textContent), isJoker = (a) => a.closest('section').matches('[aria-labelledby=k-joker]'), all = [...cards.filter(isJoker), ...cards.filter((a) => !isJoker(a))].map((a) => a.dataset.id), NAME_MAX = 24;
const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();
const slug = (name) => encodeURIComponent(name.trim().replace(/ /g, '_')), who = () => cleanName($('name').value).trim(), by = () => cleanName($('from').value).trim();
let box = new Set();
/* a box that matches a ready-made one takes its short name. Otherwise the cards are listed in the order they sit on the rack, jokers first, since a joker says "open this one first" */
function key() { for (const [name, ids] of Object.entries(SETS)) if (ids.length === box.size && ids.every((id) => box.has(id))) return name; return all.filter((id) => box.has(id)).join('.'); }
function link() { const q = new URLSearchParams({ set: key() }); if (by()) q.set('from', by()); return `/cards/${slug(who() || 'you')}?${q}`; }
function show() {
  document.body.classList.toggle('picking', box.size > 0); $('bar').hidden = !box.size;
  for (const a of cards) a.setAttribute('aria-pressed', box.has(a.dataset.id));
  $('count').textContent = `${box.size} ${box.size === 1 ? 'card' : 'cards'}${who() ? ` for ${who()}` : ''}`; $('look').href = link();
  const k = key(); for (const el of document.querySelectorAll('input[name=set]')) el.checked = box.size > 0 && el.value === k;
}
for (const a of cards) {
  a.setAttribute('role', 'button'); a.setAttribute('aria-pressed', 'false'); a.setAttribute('aria-label', `${a.querySelector('.when').textContent}: ${a.parentElement.querySelector('.says').firstChild.textContent}`);
  const flip = (e) => { e.preventDefault(); const id = a.dataset.id; if (!box.delete(id)) box.add(id); show(); };
  a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; flip(e); }); a.addEventListener('keydown', (e) => { if (e.key === ' ') flip(e); });
}
for (const el of document.querySelectorAll('input[name=set]')) el.addEventListener('change', () => { box = new Set(SETS[el.value]); show(); });
for (const id of ['name', 'from']) $(id).addEventListener('input', show);
$('who').addEventListener('submit', (e) => { e.preventDefault(); document.activeElement?.blur(); });
$('send').addEventListener('click', async () => {
  if (!who()) { $('count').textContent = 'who is it for?'; $('name').focus(); $('name').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); return; }
  const url = new URL(link(), 'https://pointcast.xyz').href;
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: `a box of small films for ${who()}`, url }); $('count').textContent = 'sent.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); $('count').textContent = 'link copied.'; } catch { $('count').textContent = url; }
});
addEventListener('pageshow', show);
})();
