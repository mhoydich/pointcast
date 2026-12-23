// Eight buildings on one street, drawn pixel by pixel. Each is 44 wide and 40 tall and stands on the last row.
// Windows use var(--lit) and doors var(--door), so a page can switch the lights on without a second picture.
export const W = 44, H = 40;
const LIT = 'var(--lit,#cfe6f2)', DOOR = 'var(--door,#081f39)';
function grid() {
  const g = Array.from({ length: H }, () => Array(W).fill(null));
  const a = {
    p(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c; return a; },
    r(x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) a.p(i, j, c); return a; },
    // rows of characters: a map of letters to colors, dots are empty
    m(x, y, rows, map) { rows.forEach((row, j) => [...row].forEach((ch, i) => { if (map[ch]) a.p(x + i, y + j, map[ch]); })); return a; },
    disc(cx, cy, r, c, keep = () => true) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r && keep(x, y)) a.p(x, y, c); return a; },
    path() { const by = new Map(); for (let y = 0; y < H; y++) for (let x = 0; x < W;) { const c = g[y][x]; if (!c) { x++; continue; } let n = 1; while (x + n < W && g[y][x + n] === c) n++; (by.get(c) || by.set(c, []).get(c)).push([x, y, n]); x += n; }
      return [...by].map(([c, runs]) => `<path fill="${c}" d="${runs.map(([x, y, n]) => `M${x} ${y}h${n}v1h-${n}z`).join('')}"/>`).join(''); },
  };
  return a;
}
const B = {
  // A roadside stand under a boomerang roof, with the site's sun over blue water for a sign.
  elsegundo() {
    const a = grid(), wall = '#fff7e6', trim = '#e2d6bd', roof = '#ff6a3d', navy = '#081f39', blue = '#1f5bd8';
    a.r(21, 13, 2, 6, navy).disc(22, 10, 9, roof, (x, y) => y < 9).r(14, 9, 16, 1, '#ffb199').r(13, 10, 18, 1, blue).r(14, 12, 16, 1, blue).r(16, 14, 12, 1, blue);
    a.r(6, 21, 32, 18, wall).r(6, 37, 32, 2, trim);
    for (let i = 0; i < 40; i++) a.r(2 + i, 20 - (i < 6 ? 2 : i < 12 ? 1 : i < 22 ? 0 : i < 31 ? 1 : 2), 1, 3, roof);
    a.r(2, 22, 40, 1, '#c9441f').r(4, 23, 2, 16, navy).r(38, 23, 2, 16, navy);
    a.r(9, 25, 8, 7, navy).r(10, 26, 6, 5, LIT).r(13, 26, 1, 5, navy).r(27, 25, 8, 7, navy).r(28, 26, 6, 5, LIT).r(31, 26, 1, 5, navy);
    a.r(8, 33, 10, 1, blue).r(26, 33, 10, 1, blue).r(19, 26, 6, 13, DOOR).r(20, 27, 4, 4, LIT).p(23, 33, '#ffd15c');
    return a;
  },
  // A small brick hall with columns, steps and a pennant.
  university() {
    const a = grid(), brick = '#b4472e', dark = '#8d3320', stone = '#fff7e6', shade = '#ddd0b4', navy = '#081f39', sun = '#ffd15c';
    a.r(21, 2, 1, 9, navy).m(22, 2, ['ssssssss', 'sssssss.', 'ssssss..', 'sssssss.', 'ssssssss'], { s: sun });
    for (let i = 0; i < 8; i++) a.r(21 - i * 2, 11 + i, 2 + i * 4, 1, navy);
    a.disc(22, 16, 2, sun).r(4, 19, 36, 2, stone).r(4, 21, 36, 1, shade).r(5, 22, 34, 14, brick);
    for (let y = 23; y < 36; y += 3) for (let x = 5 + (y % 2) * 3; x < 39; x += 6) a.r(x, y, Math.min(3, 39 - x), 1, dark);
    for (const x of [6, 13, 28, 35]) a.r(x, 22, 3, 14, stone).r(x + 2, 22, 1, 14, shade);
    a.r(10, 25, 2, 6, LIT).r(32, 25, 2, 6, LIT).r(18, 24, 8, 12, stone).r(19, 25, 6, 11, DOOR).r(20, 26, 4, 3, LIT).p(23, 31, sun);
    a.r(3, 36, 38, 1, stone).r(2, 37, 40, 1, shade).r(1, 38, 42, 1, stone);
    return a;
  },
  // A radio station: a low dark studio, a tall mast, a dish and a lamp over the door.
  pointcast() {
    const a = grid(), body = '#20242c', edge = '#3a414d', amber = '#ffb02e', red = '#e23d28', white = '#8b94a3';
    for (let y = 3; y < 23; y++) { const s = Math.floor((y - 3) / 5); a.p(31 - s, y, y % 4 < 2 ? red : white).p(32 + s, y, y % 4 < 2 ? red : white); if (y % 4 === 1) a.r(31 - s, y, 2 + s * 2, 1, y % 8 === 1 ? red : white); }
    a.r(31, 1, 2, 2, amber).m(35, 0, ['a...', '.a..', '.a.a', '.a..', 'a...'], { a: amber }).m(25, 0, ['...a', '..a.', 'a.a.', '..a.', '...a'], { a: amber });
    a.r(3, 23, 38, 16, body).r(3, 23, 38, 2, edge).r(3, 36, 38, 3, edge);
    a.disc(11, 17, 6, white, (x, y) => x + y < 31).disc(12, 18, 4.4, '#dfe6ee', (x, y) => x + y < 31).r(11, 20, 2, 3, edge).p(15, 14, red).p(14, 15, edge).p(13, 16, edge);
    a.r(6, 27, 10, 6, '#0d1016').r(7, 28, 8, 4, LIT).p(8, 30, body).p(9, 29, body).p(9, 30, body).p(9, 31, body).p(11, 28, body).p(11, 29, body).p(11, 30, body).p(11, 31, body).p(13, 30, body).p(13, 29, body);
    a.r(20, 26, 8, 2, amber).r(21, 28, 6, 11, DOOR).r(22, 29, 4, 4, LIT).r(31, 27, 7, 6, '#0d1016').r(32, 28, 5, 4, LIT).r(32, 30, 5, 1, body);
    return a;
  },
  // An office block whose top floor is a desk calendar, after the Noun who works there.
  officenoun() {
    const a = grid(), wall = '#c9ccd8', shade = '#aab0c2', white = '#fffdf6', ink = '#20242c', orange = '#f59a23', teal = '#7fc4c0', brown = '#a8573a';
    for (let x = 10; x < 34; x += 4) a.r(x, 1, 2, 3, teal);
    a.r(8, 3, 28, 12, white).r(27, 3, 9, 12, orange); for (let y = 5; y < 14; y += 3) for (let x = 10; x < 26; x += 3) a.p(x, y, ink).p(x + 1, y, ink); a.r(29, 6, 5, 6, white).r(30, 8, 3, 1, ink).r(30, 10, 2, 1, ink);
    a.r(7, 15, 30, 24, wall).r(35, 15, 2, 24, shade).r(6, 15, 32, 1, shade);
    for (let y = 18; y < 31; y += 5) for (let x = 10; x < 33; x += 6) a.r(x, y, 4, 3, (x * 7 + y * 3) % 5 === 0 ? '#8088a0' : LIT);
    a.r(7, 33, 30, 1, brown).r(6, 32, 32, 1, brown).r(19, 33, 6, 6, DOOR).r(20, 34, 4, 2, LIT).r(10, 35, 6, 4, shade).r(28, 35, 6, 4, shade);
    return a;
  },
  // A bank for play money: green front, two columns, one gold coin.
  nounsmoney() {
    const a = grid(), green = '#14523a', deep = '#0d3a29', gold = '#f2bf3f', dark = '#c4902a', cream = '#fff4d6', red = '#c2351f';
    for (let i = 0; i < 9; i++) a.r(21 - i * 2 - 1, 7 + i, 4 + i * 4, 1, green);
    a.disc(22, 9, 7, dark).disc(22, 9, 6, gold).r(21, 5, 2, 8, dark).r(19, 6, 5, 1, dark).r(19, 8, 6, 1, dark).r(20, 11, 5, 1, dark);
    a.r(3, 16, 38, 3, cream).r(3, 18, 38, 1, '#d9c999').r(5, 19, 34, 17, green);
    for (let x = 6; x < 38; x += 2) a.p(x, 20, deep);
    for (const x of [6, 12, 29, 35]) a.r(x, 19, 3, 17, cream).r(x + 2, 19, 1, 17, '#d9c999');
    a.r(10, 23, 1, 9, LIT).r(33, 23, 1, 9, LIT).r(9, 23, 1, 9, LIT).r(34, 23, 1, 9, LIT).r(17, 22, 10, 14, gold).r(18, 23, 8, 13, DOOR).r(19, 24, 6, 4, LIT).disc(22, 32, 1.6, gold).r(21, 32, 1, 1, red);
    a.r(3, 36, 38, 1, cream).r(2, 37, 40, 2, '#d9c999');
    return a;
  },
  // A jukebox of a shop with a flower for a horn.
  tonebloom() {
    const a = grid(), body = '#f0512d', deep = '#b9361a', violet = '#4b3bff', lime = '#d6f24a', pink = '#ff8fc4', black = '#15131c', cream = '#fff4d6';
    for (let y = 12; y < 20; y++) a.r(21, y, 2, 1, '#2f8f5b'); a.r(16, 15, 5, 1, '#2f8f5b').r(15, 14, 3, 1, '#2f8f5b').r(23, 17, 5, 1, '#2f8f5b').r(26, 16, 3, 1, '#2f8f5b');
    for (const [x, y] of [[22, 2.5], [27.5, 6], [25.5, 11], [18.5, 11], [16.5, 6]]) a.disc(x, y, 3.4, pink); a.disc(22, 7, 3, lime).disc(22, 7, 1.3, black);
    a.disc(22, 33, 16, violet, (x, y) => y < 34 && y >= 18).disc(22, 33, 14, lime, (x, y) => y < 34 && y >= 18).disc(22, 33, 13, body, (x, y) => y < 34 && y >= 18).r(6, 33, 32, 6, body).r(6, 33, 2, 6, violet).r(36, 33, 2, 6, violet).r(6, 38, 32, 1, deep);
    a.disc(14, 30, 4, black).disc(14, 30, 2.6, LIT).disc(14, 30, 1, body).disc(30, 30, 4, black).disc(30, 30, 2.6, LIT).disc(30, 30, 1, body);
    a.r(19, 27, 6, 12, DOOR).r(20, 28, 4, 4, LIT).r(16, 23, 12, 2, cream); for (let x = 17; x < 28; x += 2) a.p(x, 23, black);
    return a;
  },
  // A courtside newsstand: striped awning, a paddle on the roof and a ball that never lands.
  thasher() {
    const a = grid(), teal = '#2f7f86', deep = '#1f5a60', mustard = '#e6c84a', pink = '#e0789b', cream = '#fff4d6', ball = '#d6f24a', ink = '#14302f';
    a.r(14, 1, 9, 11, mustard).r(13, 2, 11, 9, mustard).r(15, 3, 7, 7, '#f3dd78').r(17, 12, 3, 5, ink).r(17, 13, 3, 1, pink).r(17, 15, 3, 1, pink);
    a.disc(31, 7, 3.6, ball).p(30, 5, deep).p(32, 6, deep).p(29, 7, deep).p(31, 8, deep).p(33, 8, deep).p(30, 9, deep).p(26, 11, '#9fb8b6').p(25, 13, '#9fb8b6');
    a.r(4, 17, 36, 2, deep).r(5, 25, 34, 14, teal).r(5, 37, 34, 2, deep);
    for (let i = 0; i < 9; i++) a.r(4 + i * 4, 19, 4, 5, i % 2 ? cream : pink).r(4 + i * 4, 24, 4, 1, i % 2 ? '#d9c999' : '#b9557a').p(4 + i * 4, 24, null).p(7 + i * 4, 24, null);
    a.r(8, 27, 13, 7, ink).r(9, 28, 11, 5, LIT); for (const [x, c] of [[10, pink], [13, mustard], [16, teal]]) a.r(x, 29, 2, 3, c); a.r(7, 34, 15, 1, cream);
    a.r(26, 26, 8, 13, cream).r(27, 27, 6, 12, DOOR).r(28, 28, 4, 4, LIT).p(31, 33, mustard);
    return a;
  },
  // A workshop with a sawtooth roof and a red star out front.
  industrynext() {
    const a = grid(), wall = '#f6f2e8', shade = '#d8d2c2', ink = '#1b1b1b', red = '#cf3a1f';
    a.r(35, 6, 1, 13, ink).r(35, 1, 1, 7, red).r(32, 4, 7, 1, red).p(33, 2, red).p(34, 3, red).p(36, 5, red).p(37, 6, red).p(37, 2, red).p(36, 3, red).p(34, 5, red).p(33, 6, red);
    for (const x0 of [4, 14, 24]) for (let i = 0; i < 10; i++) { const top = 10 + i; a.r(x0 + i, top, 1, 20 - top, wall).p(x0 + i, top, ink).p(x0 + i, top + 1, i < 8 ? shade : wall); if (i < 1) a.r(x0, 11, 1, 9, ink); }
    for (const x0 of [4, 14, 24]) for (let j = 0; j < 6; j++) a.r(x0 + 1, 13 + j, Math.min(3, 1 + j), 1, LIT);
    a.r(4, 20, 36, 19, wall).r(4, 20, 36, 1, ink).r(4, 37, 36, 2, shade).r(34, 19, 6, 1, ink);
    a.r(8, 24, 9, 6, ink).r(9, 25, 7, 4, LIT).r(12, 25, 1, 4, ink).r(20, 24, 13, 15, red).r(21, 25, 11, 14, DOOR).r(22, 26, 9, 3, LIT).r(22, 31, 9, 1, '#3b4a5c').r(22, 34, 9, 1, '#3b4a5c').r(36, 27, 2, 5, LIT).r(8, 33, 9, 1, ink).r(8, 35, 6, 1, shade);
    return a;
  },
};
export const buildings = Object.keys(B);
export const symbol = id => `<symbol id="${id}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${B[id]().path()}</symbol>`;
export const sprite = () => `<svg xmlns="http://www.w3.org/2000/svg">${buildings.map(symbol).join('')}</svg>\n`;
