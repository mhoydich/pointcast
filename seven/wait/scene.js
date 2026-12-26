// Wait. The sun only moves while you don't.
import picture from './picture.js';
import voice from './sound.js';
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = { t: 0, p: 0, eye: 0, stir: { x: 0, y: 0, age: 1e9 } };
  let stage = 'door', clock = 0, length = 120, gone = 0, still = 0, owed = 0, spent = 0, moves = 0, left = 0, snd = null, bird = false, mark = null, seen = {}, grav = null;
  const show = (text, secs = 0) => { S.say(text); left = secs; };
  const go = (name) => { stage = name; clock = 0; S.track('stage', name); };
  const once = (k) => (seen[k] ? false : (seen[k] = true));
  const begin = (secs) => { if (stage !== 'choose') return; length = secs; S.acts([]); gone = 0; still = 0; go('still'); S.say(''); };
  // Somebody moved. The light holds, then goes back about six seconds' worth. It never adds up to more than twenty.
  function moved(x = 0, y = 0) {
    if (stage !== 'still' || clock < 1.6) return;
    if (still > 1.2) { const cost = Math.min(6, 20 - spent, gone); if (cost > 0) { owed += cost; spent += cost; } show(L.moved[moves++ % L.moved.length], 4); s.stir = { x, y, age: 0 }; }
    still = 0;
  }
  const lean = (e) => { const a = e.accelerationIncludingGravity; if (!a || a.x == null) return; if (!grav) grav = { x: a.x, y: a.y, z: a.z }; const d = Math.hypot(a.x - grav.x, a.y - grav.y, a.z - grav.z); for (const k of ['x', 'y', 'z']) grav[k] += (a[k] - grav[k]) * .05; if (d > 1.1) moved(0, .4); };
  const asks = typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function';
  if (typeof DeviceMotionEvent !== 'undefined' && !asks) addEventListener('devicemotion', lean);
  addEventListener('wheel', () => moved(0, 0), { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && S.said === W.start) S.say(W.startMouse);
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; s.eye = Math.min(1, s.eye + dt / 8); s.stir.age += dt; still += dt;
      if (left > 0 && (left -= dt) <= 0) S.say('');
      if (stage === 'choose' && clock > 5) begin(120);
      if (stage === 'still') {
        if (owed > 0) { const d = Math.min(owed, dt * 2); owed -= d; gone = Math.max(0, gone - d); } else if (still > 2 || spent === 0) gone += dt;
        const k = Math.min(1, gone / length); s.p = k; const quiet = still > 5 || !moves;
        if (quiet) { if (gone > 5 && gone < 12 && once('settle')) show(L.settle, 7); if (k > .165 && once('first')) { show(L.first, 7); if (snd && !bird) { bird = true; snd.bird(); } } if (k > .55 && once('middle')) show(L.middle, 6); }
        if (k >= 1) { go('here'); show(''); }
      }
      if (stage === 'here') { if (clock > 10 && once('end')) show(L.end); if (clock > 15.5 && once('after')) show(length > 200 ? L.afterLong : L.after); if (clock > 21) { go('done'); S.done(); } }
      if (stage === 'done') s.p = Math.max(.1, 1 - clock / 95 * .9); // and the light goes back down the passage, whether you stay or not
      snd?.set(s.p, Math.min(1, Math.max(0, (still - 1) / 5)));
    },
    draw: () => pic.draw(s),
    press(p) {
      if (stage === 'door') { go('choose'); S.awake(true); mark = null; S.say(''); S.acts([{ label: W.short, run: () => begin(120) }, { label: W.long, run: () => begin(1020) }, asks && { label: W.feel, run: async () => { clock = -20; try { if (await DeviceMotionEvent.requestPermission() === 'granted') addEventListener('devicemotion', lean); } catch { /* then a touch is what counts */ } clock = 2; } }]); }
      else moved(p.nx * 2 - 1, 1 - p.ny * 2);
    },
    move(p) { if (p.type !== 'mouse') { if (p.down) moved(p.nx * 2 - 1, 1 - p.ny * 2); return; } if (!mark || s.t - mark.t > 1) mark = { x: p.x, y: p.y, t: s.t }; else if (Math.hypot(p.x - mark.x, p.y - mark.y) > 12) { mark = null; moved(p.nx * 2 - 1, 1 - p.ny * 2); } },
    key(name, down) { if (!down) return; if (stage === 'door') this.press({ nx: .5, ny: .5 }); else moved(0, 0); },
    hear(sound) { snd = voice(sound); },
    again() { go('door'); gone = still = owed = spent = moves = left = 0; seen = {}; bird = false; s.p = 0; s.eye = .4; s.stir.age = 1e9; },
  };
}
export const rehearse = [[2, 'press', .5, .5], [40, 'press', .3, .6], [40.1, 'release', .3, .6]];
