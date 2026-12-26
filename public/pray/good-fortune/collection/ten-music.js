/* Good Fortune • ten miniature scores for three wheels.
   Pitch numbers are semitones from each scene's tonic. No external samples. */
(() => {
  'use strict';
  const scores = [
    // Tonic, lead, harmony, reverb send, three landings, chord, opening and response.
    [50,'glass','hush',.77,[12,19,26],[0,7,16,21],
      [0,19,.28,24,.53,26,1.15,19,1.38,16,1.88,14],
      [.07,28,.42,26,.97,24,1.62,19,1.88,21,2.66,24]],
    [53,'bow','cello',.51,[7,16,21],[-5,0,7,16],
      [.05,4,.56,7,.96,14,1.71,12],
      [.07,19,.69,16,1.15,14,1.47,12,2.05,9,2.86,12]],
    [48,'horn','reed',.54,[7,15,19],[0,7,12,15],
      [.16,2,.48,3,1.14,7,1.69,10],
      [.17,15,.71,12,1.28,10,1.57,7,2.5,12]],
    [55,'box','felt',.38,[12,16,19],[-12,-5,4,7],
      [.13,19,.41,16,.71,12,1.31,7,1.61,9,1.91,12],
      [.06,24,.38,19,.68,16,1.31,19,1.63,14,2.27,12]],
    [47,'bowl','air',.91,[0,7,12],[0,7,14],
      [.03,12,1.55,19],
      [.22,24,1.33,19,2.67,12]],
    [53,'wood','reed',.29,[7,12,16],[-5,0,7,16],
      [.06,4,.25,7,.66,12,.86,9,1.06,7,1.46,4,1.67,7,2.06,9],
      [.06,19,.24,21,.65,16,.85,19,1.28,12,1.68,9,1.87,7,2.33,12]],
    [55,'pipe','hush',.49,[12,19,21],[-12,-5,4,9],
      [.11,19,.26,21,.49,24,.98,19,1.35,16,1.49,19,1.98,14],
      [.08,24,.31,21,.51,19,.9,21,1.56,16,1.73,14,2.12,12]],
    [45,'halo','vowel',1.08,[12,19,26],[0,7,15,22],
      [.09,12,1.09,19,1.81,27],
      [.13,31,.71,26,1.64,22,2.45,27,3.38,24]],
    [53,'reed','bow',.46,[12,16,19],[-5,0,7,16],
      [.02,4,.35,7,.69,9,1.02,14,1.69,12,2.03,9],
      [.03,19,.36,21,.69,19,1.04,16,1.7,14,2.03,9,2.36,12]],
    [50,'silk','hush',.71,[12,15,19],[-5,0,7,15],
      [.14,19,.6,15,.84,14,1.38,12,2.02,7],
      [.17,22,.9,19,1.23,15,1.46,14,2.13,12,2.91,7,3.18,12]]
  ];
  // Each of the eight readings carries its key to a shared link.
  const keys = [0,2,-3,5,1,-2,3,-5];
  const hz = n => 440 * 2 ** ((n-69)/12);
  const rand = () => 2*Math.random()-1;
  const clamp = x => Math.max(0,Math.min(1,x));
  const pi2 = Math.PI * 2;
  const volume = .74;
  let ctx, mix, room, output, colors, white, rain, ember, click, wheels;
  let muted = false, active = null, scene = 0, key = 0;
  const which = n => Number.isInteger(n) && scores[n] ? n : 0;
  const pitch = interval => hz(scores[scene][0] + key + interval);
  const stereo = (i,n) => (i-(n-1)/2) * 1.08/(n-1);

  function gain(to, amount=1) {
    const node = ctx.createGain();
    node.gain.value = amount;
    node.connect(to);
    return node;
  }
  function pan(pos) {
    if (!pos || !ctx.createStereoPanner) return active.bus;
    const node = ctx.createStereoPanner();
    node.pan.value = Math.min(1,Math.max(-1,pos));
    node.connect(active.bus);
    return node;
  }
  function buffer(seconds, channels, fill) {
    const b = ctx.createBuffer(channels, Math.ceil(seconds*ctx.sampleRate), ctx.sampleRate);
    for(let j=0;j<channels;j++) fill(b.getChannelData(j),ctx.sampleRate,j);
    return b;
  }
  function wave(partials) {
    return ctx.createPeriodicWave(new Float32Array(partials.length+1),new Float32Array([0,...partials]));
  }
  // Ears hear a fire as a thick bed with brief sharp edges. Water instead
  // excites many little ringing resonances whose pitch rises as they vanish.
  function texture(water) {
    return buffer(2.9,1,(data,sr)=>{
      const life = Math.round(.086*sr);
      for(let n=0;n<(water?250:58);n++) {
        const start = Math.floor(Math.random()*(data.length-life));
        const loud = (.24+Math.random()**3)*.39;
        const step = pi2*(water ? 1320+rand()*980 : 433+rand()*245)/sr;
        const fade = Math.exp(-(water?101:151)/sr);
        let amp = loud, phi = 0;
        for(let i=0;i<life;i++){
          phi += step*(1+2*i/life);
          data[start+i] += amp*(water ? .78*Math.sin(phi)+.22*rand() : .28*Math.sin(phi)+rand());
          amp *= fade;
        }
      }
    });
  }
  function build() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if(!Audio) return;
    ctx = new Audio();
    output = gain(ctx.destination,volume);
    const guard = ctx.createDynamicsCompressor();
    guard.threshold.value = -11; guard.ratio.value = 4;
    guard.attack.value = .003; guard.release.value = .24; guard.knee.value = 8;
    // Keep isolated transients from clipping if all three keys are played at once.
    const ceiling=ctx.createWaveShaper();
    ceiling.curve=Float32Array.from({length:2049},(_,i)=>{
      const x=i/1024-1, y=Math.max(0,Math.abs(x)-.7);
      return !y ? x : Math.sign(x)*(.7+.29*Math.tanh(y/.29));
    });
    guard.connect(ceiling); ceiling.connect(output);
    mix = gain(guard,1.21);
    room = ctx.createConvolver();
    room.buffer = buffer(3.8,2,(d,sr,j)=>{
      let grain = 0;
      for(let i=Math.floor(.022*sr);i<d.length;i++) {
        const u = i/d.length;
        grain += (.5-.43*u)*(rand()-grain);
        const slope=(1-u)*(1-u);
        d[i]=grain*clamp(48*u)*slope*slope;
      }
      [.014,.038,.051,.095].forEach(t=>d[Math.round(sr*(t+j*.005))]+=2.2*rand());
    });
    room.connect(mix);
    colors = {
      hush:wave([1,.31,.08,.025]),
      bow:wave([1,.44,.51,.21,.23,.09,.11,.067,.03,.032,.024]),
      cello:wave([.59,.84,.67,.45,.32,.13,.16,.105,.041,.03]),
      reed:wave([1,.19,.46,.31,.08,.11,.06,.039]),
      horn:wave([.93,.87,.5,.29,.15,.06,.034,.02]),
      pipe:wave([1,.17,.09,.03,.014]),
      air:wave([1,.04,.22,.023,.05]),
      vowel:wave([.67,.47,.63,.86,.52,.29,.13,.04,.08,.04,.03]),
      felt:wave([1,.45,.26,.024,.02,.008]),
      silk:wave([1,.36,.32,.14,.074,.023,.011,.023])
    };
    white = buffer(1.7,1,d=>{for(let i=0;i<d.length;i++)d[i]=rand()});
    click = buffer(.094,1,(d,sr)=>{
      for(let i=0;i<d.length;i++){
        const t=i/sr;
        d[i]=(.53*Math.sin(pi2*263*t)+.34*Math.sin(pi2*683*t))*Math.exp(-74*t)+rand()*.4*Math.exp(-218*t);
      }
    });
    // Ratchet teeth follow an accelerating shaft, then spread out on the way down.
    wheels = buffer(4.6,1,(d,sr)=>{
      let phase=0, air=0;
      for(let i=0;i<d.length;i++) {
        const t=i/sr;
        phase+=(6+11*clamp(t*2.7)-11*clamp((t-1.24)/2.62))/sr;
        air+=.32*(rand()-air);
        d[i]+=air*.134;
        if(phase<1) continue;
        phase-=1;
        const rate=1.64+.14*rand(),src=click.getChannelData(0);
        for(let j=0;j*rate<src.length && i+j<d.length;j++) d[i+j]+=src[Math.floor(j*rate)]*.64;
      }
    });
  }
  async function start() {
    if(muted) return false;
    try {
      if(!ctx || ctx.state==='closed') {
        active=null; colors=null; wheels=null; rain=ember=null;
        build();
      }
      if(!ctx || !wheels) return false;
      if(ctx.state!=='running') {
        const ready=ctx.resume();
        const seed=ctx.createBufferSource();
        seed.buffer=ctx.createBuffer(1,1,ctx.sampleRate);
        seed.connect(ctx.destination); seed.start();
        await ready;
      }
      return ctx.state==='running';
    } catch { return false; }
  }
  function finish() {
    if(!ctx || !active) return;
    const t=ctx.currentTime;
    active.bus.gain.setTargetAtTime(0,t,.023);
    for(const src of active.sources) try { src.stop(t+.16); } catch {}
    active=null;
  }
  function mute(value) {
    muted=!!value;
    if(muted) finish();
    if(output) output.gain.setTargetAtTime(muted?0:volume,ctx.currentTime,.014);
  }
  function select(index,reading=0) {
    finish(); scene=which(index);
    key=keys[Math.abs(Math.trunc(reading))%keys.length] || 0;
  }
  function ready() {
    if(muted || !ctx || !wheels || ctx.state==='closed')return false;
    if(!active){
      const bus=gain(mix,[.97,1.13,1.1,1.06,.83,1.11,.93,.82,.98,.92][scene]);
      bus.connect(gain(room,scores[scene][3]));
      active={bus,sources:new Set(),locks:[],wheels:[],last:[-1,-1,-1],resolved:false};
    }
    return true;
  }
  function run(src,to,t,len) {
    const sources=active.sources;
    sources.add(src);
    src.onended=()=>sources.delete(src);
    src.connect(to); src.start(t); src.stop(t+len);
  }
  function env(to,t,level,rise,hold,fall) {
    const amp=gain(to,0), v=amp.gain;
    v.setValueAtTime(0,t);
    v.linearRampToValueAtTime(level,t+rise);
    v.linearRampToValueAtTime(.75*level,t+rise+hold);
    v.exponentialRampToValueAtTime(.00002,t+rise+hold+fall);
    v.linearRampToValueAtTime(0,t+rise+hold+fall+.02);
    return amp;
  }
  function osc(to,t,f,len,color,drift=0,bend=1) {
    const src=ctx.createOscillator();
    if(color)src.setPeriodicWave(colors[color]);
    src.frequency.setValueAtTime(f*bend,t);
    if(bend!==1) src.frequency.exponentialRampToValueAtTime(f,t+Math.min(.19,len*.25));
    src.detune.setValueAtTime(drift,t);
    src.detune.linearRampToValueAtTime(drift*.47,t+len*.8);
    run(src,to,t,len);
    return src;
  }
  function noise(to,t,duration,buf=white,rate=1) {
    const src=ctx.createBufferSource();
    src.buffer=buf;src.playbackRate.value=rate;
    src.loop=duration*rate>buf.duration;
    run(src,to,t,duration);
  }
  function air(t,len,pos,vol,lo,hi,rate=1,buf=white) {
    const f=ctx.createBiquadFilter();
    f.type='bandpass'; f.Q.value=.78;
    f.frequency.setValueAtTime(lo,t);
    f.frequency.exponentialRampToValueAtTime(hi,t+len);
    f.connect(env(pan(pos),t,vol,len*.23,len*.23,len*.54));
    noise(f,t,len+.03,buf,rate);
  }
  function knock(t,pos,vol,rate) {
    noise(gain(pan(pos),vol),t,.15,click,rate);
  }
  // A slightly detuned pair with delayed, shared vibrato for the bow and wind voices.
  function sustain(color,n,t,pos,vol,rise,hold,fall) {
    const len=rise+hold+fall+.04, f=pitch(n), to=pan(pos);
    const amp=env(to,t,vol,rise,hold,fall);
    const jitter=color==='vowel'?8:4;
    const bend=color==='horn' ? .968 : color==='pipe' ? .939 : .994;
    let wobble;
    if(['bow','vowel','horn','pipe','cello'].includes(color)){
      wobble=ctx.createGain();wobble.gain.value=0;
      wobble.gain.setValueAtTime(0,t+rise*.52);
      wobble.gain.linearRampToValueAtTime(color==='pipe'?11:5,t+rise+.14);
      osc(wobble,t,4.82+rand()*.23,len);
    }
    for(const side of [-1,1]) {
      const o=osc(amp,t,f,len,color,side*jitter+rand(),bend);
      if(wobble)wobble.connect(o.detune);
    }
  }
  // Ratio, relative energy, ringing time. Small inharmonicities keep strikes tactile.
  const partials={
    glass:[[1,1,3.8],[1.005,.25,2.1],[2.03,.17,1.7],[3.94,.064,.58]],
    bowl:[[1,.92,6.8],[1.008,.56,5.3],[2.72,.27,3.65],[5.14,.087,1.61]],
    box:[[1,.88,2.85],[2.003,.35,1.78],[4.12,.23,.71],[6.23,.047,.48]],
    wood:[[1,1.17,1.78],[3.99,.46,.47],[9.86,.085,.18]],
    halo:[[1,.77,5.8],[.998,.49,6.16],[2.003,.29,3.87],[3.014,.14,2.32]]
  };
  function note(color,n,t,pos,vol,span=.54) {
    const f=pitch(n);
    if(partials[color]){
      const to=pan(pos);
      const attack=color==='halo' ? .17 : color==='bowl' ? .026 : .006;
      partials[color].forEach(([r,a,d])=>{
        if(f*r>9100)return;
        osc(env(to,t,vol*a,attack,.01,d),t,f*r,d+attack+.05);
      });
      if(color!=='halo')knock(t,pos,vol*.48,color==='wood'?1.6:2.75);
    } else if(color==='felt'||color==='silk'){
      const silk=color==='silk';
      const d=silk?3.61:2.63;
      const filter=ctx.createBiquadFilter();
      filter.type='lowpass';filter.Q.value=.62;
      filter.frequency.setValueAtTime(silk?5200:2600,t);
      filter.frequency.exponentialRampToValueAtTime(f*1.35,t+d*.43);
      filter.connect(pan(pos));
      osc(env(filter,t,vol*1.31,silk?.007:.019,.022,d),t,f,d+.09,color,2,silk?1.013:1);
      knock(t,pos,vol*.35,1.06);
    } else {
      const rise=color==='pipe'?.03:color==='horn'?.13:.094;
      sustain(color,n,t,pos,vol*.52,rise,Math.max(.03,span-rise-.17),1.05);
      if(color==='pipe') air(t,.26,pos,vol*.36,3100,1600);
    }
  }
  function line(notes,color,t,level) {
    for(let i=0;i<notes.length;i+=2){
      const span=(notes[i+2]??notes[i]+.89)-notes[i];
      note(color,notes[i+1],t+notes[i],.37*Math.sin(i*1.7),level*(i%4===0?1:.85),span);
    }
  }
  function call(t,pos,lo,hi,len,level) {
    const o=osc(env(pan(pos),t,level,len*.23,.01,len*.76),t,lo,len+.05,'pipe');
    o.frequency.exponentialRampToValueAtTime(hi,t+len*.59);
    o.frequency.exponentialRampToValueAtTime(hi*.86,t+len);
  }
  // Local soundscapes. Each is played as a short gesture during a turn.
  function field(t) {
    switch(scene){
      case 0:  // Foam, two breakers, overtones like a rubbed rim.
        for(const p of [-.64,.64]){
          air(t,4.74,p,.22,190,1720,1+p*.17);
          air(t+1.48,3.97,-p,.092,2470,287,1.26+p*.21);
        }
        sustain('air',19,t+.14,.56,.018,1.15,.1,3.86);break;
      case 1:  // Leaves and pizzicato under the bowed melody.
        air(t,3.22,-.66,.067,2100,890);
        line([.07,0,.58,7,1.08,9,1.58,4,2.09,7,2.59,12,3.08,16],'felt',t,.101);
        break;
      case 2:  // A pair of joints under each bogie and a high pressure steam release.
        air(t+.03,2.2,.64,.105,3080,350);
        air(t+.07,5.42,-.46,.34,83,152);
        for(let i=0;i<8;i++){
          const at=t+.04+i*.46;
          knock(at,-.48,.33,.69);knock(at+.122,.46,.23,.86);
          air(at,.23,.09,.15,1310,510);
        }
        sustain('horn',0,t+.92,-.69,.043,.36,.79,2.55);break;
      case 3:
        for(const p of [-.7,.72]){
          air(t,6.19,p,.26,106,232,1+p*.31);
          air(t,6.13,p,.48,1780,2610,1+p*.28,ember);
        }
        line([0,-12,.66,-5,1.25,4,1.89,-5,2.49,0,3.12,4],'felt',t,.12);break;
      case 4:
        for(const p of [-.62,.62]){
          air(t,6.88,p,.082,2800,1670,1+p*.19);
          air(t,6.82,p,.27,1860,2740,1+p*.17,rain);
        }
        break;
      case 5: { // A bee slips from left to right just behind the melody.
        const flight=pan(-.65);
        if(flight.pan){
          flight.pan.setValueAtTime(-.65,t);
          flight.pan.linearRampToValueAtTime(.68,t+2.67);
        }
        const bee=osc(env(flight,t,.043,.62,.81,2.41),t,pitch(4),4.1,'bow');
        bee.frequency.exponentialRampToValueAtTime(pitch(7),t+1.42);
        bee.frequency.exponentialRampToValueAtTime(pitch(4),t+2.36);
        osc(gain(bee.detune,24),t,23,4.1);
        air(t,3.85,-.64,.053,2160,950);
        line([0,-5,.64,0,1.41,-5,2.05,4,2.79,0,3.24,7],'wood',t,.099);break;
      }
      case 6:
        air(t,5.21,.39,.12,610,1930);
        [0,.16,.43,1.03,1.32,2.17,3.16,3.31].forEach((d,i)=>{
          call(t+.08+d,i<3?-.8:.69,1660+rand()*420,i%2?2770:1050,.12+.03*(i%3),.024);
        });
        line([.13,0,.54,4,.91,7,1.27,9,1.75,4,2.24,0,2.74,7,3.25,9],'wood',t,.093);break;
      case 7:
        air(t,5.61,-.6,.18,122,1910);
        air(t+.37,5.09,.6,.11,2510,370,.74);
        sustain('vowel',22,t+.27,.58,.042,2.1,.33,3.13);break;
      case 8:
        air(t+.15,1.56,-.56,.22,117,603);
        waltz(t,4);break;
      case 9:
        air(t,.42,.37,.074,3600,1180);
        air(t+1.52,1.2,-.55,.047,3000,650);
        line([.22,-5,1.61,0,2.66,7,3.13,3],'felt',t,.092);break;
    }
  }
  function waltz(t,bars) {
    for(let j=0;j<bars;j++){
      note('felt',j%2?0:-5,t+j,-.39,.13);
      for(const beat of [1/3,2/3]){
        note('box',4,t+j+beat,.35,.056);
        note('felt',7,t+j+beat,.4,.083);
      }
    }
  }
  function spin(index,reading=0) {
    select(index,reading);
    if(!ready())return;
    if(scene===3 && !ember)ember=texture(false);
    if(scene===4 && !rain)rain=texture(true);
    const t=ctx.currentTime+.012;
    const [,lead,pad,,,chord,intro]=scores[scene];
    knock(t,0,.33,.83);
    [.912,.983,1.08].forEach((rate,i)=>{
      const bus=gain(pan(stereo(i,3)));
      active.wheels.push(bus);
      noise(env(bus,t,.112,.17,1.98,2.12),t+i*.026,4.17,wheels,rate);
    });
    chord.slice(0,3).forEach((n,i)=>sustain(pad,n,t+i*.17,stereo(i,3),.046-.005*i,.7,1.46,4.04));
    field(t);
    line(intro,lead,t+.024,.111);
  }
  function play(i) {
    if(![0,1,2].includes(i)||!ready())return;
    const t=ctx.currentTime+.004;
    const dt=t-active.last[i];
    if(dt<.134)return;
    active.last[i]=t;
    note(scores[scene][1],scores[scene][4][i],t,stereo(i,3),.157*(.42+.58*clamp((dt-.13)/.44)),.67);
  }
  function land(i) {
    if(![0,1,2].includes(i)||!ready()||active.locks[i])return;
    active.locks[i]=true;
    const t=ctx.currentTime;
    active.wheels[i]?.gain.setTargetAtTime(0,t,.014);
    knock(t+.004,stereo(i,3),.32,1.04+i*.2);
    knock(t+.04,stereo(i,3),.107,1.2+i*.16);
    play(i);
  }
  function bloom() {
    if(!ready()||active.resolved)return;
    active.resolved=true;
    const t=ctx.currentTime+.011;
    const [,lead,pad,,,chord,,answer]=scores[scene];
    active.wheels.forEach(w=>w.gain.setTargetAtTime(0,t,.019));
    chord.forEach((n,i)=>{
      const p=stereo(i,4), at=t+i*.046;
      sustain(pad,n,at,p,.061-i*.005,.42,1.13,5.35);
      note(scene===4||scene===9?'silk':'felt',n,at,-p,.104);
    });
    if(scene===8)waltz(t,3);
    if(scene===0||scene===7)air(t,3.89,-.43,.13,2170,311,.82);
    if(scene===6)call(t+2.68,.7,1130,1980,.32,.025);
    line(answer,lead,t+.057,.134);
  }
  window.CollectionScore=Object.freeze({start,mute,spin,land,bloom,play,select,finish});
})();
