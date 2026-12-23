// Type-in No. 1: a 45-line Atari BASIC program that draws one CC0 Noun.
// Pure helpers for /atari/type-in: the listing, the DATA lines, and the inks the page shows.

export const PROGRAM = [
  'REM ONE WHOLE NOUN, 32 BY 32',
  'REM ATARI 130XE, OR ANY XL/XE',
  'DIM A$(22),C$(1)',
  'GRAPHICS 10',
  'FOR I=704 TO 712:READ C:POKE I,C',
  'NEXT I',
  'FOR Y=36 TO 186 STEP 6',
  'READ A$:X=1:SOUND 0,222-Y,10,6',
  'B=X:C$=A$(X,X)',
  'X=X+1:IF X>22 THEN 120',
  'IF A$(X,X)=C$ THEN 100',
  'IF C$="." THEN 160',
  'COLOR VAL(C$)',
  'FOR S=Y TO Y+5:PLOT 16+B*2,S',
  'DRAWTO 15+X*2,S:NEXT S',
  'IF X<23 THEN 90',
  'NEXT Y:SOUND 0,0,0,0',
  'GOTO 180',
];

export const COLUMNS = 22;
export const ROWS = 26;

// One color number for each of the nine registers, 704 to 712. Register 0 is the background.
export const COLORS = [12, 152, 116, 4, 2, 52, 14, 0, 156];

export const PICTURE = [
  '3333333333333333333333',
  '3686666666666666666663',
  '3111111111111111111113',
  '3111111111111111111113',
  '3111111111111111111113',
  '3111155555515555551113',
  '3111156677515667751113',
  '3155556677555667751113',
  '3151156677515667751113',
  '3151156677515667751113',
  '3111155555515555551113',
  '3111111111111111111113',
  '3334343434343434343433',
  '3344444444444444444443',
  '3343434343434343434333',
  '3444444444444444444433',
  '3333333333333333333333',
  '....22222222222222....',
  '....22221222122222....',
  '....22.21221222222....',
  '....22.21212112222....',
  '....22.22122112222....',
  '....22.21222112222....',
  '....22.22222222222....',
  '....22.22222222222....',
  '....22.22222222222....',
];

export function buildListing(colors: number[] = COLORS, picture: string[] = PICTURE): string {
  if (colors.length !== 9) throw new Error('nine color numbers, one per register');
  if (picture.length !== ROWS || picture.some((row) => !/^[.0-8]{22}$/.test(row))) throw new Error('26 rows of 22 characters, 0 to 8 or a dot');
  return [...PROGRAM, `DATA ${colors.join(',')}`, ...picture.map((row) => `DATA ${row}`)]
    .map((line, i) => `${(i + 1) * 10} ${line}`)
    .join('\n');
}

// READ, the way the program does it: nine numbers, then 26 strings.
export function readData(listing: string): { colors: number[]; picture: string[] } {
  const data = listing.split('\n').map((line) => /^\d+ DATA (.*)$/.exec(line)?.[1]).filter((d): d is string => d !== undefined);
  return { colors: (data[0] ?? '').split(',').map(Number), picture: data.slice(1) };
}

export type Run = { row: number; from: number; to: number; digit: string };

// Lines 90 to 160: neighbouring characters that match are drawn as one bar; dots are skipped.
export function runsInRow(text: string, row = 0): Run[] {
  const runs: Run[] = [];
  let x = 0;
  while (x < text.length) {
    const from = x;
    const digit = text[x];
    while (x < text.length && text[x] === digit) x += 1;
    if (digit !== '.') runs.push({ row, from, to: x, digit });
  }
  return runs;
}

// SOUND 0,222-Y,10,6 for row r, as the pitch number POKEY gets.
export const pitchForRow = (row: number) => 222 - (36 + row * 6);

// Two dozen Atari color numbers and how this page shows them. A television will disagree.
export const INKS: { value: number; hex: string; name: string }[] = [
  { value: 0, hex: '#000000', name: 'black' }, { value: 2, hex: '#393939', name: 'charcoal' }, { value: 4, hex: '#797979', name: 'gray' }, { value: 8, hex: '#cbcbcb', name: 'silver' },
  { value: 12, hex: '#f0f0f0', name: 'paper' }, { value: 14, hex: '#ffffff', name: 'white' }, { value: 24, hex: '#ffc229', name: 'gold' }, { value: 28, hex: '#ffe78f', name: 'butter' },
  { value: 34, hex: '#8a3b12', name: 'rust' }, { value: 40, hex: '#ff9c3f', name: 'orange' }, { value: 52, hex: '#df261d', name: 'red' }, { value: 58, hex: '#ff9292', name: 'salmon' },
  { value: 68, hex: '#a433a6', name: 'plum' }, { value: 88, hex: '#d692ff', name: 'lilac' }, { value: 116, hex: '#444cde', name: 'computer blue' }, { value: 130, hex: '#17327f', name: 'navy' },
  { value: 148, hex: '#1c70c6', name: 'READY blue' }, { value: 152, hex: '#55b6ff', name: 'sky' }, { value: 156, hex: '#9be0ff', name: 'ice' }, { value: 166, hex: '#1f9aa6', name: 'teal' },
  { value: 180, hex: '#1c8a45', name: 'green' }, { value: 200, hex: '#86d822', name: 'lime' }, { value: 212, hex: '#6d7a16', name: 'olive' }, { value: 236, hex: '#e6d25a', name: 'straw' },
];
export const inkHex = (value: number) => INKS.find((ink) => ink.value === value)?.hex ?? '#808080';
