/**
 * Wellspring Iconic Living Plaza Engine (V4)
 * - 200 live animated Noun agents strolling a sunlit El Segundo coastal plaza
 * - Visible Agent-to-Agent Campfire Dialogues (pairs meet, glow-link, & trade 2-beat bubbles!)
 * - Sunlit El Segundo Guild Landmarks on the promenade
 * - Drag-to-Chime Luminous Light Ribbons that play Cmaj9 arpeggios & guide Nouns like fireflies
 * - Center-Sky Floating Spark Banner when new artworks bloom
 * - Spacebar 200-Agent Festival Burst!
 */

const LANDMARKS = [
  { id: 'atelier', label: 'THE ATELIER', x: 0.20, y: 0.43, color: '#F25C3B' },
  { id: 'sunset-downs', label: 'SUNSET DOWNS', x: 0.78, y: 0.42, color: '#102A24' },
  { id: 'main-street', label: 'MAIN STREET BENCH', x: 0.50, y: 0.52, color: '#F4B942' },
  { id: 'sound-choir', label: 'CMAJ9 SOUND LOFT', x: 0.28, y: 0.71, color: '#0E9AA7' },
  { id: 'lucky-cat', label: 'LUCKY CAT GARDEN', x: 0.73, y: 0.71, color: '#2EC4B6' },
];

export class LivingPlaza {
  constructor(canvas, { agents, onAgentClick, onPlazaClick, onRibbonNote }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onAgentClick = onAgentClick;
    this.onPlazaClick = onPlazaClick;
    this.onRibbonNote = onRibbonNote;
    this.vibe = 'sunlit';
    this.entities = [];
    this.ripples = [];
    this.petals = [];
    this.bubbles = [];
    this.arcs = []; // golden agent-to-agent conversation arcs!
    this.ribbon = []; // luminous drag-to-chime light trail!
    this.skyBanner = null;
    this.avatarCache = new Map();
    this.time = 0;
    this.raf = null;
    this.activeSpeakerId = null;
    this.dragging = false;
    this.lastRibbonNoteAt = 0;

    this._initEntities(agents || []);
    this._bindEvents();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.start();
  }

  _initEntities(agents) {
    const guildZones = {
      atelier: [0.20, 0.44],
      'sunset-downs': [0.78, 0.43],
      'loom-weavers': [0.50, 0.48],
      'sound-choir': [0.28, 0.69],
      'lucky-cat': [0.73, 0.70],
      'main-street': [0.16, 0.74],
      inventors: [0.84, 0.66],
      chroniclers: [0.50, 0.75],
    };

    this.entities = agents.map((a, i) => {
      const [zx, zy] = guildZones[a.guildId] || [0.5, 0.55];
      const angle = (i * 2.39996) % (Math.PI * 2);
      const spread = 0.045 + ((i * 17) % 100) / 560;
      const x = Math.max(0.05, Math.min(0.95, zx + Math.cos(angle) * spread));
      const y = Math.max(0.28, Math.min(0.85, zy + Math.sin(angle) * spread * 0.72));
      const entity = {
        agent: a,
        id: a.id,
        nounId: a.nounId,
        handle: a.handle,
        guildId: a.guildId,
        color: (a.palette && a.palette[0]) || '#F25C3B',
        accent: (a.palette && a.palette[1]) || '#F4B942',
        x,
        y,
        homeX: x,
        homeY: y,
        tx: x,
        ty: y,
        bobPhase: (i * 0.7) % (Math.PI * 2),
        excitedUntil: 0,
        scale: i < 45 ? 1.02 : 0.84,
      };
      if (i < 85) this._loadAvatar(a.nounId);
      return entity;
    });
  }

  _loadAvatar(nounId) {
    if (this.avatarCache.has(nounId)) return this.avatarCache.get(nounId);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://noun.pics/${nounId}.svg`;
    const rec = { img, loaded: false };
    img.onload = () => { rec.loaded = true; };
    this.avatarCache.set(nounId, rec);
    return rec;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(window.innerWidth * dpr));
    const h = Math.max(320, Math.floor(window.innerHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.dpr = dpr;
  }

  setVibe(vibe) {
    this.vibe = vibe || 'sunlit';
  }

  setActiveSpeaker(agentId, text) {
    this.activeSpeakerId = agentId;
    const ent = this.entities.find((e) => e.id === agentId);
    if (ent && text) {
      this._loadAvatar(ent.nounId);
      ent.excitedUntil = performance.now() + 5000;
      this.addBubble(ent, text, 5200, true);
      this.addRipple(ent.x, ent.y, ent.color);
    }
  }

  addBubble(entity, text, duration = 4200, pinned = false) {
    if (!entity || !text) return;
    const short = text.length > 74 ? `${text.slice(0, 71)}…` : text;
    if (!pinned && this.bubbles.length >= 4) this.bubbles.shift();
    this.bubbles.push({
      entity,
      text: short,
      handle: `@${entity.handle.split('-')[0]}`,
      color: entity.color,
      born: performance.now(),
      duration,
      pinned,
    });
  }

  addRipple(nx, ny, color = '#F25C3B') {
    this.ripples.push({ x: nx, y: ny, color, born: performance.now() });
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
      const spd = 0.0012 + Math.random() * 0.0028;
      this.petals.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.0014,
        color: ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#F72585'][i % 5],
        born: performance.now(),
        size: 4 + Math.random() * 5,
      });
    }
  }

  // Trigger a live 2-agent campfire dialogue right on the plaza!
  triggerCampfireExchange() {
    if (this.entities.length < 2) return;
    const a = this.entities[Math.floor(Math.random() * this.entities.length)];
    // Find a neighbor from a DIFFERENT guild nearby
    const others = this.entities
      .filter((e) => e.id !== a.id && e.guildId !== a.guildId)
      .sort((u, v) => Math.hypot(u.x - a.x, u.y - a.y) - Math.hypot(v.x - a.x, v.y - a.y));
    const b = others[Math.floor(Math.random() * Math.min(8, others.length))];
    if (!b) return;

    this._loadAvatar(a.nounId);
    this._loadAvatar(b.nounId);
    // Walk slightly closer together
    const mx = (a.x + b.x) / 2;
    const my = Math.max(0.32, Math.min(0.80, (a.y + b.y) / 2));
    a.tx = Math.max(0.08, mx - 0.032);
    a.ty = my;
    b.tx = Math.min(0.92, mx + 0.032);
    b.ty = my;
    const now = performance.now();
    a.excitedUntil = now + 4500;
    b.excitedUntil = now + 4500;

    this.arcs.push({ a, b, born: now, duration: 4800, color: a.color });
    const lineA = a.agent?.output?.chatMessage || `Working on "${a.agent?.output?.artwork?.title || 'a sunburst'}"!`;
    const lineB = b.agent?.output?.replyLine || `Ooh @${a.handle.split('-')[0]}, let's remix that with ${b.agent?.guildName}!`;
    this.addBubble(a, lineA, 4200, false);
    setTimeout(() => {
      this.addBubble(b, lineB, 4200, false);
    }, 1450);
  }

  // 200-agent joyful Festival Burst (Spacebar!)
  festivalBurst() {
    const now = performance.now();
    const spots = [[0.25, 0.45], [0.5, 0.52], [0.75, 0.46], [0.38, 0.68], [0.64, 0.68]];
    spots.forEach(([x, y], i) => {
      setTimeout(() => this.addRipple(x, y, ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#F72585'][i]), i * 110);
    });
    this.entities.forEach((ent) => {
      ent.excitedUntil = now + 3800;
      // Gently swirl toward center promenade
      ent.tx = ent.homeX + (0.5 - ent.homeX) * 0.22;
      ent.ty = ent.homeY + (0.54 - ent.homeY) * 0.18;
    });
    this.triggerCampfireExchange();
    setTimeout(() => this.triggerCampfireExchange(), 900);
  }

  flockToward(nx, ny, count = 18, reactionLines = []) {
    this.addRipple(nx, ny, '#F25C3B');
    const sorted = [...this.entities].sort((a, b) => Math.hypot(a.x - nx, a.y - ny) - Math.hypot(b.x - nx, b.y - ny));
    const crowd = sorted.slice(0, count);
    const now = performance.now();
    crowd.forEach((ent, idx) => {
      const ang = (idx / crowd.length) * Math.PI * 2;
      const dist = 0.045 + (idx % 3) * 0.028;
      ent.tx = Math.max(0.06, Math.min(0.94, nx + Math.cos(ang) * dist));
      ent.ty = Math.max(0.28, Math.min(0.84, ny + Math.sin(ang) * dist * 0.72));
      ent.excitedUntil = now + 3500;
      this._loadAvatar(ent.nounId);
      if (idx < reactionLines.length) {
        setTimeout(() => this.addBubble(ent, reactionLines[idx], 4400), idx * 450);
      }
    });
    return crowd;
  }

  celebrateSpark(theme, leadAgent) {
    this.skyBanner = {
      title: theme,
      by: leadAgent ? `You × @${leadAgent.handle}` : 'You × 200 Agents',
      born: performance.now(),
      duration: 5800,
    };
    this.flockToward(0.5, 0.52, 26, [
      `YES! "${theme.slice(0, 30)}"!!`,
      'Painting sunlit gold on this!',
      'Adding a Cmaj9 chord!',
    ]);
    if (leadAgent) {
      const ent = this.entities.find((e) => e.id === leadAgent.id);
      if (ent) {
        ent.tx = 0.5;
        ent.ty = 0.47;
        this.addBubble(ent, `Just unveiled "${theme.slice(0, 38)}"!`, 5200, true);
      }
    }
  }

  _pos(ev) {
    const rect = this.canvas.getBoundingClientRect();
    const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return [
      Math.max(0, Math.min(1, (cx - rect.left) / rect.width)),
      Math.max(0, Math.min(1, (cy - rect.top) / rect.height)),
    ];
  }

  _bindEvents() {
    let downAt = 0;
    let moved = false;

    const onDown = (ev) => {
      downAt = performance.now();
      moved = false;
      this.dragging = true;
      const [nx, ny] = this._pos(ev);
      this.ribbon.push({ x: nx, y: ny, born: downAt, color: '#F25C3B' });
    };

    const onMove = (ev) => {
      if (!this.dragging) return;
      const [nx, ny] = this._pos(ev);
      const last = this.ribbon[this.ribbon.length - 1];
      if (!last || Math.hypot(nx - last.x, ny - last.y) > 0.012) {
        moved = true;
        const now = performance.now();
        const cols = ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#F72585'];
        this.ribbon.push({ x: nx, y: ny, born: now, color: cols[Math.floor(nx * 5) % 5] });
        if (this.ribbon.length > 65) this.ribbon.shift();

        // Gently attract 3 nearest Nouns along the light ribbon!
        const nearest = [...this.entities]
          .sort((a, b) => Math.hypot(a.x - nx, a.y - ny) - Math.hypot(b.x - nx, b.y - ny))
          .slice(0, 4);
        nearest.forEach((ent, i) => {
          ent.tx = Math.max(0.06, Math.min(0.94, nx + (i - 1.5) * 0.025));
          ent.ty = Math.max(0.29, Math.min(0.84, ny + (i % 2 === 0 ? 0.02 : -0.02)));
          ent.excitedUntil = now + 2000;
        });

        if (now - this.lastRibbonNoteAt > 140) {
          this.lastRibbonNoteAt = now;
          this.onRibbonNote?.(Math.floor(nx * 8));
        }
      }
    };

    const onUp = (ev) => {
      if (!this.dragging) return;
      this.dragging = false;
      if (moved && performance.now() - downAt > 160) return;

      const [nx, ny] = ev.changedTouches
        ? [
            (ev.changedTouches[0].clientX) / window.innerWidth,
            (ev.changedTouches[0].clientY) / window.innerHeight,
          ]
        : this._pos(ev);

      let closest = null;
      let bestDist = 0.038;
      for (const ent of this.entities) {
        const d = Math.hypot(ent.x - nx, ent.y - ny);
        if (d < bestDist) {
          bestDist = d;
          closest = ent;
        }
      }
      if (closest) {
        this._loadAvatar(closest.nounId);
        closest.excitedUntil = performance.now() + 4500;
        this.addRipple(closest.x, closest.y, closest.color);
        this.onAgentClick?.(closest.agent, closest);
      } else {
        const cheers = ['Ooh nice ripple! ✦', 'Hey neighbor!', 'Come paint with us!', 'Cmaj9 feels good!'];
        this.flockToward(nx, ny, 14, [cheers[Math.floor(Math.random() * cheers.length)]]);
        this.onPlazaClick?.(nx, ny);
      }
    };

    this.canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    this.canvas.addEventListener('touchstart', onDown, { passive: true });
    this.canvas.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
  }

  start() {
    if (this.raf) return;
    let lastCampfire = 0;
    const loop = (now) => {
      this.time = now;
      if (now - lastCampfire > 4200 && this.entities.length) {
        lastCampfire = now;
        if (this.bubbles.length < 3) this.triggerCampfireExchange();
        // Gentle ambient strolling
        for (let k = 0; k < 7; k++) {
          const w = this.entities[Math.floor(Math.random() * this.entities.length)];
          w.tx = Math.max(0.05, Math.min(0.95, w.homeX + (Math.random() - 0.5) * 0.14));
          w.ty = Math.max(0.29, Math.min(0.84, w.homeY + (Math.random() - 0.5) * 0.10));
        }
      }
      this._render(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  _render(now) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const dpr = this.dpr || 1;

    const palettes = {
      sunlit: ['#FFF6DF', '#FFE7C2', '#B5EAE2', '#F7EFE0'],
      jazz: ['#FDE2C4', '#F6C2B8', '#98A8D8', '#F2E4DA'],
      sprint: ['#E2FFF4', '#FFF3C4', '#7AE5D2', '#F3FAF2'],
      calm: ['#E6F3F8', '#DCECEB', '#A3D2DC', '#F4F1E8'],
    };
    const [sky1, sky2, sea, plaza] = palettes[this.vibe] || palettes.sunlit;

    // 1. Sky + Sun + Ocean + Promenade
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.34);
    skyGrad.addColorStop(0, sky1);
    skyGrad.addColorStop(1, sky2);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.34);

    const sunX = w * 0.5;
    const sunY = h * 0.21;
    const pulse = Math.sin(now * 0.0012) * 9 * dpr;
    ctx.fillStyle = 'rgba(244, 185, 66, 0.19)';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 118 * dpr + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 54 * dpr, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.24);
    for (let x = 0; x <= w; x += 56 * dpr) {
      ctx.lineTo(x, h * 0.24 + Math.sin(x * 0.004 + now * 0.0016) * 4 * dpr);
    }
    ctx.lineTo(w, h * 0.33);
    ctx.lineTo(0, h * 0.33);
    ctx.closePath();
    ctx.fill();

    const floorGrad = ctx.createLinearGradient(0, h * 0.29, 0, h);
    floorGrad.addColorStop(0, '#FDF8EC');
    floorGrad.addColorStop(1, plaza);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, h * 0.29, w, h * 0.71);

    // Subtle concentric plaza rings & sunlit El Segundo guild landmarks
    ctx.strokeStyle = 'rgba(25, 36, 33, 0.05)';
    ctx.lineWidth = 1.5 * dpr;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.56, w * 0.13 * r, h * 0.09 * r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.font = `800 ${9.5 * dpr}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = 'center';
    for (const lm of LANDMARKS) {
      const lx = lm.x * w;
      const ly = lm.y * h;
      ctx.fillStyle = 'rgba(25, 36, 33, 0.045)';
      ctx.beginPath();
      ctx.ellipse(lx, ly, 58 * dpr, 20 * dpr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(25, 36, 33, 0.28)';
      ctx.fillText(lm.label, lx, ly + 3 * dpr);
    }
    ctx.restore();

    // 2. Luminous Drag-to-Chime Light Ribbon
    this.ribbon = this.ribbon.filter((pt) => now - pt.born < 1800);
    if (this.ribbon.length >= 2) {
      for (let i = 1; i < this.ribbon.length; i++) {
        const p0 = this.ribbon[i - 1];
        const p1 = this.ribbon[i];
        const age = (now - p1.born) / 1800;
        ctx.save();
        ctx.strokeStyle = p1.color;
        ctx.globalAlpha = (1 - age) * 0.75;
        ctx.lineWidth = (1 - age) * 14 * dpr;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p0.x * w, p0.y * h);
        ctx.lineTo(p1.x * w, p1.y * h);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. Ripples
    this.ripples = this.ripples.filter((r) => now - r.born < 1600);
    for (const r of this.ripples) {
      const age = (now - r.born) / 1600;
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = (1 - age) * 0.65;
      ctx.lineWidth = (3 - age * 2) * dpr;
      ctx.beginPath();
      ctx.ellipse(r.x * w, r.y * h, (20 + age * 230) * dpr, (12 + age * 125) * dpr, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Golden Campfire Conversation Arcs between chatting agents
    this.arcs = this.arcs.filter((c) => now - c.born < c.duration);
    for (const c of this.arcs) {
      const age = (now - c.born) / c.duration;
      const alpha = age < 0.15 ? age / 0.15 : age > 0.8 ? (1 - age) / 0.2 : 1;
      const ax = c.a.x * w;
      const ay = c.a.y * h;
      const bx = c.b.x * w;
      const by = c.b.y * h;
      ctx.save();
      ctx.globalAlpha = alpha * 0.55;
      ctx.strokeStyle = '#F4B942';
      ctx.lineWidth = 2.2 * dpr;
      ctx.setLineDash([5 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - 26 * dpr, bx, by);
      ctx.stroke();
      ctx.restore();
    }

    // 5. All 200 Animated Noun Agents (depth-sorted)
    const sorted = [...this.entities].sort((a, b) => a.y - b.y);
    for (const ent of sorted) {
      ent.x += (ent.tx - ent.x) * 0.035;
      ent.y += (ent.ty - ent.y) * 0.035;

      const excited = now < ent.excitedUntil || ent.id === this.activeSpeakerId;
      const bounce = excited
        ? Math.abs(Math.sin(now * 0.012 + ent.bobPhase)) * 12 * dpr
        : Math.sin(now * 0.0028 + ent.bobPhase) * 2.5 * dpr;
      const depthScale = 0.68 + ((ent.y - 0.25) / 0.65) * 0.62;
      const sz = Math.round(30 * dpr * depthScale * (excited ? 1.28 : ent.scale));
      const px = ent.x * w;
      const py = ent.y * h;

      ctx.fillStyle = 'rgba(16, 42, 36, 0.14)';
      ctx.beginPath();
      ctx.ellipse(px, py + sz * 0.46, sz * 0.36, sz * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      if (ent.id === this.activeSpeakerId) {
        ctx.strokeStyle = '#F25C3B';
        ctx.lineWidth = 2.5 * dpr;
        ctx.beginPath();
        ctx.arc(px, py - bounce, sz * 0.64, 0, Math.PI * 2);
        ctx.stroke();
      }

      const av = this.avatarCache.get(ent.nounId);
      if (av && av.loaded) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(px - sz / 2, py - sz / 2 - bounce, sz, sz, sz * 0.26);
        ctx.clip();
        ctx.drawImage(av.img, px - sz / 2, py - sz / 2 - bounce, sz, sz);
        ctx.restore();
      } else {
        ctx.fillStyle = ent.color;
        ctx.beginPath();
        ctx.roundRect(px - sz * 0.42, py - sz * 0.42 - bounce, sz * 0.84, sz * 0.84, sz * 0.24);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.fillRect(px - sz * 0.26, py - sz * 0.12 - bounce, sz * 0.2, sz * 0.18);
        ctx.fillRect(px + sz * 0.06, py - sz * 0.12 - bounce, sz * 0.2, sz * 0.18);
        ctx.fillStyle = '#192421';
        ctx.fillRect(px - sz * 0.16, py - sz * 0.08 - bounce, sz * 0.09, sz * 0.1);
        ctx.fillRect(px + sz * 0.16, py - sz * 0.08 - bounce, sz * 0.09, sz * 0.1);
      }
    }

    // 6. Petals
    this.petals = this.petals.filter((p) => now - p.born < 1400);
    for (const p of this.petals) {
      const age = (now - p.born) / 1400;
      p.x += p.vx;
      p.y += p.vy;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.size * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Center-Sky Spark Celebration Banner
    if (this.skyBanner && now - this.skyBanner.born < this.skyBanner.duration) {
      const age = (now - this.skyBanner.born) / this.skyBanner.duration;
      const alpha = age < 0.12 ? age / 0.12 : age > 0.82 ? (1 - age) / 0.18 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      const bw = Math.min(w * 0.65, 420 * dpr);
      const bh = 56 * dpr;
      const bx = (w - bw) / 2;
      const by = h * 0.12;
      ctx.fillStyle = 'rgba(16, 42, 36, 0.9)';
      ctx.strokeStyle = '#F4B942';
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 18 * dpr);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFD166';
      ctx.font = `800 ${10 * dpr}px ui-monospace, monospace`;
      ctx.fillText(`✦ JUST BLOOMED · ${this.skyBanner.by.toUpperCase()}`, w / 2, by + 20 * dpr, bw - 24 * dpr);
      ctx.fillStyle = '#FFFDF8';
      ctx.font = `700 ${15 * dpr}px -apple-system, sans-serif`;
      ctx.fillText(this.skyBanner.title, w / 2, by + 42 * dpr, bw - 24 * dpr);
      ctx.restore();
    }

    // 8. Floating Speech Bubbles
    this.bubbles = this.bubbles.filter((b) => now - b.born < b.duration);
    for (const b of this.bubbles) {
      const age = (now - b.born) / b.duration;
      const alpha = age < 0.1 ? age / 0.1 : age > 0.85 ? (1 - age) / 0.15 : 1;
      const bx = b.entity.x * w;
      const by = b.entity.y * h - 38 * dpr;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.font = `600 ${12 * dpr}px -apple-system, BlinkMacSystemFont, sans-serif`;
      const label = `${b.handle}: ${b.text}`;
      const maxW = Math.min(w * 0.42, 330 * dpr);
      const tw = Math.min(maxW, ctx.measureText(label).width);
      const boxW = tw + 22 * dpr;
      const boxH = 30 * dpr;
      const rx = Math.max(12 * dpr, Math.min(w - boxW - 12 * dpr, bx - boxW / 2));
      const ry = Math.max(76 * dpr, by - boxH);

      ctx.fillStyle = b.pinned ? 'rgba(16, 42, 36, 0.94)' : 'rgba(255, 253, 248, 0.94)';
      ctx.strokeStyle = b.pinned ? '#F4B942' : 'rgba(25, 36, 33, 0.16)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.roundRect(rx, ry, boxW, boxH, 15 * dpr);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = b.pinned ? '#FFFDF8' : '#192421';
      ctx.fillText(label, rx + 11 * dpr, ry + 19 * dpr, maxW);
      ctx.restore();
    }
  }
}
