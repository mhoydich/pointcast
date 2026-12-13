/* Ether Tides. Six short scores for filtered surf, halo and struck glass.
   Use start(0…5) from a gesture. Pointer coordinates are fractions of the image. */
(() => {
  'use strict';
  if (window.TideAudio) return;
  // Each line sets the tonal center, held chord, touch keys, clock, rests (-),
  // two upper partials of the bell, decay, wave height and crest frequency.
  const scores = [
    [50,[0,7,16],[0,2,4,7,9,12,14,16,19],1.15,'3--6-5----2-4--1--', [2.004,3.01],4.5,.83,1190],
    [53,[0,12,19],[0,2,5,7,9,12,14,17,19],.86,'2-4-6--5-3---14--', [2.01,4.03],3.3,.69,1910],
    [48,[0,7,15],[0,2,3,7,10,12,14,15,19],.76,'2--34--6--5-4--12---', [2.001,2.995],3.8,.53,1470],
    [45,[0,7,14],[0,2,4,7,9,12,14,16,19],.94,'0-2-35-7---6-4-3--', [1.999,3.98],3.1,1.15,2220],
    [43,[0,12,19],[0,2,5,7,10,12,14,17,19],1.56,'3---1--4-----5-0----', [2.009,3.001],5.9,.83,695],
    [46,[0,7,15],[0,3,5,7,10,12,15,17,19],1.3,'5--4-2---3---1-0--', [2.001,3.008],5.2,.63,1040]
  ];
  let engine, selected = 0, playing = false;
  const clamp = n => Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0.5;
  const index = n => Number.isInteger(n) && scores[n] ? n : selected;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const smooth = (param, value, time, tau) => param.setTargetAtTime(value, time, tau);

  function build(c) {
    const gain = (value, dest) => {
      const g = c.createGain(); g.gain.value = value;
      if (dest) g.connect(dest);
      return g;
    };
    const filter = (type, freq, q, dest) => {
      const b = c.createBiquadFilter();
      b.type = type; b.frequency.value = freq; b.Q.value = q;
      b.connect(dest);
      return b;
    };
    const pan = (pos, dest) => {
      if (!c.createStereoPanner) return gain(1,dest);
      const p = c.createStereoPanner(); p.pan.value = pos; p.connect(dest);
      return p;
    };
    const osc = (freq, dest) => {
      const o = c.createOscillator(); o.frequency.value = freq; o.connect(dest); return o;
    };
    const lfo = (freq, amount, dest) => osc(freq, gain(amount,dest)).start();
    const master = gain(0,c.destination);
    // Soft headroom even when a finger sweeps through several pitches.
    const guard = c.createWaveShaper();
    guard.curve = Float32Array.from({length:4097}, (_,i) => .84 * Math.tanh((i/2048-1)*1.19));
    guard.connect(master);
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -17; comp.knee.value = 13; comp.ratio.value = 3;
    comp.attack.value = .008; comp.release.value = .32; comp.connect(guard);
    const bus = filter('highpass',38,.65,comp);
    const music = gain(.94,bus);
    // Short stereo room and high-frequency damping in each long return.
    const room = c.createConvolver();
    const ir = c.createBuffer(2,Math.floor(c.sampleRate*2.45),c.sampleRate);
    for (let k=0;k<2;k++) {
      const d = ir.getChannelData(k);
      for (let i=Math.floor(c.sampleRate*.024); i<d.length; i++) {
        d[i] = (2*Math.random()-1) * (1-i/d.length)**3;
      }
    }
    room.buffer = ir;
    music.connect(room);
    room.connect(filter('lowpass',3250,.45,gain(.29,bus)));
    for (let k=0;k<2;k++) {
      const echo = c.createDelay(1);
      echo.delayTime.value = k ? .589 : .371;
      const damp = filter('lowpass',2240,.4,gain(.17,pan(k?.61:-.61,bus)));
      music.connect(echo); echo.connect(damp); damp.connect(gain(.24,echo));
    }
    // Independent, offset wave sets. Noise is intrinsically aperiodic at
    // each buffer join. Continuous filters smooth the waterline across it.
    const water = [];
    for (let k=0;k<2;k++) {
      const s = c.createBufferSource();
      const noise = c.createBuffer(1,Math.floor(c.sampleRate*(3.21+k*.68)),c.sampleRate);
      const d = noise.getChannelData(0);
      for (let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
      s.buffer = noise; s.loop = true;
      const shore = gain(.12,pan(k?.64:-.64,bus));
      const swell = gain(1,shore);
      const foam = filter('lowpass',1100,.57,swell);
      const undertow = filter('lowpass',270,.58,gain(1.86,swell));
      const sea = filter('highpass',83,.62,foam);
      sea.connect(undertow); s.connect(sea);
      lfo(k?.087:.067,.46,swell.gain);
      lfo(k?.049:.032,.24,swell.gain);
      lfo(k?.087:.067,295,foam.frequency);
      water.push({shore,foam});
      s.start();
    }
    const voices = new Set();
    const e = { c, master, water, voices, i:-1, timer:0, close:0, next:0, tick:0, key:-1,
      lastTouch:-10, lastPick:-10, lastBell:-10, tone:0.52, x:.5, pad:null };
    // The pad is kept on a separate bus so that an old harmony can decay
    // into the new one without any pitches sliding between keys.
    e.bed = (i,now) => {
      if (e.pad) {
        smooth(e.pad.out.gain,0,now,.24);
        for (const o of e.pad.oscillators) o.stop(now+2);
      }
      const [root,chord] = scores[i];
      const group = gain(0,music);
      const os = [];
      chord.forEach((step,n) => {
        const pitch = hz(root+step-(n===0?12:0));
        for (const sign of [-1,1]) {
          const amp = gain([.063,.032,.022][n],pan(sign*(.12+.2*n),group));
          const o = osc(pitch,amp);
          o.detune.value = sign*(1.5+n*.42);
          o.start(now);
          os.push(o);
        }
      });
      smooth(group.gain,1,now,1.06);
      e.pad = {out:group,oscillators:os};
    };
    function bell(key,time,level,position,brightness) {
      if (voices.size >= 12) return;
      const [root,,keys,,,over,decay]=scores[e.i];
      const f = hz(root+12+keys[key]);
      const length = decay * (1.24-.047*key);
      const note = gain(1,pan(position,music));
      voices.add(note);
      const gainScale = level * Math.min(1,Math.sqrt(380/f));
      const ratios = [1,1.0019,...over];
      const amps = [1,.31,.10+.16*brightness,.035+.09*brightness];
      for (let p=0;p<ratios.length;p++) {
        const amp = gain(0,note);
        const o = osc(f*ratios[p],amp);
        const at = time+(p===1?.008:0);
        const summit = at+(p<2?.024:.009);
        const end = summit+length*[1,.86,.51,.3][p];
        amp.gain.setValueAtTime(0,at);
        amp.gain.linearRampToValueAtTime(gainScale*amps[p],summit);
        amp.gain.exponentialRampToValueAtTime(.00002,end);
        if (!p) o.onended=()=>{ voices.delete(note); note.disconnect(); };
        o.start(at); o.stop(end+.012);
      }
    }
    e.strike = (key,level) => bell(key,c.currentTime+.004,level,1.34*(e.x-.5),e.tone);
    e.schedule = () => {
      if (!playing || engine!==e || e.i<0) return;
      const [,,,unit,sequence] = scores[e.i];
      const now=c.currentTime;
      if (e.next<now) e.next = now+.018;
      while (e.next<now+.27) {
        const beat=e.tick++;
        const key=sequence[beat%sequence.length];
        if (key!=='-') bell(Number(key),e.next,.095+.021*Math.cos(beat*.69),
          .38*Math.cos(beat*1.13),.33+.15*Math.sin(beat*.31));
        e.next += unit * (1+.026*Math.sin(beat*2.21));
      }
    };
    return e;
  }
  function select(i) {
    selected=index(i);
    const e=engine;
    if (!playing || !e || selected===e.i) return;
    const now=e.c.currentTime;
    e.i=selected; e.tick=0; e.key=-1;
    e.x=.5; e.tone=.52;
    const [,,,,,,,depth,crest]=scores[selected];
    for (const {shore,foam} of e.water) {
      smooth(shore.gain,.148*depth,now,.64);
      smooth(foam.frequency,crest,now,.88);
    }
    e.bed(selected,now);
    e.next=now+.095; e.schedule();
  }
  function stop() {
    const e=engine;
    if (!e || !playing) return;
    playing=false; clearInterval(e.timer);
    smooth(e.master.gain,0,e.c.currentTime,.086);
    e.close=setTimeout(()=>{
      if (playing || engine!==e) return;
      engine=null;
      if (e.c.state!=='closed') e.c.close().catch(()=>{});
    },880);
  }
  async function start(i) {
    const AC=window.AudioContext||window.webkitAudioContext;
    if (!AC) throw new Error('Web Audio unavailable');
    if (!engine || engine.c.state==='closed') {
      const c=new AC({latencyHint:'interactive'});
      try { engine=build(c); } catch (err) { c.close().catch(()=>{}); throw err; }
    }
    const e=engine;
    clearTimeout(e.close); clearInterval(e.timer);
    playing=true;
    try {
      const ready=e.c.resume();
      select(i); smooth(e.master.gain,.91,e.c.currentTime,.27);
      e.timer=setInterval(e.schedule,160);
      await ready;
    } catch (err) { if (engine===e) stop(); throw err; }
  }
  function touch(x,y) {
    const e=engine;
    if (!playing || !e) return;
    const now=e.c.currentTime;
    if (now-e.lastTouch<.03) return;
    e.x=clamp(x); e.tone=1-clamp(y); e.lastTouch=now;
    const key=Math.round(8*e.x);
    for (const {foam} of e.water) smooth(foam.frequency,scores[e.i][8]*(.7+.76*e.tone),now,.35);
    if (e.key!==key && now-e.lastPick>.22) {
      e.key=key; e.lastPick=now;
      e.strike(key,.082+.028*e.tone);
    }
  }
  function chime() {
    const e=engine;
    if (!playing || !e) return;
    const now=e.c.currentTime;
    if (now-Math.max(e.lastPick,e.lastBell)<.15) return;
    e.lastBell=now;
    e.strike(e.key<0?5:e.key,.131);
  }
  window.TideAudio=Object.freeze({start,select,stop,touch,chime});
})();
