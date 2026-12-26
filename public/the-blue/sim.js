/**
 * The Blue — Deterministic Ecological & Seasonal Simulation
 *
 * Models a coastal El Segundo sand dune patch through seasons and years:
 * - Coast buckwheat (Eriogonum parvifolium): sole host plant for the El Segundo blue
 * - California buckwheat (Eriogonum fasciculatum): blooms earlier, grows lushly, stays quiet
 * - Coastal rain showers, marine fog moisture, and continuous onshore sea breeze
 * - El Segundo blue butterfly (Euphilotes battoides allyni) lifecycle:
 *   staggered summer arrival, flower-head foraging, close-up basking wing reveal,
 *   autumn eggs/caterpillars on visited flower heads, sand pupation, and multi-year recovery.
 *
 * 100% deterministic when stepped with explicit `dt` (uses seeded PRNG, never Math.random/Date.now).
 */

export const SECONDS_PER_MONTH = 6.0;
export const MONTHS_PER_YEAR = 12;
export const MAX_PLANTS = 28;
export const MAX_BUTTERFLIES = 28;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const FLIGHT_WINDOW_START = 5.45; // Mid-June
const FLIGHT_WINDOW_END = 8.35;   // Early September
const BLOOM_VIGOR_THRESHOLD = 1.15;
const RAIN_DURATION = 4.5;
const MAX_SUBSTEP = 0.05;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  if (edge1 === edge0) return x < edge0 ? 0 : 1;
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Smooth seasonal trapezoid pulse in [0, 1] over month `m` in [0, 12).
 */
function seasonalWindow(m, riseStart, peakStart, peakEnd, fallEnd) {
  if (m <= riseStart || m >= fallEnd) return 0;
  if (m < peakStart) return smoothstep(riseStart, peakStart, m);
  if (m <= peakEnd) return 1;
  return 1 - smoothstep(peakEnd, fallEnd, m);
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(current, target, alpha) {
  const diff = wrapAngle(target - current);
  return wrapAngle(current + diff * clamp01(alpha));
}

function createMulberry32(seed) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    nextInt() {
      return (this.next() * 0xFFFFFFFF) >>> 0;
    },
    range(min, max) {
      return min + (max - min) * this.next();
    },
    reset(newSeed) {
      s = newSeed >>> 0;
    },
  };
}

function generatePerchOffsets(rng, species) {
  const count = species === 'parvifolium' ? 7 : 6;
  const offsets = [];
  const goldenAngle = 2.399963229728653;
  const baseAngle = rng.range(0, Math.PI * 2);

  for (let i = 0; i < count; i++) {
    const frac = (i + 0.5) / count;
    const angle = baseAngle + i * goldenAngle + rng.range(-0.22, 0.22);
    const radius = (0.12 + 0.26 * Math.sqrt(frac)) * (species === 'parvifolium' ? 1.0 : 1.15);
    const height = 0.26 + 0.24 * (1 - frac * 0.45) + rng.range(-0.03, 0.04);
    offsets.push({
      dx: Math.cos(angle) * radius,
      dy: height,
      dz: Math.sin(angle) * radius,
    });
  }
  return offsets;
}

export function createSimulation(options = {}) {
  const config = {
    seed: options.seed ?? 0x5EEDB10E,
    minPlantSpacing: options.minPlantSpacing ?? 0.68,
    duneRadius: options.duneRadius ?? 6.2,
    focusRadius: options.focusRadius ?? 1.45,
    sunAzimuth: options.sunAzimuth ?? 0.68, // Morning coastal sun (E-SE)
    startMonth: options.startMonth ?? 2.15, // Early March, Year 1
    startYear: options.startYear ?? 1,
  };

  const rng = createMulberry32(config.seed);

  let nextPlantId = 1;
  let nextButterflyId = 1;
  let pendingEvents = [];

  // Internal seasonal & rain accumulators
  let rainActive = false;
  let rainElapsed = 0;
  let rainPeakStrength = 1;
  let spawnCooldown = 0;
  let seasonWaveStarted = false;
  let seasonFirstButterflySpawned = false;
  let seasonSpawnedCount = 0;
  let seasonTargetCount = 0;
  let overwinteringPupae = 0;
  let prevTotalMonths = config.startMonth;

  // Focus tracking
  let focusPoint = null;
  let explicitFocusId = null;

  const state = {
    time: 0,
    year: config.startYear,
    month: config.startMonth,
    totalMonths: config.startMonth,
    monthIndex: Math.floor(config.startMonth) % MONTHS_PER_YEAR,

    soilMoisture: 0.24,
    baseMoisture: 0.24,
    rainIntensity: 0,
    rainCount: 0,

    wind: {
      strength: 0.32,
      dirX: 0.88,
      dirZ: 0.47,
      gust: 0,
    },

    plants: [],
    butterflies: [],

    parvifoliumCount: 0,
    fasciculatumCount: 0,
    parvifoliumBloomVigor: 0,
    butterflyCount: 0,

    pupaeCount: 0,
    activeSeasonsWithBlues: 0,
    firstArrivalDone: false,
    firstArrivalTime: null,
    firstArrivalButterflyId: null,

    focusedButterflyId: null,
    isBasking: false,

    events: [],
    lastPlantEvent: null,
  };

  function getWind(t = state.time) {
    // Organic coastal onshore sea breeze: layered non-harmonic sines
    const wave1 = Math.sin(t * 0.23 + 0.4);
    const wave2 = Math.sin(t * 0.61 + 1.9);
    const wave3 = Math.sin(t * 1.37 + 0.7);
    const gustRaw = Math.sin(t * 0.37 + 2.5) * 0.5 + Math.sin(t * 0.89 + 0.3) * 0.5;
    const gust = clamp01(smoothstep(0.15, 0.92, gustRaw * 0.5 + 0.5));

    const baseStrength = 0.28 + 0.14 * (wave1 * 0.6 + wave2 * 0.4) + 0.18 * gust + 0.04 * wave3;
    const squallBoost = state.rainIntensity * 0.38;
    const strength = clamp(baseStrength + squallBoost, 0.12, 1.05);

    // Onshore WSW -> ENE breeze gently swaying +-18 deg
    const angle = 0.46 + 0.22 * Math.sin(t * 0.17 + 1.1) + 0.09 * Math.sin(t * 0.49);
    return {
      strength,
      dirX: Math.cos(angle),
      dirZ: Math.sin(angle),
      gust: clamp01(gust + state.rainIntensity * 0.35),
    };
  }

  function resolvePerchPosition(plant, perchIdx, perchLookup) {
    if (typeof perchLookup === 'function') {
      const custom = perchLookup(plant, perchIdx);
      if (custom && Number.isFinite(custom.x) && Number.isFinite(custom.y) && Number.isFinite(custom.z)) {
        return custom;
      }
    }
    const offsets = plant.perchOffsets;
    const idx = ((perchIdx % offsets.length) + offsets.length) % offsets.length;
    const off = offsets[idx];
    const growthScale = Math.max(0.45, plant.foliage) * plant.scaleVar;
    const cosR = Math.cos(plant.rotation);
    const sinR = Math.sin(plant.rotation);
    const rx = (off.dx * cosR - off.dz * sinR) * growthScale;
    const rz = (off.dx * sinR + off.dz * cosR) * growthScale;

    // Gentle wind sway at the flower head
    const sway = state.wind.strength * 0.025 * Math.sin(state.time * 2.4 + plant.id * 1.7);
    return {
      x: plant.x + rx + state.wind.dirX * sway,
      y: off.dy * growthScale,
      z: plant.z + rz + state.wind.dirZ * sway,
    };
  }

  function findPlantById(id) {
    for (let i = 0; i < state.plants.length; i++) {
      if (state.plants[i].id === id) return state.plants[i];
    }
    return null;
  }

  function getBloomingParvifoliumPlants() {
    const list = [];
    for (let i = 0; i < state.plants.length; i++) {
      const p = state.plants[i];
      if (p.species === 'parvifolium' && p.bloom > 0.14) {
        list.push(p);
      }
    }
    return list;
  }

  function pickTargetPerch(excludePlantId = null, preferFocusedPlant = null) {
    const candidates = getBloomingParvifoliumPlants();
    if (candidates.length === 0) return null;

    let chosen = preferFocusedPlant;
    if (!chosen || chosen.bloom <= 0.14) {
      // Weight by bloom * maturity, slight preference for switching shrubs when >1 available
      let totalWeight = 0;
      const weights = new Array(candidates.length);
      for (let i = 0; i < candidates.length; i++) {
        const p = candidates[i];
        let w = Math.max(0.05, p.bloom * (0.6 + 0.4 * p.maturity));
        if (candidates.length > 1 && p.id === excludePlantId) {
          w *= 0.35;
        }
        weights[i] = w;
        totalWeight += w;
      }
      let r = rng.next() * totalWeight;
      chosen = candidates[candidates.length - 1];
      for (let i = 0; i < candidates.length; i++) {
        r -= weights[i];
        if (r <= 0) {
          chosen = candidates[i];
          break;
        }
      }
    }

    const perchIdx = Math.floor(rng.next() * chosen.perchOffsets.length);
    return { plantId: chosen.id, perchIdx };
  }

  function computePlantSpacingPosition(rawX, rawZ) {
    let x = Number.isFinite(rawX) ? rawX : 0;
    let z = Number.isFinite(rawZ) ? rawZ : 0;
    const minDist = config.minPlantSpacing;
    const minDistSq = minDist * minDist;

    for (let iter = 0; iter < 10; iter++) {
      let nudged = false;
      for (let i = 0; i < state.plants.length; i++) {
        const other = state.plants[i];
        let dx = x - other.x;
        let dz = z - other.z;
        let distSq = dx * dx + dz * dz;

        if (distSq < minDistSq) {
          let dist = Math.sqrt(distSq);
          if (dist < 1e-4) {
            // Deterministic golden-angle offset when planted on exact same millimeter
            const angle = (state.plants.length * 2.3999632 + iter * 1.1) % (Math.PI * 2);
            dx = Math.cos(angle);
            dz = Math.sin(angle);
            dist = 1;
          } else {
            dx /= dist;
            dz /= dist;
          }
          const push = (minDist - dist) + 0.02;
          x += dx * push;
          z += dz * push;
          nudged = true;
        }
      }

      // Softly clamp inside dune boundary
      const rSq = x * x + z * z;
      const maxR = config.duneRadius;
      if (rSq > maxR * maxR) {
        const r = Math.sqrt(rSq);
        x = (x / r) * maxR;
        z = (z / r) * maxR;
      }

      if (!nudged) break;
    }

    return { x, z };
  }

  function plant(x, z, species = 'parvifolium') {
    if (species !== 'parvifolium' && species !== 'fasciculatum') {
      return null;
    }
    if (state.plants.length >= MAX_PLANTS) {
      return null;
    }

    const pos = computePlantSpacingPosition(x, z);
    const p = {
      id: nextPlantId++,
      species,
      x: pos.x,
      z: pos.z,
      plantedAtMonth: state.totalMonths,
      plantedAtTime: state.time,
      ageMonths: 0,
      yearsAlive: 0,
      seed: rng.nextInt(),
      rotation: rng.range(0, Math.PI * 2),
      scaleVar: rng.range(0.86, 1.14),
      establishment: 0.04,
      vigor: clamp01(0.54 + state.soilMoisture * 0.22),
      maturity: 0.05,
      foliage: 0.02,
      bud: 0,
      bloom: 0,
      rust: 0,
      eggs: 0,
      seasonPeakBloom: 0,
      visitedScore: 0,
      seasonPupated: false,
      tuckPulse: 1.0,
      perchOffsets: generatePerchOffsets(rng, species),
    };

    state.plants.push(p);
    if (species === 'parvifolium') {
      state.parvifoliumCount += 1;
    } else {
      state.fasciculatumCount += 1;
    }

    const evt = {
      type: 'sandTuck',
      plantId: p.id,
      species: p.species,
      x: p.x,
      z: p.z,
      time: state.time,
    };
    state.lastPlantEvent = evt;
    pendingEvents.push(evt);

    return p;
  }

  function triggerRain(strength = 1) {
    const clampedStrength = clamp(Number.isFinite(strength) ? strength : 1, 0.25, 1.5);
    if (rainActive) {
      // Smoothly extend active shower without jarring reset
      rainElapsed = Math.min(rainElapsed, 1.1);
      rainPeakStrength = Math.max(rainPeakStrength, clampedStrength);
    } else {
      rainActive = true;
      rainElapsed = 0;
      rainPeakStrength = clampedStrength;
    }
    state.rainCount += 1;
    pendingEvents.push({
      type: 'rainStart',
      strength: clampedStrength,
      time: state.time,
    });
  }

  function spawnButterfly(isFirstEver, optionsOverride = null) {
    if (state.butterflies.length >= MAX_BUTTERFLIES) return null;

    const target = pickTargetPerch();
    if (!target) return null;

    // First arrival is male (iridescent blue dorsal wings), thereafter ~55% male / 45% female
    let sex;
    if (optionsOverride && optionsOverride.sex) {
      sex = optionsOverride.sex;
    } else if (isFirstEver) {
      sex = 'male';
    } else {
      sex = rng.next() < 0.55 ? 'male' : 'female';
    }

    // Arrive from the seaward marine mist edge
    const entryAngle = rng.range(-0.95, 0.95) + Math.PI; // predominantly seaward side
    const entryDist = config.duneRadius + rng.range(2.6, 4.2);
    const startX = Math.cos(entryAngle) * entryDist;
    const startZ = Math.sin(entryAngle) * entryDist;
    const startY = rng.range(1.35, 2.25);

    const targetPlant = findPlantById(target.plantId);
    const targetPos = targetPlant ? resolvePerchPosition(targetPlant, target.perchIdx, null) : { x: 0, y: 0.5, z: 0 };
    const initialYaw = Math.atan2(targetPos.x - startX, targetPos.z - startZ);

    const b = {
      id: nextButterflyId++,
      sex,
      x: startX,
      y: startY,
      z: startZ,
      vx: Math.sin(initialYaw) * 0.9,
      vy: -0.08,
      vz: Math.cos(initialYaw) * 0.9,
      yaw: initialYaw,
      pitch: 0,
      roll: 0,
      wingAngle: 0.7,
      wingPhase: rng.range(0, Math.PI * 2),
      state: 'entering',
      targetPlantId: target.plantId,
      targetPerchIdx: target.perchIdx,
      stateTimer: rng.range(2.0, 4.5),
      hoverOpenness: 0,
      scale: rng.range(0.91, 1.11),
      // Internal individual traits (deterministic per butterfly)
      flapFreq: rng.range(62, 76),
      departMonth: rng.range(7.72, 8.38),
      wingOpenAnnounced: false,
      wanderSeed: rng.range(0, Math.PI * 2),
    };

    state.butterflies.push(b);
    seasonSpawnedCount += 1;

    if (isFirstEver && !state.firstArrivalDone) {
      state.firstArrivalDone = true;
      state.firstArrivalTime = state.time;
      state.firstArrivalButterflyId = b.id;
      pendingEvents.push({
        type: 'firstArrival',
        butterflyId: b.id,
        sex: b.sex,
        x: b.x,
        y: b.y,
        z: b.z,
        time: state.time,
      });
    } else {
      pendingEvents.push({
        type: 'butterflyArrival',
        butterflyId: b.id,
        sex: b.sex,
        time: state.time,
      });
    }

    return b;
  }

  function stepRainAndMoisture(dt) {
    // Subtle coastal marine fog cycle (May Gray / June Gloom slightly damper, autumn drier)
    const fogWave = seasonalWindow(state.month, 3.0, 4.5, 6.2, 8.5);
    state.baseMoisture = 0.21 + 0.08 * fogWave;

    if (rainActive) {
      rainElapsed += dt;
      if (rainElapsed >= RAIN_DURATION) {
        rainActive = false;
        rainElapsed = 0;
        state.rainIntensity = 0;
      } else {
        const up = smoothstep(0, 0.85, rainElapsed);
        const down = 1 - smoothstep(RAIN_DURATION - 1.35, RAIN_DURATION, rainElapsed);
        const organicShimmer = 0.94 + 0.06 * Math.sin(rainElapsed * 3.7);
        state.rainIntensity = clamp01(up * down * organicShimmer * Math.min(1, rainPeakStrength));
      }
    } else {
      state.rainIntensity = 0;
    }

    if (state.rainIntensity > 0) {
      const soakRate = 0.44 * state.rainIntensity * Math.max(0.85, rainPeakStrength);
      state.soilMoisture = clamp01(state.soilMoisture + soakRate * dt);
    } else {
      // Gentle evaporation back toward marine-fog equilibrium
      const dryRate = 0.032;
      state.soilMoisture += (state.baseMoisture - state.soilMoisture) * Math.min(1, dryRate * dt);
      state.soilMoisture = clamp01(state.soilMoisture);
    }
  }

  function stepPlants(dt, dtMonths) {
    const m = state.month;
    let totalParvBloomVigor = 0;

    for (let i = 0; i < state.plants.length; i++) {
      const p = state.plants[i];
      p.ageMonths += dtMonths;

      if (p.tuckPulse > 0) {
        p.tuckPulse = Math.max(0, p.tuckPulse - dt * 1.4);
      }

      // Establishment: gray-green foliage sprouts within ~1.2–2 months (faster with rain)
      const speciesSpeed = p.species === 'fasciculatum' ? 1.24 : 1.0;
      const moistureBoost = 0.50 + 0.62 * state.soilMoisture + 0.35 * state.rainIntensity;
      p.establishment = clamp01(p.establishment + moistureBoost * speciesSpeed * dtMonths);

      // Vigor: rain lifts vigor briskly; marine fog maintains healthy baseline
      if (state.rainIntensity > 0) {
        p.vigor = clamp01(p.vigor + 0.24 * state.rainIntensity * dt);
      } else {
        const targetVigor = 0.62 + 0.36 * state.soilMoisture;
        p.vigor += (targetVigor - p.vigor) * Math.min(1, 0.05 * dt);
      }

      // Multi-year maturity: survives winter as a fuller evergreen mound up to 1.35
      const yearCap = p.yearsAlive === 0
        ? 1.0
        : p.yearsAlive === 1
          ? 1.18
          : 1.35;
      const maturityTarget = smoothstep(0, 1, p.establishment) * yearCap;
      const maturityRate = 0.55 + 0.45 * state.soilMoisture;
      p.maturity += (maturityTarget - p.maturity) * Math.min(1, maturityRate * dtMonths * 2.2);
      p.maturity = clamp(p.maturity, 0.04, 1.35);

      p.foliage = smoothstep(0.02, 1.0, p.establishment) * p.maturity;

      // Flowering capacity scales with establishment and vigor
      const flowerCap = smoothstep(0.32, 0.85, p.establishment) * (0.68 + 0.32 * p.vigor);

      if (p.species === 'parvifolium') {
        // Coast buckwheat:
        // Buds swell in May (4.0–5.2), lush white-and-blush-pink bloom late May–August (4.8–8.3),
        // warm cinnamon-rust spent flower heads September–November (8.0–11.2)
        const targetBud = seasonalWindow(m, 3.85, 4.45, 4.95, 5.45) * flowerCap;
        const targetBloom = seasonalWindow(m, 4.65, 5.35, 7.65, 8.45) * flowerCap;

        p.bud += (targetBud - p.bud) * Math.min(1, 2.2 * dt);
        p.bloom += (targetBloom - p.bloom) * Math.min(1, 1.8 * dt);
        p.seasonPeakBloom = Math.max(p.seasonPeakBloom, p.bloom);

        const targetRust = seasonalWindow(m, 7.85, 8.65, 10.65, 11.65) * p.seasonPeakBloom;
        p.rust += (targetRust - p.rust) * Math.min(1, 1.5 * dt);

        // Eggs & tiny caterpillars visible late summer / autumn (month 7.7–9.8) on visited plants
        const visitedFactor = smoothstep(0.1, 0.75, p.visitedScore);
        const targetEggs = seasonalWindow(m, 7.65, 8.25, 9.35, 9.85) * visitedFactor;
        p.eggs += (targetEggs - p.eggs) * Math.min(1, 1.8 * dt);

        // Late October: caterpillars drop into the sand beneath the shrub and pupate
        if (m >= 9.65 && !p.seasonPupated && p.visitedScore > 0.1) {
          p.seasonPupated = true;
          const addedPupae = Math.max(
            1,
            Math.round(1.4 + p.visitedScore * 1.5 + p.seasonPeakBloom * 1.2)
          );
          state.pupaeCount += addedPupae;
          overwinteringPupae = Math.min(64, overwinteringPupae + addedPupae);
          pendingEvents.push({
            type: 'pupation',
            plantId: p.id,
            added: addedPupae,
            totalPupae: state.pupaeCount,
            time: state.time,
          });
        }

        if (p.bloom > 0.14) {
          totalParvBloomVigor += p.bloom * p.vigor * clamp(p.maturity, 0.5, 1.35);
        }
      } else {
        // California buckwheat (fasciculatum — "the wrong thing"):
        // Blooms earlier (April–July, 3.2–6.8), ages to deep bronze-rust late summer, stays quiet
        const targetBud = seasonalWindow(m, 2.55, 3.05, 3.45, 3.95) * flowerCap;
        const targetBloom = seasonalWindow(m, 3.05, 3.75, 6.1, 6.95) * flowerCap;

        p.bud += (targetBud - p.bud) * Math.min(1, 2.2 * dt);
        p.bloom += (targetBloom - p.bloom) * Math.min(1, 1.8 * dt);
        p.seasonPeakBloom = Math.max(p.seasonPeakBloom, p.bloom);

        const targetRust = seasonalWindow(m, 6.35, 7.25, 9.6, 10.85) * p.seasonPeakBloom;
        p.rust += (targetRust - p.rust) * Math.min(1, 1.5 * dt);

        // Never attracts El Segundo blues
        p.eggs = 0;
        p.visitedScore = 0;
      }
    }

    state.parvifoliumBloomVigor = totalParvBloomVigor;
  }

  function stepButterflyPopulation(dt) {
    const m = state.month;
    const inFlightWindow = m >= FLIGHT_WINDOW_START && m <= FLIGHT_WINDOW_END;
    const canSpawnMore = m >= FLIGHT_WINDOW_START && m <= 7.85;

    if (canSpawnMore && state.parvifoliumBloomVigor >= BLOOM_VIGOR_THRESHOLD) {
      if (!seasonWaveStarted) {
        seasonWaveStarted = true;
        state.activeSeasonsWithBlues += 1;

        // Multi-year population growth:
        // Season 1: ~5 (1 first arrival + 4 staggered)
        // Season 2: ~11 (fueled by overwintered pupae)
        // Season 3+: ~18–26 (capped at 28)
        const seasonIdx = state.activeSeasonsWithBlues;
        if (seasonIdx === 1) {
          seasonTargetCount = 5;
        } else if (seasonIdx === 2) {
          const pupaeBoost = clamp(Math.round(overwinteringPupae * 0.65), 4, 8);
          seasonTargetCount = clamp(5 + pupaeBoost, 10, 14);
        } else {
          const pupaeBoost = clamp(Math.round(overwinteringPupae * 0.85), 10, 20);
          seasonTargetCount = clamp(6 + pupaeBoost + Math.min(4, seasonIdx), 18, MAX_BUTTERFLIES);
        }

        // First arrival arrives promptly once threshold is met in flight window
        spawnCooldown = 0.25;
      } else {
        // If user plants extra coast buckwheat mid-season, gently allow a couple extra visitors
        const bloomBonus = Math.floor(Math.max(0, state.parvifoliumBloomVigor - 2.2) * 0.9);
        const capForSeason = state.activeSeasonsWithBlues === 1 ? 8 : MAX_BUTTERFLIES;
        seasonTargetCount = Math.min(capForSeason, Math.max(seasonTargetCount, 5 + bloomBonus));
      }

      if (seasonSpawnedCount < seasonTargetCount && state.butterflies.length < MAX_BUTTERFLIES) {
        spawnCooldown -= dt;
        if (spawnCooldown <= 0) {
          const isVeryFirst = !state.firstArrivalDone;
          const isSeasonFirst = !seasonFirstButterflySpawned;
          const spawned = spawnButterfly(isVeryFirst);
          if (spawned) {
            seasonFirstButterflySpawned = true;
            if (isVeryFirst) {
              // Dramatic beat: 1 first blue arrives, then 3–4 more a few seconds later
              spawnCooldown = 3.2;
            } else if (isSeasonFirst) {
              spawnCooldown = 1.6;
            } else {
              // Stagger remaining arrivals organically
              const pace = state.activeSeasonsWithBlues === 1 ? rng.range(0.9, 1.45) : rng.range(0.45, 0.95);
              spawnCooldown = pace;
            }
          }
        }
      }
    }

    // Late summer departure: butterflies depart naturally near the end of their adult life
    if (!inFlightWindow || m >= 7.7) {
      for (let i = 0; i < state.butterflies.length; i++) {
        const b = state.butterflies[i];
        if (b.state !== 'leaving' && (m >= b.departMonth || m > FLIGHT_WINDOW_END || m < FLIGHT_WINDOW_START - 0.5)) {
          b.state = 'leaving';
          b.stateTimer = 0;
        }
      }
    }
  }

  function resolveActiveFocusButterfly() {
    if (state.butterflies.length === 0) {
      state.focusedButterflyId = null;
      return null;
    }

    // Explicit focus by tap / keyboard takes top priority
    if (explicitFocusId !== null) {
      for (let i = 0; i < state.butterflies.length; i++) {
        const b = state.butterflies[i];
        if (b.id === explicitFocusId && b.state !== 'leaving') {
          state.focusedButterflyId = b.id;
          return b.id;
        }
      }
      explicitFocusId = null;
    }

    if (!focusPoint) {
      state.focusedButterflyId = null;
      return null;
    }

    const rMax = config.focusRadius;
    const rMaxSq = rMax * rMax;
    let bestId = null;
    let bestScore = Infinity;

    for (let i = 0; i < state.butterflies.length; i++) {
      const b = state.butterflies[i];
      if (b.state === 'leaving') continue;

      const dx = b.x - focusPoint.x;
      const dy = (b.y - (focusPoint.y ?? 0.5)) * 0.85;
      const dz = b.z - focusPoint.z;
      const distSq = dx * dx + dy * dy + dz * dz;

      // Mild hysteresis so focus stays steady on currently basking butterfly
      const effectiveLimitSq = b.id === state.focusedButterflyId ? rMaxSq * 1.35 : rMaxSq;
      if (distSq <= effectiveLimitSq) {
        let score = distSq;
        if (b.state === 'perched' || b.state === 'basking') score *= 0.65;
        if (b.id === state.focusedButterflyId) score *= 0.72;
        if (score < bestScore) {
          bestScore = score;
          bestId = b.id;
        }
      }
    }

    state.focusedButterflyId = bestId;
    return bestId;
  }

  function stepButterflies(dt, perchLookup) {
    const focusedId = resolveActiveFocusButterfly();
    let anyBasking = false;

    for (let i = state.butterflies.length - 1; i >= 0; i--) {
      const b = state.butterflies[i];
      const isFocused = b.id === focusedId;

      // Ensure valid blooming parvifolium target unless leaving
      let targetPlant = findPlantById(b.targetPlantId);
      if (b.state !== 'leaving' && (!targetPlant || targetPlant.species !== 'parvifolium' || targetPlant.bloom <= 0.08)) {
        const nextTarget = pickTargetPerch(b.targetPlantId);
        if (nextTarget) {
          b.targetPlantId = nextTarget.plantId;
          b.targetPerchIdx = nextTarget.perchIdx;
          targetPlant = findPlantById(b.targetPlantId);
          if (b.state === 'perched' || b.state === 'basking') {
            b.state = 'flying';
            b.stateTimer = rng.range(1.5, 3.0);
          }
        } else {
          b.state = 'leaving';
        }
      }

      const perchPos = targetPlant
        ? resolvePerchPosition(targetPlant, b.targetPerchIdx, perchLookup)
        : { x: 0, y: 0.6, z: 0 };

      if (b.state === 'entering' || b.state === 'flying') {
        b.wingPhase += dt * b.flapFreq;
        // Natural buoyant flap between upright (~0.18) and open (~1.28)
        const flap = Math.sin(b.wingPhase) * 0.5 + 0.5;
        b.wingAngle = 0.18 + 1.12 * flap;
        b.hoverOpenness = Math.max(0, b.hoverOpenness - dt * 1.4);

        const dx = perchPos.x - b.x;
        const dz = perchPos.z - b.z;
        const horizDist = Math.hypot(dx, dz);

        // Cruise slightly above the flower head until close
        const cruiseOffset = clamp(horizDist * 0.25, 0.12, 0.72);
        const bobY = Math.sin(b.wingPhase * 0.22 + b.wanderSeed) * 0.08;
        const goalY = perchPos.y + cruiseOffset + bobY;

        // Organic lycaenid flutter weave (subsides when focused so it lands calmly)
        const weaveScale = isFocused ? 0.08 : 0.34;
        const perpX = horizDist > 1e-4 ? -dz / horizDist : 0;
        const perpZ = horizDist > 1e-4 ? dx / horizDist : 1;
        const weave = Math.sin(state.time * 2.7 + b.wanderSeed) * weaveScale;

        const speed = b.state === 'entering' ? 1.45 : isFocused ? 1.25 : 1.05;
        const dirX = horizDist > 1e-4 ? dx / horizDist : 0;
        const dirZ = horizDist > 1e-4 ? dz / horizDist : 0;

        const desiredVx = (dirX * speed) + perpX * weave + state.wind.dirX * state.wind.strength * 0.18;
        const desiredVz = (dirZ * speed) + perpZ * weave + state.wind.dirZ * state.wind.strength * 0.18;
        const desiredVy = clamp((goalY - b.y) * 2.2, -0.75, 0.85);

        const steer = Math.min(1, dt * 3.4);
        b.vx += (desiredVx - b.vx) * steer;
        b.vy += (desiredVy - b.vy) * steer;
        b.vz += (desiredVz - b.vz) * steer;

        b.x += b.vx * dt;
        b.y = Math.max(0.12, b.y + b.vy * dt);
        b.z += b.vz * dt;

        const targetYaw = Math.atan2(b.vx, b.vz);
        const prevYaw = b.yaw;
        b.yaw = lerpAngle(b.yaw, targetYaw, dt * 6.0);
        const turnRate = wrapAngle(b.yaw - prevYaw) / Math.max(1e-3, dt);
        b.roll += (clamp(-turnRate * 0.16, -0.45, 0.45) - b.roll) * Math.min(1, dt * 6.0);
        b.pitch += (clamp(-b.vy * 0.28, -0.35, 0.35) - b.pitch) * Math.min(1, dt * 6.0);

        const distToPerch = Math.hypot(perchPos.x - b.x, perchPos.y - b.y, perchPos.z - b.z);
        if (distToPerch < 0.62) {
          b.state = 'landing';
          b.stateTimer = 0.75;
        }
      } else if (b.state === 'landing') {
        b.stateTimer -= dt;
        b.wingPhase += dt * (b.flapFreq * 0.62);

        const settle = Math.min(1, dt * 5.2);
        b.x += (perchPos.x - b.x) * settle;
        b.y += (perchPos.y - b.y) * settle;
        b.z += (perchPos.z - b.z) * settle;
        b.vx *= Math.max(0, 1 - dt * 5.0);
        b.vy *= Math.max(0, 1 - dt * 5.0);
        b.vz *= Math.max(0, 1 - dt * 5.0);

        b.pitch += (0.06 - b.pitch) * Math.min(1, dt * 6.0);
        b.roll += (0 - b.roll) * Math.min(1, dt * 6.0);

        // Wings slow down and fold upright as feet touch the flower head
        const foldProgress = clamp01(1 - b.stateTimer / 0.75);
        const softFlap = (Math.sin(b.wingPhase) * 0.5 + 0.5) * (1 - foldProgress);
        b.wingAngle = 0.16 + 0.75 * softFlap;

        const dist = Math.hypot(perchPos.x - b.x, perchPos.y - b.y, perchPos.z - b.z);
        if (b.stateTimer <= 0 || dist < 0.03) {
          b.x = perchPos.x;
          b.y = perchPos.y;
          b.z = perchPos.z;
          b.vx = 0;
          b.vy = 0;
          b.vz = 0;
          b.state = isFocused ? 'basking' : 'perched';
          b.stateTimer = rng.range(3.6, 8.8);
          b.wingOpenAnnounced = false;
        }
      } else if (b.state === 'perched') {
        // Stay calmly seated on the flower head (tracking slight wind sway)
        b.x = perchPos.x;
        b.y = perchPos.y;
        b.z = perchPos.z;
        b.vx = 0;
        b.vy = 0;
        b.vz = 0;

        // Visit & lay eggs on coast buckwheat flower head
        if (targetPlant) {
          const visitRate = b.sex === 'female' ? 0.18 : 0.10;
          targetPlant.visitedScore = Math.min(1.5, targetPlant.visitedScore + dt * visitRate);
        }

        // Transition smoothly into basking if focused!
        if (isFocused) {
          b.state = 'basking';
          b.wingOpenAnnounced = false;
        } else {
          // Undisturbed perched: wings stay mostly closed upright (0.10–0.24 rad)
          // showing the square-spotted pearl-gray & orange-banded underside
          b.hoverOpenness = Math.max(0, b.hoverOpenness - dt * 1.15);
          const gentleRub = Math.sin(state.time * 1.9 + b.wanderSeed) * 0.035;
          const breezeTilt = Math.sin(state.time * 0.85 + b.id) * 0.025 * state.wind.strength;
          const closedAngle = clamp(0.16 + gentleRub + breezeTilt, 0.10, 0.24);
          const openBlend = smoothstep(0, 1, b.hoverOpenness);
          b.wingAngle = closedAngle + (1.35 - closedAngle) * openBlend;

          b.pitch += (0.05 - b.pitch) * Math.min(1, dt * 4.0);
          b.roll += (breezeTilt * 1.5 - b.roll) * Math.min(1, dt * 4.0);

          b.stateTimer -= dt;
          // Rain encourages sheltering/perching rather than frantic takeoff
          if (b.stateTimer <= 0 && state.rainIntensity < 0.45) {
            const next = pickTargetPerch(b.targetPlantId);
            if (next) {
              b.targetPlantId = next.plantId;
              b.targetPerchIdx = next.perchIdx;
            }
            b.state = 'flying';
            b.stateTimer = rng.range(1.6, 3.4);
            b.vy = 0.35;
          }
        }
      } else if (b.state === 'basking') {
        anyBasking = true;
        // Seated calmly on its flower head, aligning softly toward the morning sun
        b.x = perchPos.x;
        b.y = perchPos.y;
        b.z = perchPos.z;
        b.vx = 0;
        b.vy = 0;
        b.vz = 0;

        if (targetPlant) {
          const visitRate = b.sex === 'female' ? 0.18 : 0.10;
          targetPlant.visitedScore = Math.min(1.5, targetPlant.visitedScore + dt * visitRate);
        }

        // Align softly toward morning sun so light catches the dorsal scales
        b.yaw = lerpAngle(b.yaw, config.sunAzimuth, dt * 1.8);
        b.pitch += (0.12 - b.pitch) * Math.min(1, dt * 3.0);
        b.roll += (0 - b.roll) * Math.min(1, dt * 3.0);

        if (isFocused) {
          // Slowly and deliberately open wings (~0.14 rad -> ~1.35 rad)
          const prevOpen = b.hoverOpenness;
          b.hoverOpenness = Math.min(1, b.hoverOpenness + dt * 0.92);

          if (!b.wingOpenAnnounced && prevOpen < 0.42 && b.hoverOpenness >= 0.42) {
            b.wingOpenAnnounced = true;
            pendingEvents.push({
              type: 'wingOpen',
              butterflyId: b.id,
              sex: b.sex,
              x: b.x,
              y: b.y,
              z: b.z,
              time: state.time,
            });
          }

          const eased = smoothstep(0, 1, b.hoverOpenness);
          const livingBreath = Math.sin(state.time * 1.8 + b.wanderSeed) * 0.025 * eased;
          b.wingAngle = 0.14 + (1.35 - 0.14) * eased + livingBreath;
        } else {
          // Focus left: ease wings gently back upright, then return to perched
          b.hoverOpenness = Math.max(0, b.hoverOpenness - dt * 1.05);
          const eased = smoothstep(0, 1, b.hoverOpenness);
          b.wingAngle = 0.15 + (1.35 - 0.15) * eased;
          if (b.hoverOpenness <= 0.02) {
            b.hoverOpenness = 0;
            b.state = 'perched';
            b.stateTimer = rng.range(2.8, 6.0);
          }
        }
      } else if (b.state === 'leaving') {
        b.wingPhase += dt * (b.flapFreq * 0.95);
        const flap = Math.sin(b.wingPhase) * 0.5 + 0.5;
        b.wingAngle = 0.2 + 1.1 * flap;
        b.hoverOpenness = Math.max(0, b.hoverOpenness - dt * 1.8);

        // Drift upward and out toward the ocean mist
        const outAngle = Math.atan2(b.z, b.x) + Math.sin(b.wanderSeed) * 0.3;
        const desiredVx = Math.cos(outAngle) * 1.15 + state.wind.dirX * 0.35;
        const desiredVz = Math.sin(outAngle) * 1.15 + state.wind.dirZ * 0.35;
        const desiredVy = 0.48 + Math.sin(b.wingPhase * 0.2) * 0.1;

        const steer = Math.min(1, dt * 2.5);
        b.vx += (desiredVx - b.vx) * steer;
        b.vy += (desiredVy - b.vy) * steer;
        b.vz += (desiredVz - b.vz) * steer;

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;

        b.yaw = lerpAngle(b.yaw, Math.atan2(b.vx, b.vz), dt * 4.0);
        b.pitch += (-0.18 - b.pitch) * Math.min(1, dt * 4.0);
        b.roll += (0 - b.roll) * Math.min(1, dt * 4.0);

        const distFromCenter = Math.hypot(b.x, b.z);
        if (distFromCenter > config.duneRadius + 4.8 || b.y > 4.4) {
          state.butterflies.splice(i, 1);
        }
      }
    }

    state.butterflyCount = state.butterflies.length;
    state.isBasking = anyBasking;
  }

  function handleYearRollover() {
    state.year += 1;

    // Reset per-season butterfly & plant cycle flags for the coming year
    seasonWaveStarted = false;
    seasonFirstButterflySpawned = false;
    seasonSpawnedCount = 0;
    seasonTargetCount = 0;

    for (let i = 0; i < state.plants.length; i++) {
      const p = state.plants[i];
      p.yearsAlive += 1;
      p.seasonPeakBloom = 0;
      p.visitedScore = 0;
      p.seasonPupated = false;
      p.eggs = 0;
    }

    pendingEvents.push({
      type: 'newYear',
      year: state.year,
      pupaeCount: state.pupaeCount,
      time: state.time,
    });
  }

  function stepSub(dt, perchLookup) {
    state.time += dt;
    const dtMonths = dt / SECONDS_PER_MONTH;

    prevTotalMonths = state.totalMonths;
    state.totalMonths += dtMonths;
    state.month += dtMonths;

    while (state.month >= MONTHS_PER_YEAR) {
      state.month -= MONTHS_PER_YEAR;
      handleYearRollover();
    }
    state.monthIndex = Math.floor(state.month) % MONTHS_PER_YEAR;

    stepRainAndMoisture(dt);
    state.wind = getWind(state.time);
    stepPlants(dt, dtMonths);
    stepButterflyPopulation(dt);
    stepButterflies(dt, perchLookup);
  }

  function step(dt, perchLookup) {
    // Flush events generated before/during this step
    state.events = pendingEvents;
    pendingEvents = [];

    if (!Number.isFinite(dt) || dt <= 0) {
      return state;
    }

    let remaining = dt;
    while (remaining > 1e-7) {
      const chunk = remaining > MAX_SUBSTEP ? MAX_SUBSTEP : remaining;
      stepSub(chunk, perchLookup);
      remaining -= chunk;
    }

    if (pendingEvents.length > 0) {
      state.events = state.events.concat(pendingEvents);
      pendingEvents = [];
    }

    return state;
  }

  function setFocusPoint(pt) {
    if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.z)) {
      focusPoint = {
        x: pt.x,
        y: Number.isFinite(pt.y) ? pt.y : 0.5,
        z: pt.z,
      };
      // Moving pointer focus clears explicit lock if pointer moved elsewhere
      explicitFocusId = null;
    } else {
      focusPoint = null;
    }
  }

  function focusButterfly(id) {
    if (id === null || id === undefined) {
      explicitFocusId = null;
      return;
    }
    explicitFocusId = id;
    state.focusedButterflyId = id;
  }

  function clearFocus() {
    focusPoint = null;
    explicitFocusId = null;
    state.focusedButterflyId = null;
  }

  function getMonthName() {
    return MONTH_NAMES[Math.floor(state.month) % MONTHS_PER_YEAR];
  }

  function reset() {
    rng.reset(config.seed);
    nextPlantId = 1;
    nextButterflyId = 1;
    pendingEvents = [];

    rainActive = false;
    rainElapsed = 0;
    rainPeakStrength = 1;
    spawnCooldown = 0;
    seasonWaveStarted = false;
    seasonFirstButterflySpawned = false;
    seasonSpawnedCount = 0;
    seasonTargetCount = 0;
    overwinteringPupae = 0;
    prevTotalMonths = config.startMonth;

    focusPoint = null;
    explicitFocusId = null;

    state.time = 0;
    state.year = config.startYear;
    state.month = config.startMonth;
    state.totalMonths = config.startMonth;
    state.monthIndex = Math.floor(config.startMonth) % MONTHS_PER_YEAR;

    state.soilMoisture = 0.24;
    state.baseMoisture = 0.24;
    state.rainIntensity = 0;
    state.rainCount = 0;
    state.wind = getWind(0);

    state.plants = [];
    state.butterflies = [];

    state.parvifoliumCount = 0;
    state.fasciculatumCount = 0;
    state.parvifoliumBloomVigor = 0;
    state.butterflyCount = 0;

    state.pupaeCount = 0;
    state.activeSeasonsWithBlues = 0;
    state.firstArrivalDone = false;
    state.firstArrivalTime = null;
    state.firstArrivalButterflyId = null;

    state.focusedButterflyId = null;
    state.isBasking = false;

    state.events = [];
    state.lastPlantEvent = null;

    return state;
  }

  /**
   * Deterministically seeds a populated ecological moment (useful for film renders,
   * previews, or jumping straight into peak summer / Year 2+ states).
   */
  function seedDemoState(opts = {}) {
    reset();

    const targetYear = opts.year ?? 1;
    const targetMonth = opts.month ?? 6.2; // Mid-July peak bloom
    const plantDefs = opts.plants ?? [
      { x: -1.1, z: 0.4, species: 'parvifolium' },
      { x: 0.2, z: -0.5, species: 'parvifolium' },
      { x: 1.35, z: 0.35, species: 'parvifolium' },
      { x: -0.35, z: 1.25, species: 'parvifolium' },
      { x: 2.35, z: -0.8, species: 'fasciculatum' },
    ];

    state.year = targetYear;
    state.month = targetMonth % MONTHS_PER_YEAR;
    state.totalMonths = (targetYear - 1) * MONTHS_PER_YEAR + state.month;
    state.monthIndex = Math.floor(state.month) % MONTHS_PER_YEAR;

    if (typeof opts.pupaeCount === 'number' && opts.pupaeCount > 0) {
      state.pupaeCount = opts.pupaeCount;
      overwinteringPupae = opts.pupaeCount;
    } else if (targetYear > 1) {
      state.pupaeCount = (targetYear - 1) * 10;
      overwinteringPupae = state.pupaeCount;
    }

    for (let i = 0; i < plantDefs.length; i++) {
      const def = plantDefs[i];
      const p = plant(def.x, def.z, def.species ?? 'parvifolium');
      if (p) {
        p.yearsAlive = Math.max(0, targetYear - 1);
        p.ageMonths = 3.5 + p.yearsAlive * 12;
        p.establishment = 1.0;
        p.vigor = opts.vigor ?? 0.92;
        p.maturity = p.yearsAlive === 0 ? 0.98 : p.yearsAlive === 1 ? 1.18 : 1.35;
        p.foliage = p.maturity;
        p.tuckPulse = 0;
      }
    }

    if (opts.rain) {
      triggerRain(typeof opts.rain === 'number' ? opts.rain : 1);
    }

    // Settle seasonal bloom curves immediately
    stepPlants(0.016, 0);
    for (let k = 0; k < 20; k++) {
      stepPlants(0.1, 0);
    }

    const desiredButterflies = opts.butterflies ?? (
      state.month >= FLIGHT_WINDOW_START && state.month <= FLIGHT_WINDOW_END && state.parvifoliumBloomVigor >= BLOOM_VIGOR_THRESHOLD
        ? (targetYear === 1 ? 5 : targetYear === 2 ? 11 : 18)
        : 0
    );

    if (desiredButterflies > 0) {
      seasonWaveStarted = true;
      seasonFirstButterflySpawned = true;
      state.activeSeasonsWithBlues = Math.max(1, targetYear);
      seasonTargetCount = Math.min(MAX_BUTTERFLIES, desiredButterflies);

      for (let i = 0; i < seasonTargetCount; i++) {
        const b = spawnButterfly(i === 0);
        if (!b) break;
        const tp = findPlantById(b.targetPlantId);
        const perch = tp ? resolvePerchPosition(tp, b.targetPerchIdx, null) : { x: 0, y: 0.5, z: 0 };
        if (i % 2 === 0) {
          // Half perched calmly on flower heads
          b.x = perch.x;
          b.y = perch.y;
          b.z = perch.z;
          b.vx = 0;
          b.vy = 0;
          b.vz = 0;
          b.state = 'perched';
          b.wingAngle = 0.16;
          b.stateTimer = rng.range(3.5, 8.0);
        } else {
          // Half fluttering near blooming shrubs
          b.x = perch.x + rng.range(-0.9, 0.9);
          b.y = perch.y + rng.range(0.35, 0.9);
          b.z = perch.z + rng.range(-0.9, 0.9);
          b.state = 'flying';
          b.stateTimer = rng.range(1.2, 3.0);
        }
      }
    }

    if (opts.focusFirst && state.butterflies.length > 0) {
      focusButterfly(state.butterflies[0].id);
    }

    // Clear setup events so callers start clean
    pendingEvents = [];
    state.events = [];
    state.butterflyCount = state.butterflies.length;

    if (opts.prestepSeconds && opts.prestepSeconds > 0) {
      const steps = Math.ceil(opts.prestepSeconds / (1 / 30));
      const dt = opts.prestepSeconds / steps;
      for (let s = 0; s < steps; s++) {
        step(dt, opts.perchLookup);
      }
    }

    return state;
  }

  return {
    state,
    step,
    plant,
    triggerRain,
    setFocusPoint,
    focusButterfly,
    clearFocus,
    getWind,
    getMonthName,
    reset,
    seedDemoState,
  };
}
