/* Pocket Prayers · The tide goes out
   Original score. Each turn changes the bass under a shared D pentatonic melody.
   Everything is synthesized here, including the reel teeth and the room. */
(() => {
  'use strict';
  const harmony = [
    [50,57,62,64,66,69,71,74,76,78],
    [47,54,59,62,66,69,71,74,76,78],
    [43,50,59,62,66,69,71,74,76,78],
    [45,52,57,62,64,69,71,74,76,81]
  ];
  const voices = [
    [2,1,3,2,1,2,3,1],
    [4,5,4,3,5,4,5,4],
    [7,6,5,7,6,7,6,5]
  ];
  const pitches = [62,69,66,74,64,71,76,57];
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const norm = n => (Number(n) || 0) & 7;
  const rand = () => 2 * Math.random() - 1;
  let ctx, bank, bus, rotor, idle, enabled = false, turn = -1, chord = harmony[0];
  const live = new Set();

  function instruments(c) {
    const rate = c.sampleRate;
    const sample = (seconds, channels, functionOfTime) => {
      const b = c.createBuffer(channels, Math.ceil(rate * seconds), rate);
      for (let i = 0; i < channels; i++) {
        const data = b.getChannelData(i);
        for (let j = 0; j < data.length; j++) data[j] = functionOfTime(j / rate, i);
      }
      return b;
    };
    const wave = partials => c.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials));
    let wash = 0, haze = 0;
    return {
      felt: wave([0,1,.16,.048,.013,.006]),
      wire: wave([0,.13,1,.42,.22,.15,.035]),
      // A 32 ms wooden escapement with a soft contact noise.
      tooth: sample(.032, 1, t => (1 - Math.exp(-2600*t)) * Math.exp(-178*t) *
        (.55*Math.sin(3470*t) + .23*Math.sin(6340*t) + rand()*.19*Math.exp(-360*t))),
      tide: sample(2.5, 1, () => wash = .93*wash + .07*rand()),
      // Uncorrelated reflections with an initial gap for the dry attack.
      room: sample(1.65, 2, (t, ch) => {
        const u = t - .024 - .006*ch;
        haze = haze*.67 + rand()*.33;
        return u <= 0 ? 0 : haze * Math.min(1, u*55) * Math.exp(-4.2*u);
      })
    };
  }

  function channel(to, volume = 1) {
    const node = ctx.createGain();
    node.gain.value = volume;
    node.connect(to);
    return node;
  }
  function mix() {
    const out = channel(ctx.destination, .94);
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -15;
    limit.knee.value = 13;
    limit.ratio.value = 3.8;
    limit.attack.value = .005;
    limit.release.value = .18;
    limit.connect(out);
    const main = channel(limit, 1.19);
    const verb = ctx.createConvolver();
    verb.buffer = bank.room;
    main.connect(verb);
    verb.connect(channel(limit, .39));
    return {main, out, verb};
  }

  // Every source, including noise, has a scheduled end. No loops or audio timers.
  function play(src, dest, t, pan, level, attack, length, bloom = false) {
    if (live.size >= 100) return;
    const env = ctx.createGain();
    const g = env.gain;
    g.setValueAtTime(0, t);
    g.linearRampToValueAtTime(level, t + attack);
    if (bloom) g.linearRampToValueAtTime(level*.72, t + length*.61);
    else g.exponentialRampToValueAtTime(level*.3, t + attack + (length-attack)*.27);
    g.exponentialRampToValueAtTime(.00001, t + length);
    g.linearRampToValueAtTime(0, t + length + .006);
    let stereo;
    if (ctx.createStereoPanner) {
      stereo = ctx.createStereoPanner();
      stereo.pan.value = pan;
      env.connect(stereo);
      stereo.connect(dest);
    } else env.connect(dest);
    src.connect(env);
    live.add(src);
    src.onended = () => {
      live.delete(src);
      src.disconnect();
      env.disconnect();
      if (stereo) stereo.disconnect();
    };
    src.start(t);
    src.stop(t + length + .012);
  }
  function partial(f,t,pan,v,a,d,w) {
    const osc = ctx.createOscillator();
    if (w) osc.setPeriodicWave(w);
    osc.frequency.value = f;
    play(osc, bus.main, t, pan, v, a, d);
  }
  function key(n,t,pan,v,d=1.8) {
    const f = hz(n);
    partial(f,t,pan,v,.009,d,bank.felt);
    partial(f*1.0016,t+.002,pan*.7,v*.32,.006,d*.38,bank.wire);
    partial(f*.9978,t+.007,pan-.08,v*.25,.024,d*1.1);
  }
  function glass(n,t,pan,v,d=2.4) {
    const f = hz(n);
    partial(f,t,pan,v,.013,d);
    partial(f*1.0035,t+.007,pan*.32,v*.29,.032,d*.90);
    partial(f*2.012,t,pan,v*.23,.005,d*.47);
    partial(f*3.86,t+.002,pan,v*.046,.005,d*.15);
  }
  function tap(t,pan,v,rate,dest=bus.main) {
    const s = ctx.createBufferSource();
    s.buffer = bank.tooth;
    s.playbackRate.value = rate;
    play(s,dest,t,pan,v,.001,.032/rate);
  }
  function breeze(t,pan,v,rate,attack,d,dest=bus.main) {
    const s = ctx.createBufferSource();
    s.buffer = bank.tide;
    s.playbackRate.value = rate;
    play(s,dest,t,pan,v,attack,d,true);
  }
  function rest() {
    if (!bus || !ctx) return;
    const t = ctx.currentTime, old = bus;
    bus = rotor = null;
    old.out.gain.setTargetAtTime(0,t,.006);
    for (const source of live) { try { source.stop(t+.035); } catch {} }
    live.clear();
    clearTimeout(idle);
    idle = setTimeout(() => {
      old.out.disconnect();
      old.verb.disconnect();
      if (!bus && ctx.state === 'running' && ctx.suspend) ctx.suspend().catch(()=>{});
    }, 48);
  }
  function resume() {
    if (!ctx || !enabled || !window.PrayQuiet.active) return false;
    if (ctx.state !== 'running' && ctx.resume) ctx.resume().catch(()=>{});
    if (!bus) bus = mix();
    return true;
  }
  function enable() {
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return false;
      if (!ctx || ctx.state === 'closed') {
        ctx = new Audio();
        if (ctx.state !== 'running') ctx.resume().catch(()=>{});
        bank = instruments(ctx);
      }
      enabled = true;
      return resume();
    } catch { enabled = false; return false; }
  }
  function cue(fn) {
    return (...args) => {
      try { if (resume()) fn(ctx.currentTime + .012,...args); }
      catch { /* Silence never blocks a turn. */ }
    };
  }
  function easeOut(t) {
    if (rotor) rotor.gain.setTargetAtTime(0,t,.016);
    rotor = null;
  }
  function spin(t) {
    easeOut(t);
    chord = harmony[++turn % harmony.length];
    rotor = channel(bus.main);
    key(chord[0],t,-.1,.165,2.32);
    key(chord[1],t+.078,.19,.088,1.94);
    tap(t,-.12,.21,.51);
    tap(t+.057,.08,.13,.74);
    breeze(t,-.38,.088,.72,.42,2.18,rotor);
    breeze(t+.11,.42,.065,.83,.51,1.98,rotor);
    for (let i=0; i<22; i++) {
      const p = i/21;
      tap(t+.11+1.63*(.61*p+.39*p*p*p), Math.sin(i*1.7)*.29,
        (.074+.012*rand())*(1-.36*p), 1.14+.11*rand()-.32*p,rotor);
    }
    for (let i=0; i<3; i++) key(chord[i+2],t+.19+i*.165,(i-1)*.27,.055-i*.007,.84);
  }
  function land(t,column,index) {
    const c = Math.min(2,norm(column)), n = pitches[norm(index)], pan = (c-1)*.39;
    tap(t,pan,.19,.62+.07*c);
    key(n,t+.012,pan,.12,1.65);
    glass(n+12,t+.024,pan,.047,1.87);
    if (c===2) easeOut(t);
  }
  function reveal(t,indices=[]) {
    easeOut(t);
    const [a,b,c] = [0,1,2].map(i=>norm(indices[i]));
    const pair = a===b || b===c || a===c;
    key(chord[0],t+.064,-.08,.137,2.6);
    key(chord[2],t+.118,.06,.091,2.18);
    glass(chord[5+(a+b)%2],t+.188,-.26,.068);
    glass(chord[7+(b+c)%2],t+.372,.25,.056);
    glass(pair ? 81 : 74,t+.63,.04,.05,2.64);
    if (a===b && b===c) glass(86,t+.93,-.14,.039,2.42);
  }
  window.PrayerSound = Object.freeze({
    enable,
    mute(value=true) { if (value) { enabled=false; rest(); } else enable(); },
    spin: cue(spin), land: cue(land), reveal: cue(reveal),
    hold: cue((t,i)=>{tap(t,0,.105,.82);key(pitches[norm(i)],t+.014,0,.103,.86);}),
    preview: cue((t,i)=>{const n=pitches[norm(i)];key(n,t,-.1,.125);glass(n+12,t+.105,.16,.052);}),
    color: cue((t,i,c,soft=false)=>{
      const n=pitches[norm(i)], pan=(c-1)*.5;
      key(n,t,pan,soft?.069:.13,2.45);
      glass(n+12,t+.045,pan,soft?.018:.04,2.15);
      if(!soft)key(n-12,t+.012,pan,.058,2.8);
    }),
    paper: cue(t=>{breeze(t,-.28,.12,1.81,.047,.26);breeze(t+.068,.25,.095,1.5,.11,.29);key(74,t+.16,.11,.076,1.44);})
  });
  document.addEventListener('pray:visibility',()=>{if(!window.PrayQuiet.active)rest();});
  window.addEventListener('pagehide',rest);
})();
