// Ask. The well never answers. It only tells you how deep it is.
import picture from './picture.js';
import voice from './sound.js';
const G = 9.81, FAST = 46, SOUND = 343; // a pebble this size can't fall faster than about 46 m/s
export const fallen = (t) => FAST * FAST / G * Math.log(Math.cosh(G * t / FAST)); // metres after t seconds, with drag
export const until = (h) => FAST / G * Math.acosh(Math.exp(h * G / (FAST * FAST))); // seconds to fall h metres
const DUSK = [0, .3, .58, .82, 1];
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = { t: 0, lean: { x: 0, y: 0 }, depth: 34, dusk: 0, which: 1, held: 0, stone: { z: 0, x: 0, y: 0, turn: 0, on: false }, splash: 1e9, power: 0, gaze: 0 };
  let stage = 'ready', clock = 0, n = 0, next = 34, want = { x: 0, y: 0 }, left = 0, seen = {}, snd = null, hit = 0, heard = 0, knock = null, drift = [0, 0], home = null;
  const show = (t, secs = 0) => { S.say(t); left = secs; }, go = (name) => { stage = name; clock = 0; S.track('stage', name); }, once = (k) => (seen[k] ? false : (seen[k] = true));
  const deep = () => { let h; do h = 24 + Math.random() * 50; while (Math.abs(h - next) < 9); return h; };
  const lean = (x, y) => { if (!S.calm) want = { x: S.clamp(x, -1, 1) * .05, y: S.clamp(y, -1, 1) * .05 }; };
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') addEventListener('deviceorientation', (e) => { if (e.gamma == null) return; if (!home) home = [e.gamma, e.beta]; home[0] += (e.gamma - home[0]) * .004; home[1] += (e.beta - home[1]) * .004; lean((e.gamma - home[0]) / 14, -(e.beta - home[1]) / 14); });
  function drop() {
    const h = s.depth; go('fall'); show(''); hit = until(h); heard = hit + h / SOUND; s.stone = { z: -.12, x: 0, y: 0, turn: 0, on: true }; s.held = 0; drift = [(Math.random() - .5) * .1, (Math.random() - .5) * .1];
    knock = Math.random() < .34 ? .32 + Math.random() * .34 : null; snd?.depth(h); snd?.leave(); S.track('depth', h.toFixed(1)); S.track('seconds', heard.toFixed(2));
  }
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; if (left > 0 && (left -= dt) <= 0) S.say('');
      const k = 1 - Math.exp(-dt / .9); s.lean.x += (want.x - s.lean.x) * k; s.lean.y += (want.y - s.lean.y) * k;
      s.dusk += (DUSK[Math.min(n, 4)] - s.dusk) * (1 - Math.exp(-dt / 5)); if (stage !== 'fall') s.depth += (next - s.depth) * (1 - Math.exp(-dt / 1.6)); s.splash += dt;
      s.gaze += ((stage === 'fall' || (stage === 'heard' && clock < 9) ? 1 : 0) - s.gaze) * (1 - Math.exp(-dt / (stage === 'fall' ? 1.1 : 2.6))); // attention narrows to the water while you listen
      if (stage === 'held') { s.held = Math.min(1, s.held + dt / .9); if (clock > 2.9 && once('holding')) show(L.holding, 5); if (clock > 9.5 && once('ready')) show(L.ready); }
      else if (stage === 'back') { s.held = Math.max(0, s.held - dt / .7); if (!s.held) go('ready'); }
      else if (stage === 'fall') {
        const z = Math.min(s.depth, fallen(clock)); s.stone.z = z - .12; s.stone.turn += dt * (1.1 + clock); s.stone.x = drift[0] * Math.min(1, z / 6); s.stone.y = drift[1] * Math.min(1, z / 6);
        if (knock && z > s.depth * knock) { snd?.knock(z, s.depth); drift = drift.map((d) => -d * 1.6); knock = null; }
        if (clock >= hit && s.stone.on) { s.stone.on = false; s.splash = clock - hit; s.power = Math.min(1, FAST * Math.tanh(G * hit / FAST) / 40); snd?.splash(s.depth / SOUND, s.power, s.depth); }
        if (clock >= heard) go('heard');
      } else if (stage === 'heard') {
        if (clock > 1.3 && once('count')) { show(L.count(heard.toFixed(1))); S.buzz(6); } if (clock > 6.4 && once('after')) show(L.after); if (clock > 12.6 && once('ends')) show(L.ends[n % L.ends.length]); if (clock > 16.5) { go('done'); S.done(); }
      }
      snd?.tick(dt, s.depth);
    },
    draw: () => pic.draw(s),
    press(p) { if (stage !== 'ready' && stage !== 'back') return; seen = {}; go('held'); show(''); S.awake(true); snd?.lift(); if (p) lean(p.nx * 2 - 1, 1 - p.ny * 2); },
    move(p) { lean(p.nx * 2 - 1, 1 - p.ny * 2); },
    release() { if (stage !== 'held') return; if (s.held > .86) drop(); else { go('back'); show(W.start); } },
    key(name, down) { if (name === 'hand') { if (down) this.press(); else this.release(); } else if (down) lean(want.x / .05 + ({ left: -.4, right: .4 }[name] || 0), want.y / .05 + ({ down: -.4, up: .4 }[name] || 0)); },
    hear(sound) { snd = voice(sound); },
    again() { n++; next = deep(); s.which = n + 1; s.held = 0; s.stone.on = false; seen = {}; left = 0; go('ready'); },
  };
}
export const rehearse = [[1, 'press', .7, .7], [5, 'release', .7, .7]];
