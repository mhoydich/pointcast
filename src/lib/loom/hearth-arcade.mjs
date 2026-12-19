/**
 * Pure simulation engine for the Hearth Campfire Toss arcade stage (/loom/hearth/log).
 * Kept DOM-free so physics, charge tiers, palettes, and level progression are unit-tested cleanly.
 */

export const STAGE_W = 160;
export const STAGE_H = 96;
export const PIT_X = 80;
export const PIT_Y = 74;

export const WOOD_STYLES = {
  oak: {
    id: 'oak',
    label: 'OAK',
    hint: 'Warm RPG bonfire',
    palette: ['#B83318', '#E8572A', '#FF9F1C', '#FFE08A', '#FFF8DC'],
    glow: 'rgba(255, 159, 28, 0.28)',
    logDark: '#5A341B',
    logMid: '#8A522B',
    logLight: '#B87643',
  },
  pine: {
    id: 'pine',
    label: 'PINE',
    hint: 'Crackling high sparks',
    palette: ['#C94814', '#FF6B1A', '#FFB703', '#FFF07C', '#FFFFFF'],
    glow: 'rgba(255, 196, 46, 0.30)',
    logDark: '#4E351A',
    logMid: '#7D5829',
    logLight: '#BA8B4A',
  },
  arcane: {
    id: 'arcane',
    label: 'ARCANE',
    hint: 'Agent mana flame',
    palette: ['#243B8A', '#3C5AA8', '#6E93E6', '#A9D6FF', '#F0F7FF'],
    glow: 'rgba(110, 147, 230, 0.30)',
    logDark: '#232B42',
    logMid: '#37446B',
    logLight: '#5C72AD',
  },
  ember: {
    id: 'ember',
    label: 'EMBER',
    hint: 'Volcanic hearth',
    palette: ['#7A1228', '#C71F45', '#FF4D6D', '#FF9E64', '#FFE5B4'],
    glow: 'rgba(255, 77, 109, 0.28)',
    logDark: '#3A1A22',
    logMid: '#632836',
    logLight: '#964253',
  },
};

export const CHARGE_TIERS = [
  { min: 0, id: 'empty', name: 'EMPTY', power: 0, logScale: 1 },
  { min: 1, id: 'twig', name: 'TWIG', power: 0.28, logScale: 1 },
  { min: 20, id: 'oak', name: 'OAK LOG', power: 0.56, logScale: 1.25 },
  { min: 80, id: 'timber', name: 'GREAT TIMBER', power: 0.82, logScale: 1.5 },
  { min: 180, id: 'legend', name: 'BONFIRE LOG', power: 1, logScale: 1.75 },
];

export const HEAT_LEVELS = [
  { min: 0, level: 1, name: 'SPARK' },
  { min: 25, level: 2, name: 'KINDLED' },
  { min: 55, level: 3, name: 'BLAZING' },
  { min: 85, level: 4, name: 'BONFIRE' },
  { min: 120, level: 5, name: 'INFERNO' },
];

export function logCharge(text) {
  const len = String(text ?? '').trim().length;
  let tier = CHARGE_TIERS[0];
  for (const candidate of CHARGE_TIERS) {
    if (len >= candidate.min) tier = candidate;
  }
  const pct = len === 0 ? 0 : Math.min(100, Math.round(Math.min(1, len / 180) * 100));
  return { ...tier, length: len, pct };
}

export function heatLevel(heat) {
  const value = Math.max(0, Number(heat) || 0);
  let current = HEAT_LEVELS[0];
  for (const tier of HEAT_LEVELS) {
    if (value >= tier.min) current = tier;
  }
  return current;
}

export function createCampfireState({ wood = 'oak', heat = 28, rng = Math.random } = {}) {
  const stars = Array.from({ length: 22 }, (_, i) => ({
    x: Math.floor(((i * 37 + 11) % (STAGE_W - 8)) + 4),
    y: Math.floor(((i * 19 + 5) % 34) + 3),
    phase: i * 0.7,
  }));
  const fireflies = Array.from({ length: 5 }, (_, i) => ({
    x: 16 + i * 32,
    y: 52 + (i % 3) * 7,
    phase: i * 1.4,
  }));
  return {
    wood: WOOD_STYLES[wood] ? wood : 'oak',
    heat,
    targetHeat: heat,
    tick: 0,
    shake: 0,
    flash: 0,
    tossed: 0,
    particles: [],
    popups: [],
    flyingLog: null,
    stars,
    fireflies,
    rng,
  };
}

export function setWoodStyle(state, wood) {
  if (WOOD_STYLES[wood]) state.wood = wood;
  return state.wood;
}

function spawnSpark(state, { x = PIT_X, y = PIT_Y - 6, speed = 1, kind = 'flame', life = 24 } = {}) {
  const r = state.rng;
  const spread = kind === 'ember' ? 2.1 : 0.75;
  state.particles.push({
    x: x + (r() - 0.5) * (kind === 'ember' ? 14 : 10),
    y: y + (r() - 0.5) * 4,
    vx: (r() - 0.5) * spread * speed,
    vy: -(0.55 + r() * (kind === 'ember' ? 1.85 : 0.95)) * speed,
    life: Math.max(8, Math.floor(life * (0.65 + r() * 0.7))),
    maxLife: life,
    size: kind === 'ember' ? 1 : (r() > 0.65 ? 2 : 1),
    kind,
  });
}

export function addPopup(state, text, { x = PIT_X, y = PIT_Y - 26, color = '#FFE08A' } = {}) {
  state.popups.push({ text: String(text), x, y, vy: -0.35, life: 48, maxLife: 48, color });
}

export function fanFlames(state, boost = 14) {
  const style = WOOD_STYLES[state.wood] || WOOD_STYLES.oak;
  state.heat = Math.min(150, state.heat + boost);
  state.flash = Math.max(state.flash, 6);
  const burst = state.wood === 'pine' ? 22 : 14;
  for (let i = 0; i < burst; i++) {
    spawnSpark(state, { x: PIT_X, y: PIT_Y - 8, speed: 1.35, kind: 'ember', life: 34 });
  }
  addPopup(state, '+HEAT!', { x: PIT_X + (state.rng() - 0.5) * 20, y: PIT_Y - 24, color: style.palette[3] });
  return heatLevel(state.heat);
}

export function feedTypingSpark(state, text) {
  const charge = logCharge(text);
  state.targetHeat = Math.max(24, Math.min(130, 24 + Math.round(charge.pct * 0.7)));
  if (state.particles.length < 120) {
    spawnSpark(state, { x: PIT_X, y: PIT_Y - 6, speed: 0.9, kind: 'ember', life: 22 });
  }
  return charge;
}

export function launchLog(state, text, { label = '+1 LOG!' } = {}) {
  const charge = logCharge(text);
  state.flyingLog = {
    x: 16,
    y: PIT_Y + 6,
    vx: 2.35,
    vy: -3.25,
    angle: -0.4,
    spin: 0.22,
    scale: charge.logScale,
    power: Math.max(0.45, charge.power),
    label,
    impacted: false,
  };
  return state.flyingLog;
}

export function stepCampfire(state) {
  state.tick++;
  if (state.shake > 0) state.shake = Math.max(0, state.shake - 1);
  if (state.flash > 0) state.flash = Math.max(0, state.flash - 1);

  // Gently settle heat toward targetHeat (or base warmth), keeping the fire alive.
  const floor = Math.max(24, state.targetHeat);
  if (state.heat > floor) state.heat = Math.max(floor, state.heat - 0.14);
  else if (state.heat < floor) state.heat = Math.min(floor, state.heat + 0.35);

  const lvl = heatLevel(state.heat).level;
  const flameRate = 1 + lvl;
  for (let i = 0; i < flameRate; i++) {
    if (state.particles.length < 150) {
      spawnSpark(state, {
        x: PIT_X,
        y: PIT_Y - 4,
        speed: 0.72 + lvl * 0.14,
        kind: 'flame',
        life: 16 + lvl * 4,
      });
    }
  }
  const emberChance = state.wood === 'pine' ? 0.55 : 0.28 + lvl * 0.06;
  if (state.rng() < emberChance && state.particles.length < 150) {
    spawnSpark(state, { x: PIT_X, y: PIT_Y - 10, speed: 0.9 + lvl * 0.12, kind: 'ember', life: 36 });
  }

  // Step parabolic flying log.
  let impactedNow = false;
  if (state.flyingLog) {
    const log = state.flyingLog;
    log.x += log.vx;
    log.y += log.vy;
    log.vy += 0.14;
    log.angle += log.spin;
    if (log.x >= PIT_X - 4 && log.y >= PIT_Y - 10) {
      impactedNow = true;
      state.tossed += 1;
      const before = heatLevel(state.heat).level;
      state.heat = Math.min(150, state.heat + 28 + Math.round(log.power * 26));
      const after = heatLevel(state.heat);
      state.shake = 10;
      state.flash = 12;
      const style = WOOD_STYLES[state.wood] || WOOD_STYLES.oak;
      const burst = 34 + Math.round(log.power * 24);
      for (let i = 0; i < burst; i++) {
        spawnSpark(state, { x: PIT_X, y: PIT_Y - 6, speed: 1.55, kind: 'ember', life: 42 });
      }
      addPopup(state, after.level > before ? `LV ${after.level} ${after.name}!` : log.label, {
        x: PIT_X,
        y: PIT_Y - 26,
        color: style.palette[4],
      });
      state.flyingLog = null;
    } else if (log.y > STAGE_H + 16 || log.x > STAGE_W + 16) {
      state.flyingLog = null;
    }
  }

  // Step particles.
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.kind === 'flame') {
      p.vx += (PIT_X - p.x) * 0.025 + (state.rng() - 0.5) * 0.12;
      p.vy *= 0.97;
    } else {
      p.vx += Math.sin(state.tick * 0.12 + i) * 0.03;
      p.vy *= 0.985;
    }
    p.life -= 1;
    if (p.life <= 0) state.particles.splice(i, 1);
  }

  // Step floating RPG popups.
  for (let i = state.popups.length - 1; i >= 0; i--) {
    const pop = state.popups[i];
    pop.y += pop.vy;
    pop.life -= 1;
    if (pop.life <= 0) state.popups.splice(i, 1);
  }

  return { impactedNow, level: heatLevel(state.heat) };
}
