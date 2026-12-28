// seven.js: the frame all seven shrines stand in. It owns the words, the buttons, the sound bus, the loop
// and the touches. A scene owns the light. No libraries, no network, nothing kept except "sound is off".
export const ORDER = [['wait', 'Wait'], ['look', 'Look'], ['let-go', 'Let go'], ['mend', 'Mend'], ['ask', 'Ask'], ['write', 'Write'], ['give', 'Give']];
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const KEY = 'seven-shrines-sound';
const kept = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const keep = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private window: it just forgets */ } };

/* ---------- sound: out (dry) and air (the room) into one soft limiter ---------- */
function makeSound(ctx) {
  const master = ctx.createGain(), limit = ctx.createDynamicsCompressor(), out = ctx.createGain(), air = ctx.createGain(), hall = ctx.createConvolver(), wet = ctx.createGain(), meter = ctx.createAnalyser();
  limit.threshold.value = -9; limit.knee.value = 8; limit.ratio.value = 12; limit.attack.value = .004; limit.release.value = .22; meter.fftSize = 2048;
  out.connect(master); air.connect(hall); hall.connect(wet); wet.connect(master); master.connect(limit); limit.connect(meter); meter.connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = noise.getChannelData(0);
  let s = 22222; const rnd = () => ((s = (s * 16807) % 2147483647) / 1073741823.5) - 1;
  for (let i = 0; i < d.length; i++) d[i] = rnd();
  const sound = {
    ctx, out, air, noise, meter, master,
    get t() { return ctx.currentTime; },
    // The room you are in. seconds: how long it rings; dark 0..1: how fast the top dies; pre: distance to the walls.
    room({ seconds = 3, dark = .6, pre = .012, level = .7 } = {}) {
      const rate = ctx.sampleRate, n = Math.floor(rate * (seconds + pre)), ir = ctx.createBuffer(2, n, rate), p0 = Math.floor(pre * rate), both = new Float32Array(n), low = 1 - Math.exp(-2 * Math.PI * 320 / rate);
      for (let i = p0; i < n; i++) both[i] = rnd(); // the low end is the same on both sides, or a long low note leans to one of them
      for (let c = 0; c < 2; c++) {
        const b = ir.getChannelData(c); let lp = 0, e = 0, m = 0, own = 0;
        for (let i = p0; i < n; i++) {
          const x = (i - p0) / (n - p0), a = Math.exp(-6.9 * x), k = clamp(1 - dark * Math.min(1, .35 + x * 1.6), .02, 1), r = rnd(); m += (both[i] - m) * low; own += (r - own) * low;
          lp += (r - own + m - lp) * k; b[i] = lp * a * Math.min(1, (i - p0) / (rate * .008)); e += b[i] * b[i];
        }
        const g = 1 / Math.sqrt(e || 1); for (let i = 0; i < n; i++) b[i] *= g;
      }
      hall.normalize = false; hall.buffer = ir; wet.gain.value = level;
    },
    // Something struck: modes are [ratio, gain, seconds].
    strike(freq, { modes = [[1, 1, 3], [2.76, .4, 1.6], [5.4, .18, .7]], gain = .2, at = ctx.currentTime, air: send = .5, pan = 0, attack = .003 } = {}) {
      const g = ctx.createGain(), p = ctx.createStereoPanner(), w = ctx.createGain(); g.gain.value = gain; p.pan.value = clamp(pan, -1, 1); w.gain.value = send;
      g.connect(p); p.connect(out); p.connect(w); w.connect(air); let long = 0;
      for (const [r, a, dur] of modes) {
        const o = ctx.createOscillator(), v = ctx.createGain(); if (freq * r > ctx.sampleRate * .45) continue;
        o.frequency.value = freq * r; v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(a, at + attack); v.gain.setTargetAtTime(0, at + attack, dur / 5);
        o.connect(v); v.connect(g); o.start(at); o.stop(at + dur * 1.6 + .1); long = Math.max(long, dur * 1.6 + .2);
      }
      setTimeout(() => { g.disconnect(); p.disconnect(); w.disconnect(); }, (at - ctx.currentTime + long) * 1000 + 400);
      return g;
    },
    level() { const a = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(a); let m = 0, r = 0; for (const v of a) { m = Math.max(m, Math.abs(v)); r += v * v; } return { peak: m, rms: Math.sqrt(r / a.length) }; },
  };
  sound.room(); // every scene asks for its own room straight after this. But the noise it's made of comes from one long list, and every shrine was tuned with this one at the front of it: leave it in, or they all change key a little and Let go gets louder
  return sound;
}

/* ---------- open a shrine ---------- */
export async function open(id, make, words) {
  const canvas = $('view'), line = $('line'), acts = $('acts'), body = document.body, qs = new URLSearchParams(location.search);
  const calmQ = matchMedia('(prefers-reduced-motion: reduce)');
  const still = qs.has('still'); if (still) body.classList.add('still'); // pictures and tests: nothing moves until seven.step() says so
  let scene = null, quality = 1, last = 0, running = false, frames = 0, lineTimer = 0, going = 0, lock = null, wantAwake = false, audio = null, dead = false, clock = 0, muted = kept() === 'off';

  const plain = (why) => { dead = true; body.classList.add('plain'); body.dataset.why = why; line.textContent = words.without || 'This one needs a newer browser. The idea still works without it.'; acts.replaceChildren(); $('about').hidden = false; };
  const gl = qs.has('plain') ? null : canvas.getContext('webgl2', { alpha: false, antialias: false, depth: true, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: still });
  if (!gl) { plain('no webgl2'); return; }

  const S = {
    id, canvas, gl, words, sound: null, still,
    view: { w: 1, h: 1, pw: 1, ph: 1, dpr: 1, tall: true, line: { x: 0, y: 0, w: 1, h: 1 } },
    get calm() { return calmQ.matches; },
    get reading() { const a = $('about'); return !a.hidden && a.offsetWidth > innerWidth * .36; }, // somebody's in About and it covers a good part of the picture: a room that tells its story by the clock can wait for them
    clamp,
    // One line at a time. It crosses over slowly. say('') leaves the room to itself.
    say(text = '') {
      text = typeof text === 'function' ? text() : text; if (text === S.said) return; S.said = text;
      clearTimeout(lineTimer);
      if (still || !line.textContent.trim()) { line.textContent = text; line.classList.toggle('off', !text); return; }
      if (!line.classList.contains('off')) { line.classList.add('off'); going = performance.now(); } lineTimer = setTimeout(() => { line.textContent = text; if (text) line.classList.remove('off'); }, (S.calm ? 60 : 560) - (performance.now() - going)); // the last one only has to go once
    },
    said: line.textContent,
    // Small text buttons under the line: {label, run} or {label, href}. acts([]) clears them.
    acts(list = []) {
      const born = performance.now(), early = (e) => !still && performance.now() - born < 450 && !e.preventDefault(); // the second half of a double tap isn't meant for a button that's only just come up
      acts.replaceChildren(...list.filter(Boolean).map((a) => {
        if (a.node) return a.node;
        const el = document.createElement(a.href ? 'a' : 'button'); el.textContent = a.label;
        if (a.href) el.href = a.href; else el.type = 'button';
        el.addEventListener('click', (e) => { if (early(e) || !a.run) return; wake(); a.run(e); });
        return el;
      }));
    },
    // The end: anything special, then Again, then the next shrine of the day.
    done(extra = [], again = true) {
      const i = ORDER.findIndex((o) => o[0] === id), n = ORDER[(i + 1) % ORDER.length];
      S.finished = true; S.awake(false);
      S.acts([...extra, again && { label: words.again || 'Again', run: () => S.again() }, i < ORDER.length - 1 ? { label: 'Next: ' + n[1], href: '../' + n[0] + '/' } : { label: 'All seven', href: '../' }]);
    },
    again() { S.finished = false; S.acts([]); S.say(words.start); scene.again?.(); canvas.focus({ preventScroll: true }); },
    // The colour of the words, and the room's own shade behind them ("r,g,b").
    ink(color, shade) { document.documentElement.style.setProperty('--ink', color); if (shade) document.documentElement.style.setProperty('--shade', shade); },
    buzz(ms = 12) { if (!S.calm) try { navigator.vibrate?.(ms); } catch { /* not this phone */ } },
    async awake(on) {
      wantAwake = on;
      try { if (on && !lock && document.visibilityState === 'visible') { const l = await navigator.wakeLock?.request('screen'); if (!l) return; if (lock || !wantAwake) { l.release(); return; } lock = l; l.addEventListener('release', () => { if (lock === l) lock = null; }); } else if (!on && lock) { const l = lock; lock = null; await l.release(); } } catch { /* not allowed just now: the next touch asks again */ }
    },
    track(k, v) { canvas.dataset[k] = v; },
    // Hand somebody a link: the phone's own share sheet, or the clipboard. Resolves 'shared', 'copied', 'closed' or 'failed'.
    async send({ title, text, url }) {
      if (matchMedia('(pointer: coarse)').matches && navigator.share) try { await navigator.share({ title, text, url }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'closed'; }
      try { await navigator.clipboard.writeText(text ? text + ' ' + url : url); return 'copied'; } catch { return 'failed'; }
    },
    // A picture of what is on the screen, to keep or send.
    async keep(name = id) {
      scene.draw(); const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', .92)); if (!blob) return 'failed';
      const file = new File([blob], name + '.jpg', { type: 'image/jpeg' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file] }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'closed'; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return 'saved';
    },
  };

  /* size */
  function measure() {
    const closer = (window.visualViewport?.scale || 1) > 1.02; canvas.style.touchAction = closer ? 'pinch-zoom' : ''; if (scene && closer) return; // somebody pinched the page larger: the picture stays as it is, and lets them pinch it back
    const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight), cap = Math.min(devicePixelRatio || 1, 2) * quality, v = S.view, edge = Math.max(22, 0);
    v.w = w; v.h = h; v.pw = Math.max(2, Math.round(w * cap)); v.ph = Math.max(2, Math.round(h * cap)); v.dpr = v.pw / w; v.tall = h > w;
    const lh = clamp(w * .031 + 17, 28, 52) * 1.15; v.line = { x: edge, y: h - 26 - 52 - lh * (w < 700 ? 2 : 1), w: Math.min(w - edge * 2, 900), h: 52 + lh * (w < 700 ? 2 : 1) };
    if (canvas.width !== v.pw || canvas.height !== v.ph) { canvas.width = v.pw; canvas.height = v.ph; }
    scene?.resize?.(v);
  }

  /* sound wakes with the first touch, never before */
  function wake() {
    if (!audio && (window.AudioContext || window.webkitAudioContext)) {
      try { audio = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); S.sound = makeSound(audio); S.sound.master.gain.value = muted ? 0 : 1; scene?.hear?.(S.sound); } catch { audio = null; S.sound = null; }
    }
    if (audio && audio.state !== 'running') audio.resume().catch(() => {});
  }
  const label = () => { $('sound').textContent = muted ? 'Sound is off' : 'Sound is on'; $('sound').setAttribute('aria-pressed', String(!muted)); };
  for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, () => { if (audio && audio.state !== 'running' && !document.hidden) wake(); }, { capture: true, passive: true }); // whichever of these the phone counts as a real touch
  $('sound').addEventListener('click', () => { muted = !muted; keep(muted ? 'off' : 'on'); wake(); label(); S.sound?.master.gain.setTargetAtTime(muted ? 0 : 1, S.sound.t, .08); });
  label();

  /* about */
  const about = $('about'), more = $('more');
  const show = (on) => { about.hidden = !on; body.classList.toggle('reading', on); more.setAttribute('aria-expanded', String(on)); (on ? about.querySelector('.shut') : more).focus({ preventScroll: true }); };
  more.addEventListener('click', () => show(about.hidden)); about.querySelector('.shut').addEventListener('click', () => show(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !about.hidden) show(false); });
  const back = () => { if (S.reading) { show(false); canvas.focus({ preventScroll: true }); } }; // a hand on the picture, with About over a good part of it: that's somebody who's done reading

  /* a ring round the picture only for people who got there with the keyboard */
  addEventListener('keydown', () => body.classList.add('keys'), true); addEventListener('pointerdown', () => body.classList.remove('keys'), true);

  /* touches: one finger at a time, in CSS pixels; nx, ny run 0..1 */
  let held = null, touched = -1e9, shut = false;
  const point = (e) => ({ x: e.clientX, y: e.clientY, nx: e.clientX / S.view.w, ny: e.clientY / S.view.h, type: e.pointerType || 'mouse', down: held !== null, time: e.timeStamp / 1000 });
  canvas.addEventListener('pointerdown', (e) => { if (held !== null || (e.pointerType === 'mouse' && e.button) || ghost(e)) return; held = e.pointerId; try { canvas.setPointerCapture(held); } catch { /* synthetic */ } shut = S.reading; back(); canvas.focus({ preventScroll: true }); wake(); scene?.press?.(point(e)); });
  canvas.addEventListener('pointermove', (e) => { if (held !== null && e.pointerId !== held) return; scene?.move?.(point(e)); });
  const lift = (e) => { if (e.pointerId !== held) return; held = null; touched = performance.now(); if (e.type === 'pointerup') { wake(); if (wantAwake && !lock) S.awake(true); } scene?.release?.(point(e), e.type === 'pointercancel'); }; // phones only let sound start, or the screen stay on, when the finger comes up
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('touchend', (e) => { if (shut && e.cancelable) e.preventDefault(); shut = false; }); // About went away under this finger, and on a small screen the buttons came back under it. The click that follows would press one of them
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  // A screen reader presses with a click and no finger (on Android, with a mouse that weighs nothing). That's a hand too, and it stays long enough to count as holding.
  const ghost = (e) => e.pointerType === 'mouse' && !e.pressure && /Android/.test(navigator.userAgent), tap = (on) => (scene?.tap ? scene.tap(on) : scene?.key?.('hand', on, false));
  canvas.addEventListener('click', () => { if (held !== null || performance.now() - touched < 900) return; touched = performance.now(); back(); wake(); tap(true); setTimeout(tap, 1600, false); });
  // Keys on the picture: space or enter is the hand, arrows move it. Scenes get 'hand', 'left', 'right', 'up', 'down'.
  const NAMES = { ' ': 'hand', Enter: 'hand', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }, pressed = new Set(), up = (n) => { pressed.delete(n); scene?.key?.(n, false, false); };
  canvas.addEventListener('keydown', (e) => { const n = NAMES[e.key]; if (!n || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); back(); wake(); pressed.add(n); if (!e.repeat || n !== 'hand') scene?.key?.(n, true, e.repeat); });
  canvas.addEventListener('keyup', (e) => { const n = NAMES[e.key]; if (n) up(n); });
  canvas.addEventListener('blur', () => pressed.forEach((n) => up(n))); // held down while the keyboard went somewhere else (Tab, or another app): it comes up there, so it comes up here too

  /* the loop, and a picture that gets smaller before it gets slow (unless smaller doesn't help, as on a phone saving its battery) */
  let sum = 0, count = 0, before = 0, tries = 0, sharp = 0, fixed = false;
  function pace(real) {
    if (fixed) return; sum += Math.min(real, .2); if (++count < 70 && sum < 3) return; const mean = sum / count; sum = count = 0; if (frames < 120 && mean < .1) return; // the first moments are always slow
    if (mean < .0225) { before = 0; return; }
    if (!sharp && Math.abs(mean - 1 / 30) < .0015) sharp = quality; // thirty a second on the dot can be the phone's own rule
    if (quality <= .5) { fixed = true; return; }
    if (before && mean > before * .9 && ++tries > 1) { fixed = true; if (sharp) { quality = sharp; measure(); } return; } // and then it may as well be sharp
    before = mean; quality = Math.max(.5, quality * .8); measure();
  }
  function frame(ms) {
    if (!running) return; requestAnimationFrame(frame); if (ms - last < 9) return; // sixty a second is plenty: a faster screen gets every second picture, and a cooler phone
    const real = (ms - last) / 1000; last = ms;
    frames++; pace(real); // before the picture is drawn, never after: a canvas that changes size is black until something's drawn on it
    for (let left = Math.min(real, scene.steady ? 1 : .05); left > 1e-4; left -= .05) { const dt = Math.min(left, .05); clock += dt; scene.update(dt, clock); } // steady: a second in this room is a second, however slow the phone
    scene.draw();
  }
  const go = () => { if (running || still || dead) return; running = true; last = performance.now(); requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { running = false; audio?.suspend?.().catch(() => {}); scene?.away?.(true); } else { audio?.resume?.().catch(() => {}); scene?.away?.(false); if (wantAwake) S.awake(true); go(); } });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); running = false; }); canvas.addEventListener('webglcontextrestored', () => location.reload());

  measure();
  try { scene = await make(S); scene.resize?.(S.view); scene.update(0, 0); scene.draw(); for (const sure of building.splice(0)) sure(); } catch (e) { scene = null; console.error(e); plain('the scene could not start: ' + e.message); return; }
  addEventListener('resize', measure); visualViewport?.addEventListener('resize', measure); body.dataset.ready = 'yes';
  // For pictures and tests: seven.step(seconds) moves time by hand, then draws once.
  window.seven = { S, scene, step(seconds = 1, fps = 30) { const n = Math.round(seconds * fps); for (let i = 0; i < n; i++) { clock += 1 / fps; scene.update(1 / fps, clock); if (scene.each) scene.each(); } scene.draw(); gl.finish(); return clock; }, get quality() { return quality; } };
  go();
}

/* ---------- small things every scene needs ---------- */
// Asking how a shader turned out makes everything wait for it. So they're all started first, side by side, and each is asked when it's first needed.
const building = [];
export function program(gl, vert, frag, label = 'program') {
  const p = gl.createProgram(), sh = [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]].map(([type, src]) => { const o = gl.createShader(type); gl.shaderSource(o, src.trimStart()); gl.compileShader(o); gl.attachShader(p, o); return o; }); gl.linkProgram(p);
  let asked = false; const sure = () => { if (asked) return; asked = true; if (gl.getProgramParameter(p, gl.LINK_STATUS)) return; const log = sh.map((o, i) => (gl.getShaderParameter(o, gl.COMPILE_STATUS) ? '' : ['vertex', 'fragment'][i] + ' shader: ' + (gl.getShaderInfoLog(o) || ''))).join('') || 'link: ' + (gl.getProgramInfoLog(p) || ''); console.error(label + ' ' + log); throw new Error(label + ': ' + log.split('\n')[0]); };
  building.push(sure); const u = {}; return { p, u: new Proxy(u, { get: (o, k) => (k in o ? o[k] : (sure(), o[k] = gl.getUniformLocation(p, k))) }), use() { sure(); gl.useProgram(p); return this; } };
}
// A triangle that covers the screen: `in vec2 at;` runs -1..1. Draw it with quad(gl).
export const SCREEN = `#version 300 es
in vec2 at; out vec2 uv; void main(){ uv = at*.5+.5; gl_Position = vec4(at,0.,1.); }`;
const quads = new WeakMap();
export function quad(gl) {
  let v = quads.get(gl);
  if (!v) { v = gl.createVertexArray(); gl.bindVertexArray(v); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); quads.set(gl, v); }
  gl.bindVertexArray(v); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
}
// A picture to draw into. type: 'byte' (always works) or 'half' (needs EXT_color_buffer_float or _half_float; falls back to byte).
export function target(gl, w, h, { type = 'byte', filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, channels = 4, depth = false } = {}) {
  const half = type === 'half' && (gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  const F = half ? { 1: [gl.R16F, gl.RED], 2: [gl.RG16F, gl.RG], 4: [gl.RGBA16F, gl.RGBA] }[channels] : [gl.RGBA8, gl.RGBA];
  gl.texImage2D(gl.TEXTURE_2D, 0, F[0], w, h, 0, F[1], half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); let rb = null;
  if (depth) { rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); }
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | (depth ? gl.DEPTH_BUFFER_BIT : 0)); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { tex, fb, w, h, half: !!half, bind() { gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); return this; }, free() { gl.deleteTexture(tex); gl.deleteFramebuffer(fb); if (rb) gl.deleteRenderbuffer(rb); } };
}
export function screen(gl, view) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, view.pw, view.ph); }
// Shared shader text: noise that looks the same on every phone, a filmic shoulder, and a dither that hides banding.
export const GLSL = `
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 a=vec4(h31(i),h31(i+vec3(1,0,0)),h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0))),b=vec4(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1))); vec4 c=mix(a,b,f.z); vec2 d=mix(c.xz,c.yw,f.x); return mix(d.x,d.y,f.y); }
float fbm2(vec2 p,int o){ float a=.5,s=0.; for(int i=0;i<7;i++){ if(i>=o)break; s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
// linear light in, screen colour out: soft shoulder, gentle toe, colour held in the highlights
vec3 film(vec3 x){ x=max(x,0.); vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14; vec3 c=clamp(a/b,0.,1.); return pow(c,vec3(1./2.2)); }
vec3 dither(vec3 c,vec2 px){ float n=fract(52.9829189*fract(dot(px,vec2(.06711056,.00583715)))); return c+(n-.5)/255.*1.6; }
`;
