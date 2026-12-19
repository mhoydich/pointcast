import { RATE, LIMIT, readTake, wave, makeTape } from './tape.js';

const el = id => document.getElementById(id);
const hardware = document.querySelector('.hardware');
const player = new Audio();
const takes = { sound: null, answer: null };
const urls = { sound: '', answer: '', tape: '' };
let view = 'sound';
let phase = 'idle';
let revision = 0;
let session;
let ticker;
let file;
let isExample = false;
let isEditing = false;
let heard = false;

for (let i = 0; i < 13; i++) {
  const bar = document.createElement('i');
  bar.style.height = (20 + i * 6) + '%';
  el('levels').append(bar);
}
function meter(fraction = 0) {
  [...el('levels').children].forEach((bar, i) => {
    bar.classList.toggle('on', i < Math.ceil(13 * fraction));
  });
}
function display(seconds, label, state = '') {
  hardware.className = 'hardware ' + state;
  el('timer').textContent = '0:' + String(Math.max(0, Math.ceil(seconds))).padStart(2, '0');
  el('lamp-label').textContent = label;
}
function message(copy = '') { el('status').textContent = copy; }
function stopPlayers() {
  player.pause();
  el('preview').pause();
}
function setUrl(key, blob) {
  if (urls[key]) URL.revokeObjectURL(urls[key]);
  urls[key] = blob ? URL.createObjectURL(blob) : '';
}
function setTake(key, samples) {
  takes[key] = samples;
  setUrl(key, wave([samples]));
}
function canRecord() {
  return !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
}
function show(next, focus = true) {
  stopPlayers();
  view = next;
  phase = 'idle';
  const making = view === 'sound' || view === 'answer';
  const answering = view === 'answer';
  const ready = view === 'ready';
  el('make').hidden = !making;
  el('ready').hidden = !ready;
  el('listener').hidden = view !== 'listener';
  el('privacy').hidden = !making;
  el('source').hidden = view === 'listener';
  el('source').open = false;
  el('capture').hidden = !canRecord();
  el('capture').disabled = false;
  el('capture').classList.remove('recording-button');
  el('use-file').disabled = false;
  el('example-row').hidden = view !== 'sound' || isEditing;
  el('previous').hidden = !answering || isEditing;
  el('cancel-edit').hidden = !isEditing;
  el('own').hidden = !isExample;
  el('edit-sound').hidden = el('edit-answer').hidden = isExample;
  el('channel').textContent = making ? (answering ? '02 / REVEAL' : '01 / FIELD') : 'SIDE B';
  el('key-label').textContent = making ? '● REC' : '▶ PLAY';
  el('unit-key').setAttribute('aria-label', making ? (canRecord() ? 'Record with the field recorder' : 'Choose an audio file') : (ready ? 'Play or pause the full tape' : 'Play the mystery sound'));
  const seconds = making ? LIMIT[view] : takes.sound.length / RATE;
  display(seconds, making ? 'STANDBY' : 'READY');
  meter();
  message();
  if (making) {
    el('step').textContent = answering ? '02 / The reveal' : '01 / The mystery';
    el('title').textContent = answering ? 'Give it away.' : 'Catch a sound.';
    el('copy').textContent = answering ? 'Say what it was and where you heard it. You have six seconds.' : 'Find a sound someone would recognize. Tap once to record up to eight seconds.';
    el('capture').textContent = answering ? 'Record the answer' : 'Record a sound';
    el('use-file').textContent = canRecord() ? 'Use an audio file' : 'Choose an audio file';
    if (!canRecord()) message('This browser can make a tape from audio files. Choose one from your device.');
  } else if (ready) {
    el('step').textContent = isExample ? 'A finished example' : 'Ready to pass';
    el('title').textContent = isExample ? 'Try this tape.' : 'Your tape is ready.';
    el('copy').textContent = 'Hand someone the phone to guess, or send the WAV. The file plays the sound, waits three seconds, then reveals the answer.';
  } else {
    heard = false;
    el('step').textContent = 'For the listener';
    el('title').textContent = 'What made that sound?';
    el('copy').textContent = 'Listen with your eyes closed. Say your guess out loud.';
    el('blind-answer').hidden = true;
  }
  if (focus) el('title').focus({preventScroll:true});
}

function readyTape() {
  stopPlayers();
  const mixed = makeTape(takes.sound, takes.answer);
  setUrl('tape', mixed);
  el('preview').src = urls.tape;
  el('save').href = urls.tape;
  file = new File([mixed], 'shortwave-mystery.wav', {type:'audio/wav'});
  let supported = false;
  try { supported = !!navigator.canShare?.({files:[file]}); } catch { /* Save WAV remains available. */ }
  el('share').hidden = !supported;
  isEditing = false;
  show('ready');
}

function release(s) {
  if (!s || s.released) return;
  s.released = true;
  s.stream?.getTracks().forEach(track => track.stop());
  if (s.context && s.context.state !== 'closed') s.context.close().catch(() => {});
  clearTimeout(s.timeout);
  clearInterval(ticker);
}
function abort() {
  revision++;
  if (session) {
    const s = session;
    session = null;
    if (s.recorder?.state === 'recording') s.recorder.stop();
    release(s);
  }
  phase = 'idle';
}
function processing(copy) {
  phase = 'working';
  el('capture').disabled = el('use-file').disabled = true;
  message(copy);
}
function fail(error, key) {
  show(key, false);
  const messages = {
    NotAllowedError:'Microphone access is off. You can record after enabling it, or choose an audio file.',
    NotFoundError:'No microphone was found. Choose an audio file from your device.',
    NotReadableError:'The microphone is busy. Try again or choose an audio file.',
    EncodingError:'This audio could not be read. Try a WAV, MP3 or M4A file.'
  };
  message(messages[error.name] || error.message || 'That take could not be used. Try again or choose a file.');
}
async function accept(blob, key, token) {
  try {
    const samples = await readTake(blob, LIMIT[key]);
    if (token !== revision) return;
    setTake(key, samples);
    if (takes.sound && takes.answer) readyTape();
    else show('answer');
  } catch (error) {
    if (token === revision) fail(error, key);
  }
}
function stopCapture() {
  const s = session;
  if (s?.recorder?.state !== 'recording') return;
  processing('Preparing the take…');
  s.recorder.stop();
  release(s);
}
async function capture() {
  if (phase === 'recording') { stopCapture(); return; }
  if (phase !== 'idle') return;
  const key = view;
  const token = ++revision;
  const s = {chunks:[]};
  session = s;
  stopPlayers();
  phase = 'permission';
  el('capture').textContent = 'Cancel microphone request';
  message('Waiting for microphone access…');
  try {
    s.stream = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    if (token !== revision) { s.stream.getTracks().forEach(track => track.stop()); return; }
    s.recorder = new MediaRecorder(s.stream);
    s.recorder.ondataavailable = event => { if (event.data.size) s.chunks.push(event.data); };
    s.recorder.onstop = () => {
      release(s);
      if (token !== revision) return;
      session = null;
      processing('Preparing the take…');
      accept(new Blob(s.chunks,{type:s.recorder.mimeType}), key, token);
    };
    s.recorder.onerror = () => {
      if (token !== revision) return;
      abort(); fail(new Error('Recording stopped early. Try again or choose an audio file.'), key);
    };
    s.recorder.start();
    phase = 'recording';
    const started = performance.now();
    const duration = LIMIT[key];
    el('capture').textContent = 'Finish now';
    el('key-label').textContent = '■ STOP';
    el('unit-key').setAttribute('aria-label','Stop recording');
    el('capture').classList.add('recording-button');
    el('use-file').disabled = true;
    message('Recording. It stops automatically.');
    display(duration,'REC','recording');
    s.timeout = setTimeout(stopCapture, duration * 1000);
    // Meter failure must never interrupt an otherwise usable recording.
    try {
      s.context = new AudioContext();
      s.analyser = s.context.createAnalyser();
      s.analyser.fftSize = 256;
      s.context.createMediaStreamSource(s.stream).connect(s.analyser);
      s.context.resume().catch(() => {});
    } catch { s.analyser = null; }
    const samples = new Uint8Array(256);
    ticker = setInterval(() => {
      display(duration - (performance.now() - started) / 1000,'REC','recording');
      if (s.analyser) {
        s.analyser.getByteTimeDomainData(samples);
        const peak = samples.reduce((max,n) => Math.max(max, Math.abs(n - 128)), 0);
        meter(Math.min(1, Math.sqrt(peak / 128)));
      }
    },90);
  } catch (error) {
    release(s);
    if (token === revision) {session = null; fail(error,key);}
  }
}
function cancelWork() {
  abort(); show(view, false); message('Recording canceled.');
}

async function example(blind = false) {
  abort();
  const token = revision;
  processing('Loading the example…');
  el('example').disabled = true;
  try {
    const get = async (url, key) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error('The example could not load. Try again or record your own.');
      return readTake(await res.blob(), LIMIT[key]);
    };
    const [sound, answer] = await Promise.all([get('../cut-3.mp3','sound'),get('./example-voice.mp3','answer')]);
    if (token !== revision) return;
    isExample = true;
    setTake('sound',sound); setTake('answer',answer); readyTape();
    if (blind) show('listener');
  } catch (error) { if (token === revision) fail(error,'sound'); }
  finally { el('example').disabled = false; }
}

async function playPart(key) {
  stopPlayers();
  player.src = urls[key];
  try {
    await player.play();
    if (view === 'listener' && key === 'sound') { heard = true; el('blind-answer').hidden = false; }
    if (view === 'listener' && key === 'answer') el('copy').textContent = 'There it is. Play the mystery again to hear what gave it away.';
    message(key === 'sound' ? 'Playing the mystery.' : 'Playing the answer.');
  } catch { message('Playback could not start. Tap again.'); }
}

el('unit-key').onclick = () => {
  if (view === 'listener') { playPart('sound'); return; }
  if (view === 'ready') {
    const preview = el('preview');
    if (preview.paused) preview.play().catch(() => message('Tap the audio player to start playback.'));
    else preview.pause();
    return;
  }
  if (phase !== 'working') (canRecord() ? el('capture') : el('use-file')).click();
};
el('capture').onclick = () => phase === 'permission' ? cancelWork() : capture();
el('use-file').onclick = () => { abort(); el('file').value=''; el('file').click(); show(view,false); };
el('file').onchange = () => {
  const blob = el('file').files[0];
  if (!blob) return;
  if (blob.size > 16 * 1024 * 1024) {message('Choose a shorter audio file under 16 MB.');return;}
  const token = ++revision;
  processing('Preparing the first ' + LIMIT[view] + ' seconds…');
  accept(blob,view,token);
};
el('example').onclick = () => example();
el('review-sound').onclick = () => playPart('sound');
el('redo').onclick = () => { abort(); show('sound'); };
el('hand').onclick = () => show('listener');
el('back').onclick = () => show('ready');
el('blind-play').onclick = () => playPart('sound');
el('blind-answer').onclick = () => { if (heard) playPart('answer'); };
for (const key of ['sound','answer']) el('edit-'+key).onclick = () => {
  abort(); isEditing = true; show(key);
};
el('cancel-edit').onclick = () => { abort(); isEditing = false; show('ready'); };
el('own').onclick = () => {
  abort(); stopPlayers();
  isExample = false; isEditing = false; file = null;
  for (const key of ['sound','answer','tape']) setUrl(key,null);
  takes.sound = takes.answer = null;
  el('preview').removeAttribute('src'); el('preview').load();
  el('save').removeAttribute('href'); history.replaceState(null,'',location.pathname + location.search);
  show('sound');
};
el('share').onclick = async () => {
  try { await navigator.share({files:[file]}); }
  catch (error) { if (error.name !== 'AbortError') message('Use Save WAV, then send the saved tape.'); }
};
player.addEventListener('ended', () => message(view === 'listener' && heard ? 'Replay the mystery or hear the answer.' : ''));
function playbackMeter(audio) {
  if (audio.paused || !Number.isFinite(audio.duration)) return;
  display(audio.duration-audio.currentTime,'PLAY','playing');
  meter(Math.min(1,audio.currentTime/audio.duration));
}
for (const audio of [player,el('preview')]) {
  audio.addEventListener('timeupdate',() => playbackMeter(audio));
  audio.addEventListener('pause',() => {
    if (phase === 'recording') return;
    const seconds = view === 'answer' ? LIMIT.answer : (takes.sound?.length / RATE || LIMIT.sound);
    display(seconds,'READY');meter();
  });
}
document.addEventListener('visibilitychange',() => {
  if (!document.hidden) return;
  if (phase === 'recording') stopCapture();
  else if (phase === 'permission') cancelWork();
});
window.addEventListener('pagehide',() => { abort(); stopPlayers(); });
window.addEventListener('pageshow',event => {
  if (event.persisted) show(takes.sound && takes.answer ? 'ready' : takes.sound ? 'answer' : 'sound',false);
});
el('workbench').hidden = false;
show('sound',false);
function openExampleLink() {
  if (location.hash !== '#example') return;
  if (!takes.sound && phase === 'idle') example(true);
  else if (isExample && view !== 'listener') show('listener');
}
window.addEventListener('hashchange',openExampleLink);
openExampleLink();
