// Pickup: the scoopers, and the places you can lose forty pickleballs. Feet. x is across, y is away from you.

/** What you can pick them up with. `gap` is how close to a wall it stops working; `body` is how much room you take up pushing it. */
export const TOOLS = {
  hands: { name: 'Hands', holds: 4, reach: 1.5, body: 0.8, gap: 0, under: 0, wheels: false, says: 'Holds 4. Can’t reach underneath.' },
  tube: { name: 'The tube', holds: 10, reach: 1.5, body: 0.8, gap: 0, under: 2.5, wheels: false, says: 'Holds 10. Does the edges, and underneath.' },
  roller: { name: 'The roller', holds: 45, reach: 2.25, body: 1.2, gap: 1.35, under: 0, wheels: true, says: 'Holds 45. Can’t do the edges.' },
  mower: { name: 'The mower', holds: 150, reach: 3.4, body: 2.2, gap: 2.6, under: 0, wheels: true, says: 'Holds 150. Really can’t do the edges.' },
  blower: { name: 'Leaf blower', holds: 0, reach: 0, body: 0.8, gap: 0, under: 0, wheels: false, blows: 6.5, says: 'Holds none. Moves them somewhere better.' },
};

const box = (k, x, y, w, h, o = {}) => ({ k, x, y, w, h, ...o });
const round = (k, x, y, r, o = {}) => ({ k, x, y, r, ...o });
/** The pickle, in his folding chair. He won't lift his feet. */
const pickle = (x, y) => box('pickle', x, y, 2.8, 2.6, { under: true });
const net = () => box('net', 0, 27, 22, 0.3, { thin: true });

const PARK = { ground: '#c98a70', court: '#2f7fae', kitchen: '#4f9cc4', lines: '#f7f3e6', edge: 'fence', sky: '#a9d3ea', sun: '#ffe9c0' };
const GYM = { ground: '#c9955c', court: '#d3a269', kitchen: '#c98f55', lines: '#1c3b63', edge: 'wall', sky: '#7f8da0', sun: '#fff4e2', wood: true };
const BEACH = { ground: '#ead2a0', court: '#ead2a0', kitchen: '#e4c98f', lines: '#2f6f8f', edge: 'rope', sky: '#bfe3f0', sun: '#fff0cc', sand: true };
const ROOF = { ground: '#b9bcc0', court: '#3f8f6d', kitchen: '#5aa585', lines: '#f7f3e6', edge: 'parapet', sky: '#c4d8ea', sun: '#ffe3b4' };
const LOT = { ground: '#6d7278', court: '#767c83', kitchen: '#7f858c', lines: '#f2d24a', edge: 'fence', sky: '#b9cfe0', sun: '#ffe9c0' };
const NIGHT = { ground: '#37465f', court: '#23466e', kitchen: '#2c5684', lines: '#dfe6f2', edge: 'fence', sky: '#0e1830', sun: '#8fa8dc', dark: true };

export const PLACES = [
  { id: 'park', seed: 5, short: 'Rec park', name: 'The rec park', line: 'You can hold four.', w: 30, l: 54, look: PARK, tools: ['hands'], n: 12, half: true, basket: [-12.2, 4.4],
    things: [net(), pickle(13.2, 50.4), box('bench', 13.8, 14, 1.6, 6.5, { under: true })] },
  { id: 'whole', seed: 7, short: 'Whole basket', name: 'The whole basket', line: 'The roller won’t go by the fence. The tube will.', w: 30, l: 54, look: PARK, tools: ['tube', 'roller'], n: 40, basket: [-12.6, 27],
    things: [net(), pickle(13.2, 50.4), box('bench', 13.8, 14, 1.6, 6.5, { under: true }), box('bag', -14.1, 40, 1.5, 3)] },
  { id: 'gym', seed: 3, short: 'Church gym', name: 'The church gym', line: 'Some of them went under the bleachers.', w: 32, l: 54, look: GYM, tools: ['tube', 'roller'], n: 40, basket: [-13.4, 4],
    things: [net(), box('bleachers', 13.7, 30, 4.6, 34, { under: true }), box('piano', -14.2, 46, 2.6, 5.4), box('stack', -14.4, 17, 2.2, 2.2), pickle(-5, 52.4)] },
  { id: 'beach', seed: 4, short: 'The beach', name: 'The beach', line: 'Wheels don’t work here, and it’s windy.', w: 30, l: 54, look: BEACH, tools: ['tube', 'blower', 'roller'], n: 32, basket: [-12.4, 5],
    things: [net(), box('towel', 13.35, 13, 3, 6.4), round('umbrella', 9.6, 8.6, 0.5), box('cooler', -13.95, 34, 1.8, 2.6), pickle(-11.6, 50)], wind: { x: 0.34, y: 0.1 } },
  { id: 'dog', seed: 4, short: 'The dog', name: 'Somebody’s dog', line: 'He’s helping. Walk up to him and he’ll drop it.', w: 30, l: 54, look: PARK, tools: ['tube', 'roller'], n: 36, basket: [-12.6, 27],
    things: [net(), pickle(13.2, 4.4), box('bench', 13.8, 40, 1.6, 6.5, { under: true }), round('bin', -13.2, 49, 1.1)], dog: true },
  { id: 'roof', seed: 1, short: 'Office roof', name: 'The office roof', line: 'It slopes. Mind the drain.', w: 32, l: 54, look: ROOF, tools: ['tube', 'roller', 'mower'], n: 44, basket: [13.2, 4.4],
    things: [net(), box('ac', -13.7, 38, 4.4, 6), box('ac', 13.9, 47, 4, 4.4), round('vent', -13.6, 12, 0.9), round('vent', 13.6, 20, 0.9), pickle(-12.8, 50.6)], drain: { x: 3.2, y: 13, r: 17 } },
  { id: 'neighbors', seed: 4, short: 'Neighbors', name: 'The neighbors’ balls', line: 'The orange ones aren’t yours. Taking one costs ten steps.', w: 30, l: 54, look: PARK, tools: ['tube', 'roller', 'mower'], n: 40, orange: 12, basket: [-12.6, 27],
    things: [net(), pickle(13.2, 27), box('bench', -13.8, 11, 1.6, 6.5, { under: true }), box('bag', 14.1, 44, 1.5, 3), round('bin', 13.2, 7, 1.1)] },
  { id: 'lot', seed: 1, short: 'Parking lot', name: 'The parking lot', line: 'The mower doesn’t go under a car. Nothing with wheels does.', w: 34, l: 54, look: LOT, tools: ['tube', 'roller', 'mower', 'blower'], n: 48, basket: [0, 4],
    things: [net(), box('car', -13.7, 41, 6, 13.5, { under: true, c: '#c9483a' }), box('car', 13.7, 16, 6, 13.5, { under: true, c: '#e7e2d6' }), round('cone', -8, 14, 0.6), round('cone', 8.5, 37, 0.6), round('pole', 14.4, 34, 0.6), pickle(13.4, 50.4)] },
  { id: 'night', seed: 14, short: 'Lights off', name: 'After the lights go off', line: 'They go off at ten.', w: 30, l: 54, look: NIGHT, tools: ['tube', 'roller'], n: 34, basket: [12.6, 27], dark: 9,
    things: [net(), pickle(-13.2, 50.4), box('bench', -13.8, 16, 1.6, 6.5, { under: true }), box('bag', 14.15, 42, 1.4, 3)] },
  { id: 'club', seed: 1, short: 'Whole club', name: 'The whole club', line: 'A hundred and fifty. Everybody’s gone to lunch.', w: 42, l: 72, look: PARK, tools: ['tube', 'roller', 'mower', 'blower'], n: 150, basket: [0, 4], big: true, dog: true,
    things: [box('net', 0, 38, 32, 0.3, { thin: true }), pickle(19.2, 38), box('bench', -19.8, 20, 1.6, 7, { under: true }), box('bench', 19.8, 58, 1.6, 7, { under: true }), box('bag', -20.1, 50, 1.5, 3), round('bin', -18.8, 67.6, 1.1), box('bag', 18.9, 12, 3, 1.5)] },
];

/** Where today's basket is. Same place, same balls, for everybody. */
const WEEK = ['whole', 'gym', 'neighbors', 'whole', 'lot', 'night', 'gym'];
export const EPOCH = Math.floor(Date.UTC(2026, 11, 30) / 86400000);
export function placeOfDay(day) {
  const base = PLACES.find((p) => p.id === WEEK[(((day - EPOCH) % 7) + 7) % 7]);
  return { ...base, n: 30, orange: base.orange ? 8 : 0, seed: day * 7919 + 5, day };
}
