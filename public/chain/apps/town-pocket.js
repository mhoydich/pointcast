// The pocket is an index of public editions. It never reads a wallet or a URL
// parameter, and only the existing /chain/start app can make a play key.
const SLOT = 'pointcast/town-pocket/editions/v1';
const root = document.querySelector('[data-pocket]');
const q = selector => root.querySelector(selector);
const action = name => q('[data-action="' + name + '"]');
const catalog = JSON.parse(root.dataset.catalog);
const dialog = q('dialog');
const rail = q('[data-rail]');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const edition = () => catalog[index];
const info = text => { q('[data-info]').textContent = text; };
let index = 0;
let durable = true;
let saved = readPocket();
let audio;
let checking = 0;

function readPocket() {
  try {
    const ids = JSON.parse(localStorage.getItem(SLOT) || '[]');
    return new Set(Array.isArray(ids) ? ids.filter(id => catalog.some(item => item.id === id)) : []);
  } catch {
    durable = false;
    return new Set();
  }
}

function reflect() {
  q('[data-count]').textContent = saved.size;
  const kept = saved.has(edition().id);
  action('keep').setAttribute('aria-pressed', String(kept));
  action('keep').querySelector('span').textContent = kept ? 'Kept' : 'Keep';
  q('[data-policy]').textContent = durable
    ? 'Bookmarks in this browser only. Clearing site data removes them. Download a print to keep a separate copy.'
    : 'Browser storage unavailable. These bookmarks last until you leave this page.';
}

function toggle(id) {
  if (durable) saved = readPocket();
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {
    localStorage.setItem(SLOT, JSON.stringify([...saved]));
    durable = true;
  } catch { durable = false; }
  reflect();
  info(saved.has(id)
    ? (durable ? 'Kept in My pocket on this browser.' : 'Kept for this page only. Storage unavailable.')
    : 'Removed from My pocket.');
}

function panel(name, title) {
  checking++;
  q('#pocket-heading').textContent = title;
  for (const item of dialog.querySelectorAll('[data-panel]')) item.hidden = item.dataset.panel !== name;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  action('close').focus({ preventScroll: true });
}

function pocket() {
  const list = q('[data-saved]');
  list.replaceChildren();
  for (const id of saved) {
    const i = catalog.findIndex(e => e.id === id);
    const item = catalog[i];
    const row = document.createElement('div');
    const visit = document.createElement('button');
    const thumb = new Image();
    thumb.alt = '';
    thumb.src = item.items[0].thumb;
    visit.append(thumb, item.title);
    visit.onclick = () => {
      dialog.close();
      select(i);
      q('#prints').scrollIntoView({block:'start'});
      q('#prints [data-action="receipt"]').focus({preventScroll:true});
    };
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + item.title);
    remove.onclick = () => { toggle(id); pocket(); };
    row.append(visit, remove);
    list.append(row);
  }
  q('[data-empty]').hidden = saved.size > 0;
  panel('pocket', 'My pocket');
}

function receipt() {
  const e = edition();
  q('[data-caption]').textContent = 'Nouns Money · ' + e.items.length + ' prints · CC0';
  q('[data-block]').textContent = '#' + e.block + ' ↗';
  q('[data-block]').href = '/chain/verify-a-block/#b=' + e.block;
  q('[data-digest]').textContent = e.sha256;
  q('[data-receipt]').href = e.receipt;
  q('[data-manifest]').href = e.manifest;
  q('[data-transaction]').href = '/chain/receipt/?hash=' + e.tx;
  q('[data-proof]').href = e.href;
  q('[data-check]').textContent = '';
  action('verify').disabled = false;
  panel('receipt', e.title);
}

async function verify() {
  const e = edition();
  const run = ++checking;
  const status = q('[data-check]');
  action('verify').disabled = true;
  status.textContent = 'Checking the file list and signed block…';
  const read = async url => {
    const response = await fetch(url, { credentials:'omit', redirect:'error', signal:AbortSignal.timeout(12000) });
    if (!response.ok) throw Error('unavailable');
    return response;
  };
  try {
    const [proof, bytes, hint] = await Promise.all([
      import('./collection-proof.js'),
      read(e.manifest).then(result => result.arrayBuffer()),
      read(e.receipt).then(result => result.json()),
    ]);
    await proof.readCollection(bytes, e.sha256);
    if (hint.stamp?.tx !== e.tx || hint.stamp?.height !== e.block) throw Error('receipt mismatch');
    const result = await proof.verifyStamp(bytes, hint);
    if (checking !== run) return;
    status.textContent = result.ok && result.stamp?.height === e.block && result.stamp?.txHash === e.tx
      ? 'File list matches its signed stamp in devnet block #' + e.block + '. Individual prints are checked separately.'
      : 'Unverified. ' + (result.reason || 'The signed block differs from this receipt.');
  } catch {
    if (checking === run) status.textContent = 'Unverified. The files may differ, or the network is unavailable. Try the poster wall for a second check.';
  } finally {
    if (checking === run) action('verify').disabled = false;
  }
}

// Render the local vector face only. No external artwork or wallet data.
async function exportPass() {
  const image = new Image();
  const e = edition();
  const source = q('.coast');
  const colors = getComputedStyle(source);
  const text = new XMLSerializer().serializeToString(source)
    .replace(/var\((--[a-z]+)\)/g, (_,key) => colors.getPropertyValue(key).trim());
  const url = URL.createObjectURL(new Blob([text], { type:'image/svg+xml' }));
  action('export').disabled = true;
  try {
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 980;
    canvas.getContext('2d').drawImage(image,0,0,1600,980);
    const png = await new Promise(resolve => canvas.toBlob(resolve,'image/png'));
    if (!png || !dialog.open || edition() !== e) throw Error('Cannot export');
    const link = document.createElement('a');
    link.download = 'PointCast-' + e.id + '-' + e.block + '.png';
    link.href = URL.createObjectURL(png);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  } catch {
    q('[data-check]').textContent = 'The pass image could not be saved here. You can still download the receipt below.';
  } finally {
    action('export').disabled = false;
    URL.revokeObjectURL(url);
  }
}

function print(item) {
  const img = q('[data-poster]');
  img.src = item.thumb;
  img.alt = item.alt;
  q('[data-download]').href = item.art;
  panel('print', item.title);
}

function arrows() {
  action('left').disabled = rail.scrollLeft <= 1;
  action('right').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
}

function select(i) {
  silence();
  index = (catalog.length + i) % catalog.length;
  const e = edition();
  q('[data-title]').textContent = e.title;
  q('[data-size]').textContent = e.items.length;
  q('.town-stack').dataset.palette = String(index % 6);
  q('[data-face-title]').textContent = e.title;
  q('[data-face-height]').textContent = 'BLOCK #' + e.block;
  q('[data-fingerprint]').querySelectorAll('rect').forEach((bar, n) => {
    const h = parseInt(e.sha256[n], 16) * 2.6;
    bar.setAttribute('y', String(414-h));
    bar.setAttribute('height', String(6+h));
  });
  q('.town-face').setAttribute('aria-label', 'Open ' + e.title + ' receipt');
  q('.town-pages').querySelectorAll('button').forEach((dot,n) => dot.setAttribute('aria-current', String(index === n)));
  rail.replaceChildren(...e.items.map(item => {
    const link = document.createElement('a');
    link.className = 'town-print';
    link.href = item.art;
    link.setAttribute('aria-label', item.title);
    link.setAttribute('aria-haspopup','dialog');
    const img = new Image(576,720);
    img.alt = item.alt;
    img.loading = 'lazy';
    img.src = item.thumb;
    link.append(img);
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      print(item);
    };
    return link;
  }));
  rail.scrollLeft = 0;
  arrows();
  reflect();
}

// Fold all 32 bytes into eight pentatonic notes. Keep it short and opt-in.
function silence() {
  if (audio) audio.close().catch(() => {});
  audio = null;
  action('sound').classList.remove('playing');
  action('sound').querySelector('span').textContent = 'Listen';
}
async function listen() {
  if (audio) { silence(); return; }
  try {
    const ctx = audio = new AudioContext();
    if (ctx.state === 'suspended') await ctx.resume();
    if (ctx !== audio) return;
    action('sound').classList.add('playing');
    action('sound').querySelector('span').textContent = 'Stop';
    const scale = [0,2,4,7,9,12,14,16,19,21];
    const t0 = ctx.currentTime + .04;
    const seed = edition().sha256;
    for (let n=0; n<8; n++) {
      const note = parseInt(seed.slice(8*n,8*n+8),16) % scale.length;
      const t = t0 + n*.235 + (n>3 ? .155 : 0);
      const osc = ctx.createOscillator(), volume = ctx.createGain();
      osc.frequency.value = 220 * 2 ** (scale[note]/12);
      volume.gain.setValueAtTime(0,t);
      volume.gain.linearRampToValueAtTime(.105,t+.012);
      volume.gain.exponentialRampToValueAtTime(.0001,t+1.12);
      osc.connect(volume).connect(ctx.destination);
      if (n===7) osc.onended = () => { if (audio === ctx) silence(); };
      osc.start(t);
      osc.stop(t+1.18);
    }
  } catch {
    silence();
    info('Sound is unavailable in this browser.');
  }
}

function turn(i) {
  select(i);
  info(edition().title + ' · ' + (index+1) + ' of ' + catalog.length);
  if (!reduced()) q('.town-face').animate?.([{transform:'translateY(-8px) rotate(-3deg)'},{}],{duration:300,easing:'ease-out'});
}
for (const dot of q('.town-pages').querySelectorAll('button')) dot.onclick = () => turn(Number(dot.dataset.index));
action('prev').onclick = () => turn(index-1);
action('next').onclick = () => turn(index+1);
action('sound').onclick = listen;
action('keep').onclick = () => toggle(edition().id);
action('pocket').onclick = pocket;
action('about').onclick = () => panel('about','How it works');
action('verify').onclick = verify;
action('export').onclick = exportPass;
action('close').onclick = () => dialog.close();
dialog.addEventListener('close',() => { checking++; });
for (const button of root.querySelectorAll('[data-action="receipt"]')) button.onclick = receipt;
for (const [name,direction] of [['left',-1],['right',1]]) {
  action(name).onclick = () => rail.scrollBy({left:direction*rail.clientWidth,behavior:reduced()?'instant':'smooth'});
}
rail.addEventListener('scroll', arrows, {passive:true});
window.addEventListener('resize',arrows);
window.addEventListener('pagehide',silence);
window.addEventListener('storage',ev => {
  if (ev.key !== SLOT && ev.key !== null) return;
  saved = readPocket();
  reflect();
  if (dialog.open && !q('[data-panel="pocket"]').hidden) pocket();
});
const face = q('.town-face');
let drag;
face.addEventListener('pointerdown',ev => {
  if (!ev.isPrimary) return;
  drag = ev.clientX;
  face.setPointerCapture(ev.pointerId);
});
face.addEventListener('pointercancel',() => { drag = undefined; });
face.addEventListener('pointerup',ev => {
  if (!ev.isPrimary) return;
  const delta = ev.clientX - drag;
  drag = undefined;
  if (Math.abs(delta) > 40) {
    face.addEventListener('click', stopAfterDrag, {once:true,capture:true});
    setTimeout(() => face.removeEventListener('click',stopAfterDrag,true),400);
    turn(index + (delta < 0 ? 1 : -1));
  }
});
function stopAfterDrag(ev) { ev.stopImmediatePropagation(); }
q('.town-carousel').addEventListener('keydown',ev => {
  if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
  if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
    ev.preventDefault();
    turn(index + (ev.key === 'ArrowLeft' ? -1 : 1));
  }
});
select(0);
