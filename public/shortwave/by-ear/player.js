const sounds = [
  {
    choices: ['A batting cage', 'A pickleball rally', 'Skateboard wheels'],
    answer: 1, place: 'Recreation Park',
    clue: 'Hollow pops trade places. There is air between the first few, then several come almost on top of each other.',
    note: 'Follow the gaps between paddle hits. As the exchange gets quicker, the gaps shrink. Listen for that change at the Recreation Park courts.',
    photo: 'place-1.webp', alt: 'The tree-lined entrance at Recreation Park in El Segundo.',
    placeUrl: 'https://www.elsegundorecparks.gov/Home/Components/FacilityDirectory/FacilityDirectory/1505/',
    recording: 'PickleBall.m4a', recordist: 'fkunze', origin: 'Two outdoor courts in Minnesota', start: '1:05.55',
    soundUrl: 'https://freesound.org/people/fkunze/sounds/547092/',
    photoTitle: 'Recreation Park - El Segundo', photographer: 'DocFreeman24',
    photoUrl: 'https://commons.wikimedia.org/wiki/File:Recreation_Park_-_El_Segundo.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  {
    choices: ['A passing jet', 'A commuter train', 'A street sweeper'],
    answer: 0, place: 'Clutter’s Park',
    clue: 'One low roar swells until it fills the recording, then thins out and falls away.',
    note: 'Replay the second half for the falling whine after the loudest moment. From Clutter’s Park on Imperial Avenue, you can watch aircraft on the LAX runways.',
    photo: 'place-2.webp', alt: 'A person at the overlook at Clutter’s Park gestures beneath a red sun.',
    placeUrl: 'https://www.elsegundorecparks.gov/Home/Components/FacilityDirectory/FacilityDirectory/917/59438',
    recording: 'Jet Plane 7', recordist: 'clif_creates', origin: 'LAX, near the In-N-Out on the landing side', start: '0:02.10',
    soundUrl: 'https://freesound.org/people/clif_creates/sounds/251961/',
    photoTitle: 'Smoky Sunrise - a couple looks toward LAX', photographer: 'beltz6',
    photoUrl: 'https://commons.wikimedia.org/wiki/File:Smoky_Sunrise_-_a_couple_looks_toward_LAX.jpg',
    license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  },
  {
    choices: ['A garden sprinkler', 'Rain in a gutter', 'Pacific shore break'],
    answer: 2, place: 'El Segundo Beach',
    clue: 'A broad rush spreads out, hisses for a moment, then drains away. The sound has no fixed beat.',
    note: 'Catch the little hiss that outlasts the heavier rush of water. Take that listening trick to the shore at the foot of Grand Avenue.',
    photo: 'place-3.webp', alt: 'A black-and-white photograph of lifeguard tower 61 across the sand at El Segundo Beach.',
    placeUrl: 'https://www.destinationelsegundo.com/Home/Components/FacilityDirectory/FacilityDirectory/941/86',
    recording: 'WAVES HIGH TIDE ST 1m 96k', recordist: 'clif_creates', origin: 'Manhattan Beach, California', start: '0:20.80',
    soundUrl: 'https://freesound.org/people/clif_creates/sounds/813160/',
    photoTitle: 'Lifeguard Tower 61, El Segundo, CA', photographer: 'Peon In Politics',
    photoUrl: 'https://commons.wikimedia.org/wiki/File:Lifeguard_Tower_61,_El_Segundo,_CA.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  }
];
// Peak envelopes measured from the final eight-second cuts.
const envelopes = [[9, 84, 21, 16, 14, 11, 26, 24, 41, 37, 26, 28, 28, 17, 67, 49, 15, 15, 18, 15, 54, 17, 22, 14, 26, 14, 98, 21, 14, 13, 20, 11, 16, 90, 62, 38, 24, 14, 15, 22, 89, 23, 23, 14, 22, 17, 100, 29, 66, 23, 31, 63, 26, 22, 24, 24, 25, 36, 55, 36, 14, 52, 29, 30, 41, 23, 23, 16], [23, 23, 23, 23, 26, 25, 25, 27, 24, 27, 25, 27, 25, 30, 27, 28, 35, 36, 37, 40, 40, 37, 42, 45, 43, 46, 48, 44, 48, 47, 51, 60, 62, 62, 63, 60, 66, 77, 78, 85, 95, 86, 100, 95, 87, 83, 85, 82, 79, 59, 53, 50, 49, 42, 43, 44, 40, 30, 29, 29, 30, 31, 28, 25, 26, 26, 22, 16], [74, 89, 95, 89, 96, 83, 91, 84, 94, 97, 84, 77, 92, 100, 88, 80, 85, 87, 89, 90, 87, 93, 88, 83, 87, 80, 81, 79, 72, 82, 72, 70, 66, 71, 70, 66, 70, 61, 66, 57, 65, 61, 66, 56, 53, 54, 52, 60, 55, 58, 54, 53, 49, 53, 53, 52, 57, 70, 58, 55, 59, 57, 62, 60, 53, 58, 57, 29]];
const el = id => document.getElementById(id);
const pad = number => String(number).padStart(2, '0');
const sides = 'ABC';
const audio = new Audio();
audio.preload = 'none';
let current = 0;
let picks = new Map();
let playRequest = 0;

function link(label, url) {
  const anchor = document.createElement('a');
  anchor.textContent = label;
  anchor.href = url;
  return anchor;
}

function showPlayback(playing) {
  el('tape').classList.toggle('playing', playing);
  const action = playing ? 'Stop sound' : 'Play sound';
  el('play-text').textContent = action;
  el('play-icon').textContent = playing ? '■' : '▶';
  el('tape').setAttribute('aria-label', action + ' ' + (current + 1));
}

function updateProgress() {
  const fraction = Math.min(1, audio.currentTime / 8);
  const bars = el('wave').children;
  for (let i = 0; i < bars.length; i++) {
    bars[i].classList.toggle('heard', i < bars.length * fraction);
  }
  el('clock').textContent = '0:' + pad(Math.ceil(8 * (1 - fraction)));
}

function stop() {
  playRequest++;
  audio.pause();
  if (audio.readyState) audio.currentTime = 0;
  showPlayback(false);
  updateProgress();
}

async function toggleAudio() {
  if (!audio.paused) { stop(); return; }
  const request = ++playRequest;
  el('audio-error').textContent = '';
  try {
    audio.currentTime = 0;
    await audio.play();
    if (playRequest === request) showPlayback(true);
  } catch {
    if (playRequest !== request) return;
    showPlayback(false);
    el('audio-error').textContent = 'Audio could not play. Try again or use the silent clue.';
  }
}

function drawTicks() {
  el('ticks').replaceChildren(...sounds.map((_, index) => {
    const tick = document.createElement('i');
    tick.className = index === current ? 'current' : picks.has(index) ? 'done' : '';
    return tick;
  }));
}

function shareUrl(index) {
  const url = new URL(location.href);
  url.search = '';
  url.hash = 'cut-' + pad(index + 1);
  return url.href;
}

async function share(index) {
  const url = shareUrl(index);
  el('share-status').textContent = '';
  el('share-fallback').hidden = true;
  if (navigator.share) {
    try { await navigator.share({ title: 'El Segundo by Ear', text: 'Can you place this sound?', url }); return; }
    catch (error) { if (error.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    el('share-status').textContent = 'Copied the link to cut ' + pad(index + 1) + '.';
  } catch {
    el('share-fallback').hidden = false;
    el('share-url').value = url;
    el('share-url').select();
  }
}

function loadRound(index, moveFocus = false) {
  stop();
  current = index;
  const cut = sounds[index];
  audio.src = './cut-' + (index + 1) + '.mp3';
  el('audio-error').textContent = '';
  el('round-view').hidden = false;
  el('finish').hidden = el('reveal').hidden = el('share-fallback').hidden = true;
  el('share-status').textContent = '';
  el('side').textContent = sides[index];
  el('serial').textContent = 'SW–0' + pad(index + 1);
  el('round-label').textContent = 'Cut ' + pad(index + 1) + ' / 03';
  el('hint-copy').textContent = cut.clue;
  el('hint-copy').hidden = true;
  el('hint').setAttribute('aria-expanded', 'false');
  el('hint').textContent = 'Read a silent clue';
  el('answers').replaceChildren(...cut.choices.map((choice, i) => {
    const button = document.createElement('button');
    const letter = document.createElement('span');
    letter.textContent = sides[i];
    letter.setAttribute('aria-hidden','true');
    button.type = 'button';
    button.append(letter, choice);
    button.addEventListener('click', () => reveal(i));
    return button;
  }));
  el('wave').replaceChildren(...envelopes[index].map(level => {
    const bar = document.createElement('i');
    bar.style.height = level + '%';
    return bar;
  }));
  drawTicks();
  showPlayback(false);
  el('clock').textContent = '0:08';
  if (moveFocus) el('question').focus();
}

function reveal(guess) {
  if (picks.has(current)) return;
  const cut = sounds[current];
  picks.set(current, guess === cut.answer);
  el('round-view').hidden = true;
  el('reveal').hidden = false;
  el('verdict').textContent = guess === cut.answer ? 'You heard it' : 'You picked ' + cut.choices[guess].toLowerCase();
  el('answer-title').textContent = cut.choices[cut.answer];
  el('focus-note').textContent = cut.note;
  el('photo').src = './' + cut.photo;
  el('photo').alt = cut.alt;
  el('caption').replaceChildren('Where to listen · ', link(cut.place, cut.placeUrl), document.createElement('br'), 'Recorded · ' + cut.origin + '.');
  const recording = document.createElement('p');
  recording.append('Audio · ', link(cut.recording, cut.soundUrl), ' by ' + cut.recordist + '. ' + cut.origin + '. Eight-second edit from ' + cut.start + '. ', link('CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'), '.');
  const photo = document.createElement('p');
  photo.append('Photo · ', link(cut.photoTitle, cut.photoUrl), ' by ' + cut.photographer + '. Resized and converted to WebP. ', link(cut.license, cut.licenseUrl), '.');
  el('credits').replaceChildren(recording, photo);
  el('reveal').querySelector('details').open = false;
  el('next').textContent = picks.size === sounds.length ? 'See my score →' : 'Next sound →';
  el('answer-title').focus();
}

function next() {
  if (picks.size < sounds.length) {
    loadRound((current + 1) % sounds.length, true);
    return;
  }
  stop();
  el('reveal').hidden = el('share-fallback').hidden = true;
  el('share-status').textContent = '';
  el('finish').hidden = false;
  el('score').textContent = [...picks.values()].filter(Boolean).length + ' of 3 sounds.';
  el('share-rounds').replaceChildren(...sounds.map((cut, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'text-button';
    button.textContent = 'Share cut ' + pad(index + 1);
    button.title = cut.choices[cut.answer];
    button.addEventListener('click', () => share(index));
    return button;
  }));
  el('score').focus();
}

function begin(moveFocus = false) {
  picks = new Map();
  const match = /^#cut-0([1-3])$/.exec(location.hash);
  loadRound(match ? Number(match[1]) - 1 : 0, moveFocus);
}
el('hint').addEventListener('click', () => {
  const clue = el('hint-copy');
  clue.hidden = !clue.hidden;
  el('hint').setAttribute('aria-expanded', String(!clue.hidden));
  el('hint').textContent = clue.hidden ? 'Read a silent clue' : 'Hide silent clue';
});
el('tape').addEventListener('click', toggleAudio);
el('listen').addEventListener('click', toggleAudio);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', stop);
audio.addEventListener('pause', () => showPlayback(false));
el('reveal').querySelector('.share').addEventListener('click', () => share(current));
el('next').addEventListener('click', next);
el('again').addEventListener('click', () => {
  history.replaceState(null, '', location.pathname + location.search);
  begin(true);
});
window.addEventListener('hashchange', () => begin(true));
window.addEventListener('pagehide', stop);
el('game').hidden = false;
begin();
