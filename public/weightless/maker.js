/* A video with any name on it, made on this phone: pointcast.xyz/clips/for/juniper?say=birthday
 * The film runs in a small frame nobody sees (reel.js). Every picture of it goes into a recorder (movie.js), with the tune, and what comes out is a file. */
import { canFilm, film } from './movie.js';

const $ = (id) => document.getElementById(id), body = document.body, { for: name, film: path, file: called } = body.dataset;
const phone = Boolean(navigator.canShare && navigator.share) && matchMedia('(pointer:coarse)').matches;
if ($('to')) for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { const pic = $('next').querySelector('img'); if (pic) pic.hidden = true; });
if (name) make().catch(sorry);

function sorry(e) { if (e) console.error(e); $('give').hidden = true; $('told').textContent = 'this one couldn’t make the video. the link plays the same film, name and all.'; $('so-far').style.width = '0'; }
async function make() {
  const give = $('give'), told = $('told'), see = $('see'), small = see.getContext('2d', { alpha: false }), box = document.createElement('div'), stage = document.createElement('iframe'); box.className = 'stage'; stage.width = 540; stage.height = 675; stage.tabIndex = -1; stage.title = ''; box.setAttribute('aria-hidden', 'true');
  const there = new Promise((ok, no) => { stage.onload = ok; stage.onerror = no; }); stage.src = `${path}${path.includes('?') ? '&' : '?'}reel`; box.append(stage); body.append(box); await there;
  const reel = stage.contentWindow.REEL, it = await reel.open('pointcast.xyz/cards'), { width, height, fps } = reel, can = await canFilm({ width, height, fps, sound: Boolean(it.music) });
  const first = document.createElement('canvas'); first.width = 864; first.height = 1080; it.peek(first.getContext('2d', { alpha: false }), first.width, first.height); small.drawImage(first, 0, 0, see.width, see.height); body.classList.add('drawn');
  if (!can.ok) { box.remove(); return sorry(); }
  /* the newest phones make it without being asked. Older ones have to play the tune to themselves while they work, and that takes a tap */
  const go = async () => {
    give.disabled = true; give.textContent = 'drawing it'; const made = film({
      width, height, fps, seconds: it.seconds, sound: it.music, bitrate: 4e6,
      draw(ctx, t, i) { it.take(ctx, width, height); if (i % 4 === 0) { small.drawImage(ctx.canvas, 0, 0, see.width, see.height); $('so-far').style.width = `${(i / it.total * 100).toFixed(1)}%`; } if (i % 30 === 0) told.textContent = `picture ${i + 1} of ${it.total}`; },
    }); const { blob } = await made; box.remove(); done(blob);
  };
  if (can.how === 'fast') return go(); give.disabled = false; give.textContent = 'make the video'; told.textContent = can.how === 'live' ? `it takes ${Math.round(it.seconds)} seconds. keep this page open.` : ''; give.addEventListener('click', () => go().catch(sorry), { once: true });
  function done(blob) {
    const file = new File([blob], called, { type: 'video/mp4' }), url = URL.createObjectURL(file), v = $('one'); v.poster = first.toDataURL('image/jpeg', .9); small.drawImage(first, 0, 0, see.width, see.height); v.addEventListener('loadedmetadata', () => body.classList.add('plays'), { once: true }); v.src = url; $('so-far').hidden = true; body.classList.add('filmed'); /* the picture stays up until the video can really play */ told.textContent = `done. ${Math.round(it.seconds)} seconds, ${(file.size / 1e6).toFixed(1)} mb. nothing was uploaded.`;
    const share = phone && navigator.canShare({ files: [file] }); give.disabled = false; give.textContent = share ? 'send it' : 'save it';
    give.addEventListener('click', async () => {
      if (!share) { const a = document.createElement('a'); a.href = url; a.download = called; body.append(a); a.click(); a.remove(); return; }
      try { await navigator.share({ files: [file] }); give.textContent = 'sent'; } catch (x) { if (x && x.name === 'NotAllowedError') give.textContent = 'tap again'; }
    });
  }
}
