import { DEFAULTS, normalizeState, stateFromSearch, stateSearch, renderSVG, makeScore, soundEvent } from './beauty-core.mjs';

let state = stateFromSearch(location.search);
let context, master, timer, nextTime = 0, step = 0, playing = false;
const voices = new Set();
const fields = ['seed', 'ratio', 'repeats', 'phase', 'palette', 'tempo'];
const $ = id => document.getElementById(id);
const status = text => { $('studio-status').textContent = text; };
function paint() {
  $('art').innerHTML = renderSVG(state);
  for (const name of fields) {
    $(name).value = state[name];
    const out = $(`${name}-value`);
    if (out) out.value = state[name] + (name === 'phase' ? '°' : name === 'tempo' ? ' bpm' : '');
  }
  $('score-label').textContent = `Ratio ${state.ratio} · ${state.repeats} repeats · phase ${state.phase}° · seed ${state.seed}`;
  const url = new URL(location.href); url.search = stateSearch(state); url.hash = 'studio';
  $('share-link').href = url.href;
  $('share-url').value = url.href;
  $('share-url').hidden = true;
  const [a, b] = state.ratio.split(':').map(Number), min = Math.min(a, b);
  $('mapping').textContent = `Two tones: ${(220 * a / min).toFixed(1)} Hz and ${(220 * b / min).toFixed(1)} Hz. ${state.repeats} beats per cycle. The seed changes border marks only.`;
}
for (const name of fields) $(name).addEventListener('input', () => {
  state = normalizeState({ ...state, [name]: $(name).value }); paint();
});
function halt(message = 'Sound stopped. Your pattern stays here.') {
  playing = false; clearInterval(timer);
  if (context && master) master.gain.setTargetAtTime(0, context.currentTime, .015);
  for (const voice of voices) { try { voice.stop(); } catch {} }
  voices.clear();
  $('play').textContent = 'Play the pattern'; $('play').setAttribute('aria-pressed', 'false');
  $('stop').disabled = true; $('beat').textContent = 'Ready'; status(message);
}
function note(frequency, time) {
  const osc = context.createOscillator(), gain = context.createGain();
  osc.type = 'sine'; osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, time); gain.gain.linearRampToValueAtTime(.16, time + .025);
  gain.gain.exponentialRampToValueAtTime(.001, time + .38);
  osc.connect(gain); gain.connect(master); osc.start(time); osc.stop(time + .4);
  voices.add(osc); osc.onended = () => { voices.delete(osc); osc.disconnect(); gain.disconnect(); };
}
function schedule() {
  if (!playing || document.hidden) return;
  while (nextTime < context.currentTime + .09) {
    const event = soundEvent(state, step++);
    event.frequencies.forEach(frequency => note(frequency, nextTime));
    $('beat').textContent = `Beat ${event.index + 1} / ${state.repeats}`;
    nextTime += event.seconds;
  }
}
$('play').addEventListener('click', async () => {
  if (playing) { halt(); return; }
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) { status('This browser cannot play synthesized audio. All visual and export tools still work.'); return; }
  $('play').disabled = true;
  try {
    if (!context) { context = new Audio(); master = context.createGain(); master.gain.value = 0; master.connect(context.destination); }
    await context.resume();
    if (document.hidden) return;
    master.gain.setTargetAtTime(.24, context.currentTime, .02);
    playing = true; step = 0; nextTime = context.currentTime + .03;
    $('play').textContent = 'Pause the pattern'; $('play').setAttribute('aria-pressed', 'true'); $('stop').disabled = false;
    status('Playing quietly. Change a control to hear the next beats change.'); schedule(); timer = setInterval(schedule, 30);
  } catch { halt('Audio could not start. Try again after checking your browser sound settings.'); }
  finally { $('play').disabled = false; }
});
$('stop').addEventListener('click', () => halt());
$('reset').addEventListener('click', () => { halt('Original score restored.'); state = { ...DEFAULTS }; paint(); });
$('new-seed').addEventListener('click', () => { state = { ...state, seed: state.seed % 9999 + 1 }; paint(); status('Next deterministic border variation. The geometry and sound are unchanged.'); });
function download(content, mime, name) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = name; anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('save-svg').addEventListener('click', () => { download(renderSVG(state), 'image/svg+xml', `tone-bloom-orbit-${state.seed}.svg`); status('Your original vector artwork is ready to save.'); });
$('save-score').addEventListener('click', () => { download(JSON.stringify(makeScore(state), null, 2), 'application/json', `tone-bloom-beauty-score-${state.seed}.json`); status('The reproducible score is ready to save.'); });
$('copy-link').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('share-link').href); status('Link copied. Opening it restores these six controls.'); }
  catch { $('share-url').hidden = false; $('share-url').focus(); $('share-url').select(); status('Select and copy the address below, or use the Open this score link.'); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) halt('Sound paused when this tab became hidden. Press Play to resume.'); });
window.addEventListener('pagehide', () => halt());
paint();
