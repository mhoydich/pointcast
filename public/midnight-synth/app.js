(() => {
'use strict';
const TAPES = [{"id":"01","code":"ES-01 · 33.92°N","name":"El Segundo 00:30","loc":"Main St Sodium Glow · D Dorian","noun":33,"color":"#e05a2b","fieldLabel":"Night breeze & surf","fieldMode":"surf","bpm":84,"wave":"triangle","scale":[293.66,329.63,349.23,392,440,493.88,523.25,587.33],"chords":[[146.83,220,261.63,329.63],[130.81,196,246.94,293.66],[174.61,220,261.63,329.63],[196,246.94,293.66,349.23]],"bass":[73.42,65.41,87.31,98],"defaultNote":"Midnight on Main Street. Sodium lamps humming over an empty crosswalk."},{"id":"02","code":"TR-02 · 33.83°N","name":"Madrona Marsh","loc":"Torrance Wetland Afterglow · F Lydian","noun":788,"color":"#2cc97d","fieldLabel":"Wetland crickets","fieldMode":"crickets","bpm":76,"wave":"sine","scale":[349.23,392,440,493.88,523.25,587.33,659.25,698.46],"chords":[[174.61,220,261.63,329.63],[196,246.94,293.66,349.23],[164.81,196,246.94,293.66],[174.61,220,261.63,392]],"bass":[87.31,98,82.41,87.31],"defaultNote":"Torrance sunset fading into the reeds. Glass notes over still water."},{"id":"03","code":"DW-03 · 33.93°N","name":"Dockweiler Bonfire","loc":"Pacific Surf & Cedar Embers · G Maj7","noun":420,"color":"#e8a829","fieldLabel":"Surf + fire crackle","fieldMode":"fire","bpm":72,"wave":"triangle","scale":[392,440,493.88,587.33,659.25,739.99,783.99,880],"chords":[[196,246.94,293.66,369.99],[164.81,196,246.94,329.63],[130.81,196,246.94,329.63],[146.83,220,293.66,369.99]],"bass":[98,82.41,65.41,73.42],"defaultNote":"Salt air, cedar sparks, and low tide rolling in past midnight."},{"id":"04","code":"LX-04 · 33.94°N","name":"LAX Approach 25R","loc":"Imperial Hwy Neon & Jet Wash · A Min9","noun":209,"color":"#57b8e8","fieldLabel":"Distant jet wash","fieldMode":"jet","bpm":96,"wave":"sawtooth","scale":[220,246.94,261.63,293.66,329.63,392,440,493.88],"chords":[[110,164.81,196,246.94],[174.61,220,261.63,329.63],[130.81,196,246.94,293.66],[164.81,196,246.94,329.63]],"bass":[55,87.31,65.41,82.41],"defaultNote":"Landing lights lining up over the freeway at 12:40 AM."},{"id":"05","code":"MB-05 · 33.88°N","name":"Manhattan Pier Fog","loc":"Salt Mist & Harbor Bell · C Maj9","noun":101,"color":"#a389f4","fieldLabel":"Pier fog swell","fieldMode":"surf","bpm":68,"wave":"sine","scale":[261.63,293.66,329.63,392,440,493.88,523.25,587.33],"chords":[[130.81,196,246.94,293.66],[174.61,220,261.63,329.63],[146.83,220,261.63,329.63],[196,246.94,293.66,392]],"bass":[65.41,87.31,73.42,98],"defaultNote":"Roundhouse lights blurred in marine layer. Nobody hurrying."},{"id":"06","code":"OF-06 · 15:00 PT","name":"Friday 3PM Breakroom","loc":"1994 Office Muzak Vapor · Eb Maj7","noun":789,"color":"#ec6b8e","fieldLabel":"Fluorescent room hum","fieldMode":"crickets","bpm":88,"wave":"triangle","scale":[311.13,349.23,392,466.16,523.25,587.33,622.25,698.46],"chords":[[155.56,196,233.08,293.66],[130.81,155.56,196,233.08],[174.61,207.65,261.63,311.13],[116.54,174.61,207.65,293.66]],"bass":[77.78,65.41,87.31,58.27],"defaultNote":"The 4:30 was moved to 1998. Fresh pot in the breakroom."}];
const KEY_LABELS = ['A','S','D','F','G','H','J','K'];
let currentTape = TAPES[0], isPlaying = false, side = 'A', speedPct = 100;
let mix = {melody:78,bass:66,field:58,warmth:42}, step = 0, seqTimer = null;
const serialNum = 100 + Math.floor(Math.random()*880);
let ctx = null, masterFilter = null, masterGain = null, analyser = null, fieldGain = null, hissGain = null, fieldFilter = null;

const ensureAudio = () => {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    masterFilter = ctx.createBiquadFilter(); masterFilter.type = 'lowpass'; masterFilter.frequency.value = 5400;
    masterGain = ctx.createGain(); masterGain.gain.value = 0.72;
    analyser = ctx.createAnalyser(); analyser.fftSize = 256;
    masterFilter.connect(masterGain); masterGain.connect(analyser); analyser.connect(ctx.destination);
    const len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let b0=0,b1=0,b2=0;
    for (let i=0;i<len;i++){ const w=Math.random()*2-1; b0=.997*b0+w*.029; b1=.985*b1+w*.032; b2=.95*b2+w*.048; d[i]=(b0+b1+b2+w*.04)*.45; }
    const ns = ctx.createBufferSource(); ns.buffer = buf; ns.loop = true;
    fieldFilter = ctx.createBiquadFilter(); fieldFilter.type = 'bandpass'; fieldFilter.frequency.value = 420; fieldFilter.Q.value = 0.9;
    fieldGain = ctx.createGain(); fieldGain.gain.value = 0.0001;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 0.14; lfoG.gain.value = 260; lfo.connect(lfoG); lfoG.connect(fieldFilter.frequency); lfo.start();
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 4200;
    hissGain = ctx.createGain(); hissGain.gain.value = 0.0001;
    ns.connect(fieldFilter); fieldFilter.connect(fieldGain); fieldGain.connect(masterFilter);
    ns.connect(hp); hp.connect(hissGain); hissGain.connect(masterGain);
    ns.start();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
  applyAudioParams();
  return ctx;
};
const effectiveRate = () => (speedPct/100) * (side==='B' ? 0.78 : 1);
const applyAudioParams = () => {
  if (!ctx) return;
  const now = ctx.currentTime, w = mix.warmth/100;
  masterFilter.frequency.setTargetAtTime(Math.max(950, 7600 - w*5800)*(side==='B'?.72:1), now, 0.08);
  fieldGain.gain.setTargetAtTime(isPlaying ? (mix.field/100)*0.34 : 0.0001, now, 0.18);
  hissGain.gain.setTargetAtTime(isPlaying ? w*0.055 : 0.0001, now, 0.12);
  const fMap = {surf:380,crickets:3400,fire:780,jet:220};
  fieldFilter.frequency.setTargetAtTime(fMap[currentTape.fieldMode]||420, now, 0.25);
};
const playNote = (freq, dur, vol, wave, det) => {
  const ac = ensureAudio(); if (!ac || vol<=0.002) return;
  const now = ac.currentTime, rate = effectiveRate();
  const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain();
  o.type = wave || currentTape.wave || 'triangle'; o2.type = 'sine';
  o.frequency.setValueAtTime(freq*rate, now); o2.frequency.setValueAtTime(freq*rate*2, now);
  o.detune.setValueAtTime((det||0) + (Math.random()-.5)*(mix.warmth/100)*9, now);
  g2.gain.value = 0.16;
  g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vol, now+0.025); g.gain.exponentialRampToValueAtTime(0.0001, now+dur);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(masterFilter);
  o.start(now); o2.start(now); o.stop(now+dur+.04); o2.stop(now+dur+.04);
};
const playHat = vol => {
  const ac = ensureAudio(); if (!ac || vol<=0.002) return;
  const now = ac.currentTime, n = Math.floor(ac.sampleRate*.04), b = ac.createBuffer(1,n,ac.sampleRate), d = b.getChannelData(0);
  for (let i=0;i<n;i++) d[i]=Math.random()*2-1;
  const s = ac.createBufferSource(); s.buffer=b;
  const hp = ac.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=5800;
  const g = ac.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.0001, now+.038);
  s.connect(hp); hp.connect(g); g.connect(masterFilter); s.start(now);
};
const tickStep = () => {
  const bar = Math.floor(step/8)%4, beat = step%8, melVol = (mix.melody/100)*.22, bassVol = (mix.bass/100)*.32;
  if (beat===0 || beat===5) currentTape.chords[bar].forEach((f,i) => playNote(f, beat===0?1.6:.9, melVol*.42, currentTape.wave, (i-1.5)*4));
  if (beat===2 || beat===4 || beat===6 || (beat===7 && bar%2===1)) playNote(currentTape.scale[(bar*2+beat+(side==='B'?1:0))%currentTape.scale.length], .65, melVol*.55, 'sine', 0);
  if (beat===0 || beat===3 || beat===6) playNote(currentTape.bass[bar], beat===0?.8:.42, bassVol*(beat===0?1:.62), 'sine', 0);
  if (beat%2===1 && mix.bass>12) playHat((mix.bass/100)*.08);
  step = (step+1)%32;
};
const restartClock = () => { if (seqTimer) clearInterval(seqTimer); if (!isPlaying) return; seqTimer = setInterval(tickStep, Math.max(130, Math.round((60000/(currentTape.bpm*effectiveRate()))/2))); };

const playBtn = document.getElementById('btn-play'), stopBtn = document.getElementById('btn-stop'), sideBtn = document.getElementById('btn-side'), randBtn = document.getElementById('btn-rand'), statusEl = document.getElementById('status-line');
const setStatus = m => { if (statusEl) statusEl.textContent = m; };
const startDeck = () => { ensureAudio(); isPlaying=true; applyAudioParams(); tickStep(); restartClock(); if (playBtn){ playBtn.classList.add('is-on'); playBtn.innerHTML='■ PLAYING <small>LIVE TAPE</small>'; } setStatus('Rolling '+currentTape.name+' · Side '+side+' ('+speedPct+'% speed)'); };
const stopDeck = () => { isPlaying=false; if (seqTimer) clearInterval(seqTimer); seqTimer=null; applyAudioParams(); if (playBtn){ playBtn.classList.remove('is-on'); playBtn.innerHTML='▶ PLAY <small>START TAPE</small>'; } setStatus('Tape stopped · Press PLAY or tap keys A–K.'); };
if (playBtn) playBtn.addEventListener('click', () => isPlaying ? stopDeck() : startDeck());
if (stopBtn) stopBtn.addEventListener('click', stopDeck);
if (sideBtn) sideBtn.addEventListener('click', () => {
  side = side==='A' ? 'B' : 'A'; sideBtn.classList.toggle('is-active', side==='B');
  sideBtn.innerHTML = side==='A' ? '⇄ SIDE A <small>NORMAL</small>' : '⇄ SIDE B <small>VAPOR 0.78×</small>';
  applyAudioParams(); restartClock(); syncUrl(); setStatus(side==='B' ? 'Flipped to Side B — half-time night vapor mode.' : 'Flipped to Side A — normal studio speed.');
});

const nounBox = document.getElementById('noun-box'), tapeTitleEl = document.getElementById('tape-name'), tapeLocEl = document.getElementById('tape-loc'), serialEl = document.getElementById('serial-chip'), fieldSubEl = document.getElementById('field-sub'), noteInput = document.getElementById('note-input'), shelfEl = document.getElementById('tape-grid');
const getSerial = () => 'SBT26-' + currentTape.id + side + '-' + String(serialNum).padStart(4,'0');
const buildShareUrl = () => {
  const u = new URL(window.location.href);
  u.searchParams.set('tape', currentTape.id); u.searchParams.set('side', side); u.searchParams.set('spd', String(speedPct));
  u.searchParams.set('mix', [mix.melody,mix.bass,mix.field,mix.warmth].join(','));
  const note = (noteInput && noteInput.value.trim()) || '';
  if (note) u.searchParams.set('note', note.slice(0,90)); else u.searchParams.delete('note');
  return u.toString();
};
const syncUrl = () => { try { window.history.replaceState({}, '', buildShareUrl()); } catch(_e){} };

const renderShelf = () => {
  if (!shelfEl) return; shelfEl.innerHTML = '';
  TAPES.forEach(t => {
    const b = document.createElement('button'); b.type='button'; b.className='tape-card'+(t.id===currentTape.id?' is-loaded':''); b.style.setProperty('--tape-c', t.color);
    b.innerHTML = '<span class="tape-card__code">'+t.code+'</span><span class="tape-card__title">'+t.name+'</span><span class="tape-card__sub">'+t.fieldLabel+' · '+t.bpm+' BPM</span>';
    b.addEventListener('click', () => { loadTape(t.id, false); if (!isPlaying) startDeck(); else { applyAudioParams(); restartClock(); } });
    shelfEl.appendChild(b);
  });
};
const loadTape = (id, keepNote) => {
  currentTape = TAPES.find(t => t.id === id) || TAPES[0];
  if (tapeTitleEl) tapeTitleEl.textContent = currentTape.name;
  if (tapeLocEl) tapeLocEl.textContent = currentTape.loc;
  if (serialEl) serialEl.textContent = getSerial();
  if (fieldSubEl) fieldSubEl.textContent = currentTape.fieldLabel;
  if (noteInput && !keepNote) noteInput.value = currentTape.defaultNote;
  if (nounBox) {
    nounBox.innerHTML = '';
    const img = document.createElement('img'); img.src = 'https://noun.pics/' + currentTape.noun + '.svg'; img.alt = 'Whole Noun ' + currentTape.noun; img.width=46; img.height=46;
    img.addEventListener('error', () => { nounBox.textContent = 'N' + currentTape.noun; });
    nounBox.appendChild(img);
  }
  renderShelf(); syncUrl();
};

if (randBtn) randBtn.addEventListener('click', () => {
  const n = TAPES[Math.floor(Math.random()*TAPES.length)];
  mix = {melody:55+Math.floor(Math.random()*40),bass:40+Math.floor(Math.random()*50),field:35+Math.floor(Math.random()*55),warmth:20+Math.floor(Math.random()*65)};
  speedPct = 82+Math.floor(Math.random()*28);
  loadTape(n.id, false); syncSliders(); applyAudioParams(); restartClock();
  setStatus('Loaded random midnight mix: '+n.name+' @ '+speedPct+'%');
});

const keysRow = document.getElementById('keys-row');
const hitKey = idx => {
  playNote(currentTape.scale[idx % currentTape.scale.length], .95, Math.max(.18,(mix.melody/100)*.34), currentTape.wave, 0);
  const k = keysRow && keysRow.querySelector('[data-kidx="'+idx+'"]');
  if (k) { k.classList.add('is-hit'); setTimeout(()=>k.classList.remove('is-hit'), 130); }
};
if (keysRow) KEY_LABELS.forEach((lbl,i) => {
  const b = document.createElement('button'); b.type='button'; b.className='synth-key'; b.setAttribute('data-kidx', String(i));
  b.innerHTML = '<span>'+(i+1)+'</span>'+lbl;
  b.addEventListener('pointerdown', e => { e.preventDefault(); hitKey(i); });
  keysRow.appendChild(b);
});
document.addEventListener('keydown', e => {
  const tag = (e.target && e.target.tagName)||''; if (tag==='INPUT'||tag==='TEXTAREA') return;
  if (e.code==='Space') { e.preventDefault(); isPlaying ? stopDeck() : startDeck(); return; }
  const idx = KEY_LABELS.indexOf(e.key.toUpperCase()); if (idx>=0) hitKey(idx);
});

const bindSlider = (id, key, outId) => {
  const el = document.getElementById(id), out = document.getElementById(outId);
  if (el) el.addEventListener('input', () => { mix[key]=Number(el.value); if (out) out.textContent=mix[key]+'%'; applyAudioParams(); syncUrl(); });
};
bindSlider('f-melody','melody','v-melody'); bindSlider('f-bass','bass','v-bass'); bindSlider('f-field','field','v-field'); bindSlider('f-warmth','warmth','v-warmth');
const spEl = document.getElementById('f-speed'), spOut = document.getElementById('v-speed');
if (spEl) spEl.addEventListener('input', () => { speedPct=Number(spEl.value)||100; if (spOut) spOut.textContent=(speedPct/100).toFixed(2)+'×'; restartClock(); syncUrl(); });
const syncSliders = () => {
  [['f-melody',mix.melody,'v-melody',mix.melody+'%'],['f-bass',mix.bass,'v-bass',mix.bass+'%'],['f-field',mix.field,'v-field',mix.field+'%'],['f-warmth',mix.warmth,'v-warmth',mix.warmth+'%'],['f-speed',speedPct,'v-speed',(speedPct/100).toFixed(2)+'×']].forEach(([i,v,o,t])=>{
    const e=document.getElementById(i), oe=document.getElementById(o); if (e) e.value=String(v); if (oe) oe.textContent=t;
  });
};

const params = new URLSearchParams(window.location.search);
if (params.get('side')==='B') { side='B'; if (sideBtn){ sideBtn.classList.add('is-active'); sideBtn.innerHTML='⇄ SIDE B <small>VAPOR 0.78×</small>'; } }
const pSpd = Number(params.get('spd')); if (pSpd>=75 && pSpd<=118) speedPct=pSpd;
const pMix = params.get('mix'); if (pMix){ const a=pMix.split(',').map(Number); if (a.length===4 && a.every(n=>!Number.isNaN(n))) mix={melody:a[0],bass:a[1],field:a[2],warmth:a[3]}; }
loadTape(params.get('tape')||'01', Boolean(params.get('note')));
if (params.get('note') && noteInput) noteInput.value = params.get('note');
syncSliders();

const copyTxt = async (t, m) => { try { await navigator.clipboard.writeText(t); setStatus(m); } catch(_e){ setStatus('Share URL ready: '+t.slice(0,68)+'…'); } };
const bUrl = document.getElementById('btn-copy-url'), bLoom = document.getElementById('btn-copy-loom'), bPng = document.getElementById('btn-png');
if (bUrl) bUrl.addEventListener('click', () => copyTxt(buildShareUrl(), 'Copied shareable mixtape URL!'));
if (bLoom) bLoom.addEventListener('click', () => copyTxt('TAPE PASS · '+getSerial()+' · '+currentTape.name+' (Side '+side+', '+(speedPct/100).toFixed(2)+'×)\n"'+((noteInput&&noteInput.value.trim())||currentTape.defaultNote)+'"\nListen: '+buildShareUrl(), 'Copied Loom Tape Slip for #loom / #shortwave!'));
if (bPng) bPng.addEventListener('click', () => {
  const c = document.createElement('canvas'); c.width=1200; c.height=630; const g = c.getContext('2d');
  g.fillStyle='#f4efe4'; g.fillRect(0,0,1200,630); g.fillStyle='#1b1a18'; g.fillRect(28,28,1144,574);
  g.fillStyle=currentTape.color; g.fillRect(28,28,1144,16);
  g.fillStyle='#a8a092'; g.font='600 18px monospace'; g.fillText('SOUTH BAY MIDNIGHT SYNTH · 4-TRACK PORTASTUDIO POSTCARD', 64, 88);
  g.fillStyle='#2cc97d'; g.fillText(getSerial()+'  ·  SIDE '+side+'  ·  '+(speedPct/100).toFixed(2)+'x', 64, 118);
  g.fillStyle='#f6f1e6'; g.font='700 58px Georgia, serif'; g.fillText(currentTape.name, 64, 198);
  g.fillStyle='#e8a829'; g.font='600 22px monospace'; g.fillText(currentTape.code+'  —  '+currentTape.loc, 64, 240);
  g.fillStyle='#100f0d'; g.fillRect(64,276,520,192); g.strokeStyle='#5a544a'; g.lineWidth=3; g.strokeRect(64,276,520,192);
  [194,454].forEach((cx,i)=>{ g.beginPath(); g.arc(cx,372,i===0?54:44,0,Math.PI*2); g.fillStyle='#2a2722'; g.fill(); g.strokeStyle=currentTape.color; g.lineWidth=4; g.stroke(); g.beginPath(); g.arc(cx,372,16,0,Math.PI*2); g.fillStyle='#f4efe4'; g.fill(); });
  g.fillStyle='#e8a829'; g.font='700 15px monospace'; g.fillText('C-60 CHROME · NOUN #'+currentTape.noun, 240, 448);
  [['CH1 MELODY',mix.melody,'#e8a829'],['CH2 BASS/PULSE',mix.bass,'#e05a2b'],['CH3 COASTAL FIELD',mix.field,'#2cc97d'],['CH4 TAPE WARMTH',mix.warmth,'#57b8e8']].forEach(([l,v,col],i)=>{
    const y=290+i*46; g.fillStyle='#cfc7b8'; g.font='600 16px monospace'; g.fillText(l,630,y);
    g.fillStyle='#2c2924'; g.fillRect(630,y+8,470,18); g.fillStyle=col; g.fillRect(630,y+8,Math.round(4.7*v),18);
    g.fillStyle='#f4efe4'; g.fillText(v+'%',1110,y+22);
  });
  g.fillStyle='#f6f1e6'; g.font='italic 26px Georgia, serif';
  g.fillText(('"'+((noteInput&&noteInput.value.trim())||currentTape.defaultNote)+'"').slice(0,74), 64, 530);
  g.fillStyle='#8d8578'; g.font='500 15px monospace';
  g.fillText('POINTCAST × EL SEGUNDO · CC0 COLLECTIBLE AUDIO POSTCARD · ZERO CASH VALUE · pointcast.xyz/midnight-synth', 64, 574);
  const a = document.createElement('a'); a.download = getSerial().toLowerCase()+'.png'; a.href = c.toDataURL('image/png'); a.click();
  setStatus('Downloaded 1200×630 Postcard Cassette J-Card: '+a.download);
});

const canvas = document.getElementById('tape-canvas'), g2d = canvas ? canvas.getContext('2d') : null;
let angle = 0, tapeProg = 0.28;
const draw = () => {
  if (g2d && canvas) {
    const dpr = Math.min(window.devicePixelRatio||1,2), r = canvas.getBoundingClientRect(), w = Math.max(300,Math.round(r.width)), h = Math.max(150,Math.round(r.height));
    if (canvas.width!==w*dpr || canvas.height!==h*dpr){ canvas.width=w*dpr; canvas.height=h*dpr; }
    g2d.setTransform(dpr,0,0,dpr,0,0);
    g2d.fillStyle='#11100e'; g2d.fillRect(0,0,w,h);
    g2d.strokeStyle='#33302a'; g2d.lineWidth=1.5; g2d.strokeRect(8,8,w-16,h-16);
    g2d.fillStyle=currentTape.color; g2d.fillRect(8,8,w-16,5);
    if (isPlaying){ angle += 0.045*effectiveRate(); tapeProg = (tapeProg + 0.0005*effectiveRate())%0.85; }
    const rY=h*.44, lX=w*.26, rX=w*.74, lO=24+(1-tapeProg)*18, rO=20+tapeProg*18;
    g2d.strokeStyle='#4b3b2c'; g2d.lineWidth=2; g2d.beginPath(); g2d.moveTo(lX,rY+lO); g2d.lineTo(rX,rY+rO); g2d.stroke();
    [[lX,lO],[rX,rO]].forEach(([cx,o])=>{
      g2d.beginPath(); g2d.arc(cx,rY,o,0,Math.PI*2); g2d.fillStyle='#251e18'; g2d.fill(); g2d.strokeStyle='#4f463c'; g2d.lineWidth=1.5; g2d.stroke();
      g2d.beginPath(); g2d.arc(cx,rY,15,0,Math.PI*2); g2d.fillStyle='#f4efe4'; g2d.fill();
      g2d.save(); g2d.translate(cx,rY); g2d.rotate(angle); g2d.fillStyle='#141311';
      for (let k=0;k<3;k++){ g2d.rotate((Math.PI*2)/3); g2d.fillRect(-2.5,-14,5,7); }
      g2d.restore();
    });
    g2d.fillStyle='#1b1916'; g2d.fillRect(w*.4,rY-14,w*.2,28); g2d.strokeStyle='#3f3a33'; g2d.strokeRect(w*.4,rY-14,w*.2,28);
    g2d.fillStyle=isPlaying?'#2cc97d':'#a8a092'; g2d.font='700 10.5px monospace'; g2d.textAlign='center';
    g2d.fillText(isPlaying?'● PLAY':'SIDE '+side, w*.5, rY+4);
    const sY = h-32; g2d.strokeStyle=isPlaying?'#2cc97d':'#4a453d'; g2d.lineWidth=1.8; g2d.beginPath();
    if (analyser && isPlaying) {
      const buf = new Uint8Array(analyser.fftSize); analyser.getByteTimeDomainData(buf);
      const sl = (w-36)/buf.length;
      for (let i=0;i<buf.length;i++){ const x=18+i*sl, y=sY+((buf[i]-128)/128)*20; if (i===0) g2d.moveTo(x,y); else g2d.lineTo(x,y); }
    } else { g2d.moveTo(18,sY); g2d.lineTo(w-18,sY); }
    g2d.stroke();
  }
  window.requestAnimationFrame(draw);
};
window.requestAnimationFrame(draw);
})();