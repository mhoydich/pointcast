/* Vapors • Three views of one pond. All instruments and the room are made here.
   The three movements share five notes so a gesture can cross a change of light. */
(() => {
  'use strict';

  // In each voicing the left hand spreads, and two inner voices float above it.
  // Dawn opens out to a sixth. Rose leans on the relative minor. Moon hangs
  // over an open fifth with an unresolved ninth.
  const views = [
    {
      pace: 1.04, color: 4900,
      bass: [[38,45,54,64], [43,50,59,66], [47,54,62,69], [45,52,59,62],
             [42,49,57,64], [43,50,57,66], [40,47,57,62], [38,45,54,59]],
      hand: [54,57,59,62,64,66,69,71,74],
      air: [[.4,74], [1.22,76], [1.93,78], [3.55,71], [4.19,69]]
    },
    {
      pace: 1.17, color: 3600,
      bass: [[35,42,50,57], [43,50,57,64], [38,45,54,59], [40,47,55,62],
             [43,50,59,66], [42,49,57,64], [35,42,50,64], [45,52,59,66]],
      hand: [50,54,57,59,62,64,66,69,71],
      air: [[.95,69], [1.65,74], [2.89,71], [3.34,66], [4.12,64]]
    },
    {
      pace: 1.37, color: 2600,
      bass: [[40,47,54,62], [35,42,50,57], [43,50,59,64], [45,52,59,66],
             [40,47,57,62], [38,45,52,59], [33,40,50,59], [40,47,54,62]],
      hand: [47,50,52,54,57,59,62,64,66],
      air: [[.73,71], [1.86,66], [3.04,64], [3.67,69]]
    }
  ];
  const answers = [
    [[1.06,66], [1.97,69], [2.82,71], [4.45,64]],
    [[.9,74], [1.57,71], [3.34,69]],
    [[1.4,64], [2.42,66], [3.16,59], [4.51,62]],
    [[2.09,76], [2.87,71]]
  ];
  const circle = 2 * Math.PI;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const random = () => Math.random() * 2 - 1;
  const unit = x => Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : .5;

  window.VaporsScore = function VaporsScore() {
    let ctx, out, tone, bus, lake, keys, glass, voice;
    let light = 0, bar = 0, next = 0, last = -1, sounded = -1;
    let playing = false, dead = false, generation = 0;
    let timer, sleeper, opening, pending, materials;
    const notes = new Set();

    function gain(to, amount) {
      const node = ctx.createGain();
      node.gain.value = amount;
      node.connect(to);
      return node;
    }

    function space(position) {
      if (!ctx.createStereoPanner) return bus;
      const p = ctx.createStereoPanner();
      p.pan.value = position;
      p.connect(bus);
      return p;
    }

    // Damped oscillators are integrated once per sample bank. Reusing these
    // buffers keeps the polyphony cheap and avoids a graph of live partials.
    function resonance(data, rate, pitch, level, life, rise, phase = 0) {
      const angle = circle * pitch / rate, damping = Math.exp(-1 / (rate * life));
      const c = Math.cos(angle) * damping, s = Math.sin(angle) * damping;
      const attack = Math.exp(-1 / (rate * rise));
      let a = level * Math.sin(phase), b = level * Math.cos(phase), mute = 1;
      for (let i = 0; i < data.length; i++) {
        data[i] += a * (1 - mute);
        const n = a * c + b * s;
        b = b * c - a * s;
        a = n;
        mute *= attack;
      }
    }

    function sample(key, crystal = false) {
      const rate = 24000, fundamental = hz(key);
      const life = crystal ? 1.24 : 1.58 - (key - 48) * .026;
      const sound = ctx.createBuffer(1, Math.ceil(rate * life * 5.5), rate);
      const data = sound.getChannelData(0);
      const ring = (ratio, amplitude, seconds, rise, phase) =>
        resonance(data, rate, fundamental * ratio, amplitude, seconds, rise, phase);
      if (crystal) {
        ring(1, .63, life, .014);
        ring(1.0021, .22, life * .78, .024);
        ring(2.014, .14, .37, .008);
        ring(2.754, .085, .62, .006);
        ring(4.092, .048, .28, .004);
        ring(5.389, .021, .10, .003);
      } else {
        // Unisons, stiff strings and the short wooden knock of a felt hammer.
        ring(.9991, .43, life, .005);
        ring(1.0008, .32, life * .86, .006, .4);
        ring(2.0007, .32, life * .72, .004, .35);
        ring(2.004, .12, life * .41, .003, 1.2);
        ring(3.006, .20, life * .40, .002);
        ring(4.014, .09, life * .22, .002, .85);
        ring(5.03, .056, .134, .002);
        ring(6.062, .018, .08, .001);
        ring(.502, .07, .022, .002);
        let felt = 0;
        for (let i = 0; i < 2100; ++i) {
          felt += .19 * (random() - felt);
          data[i] += .19 * felt * Math.exp(-i / 330) * Math.min(1, i / 36);
        }
      }
      for (let i = 0; i < 1400; ++i) data[data.length - 1 - i] *= i / 1400;
      return {key, sound};
    }

    function reflections() {
      const sr = ctx.sampleRate, decay = Math.exp(-1.88 / sr);
      const impulse = ctx.createBuffer(2, Math.ceil(3.32 * sr), sr);
      for (let ch = 0; ch < 2; ++ch) {
        const data = impulse.getChannelData(ch);
        let smooth = 0, energy = 0, weight = 1;
        for (let i = Math.round(.025 * sr); i < data.length; ++i) {
          const t = i / sr;
          smooth += (.33 / (1 + .84 * t)) * (random() - smooth);
          const v = smooth * Math.min(1, (t - .025) * 14) * weight;
          weight *= decay;
          data[i] = v;
          energy += v * v;
        }
        const scale = .275 / Math.sqrt(energy);
        for (let i = 0; i < data.length; ++i) data[i] *= scale;
        for (const [delay, level] of [[.019,.11], [.057,-.08], [.117,.09], [.269,.05]]) {
          data[Math.round(sr * (delay + .009 * ch))] += level;
        }
      }
      const hall = ctx.createConvolver();
      hall.normalize = false;
      hall.buffer = impulse;
      const damp = ctx.createBiquadFilter();
      damp.type = 'highpass';
      damp.frequency.value = 175;
      damp.Q.value = .58;
      bus.connect(damp);
      damp.connect(hall);
      hall.connect(tone);
    }

    // Quiet, rolling stereo shallows. Each bubble rises in pitch as it shrinks.
    function water() {
      const sr = 16000, seconds = 9;
      const sound = ctx.createBuffer(2, sr * seconds, sr);
      for (let ch = 0; ch < 2; ++ch) {
        const data = sound.getChannelData(ch);
        let fast = 0, slow = 0;
        for (let i = 0; i < data.length; ++i) {
          const phase = i * circle / data.length;
          fast += .32 * (random() - fast);
          slow += .027 * (fast - slow);
          data[i] = (fast - slow) * (.41 + .15 * Math.sin(phase * 3 + ch) + .1 * Math.cos(phase * 7));
        }
        for (let drop = 0; drop < 182; ++drop) {
          const start = Math.floor(Math.random() * data.length);
          const f = 490 + Math.random() * 1770, amp = .06 + .67 * Math.random() ** 5;
          for (let i = 0; i < 1120; i++) {
            const t = i / sr;
            data[(start + i) % data.length] += amp * Math.sin(circle * f * t * (1 + 3 * t)) *
              Math.min(1, t * 440) * Math.exp(-95 * t);
          }
        }
      }
      const source = ctx.createBufferSource();
      source.buffer = sound;
      source.loop = true;
      source.connect(lake);
      source.start();
    }

    function build() {
      out = gain(ctx.destination, 0);
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -13;
      limiter.knee.value = 9;
      limiter.ratio.value = 6;
      limiter.attack.value = .004;
      limiter.release.value = .32;
      limiter.connect(out);
      const lowCut = ctx.createBiquadFilter();
      lowCut.type = 'highpass';
      lowCut.frequency.value = 48;
      lowCut.Q.value = .56;
      lowCut.connect(limiter);
      tone = ctx.createBiquadFilter();
      tone.type = 'lowpass';
      tone.frequency.value = views[light].color;
      tone.Q.value = .5;
      tone.connect(lowCut);
      bus = gain(tone, 1);
      keys = [47, 61, 74].map(n => sample(n));
      glass = sample(73, true);
      lake = gain(tone, .032);
      // Return control to the first pointer event before preparing the later
      // reflections and water. Muting during either step silences the same bus.
      materials = setTimeout(() => {
        if (dead || ctx.state === 'closed') return;
        reflections();
        materials = setTimeout(() => {
          if (!dead && ctx.state !== 'closed') water();
        }, 50);
      }, 32);
    }

    function strike(key, when, level, position, crystal = false) {
      if (notes.size >= 36) return;
      const bank = crystal ? glass : keys[key < 55 ? 0 : key < 68 ? 1 : 2];
      const source = ctx.createBufferSource();
      source.buffer = bank.sound;
      source.playbackRate.value = 2 ** ((key - bank.key + random() * .014) / 12);
      const amp = gain(space(position), level);
      source.connect(amp);
      const note = {source, amp};
      notes.add(note);
      source.onended = () => notes.delete(note);
      source.start(when);
    }

    function phrase() {
      if (!playing || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      if (next > now + .23) return;
      const t = Math.max(next, now + .035);
      const movement = views[light];
      const length = movement.pace * (1 + .033 * random());
      const chord = movement.bass[bar % 8];
      const quiet = voice ? .55 : 1;
      strike(chord[0], t, .148 * quiet, -.21);
      strike(chord[1], t + .31 * length, .091 * quiet, -.10);
      if (bar % 4 !== 3) {
        strike(chord[2], t + .37 * length, .088 * quiet, .06);
        strike(chord[3], t + (.45 + .032 * random()) * length, .059 * quiet, .25);
      }
      const line = bar % 4 === 0 ? movement.air : answers[(bar + Math.floor(bar / 4)) % 4];
      if (bar % 4 !== 3) {
        for (const [beat, pitch] of line) {
          const high = beat > 3 && light !== 1;
          strike(pitch, t + beat * length, (high ? .068 : .124) * quiet * (1 + random() * .08),
            (pitch - 69) / 32, high);
        }
      } else {
        strike(chord[3], t + 1.14 * length, .068 * quiet, .22, true);
      }
      next = t + length * (bar % 4 === 3 ? 6.65 : 6);
      bar++;
    }

    // A lightly bowed glass rim. Pressure from a finger (vertical position)
    // changes the partial balance. Horizontal travel strikes discrete droplets.
    function move(x, y) {
      if (!voice || !playing) return;
      x = unit(x);
      y = unit(y);
      const t = ctx.currentTime;
      const slot = Math.round(8 * x);
      const pitch = views[light].hand[slot];
      if (voice.pan.pan) voice.pan.pan.setTargetAtTime(x * 1.36 - .68, t, .11);
      voice.body.gain.setTargetAtTime(.032 + (1 - y) * .033, t, .32);
      voice.edge.gain.setTargetAtTime(.003 + (1 - y) ** 2 * .022, t, .41);
      lake.gain.setTargetAtTime(.041 + .033 * y, t, .22);
      if (slot !== voice.slot && t - sounded > .20) {
        strike(pitch + 12, t + .005, .045, x - .5, true);
        sounded = t;
        voice.slot = slot;
      }
    }

    function lift() {
      if (!voice) return;
      const now = ctx.currentTime;
      voice.body.gain.setTargetAtTime(0, now, .18);
      voice.edge.gain.setTargetAtTime(0, now, .25);
      for (const osc of voice.oscillators) osc.stop(now + 1.7);
      lake.gain.setTargetAtTime(.032, now, .62);
      voice = null;
    }

    function touch(x, y) {
      if (!playing) {
        if (opening) pending = {x, y};
        return;
      }
      x = unit(x);
      y = unit(y);
      const t = ctx.currentTime;
      if (voice) { move(x, y); return; }
      if (t - last < .095) return;
      last = sounded = t;
      const slot = Math.round(8 * x);
      const pitch = views[light].hand[slot];
      const pan = space(x * 1.36 - .68);
      const body = gain(pan, 0), edge = gain(pan, 0);
      const oscillators = [];
      for (const ratio of [.9986, 1.0015, 2.003]) {
        const osc = ctx.createOscillator();
        osc.frequency.value = hz(pitch) * ratio;
        osc.connect(ratio < 2 ? body : edge);
        osc.start();
        oscillators.push(osc);
      }
      voice = {slot, pan, body, edge, oscillators};
      strike(pitch, t + .005, .16 - .045 * y, x - .5);
      move(x, y);
    }

    function release(x, y) {
      if (pending) { pending.end = [x, y]; return; }
      if (!playing || !voice) return;
      const t = ctx.currentTime;
      const duration = t - last;
      const {hand} = views[light];
      const n = Math.round(unit(x) * 8);
      const pan = unit(x) - .5;
      lift();
      strike(hand[(n + 3) % 5] + 12, t + .012, .101 - .022 * unit(y), pan, true);
      if (duration > .24) {
        strike(hand[n % 5] + 12, t + .47, .092, -pan);
        strike(hand[(n + 2) % 5] + 12, t + 1.18, .059, pan * .6, true);
      }
      if (duration > 1.5) strike(hand[n % 5], t + 2.05, .089, -.19);
    }

    function silence() {
      clearInterval(timer);
      clearTimeout(sleeper);
      opening = pending = null;
      playing = false;
      if (!ctx || ctx.state === 'closed' || !out) return;
      lift();
      const t = ctx.currentTime;
      out.gain.setTargetAtTime(0, t, .013);
      for (const {source, amp} of notes) {
        amp.gain.setTargetAtTime(0, t, .016);
        source.stop(t + .098);
      }
      notes.clear();
      next = 0;
      last = sounded = -1;
    }

    function stop() {
      if (dead) return;
      const ticket = ++generation;
      silence();
      if (ctx && ctx.state !== 'closed') {
        sleeper = setTimeout(() => {
          if (ticket === generation) ctx.suspend().catch(() => {});
        }, 120);
      }
    }

    function start() {
      if (dead) return Promise.resolve(false);
      if (opening) return opening;
      if (playing && ctx.state === 'running') return Promise.resolve(true);
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return Promise.resolve(false);
      const ticket = ++generation;
      silence();
      try {
        if (!ctx || ctx.state === 'closed') {
          clearTimeout(materials);
          ctx = new Audio();
          // Prime the output in the activating gesture, including on iOS.
          const silent = ctx.createBufferSource();
          silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
          silent.connect(ctx.destination);
          silent.start();
        }
        const ready = ctx.resume();
        if (!lake || lake.context !== ctx) build();
        opening = Promise.resolve(ready).then(() => {
          if (ticket !== generation) return false;
          if (ctx.state !== 'running') { stop(); return false; }
          playing = true;
          opening = null;
          out.gain.setTargetAtTime(.745, ctx.currentTime, .032);
          phrase();
          timer = setInterval(phrase, 130);
          const first = pending;
          pending = null;
          if (first) {
            touch(first.x, first.y);
            if (first.end) release(...first.end);
          }
          return true;
        }).catch(() => {
          if (ticket === generation) stop();
          return false;
        });
        return opening;
      } catch {
        stop();
        return Promise.resolve(false);
      }
    }

    function scene(index) {
      if (dead || !Number.isInteger(index) || !views[index] || index === light) return;
      light = index;
      bar = 0;
      if (tone && ctx.state !== 'closed') tone.frequency.setTargetAtTime(views[light].color, ctx.currentTime, .95);
      if (playing) {
        const t = ctx.currentTime;
        if (t - sounded > .35) {
          strike(views[light].hand[4] + 12, t, .069, .21, true);
          sounded = t;
        }
      }
    }

    function destroy() {
      if (dead) return;
      ++generation;
      silence();
      dead = true;
      clearTimeout(materials);
      if (ctx && ctx.state !== 'closed') setTimeout(() => ctx.close().catch(() => {}), 120);
    }
    return {start, stop, touch, move, release, scene, destroy};
  };
})();
