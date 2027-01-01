// VisiCalc lesson GIF scene. VC.scene(f) -> svg string, VC.NF frames, VC.delay(f) in 1/100 s. Noun drawn on top at VC.noun.
var VC = (function () {
  var W = 800, H = 450, bg = '#0b0f0a', fg = '#d8f5c8', dim = '#5f7a55', hi = '#7bd389', ink = '#0b0f0a', amb = '#f4e04d';
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-family="DejaVu Sans Mono, Menlo, Consolas, monospace" font-weight="' + (o.b ? 'bold' : 'normal') + '" font-size="' + (o.s || 22) + '" fill="' + (o.c || fg) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + '>' + String(o.raw ? s : s).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>'; }
  // frame plan: 0-3 sheet sits · 4-5 cursor walks to B4 · 6-7 typing 5 · 8 enter: B4=5, total recalcs · 9-13 hold with total lit
  var NF = 14;
  function scene(f) {
    var cur = f < 4 ? 'B2' : f < 5 ? 'B3' : 'B4';
    var editor = f >= 8 ? 5 : 2, total = 3 + 4 + editor, lit = f >= 8;
    var entry = f === 6 ? '5' : f === 7 ? '5_' : '';
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="' + bg + '"/>';
    // status lines, inverse like the apple ii version
    s += '<rect x="20" y="18" width="500" height="30" fill="' + fg + '"/>' + T(30, 41, cur + ' (V) ' + (cur === 'B2' ? '3' : cur === 'B3' ? '4' : editor), { c: ink, b: 1 });
    s += T(30, 76, entry ? '> ' + entry : (f >= 8 ? '' : ''), { c: amb, b: 1 });
    // grid
    var x0 = 20, colA = 70, colB = 250, top = 92, rh = 44;
    s += '<rect x="' + x0 + '" y="' + top + '" width="500" height="32" fill="' + dim + '"/>' + T(colA + 70, top + 23, 'A', { c: ink, b: 1, a: 'middle' }) + T(colB + 120, top + 23, 'B', { c: ink, b: 1, a: 'middle' });
    var rows = [['DESK', 'CUPS'], ['PULSE', '3'], ['STUDIO', '4'], ['EDITOR', String(editor)], ['TOTAL', String(total)]];
    for (var r = 0; r < 5; r++) {
      var y = top + 32 + r * rh;
      s += '<rect x="' + x0 + '" y="' + y + '" width="40" height="' + rh + '" fill="' + dim + '"/>' + T(x0 + 20, y + 30, String(r + 1), { c: ink, b: 1, a: 'middle' });
      var isCur = (cur === 'B' + (r + 1)) && !(lit && r === 3 && f > 9);
      var isLit = lit && r === 4;
      if (isCur) s += '<rect x="' + (colB + 30) + '" y="' + (y + 4) + '" width="210" height="' + (rh - 8) + '" fill="' + fg + '"/>';
      if (isLit) s += '<rect x="' + (colB + 30) + '" y="' + (y + 4) + '" width="210" height="' + (rh - 8) + '" fill="' + amb + '"/>';
      s += T(colA, y + 30, rows[r][0], { b: r === 0 || r === 4 });
      s += T(colB + 225, y + 30, rows[r][1], { a: 'end', b: r === 4, c: (isCur || isLit) ? ink : fg });
    }
    s += '<line x1="' + (colB + 30) + '" y1="' + (top + 32 + 4 * rh) + '" x2="' + (colB + 240) + '" y2="' + (top + 32 + 4 * rh) + '" stroke="' + dim + '" stroke-width="2"/>';
    s += T(30, top + 32 + 5 * rh + 30, 'B5: @SUM(B2...B4)', { c: dim, s: 18 });
    // right column: the lesson
    s += T(560, 70, 'VISICALC, 1979', { b: 1, s: 24, c: hi });
    s += T(560, 100, 'bricklin + frankston', { s: 16, c: dim });
    s += T(560, 124, 'for the apple ii', { s: 16, c: dim });
    s += T(560, 380, lit ? 'change one cell,' : 'one sheet of', { s: 18 });
    s += T(560, 404, lit ? 'the sheet answers.' : 'office coffee.', { s: 18, b: lit });
    // footer
    s += '<rect y="420" width="' + W + '" height="30" fill="' + fg + '"/>' + T(20, 441, 'NOUN SCHOOL 023 · THE SPREADSHEET · CC0', { c: ink, s: 16, b: 1 }) + T(780, 441, 'NO CASH VALUE', { c: ink, s: 16, a: 'end' });
    return s + '</svg>';
  }
  function delay(f) { return f === 0 ? 120 : f === 8 ? 90 : f === NF - 1 ? 300 : f >= 9 ? 60 : 55; }
  return { W: W, H: H, NF: NF, scene: scene, delay: delay, noun: { k: '005', x: 600, y: 150, px: 190 } };
})();
if (typeof module !== 'undefined') module.exports = VC;
