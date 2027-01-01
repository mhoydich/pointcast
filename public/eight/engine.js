// Acoustic Web Audio DSP engine & clock-locked lookahead scheduler for "It takes eight".
// Eight real-feeling synthesized acoustic instruments sharing a wooden parlor room:
//   0: Plucked upright double bass
//   1: Jazz brushed drums (figure-8 swirls, swing taps, felt kick, bronze ride, rim)
//   2: Felt upright piano left hand
//   3: Felt upright piano right hand
//   4: Chamber strings (cello + viola + violin ensemble)
//   5: Velvety flugelhorn / warm French horn
//   6: Celesta & tuned handbells
//   7: Human choir singing "oohs" (the eighth)
// Zero external dependencies. Works on both live AudioContext and OfflineAudioContext. CC0.
(function (root) {
  "use strict";

  var BEAT_SEC = 0.75; // 80 BPM exact
  var BEAT_MS = 750;
  var TOTAL_BEATS = 128;
  var CYCLE_MS = 96000;
  var LOOKAHEAD_MS = 140;
  var TICK_MS = 20;

  var DEFAULT_PANS = [-0.58, -0.40, -0.22, -0.06, 0.12, 0.28, 0.44, 0.58];

  // Per-phone solo makeup gains calibrated to hit the 300 Hz phone-speaker LUFS targets
  // (0: bass -20, 1: drums -23, 2: left hand -20, 3: right hand -18,
  //  4: strings -20, 5: horn -20, 6: bells -22, 7: voices -20).
  // Applied only when a phone plays a single part; ensemble/multi-part stays at 1.0.
  var SOLO_PART_GAINS = [4.80, 2.39, 2.64, 1.73, 1.86, 1.48, 1.87, 1.19];

  // Telemetry ring buffer for automated multi-window sync measurement
  var TELEMETRY_LIMIT = 64;
  var telemetry = [];
  if (typeof root !== "undefined") {
    root.__eightTelemetry = telemetry;
  }

  function recordTelemetry(entry) {
    telemetry.push(entry);
    if (telemetry.length > TELEMETRY_LIMIT) {
      telemetry.shift();
    }
  }

  function midiToHz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // Deterministic PRNG (Mulberry32) so room IR & noise buffers are identical in live & offline renders
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createPanner(ctx, pan) {
    if (typeof ctx.createStereoPanner === "function") {
      var p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan || 0));
      return p;
    }
    return ctx.createGain();
  }

  // =========================================================================
  // PER-CONTEXT SHARED DSP RESOURCES (PeriodicWaves, Noise Buffers, Room IR)
  // =========================================================================
  var contextResources = typeof WeakMap !== "undefined" ? new WeakMap() : null;

  function buildPeriodicWaves(ctx) {
    // 1. Felt upright piano wave: warm hammer-struck harmonic rolloff
    var pN = 19;
    var pReal = new Float32Array(pN);
    var pImag = new Float32Array(pN);
    for (var n = 1; n < pN; n++) {
      var roll = 1 / Math.pow(n, 1.38);
      var felt = n > 7 ? Math.exp(-(n - 7) * 0.24) : 1.0;
      // Slight warmth boost on 2nd and 3rd partials
      var boost = n === 2 ? 1.15 : n === 3 ? 0.92 : 1.0;
      pImag[n] = roll * felt * boost;
    }
    var pianoWave = ctx.createPeriodicWave(pReal, pImag, { disableNormalization: false });

    // 2. Bowed chamber string wave: warm Helmholtz spectrum with ~1/7 bridge bowing notch
    var sN = 21;
    var sReal = new Float32Array(sN);
    var sImag = new Float32Array(sN);
    for (var k = 1; k < sN; k++) {
      var bowNotch = Math.abs(Math.sin((Math.PI * k) / 7.2));
      var amp = (0.35 + 0.65 * bowNotch) / Math.pow(k, 1.28);
      if (k > 10) amp *= Math.exp(-(k - 10) * 0.22);
      sImag[k] = amp * (k % 2 === 0 ? 0.92 : 1.0);
    }
    var stringWave = ctx.createPeriodicWave(sReal, sImag, { disableNormalization: false });

    // 3. Velvety flugelhorn / French horn wave: rich conical-bore brass
    var hN = 15;
    var hReal = new Float32Array(hN);
    var hImag = new Float32Array(hN);
    for (var m = 1; m < hN; m++) {
      var brass = 1 / (1 + Math.pow(m / 3.1, 2.15));
      if (m === 1) brass *= 1.18;
      if (m === 2) brass *= 1.08;
      hImag[m] = brass;
    }
    var hornWave = ctx.createPeriodicWave(hReal, hImag, { disableNormalization: false });

    // 4. Rosenberg glottal-pulse vocal wave: warm -12dB/oct human vocal folds
    var vN = 25;
    var vReal = new Float32Array(vN);
    var vImag = new Float32Array(vN);
    for (var v = 1; v < vN; v++) {
      // Smooth glottal spectral tilt (never harsh sawtooth!)
      var glottal = 1 / Math.pow(v, 1.48);
      if (v === 1) glottal *= 1.25;
      if (v === 2) glottal *= 1.08;
      if (v > 14) glottal *= Math.exp(-(v - 14) * 0.18);
      vImag[v] = glottal;
      vReal[v] = glottal * 0.14 * Math.sin(v * 0.7);
    }
    var vocalWave = ctx.createPeriodicWave(vReal, vImag, { disableNormalization: false });

    return {
      pianoWave: pianoWave,
      stringWave: stringWave,
      hornWave: hornWave,
      vocalWave: vocalWave
    };
  }

  function buildPinkNoiseBuffer(ctx, durationSec) {
    var sr = ctx.sampleRate;
    var len = Math.floor(sr * durationSec);
    var buf = ctx.createBuffer(2, len, sr);
    var rand = mulberry32(804127);

    for (var ch = 0; ch < 2; ch++) {
      var data = buf.getChannelData(ch);
      var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (var i = 0; i < len; i++) {
        var white = rand() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
      // Crossfade last 64 samples into first 64 for seamless looping
      for (var j = 0; j < 64; j++) {
        var f = j / 64;
        data[len - 64 + j] = data[len - 64 + j] * (1 - f) + data[j] * f;
      }
    }
    return buf;
  }

  function buildAirNoiseBuffer(ctx, durationSec) {
    var sr = ctx.sampleRate;
    var len = Math.floor(sr * durationSec);
    var buf = ctx.createBuffer(2, len, sr);
    var rand = mulberry32(198431);
    for (var ch = 0; ch < 2; ch++) {
      var data = buf.getChannelData(ch);
      var prev = 0;
      for (var i = 0; i < len; i++) {
        var w = rand() * 2 - 1;
        // Gentle 1-pole soft white noise (no harsh aliasing hiss)
        prev = prev * 0.28 + w * 0.72;
        data[i] = prev * 0.55;
      }
    }
    return buf;
  }

  // Synthesize a warm stereo wooden parlor Impulse Response (early reflections + damped velvet tail)
  function createRoomIR(ctx, durationSec) {
    var dur = durationSec || 1.55;
    var sr = ctx.sampleRate;
    var len = Math.floor(sr * dur);
    var buf = ctx.createBuffer(2, len, sr);
    var rand = mulberry32(314159);

    // 14 early wooden parlor reflections (8ms - 48ms), staggered L/R with alternating polarity
    var earlyTaps = [
      [0.0088, 0.56, 0.24], [0.0114, 0.26, 0.54],
      [0.0156, -0.44, 0.18], [0.0189, 0.20, -0.42],
      [0.0235, 0.36, 0.24], [0.0272, 0.22, 0.35],
      [0.0318, -0.28, -0.18], [0.0359, -0.19, 0.27],
      [0.0402, 0.22, 0.16], [0.0448, 0.15, -0.21],
      [0.0485, -0.17, 0.14]
    ];

    var chL = buf.getChannelData(0);
    var chR = buf.getChannelData(1);

    for (var t = 0; t < earlyTaps.length; t++) {
      var idx = Math.floor(earlyTaps[t][0] * sr);
      if (idx + 4 < len) {
        // Soft 3-sample wooden reflection smear (plaster + timber absorption)
        var gL = earlyTaps[t][1] * 0.42;
        var gR = earlyTaps[t][2] * 0.42;
        chL[idx] += gL * 0.65;
        chL[idx + 1] += gL * 0.25;
        chL[idx + 2] += gL * 0.10;
        chR[idx] += gR * 0.65;
        chR[idx + 1] += gR * 0.25;
        chR[idx + 2] += gR * 0.10;
      }
    }

    // Diffuse velvet-noise exponentially decaying tail with progressive HF wood damping
    var tailStart = Math.floor(0.022 * sr);
    for (var c = 0; c < 2; c++) {
      var out = buf.getChannelData(c);
      var lp1 = 0;
      var lp2 = 0;
      for (var i = tailStart; i < len; i++) {
        var frac = (i - tailStart) / (len - tailStart);
        var env = Math.pow(1 - frac, 2.85) * Math.exp(-frac * 2.1);
        // Smooth attack ramp for the diffuse tail between 22ms and 65ms
        var swell = i < tailStart + sr * 0.043 ? (i - tailStart) / (sr * 0.043) : 1.0;
        var n = (rand() * 2 - 1);
        // Progressive lowpass: highs decay faster than lows (real wood/plaster room!)
        var coeff = 0.22 + 0.68 * Math.min(1, frac * 1.35);
        lp1 = lp1 * coeff + n * (1 - coeff);
        lp2 = lp2 * (coeff * 0.85) + lp1 * (1 - coeff * 0.85);
        out[i] += lp2 * env * swell * 0.30;
      }
    }
    return buf;
  }

  function createTapeCurve() {
    var samples = 1024;
    var curve = new Float32Array(samples);
    var norm = Math.tanh(1.15);
    for (var i = 0; i < samples; i++) {
      var x = (i * 2) / (samples - 1) - 1;
      curve[i] = Math.tanh(1.15 * x) / norm;
    }
    return curve;
  }

  // Transparent true-peak safety ceiling WaveShaper curve.
  // Expects input pre-scaled by 0.25 (so u in [-1, 1] maps to x in [-4, 4]):
  //   |x| <= 0.86: exact linear identity y = x (zero coloration)
  //   |x| >  0.86: C2-smooth tanh knee asymptoting to +-0.97
  // Combined with masterGain = 0.88, output never exceeds 0.854 (-1.37 dBFS / < -1.0 dBTP).
  function createSafetyCurve() {
    var samples = 4097;
    var curve = new Float32Array(samples);
    var knee = 0.86;
    var headroom = 0.11; // max 0.97
    for (var i = 0; i < samples; i++) {
      var u = (i * 2) / (samples - 1) - 1;
      var x = u * 4.0;
      var ax = Math.abs(x);
      if (ax <= knee) {
        curve[i] = x;
      } else {
        var y = knee + headroom * Math.tanh((ax - knee) / headroom);
        curve[i] = x < 0 ? -y : y;
      }
    }
    return curve;
  }

  function getResources(ctx) {
    if (contextResources && contextResources.has(ctx)) {
      return contextResources.get(ctx);
    }
    var res = {
      waves: buildPeriodicWaves(ctx),
      pinkBuf: buildPinkNoiseBuffer(ctx, 2.5),
      airBuf: buildAirNoiseBuffer(ctx, 1.5),
      roomIR: createRoomIR(ctx, 1.55),
      tapeCurve: createTapeCurve(),
      safetyCurve: createSafetyCurve()
    };
    if (contextResources) {
      contextResources.set(ctx, res);
    }
    return res;
  }

  // =========================================================================
  // THE EIGHT ACOUSTIC INSTRUMENT SYNTHESIZERS
  // =========================================================================

  // --- 0: UPRIGHT DOUBLE BASS (Plucked gut/steel on spruce wood body) ---
  function playBass(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var freq = midiToHz(ev.midi);
    var dur = Math.max(0.18, ev.dur * beatSec);
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.72));
    var t = Math.max(ctx.currentTime, when);

    var outGain = ctx.createGain();
    outGain.gain.setValueAtTime(0.0001, t);
    outGain.gain.linearRampToValueAtTime(0.235 * vel, t + 0.014);
    outGain.gain.exponentialRampToValueAtTime(0.205 * vel, t + Math.min(0.32, dur * 0.48));
    outGain.gain.exponentialRampToValueAtTime(0.105 * vel, t + dur);
    outGain.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.28);

    // Gentle sub-rumble highpass + open wooden dynamic lowpass + spruce/bridge/fingerboard presence
    // Gives unmistakable upright finger & gut-string clarity in 400-1500 Hz on phone speakers
    var hpf = ctx.createBiquadFilter();
    hpf.type = "highpass";
    hpf.frequency.value = 52;
    hpf.Q.value = 0.7;

    var lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.setValueAtTime(2450 + 550 * vel, t);
    lpf.frequency.exponentialRampToValueAtTime(1060 + 240 * vel, t + Math.min(0.52, dur * 0.75));
    lpf.Q.value = 0.72;

    var body1 = ctx.createBiquadFilter();
    body1.type = "peaking";
    body1.frequency.value = 155;
    body1.Q.value = 1.2;
    body1.gain.value = 0.4;

    var body2 = ctx.createBiquadFilter();
    body2.type = "peaking";
    body2.frequency.value = 540;
    body2.Q.value = 1.25;
    body2.gain.value = 5.8;

    var body3 = ctx.createBiquadFilter();
    body3.type = "peaking";
    body3.frequency.value = 1020;
    body3.Q.value = 1.35;
    body3.gain.value = 5.2;

    var panner = createPanner(ctx, pan);
    hpf.connect(lpf);
    lpf.connect(body1);
    body1.connect(body2);
    body2.connect(body3);
    body3.connect(outGain);
    outGain.connect(panner);

    var dryG = ctx.createGain();
    dryG.gain.value = 0.85;
    panner.connect(dryG);
    dryG.connect(dest);

    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.15;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    // 6-harmonic plucked acoustic upright bass: warm low body + organic 4th-6th partials (400-1200 Hz)
    // with natural +12c pluck tension drop over 42ms
    var harmonics = [
      { mult: 1, amp: 0.25, decay: dur + 0.24 },
      { mult: 2, amp: 0.37, decay: Math.min(dur + 0.18, 1.45) },
      { mult: 3, amp: 0.31, decay: Math.min(dur * 0.90, 1.05) },
      { mult: 4, amp: 0.29, decay: Math.min(dur * 0.80, 0.85) },
      { mult: 5, amp: 0.24, decay: Math.min(dur * 0.70, 0.68) },
      { mult: 6, amp: 0.18, decay: Math.min(dur * 0.60, 0.54) }
    ];
    for (var i = 0; i < harmonics.length; i++) {
      var h = harmonics[i];
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * h.mult * 1.007, t);
      osc.frequency.exponentialRampToValueAtTime(freq * h.mult, t + 0.042);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(h.amp, t + 0.009);
      g.gain.exponentialRampToValueAtTime(0.0001, t + h.decay + 0.04);

      osc.connect(g);
      g.connect(hpf);
      osc.start(t);
      osc.stop(t + h.decay + 0.06);
    }

    // Quiet octave-above plucked gut-string harmonic voice (2*f, 4*f, 6*f, 8*f)
    // Gives small phone speakers unambiguous pitch while blending like natural upright overtones
    var octFreq = freq * 2.0 * 1.00045; // +0.8c organic sympathetic shimmer
    var octBus = ctx.createGain();
    octBus.gain.value = 0.62;
    var octHp = ctx.createBiquadFilter();
    octHp.type = "highpass";
    octHp.frequency.value = 260;
    octHp.Q.value = 0.7;
    var octLp = ctx.createBiquadFilter();
    octLp.type = "lowpass";
    octLp.frequency.setValueAtTime(2200 + 400 * vel, t);
    octLp.frequency.exponentialRampToValueAtTime(1280, t + Math.min(0.48, dur * 0.72));
    octLp.Q.value = 0.7;
    octBus.connect(octHp);
    octHp.connect(octLp);
    octLp.connect(body2);

    var octPartials = [
      { mult: 1, amp: 0.30, decay: Math.min(dur + 0.12, 1.15) },
      { mult: 2, amp: 0.52, decay: Math.min(dur * 0.88, 0.98) },
      { mult: 3, amp: 0.42, decay: Math.min(dur * 0.76, 0.76) },
      { mult: 4, amp: 0.24, decay: Math.min(dur * 0.60, 0.54) },
      { mult: 5, amp: 0.11, decay: Math.min(dur * 0.44, 0.36) }
    ];
    for (var oi = 0; oi < octPartials.length; oi++) {
      var oh = octPartials[oi];
      var oOsc = ctx.createOscillator();
      var oG = ctx.createGain();
      oOsc.type = "sine";
      oOsc.frequency.setValueAtTime(octFreq * oh.mult * 1.006, t);
      oOsc.frequency.exponentialRampToValueAtTime(octFreq * oh.mult, t + 0.036);

      oG.gain.setValueAtTime(0.0001, t);
      oG.gain.linearRampToValueAtTime(oh.amp, t + 0.011);
      oG.gain.exponentialRampToValueAtTime(0.0001, t + oh.decay + 0.04);

      oOsc.connect(oG);
      oG.connect(octBus);
      oOsc.start(t);
      oOsc.stop(t + oh.decay + 0.06);
    }

    // Tactile finger-on-gut-string pluck transient (bandpass 1000 Hz spanning 650-1450 Hz, ~28ms)
    var pNoise = ctx.createBufferSource();
    pNoise.buffer = res.airBuf;
    pNoise.loop = true;
    var pBp = ctx.createBiquadFilter();
    pBp.type = "bandpass";
    pBp.frequency.value = 1000;
    pBp.Q.value = 1.1;
    var pGain = ctx.createGain();
    pGain.gain.setValueAtTime(0.0001, t);
    pGain.gain.linearRampToValueAtTime(0.26 * vel, t + 0.0035);
    pGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    pNoise.connect(pBp);
    pBp.connect(pGain);
    pGain.connect(body2);
    pNoise.start(t, (ev.beat * 0.13) % 1.2, 0.048);

    // Subtle fingerboard wood thump (145 -> 76 Hz sine, 24ms)
    var thump = ctx.createOscillator();
    var tGain = ctx.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(145, t);
    thump.frequency.exponentialRampToValueAtTime(76, t + 0.024);
    tGain.gain.setValueAtTime(0.0001, t);
    tGain.gain.linearRampToValueAtTime(0.065 * vel, t + 0.004);
    tGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
    thump.connect(tGain);
    tGain.connect(outGain);
    thump.start(t);
    thump.stop(t + 0.036);
  }

  // --- 1: JAZZ BRUSHED DRUMS (Swirls, Taps, Felt Kick, Bronze Ride, Rim) ---
  function playDrum(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var kind = ev.kind || ev.type || "swirl";
    var dur = Math.max(0.08, (ev.dur || 0.5) * beatSec);
    var vel = Math.max(0.08, Math.min(1, ev.vel || 0.45));
    var t = Math.max(ctx.currentTime, when);

    var panner = createPanner(ctx, pan);
    var dryG = ctx.createGain();
    dryG.gain.value = 0.78;
    panner.connect(dryG);
    dryG.connect(dest);
    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.22;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    var noiseOffset = ((ev.beat || 0) * 0.271) % 1.1;

    if (kind === "swirl") {
      // Continuous figure-8 wire brush sweep across coated snare head (feathery 1.5-6kHz air, soft >7.5kHz)
      var src = ctx.createBufferSource();
      src.buffer = res.airBuf;
      src.loop = true;

      var bpBody = ctx.createBiquadFilter();
      bpBody.type = "bandpass";
      bpBody.frequency.value = 980;
      bpBody.Q.value = 1.2;

      var bp1 = ctx.createBiquadFilter();
      bp1.type = "bandpass";
      bp1.frequency.setValueAtTime(1950, t);
      bp1.frequency.exponentialRampToValueAtTime(3100, t + dur * 0.55);
      bp1.frequency.exponentialRampToValueAtTime(2100, t + dur);
      bp1.Q.value = 1.25;

      var bp2 = ctx.createBiquadFilter();
      bp2.type = "bandpass";
      bp2.frequency.setValueAtTime(4100, t);
      bp2.frequency.exponentialRampToValueAtTime(5300, t + dur * 0.6);
      bp2.frequency.exponentialRampToValueAtTime(4200, t + dur);
      bp2.Q.value = 1.45;

      var softTop = ctx.createBiquadFilter();
      softTop.type = "lowpass";
      softTop.frequency.value = 7200;
      softTop.Q.value = 0.6;

      var gBody = ctx.createGain();
      gBody.gain.value = 0.28;
      var g1 = ctx.createGain();
      g1.gain.value = 0.64;
      var g2 = ctx.createGain();
      g2.gain.value = 0.36;

      var env = ctx.createGain();
      var peak = 0.42 * vel;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak * 0.72, t + dur * 0.18);
      env.gain.linearRampToValueAtTime(peak, t + dur * 0.52);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.04);

      src.connect(bpBody);
      src.connect(bp1);
      src.connect(bp2);
      bpBody.connect(gBody); gBody.connect(softTop);
      bp1.connect(g1); g1.connect(softTop);
      bp2.connect(g2); g2.connect(softTop);
      softTop.connect(env);
      env.connect(panner);

      src.start(t, noiseOffset, dur + 0.06);
    } else if (kind === "tap") {
      // Crisp swept jazz brush tap + coated snare head body warmth
      var nSrc = ctx.createBufferSource();
      nSrc.buffer = res.airBuf;
      nSrc.loop = true;

      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(3200, t);
      bp.frequency.exponentialRampToValueAtTime(1650, t + 0.06);
      bp.Q.value = 1.15;

      var tLp = ctx.createBiquadFilter();
      tLp.type = "lowpass";
      tLp.frequency.value = 6800;
      tLp.Q.value = 0.6;

      var nEnv = ctx.createGain();
      nEnv.gain.setValueAtTime(0.0001, t);
      nEnv.gain.linearRampToValueAtTime(0.54 * vel, t + 0.006);
      nEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

      nSrc.connect(bp);
      bp.connect(tLp);
      tLp.connect(nEnv);
      nEnv.connect(panner);
      nSrc.start(t, noiseOffset, 0.12);

      // Coated snare head resonance
      var body = ctx.createOscillator();
      var bEnv = ctx.createGain();
      body.type = "sine";
      body.frequency.setValueAtTime(195, t);
      body.frequency.exponentialRampToValueAtTime(148, t + 0.055);
      bEnv.gain.setValueAtTime(0.0001, t);
      bEnv.gain.linearRampToValueAtTime(0.22 * vel, t + 0.004);
      bEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.072);
      body.connect(bEnv);
      bEnv.connect(panner);
      body.start(t);
      body.stop(t + 0.082);
    } else if (kind === "kick") {
      // Warm jazz felt beater kick (soft calfskin thump, balanced with brushes, audible on phones)
      var kOsc = ctx.createOscillator();
      var kEnv = ctx.createGain();
      kOsc.type = "sine";
      kOsc.frequency.setValueAtTime(98, t);
      kOsc.frequency.exponentialRampToValueAtTime(49, t + 0.075);
      kEnv.gain.setValueAtTime(0.0001, t);
      kEnv.gain.linearRampToValueAtTime(0.46 * vel, t + 0.007);
      kEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      kOsc.connect(kEnv);
      kEnv.connect(panner);
      kOsc.start(t);
      kOsc.stop(t + 0.28);

      // Warm upper head partial so kick is felt on phone speakers too
      var k2 = ctx.createOscillator();
      var k2Env = ctx.createGain();
      k2.type = "sine";
      k2.frequency.setValueAtTime(160, t);
      k2.frequency.exponentialRampToValueAtTime(98, t + 0.055);
      k2Env.gain.setValueAtTime(0.0001, t);
      k2Env.gain.linearRampToValueAtTime(0.24 * vel, t + 0.005);
      k2Env.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      k2.connect(k2Env);
      k2Env.connect(panner);
      k2.start(t);
      k2.stop(t + 0.11);

      // Felt beater wool thud
      var fSrc = ctx.createBufferSource();
      fSrc.buffer = res.pinkBuf;
      fSrc.loop = true;
      var fLp = ctx.createBiquadFilter();
      fLp.type = "lowpass";
      fLp.frequency.value = 380;
      var fEnv = ctx.createGain();
      fEnv.gain.setValueAtTime(0.0001, t);
      fEnv.gain.linearRampToValueAtTime(0.26 * vel, t + 0.003);
      fEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);
      fSrc.connect(fLp);
      fLp.connect(fEnv);
      fEnv.connect(panner);
      fSrc.start(t, noiseOffset, 0.045);
    } else if (kind === "ride") {
      // Soft hand-hammered dark bronze jazz ride shimmer
      var f0 = 370;
      var ratios = [1.0, 1.48, 2.09, 2.86, 3.71, 4.92];
      var rBp = ctx.createBiquadFilter();
      rBp.type = "bandpass";
      rBp.frequency.value = 5200;
      rBp.Q.value = 0.85;

      var rLp = ctx.createBiquadFilter();
      rLp.type = "lowpass";
      rLp.frequency.value = 7400;
      rLp.Q.value = 0.6;

      var rEnv = ctx.createGain();
      var rDur = Math.max(0.28, Math.min(1.0, dur));
      rEnv.gain.setValueAtTime(0.0001, t);
      rEnv.gain.linearRampToValueAtTime(0.22 * vel, t + 0.008);
      rEnv.gain.exponentialRampToValueAtTime(0.0001, t + rDur);

      rBp.connect(rLp);
      rLp.connect(rEnv);
      rEnv.connect(panner);

      for (var r = 0; r < ratios.length; r++) {
        var rOsc = ctx.createOscillator();
        rOsc.type = "triangle";
        rOsc.frequency.value = f0 * ratios[r] * 3.4;
        var rg = ctx.createGain();
        rg.gain.value = 0.19;
        rOsc.connect(rg);
        rg.connect(rBp);
        rOsc.start(t);
        rOsc.stop(t + rDur + 0.03);
      }

      // Delicate stick-tip bronze ping air
      var aSrc = ctx.createBufferSource();
      aSrc.buffer = res.airBuf;
      aSrc.loop = true;
      var aBp = ctx.createBiquadFilter();
      aBp.type = "bandpass";
      aBp.frequency.value = 5100;
      aBp.Q.value = 1.5;
      var aEnv = ctx.createGain();
      aEnv.gain.setValueAtTime(0.0001, t);
      aEnv.gain.linearRampToValueAtTime(0.24 * vel, t + 0.005);
      aEnv.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.26, rDur * 0.52));
      aSrc.connect(aBp);
      aBp.connect(aEnv);
      aEnv.connect(panner);
      aSrc.start(t, noiseOffset, 0.30);
    } else if (kind === "rim") {
      // Woody cross-stick rim knock (820 Hz & 1640 Hz)
      var freqs = [820, 1640];
      var amps = [0.22, 0.12];
      for (var k = 0; k < freqs.length; k++) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = freqs[k];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(amps[k] * vel, t + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
        o.connect(g);
        g.connect(panner);
        o.start(t);
        o.stop(t + 0.036);
      }
      var wSrc = ctx.createBufferSource();
      wSrc.buffer = res.airBuf;
      wSrc.loop = true;
      var wBp = ctx.createBiquadFilter();
      wBp.type = "bandpass";
      wBp.frequency.value = 1320;
      wBp.Q.value = 2.8;
      var wEnv = ctx.createGain();
      wEnv.gain.setValueAtTime(0.0001, t);
      wEnv.gain.linearRampToValueAtTime(0.15 * vel, t + 0.002);
      wEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
      wSrc.connect(wBp);
      wBp.connect(wEnv);
      wEnv.connect(panner);
      wSrc.start(t, noiseOffset, 0.035);
    }
  }

  // --- 2 & 3: CLOSE-MIC'D FELT UPRIGHT PIANO (Left Hand & Right Hand) ---
  function playPiano(ctx, res, dest, wetDest, partId, ev, when, beatSec, pan) {
    var notes = Array.isArray(ev.midi) ? ev.midi : [ev.midi];
    var dur = Math.max(0.18, ev.dur * beatSec);
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.62));
    var isRoll = ev.art === "roll" && notes.length > 1;
    var spread = isRoll ? 0.021 : 0.004;
    var voiceScale = 1 / Math.pow(notes.length, 0.56);

    var soundboard = ctx.createBiquadFilter();
    soundboard.type = "peaking";
    soundboard.frequency.value = partId === 2 ? 320 : 640;
    soundboard.Q.value = 1.2;
    soundboard.gain.value = partId === 2 ? 2.6 : 1.9;

    var panner = createPanner(ctx, pan);
    soundboard.connect(panner);

    var dryG = ctx.createGain();
    dryG.gain.value = 0.76;
    panner.connect(dryG);
    dryG.connect(dest);
    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.24;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    var detunes = [-0.6, 0.0, 0.7];
    var baseAmp = (partId === 2 ? 0.245 : 0.235) * vel * voiceScale;

    for (var n = 0; n < notes.length; n++) {
      var midi = notes[n];
      var freq = midiToHz(midi);
      var t = Math.max(ctx.currentTime, when + n * spread);
      // Higher piano strings naturally decay a little faster than low strings
      var pitchDecayFactor = Math.max(0.55, Math.min(1.25, 64 / midi));
      var singDur = dur + 0.52 * pitchDecayFactor;

      // Velocity-coupled dynamic lowpass (warm felt strike -> mellow wooden singing tail)
      var lpf = ctx.createBiquadFilter();
      lpf.type = "lowpass";
      var startCut = Math.min(5400, Math.max(1050, freq * (3.2 + vel * 4.2)));
      var endCut = Math.min(2800, Math.max(540, freq * 2.25));
      lpf.frequency.setValueAtTime(startCut, t);
      lpf.frequency.exponentialRampToValueAtTime(endCut, t + 0.44);
      lpf.Q.value = 0.65;

      // Two-stage acoustic piano envelope: prompt strike -> warm singing aftersound -> damper release
      var env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(baseAmp, t + 0.008);
      env.gain.exponentialRampToValueAtTime(baseAmp * 0.58, t + Math.min(0.28, dur * 0.45));
      env.gain.exponentialRampToValueAtTime(baseAmp * 0.24, t + dur);
      env.gain.exponentialRampToValueAtTime(0.0001, t + singDur);

      lpf.connect(env);
      env.connect(soundboard);

      for (var d = 0; d < detunes.length; d++) {
        var osc = ctx.createOscillator();
        osc.setPeriodicWave(res.waves.pianoWave);
        osc.frequency.value = freq;
        osc.detune.value = detunes[d];
        var og = ctx.createGain();
        og.gain.value = 0.34;
        osc.connect(og);
        og.connect(lpf);
        osc.start(t);
        osc.stop(t + singDur + 0.04);
      }

      // Soft felt hammer thud + delicate wooden key knock (first 16ms)
      var hSrc = ctx.createBufferSource();
      hSrc.buffer = res.pinkBuf;
      hSrc.loop = true;
      var hLp = ctx.createBiquadFilter();
      hLp.type = "lowpass";
      hLp.frequency.value = 1150 + vel * 950;
      var hEnv = ctx.createGain();
      hEnv.gain.setValueAtTime(0.0001, t);
      hEnv.gain.linearRampToValueAtTime(0.11 * vel * voiceScale, t + 0.003);
      hEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.017);
      hSrc.connect(hLp);
      hLp.connect(hEnv);
      hEnv.connect(soundboard);
      hSrc.start(t, (midi * 0.11 + n * 0.07) % 1.8, 0.03);

      if (n === 0) {
        var knock = ctx.createOscillator();
        var kEnv = ctx.createGain();
        knock.type = "sine";
        knock.frequency.value = 460;
        kEnv.gain.setValueAtTime(0.0001, t);
        kEnv.gain.linearRampToValueAtTime(0.042 * vel, t + 0.002);
        kEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
        knock.connect(kEnv);
        kEnv.connect(soundboard);
        knock.start(t);
        knock.stop(t + 0.024);
      }
    }
  }

  // --- 4: WARM CHAMBER STRINGS (Cello + Viola + Violin Ensemble) ---
  function playStrings(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var notes = Array.isArray(ev.midi) ? ev.midi : [ev.midi];
    var dur = Math.max(0.35, ev.dur * beatSec);
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.58));
    var t = Math.max(ctx.currentTime, when);
    var voiceScale = 1 / Math.pow(notes.length, 0.54);

    // Warm wooden-body resonant formant chain (zero sawtooth buzz >4kHz)
    var lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.value = 2300 + 350 * vel;
    lpf.Q.value = 0.65;

    var wood1 = ctx.createBiquadFilter();
    wood1.type = "peaking";
    wood1.frequency.value = 265;
    wood1.Q.value = 1.5;
    wood1.gain.value = 2.8;

    var wood2 = ctx.createBiquadFilter();
    wood2.type = "peaking";
    wood2.frequency.value = 530;
    wood2.Q.value = 1.7;
    wood2.gain.value = 2.2;

    var bridge = ctx.createBiquadFilter();
    bridge.type = "peaking";
    bridge.frequency.value = 1150;
    bridge.Q.value = 1.9;
    bridge.gain.value = 1.4;

    var atk = Math.min(0.36, dur * 0.38);
    var rel = 0.58;
    var env = ctx.createGain();
    var peak = 0.255 * vel * voiceScale;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak * 0.85, t + atk);
    env.gain.linearRampToValueAtTime(peak, t + Math.min(dur * 0.65, atk + 0.55));
    env.gain.linearRampToValueAtTime(peak * 0.80, t + dur);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);

    var panner = createPanner(ctx, pan);
    lpf.connect(wood1);
    wood1.connect(wood2);
    wood2.connect(bridge);
    bridge.connect(env);
    env.connect(panner);

    var dryG = ctx.createGain();
    dryG.gain.value = 0.62;
    panner.connect(dryG);
    dryG.connect(dest);
    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.38;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    // Natural delayed vibrato LFO (5.25 Hz, blooming after 260ms)
    var vibOsc = ctx.createOscillator();
    var vibGain = ctx.createGain();
    vibOsc.type = "sine";
    vibOsc.frequency.value = 5.25;
    vibGain.gain.setValueAtTime(0.0001, t);
    vibGain.gain.setValueAtTime(0.0001, t + Math.min(0.26, dur * 0.3));
    vibGain.gain.linearRampToValueAtTime(7.5, t + Math.min(0.75, dur * 0.7));
    vibOsc.connect(vibGain);
    vibOsc.start(t);
    vibOsc.stop(t + dur + rel + 0.05);

    var detunes = [-5.5, 0.6, 5.2];
    for (var n = 0; n < notes.length; n++) {
      var freq = midiToHz(notes[n]);
      for (var d = 0; d < detunes.length; d++) {
        var osc = ctx.createOscillator();
        osc.setPeriodicWave(res.waves.stringWave);
        osc.frequency.value = freq;
        osc.detune.value = detunes[d];
        vibGain.connect(osc.detune);
        var og = ctx.createGain();
        og.gain.value = 0.33;
        osc.connect(og);
        og.connect(lpf);
        osc.start(t);
        osc.stop(t + dur + rel + 0.05);
      }
    }

    // Subtle rosin bow-friction breath during bow onset
    var rSrc = ctx.createBufferSource();
    rSrc.buffer = res.airBuf;
    rSrc.loop = true;
    var rBp = ctx.createBiquadFilter();
    rBp.type = "bandpass";
    rBp.frequency.value = 2350;
    rBp.Q.value = 2.4;
    var rEnv = ctx.createGain();
    rEnv.gain.setValueAtTime(0.0001, t);
    rEnv.gain.linearRampToValueAtTime(0.022 * vel, t + Math.min(0.09, atk * 0.6));
    rEnv.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.32, dur * 0.65));
    rSrc.connect(rBp);
    rBp.connect(rEnv);
    rEnv.connect(panner);
    rSrc.start(t, ((ev.beat || 0) * 0.19) % 1.2, 0.36);
  }

  // --- 5: VELVETY FLUGELHORN / WARM FRENCH HORN ---
  function playHorn(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var freq = midiToHz(ev.midi);
    var dur = Math.max(0.22, ev.dur * beatSec);
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.62));
    var t = Math.max(ctx.currentTime, when);
    var isLegato = ev.art === "legato";

    var atk = isLegato ? Math.min(0.11, dur * 0.32) : Math.min(0.085, dur * 0.28);
    var rel = 0.26;

    // Breath-pressure-coupled dynamic lowpass filter (makes brass unmistakably warm & alive!)
    var lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    var peakCut = Math.min(2350, 740 + 1320 * vel);
    lpf.frequency.setValueAtTime(isLegato ? 560 : 360, t);
    lpf.frequency.exponentialRampToValueAtTime(peakCut, t + atk + 0.06);
    lpf.frequency.exponentialRampToValueAtTime(peakCut * 0.76, t + dur);
    lpf.frequency.exponentialRampToValueAtTime(480, t + dur + rel);
    lpf.Q.value = 0.85;

    // Warm brass bell resonance (680 Hz)
    var bell = ctx.createBiquadFilter();
    bell.type = "peaking";
    bell.frequency.value = 680;
    bell.Q.value = 1.5;
    bell.gain.value = 2.8;

    // Expressive lung-breath swell on sustained phrases
    var env = ctx.createGain();
    var peak = 0.245 * vel;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak * 0.90, t + atk);
    env.gain.linearRampToValueAtTime(peak * 1.04, t + Math.min(dur * 0.55, atk + 0.45));
    env.gain.linearRampToValueAtTime(peak * 0.74, t + dur);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);

    var panner = createPanner(ctx, pan);
    lpf.connect(bell);
    bell.connect(env);
    env.connect(panner);

    var dryG = ctx.createGain();
    dryG.gain.value = 0.66;
    panner.connect(dryG);
    dryG.connect(dest);
    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.34;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    // Delayed warm brass vibrato (4.7 Hz, +-6 cents after 320ms)
    var vib = ctx.createOscillator();
    var vibG = ctx.createGain();
    vib.type = "sine";
    vib.frequency.value = 4.7;
    vibG.gain.setValueAtTime(0.0001, t);
    vibG.gain.setValueAtTime(0.0001, t + Math.min(0.32, dur * 0.45));
    vibG.gain.linearRampToValueAtTime(6.0, t + Math.min(0.70, dur * 0.85));
    vib.connect(vibG);
    vib.start(t);
    vib.stop(t + dur + rel + 0.05);

    // Primary flugelhorn voice + subtle +1.8c warm room body voice
    var dets = [0.0, 1.8];
    var amps = [0.78, 0.22];
    for (var i = 0; i < dets.length; i++) {
      var osc = ctx.createOscillator();
      osc.setPeriodicWave(res.waves.hornWave);
      osc.frequency.value = freq;
      if (!isLegato) {
        // Gentle expressive lip onset pitch scoop (-12 cents -> 0 over 50ms)
        osc.detune.setValueAtTime(-12 + dets[i], t);
        osc.detune.linearRampToValueAtTime(dets[i], t + 0.052);
      } else {
        osc.detune.setValueAtTime(dets[i], t);
      }
      vibG.connect(osc.detune);
      var og = ctx.createGain();
      og.gain.value = amps[i];
      osc.connect(og);
      og.connect(lpf);
      osc.start(t);
      osc.stop(t + dur + rel + 0.05);
    }

    // Gentle lip-air attack chuff (bandpass 1100 Hz, 34ms)
    if (!isLegato) {
      var cSrc = ctx.createBufferSource();
      cSrc.buffer = res.airBuf;
      cSrc.loop = true;
      var cBp = ctx.createBiquadFilter();
      cBp.type = "bandpass";
      cBp.frequency.value = 1100;
      cBp.Q.value = 2.2;
      var cEnv = ctx.createGain();
      cEnv.gain.setValueAtTime(0.0001, t);
      cEnv.gain.linearRampToValueAtTime(0.036 * vel, t + 0.008);
      cEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);
      cSrc.connect(cBp);
      cBp.connect(cEnv);
      cEnv.connect(panner);
      cSrc.start(t, ((ev.beat || 0) * 0.23) % 1.2, 0.05);
    }
  }

  // --- 6: CELESTA & TUNED HANDBELLS ---
  function playBells(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var notes = Array.isArray(ev.midi) ? ev.midi : [ev.midi];
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.52));
    var voiceScale = 1 / Math.pow(notes.length, 0.5);

    var lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.value = 7400;
    lpf.Q.value = 0.5;

    var panner = createPanner(ctx, pan);
    lpf.connect(panner);

    var dryG = ctx.createGain();
    dryG.gain.value = 0.56;
    panner.connect(dryG);
    dryG.connect(dest);
    if (wetDest) {
      var wetG = ctx.createGain();
      wetG.gain.value = 0.44;
      panner.connect(wetG);
      wetG.connect(wetDest);
    }

    // 5 tuned bell partials with independent natural decay times
    var ratios = [1.0, 2.0, 2.756, 4.07, 5.404];
    var amps = [0.56, 0.25, 0.10, 0.05, 0.022];
    var decays = [2.85, 1.45, 0.62, 0.34, 0.20];

    for (var n = 0; n < notes.length; n++) {
      var midi = notes[n];
      var freq = midiToHz(midi);
      var t = Math.max(ctx.currentTime, when + n * 0.014);
      // Gently shorten tail on very high notes so upper chimes sparkle without blurring
      var pitchScale = Math.max(0.65, Math.min(1.15, 84 / midi));
      var noteAmp = 0.30 * vel * voiceScale;

      for (var p = 0; p < ratios.length; p++) {
        var f = freq * ratios[p];
        if (f > ctx.sampleRate * 0.42) continue; // prevent aliasing
        var dec = decays[p] * pitchScale;
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(noteAmp * amps[p], t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
        osc.connect(g);
        g.connect(lpf);
        osc.start(t);
        osc.stop(t + dec + 0.04);
      }

      // Warm celesta wooden resonator box sub-octave bloom (keeps high chimes warm, never piercing)
      var box = ctx.createOscillator();
      var bG = ctx.createGain();
      box.type = "sine";
      box.frequency.value = freq * 0.5;
      var bDec = 1.05 * pitchScale;
      bG.gain.setValueAtTime(0.0001, t);
      bG.gain.linearRampToValueAtTime(noteAmp * 0.11, t + 0.006);
      bG.gain.exponentialRampToValueAtTime(0.0001, t + bDec);
      box.connect(bG);
      bG.connect(lpf);
      box.start(t);
      box.stop(t + bDec + 0.04);

      // Warm +1.1 Hz shimmer beating partial on fundamental (signature celesta/handbell bloom!)
      var shim = ctx.createOscillator();
      var sG = ctx.createGain();
      shim.type = "sine";
      shim.frequency.value = freq + 1.1;
      var sDec = 2.4 * pitchScale;
      sG.gain.setValueAtTime(0.0001, t);
      sG.gain.linearRampToValueAtTime(noteAmp * 0.22, t + 0.006);
      sG.gain.exponentialRampToValueAtTime(0.0001, t + sDec);
      shim.connect(sG);
      sG.connect(lpf);
      shim.start(t);
      shim.stop(t + sDec + 0.04);

      // Delicate felt mallet strike transient (4000 Hz BP, 10ms)
      var mSrc = ctx.createBufferSource();
      mSrc.buffer = res.airBuf;
      mSrc.loop = true;
      var mBp = ctx.createBiquadFilter();
      mBp.type = "bandpass";
      mBp.frequency.value = 4000;
      mBp.Q.value = 2.2;
      var mEnv = ctx.createGain();
      mEnv.gain.setValueAtTime(0.0001, t);
      mEnv.gain.linearRampToValueAtTime(0.095 * vel * voiceScale, t + 0.0018);
      mEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
      mSrc.connect(mBp);
      mBp.connect(mEnv);
      mEnv.connect(lpf);
      mSrc.start(t, (midi * 0.09) % 1.2, 0.025);
    }
  }

  // --- 7: HUMAN CHOIR SINGING "OOHS" (THE EIGHTH — HAIR STANDS UP!) ---
  function playVoices(ctx, res, dest, wetDest, ev, when, beatSec, pan) {
    var notes = Array.isArray(ev.midi) ? ev.midi : [ev.midi];
    var dur = Math.max(0.45, ev.dur * beatSec);
    var vel = Math.max(0.1, Math.min(1, ev.vel || 0.72));
    var t = Math.max(ctx.currentTime, when);
    var voiceScale = 1 / Math.pow(notes.length, 0.56);

    var atk = Math.min(0.42, dur * 0.36);
    var rel = 0.78;

    // Two staggered organic vibrato LFOs so left/right singers shimmer independently like real humans
    var vibA = ctx.createOscillator();
    var vibAG = ctx.createGain();
    vibA.type = "sine";
    vibA.frequency.value = 4.85;
    vibAG.gain.setValueAtTime(0.0001, t);
    vibAG.gain.setValueAtTime(0.0001, t + Math.min(0.26, dur * 0.28));
    vibAG.gain.linearRampToValueAtTime(10.5, t + Math.min(0.85, dur * 0.70));
    vibA.connect(vibAG);
    vibA.start(t);
    vibA.stop(t + dur + rel + 0.06);

    var vibB = ctx.createOscillator();
    var vibBG = ctx.createGain();
    vibB.type = "sine";
    vibB.frequency.value = 5.45;
    vibBG.gain.setValueAtTime(0.0001, t);
    vibBG.gain.setValueAtTime(0.0001, t + Math.min(0.34, dur * 0.34));
    vibBG.gain.linearRampToValueAtTime(11.5, t + Math.min(0.95, dur * 0.76));
    vibB.connect(vibBG);
    vibB.start(t);
    vibB.stop(t + dur + rel + 0.06);

    // Helper: build a stereo-positioned vocal-tract formant bus (/u/ blooming toward warm /o/ + 2.5kHz choral shimmer)
    function makeChoirBus(busPan, fShift) {
      var busIn = ctx.createGain();
      busIn.gain.value = 1.0;

      var f1 = ctx.createBiquadFilter();
      f1.type = "bandpass";
      f1.frequency.setValueAtTime(340 + fShift, t);
      f1.frequency.linearRampToValueAtTime(360 + fShift + vel * 55, t + Math.min(dur * 0.58, atk + 0.5));
      f1.Q.value = 3.1;

      var f2 = ctx.createBiquadFilter();
      f2.type = "bandpass";
      f2.frequency.setValueAtTime(730 + fShift * 1.5, t);
      f2.frequency.linearRampToValueAtTime(775 + fShift * 1.5 + vel * 110, t + Math.min(dur * 0.58, atk + 0.5));
      f2.frequency.linearRampToValueAtTime(715 + fShift * 1.5, t + dur + rel * 0.6);
      f2.Q.value = 4.0;

      // Singer's formant halo (~2550 Hz) gives unmistakable human air & presence above the band
      var f3 = ctx.createBiquadFilter();
      f3.type = "bandpass";
      f3.frequency.value = 2560 + fShift * 2.5;
      f3.Q.value = 3.6;

      var g1 = ctx.createGain(); g1.gain.value = 1.12;
      var g2 = ctx.createGain(); g2.gain.value = 0.78;
      var g3 = ctx.createGain(); g3.gain.value = 1.05;

      // Silky top rolloff so choral shimmer never gets syrupy or harsh
      var silk = ctx.createBiquadFilter();
      silk.type = "lowpass";
      silk.frequency.value = 3500;
      silk.Q.value = 0.55;

      var env = ctx.createGain();
      var peak = 0.195 * vel * voiceScale; // x2 stereo buses = proud, lush choral bloom without masking the band!
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak * 0.84, t + atk);
      env.gain.linearRampToValueAtTime(peak, t + Math.min(dur * 0.65, atk + 0.65));
      env.gain.linearRampToValueAtTime(peak * 0.82, t + dur);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel);

      var panner = createPanner(ctx, busPan);
      busIn.connect(f1);
      busIn.connect(f2);
      busIn.connect(f3);
      f1.connect(g1); g1.connect(silk);
      f2.connect(g2); g2.connect(silk);
      f3.connect(g3); g3.connect(silk);
      silk.connect(env);
      env.connect(panner);

      // Generous 48% hall reverb send for that spine-tingling room halo!
      var dryG = ctx.createGain();
      dryG.gain.value = 0.52;
      panner.connect(dryG);
      dryG.connect(dest);
      if (wetDest) {
        var wetG = ctx.createGain();
        wetG.gain.value = 0.48;
        panner.connect(wetG);
        wetG.connect(wetDest);
      }

      return { busIn: busIn, f1: f1, f2: f2, f3: f3 };
    }

    // Two stereo-spread singer groups centered around player 8's stage position for wide, enveloping warmth
    var choirL = makeChoirBus(Math.max(-0.9, Math.min(0.9, pan - 0.20)), -12);
    var choirR = makeChoirBus(Math.max(-0.9, Math.min(0.9, pan + 0.18)), 14);

    // 4 slightly detuned singers per chord note using Rosenberg glottal-pulse wave
    var singerDetunes = [-7.8, -2.4, 2.6, 7.6];
    for (var n = 0; n < notes.length; n++) {
      var freq = midiToHz(notes[n]);
      for (var s = 0; s < singerDetunes.length; s++) {
        var osc = ctx.createOscillator();
        osc.setPeriodicWave(res.waves.vocalWave);
        osc.frequency.value = freq;
        osc.detune.value = singerDetunes[s];
        var isLeft = (s + n) % 2 === 0;
        if (isLeft) vibAG.connect(osc.detune);
        else vibBG.connect(osc.detune);
        var sg = ctx.createGain();
        sg.gain.value = 0.50; // 2 singers per stereo bus
        osc.connect(sg);
        sg.connect(isLeft ? choirL.busIn : choirR.busIn);
        osc.start(t);
        osc.stop(t + dur + rel + 0.06);
      }
    }

    // Warm tenor/baritone chest octave undertone on 3-note climax blooms for goosebump depth
    if (notes.length >= 3) {
      var lowFreq = midiToHz(notes[0]) * 0.5;
      var tenorDets = [-3.5, 3.8];
      for (var tn = 0; tn < tenorDets.length; tn++) {
        var tOsc = ctx.createOscillator();
        tOsc.setPeriodicWave(res.waves.vocalWave);
        tOsc.frequency.value = lowFreq;
        tOsc.detune.value = tenorDets[tn];
        if (tn === 0) vibAG.connect(tOsc.detune);
        else vibBG.connect(tOsc.detune);
        var tg = ctx.createGain();
        tg.gain.value = 0.24;
        tOsc.connect(tg);
        tg.connect(tn === 0 ? choirL.busIn : choirR.busIn);
        tOsc.start(t);
        tOsc.stop(t + dur + rel + 0.06);
      }
    }

    // Aspirated human breath layer routed through the SAME vocal formants (swells softly at onset!)
    var bStart = Math.max(ctx.currentTime, t - 0.055);
    var bSrc = ctx.createBufferSource();
    bSrc.buffer = res.airBuf;
    bSrc.loop = true;
    var bEnv = ctx.createGain();
    bEnv.gain.setValueAtTime(0.0001, bStart);
    bEnv.gain.linearRampToValueAtTime(0.075 * vel, t + 0.14);
    bEnv.gain.exponentialRampToValueAtTime(0.024 * vel, t + Math.min(dur * 0.85, 1.2));
    bEnv.gain.exponentialRampToValueAtTime(0.0001, t + dur + rel * 0.5);
    bSrc.connect(bEnv);
    bEnv.connect(choirL.f1);
    bEnv.connect(choirL.f2);
    bEnv.connect(choirL.f3);
    bEnv.connect(choirR.f1);
    bEnv.connect(choirR.f2);
    bEnv.connect(choirR.f3);
    bSrc.start(bStart, ((ev.beat || 0) * 0.31) % 1.2, (t - bStart) + dur + rel * 0.55);
  }

  // Stateless dispatcher callable on both live AudioContext and OfflineAudioContext
  function triggerEvent(ctx, dest, wetDest, partId, ev, when, beatSec, pan) {
    var res = getResources(ctx);
    var bSec = beatSec || BEAT_SEC;
    var p = typeof pan === "number" ? pan : (DEFAULT_PANS[partId] || 0);
    switch (partId) {
      case 0: playBass(ctx, res, dest, wetDest, ev, when, bSec, p); break;
      case 1: playDrum(ctx, res, dest, wetDest, ev, when, bSec, p); break;
      case 2:
      case 3: playPiano(ctx, res, dest, wetDest, partId, ev, when, bSec, p); break;
      case 4: playStrings(ctx, res, dest, wetDest, ev, when, bSec, p); break;
      case 5: playHorn(ctx, res, dest, wetDest, ev, when, bSec, p); break;
      case 6: playBells(ctx, res, dest, wetDest, ev, when, bSec, p); break;
      case 7: playVoices(ctx, res, dest, wetDest, ev, when, bSec, p); break;
    }
  }

  // =========================================================================
  // SHARED ACOUSTIC MIXER BUS (Dry + Wooden Room IR + Tape Warmth + Practice Bus)
  // =========================================================================
  function getSoloGainForPart(partId) {
    if (typeof partId === "number" && partId >= 0 && partId < 8) {
      return SOLO_PART_GAINS[Math.floor(partId)] || 1.0;
    }
    return 1.0;
  }

  function createSynth(ctx, opts) {
    var res = getResources(ctx);
    var practiceEnabled = !!(opts && opts.practice);
    var initialSoloGain = (opts && typeof opts.soloGain === "number")
      ? opts.soloGain
      : getSoloGainForPart(opts ? opts.soloPart : null);

    var dryBus = ctx.createGain();
    dryBus.gain.value = 1.0;

    var wetBus = ctx.createGain();
    wetBus.gain.value = 1.0;

    var convolver = ctx.createConvolver();
    convolver.buffer = res.roomIR;

    var wetReturn = ctx.createGain();
    wetReturn.gain.value = 0.78;

    // "Next door" practice bus (muffled gently through a warm wall, ~-16 to -20 dB below active player!)
    var practiceIn = ctx.createGain();
    practiceIn.gain.value = 1.0;

    var wallLp = ctx.createBiquadFilter();
    wallLp.type = "lowpass";
    wallLp.frequency.value = 620;
    wallLp.Q.value = 0.7;

    var wallShelf = ctx.createBiquadFilter();
    wallShelf.type = "lowshelf";
    wallShelf.frequency.value = 180;
    wallShelf.gain.value = -4.0;

    var practiceGain = ctx.createGain();
    practiceGain.gain.value = practiceEnabled ? 0.072 : 0.0001;

    var practicePre = ctx.createGain();
    practicePre.gain.value = 0.88;

    var practiceWetSend = ctx.createGain();
    practiceWetSend.gain.value = 0.04 / Math.max(1.0, initialSoloGain);

    // Master chain:
    //   main (dry + wet) -> masterPre (0.88) -> subtle tape warmth -> soloGainNode -> mixBus
    //   practice -> wallLp -> wallShelf -> practiceGain -> practicePre (0.88) -> mixBus (unboosted!)
    //   mixBus -> glue comp -> protective limiter -> transparent safety ceiling -> masterGain
    var masterPre = ctx.createGain();
    masterPre.gain.value = 0.88;

    var tape = ctx.createWaveShaper();
    tape.curve = res.tapeCurve;
    tape.oversample = "2x";

    var soloGainNode = ctx.createGain();
    soloGainNode.gain.value = initialSoloGain;

    var mixBus = ctx.createGain();
    mixBus.gain.value = 1.0;

    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -12;
    comp.knee.value = 12;
    comp.ratio.value = 2.6;
    comp.attack.value = 0.012;
    comp.release.value = 0.18;

    var limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -3.5;
    limiter.knee.value = 2.0;
    limiter.ratio.value = 16.0;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.075;

    var safetyPre = ctx.createGain();
    safetyPre.gain.value = 0.25;

    var safetyClip = ctx.createWaveShaper();
    safetyClip.curve = res.safetyCurve;
    safetyClip.oversample = "4x";

    var masterGain = ctx.createGain();
    masterGain.gain.value = (opts && typeof opts.volume === "number") ? opts.volume : 0.88;

    var analyser = null;
    var analyserBuf = null;
    if (typeof ctx.createAnalyser === "function") {
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      analyserBuf = new Float32Array(analyser.fftSize);
      dryBus.connect(analyser);
    }

    dryBus.connect(masterPre);
    wetBus.connect(convolver);
    convolver.connect(wetReturn);
    wetReturn.connect(masterPre);

    masterPre.connect(tape);
    tape.connect(soloGainNode);
    soloGainNode.connect(mixBus);

    practiceIn.connect(wallLp);
    wallLp.connect(wallShelf);
    wallShelf.connect(practiceGain);
    practiceGain.connect(practicePre);
    practicePre.connect(mixBus);
    practiceGain.connect(practiceWetSend);
    practiceWetSend.connect(wetBus);

    mixBus.connect(comp);
    comp.connect(limiter);
    limiter.connect(safetyPre);
    safetyPre.connect(safetyClip);
    safetyClip.connect(masterGain);
    masterGain.connect(ctx.destination);

    function setSoloGain(g) {
      var target = Math.max(0.1, Number(g) || 1.0);
      var now = ctx.currentTime;
      soloGainNode.gain.cancelScheduledValues(now);
      if (now <= 0.001) {
        soloGainNode.gain.setValueAtTime(target, now);
        practiceWetSend.gain.setValueAtTime(0.04 / Math.max(1.0, target), now);
      } else {
        soloGainNode.gain.setValueAtTime(Math.max(0.0001, soloGainNode.gain.value), now);
        soloGainNode.gain.linearRampToValueAtTime(target, now + 0.045);
        practiceWetSend.gain.cancelScheduledValues(now);
        practiceWetSend.gain.setValueAtTime(Math.max(0.0001, practiceWetSend.gain.value), now);
        practiceWetSend.gain.linearRampToValueAtTime(0.04 / Math.max(1.0, target), now + 0.045);
      }
    }

    function setSoloPart(partId) {
      setSoloGain(getSoloGainForPart(partId));
    }

    function setPractice(on) {
      practiceEnabled = !!on;
      var now = ctx.currentTime;
      practiceGain.gain.cancelScheduledValues(now);
      practiceGain.gain.setValueAtTime(Math.max(0.0001, practiceGain.gain.value), now);
      practiceGain.gain.linearRampToValueAtTime(practiceEnabled ? 0.072 : 0.0001, now + 0.12);
    }

    function getEnergy() {
      if (!analyser || !analyserBuf) return 0;
      analyser.getFloatTimeDomainData(analyserBuf);
      var sum = 0;
      for (var i = 0; i < analyserBuf.length; i++) {
        sum += analyserBuf[i] * analyserBuf[i];
      }
      var rms = Math.sqrt(sum / analyserBuf.length);
      return Math.max(0, Math.min(1, rms * 4.2));
    }

    function trigger(partId, ev, when, beatSec, pan, isMain) {
      var targetDry = isMain === false ? practiceIn : dryBus;
      var targetWet = isMain === false ? null : wetBus;
      triggerEvent(ctx, targetDry, targetWet, partId, ev, when, beatSec, pan);
    }

    return {
      ctx: ctx,
      dryBus: dryBus,
      wetBus: wetBus,
      soloGainNode: soloGainNode,
      practiceIn: practiceIn,
      practiceGain: practiceGain,
      masterGain: masterGain,
      setSoloGain: setSoloGain,
      setSoloPart: setSoloPart,
      setPractice: setPractice,
      getEnergy: getEnergy,
      triggerEvent: trigger
    };
  }

  // =========================================================================
  // OFFLINE RENDERER (uses the exact same synth & room for film / audio tests)
  // =========================================================================
  async function renderOffline(songId, partIds, startSec, durationSec, sampleRate) {
    var score = root.EIGHT_SCORE;
    if (!score) throw new Error("EIGHT_SCORE must be loaded before renderOffline");
    var song = score.getSong(songId);
    var sr = sampleRate || 44100;
    var dur = Math.max(0.5, durationSec || 96);
    var start = startSec || 0;

    var OfflineCtx = root.OfflineAudioContext || root.webkitOfflineAudioContext;
    if (!OfflineCtx) throw new Error("OfflineAudioContext is not supported in this environment");

    var parts = partIds === "all" || !partIds ? [0, 1, 2, 3, 4, 5, 6, 7] : (Array.isArray(partIds) ? partIds : [partIds]);
    var soloPart = parts.length === 1 ? Number(parts[0]) : null;

    var octx = new OfflineCtx(2, Math.ceil(dur * sr), sr);
    var synth = createSynth(octx, { practice: false, volume: 0.88, soloPart: soloPart });
    var players = root.EIGHT_PLAYERS || [];

    var cycleSec = TOTAL_BEATS * BEAT_SEC; // 96.0s
    var firstCycle = Math.floor(start / cycleSec);
    var lastCycle = Math.floor((start + dur) / cycleSec);

    for (var cyc = firstCycle; cyc <= lastCycle; cyc++) {
      var cycStart = cyc * cycleSec;
      for (var pi = 0; pi < parts.length; pi++) {
        var pid = parts[pi];
        var list = song.events[pid] || [];
        var pan = players[pid] ? players[pid].pan : DEFAULT_PANS[pid];
        for (var e = 0; e < list.length; e++) {
          var ev = list[e];
          var evTime = cycStart + ev.beat * BEAT_SEC - start;
          if (evTime >= -0.001 && evTime < dur) {
            synth.triggerEvent(pid, ev, Math.max(0, evTime), BEAT_SEC, pan, true);
          }
        }
      }
    }
    return octx.startRendering();
  }

  // =========================================================================
  // LIVE CLOCK-LOCKED LOOKAHEAD SCHEDULER (< 5ms target sync across 8 phones)
  // =========================================================================
  var audioCtx = null;
  var synth = null;
  var running = false;
  var hiddenSuspended = false;
  var cutOff = false;
  var timerId = null;
  var activePartSet = {}; // map of partId -> true
  var activePartsSpec = null;
  var practiceMode = false;
  var targetVolume = 0.88;
  var ctxClockOffset = null; // seconds: audioCtxTime - wallClockSec
  var forceOffsetSnap = true;
  var scheduledKeys = new Set();
  var lastPrunedCycle = null;
  var clockUnsub = null;

  function normalizeParts(partSpec) {
    var set = {};
    if (partSpec === "all") {
      for (var i = 0; i < 8; i++) set[i] = true;
    } else if (Array.isArray(partSpec)) {
      for (var j = 0; j < partSpec.length; j++) {
        var id = Number(partSpec[j]);
        if (id >= 0 && id < 8) set[id] = true;
      }
    } else if (typeof partSpec === "number" && partSpec >= 0 && partSpec < 8) {
      set[Math.floor(partSpec)] = true;
    }
    return set;
  }

  function getSingleActivePart(set) {
    var keys = Object.keys(set);
    if (keys.length === 1) {
      var id = Number(keys[0]);
      if (id >= 0 && id < 8) return id;
    }
    return null;
  }

  function updateClockOffset() {
    if (!audioCtx || !root.EIGHT_CLOCK) return null;
    var wallNowMs = root.EIGHT_CLOCK.now();
    var sampleOffset = null;

    if (typeof audioCtx.getOutputTimestamp === "function") {
      try {
        var ts = audioCtx.getOutputTimestamp();
        if (ts && ts.contextTime > 0 && ts.performanceTime > 0 && typeof performance !== "undefined") {
          var perfNow = performance.now();
          var outputWallMs = wallNowMs + (ts.performanceTime - perfNow);
          sampleOffset = ts.contextTime - (outputWallMs / 1000);
        }
      } catch (_) {
        // Fallback below
      }
    }

    if (sampleOffset === null || !Number.isFinite(sampleOffset)) {
      var latency = (audioCtx.outputLatency && audioCtx.outputLatency > 0)
        ? audioCtx.outputLatency
        : (audioCtx.baseLatency || 0);
      sampleOffset = (audioCtx.currentTime - latency) - (wallNowMs / 1000);
    }

    // Snap immediately on first lock, after nudge/sync change, or after device sleep/jump > 8ms
    if (ctxClockOffset === null || forceOffsetSnap || Math.abs(sampleOffset - ctxClockOffset) > 0.008) {
      ctxClockOffset = sampleOffset;
      forceOffsetSnap = false;
    } else {
      // Gentle EMA smoothing filters out 1-2ms JS timer jitter while tracking oscillator drift
      ctxClockOffset = ctxClockOffset * 0.92 + sampleOffset * 0.08;
    }
    return ctxClockOffset;
  }

  // When joining mid-song on Strings (4) or Voices (7), softly fade in any sustained note currently underway
  function joinSustainedNotes() {
    if (!audioCtx || !synth || !root.EIGHT_CLOCK || !root.EIGHT_SCORE) return;
    var pos = root.EIGHT_CLOCK.getSongPos();
    var song = root.EIGHT_SCORE.getSong(pos.songId);
    var players = root.EIGHT_PLAYERS || [];
    var sustainedParts = [4, 7];

    for (var i = 0; i < sustainedParts.length; i++) {
      var pid = sustainedParts[i];
      var isMain = !!activePartSet[pid];
      if (!isMain && !practiceMode) continue;
      var list = song.events[pid] || [];
      var pan = players[pid] ? players[pid].pan : DEFAULT_PANS[pid];

      for (var e = 0; e < list.length; e++) {
        var ev = list[e];
        var evStartMs = pos.cycleStartMs + ev.beat * BEAT_MS;
        var evEndMs = evStartMs + ev.dur * BEAT_MS;
        if (evStartMs < pos.nowMs - 45 && evEndMs > pos.nowMs + 420) {
          var remBeats = (evEndMs - pos.nowMs) / BEAT_MS;
          var key = pos.cycleIndex + ":" + pid + ":" + e + ":join:" + (isMain ? "m" : "p");
          if (!scheduledKeys.has(key)) {
            scheduledKeys.add(key);
            synth.triggerEvent(
              pid,
              { beat: ev.beat, midi: ev.midi, dur: remBeats, vel: (ev.vel || 0.65) * 0.85, art: ev.art },
              audioCtx.currentTime + 0.025,
              BEAT_SEC,
              pan,
              isMain
            );
          }
        }
      }
    }
  }

  function scheduleTick() {
    if (!running || !audioCtx || !synth || audioCtx.state !== "running") return;
    if (!root.EIGHT_CLOCK || !root.EIGHT_SCORE) return;

    var offset = updateClockOffset();
    if (offset === null) return;

    var pos = root.EIGHT_CLOCK.getSongPos();
    var nowMs = pos.nowMs;
    var winStart = nowMs - 8;
    var winEnd = nowMs + LOOKAHEAD_MS;
    var players = root.EIGHT_PLAYERS || [];

    // Prune old scheduled keys once per cycle so memory stays tiny forever
    if (lastPrunedCycle !== pos.cycleIndex) {
      var keepPrefix0 = pos.cycleIndex + ":";
      var keepPrefix1 = (pos.cycleIndex + 1) + ":";
      scheduledKeys.forEach(function (k) {
        if (k.indexOf(keepPrefix0) !== 0 && k.indexOf(keepPrefix1) !== 0) {
          scheduledKeys.delete(k);
        }
      });
      lastPrunedCycle = pos.cycleIndex;
    }

    // Check current cycle and next cycle so the 96.000s loop boundary is 100% seamless
    for (var cOff = 0; cOff <= 1; cOff++) {
      var cycIdx = pos.cycleIndex + cOff;
      var cycStartMs = cycIdx * CYCLE_MS;
      if (cycStartMs > winEnd) continue;

      var songId = root.EIGHT_CLOCK.isAuldLangSyne(cycStartMs + 1000) ? "auld" : "original";
      var song = root.EIGHT_SCORE.getSong(songId);

      for (var pid = 0; pid < 8; pid++) {
        var isMain = !!activePartSet[pid];
        if (!isMain && !practiceMode) continue;

        var list = song.events[pid];
        if (!list) continue;
        var pan = players[pid] ? players[pid].pan : DEFAULT_PANS[pid];

        for (var e = 0; e < list.length; e++) {
          var ev = list[e];
          var targetWallMs = cycStartMs + ev.beat * BEAT_MS;
          if (targetWallMs < winStart || targetWallMs > winEnd) continue;

          var key = cycIdx + ":" + pid + ":" + e + ":" + (isMain ? "m" : "p");
          if (scheduledKeys.has(key)) continue;
          scheduledKeys.add(key);

          var idealCtxTime = (targetWallMs / 1000) + offset;
          var scheduledCtxTime = Math.max(audioCtx.currentTime + 0.004, idealCtxTime);

          synth.triggerEvent(pid, ev, scheduledCtxTime, BEAT_SEC, pan, isMain);

          if (isMain) {
            var estOutWallMs = (scheduledCtxTime - offset) * 1000;
            recordTelemetry({
              partId: pid,
              songId: songId,
              cycle: cycIdx,
              beat: ev.beat,
              targetWallMs: Number(targetWallMs.toFixed(2)),
              scheduledCtxTime: Number(scheduledCtxTime.toFixed(5)),
              estimatedOutWallMs: Number(estOutWallMs.toFixed(2)),
              driftMs: Number((estOutWallMs - targetWallMs).toFixed(2))
            });
          }
        }
      }
    }
  }

  function ensureContext() {
    if (!audioCtx) {
      var AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtx) throw new Error("Web Audio API is not available");
      audioCtx = new AudioCtx({ latencyHint: "interactive" });
      synth = createSynth(audioCtx, {
        practice: practiceMode,
        volume: targetVolume,
        soloPart: getSingleActivePart(activePartSet)
      });
      // A phone call can stop the sound while the page is still showing, and give it back later.
      audioCtx.addEventListener("statechange", function () {
        if (!running || hiddenSuspended) return;
        if (audioCtx.state !== "running") { cutOff = true; return; }
        if (!cutOff) return;
        cutOff = false;
        freshSynth();
        playOn();
      });
    }
    if (!clockUnsub && root.EIGHT_CLOCK && typeof root.EIGHT_CLOCK.onChange === "function") {
      clockUnsub = root.EIGHT_CLOCK.onChange(function () {
        // Immediately re-align scheduler to new serverCorrection or ±10ms nudge!
        forceOffsetSnap = true;
      });
    }
    return audioCtx;
  }

  var mutedState = false;

  async function start(partId, opts) {
    ensureContext();
    if (opts && typeof opts.practice === "boolean") {
      practiceMode = opts.practice;
      if (synth) synth.setPractice(practiceMode);
    }
    if (opts && typeof opts.muted === "boolean") {
      mutedState = opts.muted;
    }
    if (opts && typeof opts.volume === "number") {
      targetVolume = Math.max(0, Math.min(1, opts.volume));
    }

    activePartsSpec = partId;
    activePartSet = normalizeParts(partId);
    if (synth) synth.setSoloPart(getSingleActivePart(activePartSet));
    hiddenSuspended = false;

    if (audioCtx.state !== "running" && audioCtx.state !== "closed") {
      try { await audioCtx.resume(); } catch (_) { /* ignore */ }
    }

    var now = audioCtx.currentTime;
    synth.masterGain.gain.cancelScheduledValues(now);
    synth.masterGain.gain.setValueAtTime(Math.max(0.0001, synth.masterGain.gain.value), now);
    synth.masterGain.gain.linearRampToValueAtTime(mutedState ? 0.0001 : targetVolume, now + 0.04);

    forceOffsetSnap = true;
    running = true;
    if (!timerId) {
      timerId = setInterval(scheduleTick, TICK_MS);
    }
    scheduleTick();
    joinSustainedNotes();
    return true;
  }

  function stop() {
    running = false;
    cutOff = false;
    hiddenSuspended = false;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (audioCtx && synth) {
      var now = audioCtx.currentTime;
      synth.masterGain.gain.cancelScheduledValues(now);
      synth.masterGain.gain.setValueAtTime(Math.max(0.0001, synth.masterGain.gain.value), now);
      synth.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.035);
    }
    scheduledKeys.clear();
  }

  function setPart(partId) {
    activePartsSpec = partId;
    activePartSet = normalizeParts(partId);
    if (synth) synth.setSoloPart(getSingleActivePart(activePartSet));
    if (running) {
      scheduleTick();
      joinSustainedNotes();
    }
  }

  function getPart() {
    return activePartsSpec;
  }

  function setPractice(enabled) {
    practiceMode = !!enabled;
    if (synth) synth.setPractice(practiceMode);
    if (running) {
      scheduleTick();
      joinSustainedNotes();
    }
  }

  function getPractice() {
    return practiceMode;
  }

  function setMuted(muted) {
    mutedState = !!muted;
    if (audioCtx && synth && running && !hiddenSuspended) {
      var now = audioCtx.currentTime;
      synth.masterGain.gain.cancelScheduledValues(now);
      synth.masterGain.gain.setValueAtTime(Math.max(0.0001, synth.masterGain.gain.value), now);
      synth.masterGain.gain.linearRampToValueAtTime(mutedState ? 0.0001 : targetVolume, now + 0.035);
    }
  }

  function getMuted() {
    return mutedState;
  }

  function setVolume(v) {
    targetVolume = Math.max(0, Math.min(1, Number(v) || 0));
    if (audioCtx && synth && running && !hiddenSuspended && !mutedState) {
      var now = audioCtx.currentTime;
      synth.masterGain.gain.cancelScheduledValues(now);
      synth.masterGain.gain.setValueAtTime(Math.max(0.0001, synth.masterGain.gain.value), now);
      synth.masterGain.gain.linearRampToValueAtTime(targetVolume, now + 0.04);
    }
  }

  function resync() {
    var prevOffset = ctxClockOffset;
    forceOffsetSnap = true;
    if (running && !hiddenSuspended) {
      var nextOffset = updateClockOffset();
      if (prevOffset !== null && nextOffset !== null && Math.abs(nextOffset - prevOffset) > 0.12) {
        scheduledKeys.clear();
        scheduleTick();
        joinSustainedNotes();
      } else {
        scheduleTick();
      }
    }
  }

  function getEnergy() {
    if (!running || hiddenSuspended || mutedState || !synth) return 0;
    return synth.getEnergy();
  }

  function suspendForHidden() {
    if (!running || !audioCtx || !synth) return;
    hiddenSuspended = true;
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    var now = audioCtx.currentTime;
    synth.masterGain.gain.cancelScheduledValues(now);
    synth.masterGain.gain.setValueAtTime(Math.max(0.0001, synth.masterGain.gain.value), now);
    synth.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.03);
    setTimeout(function () {
      if (hiddenSuspended && audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(function () {});
      }
    }, 45);
  }

  // Whatever was ringing when the sound stopped is old by now. Let it go...
  function freshSynth() {
    try { synth.masterGain.disconnect(); } catch (_) { /* ignore */ }
    synth = createSynth(audioCtx, {
      practice: practiceMode,
      volume: 0,
      soloPart: getSingleActivePart(activePartSet)
    });
  }

  // ...and join the song where it is now.
  function playOn() {
    scheduledKeys.clear();
    forceOffsetSnap = true;
    var now = audioCtx.currentTime;
    synth.masterGain.gain.cancelScheduledValues(now);
    synth.masterGain.gain.setValueAtTime(0.0001, now);
    synth.masterGain.gain.linearRampToValueAtTime(mutedState ? 0.0001 : targetVolume, now + 0.05);
    if (!timerId) {
      timerId = setInterval(scheduleTick, TICK_MS);
    }
    scheduleTick();
    joinSustainedNotes();
  }

  async function resumeFromVisible() {
    if (!running || !hiddenSuspended || !audioCtx || !synth) return;
    freshSynth();
    hiddenSuspended = false;
    try {
      if (audioCtx.state !== "running" && audioCtx.state !== "closed") {
        await audioCtx.resume();
      }
    } catch (_) { /* ignore */ }
    if (!running || hiddenSuspended || timerId) return; // stopped, hidden again, or already started by a tap
    playOn();
  }

  function isRunning() {
    return running && !hiddenSuspended;
  }

  function getContext() {
    return audioCtx;
  }

  function getTelemetry() {
    return telemetry.slice();
  }

  var api = {
    start: start,
    stop: stop,
    setPart: setPart,
    getPart: getPart,
    setPractice: setPractice,
    getPractice: getPractice,
    setMuted: setMuted,
    getMuted: getMuted,
    setVolume: setVolume,
    resync: resync,
    getEnergy: getEnergy,
    suspendForHidden: suspendForHidden,
    resumeFromVisible: resumeFromVisible,
    isRunning: isRunning,
    getContext: getContext,
    getTelemetry: getTelemetry,
    createSynth: createSynth,
    createRoomIR: createRoomIR,
    triggerEvent: triggerEvent,
    renderOffline: renderOffline
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.EIGHT_ENGINE = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
