/* Nouns Money · currency notes. Six houses drawn from one currency record.
   Every note is an art note with no cash value. Whole Nouns are CC0 (noun.pics).
   Froggos and Tez Dozen appear as their own minted token images, credited. */
(function () {
  'use strict';
  var W = 640, H = 280;
  var OBJKT = 'https://assets.objkt.media/file/assets-003/';
  var FROGGOS = 'KT1QqTVamPvqEHMCKkzvYN8mxsxCCYjQKsdD', TEZDOZEN = 'KT1Xphnv7A1sUgRwZsecmAGFWm7WNxJz76ax';
  var SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif';
  var SANS = 'ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",ui-sans-serif,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif';
  var MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function key(c) { return c.code || c.name; }
  function tag(c) { return c.code || c.name.split(/\s+/).map(function (w) { return w[0]; }).join('').toUpperCase().slice(0, 3); }
  function sym(c) { var s = (c.symbol || '').split(/\s+or\s+/)[0].replace(/\s*\(pl\.\)/, ''); return s.length > 5 ? '' : s; }
  function denom(c, salt) { var d = [1, 2, 5, 10, 20, 50, 100, 500, 1000]; return d[hash(key(c) + salt) % d.length]; }
  function serial(c, house) { return house + '·' + tag(c) + '·' + String(hash(key(c) + house) % 1000000).padStart(6, '0'); }
  function fit(text, max, size) { var w = String(text).length * size * 0.56; return w > max ? Math.max(9, size * max / w) : size; }
  function svg(inner, label) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>'; }
  function noun(c) { return 'https://noun.pics/' + c.noun + '.svg'; }

  /* 1 · Nouns Money, the paper house */
  function paper(c) {
    var r = rng(hash(key(c) + 'paper')), d = denom(c, 'paper'), id = 'p' + hash(key(c)), g = '';
    for (var k = 0; k < 3; k++) {
      var cx = 420 + r() * 120, cy = 140 + (r() - .5) * 40, R = 70 + r() * 50, n = 5 + Math.floor(r() * 7), m = 2 + Math.floor(r() * 4), p = '';
      for (var t = 0; t <= 360; t += 2) { var a = t * Math.PI / 180, rr = R * (0.62 + 0.38 * Math.cos(n * a)) + 9 * Math.sin(m * n * a); p += (t ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a) * .8).toFixed(1); }
      g += '<path d="' + p + 'Z" fill="none" stroke="' + (k % 2 ? '#1C1A16' : '#E0432B') + '" stroke-opacity="' + (k % 2 ? .13 : .22) + '" stroke-width=".8"/>';
    }
    var lines = ''; for (var y = 30; y < 250; y += 5) lines += '<path d="M18 ' + y + ' Q 160 ' + (y + 6 * Math.sin(y / 9)) + ' 320 ' + y + ' T 622 ' + y + '" fill="none" stroke="#1C1A16" stroke-opacity=".045"/>';
    var s = sym(c), big = (s && s.length < 3 ? s : '') + d, name = c.name.toUpperCase();
    return svg(
      '<defs><clipPath id="' + id + '"><rect x="34" y="62" width="156" height="156" rx="10"/></clipPath></defs>' +
      '<rect width="640" height="280" fill="#F4ECD8"/>' + lines + g +
      '<rect x="9" y="9" width="622" height="262" fill="none" stroke="#1C1A16" stroke-width="2.2"/><rect x="15" y="15" width="610" height="250" fill="none" stroke="#1C1A16" stroke-width=".7"/>' +
      '<image href="' + noun(c) + '" x="34" y="62" width="156" height="156" clip-path="url(#' + id + ')" preserveAspectRatio="xMidYMid slice"/>' +
      '<rect x="34" y="62" width="156" height="156" rx="10" fill="none" stroke="#1C1A16" stroke-width="1.6"/>' +
      '<text x="34" y="44" font-family="' + MONO + '" font-size="10.5" letter-spacing="2.4" fill="#1C1A16">NOUNS MONEY · SERIES 2027</text>' +
      '<text x="606" y="44" text-anchor="end" font-family="' + MONO + '" font-size="10.5" letter-spacing="1.5" fill="#E0432B">' + esc(serial(c, 'NM')) + '</text>' +
      '<text x="606" y="176" text-anchor="end" font-family="' + SERIF + '" font-size="' + fit(big, 300, 128) + '" fill="#1C1A16" letter-spacing="-3">' + esc(big) + '</text>' +
      '<text x="606" y="212" text-anchor="end" font-family="' + SERIF + '" font-style="italic" font-size="' + fit(name, 380, 19) + '" fill="#1C1A16" letter-spacing="1.2">' + esc(name) + '</text>' +
      '<text x="34" y="248" font-family="' + MONO + '" font-size="9.5" letter-spacing="1.6" fill="#6B6558">ART NOTE · NO CASH VALUE · CC0</text>' +
      '<text x="606" y="248" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="3" fill="#1C1A16">' + esc(tag(c)) + '</text>',
      'Nouns Money paper note for the ' + c.name + ' with a whole Noun');
  }

  /* 2 · Froggo, the pond house */
  function froggo(c) {
    var r = rng(hash(key(c) + 'pond')), d = denom(c, 'pond'), id = 'f' + hash(key(c)), f = c.cast && c.cast.froggo, rings = '', pads = '';
    for (var k = 0; k < 5; k++) { var x = 230 + r() * 400, y = 30 + r() * 220; for (var q = 1; q < 5; q++) rings += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + q * 22 + '" ry="' + q * 8 + '" fill="none" stroke="#BFF2C8" stroke-opacity="' + (.26 - q * .05).toFixed(2) + '"/>'; }
    for (k = 0; k < 7; k++) { var px = 250 + r() * 370, py = 24 + r() * 232, pr = 9 + r() * 15, a = r() * 6.28; pads += '<path d="M' + px.toFixed(1) + ' ' + py.toFixed(1) + ' L' + (px + pr * Math.cos(a)).toFixed(1) + ' ' + (py + pr * .55 * Math.sin(a)).toFixed(1) + ' A' + pr.toFixed(1) + ' ' + (pr * .55).toFixed(1) + ' 0 1 1 ' + (px + pr * Math.cos(a + .7)).toFixed(1) + ' ' + (py + pr * .55 * Math.sin(a + .7)).toFixed(1) + 'Z" fill="#7BD88F" fill-opacity="' + (.35 + r() * .4).toFixed(2) + '"/>'; }
    var s = sym(c), big = d + (s && s.length < 3 ? ' ' + s : '');
    return svg(
      '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B3B2C"/><stop offset="1" stop-color="#1E7A52"/></linearGradient><clipPath id="' + id + '"><circle cx="118" cy="140" r="82"/></clipPath></defs>' +
      '<rect width="640" height="280" rx="22" fill="url(#' + id + 'g)"/>' + rings + pads +
      '<circle cx="118" cy="140" r="90" fill="#F6F1DC"/>' +
      (f ? '<image href="' + OBJKT + FROGGOS + '/' + f + '/thumb288" x="36" y="58" width="164" height="164" clip-path="url(#' + id + ')" preserveAspectRatio="xMidYMid slice"/>' : '') +
      '<circle cx="118" cy="140" r="82" fill="none" stroke="#0B3B2C" stroke-width="3"/>' +
      '<text x="232" y="52" font-family="' + SANS + '" font-weight="800" font-size="13" letter-spacing="3" fill="#BFF2C8">POND NOTE</text>' +
      '<text x="232" y="158" font-family="' + SANS + '" font-weight="800" font-size="' + fit(big, 370, 104) + '" fill="#F6F1DC" letter-spacing="-2">' + esc(big) + '</text>' +
      '<text x="232" y="196" font-family="' + SANS + '" font-weight="700" font-size="' + fit(c.name, 370, 21) + '" fill="#F6F1DC">' + esc(c.name) + '</text>' +
      '<text x="232" y="246" font-family="' + MONO + '" font-size="9.5" letter-spacing="1.2" fill="#BFF2C8">' + (f ? 'FROGGOS #' + f + ' · ' : '') + 'ART NOTE · NO CASH VALUE</text>' +
      '<text x="612" y="52" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="3" fill="#F6F1DC">' + esc(tag(c)) + '</text>',
      'Pond note for the ' + c.name + (f ? ' with Froggos #' + f : ''));
  }

  /* 3 · Tez Dozen, the dozen house */
  function dozen(c) {
    var pal = [['#F6D76B', '#B8401F'], ['#9FE3D2', '#E2402A'], ['#D9C2DF', '#7A2F7A'], ['#B8E6B4', '#D0452F'], ['#F9C6B0', '#2B4C9B'], ['#BFD7FF', '#C2410C']];
    var p = pal[hash(key(c) + 'dozen') % pal.length], d = denom(c, 'dozen'), id = 't' + hash(key(c)), t = c.cast && c.cast.tezdozen, dots = '';
    var lit = hash(key(c) + 'lit') % 12;
    for (var k = 0; k < 12; k++) dots += '<circle cx="' + (252 + k * 22) + '" cy="212" r="7" fill="' + (k === lit ? p[1] : '#1F1D29') + '" fill-opacity="' + (k === lit ? 1 : .16) + '"/>';
    var s = sym(c), big = (s && s.length < 3 ? s : '') + d;
    return svg(
      '<defs><clipPath id="' + id + '"><rect x="34" y="42" width="196" height="196" rx="26"/></clipPath></defs>' +
      '<rect width="640" height="280" rx="22" fill="' + p[0] + '"/><rect x="12" y="12" width="616" height="256" rx="14" fill="#FFFAF0" fill-opacity=".55"/>' +
      '<rect x="40" y="48" width="196" height="196" rx="26" fill="#1F1D29"/>' +
      (t ? '<image href="' + OBJKT + TEZDOZEN + '/' + t.id + '/thumb288" x="34" y="42" width="196" height="196" clip-path="url(#' + id + ')" preserveAspectRatio="xMidYMid slice"/>' : '<rect x="34" y="42" width="196" height="196" rx="26" fill="#FFFAF0"/>') +
      '<rect x="34" y="42" width="196" height="196" rx="26" fill="none" stroke="#1F1D29" stroke-width="4"/>' +
      '<text x="252" y="62" font-family="' + SANS + '" font-weight="800" font-size="13" letter-spacing="3" fill="' + p[1] + '">ONE OF A DOZEN</text>' +
      '<text x="252" y="158" font-family="' + SANS + '" font-weight="800" font-size="' + fit(big, 350, 100) + '" fill="#1F1D29" letter-spacing="-2">' + esc(big) + '</text>' +
      '<text x="252" y="190" font-family="' + SANS + '" font-weight="700" font-size="' + fit(c.name, 350, 20) + '" fill="#1F1D29">' + esc(c.name) + '</text>' + dots +
      '<text x="252" y="246" font-family="' + MONO + '" font-size="9.5" letter-spacing="1" fill="#1F1D29" fill-opacity=".7">' + (t ? 'TEZ DOZEN ' + esc(t.name.toUpperCase()) + ' · ' : '') + 'NO CASH VALUE</text>' +
      '<text x="608" y="62" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="3" fill="#1F1D29">' + esc(tag(c)) + '</text>',
      'Dozen note for the ' + c.name + (t ? ' with Tez Dozen ' + t.name : ''));
  }

  /* 4 · Blue Note, KansasDAO scrip */
  function blue(c) {
    var r = rng(hash(key(c) + 'blue')), d = denom(c, 'blue'), id = 'b' + hash(key(c)), rows = '', ph = r() * 6;
    for (var y = 150; y < 272; y += 7) { var amp = (y - 140) / 16, p = 'M0 ' + y; for (var x = 0; x <= 640; x += 16) p += ' L' + x + ' ' + (y + amp * Math.sin(x / (50 + y / 4) + ph + y / 30)).toFixed(1); rows += '<path d="' + p + '" fill="none" stroke="#fff" stroke-opacity="' + (.12 + (y - 150) / 600).toFixed(2) + '"/>'; }
    var rays = ''; for (var k = 0; k < 19; k++) { var a = Math.PI + k * Math.PI / 18; rays += '<path d="M' + (470 + 62 * Math.cos(a)).toFixed(1) + ' ' + (150 + 62 * Math.sin(a)).toFixed(1) + ' L' + (470 + 150 * Math.cos(a)).toFixed(1) + ' ' + (150 + 150 * Math.sin(a)).toFixed(1) + '" stroke="#fff" stroke-opacity=".16"/>'; }
    var s = sym(c), big = (s && s.length < 3 ? s : '') + d;
    return svg(
      '<defs><clipPath id="' + id + '"><ellipse cx="104" cy="132" rx="62" ry="74"/></clipPath><clipPath id="' + id + 's"><rect width="640" height="150"/></clipPath></defs>' +
      '<rect width="640" height="280" fill="#123A8C"/><g clip-path="url(#' + id + 's)">' + rays + '<circle cx="470" cy="150" r="56" fill="#fff" fill-opacity=".1"/><circle cx="470" cy="150" r="56" fill="none" stroke="#fff" stroke-opacity=".5"/></g>' + rows +
      '<rect x="10" y="10" width="620" height="260" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6"/><rect x="16" y="16" width="608" height="248" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".7"/>' +
      '<ellipse cx="104" cy="132" rx="68" ry="80" fill="#0C2A6B"/><image href="' + noun(c) + '" x="30" y="58" width="148" height="148" clip-path="url(#' + id + ')" preserveAspectRatio="xMidYMid slice" style="filter:grayscale(1) contrast(1.1) brightness(1.25)"/>' +
      '<ellipse cx="104" cy="132" rx="62" ry="74" fill="#123A8C" fill-opacity=".2"/><ellipse cx="104" cy="132" rx="68" ry="80" fill="none" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="200" y="52" font-family="' + SERIF + '" font-size="22" letter-spacing="7" fill="#fff">BLUE NOTE</text>' +
      '<text x="200" y="72" font-family="' + MONO + '" font-size="9.5" letter-spacing="2.4" fill="#fff" fill-opacity=".75">KANSASDAO SCRIP · ' + esc(serial(c, 'KS')) + '</text>' +
      '<text x="606" y="176" text-anchor="end" font-family="' + SERIF + '" font-size="' + fit(big, 250, 84) + '" fill="#fff">' + esc(big) + '</text>' +
      '<text x="200" y="232" font-family="' + SERIF + '" font-style="italic" font-size="' + fit(c.name, 300, 20) + '" fill="#fff">' + esc(c.name) + '</text>' +
      '<text x="200" y="250" font-family="' + MONO + '" font-size="9" letter-spacing="1.6" fill="#fff" fill-opacity=".75">ART NOTE · NO CASH VALUE</text>' +
      '<text x="606" y="250" text-anchor="end" font-family="' + MONO + '" font-size="12" letter-spacing="3" fill="#fff">' + esc(tag(c)) + '</text>',
      'KansasDAO Blue Note for the ' + c.name);
  }

  /* 6 · Moody: a black field and one light */
  function moody(c) {
    var r = rng(hash(key(c) + 'moody')), id = 'm' + hash(key(c)), hue = [18, 32, 348, 268, 204, 46][hash(key(c) + 'hue') % 6];
    var cx = 150 + r() * 340, hz = 176 + r() * 26, R = 44 + r() * 20, stars = '';
    for (var k = 0; k < 46; k++) stars += '<circle cx="' + (r() * 640).toFixed(0) + '" cy="' + (r() * hz * .8).toFixed(0) + '" r="' + (r() * .9 + .2).toFixed(1) + '" fill="#fff" fill-opacity="' + (r() * .5).toFixed(2) + '"/>';
    var glow = 'hsl(' + hue + ' 80% 62%)', left = cx > 320;
    return svg(
      '<defs><radialGradient id="' + id + 'g" cx="' + (cx / 640) + '" cy="' + (hz / 280) + '" r=".75"><stop offset="0" stop-color="hsl(' + hue + ' 60% 22%)"/><stop offset=".45" stop-color="hsl(' + hue + ' 45% 8%)"/><stop offset="1" stop-color="#050507"/></radialGradient>' +
      '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + glow + '" stop-opacity=".55"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="' + id + '"><circle cx="' + cx.toFixed(1) + '" cy="' + (hz - R * .55).toFixed(1) + '" r="' + R.toFixed(1) + '"/></clipPath><clipPath id="' + id + 'h"><rect width="640" height="' + hz.toFixed(1) + '"/></clipPath>' +
      '<filter id="' + id + 'b" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22"/></filter><filter id="' + id + 'n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="' + (hash(key(c)) % 97) + '"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/></filter></defs>' +
      '<rect width="640" height="280" fill="url(#' + id + 'g)"/>' + stars +
      '<g clip-path="url(#' + id + 'h)"><circle cx="' + cx.toFixed(1) + '" cy="' + (hz - R * .55).toFixed(1) + '" r="' + (R * 1.5).toFixed(1) + '" fill="' + glow + '" opacity=".55" filter="url(#' + id + 'b)"/>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + (hz - R * .55).toFixed(1) + '" r="' + R.toFixed(1) + '" fill="' + glow + '"/>' +
      '<image href="' + noun(c) + '" x="' + (cx - R).toFixed(1) + '" y="' + (hz - R * 1.55).toFixed(1) + '" width="' + (R * 2).toFixed(1) + '" height="' + (R * 2).toFixed(1) + '" clip-path="url(#' + id + ')" opacity=".9" style="mix-blend-mode:multiply"/></g>' +
      '<rect x="0" y="' + hz.toFixed(1) + '" width="640" height="' + (280 - hz).toFixed(1) + '" fill="#040405"/>' +
      '<path d="M' + (cx - R * .8).toFixed(1) + ' ' + hz.toFixed(1) + ' L' + (cx + R * .8).toFixed(1) + ' ' + hz.toFixed(1) + ' L' + (cx + R * 2.6).toFixed(1) + ' 280 L' + (cx - R * 2.6).toFixed(1) + ' 280Z" fill="url(#' + id + 'w)" opacity=".5"/>' +
      '<line x1="0" x2="640" y1="' + hz.toFixed(1) + '" y2="' + hz.toFixed(1) + '" stroke="' + glow + '" stroke-opacity=".35"/>' +
      '<rect width="640" height="280" filter="url(#' + id + 'n)"/>' +
      '<text x="' + (left ? 30 : 610) + '" y="44" text-anchor="' + (left ? 'start' : 'end') + '" font-family="' + SERIF + '" font-style="italic" font-size="' + fit(c.name, 280, 22) + '" fill="#EDE6D8" fill-opacity=".92">' + esc(c.name) + '</text>' +
      '<text x="' + (left ? 30 : 610) + '" y="62" text-anchor="' + (left ? 'start' : 'end') + '" font-family="' + MONO + '" font-size="9" letter-spacing="3" fill="#EDE6D8" fill-opacity=".5">' + esc(tag(c)) + ' · AFTER HOURS</text>' +
      '<text x="30" y="258" font-family="' + MONO + '" font-size="8.5" letter-spacing="2" fill="#EDE6D8" fill-opacity=".4">' + esc(serial(c, 'AH')) + '</text>' +
      '<text x="610" y="258" text-anchor="end" font-family="' + MONO + '" font-size="8.5" letter-spacing="2" fill="#EDE6D8" fill-opacity=".4">ART NOTE · NO CASH VALUE</text>',
      'Moody note for the ' + c.name + ': one disc of light over a dark horizon');
  }

  /* 5 · ASCII Mist: the very digital one. Canvas, drifting. */
  function mist(el, c) {
    var cv = document.createElement('canvas'), COLS = 92, ROWS = 26, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', 'ASCII Mist note for the ' + c.name + ': the code ' + tag(c) + ' drifting in a field of characters');
    el.appendChild(cv);
    var x = cv.getContext('2d'), seed = hash(key(c) + 'mist'), r = rng(seed), hue = [150, 172, 190, 128, 96, 210][seed % 6];
    var m = document.createElement('canvas'); m.width = COLS; m.height = ROWS; var mx = m.getContext('2d');
    var T = tag(c); mx.fillStyle = '#fff'; mx.textAlign = 'center'; mx.textBaseline = 'middle';
    mx.font = '900 ' + (T.length > 3 ? 15 : 20) + 'px ' + MONO; mx.save(); mx.translate(COLS / 2, ROWS / 2 - 1.5); mx.scale(1.55, 1); mx.fillText(T, 0, 0); mx.restore();
    var mask = mx.getImageData(0, 0, COLS, ROWS).data, perm = []; for (var i = 0; i < 256; i++) perm.push(Math.floor(r() * 256));
    function n2(px, py) { var xi = Math.floor(px), yi = Math.floor(py), xf = px - xi, yf = py - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      function g(a, b) { return perm[(perm[a & 255] + b) & 255] / 255; }
      return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v; }
    var ramp = ' ..·:;~=+*x%#', s = sym(c) || '$', sub = c.subunit && c.subunit.per ? '1 = ' + c.subunit.per + ' ' + c.subunit.name.toUpperCase() : 'NO SUBUNIT';
    var foot = [(c.code ? 'ISO 4217 ' + c.code : 'NO ISO CODE'), sub, c.introduced ? 'EST ' + c.introduced : '', 'NO CASH VALUE'].filter(Boolean).join('  /  ');
    var cw = W / COLS, ch = (H - 30) / ROWS;
    function draw(t) {
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#04070A'; x.fillRect(0, 0, W, H);
      x.font = '10px ' + MONO; x.textBaseline = 'top';
      for (var yy = 0; yy < ROWS; yy++) for (var xx = 0; xx < COLS; xx++) {
        var f = n2(xx * .07 + t * .22, yy * .16 - t * .05) * .62 + n2(xx * .21 - t * .31, yy * .42 + t * .12) * .38;
        var inside = mask[(yy * COLS + xx) * 4 + 3] / 255, v = f * (.55 + .1 * Math.sin(t + xx * .1)) + inside * (.34 + .3 * f);
        if (v < .27) continue;
        var chx = inside > .5 && f > .56 ? s[0] : ramp[Math.min(ramp.length - 1, Math.floor((v - .27) * 17))];
        if (chx === ' ') continue;
        x.fillStyle = 'hsl(' + (hue + (inside > .5 ? 0 : 18 * f)) + ' ' + (inside > .5 ? 90 : 55) + '% ' + Math.min(88, (inside > .5 ? 46 : 22) + v * 50) + '%)';
        x.fillText(chx, xx * cw + 1, 8 + yy * ch);
      }
      x.fillStyle = 'hsl(' + hue + ' 70% 62%)'; x.font = '9px ' + MONO; x.textBaseline = 'alphabetic';
      x.fillText('> ' + c.name.toUpperCase().slice(0, 44) + (Math.floor(t * 2) % 2 ? ' _' : ''), 12, H - 10);
      x.textAlign = 'right'; x.fillStyle = 'hsl(' + hue + ' 40% 44%)'; x.fillText(foot.slice(0, 66), W - 12, H - 10); x.textAlign = 'left';
    }
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, on = false, raf = 0, last = 0, t0 = (seed % 1000) / 10;
    function loop(ts) { raf = requestAnimationFrame(loop); if (ts - last < 80) return; last = ts; draw(t0 + ts / 1000); }
    draw(t0);
    if (!still && 'IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var vis = es[0].isIntersecting; if (vis && !on) { on = true; raf = requestAnimationFrame(loop); } else if (!vis && on) { on = false; cancelAnimationFrame(raf); }
    }, { rootMargin: '80px' }).observe(cv);
  }

  var HOUSES = [
    { id: 'nouns', name: 'Nouns Money', line: 'Paper, a whole Noun, one red serial.', draw: paper },
    { id: 'froggo', name: 'Froggo', line: 'The pond note.', draw: froggo, credit: function (c) { var f = c.cast && c.cast.froggo; return f ? { text: 'Froggos #' + f, url: 'https://objkt.com/tokens/froggos/' + f } : null; } },
    { id: 'dozen', name: 'Tez Dozen', line: 'One of a dozen.', draw: dozen, credit: function (c) { var t = c.cast && c.cast.tezdozen; return t ? { text: 'Tez Dozen ' + t.name, url: 'https://objkt.com/tokens/tezdozen/' + t.id } : null; } },
    { id: 'blue', name: 'Blue Note', line: 'KansasDAO scrip, plains and a low sun.', draw: blue },
    { id: 'mist', name: 'ASCII Mist', line: 'Very digital. The code drifts in type.', canvas: mist },
    { id: 'moody', name: 'Moody', line: 'After hours. A black field and one light.', draw: moody }
  ];

  function mount(root, c, only) {
    HOUSES.forEach(function (h) {
      if (only && only.length && only.indexOf(h.id) < 0) return;
      var fig = document.createElement('figure'); fig.className = 'note note-' + h.id;
      var face = document.createElement('div'); face.className = 'face';
      if (h.canvas) h.canvas(face, c); else face.innerHTML = h.draw(c);
      var cap = document.createElement('figcaption'), cr = h.credit && h.credit(c);
      cap.innerHTML = '<b>' + h.name + '</b> <span>' + h.line + '</span>' + (cr ? ' <a href="' + cr.url + '" rel="noopener">' + esc(cr.text) + '</a>' : '');
      fig.appendChild(face); fig.appendChild(cap); root.appendChild(fig);
    });
  }
  window.NMNotes = { mount: mount, houses: HOUSES.map(function (h) { return { id: h.id, name: h.name, line: h.line }; }) };
  document.querySelectorAll('[data-notes]').forEach(function (root) {
    try { mount(root, JSON.parse(root.getAttribute('data-notes')), (root.getAttribute('data-houses') || '').split(',').filter(Boolean)); } catch (e) { /* leave the page readable */ }
  });
})();
