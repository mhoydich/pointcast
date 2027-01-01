// The water. A tiled pool floor, one texel per tile, seen through waves that bend it and gather the light.
// First pass: slopes and gathered light, small. Second pass: tiles, sand, sea, all the depth.
const V = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const WAVES = `#version 300 es
precision highp float; out vec4 o;
uniform vec2 res, view; uniform float t, scroll, zoom; uniform vec4 drop[5];
const int N = 11;
void field(vec2 p, out vec2 s, out vec3 h){
  s = vec2(0.); h = vec3(0.);
  for (int i = 0; i < N; i++) {
    float f = float(i), a = f * 2.3999632 + .35 * sin(f * 7.1);
    float L = 210. / (1. + f * .36), k = 6.2831853 / L, A = .0135 * L / (1. + f * .10);
    vec2 d = vec2(cos(a), sin(a)); float x = dot(p, d) * k + t * sqrt(k) * 5.1 + f * 1.7 + .7 * sin(dot(p, d.yx) * k * .31 + f);
    float c = cos(x), n = sin(x);
    s += d * (A * k * c); h -= vec3(d.x * d.x, d.y * d.y, d.x * d.y) * (A * k * k * n);
  }
}
void main(){
  vec2 u = gl_FragCoord.xy / res; vec2 p = vec2(u.x * view.x, scroll + (1. - u.y) * view.y) / zoom;
  vec2 s; vec3 h; const float D = 62.; vec2 q = p;
  field(q, s, h); q = p - D * s * .55; field(q, s, h);
  float det = (1. + D * h.x) * (1. + D * h.y) - D * D * h.z * h.z;
  float g = .30 / (abs(det) + .16); g = pow(clamp(g, 0., 1.9), 1.5);
  for (int i = 0; i < 5; i++) { vec4 r = drop[i]; float age = t - r.z; if (r.w > 0. && age > 0. && age < 4.) {
    vec2 v = p - r.xy / zoom; float l = length(v) + .001, front = age * 125., w = exp(-pow((l - front) / 34., 2.)) * exp(-age * .9) * r.w;
    float ph = (l - front) * .17; s += v / l * cos(ph) * w * .34; g += max(0., sin(ph)) * w * .9; } }
  o = vec4(s * 1.25 + .5, g * .5, 1.);
}`;
const FLOOR = `#version 300 es
precision highp float; precision highp sampler2D; out vec4 o;
uniform sampler2D wave, tiles, calm; uniform vec2 res, view, grid; uniform float t, scroll, tile, dpr, ox;
uniform float y0, y1, y2, edge, shore, deep, bottom, dim; uniform float sea2;
float hash(vec2 p){ p = fract(p * vec2(.1031, .11369)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main(){
  vec2 u = gl_FragCoord.xy / res; vec2 p = vec2(u.x * view.x, scroll + (1. - u.y) * view.y);
  vec4 w = texture(wave, u); vec2 s = (w.xy - .5) / 1.25; float g = w.z * 2.;
  float still = texture(calm, vec2(p.x / view.x, p.y / (grid.y * tile))).r;
  vec3 c; float d;
  if (p.y < edge) {                                   // the pool
    d = mix(2.4, 9.5, smoothstep(y1, y2, p.y));
    float bend = mix(26., 44., smoothstep(y1, y2, p.y)) * mix(1., .10, still);
    vec2 q = p + s * bend; vec2 a = (q - vec2(ox, 0.)) / tile, cell = floor(a), f = fract(a);
    vec4 k = texelFetch(tiles, ivec2(clamp(cell, vec2(0.), grid - 1.)), 0);
    c = k.rgb; float r = hash(cell); float art = k.a;
    c *= mix(.955 + .07 * r, .93 + .13 * r, art);
    float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)); float line = smoothstep(.02, .02 + 1.6 / (tile * dpr) + .05, e);
    c = mix(mix(vec3(.80, .90, .90), c * .74, .55 * art + .22), c, line);
    c += (smoothstep(.16, .06, f.y) - smoothstep(.84, .94, f.y)) * .035;
    float lit = mix(.90, .97, still) + g * mix(.60, .10, still) * mix(1., .72, smoothstep(y1, y2, p.y));
    c *= lit;
    vec3 T = exp(-vec3(.118, .030, .020) * d * mix(1., 1.35, smoothstep(y1, y2, p.y))); c = c * T + mix(vec3(.12, .74, .84), vec3(.015, .32, .50), smoothstep(y1, y2, p.y)) * (1. - T);
    c = mix(c, vec3(.03, .33, .50), .52 * smoothstep(y1 + (y2 - y1) * .35, y2, p.y) * mix(.75, 1., still));
    c = mix(c, k.rgb * vec3(.62, .84, .96) * lit, art * .46 * smoothstep(y1, y2, p.y)); float sp = smoothstep(.20, .30, s.x * .8 + s.y) * (1. - still); c += sp * .10;
    float lip = smoothstep(edge - 26., edge, p.y); c = mix(c, c * .62, lip * .8);
  } else {
    float cope = 46.;
    if (p.y < edge + cope) {                           // the stone at the edge
      float v = (p.y - edge) / cope; float jx = fract(p.x / 118. + .5); float joint = smoothstep(0., .012, min(jx, 1. - jx));
      c = vec3(.925, .91, .87) * (.95 + .05 * noise(p * .9)) * mix(.80, 1., joint); c *= mix(1.03, .93, v); c = mix(c * .74, c, smoothstep(0., .10, v)); c = mix(c * .8, c, smoothstep(1., .93, v));
    } else {
      vec2 n = p * .035; float wind = sin(p.y * .13 + 3.2 * noise(n * .7) * 3. + p.x * .012) * .5 + .5;
      vec3 sand = mix(vec3(.925, .845, .705), vec3(.965, .900, .780), noise(n * 2.)); sand *= .965 + .05 * wind * (1. - still * .7) + .045 * (hash(floor(p * 1.1)) - .5); sand *= mix(.90, 1., smoothstep(edge + cope, edge + cope + 20., p.y));
      float wash = shore + 26. * sin(t * .42) + 20. * (noise(vec2(p.x * .012 + t * .05, 3.)) - .5) * 2. + 5. * sin(p.x * .045 + t * .3);
      float wet = smoothstep(shore - 74., shore - 8., p.y); sand = mix(sand, sand * vec3(.70, .66, .62), wet * .85);
      d = max(0., (p.y - wash)) * .055; d = min(d, 6.) + 24. * smoothstep(shore + 60., deep, p.y);
      vec3 floorc = sand * (.86 + g * .52 * mix(1., .35, still) * exp(-d * .07));
      vec2 q = (p + s * 60. * mix(1., .3, still) - vec2(ox, 0.)) / tile; vec4 k = texelFetch(tiles, ivec2(clamp(floor(q), vec2(0.), grid - 1.)), 0);
      vec3 T = exp(-vec3(.30, .085, .055) * d); float down = smoothstep(deep - 200., bottom, p.y);
      vec3 water = mix(vec3(.03, .40, .50), mix(vec3(.022, .200, .335), vec3(.010, .075, .165), down), smoothstep(shore + 40., deep, p.y));
      vec3 seac = floorc * T + water * (1. - T);
      float ray = noise(vec2((p.x + p.y * .35) * .010 + t * .03, t * .06)) * noise(vec2((p.x + p.y * .35) * .031 - t * .02, 4.)); seac += vec3(.05, .16, .19) * ray * (1. - down * .7) * mix(1., .45, still) * smoothstep(shore + 200., deep, p.y);
      seac += vec3(.04, .12, .14) * g * .38 * mix(1., .25, still) * (1. - down * .75);
      vec2 b = vec2(p.x, p.y + t * -9.) / 46.; vec2 bi = floor(b); float bh = hash(bi + 7.); vec2 bc = vec2(hash(bi + 1.), hash(bi + 2.)) * .8 + .1; float mote = smoothstep(.045, .0, length(fract(b) - bc)) * step(.72, bh); seac += mote * .13 * (1. - still * .6) * smoothstep(shore + 160., deep, p.y);
      seac = mix(seac, k.rgb * mix(vec3(.62, .86, .95), vec3(.40, .66, .86), down) + g * .07, k.a * .93);
      float foam = smoothstep(14., 0., abs(p.y - wash) + 9. * noise(vec2(p.x * .07, t * .5)) - 3.); float lace = smoothstep(.56, .70, noise(vec2(p.x * .06, p.y * .09 - t * .25))) * smoothstep(70., 6., p.y - wash) * step(wash, p.y);
      c = mix(sand, seac, smoothstep(-2., 6., p.y - wash)); c = mix(c, vec3(.97, .985, .98), clamp(foam + lace * .55, 0., 1.) * .92);
    }
  }
  if (p.y < y0) { float v = p.y / y0; float jx = fract(p.x / 118.); float joint = smoothstep(0., .012, min(jx, 1. - jx)); vec3 st = vec3(.955, .945, .915) * (.955 + .05 * noise(p * .9)) * mix(.82, 1., joint); st = mix(st, st * .80, smoothstep(.94, 1., v)); c = st; }
  else if (p.y < y0 + 34.) { c *= mix(.66, 1., smoothstep(0., 34., p.y - y0)); }
  c += (hash(gl_FragCoord.xy + fract(t)) - .5) * .008;
  o = vec4(c * dim, 1.);
}`;
const FONT = { '0': '0111010001100111010111001100010111 0'.replace(/ /g, ''), '3': '11111000100010000010000011000101110', '9': '01110100011000101111000010001001100', 'F': '11111100001000011110100001000010000', 'T': '11111001000010000100001000010000100' };
export function glyph(ch) { return FONT[ch]; }
export class Water {
  constructor(cv) {
    this.cv = cv; const g = this.g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power', preserveDrawingBuffer: false }); if (!g) throw new Error('no webgl2');
    const sh = (T, s) => { const x = g.createShader(T); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
    const prog = (f) => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, V)); g.attachShader(p, sh(g.FRAGMENT_SHADER, f)); g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = g.getUniformLocation(p, n); } return { p, u }; };
    this.a = prog(WAVES); this.b = prog(FLOOR);
    const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    this.tex = [0, 1, 2].map(() => g.createTexture()); this.fb = g.createFramebuffer(); this.drops = Array.from({ length: 5 }, () => [0, 0, -9, 0]); this.di = 0;
  }
  size(W, H, dpr, waveScale) {
    const g = this.g; this.W = W; this.H = H; this.dpr = dpr; this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr); this.ww = Math.max(64, Math.round(W * waveScale)); this.wh = Math.max(64, Math.round(H * waveScale));
    g.bindTexture(g.TEXTURE_2D, this.tex[0]); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, this.ww, this.wh, 0, g.RGBA, g.UNSIGNED_BYTE, null); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.tex[0], 0); g.bindFramebuffer(g.FRAMEBUFFER, null);
  }
  floor({ cols, rows, rgba, calm, tile, ox }) {
    const g = this.g; this.cols = cols; this.rows = rows; this.tile = tile; this.ox = ox;
    g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
    g.bindTexture(g.TEXTURE_2D, this.tex[1]); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, cols, rows, 0, g.RGBA, g.UNSIGNED_BYTE, rgba); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    g.bindTexture(g.TEXTURE_2D, this.tex[2]); g.texImage2D(g.TEXTURE_2D, 0, g.R8, cols, rows, 0, g.RED, g.UNSIGNED_BYTE, calm); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
  }
  drop(x, y, t, a = 1) { this.drops[this.di++ % 5] = [x, y, t, a]; }
  draw(t, scroll, z) {
    const g = this.g, { a, b } = this;
    g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.viewport(0, 0, this.ww, this.wh); g.useProgram(a.p);
    g.uniform2f(a.u.res, this.ww, this.wh); g.uniform2f(a.u.view, this.W, this.H); g.uniform1f(a.u.t, t); g.uniform1f(a.u.scroll, scroll); g.uniform1f(a.u.zoom, z.zoom || 1); g.uniform4fv(a.u.drop, this.drops.flat()); g.drawArrays(g.TRIANGLES, 0, 3);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, this.cv.width, this.cv.height); g.useProgram(b.p);
    this.tex.forEach((x, i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); }); g.activeTexture(g.TEXTURE0);
    g.uniform1i(b.u.wave, 0); g.uniform1i(b.u.tiles, 1); g.uniform1i(b.u.calm, 2); g.uniform2f(b.u.res, this.cv.width, this.cv.height); g.uniform2f(b.u.view, this.W, this.H); g.uniform2f(b.u.grid, this.cols, this.rows);
    for (const k of ['y0', 'y1', 'y2', 'edge', 'shore', 'deep', 'bottom']) g.uniform1f(b.u[k], z[k]); g.uniform1f(b.u.t, t); g.uniform1f(b.u.scroll, scroll); g.uniform1f(b.u.tile, this.tile); g.uniform1f(b.u.dpr, this.dpr); g.uniform1f(b.u.ox, this.ox); g.uniform1f(b.u.dim, z.dim ?? 1);
    g.drawArrays(g.TRIANGLES, 0, 3);
  }
}
