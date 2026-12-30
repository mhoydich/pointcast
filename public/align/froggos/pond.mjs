import { choices, sceneHash, elements, places, portraits, portraitURL, sky, moment, readFlowers } from './practice.mjs';
import { createPondSound } from './pond-sound.mjs';
import { portrait, paintFrog, lily, postcard } from './art.mjs';

const $ = id => document.getElementById(id);
const audio = createPondSound();
const storageKey = 'align.pond.flowers.v1';
const sheet = $('sheet');
const content = $('contents');
const scene = choices(location.hash);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const artLink = () => 'https://objkt.com/tokens/froggos/' + scene.frog;
const sceneURL = () => (location.protocol === 'file:' ? 'https://pointcast.xyz' : location.origin) + '/align/froggos/' + sceneHash(scene);
const el = () => elements[scene.element];
let stamp, portraitReady, flowers = [], sound = false, volumeTurn = 0, offline = false;
let started, elapsed = 0, paused = false, frame, previous, line = 0, hideToast, dialogTurn = 0;
// Keep write failures visible within this tab without reviving an old disk snapshot.
let unsaved = [];
function refreshFlowers() {
  let stored = [];
  try { stored = readFlowers(localStorage.getItem(storageKey)); } catch { /* Private tab. */ }
  flowers = [...unsaved, ...stored].slice(0,24);
}
refreshFlowers();

function toast(text) {
  clearTimeout(hideToast);
  $('toast').textContent = text;
  hideToast = setTimeout(() => $('toast').textContent = '', 3200);
}

function show(mode) {
  $('room').dataset.mode = mode;
  for (const id of ['home','session','honor','after']) $(id).hidden = mode !== id;
}
function openSheet(title, html) {
  if (!$('session').hidden && !paused) pause();
  ++dialogTurn;
  $('heading').textContent = title;
  content.innerHTML = html;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
$('close').onclick = () => sheet.close();
sheet.addEventListener('click', e => {
  if (e.target !== sheet) return;
  const r = sheet.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close();
});

function chooseFrog(id) {
  scene.frog = id;
  $('number').textContent = 'Froggo #' + id;
  const canvas = $('portrait');
  const ctx = canvas.getContext('2d');
  canvas.setAttribute('aria-label', 'Froggos #' + id + ' by lucas');
  stamp = null;
  ctx.clearRect(0,0,800,800);
  portraitReady = portrait(id).then(img => {
    if (scene.frog !== id) return;
    stamp = img;
    paintFrog(ctx,img,400,800,800);
    canvas.dataset.frog = id;
  }).catch(() => {
    if (scene.frog === id) toast('Portrait unavailable. Try another Froggo or reconnect.');
  });
}
function select(changes, initial = false) {
  const old = scene.frog;
  Object.assign(scene, changes);
  if (old !== scene.frog || !stamp) chooseFrog(scene.frog);
  $('place').textContent = sky(scene.place).name;
  $('location').setAttribute('aria-label','Choose place · ' + $('place').textContent);
  $('duration').value = scene.duration;
  $('length').textContent = $('duration').selectedOptions[0].text;
  if (changes.element) {
    for (const b of document.querySelectorAll('[data-element]')) {
      b.setAttribute('aria-pressed', String(scene.element === b.dataset.element));
    }
    $('aboutElement').textContent = el().cue;
    audio.setElement(scene.element);
  }
  if (!$('after').hidden) show('home');
  if (initial) return;
  try { history.replaceState(null,'',sceneHash(scene)); } catch { /* Restricted local file. */ }
  audio.note('drop');
}
function browse(step) {
  const i = portraits.indexOf(scene.frog);
  select({frog:portraits[(i + step + portraits.length) % portraits.length]});
}
$('previous').onclick = () => browse(-1);
$('next').onclick = () => browse(1);
$('gallery').onclick = () => {
  openSheet('Choose a Froggo', `<p>24 companions illustrated by <a href="https://officenoun.xyz/by/lucas/" target="_blank" rel="noopener">lucas ↗</a>. Switch as often as you like.</p><div class="gallery"></div>`);
  for (const id of portraits) {
    const b = document.createElement('button');
    b.innerHTML = '<img src="' + portraitURL(id) + '" alt="">#' + id;
    b.setAttribute('aria-pressed', String(id === scene.frog));
    b.onclick = () => { select({frog:id}); sheet.close(); };
    content.lastElementChild.append(b);
  }
};
for (const b of document.querySelectorAll('[data-element]')) {
  b.onclick = () => select({element:b.dataset.element});
}
$('duration').onchange = e => select({duration:Number(e.target.value)});
$('location').onclick = () => {
  openSheet('Choose a horizon', `<label for="anchor">Where would you like to sit?</label><select id="anchor"></select>
    <p id="reading" aria-live="polite"></p>
    <p>The bearing comes from Align’s solar model. The painted moon stays full. No GPS needed.</p>
    <div class="actions"><button class="main" id="setPlace">Sit here</button><a id="toHorizon" href="/align/#view=horizon">Silent Horizon ↗</a></div>`);
  const menu = $('anchor');
  for (const p of places) menu.add(new Option(p.name,p.id));
  menu.value = scene.place.id;
  const place = () => places[menu.selectedIndex];
  menu.onchange = () => {
    const s = sky(place());
    $('toHorizon').href = '/align/#at=' + place().lat + ',' + place().lon + '&view=horizon';
    $('reading').textContent = [s.label + ' ' + s.direction,s.moon,s.water].join(' · ');
  };
  menu.onchange();
  $('setPlace').onclick = () => {select({place:place()});sheet.close();};
};

function setSound(on) {
  sound = on;
  $('audio').setAttribute('aria-pressed', String(on));
  $('audio').querySelector('span').textContent = on ? 'Sound on' : 'Sound off';
}
function silence() {
  ++volumeTurn;
  audio.mute();
  setSound(false);
}
$('audio').onclick = async () => {
  if (sound) return silence();
  const ticket = ++volumeTurn;
  const ok = await audio.enable(scene.element);
  if (ticket !== volumeTurn) return;
  setSound(ok);
  if (ok) audio.note('align');
  else toast('The pond is silent. Check audio access and tap again.');
};

function clock(seconds) {
  return Math.floor(seconds/60) + ':' + String(Math.floor(seconds % 60)).padStart(2,'0');
}
function renderMoment() {
  const m = moment(scene, elapsed);
  if (m.stage === 'honor') { finish(); return; }
  if (m.cue !== previous) {
    previous = m.cue;
    $('cue').textContent = m.cue;
    if (m.stage === 'align') {
      const s = sky(scene.place);
      $('stage').textContent = 'Align · ' + s.name;
      $('prayer').textContent = s.label + ' · ' + s.direction + '. Feel the ground beneath you.';
      audio.note('align');
    } else {
      $('stage').textContent = 'Pray · ' + scene.element;
      $('prayer').textContent = el().prayer;
      if (m.phase === 0 || m.phase === 2) audio.note(m.phase ? 'out' : 'in');
    }
  }
  $('timer').textContent = scene.duration ? clock(m.remaining) : '∞  ' + clock(elapsed);
  $('count').textContent = m.count || '';
  $('progress').hidden = !scene.duration;
  if (scene.duration) $('progress').value = elapsed;
  if (!reduce.matches) $('glow').style.setProperty('--breath', .85 + m.expansion * .47);
}
function tick(now) {
  if (paused || $('session').hidden) return;
  elapsed = Math.max(0,(now - started) / 1000);
  renderMoment();
  if (!$('session').hidden) frame = requestAnimationFrame(tick);
}
function begin() {
  cancelAnimationFrame(frame);
  elapsed = 0;
  paused = false;
  previous = '';
  $('progress').max = scene.duration * 60 || 1;
  $('pause').textContent = 'Pause';
  show('session');
  started = performance.now();
  tick(started);
  $('pause').focus({preventScroll:true});
}
function pause() {
  if ($('session').hidden) return;
  paused = !paused;
  $('pause').textContent = paused ? 'Resume' : 'Pause';
  if (paused) {
    cancelAnimationFrame(frame);
    $('cue').textContent = 'Paused';
    $('count').textContent = '';
  } else {
    previous = '';
    started = performance.now() - elapsed * 1000;
    tick(performance.now());
  }
}
function finish() {
  cancelAnimationFrame(frame);
  show('honor');
  audio.note('finish');
  line = 0;
  $('question').textContent = el().honor;
  $('line').firstElementChild.textContent = el().lines[line];
  $('plant').focus({preventScroll:true});
}
function home() {
  cancelAnimationFrame(frame);
  show('home');
  $('begin').focus({preventScroll:true});
}
$('begin').onclick = $('again').onclick = begin;
$('pause').onclick = pause;
$('finish').onclick = finish;
$('exit').onclick = $('change').onclick = home;
$('line').onclick = () => {
  line = (line + 1) % el().lines.length;
  $('line').firstElementChild.textContent = el().lines[line];
  audio.note('drop');
};
$('line').title = 'Try another dedication';
function away() {
  if (!$('session').hidden && !paused) pause();
  silence();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) away(); });
window.addEventListener('pagehide',away);
window.addEventListener('hashchange',() => {
  if (sheet.open) sheet.close();
  home();
  select(choices(location.hash));
});

function blossoms(fresh = false) {
  $('badge').textContent = flowers.length || '';
  const positions = [[5,99,26],[94,94,21],[-8,89,15],[110,102,17],[14,87,13],[81,101,15]];
  $('flowers').replaceChildren();
  flowers.slice(0, positions.length).forEach((f,i) => {
    $('flowers').insertAdjacentHTML('afterbegin', lily(f.el));
    const bloom = $('flowers').firstElementChild;
    const [x,y,w] = positions[i];
    bloom.style.cssText = 'left:'+x+'%;top:'+y+'%;width:'+w+'%';
    if (i === 0 && fresh) bloom.classList.add('born');
  });
}
function complete(keep) {
  if ($('honor').hidden) return;
  let saved = false;
  if (keep) {
    refreshFlowers();
    const entry = {el:scene.element,frog:scene.frog,place:scene.place.id,line,when:Date.now()};
    flowers = [entry,...flowers].slice(0,24);
    try {
      localStorage.setItem(storageKey,JSON.stringify(flowers));
      unsaved = [];
      saved = true;
    } catch { unsaved = [entry,...unsaved].slice(0,24); }
    blossoms(true);
    audio.note('bloom');
  }
  show('after');
  $('goodbye').textContent = keep ? 'A lily afloat.' : 'A quiet moment.';
  $('result').textContent = keep ? el().lines[line] + (saved ? '' : ' Visible in this tab only.') : 'Stay for as long as you like.';
  $('again').focus({preventScroll:true});
}
$('skip').onclick = () => complete(false);
$('plant').onclick = () => complete(true);
$('garden').onclick = () => {
  refreshFlowers();
  blossoms();
  openSheet('My pond', flowers.length
    ? '<p>Your last 24 lilies stay on this device. Pick one to sit with that Froggo again.</p><div class="flowerList"></div><button class="quiet" id="clear">Clear my pond</button>'
    : '<p>After a sit, float a lily for someone. Your most recent 24 lilies will appear here, on this device only.</p><button class="main" id="first">Start a sit</button>');
  if (!flowers.length) {
    $('first').onclick = () => {sheet.close();begin();};
    return;
  }
  for (const f of flowers) {
    const b = document.createElement('button');
    const place = places.find(p => p.id === f.place);
    b.innerHTML = lily(f.el) + '<span>' + elements[f.el].lines[f.line] + '<small></small></span>';
    b.querySelector('small').textContent = '#' + f.frog + ' · ' + sky(place).name + ' · ' + new Date(f.when).toLocaleDateString();
    b.onclick = () => {sheet.close();home();select({place,element:f.el,frog:f.frog});};
    content.querySelector('.flowerList').append(b);
  }
  $('clear').onclick = () => {
    openSheet('Clear my pond?', '<p>This removes your lilies from this browser.</p><div class="actions"><button class="glass" id="cancel">Cancel</button><button class="main" id="confirm">Clear lilies</button></div>');
    $('cancel').onclick = () => sheet.close();
    $('confirm').onclick = () => {
      try { localStorage.removeItem(storageKey); } catch {
        if (!unsaved.length || flowers.length > unsaved.length) {
          sheet.close();
          toast('Could not clear device storage.');
          return;
        }
      }
      unsaved = [];
      flowers = [];
      blossoms();
      sheet.close();
    };
  };
};
function refreshGarden() {
  const before = JSON.stringify(flowers);
  refreshFlowers();
  if (JSON.stringify(flowers) === before) return;
  blossoms();
  if (sheet.open && ($('clear') || $('confirm') || $('first'))) sheet.close();
}
window.addEventListener('storage', e => {
  if (e.key === storageKey || e.key === null) refreshGarden();
});
window.addEventListener('pageshow', refreshGarden);

$('info').onclick = () => {
  openSheet('Still Pond', `<p><strong>Froggos × Align</strong> is an independent meditation room on PointCast. Sit as often as you like. Credits are unlimited. No account or wallet needed.</p>
    <p>Choose a place for your sun bearing. Each sit opens with six seconds to settle. Earth uses four equal beats, Water a longer exhale, Fire an even rhythm and Air your own pace. Use the words as a prayer or let them pass.</p>
    <p>Tap the pond for ripples. At the end, choose a dedication and float a lily, or leave the water still. This browser remembers the last 24 lilies, including the place, time, companion and chosen phrase. Clear them in My pond.</p>
    <p>Illustrations by <a href="https://officenoun.xyz/by/lucas/" target="_blank" rel="noopener">lucas</a> · <a href="${artLink()}" target="_blank" rel="noopener">Froggos #${scene.frog} ↗</a>. Original numbered portraits from the PointCast collection. AI-assisted pond landscape. No artist endorsement implied.</p>
    <p><a href="/align/">Open Align</a> · <a href="/align/#view=horizon">Silent Horizon</a> · <a href="/froggos/">More Froggos</a></p>
    <p id="availability">${offline ? 'Ready offline on this device.' : 'Open online first to load the offline collection.'}</p>`);
};

async function share() {
  openSheet('Send a quiet minute', `<div id="print"></div><p>Share this Froggo, element, duration and place. Your lilies stay private.</p>
    <input readonly id="url" aria-label="Link to this sit"><div class="actions"><button class="main" id="copy">Copy link</button><button class="glass" id="save" hidden>Save PNG</button></div>`);
  $('url').value = sceneURL();
  $('url').onclick = () => $('url').select();
  $('copy').onclick = async () => {
    const input = $('url'), button = $('copy');
    try { await navigator.clipboard.writeText(input.value); button.textContent='Copied'; }
    catch { input.focus();input.select();button.textContent='Link selected'; }
  };
  const turn = dialogTurn;
  try {
    await portraitReady;
    if (!stamp) return;
    const canvas = await postcard(scene,$('land'),stamp);
    if (dialogTurn !== turn || !sheet.open) return;
    $('print').append(canvas);
    $('save').hidden = false;
    $('save').onclick = () => {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'Still-Pond-' + scene.frog + '.png';
      a.click();
    };
  } catch { if (dialogTurn === turn) $('print').textContent='Postcard unavailable. You can still copy the link.'; }
}
$('share').onclick = $('card').onclick = share;

$('surface').onclick = e => {
  audio.note('drop');
  if (reduce.matches) return;
  const r = $('surface').getBoundingClientRect();
  const drop = document.createElement('i');
  drop.className = 'drop';
  drop.style.left = (e.clientX-r.left) + 'px';
  drop.style.top = (e.clientY-r.top) + 'px';
  $('surface').append(drop);
  setTimeout(() => drop.remove(),2000);
};
for (let i=0;i<21;i++) {
  const light = document.createElement('i');
  light.style.cssText = 'left:' + (4+(i*47)%92)+'%;top:'+(16+(i*31)%70)+'%;animation-delay:-'+(i*.83)+'s';
  $('lights').append(light);
}
select(scene, true);
blossoms();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  // An existing Align worker can respond to ready before its replacement activates.
  let prepared;
  function prepare(worker) {
    if (worker && worker !== prepared) {
      worker.postMessage('prepare-pond');
      prepared = worker;
    }
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => prepare(navigator.serviceWorker.controller));
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data !== 'pond-ready') return;
    offline = true;
    if ($('availability')) $('availability').textContent = 'Ready offline on this device.';
  });
  navigator.serviceWorker.register('/align/sw.js', {scope:'/align/'})
    .then(() => navigator.serviceWorker.ready)
    .then(r => prepare(r.active))
    .catch(() => { /* The practice also works with caching disabled. */ });
}
