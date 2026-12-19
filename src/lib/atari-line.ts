// Atari 8-bit line bench: pure helpers for the /atari workbench.
// PORTB ($D301 / 54017) on the 130XE, POKEY tone math, and an approximate GTIA palette.

export const PORTB_ADDRESS = 0xd301; // 54017
export const PORTB_DEFAULT = 0xfd; // 253: OS on, BASIC on, bank 3, no extended access, self-test off

export type PortbBits = {
  osRom: boolean; // bit 0 = 1 -> OS ROM in at $C000-$CFFF and $D800-$FFFF
  basic: boolean; // bit 1 = 0 -> BASIC ROM in at $A000-$BFFF
  bank: number; // bits 2-3 -> which 16K extended bank shows in the $4000-$7FFF window
  cpuExt: boolean; // bit 4 = 0 -> the 6502 sees the extended bank
  anticExt: boolean; // bit 5 = 0 -> ANTIC fetches display data from the extended bank (130XE)
  selfTest: boolean; // bit 7 = 0 (with OS on) -> self-test ROM at $5000-$57FF
};

export function decodePortb(value: number): PortbBits {
  const v = value & 0xff;
  return {
    osRom: (v & 1) === 1,
    basic: (v & 2) === 0,
    bank: (v >> 2) & 3,
    cpuExt: (v & 16) === 0,
    anticExt: (v & 32) === 0,
    selfTest: (v & 128) === 0,
  };
}

export function encodePortb(bits: PortbBits): number {
  let v = 0x40; // bit 6 unused on the 130XE, normally reads high
  if (bits.osRom) v |= 1;
  if (!bits.basic) v |= 2;
  v |= (bits.bank & 3) << 2;
  if (!bits.cpuExt) v |= 16;
  if (!bits.anticExt) v |= 32;
  if (!bits.selfTest) v |= 128;
  return v;
}

export type MapRegion = { start: number; end: number; label: string; kind: 'ram' | 'ext' | 'rom' | 'io' | 'test' };

export function memoryMap(value: number): MapRegion[] {
  const b = decodePortb(value);
  const map: MapRegion[] = [{ start: 0x0000, end: 0x3fff, label: 'Main RAM', kind: 'ram' }];
  if (b.cpuExt) map.push({ start: 0x4000, end: 0x7fff, label: `Extended bank ${b.bank}`, kind: 'ext' });
  else if (b.selfTest && b.osRom) {
    map.push({ start: 0x4000, end: 0x4fff, label: 'Main RAM', kind: 'ram' });
    map.push({ start: 0x5000, end: 0x57ff, label: 'Self-test ROM', kind: 'test' });
    map.push({ start: 0x5800, end: 0x7fff, label: 'Main RAM', kind: 'ram' });
  } else map.push({ start: 0x4000, end: 0x7fff, label: 'Main RAM', kind: 'ram' });
  map.push({ start: 0x8000, end: 0x9fff, label: 'Main RAM', kind: 'ram' });
  map.push(b.basic ? { start: 0xa000, end: 0xbfff, label: 'Atari BASIC ROM', kind: 'rom' } : { start: 0xa000, end: 0xbfff, label: 'Main RAM', kind: 'ram' });
  map.push(b.osRom ? { start: 0xc000, end: 0xcfff, label: 'OS ROM', kind: 'rom' } : { start: 0xc000, end: 0xcfff, label: 'Main RAM', kind: 'ram' });
  map.push({ start: 0xd000, end: 0xd7ff, label: 'Hardware: GTIA · POKEY · PIA · ANTIC', kind: 'io' });
  map.push(b.osRom ? { start: 0xd800, end: 0xffff, label: 'OS ROM + math pack', kind: 'rom' } : { start: 0xd800, end: 0xffff, label: 'Main RAM', kind: 'ram' });
  return map;
}

export const hex = (n: number, width = 2) => '$' + n.toString(16).toUpperCase().padStart(width, '0');

// POKEY: with the default 64 kHz base clock, a channel divides by (AUDF + 1)
// and the pure-tone output toggles on each underflow, so the heard pitch is half that rate.
export const POKEY_CLOCK_NTSC = 1789790;
export const POKEY_BASE_NTSC = 63921;
export const pokeyHz = (audf: number) => POKEY_BASE_NTSC / (2 * ((audf & 255) + 1));

export const DISTORTIONS: Record<number, string> = {
  0: '5-bit + 17-bit poly · rumble',
  2: '5-bit poly · buzz',
  4: '5-bit + 4-bit poly · engine',
  6: '5-bit poly · buzz',
  8: '17-bit poly · white noise',
  10: 'pure tone',
  12: '4-bit poly · growl',
  14: 'pure tone',
};

function lfsr(bits: number, taps: number[]): Uint8Array {
  const len = (1 << bits) - 1;
  const out = new Uint8Array(len);
  let reg = (1 << bits) - 1;
  for (let i = 0; i < len; i++) {
    out[i] = reg & 1;
    let fb = 0;
    for (const t of taps) fb ^= (reg >> t) & 1;
    reg = (reg >> 1) | (fb << (bits - 1));
  }
  return out;
}

let polys: { p4: Uint8Array; p5: Uint8Array; p17: Uint8Array } | null = null;
function getPolys() {
  if (!polys) polys = { p4: lfsr(4, [0, 1]), p5: lfsr(5, [0, 2]), p17: lfsr(17, [0, 5]) };
  return polys;
}

// Renders one voice of Atari BASIC's SOUND v,pitch,distortion,volume into samples.
export function renderPokeyVoice(audf: number, distortion: number, volume: number, sampleRate: number, seconds: number) {
  const n = Math.max(1, Math.floor(sampleRate * seconds));
  const out = new Float32Array(n);
  const vol = Math.max(0, Math.min(15, volume)) / 15;
  if (vol === 0) return out;
  const { p4, p5, p17 } = getPolys();
  const d = distortion & 14;
  const rate = POKEY_BASE_NTSC / ((audf & 255) + 1); // underflows per second
  const cyclesPerTick = Math.round(POKEY_CLOCK_NTSC / rate);
  let phase = 0;
  let cyc = 0;
  let level = 0;
  const step = rate / sampleRate;
  for (let i = 0; i < n; i++) {
    phase += step;
    while (phase >= 1) {
      phase -= 1;
      cyc += cyclesPerTick;
      const gate = p5[cyc % 31] === 1;
      if (d === 10 || d === 14) level ^= 1;
      else if (d === 8) level = p17[cyc % 131071];
      else if (d === 12) level = p4[cyc % 15];
      else if (d === 2 || d === 6) { if (gate) level ^= 1; }
      else if (d === 0) { if (gate) level = p17[cyc % 131071]; }
      else if (d === 4) { if (gate) level = p4[cyc % 15]; }
    }
    out[i] = (level ? 1 : -1) * vol * 0.22;
  }
  return out;
}

// GTIA colors: 16 hues x 16 luminances; normal modes use the even luminances (128 colors).
// Hue angles are a hand-tuned NTSC approximation. Real sets, TVs and PAL machines vary.
const HUE_ANGLES = [0, 42, 30, 14, 352, 322, 290, 258, 232, 212, 192, 168, 128, 92, 68, 48];
export const HUE_NAMES = ['gray', 'gold', 'orange', 'red-orange', 'pink', 'purple', 'purple-blue', 'blue', 'blue', 'light blue', 'turquoise', 'green-blue', 'green', 'yellow-green', 'orange-green', 'light orange'];

export function gtiaColor(value: number): string {
  const hue = (value >> 4) & 15;
  const lum = value & 15;
  const light = 4 + lum * 5.9;
  if (hue === 0) return `hsl(0 0% ${light.toFixed(1)}%)`;
  const sat = 62 - Math.abs(lum - 7) * 3;
  return `hsl(${HUE_ANGLES[hue]} ${sat}% ${Math.min(94, light).toFixed(1)}%)`;
}

// Color registers and their OS shadow addresses, as SETCOLOR numbers them.
export const COLOR_REGISTERS = [
  { setcolor: 0, shadow: 708, role: 'COLOR0 · playfield 0' },
  { setcolor: 1, shadow: 709, role: 'COLOR1 · text luminance in GRAPHICS 0' },
  { setcolor: 2, shadow: 710, role: 'COLOR2 · text background in GRAPHICS 0' },
  { setcolor: 3, shadow: 711, role: 'COLOR3 · playfield 3' },
  { setcolor: 4, shadow: 712, role: 'COLOR4 · border / background' },
];

export const setcolorLine = (reg: number, value: number) => `SETCOLOR ${reg},${(value >> 4) & 15},${value & 15}`;
export const pokeLine = (shadow: number, value: number) => `POKE ${shadow},${value & 255}`;
