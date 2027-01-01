// picture.js: puts the beach together. The glass and the sea first, then anything hot, then the drops on the lens, and one exposure for all of it.
import { program, quad, target, screen, SCREEN, GLSL } from '../seven/seven.js';
import { noise, radii, level } from './world.js';
import glass from './glass.js';
import fire from './fire.js';
import splash from './splash.js';
export { radii, level };
const HEAD = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D A,B; uniform vec2 px;`;
const DOWN = HEAD + `void main(){ vec3 c=vec3(0); for(int i=0;i<4;i++){ vec2 j=vec2(float(i&1),float(i>>1))*2.-1.; c+=min(texture(A,uv+j*px).rgb,24.); } o=vec4(c*.25,1.); }`;
const UP = HEAD + `uniform float keep; void main(){ vec3 c=texture(A,uv).rgb*4.; for(int i=0;i<4;i++){ vec2 j=vec2(float(i&1),float(i>>1))*2.-1.; c+=texture(A,uv+j*px).rgb*1.; c+=texture(A,uv+vec2(j.x+j.y,j.x-j.y)*.5*px*2.).rgb*2.; } o=vec4(texture(B,uv).rgb+c/16.*keep,1.); }`;
// What every pixel goes through last: the beach and its glow, one exposure, corners a little darker. The drops use it too, each looking at the finished beach from somewhere else.
const SHOW = `uniform sampler2D A,B; uniform float glow, open, tall; ${GLSL.slice(GLSL.indexOf('vec3 film('))}
vec3 seen(vec2 at){ return textureLod(A,at,0.).rgb+textureLod(B,at,0.).rgb*glow; }
vec3 show(vec3 c,vec2 at){ vec2 e=(at-.5)*vec2(mix(1.1,.9,tall),1.05); c*=1.-.54*pow(length(e),2.4); return dither(film(c*open),gl_FragCoord.xy); }`;
const LAST = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; ${SHOW}
void main(){ o=vec4(show(seen(uv),uv),1.); }`;
export default function picture(S) {
  const { gl, view } = S, grain = noise(gl), ball = glass(gl, grain), heat = fire(gl, grain, ball.sand), drops = splash(gl, grain, SHOW), down = program(gl, SCREEN, DOWN, 'down'), up = program(gl, SCREEN, UP, 'up'), last = program(gl, SCREEN, LAST, 'last');
  let all = null, small = [];
  const put = (unit, tex, u) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u, unit); };
  function resize() {
    if (all && all.w === view.pw && all.h === view.ph) return; for (const t of [all, ...small]) t?.free();
    all = target(gl, view.pw, view.ph, { type: 'half' }); small = []; for (let i = 1, w = view.pw, h = view.ph; i < 7 && (i < 2 || (w > 24 && h > 24)); i++) small.push(target(gl, w = w >> 1, h = h >> 1, { type: 'half' }));
  }
  // How the beach fits the screen. The horizon stays put from the first grain of sand to the last button.
  function frame() {
    const { w, h, line } = view, wide = w > h * .9 && (w > 760 || h < 460), bar = 58, room = Math.max(120, (wide ? h - 40 : line.y) - bar);
    const cm = Math.max(19 / w, 30 / room), hy = bar + (room * cm - 30) / cm * .5 + 13.2 / cm; // room for a ball that has just jumped, and for one held right under
    return { cm: cm * w / view.pw, horizon: 1 - hy / h, cx: wide ? .62 : .5, far: 70, pw: view.pw, ph: view.ph, css: cm };
  }
  return {
    resize, frame,
    draw(s) {
      if (!all) resize(); const f = frame(), dim = s.dim || 0, open = 1.05 * (1 - dim * dim * (3 - 2 * dim)), warm = Math.min(1, Math.max(0, (s.hot - 700) / 500)); // hot glass glows wider than anything else
      all.bind(); gl.disable(gl.BLEND); ball.draw(s, f, heat);
      if (heat.on(s)) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); heat.draw(s, f); gl.disable(gl.BLEND); }
      let from = all; down.use(); for (const t of small) { t.bind(); put(0, from.tex, down.u.A); gl.uniform2f(down.u.px, .5 / from.w, .5 / from.h); quad(gl); from = t; }
      up.use(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = small.length - 1; i > 0; i--) { const t = small[i - 1]; t.bind(); put(0, small[i].tex, up.u.A); put(1, null, up.u.B); gl.uniform2f(up.u.px, 1 / small[i].w, 1 / small[i].h); gl.uniform1f(up.u.keep, .9 + .35 * warm); quad(gl); } gl.disable(gl.BLEND);
      const through = (P) => { put(0, all.tex, P.u.A); put(1, small[0].tex, P.u.B); gl.uniform1f(P.u.glow, .035 + .01 * warm); gl.uniform1f(P.u.open, open); gl.uniform1f(P.u.tall, view.tall ? 1 : 0); };
      screen(gl, view); last.use(); through(last); quad(gl);
      if (drops.on(s)) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); drops.draw(s, f, through); gl.disable(gl.BLEND); } gl.activeTexture(gl.TEXTURE0);
    },
    // where the middle of the ball is on the screen, how big it is, how many centimeters one CSS pixel is, and where the horizon is
    spot(s) { const f = frame(), y0 = view.h * (1 - f.horizon); return { x: f.cx * view.w + s.x / f.css, y: y0 - s.y / f.css, r: radii(s.V)[1] / f.css, cm: f.css, horizon: y0 }; },
  };
}
