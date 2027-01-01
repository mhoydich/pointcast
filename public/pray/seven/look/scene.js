// Look. Nothing to do but look down. Everything here runs on one clock.
import picture from './picture.js';
import voice from './sound.js';
const ease = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, lerp = (a, b, k) => a + (b - a) * k;
const BITE = 46, OUT = 104, BACK = 122, CLEAR = 186;
// How far the moon has come: 0 touching, 1 covering, 2 gone by.
export const moonAt = (t) => (t < BITE ? 0 : t < OUT ? .97 * ((t - BITE) / (OUT - BITE)) ** .86 : t < BACK ? .97 + .06 * (t - OUT) / (BACK - OUT) : t < CLEAR ? 2 - .97 * (1 - (t - BACK) / (CLEAR - BACK)) ** 1.0 : 2);
// The share of the sun that is showing, for two discs nearly the same size.
export function showing(m) { const R = 1.045, d = Math.abs(m - 1) * (1 + R); if (d >= 1 + R) return 1; if (d <= R - 1) return 0; const a = Math.acos((d * d + 1 - R * R) / (2 * d)), b = Math.acos((d * d + R * R - 1) / (2 * d * R)); return 1 - (a - Math.sin(2 * a) / 2 + R * R * (b - Math.sin(2 * b) / 2)) / Math.PI; }
export default function scene(S) {
  const L = S.words.lines, pic = picture(S), s = { t: 0, moon: 0, dark: 0, wind: 1, hand: { x: 0, y: 0, on: 0 }, seed: 1 };
  let clock = 0, left = 0, seen = {}, snd = null, held = false, touched = false, name = '';
  const show = (t, secs = 0) => { S.say(t); left = secs; }, once = (k) => (seen[k] ? false : (seen[k] = true)), stage = (n) => { if (n !== name) { name = n; S.track('stage', n); } };
  stage('shade');
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; if (left > 0 && (left -= dt) <= 0) S.say('');
      const sun = showing(s.moon = moonAt(clock)); s.hand.on += ((held ? 1 : 0) - s.hand.on) * (1 - Math.exp(-dt * (held ? 7 : 3)));
      s.dark = clock < BACK ? ease(OUT - 9, OUT + 2.5, clock) : 1 - ease(BACK - .2, BACK + 7, clock); s.wind = clock < BACK ? lerp(1, .04, ease(60, OUT - 2, clock)) : lerp(.04, 1, ease(BACK + 4, BACK + 34, clock));
      if (clock > 7 && !touched && once('touch')) show(L.touch, 7); if (clock > 17 && once('fact')) show(L.fact, 8); if (clock > 27 && once('count')) { const n = pic.count(); S.track('spots', n); show(L.count(n), 6.5); }
      if (clock > 42 && once('keep')) show(L.keep, 5); if (clock > BITE && sun < .92 && once('bite')) show(L.bite, 5); if (clock > OUT + 3 && once('total')) show(L.total, 6.5); if (clock > BACK + 1 && once('back')) show(L.back, 6); if (clock > 165 && once('end')) show(L.end); if (clock > 172 && once('done')) S.done();
      stage(clock < BITE ? 'shade' : clock < OUT ? 'going' : clock < BACK ? 'total' : clock < 172 ? 'back' : 'done'); if (clock > OUT - 20 && !S.finished) S.awake(true);
      snd?.set({ clock, wind: s.wind, dark: s.dark, hand: s.hand.on, bead: clock > BACK && clock < BACK + 1 }); pic.tick(dt, s);
    },
    draw: () => pic.draw(s),
    press(p) { held = touched = true; s.hand.x = p.x; s.hand.y = p.y; S.buzz(6); if (S.said === L.touch) show(''); },
    move(p) { if (held) { s.hand.x = p.x; s.hand.y = p.y; } }, release() { held = false; },
    key(k, down) { const d = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k]; if (k === 'hand') { if (!s.hand.x) { s.hand.x = S.view.w * .5; s.hand.y = S.view.h * .45; } held = down; touched = true; } else if (d && down) { s.hand.x = S.clamp((s.hand.x || S.view.w * .5) + d[0] * 22, 0, S.view.w); s.hand.y = S.clamp((s.hand.y || S.view.h * .45) + d[1] * 22, 0, S.view.h); } },
    hear(sound) { snd = voice(sound); },
    again() { clock = left = 0; seen = {}; s.seed++; held = touched = false; s.hand.on = 0; },
  };
}
export const rehearse = [[9, 'press', .4, .5], [9.6, 'move', .5, .55], [11, 'release', .5, .55]];
