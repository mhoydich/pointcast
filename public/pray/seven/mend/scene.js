// Mend. Find where it goes, hold it there, and let the gold take its time.
import picture from './picture.js';
import voice from './sound.js';
const FILL = 3.4, CLOSE = 2.3;
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = { t: 0, pieces: [], spin: 0, rock: 0, late: 0, lift: -1 };
  let stage = 'broken', clock = 0, seed = 1, near = [], life = [], held = -1, grip = -1, finger = null, left = 0, seen = {}, snd = null, rockV = 0, spinV = 0, turnFrom = null, travel = 0, choice = -1, hand = false, tapped = 0;
  const show = (t, secs = 0) => { S.say(t); left = secs; }, go = (n) => { stage = n; clock = 0; S.track('stage', n); }, once = (k) => (seen[k] ? false : (seen[k] = true));
  const done = () => life.filter((p, i) => i && p.set >= 1).length, home = (i) => life[i].mode === 'home', joins = (i) => near[i]?.some((j) => home(j)) ?? true, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  function lay(first) {
    near = pic.cut(seed)?.near || [[1, 2, 3, 4], [0], [0], [0], [0]]; life = [0, 1, 2, 3, 4].map((i) => ({ mode: i ? 'table' : 'home', fill: 0, set: i ? 0 : 1, slide: first ? 1 : 0 }));
    s.pieces = life.map((_, i) => ({ ...(first && i ? pic.rest(i) : pic.home(i)), turn: first && i ? 0 : 1, gold: 0, from: { x: 0, y: 5, z: 6 }, set: 0 }));
  }
  const mended = () => done() / 4;
  function tap() { tapped++; rockV += .55; snd?.tap(mended(), stage === 'whole' || stage === 'done'); S.buzz(8); if (stage === 'broken') { if (once('dull')) show(L.dull, 4); } else if (stage === 'whole' && once('rang')) clock = 0; }
  function seat(i) { const p = life[i]; p.mode = 'seat'; p.was = { ...s.pieces[i] }; p.u = 0; s.pieces[i].from = pic.home(i); }
  function start(i) { if (life[i].mode !== 'table') return; life[i].mode = 'drag'; held = i; snd?.lift(); if (once('found')) show(L.find); }
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; if (left > 0 && (left -= dt) <= 0) { S.say(''); if (seen.dull && !seen.found && stage === 'broken') { seen.found = true; show(L.find); } }
      rockV += (-s.rock * 190 - rockV * 9) * dt; s.rock += rockV * dt * .02;
      if (hand && choice > 0 && held < 0 && grip < 0) { if (life[choice].mode === 'table' && joins(choice)) { life[choice].mode = 'seat'; life[choice].was = { ...s.pieces[choice] }; life[choice].u = -.35; s.pieces[choice].from = pic.home(choice); if (once('found')) show(L.hold); } else if (home(choice) && life[choice].fill < 1) grip = choice; }
      for (const [i, p] of life.entries()) {
        const q = s.pieces[i]; if (!i) { q.set = 1; continue; } const h = pic.home(i), r = pic.rest(i);
        if (p.mode === 'drag') {
          const to = finger ? pic.hand(finger.x, finger.y, h.z, 1.3) : r, k = 1 - Math.exp(-dt * 10); q.x += (to.x - q.x) * k; q.y += (Math.max(1.3, to.y) - q.y) * k; q.z += (to.z - q.z) * k;
          const d = dist(q, h), want = 1 - S.clamp((d - 2.4) / 5.5, 0, 1); q.turn += (want * want * (3 - 2 * want) - q.turn) * (1 - Math.exp(-dt * 7)); if (d < CLOSE && q.turn > .6 && joins(i)) seat(i);
        } else if (p.mode === 'seat') {
          p.u = Math.min(1, p.u + dt / .55); const u = S.clamp(p.u, 0, 1), k = 1 - (1 - u) ** 3; for (const a of ['x', 'y', 'z']) q[a] = p.was[a] + (h[a] - p.was[a]) * k; if (p.u < 0) q.y += (p.u + .35) * 8; else q.y += (1 - k) * (p.was.lifted ? 2 : 0); q.turn = p.was.turn + (1 - p.was.turn) * k;
          if (p.u >= 1) { p.mode = 'home'; Object.assign(q, h); q.turn = 1; if (finger) q.from = pic.hand(finger.x, finger.y, h.z); snd?.seat(); S.buzz(10); if (held === i || (hand && choice === i)) grip = i; held = -1; show(L.hold); }
        } else if (p.mode === 'back') { const k = 1 - Math.exp(-dt * 5); q.x += (r.x - q.x) * k; q.y += (r.y - q.y) * k; q.z += (r.z - q.z) * k; q.turn -= q.turn * k; if (dist(q, r) < .06) { Object.assign(q, r); q.turn = 0; p.mode = 'table'; snd?.knock(); } }
        else if (p.mode === 'slide') { p.slide = Math.min(1, p.slide + dt / 2.6); const k = 1 - (1 - p.slide) ** 3; q.x = h.x + (r.x - h.x) * k; q.z = h.z + (r.z - h.z) * k; q.y = h.y + (r.y - h.y) * Math.min(1, k * 1.7); q.turn = 1 - Math.min(1, k * 1.15); if (p.slide >= 1) { Object.assign(q, r); q.turn = 0; p.mode = 'table'; } }
        if (grip === i && home(i) && p.fill < 1) { p.fill = Math.min(1, p.fill + dt / FILL); q.gold = 1 - (1 - p.fill) ** 1.7; snd?.gold(p.fill); if (p.fill >= 1) { q.gold = 1; grip = -1; snd?.gold(0); S.buzz(6); snd?.set(mended() + .25); } }
        if (p.fill >= 1 && p.set < 1) { p.set = Math.min(1, p.set + dt / 1.4); if (p.set >= 1) { const n = done(); if (n === 2) show(L.tap, 5); else if (n < 4) show(L.next[n - 1] || L.next[2], 3); else { go('whole'); show(''); } } }
        q.set = p.set;
      }
      if (grip < 0) snd?.gold(0);
      if (stage === 'whole') { s.late = Math.min(1, s.late + dt / 6); if (!seen.rang) { if (clock > 2.2 && once('asktap')) show(L.tap); } else { if (clock > 4.2 && once('end')) show(L.end); if (clock > 10.5 && once('turn')) { show(L.turn); go('done'); S.done(); } } }
      if (stage === 'crack' && clock > 2.8) go('broken');
      if (turnFrom === null) { s.spin += spinV * dt; spinV *= Math.exp(-dt * 1.7); }
      s.lift = choice > 0 && life[choice]?.mode === 'table' ? choice : -1;
    },
    draw: () => pic.draw(s),
    press(p) {
      finger = { x: p.x, y: p.y }; travel = 0; choice = -1; const i = pic.pick(p.x, p.y); if (i < 0 || stage === 'crack') return;
      if (stage === 'whole' || stage === 'done') { turnFrom = { x: p.x, spin: s.spin }; spinV = 0; return; }
      if (life[i].mode === 'table' || life[i].mode === 'back') { life[i].mode = 'table'; start(i); } else if (home(i) && i && life[i].fill < 1) { grip = i; if (S.said !== L.hold) show(L.hold); } else if (home(i)) { const todo = life.findIndex((q, k) => k && q.mode === 'home' && q.fill < 1); if (todo > 0) grip = todo; else turnFrom = { x: p.x, spin: 0, only: true }; }
    },
    move(p) { if (!p.down) return; if (finger) travel += Math.hypot(p.x - finger.x, p.y - finger.y); if (turnFrom && !turnFrom.only) { const was = s.spin; s.spin = turnFrom.spin + (p.x - turnFrom.x) * .011; spinV = spinV * .6 + (s.spin - was) * 60 * .4; } finger = { x: p.x, y: p.y }; },
    release() { if (held > 0 && life[held].mode === 'drag') life[held].mode = 'back'; held = -1; grip = -1; if (turnFrom && travel < 9) { spinV = 0; tap(); } turnFrom = null; finger = null; },
    key(name, on) {
      if (name === 'hand') { if (on) { if (stage === 'whole' || stage === 'done' || choice < 1) tap(); else hand = true; } else { hand = false; grip = -1; } return; }
      if (!on) return; const d = name === 'left' || name === 'up' ? -1 : 1; if (stage === 'whole' || stage === 'done') { spinV = d * 1.3; return; }
      for (let k = 0, c = choice < 1 ? (d > 0 ? 0 : 5) : choice; k < 4; k++) { c = ((c - 1 + d + 4) % 4) + 1; if (life[c].fill < 1 && (life[c].mode === 'home' || joins(c))) { choice = c; if (once('found')) show(L.find); break; } }
    },
    tap(on) { if (!on) return; if (stage !== 'broken' || !seen.dull) return tap(); if (choice < 1 || life[choice].fill >= 1) { hand = false; this.key('right', true); } hand = true; }, // a screen reader's press: the next piece, and a hand that stays till its gold has set
    hear(sound) { snd = voice(sound); },
    again() { seen = {}; left = 0; choice = held = grip = -1; hand = false; s.spin = 0; spinV = 0; seed++; snd?.crack(); go('crack'); lay(false); for (let i = 1; i < 5; i++) { life[i].mode = 'slide'; life[i].slide = 0; } s.late = 0; },
    begin() { lay(true); return this; },
  }.begin();
}
// the two in front with a finger, the other two from the keyboard
export const rehearse = [[1, 'key', 'hand', true], [1.1, 'key', 'hand', false], [6, 'press', .691, .625], [6.2, 'move', .55, .53], [6.4, 'move', .399, .439], [11, 'release', .399, .439], [12, 'press', .311, .635], [12.2, 'move', .48, .53], [12.4, 'move', .644, .431], [17, 'release', .644, .431], [20, 'key', 'right', true], [20.5, 'key', 'hand', true], [26, 'key', 'hand', false], [27, 'key', 'right', true], [27.5, 'key', 'hand', true], [34, 'key', 'hand', false], [40, 'key', 'hand', true], [40.1, 'key', 'hand', false]];
