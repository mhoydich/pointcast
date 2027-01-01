// Noun School 025 · the Macintosh, 1984. Animated: a pointer crosses a 1984-style screen,
// double-clicks a Noun icon, a window opens and says hello. Generic beige computer, no logos.
// MAC.scene(f) -> {svg, nouns:[{k,x,y,px}]}; MAC.NF frames; MAC.delay(f) in 1/100 s.
var MAC = (function () {
  var W = 800, H = 450, ink = '#111111', paper = '#ffffff', desk = '#2f4f6f', beige = '#d9d0b9', shade = '#b9ae94', amb = '#f4e04d';
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-weight="' + (o.b ? 'bold' : 'normal') + '" font-size="' + (o.s || 14) + '" fill="' + (o.c || ink) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + '>' + String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>'; }
  var NF = 18;
  // screen box
  var sx = 110, sy = 70, sw = 260, sh = 190;
  var icon = { x: sx + 186, y: sy + 40, px: 40 };
  var path = [[330, 250], [320, 225], [310, 200], [300, 175], [292, 150], [284, 132], [282, 128]]; // pointer walk to the icon
  function pointer(x, y) { return '<path d="M' + x + ' ' + y + ' l0 18 l5 -5 l4 9 l3 -1.5 l-4 -9 l7 0 z" fill="' + ink + '" stroke="' + paper + '" stroke-width="1.5"/>'; }
  function scene(f) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="' + desk + '"/>';
    // the computer: one beige box, screen up top, a floppy slot below
    s += '<rect x="70" y="30" width="340" height="360" rx="18" fill="' + beige + '" stroke="' + ink + '" stroke-width="4"/>';
    s += '<rect x="96" y="56" width="288" height="218" rx="10" fill="' + shade + '"/>';
    s += '<rect x="' + sx + '" y="' + sy + '" width="' + sw + '" height="' + sh + '" fill="' + paper + '" stroke="' + ink + '" stroke-width="2"/>';
    s += '<rect x="250" y="318" width="110" height="8" rx="3" fill="' + ink + '"/><rect x="90" y="370" width="300" height="34" rx="6" fill="' + shade + '" stroke="' + ink + '" stroke-width="3"/>';
    // desktop: menu bar
    s += '<rect x="' + sx + '" y="' + sy + '" width="' + sw + '" height="18" fill="' + paper + '"/><line x1="' + sx + '" y1="' + (sy + 18) + '" x2="' + (sx + sw) + '" y2="' + (sy + 18) + '" stroke="' + ink + '" stroke-width="1.5"/>';
    s += T(sx + 8, sy + 13, '≡  File  Edit  View', { s: 12 });
    // desktop dither as light dots
    for (var yy = sy + 24; yy < sy + sh - 2; yy += 6) for (var xx = sx + 4 + ((yy / 6) % 2) * 3; xx < sx + sw - 2; xx += 6) s += '<rect x="' + xx + '" y="' + yy + '" width="1.5" height="1.5" fill="#c8c8c8"/>';
    var nouns = [];
    var open = f >= 11, sel = f >= 8 && f < 11 || (f >= 9);
    // icon (selected = inverted label)
    s += '<rect x="' + (icon.x - 2) + '" y="' + (icon.y - 2) + '" width="' + (icon.px + 4) + '" height="' + (icon.px + 4) + '" fill="' + (sel ? ink : paper) + '"/>';
    if (!open) nouns.push({ k: 'tok', x: icon.x, y: icon.y, px: icon.px });
    s += '<rect x="' + (icon.x - 8) + '" y="' + (icon.y + icon.px + 3) + '" width="' + (icon.px + 16) + '" height="14" fill="' + (sel ? ink : paper) + '"/>' + T(icon.x + icon.px / 2, icon.y + icon.px + 14, 'noun', { s: 11, a: 'middle', c: sel ? paper : ink });
    // zoom rectangles when opening (frames 9, 10), then the window
    if (f === 9 || f === 10) {
      var k = f === 9 ? 0.45 : 0.8, wx = icon.x - (icon.x - (sx + 18)) * k, wy = icon.y - (icon.y - (sy + 26)) * k, ww = icon.px + (sw - 36 - icon.px) * k, wh = icon.px + (sh - 36 - icon.px) * k;
      s += '<rect x="' + wx + '" y="' + wy + '" width="' + ww + '" height="' + wh + '" fill="none" stroke="' + ink + '" stroke-width="1.5" stroke-dasharray="3 2"/>';
    }
    if (open) {
      var wx2 = sx + 18, wy2 = sy + 26, ww2 = sw - 36, wh2 = sh - 34;
      s += '<rect x="' + (wx2 + 3) + '" y="' + (wy2 + 3) + '" width="' + ww2 + '" height="' + wh2 + '" fill="' + ink + '"/>';
      s += '<rect x="' + wx2 + '" y="' + wy2 + '" width="' + ww2 + '" height="' + wh2 + '" fill="' + paper + '" stroke="' + ink + '" stroke-width="1.5"/>';
      for (var i = 0; i < 6; i++) s += '<line x1="' + (wx2 + 4) + '" y1="' + (wy2 + 4 + i * 2) + '" x2="' + (wx2 + ww2 - 4) + '" y2="' + (wy2 + 4 + i * 2) + '" stroke="' + ink + '" stroke-width="1"/>';
      s += '<rect x="' + (wx2 + ww2 / 2 - 24) + '" y="' + (wy2 + 2) + '" width="48" height="14" fill="' + paper + '"/>' + T(wx2 + ww2 / 2, wy2 + 13, 'noun', { s: 11, a: 'middle', b: 1 });
      s += '<line x1="' + wx2 + '" y1="' + (wy2 + 18) + '" x2="' + (wx2 + ww2) + '" y2="' + (wy2 + 18) + '" stroke="' + ink + '" stroke-width="1.5"/>';
      nouns.push({ k: 'tok', x: wx2 + 20, y: wy2 + 30, px: 96 });
      var hello = 'hello.'.slice(0, Math.max(0, Math.min(6, f - 11)));
      s += T(wx2 + 126, wy2 + 84, hello + (f < 17 && f % 2 ? '_' : ''), { s: 22, b: 1 });
    }
    // pointer: walks in, clicks twice, then rests
    var p = f < path.length ? path[f] : path[path.length - 1];
    if (!open) s += pointer(p[0], p[1]); else s += pointer(sx + sw - 40, sy + sh - 30);
    if (f === 8 || f === 9) s += T(p[0] + 18, p[1] - 4, 'click', { s: 11, c: '#e9573f', b: 1 });
    // right panel: the lesson
    s += T(440, 86, 'LESSON 025', { s: 18, b: 1, c: amb });
    s += T(440, 122, 'THE MACINTOSH', { s: 30, b: 1, c: paper });
    s += T(440, 152, 'introduced jan 24, 1984', { s: 17, c: '#c9d6e2' });
    s += T(440, 232, open ? 'point at it.' : 'before: type a command.', { s: 19, c: paper });
    s += T(440, 260, open ? 'click twice.' : '', { s: 19, c: paper });
    s += T(440, 288, open ? 'it opens.' : '', { s: 19, c: paper, b: 1 });
    s += '<rect y="420" width="' + W + '" height="30" fill="' + paper + '"/>' + T(20, 441, 'NOUN SCHOOL 025 · THE MACINTOSH · CC0', { s: 15, b: 1 }) + T(780, 441, 'A WHOLE CC0 NOUN', { s: 15, a: 'end' });
    return { svg: s + '</svg>', nouns: nouns };
  }
  function delay(f) { return f === 0 ? 100 : f === 8 || f === 9 ? 35 : f === 10 ? 20 : f >= 11 && f < 17 ? 18 : f === NF - 1 ? 320 : 30; }
  return { W: W, H: H, NF: NF, scene: scene, delay: delay };
})();
if (typeof module !== 'undefined') module.exports = MAC;
