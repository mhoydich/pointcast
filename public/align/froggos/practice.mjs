import { ANCHOR_PLACES, PRACTICES, solarPosition, lunarPhase, compass16 } from '../astro.mjs';

export const portraits = [1800, 1179, 416, 1103, 1401, 222, 1710, 777, 1684, 1234, 420, 1482,
  1648, 2078, 2360, 829, 294, 1006, 1024, 495, 1999, 2080, 2222, 2408];
export const portraitURL = id => '/froggos/plop/froggos/' + id + '.png';
export const places = ANCHOR_PLACES;
export const minutes = [1, 3, 5, 10, 0];
export const elements = {
  earth: {
    cue: 'Settle your feet. Let the ground hold you.',
    prayer: 'May I be steady when someone leans on me.',
    honor: 'Who gave you a place to land?',
    lines: ['For the ones who stayed.', 'For the ground under my feet.', 'For the meal that brought us together.'],
  },
  water: {
    cue: 'Let the ripples slow your breathing.',
    prayer: 'May I let go of what was never mine to carry.',
    honor: 'Who made a hard day a little easier?',
    lines: ['For the kindness that found me.', 'For a friend who listened.', 'For a fresh start.'],
  },
  fire: {
    cue: 'Find a little warmth in each breath.',
    prayer: 'May I use my strength to keep someone warm.',
    honor: 'Who helped you find your courage?',
    lines: ['For the spark you gave me.', 'For one more try.', 'For a light left on.'],
  },
  air: {
    cue: 'Rest here and breathe at your own pace.',
    prayer: 'May I leave room for an unexpected joy.',
    honor: 'Who gives you space to be yourself?',
    lines: ['For a little room to grow.', 'For the words I finally said.', 'For the laughter we share.'],
  },
};

export function choices(hash) {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const place = places.find(v => v.id === p.get('place')) || places[0];
  const frog = Number(p.get('frog'));
  const duration = minutes.find(n => String(n) === p.get('min'));
  return {
    place, frog: portraits.includes(frog) ? frog : portraits[0],
    element: Object.hasOwn(elements, p.get('el')) ? p.get('el') : 'water',
    duration: duration ?? 1,
  };
}

export function sceneHash({place, frog, element, duration}) {
  return '#' + new URLSearchParams({frog, el: element, min: duration, place: place.id});
}

export function sky(place, when = new Date()) {
  const sun = solarPosition(place.lat, place.lon, when);
  const moon = lunarPhase(when);
  const rising = sun.skyPhase === 'night' || !sun.isSetting;
  const angle = rising ? sun.sunriseAzimuthDeg : sun.sunsetAzimuthDeg;
  const direction = angle == null ? 'North · 0°' : compass16(angle) + ' · ' + angle.toFixed(0) + '°';
  return {
    label: angle == null ? 'True north' : rising ? 'Sunrise' : 'Sunset',
    direction,
    name: place.name.split(' · ')[0],
    moon: moon.name + ' · ' + moon.illuminationPct + '%',
    water: place.waterName,
  };
}

// Six seconds to arrive. Keep only complete cycles so a session never cuts
// through a hold or an exhale. The last seconds are always self-paced.
export function moment({element, duration}, elapsed) {
  const time = Math.max(0, elapsed);
  const total = duration ? duration * 60 : Infinity;
  const remaining = Math.max(0, Math.ceil(total - time));
  if (!remaining) return {stage: 'honor', remaining};
  const intro = 6;
  if (time < intro) return {stage: 'align', cue: 'Arrive', remaining, expansion: 0};
  const rhythm = PRACTICES.find(p => p.id === element).cadence;
  const period = rhythm.reduce((a,b) => a + b, 0);
  if (!period || time - intro >= Math.floor((total - intro) / period) * period) {
    return {stage:'pray', cue: 'Be still', remaining, expansion: 0.5};
  }
  let offset = (time - intro) % period;
  for (const [phase, len] of rhythm.entries()) {
    if (offset < len) {
      const t = (1 - Math.cos(Math.PI * offset / len)) / 2;
      return {
        stage:'pray', remaining, cue:['Breathe in', 'Pause', 'Breathe out', 'Rest'][phase],
        expansion: [t, 1, 1 - t, 0][phase], count: Math.ceil(len - offset), phase,
      };
    }
    offset -= len;
  }
}

export function readFlowers(raw) {
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter(f => f && typeof f.el === 'string' && Object.hasOwn(elements, f.el) && portraits.includes(f.frog)
      && Number.isInteger(f.line) && f.line >= 0 && f.line < elements[f.el].lines.length
      && places.some(p => p.id === f.place) && Number.isFinite(f.when) && f.when > 0 && f.when < 8.64e15).slice(0,24);
  } catch { return []; }
}
