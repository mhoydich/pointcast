import { program, SCREEN, quad, target, screen, GLSL } from '../seven.js';

const HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${GLSL}
`;

const BED = HEAD + `
in vec2 uv;
out vec4 frag;

const float tau = 6.28318530718;

// The teeth of the comb are 3 mm apart. A little ash sticks to
// each tooth, so its track changes slowly along its length.
float furrow(vec2 p) {
    float tooth = p.x * (110.0 / 3.0);
    float drag = n2(vec2(tooth * .29, p.y * 2.1));
    float phase = tau * (tooth + .045 * drag
                      + .022 * n2(p * vec2(11.0, 3.2)));
    float depth = .75 + .32 * n2(vec2(tooth * .73, p.y * 3.5));
    return depth * (.00064 * cos(phase)
                  + .00016 * cos(phase * 2.0 + .6));
}

float surface(vec2 p) {
    return furrow(p) + .0011 * n2(p * 32.0)
                      + .00045 * n2(p * 119.0)
                      + .00019 * n2(p * 291.0);
}

void main() {
    vec2 p = uv * 2.0 - 1.0;
    vec2 e = vec2(.0016, 0.0);
    float z = surface(p);
    float sx = (surface(p + e) - surface(p - e)) / (.0032);
    float sy = (surface(p + e.yx) - surface(p - e.yx)) / (.0032);

    // A few larger fragments survived the sieve.
    vec2 cell = p * 88.0;
    vec2 id = floor(cell);
    vec2 q = fract(cell) - .25 - .5 * h22(id);
    float seed = h21(id + 21.8);
    float r = length(q * vec2(1.0, 1.35));
    float chip = step(.88, seed) * (1.0 - smoothstep(.03, .25, r));
    float thrown = step(.88, seed) *
        (1.0 - smoothstep(.03, .22, length((q - vec2(.23,.06))
                                                * vec2(.63,1.4))));
    sx -= chip * q.x * 3.8;
    sy -= chip * q.y * 4.2;

    // Horizon towards the lamp. The fine relief has very short shadows.
    vec2 toward = vec2(-.955, -.296);
    float horizon = 0.0;
    for (int i = 1; i <= 4; ++i) {
        float d = float(i) * .0029;
        horizon = max(horizon, (surface(p + toward * d) - z) / d);
    }
    float occlusion = smoothstep(.13, .39, horizon);
    float grain = h21(gl_FragCoord.xy);
    float body = .5 + .23 * (n2(p * 5.1) - .5)
                    + .18 * (n2(p * 23.0) - .5)
                    + .22 * (n2(p * 173.0) - .5)
                    + .37 * (grain - .5)
                    + chip * .18 - thrown * .27;
    frag = vec4(clamp(vec2(sx,sy) * .74 + .5, 0.0, 1.0),
                clamp(body, 0.0, 1.0), occlusion);
}
`;

const ROOM = HEAD + `
in vec2 uv;
out vec4 frag;
uniform vec4 camera;
uniform vec2 angle;

vec2 unturn(vec2 p) {
    return vec2(dot(p, angle), dot(p, vec2(-angle.y, angle.x)));
}

float box(vec2 p, float b, float r) {
    vec2 d = abs(p) - b + r;
    return min(max(d.x,d.y),0.0) + length(max(d,0.0)) - r;
}

void main() {
    vec2 a = (uv - camera.xy) * camera.zw;
    vec2 p = unturn(a);
    vec2 floorP = unturn(a + vec2(0.0,.108));
    float outer = box(p, 1.055, .027);
    float foot = box(floorP, 1.048, .024);
    float aa = max(.00035, fwidth(outer) * .62);
    float inner = box(p, 1.0, .012);

    // A dark, planed board. Almost all the light reaching it has
    // already struck the tray or the low wall behind the lamp.
    vec2 wood = floorP * vec2(1.9, 34.0);
    wood.y += .9 * n2(floorP * 1.7) + .28 * n2(floorP * 5.0);
    float fibre = n2(wood) * .51 + n2(wood * vec2(3.2,4.1)) * .29
                + n2(wood * vec2(7.0,11.0)) * .20;
    vec2 lp = floorP - vec2(-1.53,-.63);
    float spill = .14 / (.54 + dot(lp,lp));
    float shade = smoothstep(-.06,.45,box(floorP-vec2(.14,.043),1.09,.09));
    float seam = smoothstep(.0,.004,abs(fract(floorP.y * .71 + .28)-.5));
    vec3 c = vec3(.0028,.0021,.00185);
    c += vec3(.059,.033,.018) * spill * (.28 + .72 * shade)
       * (.64 + .63 * fibre) * (.72 + .28 * seam);
    c *= .48 + .52 * smoothstep(-.02,.095,foot);

    // The front wall is the swept silhouette of the upper rim.
    float side = min(outer,foot);
    for (int i = 1; i < 5; ++i) {
        side = min(side, box(unturn(a+vec2(0.0,.0216*float(i))),
                             1.055-.0014*float(i),.026));
    }

    float edgeX = smoothstep(.998,1.054,abs(p.x));
    float left = edgeX * (1.0 - smoothstep(-.1,.1,p.x));
    float nearLamp = 1.0 / (1.0 + .64 * dot(p+vec2(1.36,.46),
                                             p+vec2(1.36,.46)));
    float polish = n2(p * vec2(4.0,86.0));
    float streak = n2(p * vec2(7.0,390.0));
    vec3 wall = vec3(.0041,.00275,.0025)
              + vec3(.009,.0054,.0033) * nearLamp
              * (.45 + .42 * polish + .13 * streak + left);
    wall *= .45 + .55 * smoothstep(-.004,.037,-foot);
    wall += vec3(.018,.006,.003) * nearLamp
          * (1.0 - smoothstep(.0,.006,abs(foot+.008)))
          * (.27 + .73 * polish);
    c = mix(c,wall,1.0-smoothstep(-aa,aa,side));

    vec2 grad = vec2(box(p+vec2(.001,0.0),1.055,.027)-outer,
                     box(p+vec2(0.0,.001),1.055,.027)-outer);
    grad *= inversesqrt(max(1.e-10,dot(grad,grad)));
    float lit = .5 + .5 * dot(grad,vec2(-.91,-.415));
    float along = abs(p.x) > abs(p.y) ? p.y : p.x;
    float flake = .56 * n2(vec2(along*21.0,outer*73.0))
                + .27 * n2(vec2(along*93.0,outer*198.0))
                + .17 * n2(p*410.0);
    float corners = smoothstep(.89,1.04,min(abs(p.x),abs(p.y)));
    float loss = min(abs(outer+.006),abs(inner-.004)*1.3);
    float rub = smoothstep(.41,.65,flake + corners*.19 - loss*15.0);
    float bevel = 1.0-smoothstep(.0,.0075,abs(outer+.009));
    float bead = 1.0-smoothstep(.0,.004,abs(inner-.009));
    float reflection = exp(-abs(p.y+.52)*2.7) * left;
    vec3 lacquer = vec3(.0056,.0038,.0031)
                 * (.77 + .54 * nearLamp + .19 * flake);
    lacquer += vec3(.043,.026,.014)*reflection;
    lacquer = mix(lacquer,vec3(.174,.025,.010)
                  * (.37+.80*nearLamp)*(.74+.48*flake),rub);
    lacquer += vec3(.105,.067,.037) * nearLamp
             * (bevel * (.15+.85*lit) + bead * (.8-.61*lit))
             * (.68+.32*flake);
    lacquer *= .52 + .48*smoothstep(.0,.009,inner);
    c = mix(c,lacquer,1.0-smoothstep(-aa,aa,outer));

    // Store dark values with enough precision even on byte targets.
    frag = vec4(sqrt(max(c,vec3(0.0))),1.0);
}
`;

const STAMP_V = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec2 corner;
layout(location=1) in vec4 dab;
out vec2 local;
flat out float kind;
void main() {
    local = corner;
    kind = dab.w;
    gl_Position = vec4(dab.xy + corner * (.064 * dab.z),0.0,1.0);
}
`;

const STAMP_F = `#version 300 es
precision highp float;
precision highp int;
in vec2 local;
flat in float kind;
out vec4 frag;
void main() {
    float d = max(0.0,1.0-length(local));
    frag = vec4(d*(1.0-kind),d*kind,0.0,1.0);
}
`;

const THREAD_V = `#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec4 pos;
layout(location=1) in vec3 light;
out vec4 fibre;
void main() {
    gl_Position = vec4(pos.xy,0.0,1.0);
    fibre = vec4(pos.zw,light.xy);
}
`;

const THREAD_F = `#version 300 es
precision highp float;
precision highp int;
in vec4 fibre;
out vec4 frag;
void main() {
    float across = fibre.x;
    float density = fibre.y * max(0.0,exp(-4.8*across*across)-.00823);
    // Separate optical depth, side light and the ember's contribution.
    frag = vec4(density,density*fibre.z,density*fibre.w,0.0);
}
`;

const FINISH = HEAD + `
in vec2 uv;
out vec4 frag;
uniform sampler2D room;
uniform sampler2D bed;
uniform sampler2D marks;
uniform sampler2D air;
uniform vec4 camera;
uniform vec2 angle;
uniform vec4 fire;
uniform vec3 startAt;
uniform vec4 sparkAt;
uniform vec4 moment;
uniform float texel;

vec2 unturn(vec2 p) {
    return vec2(dot(p,angle),dot(p,vec2(-angle.y,angle.x)));
}

float box(vec2 p) {
    vec2 q = abs(p)-.988;
    return min(max(q.x,q.y),0.0)+length(max(q,0.0))-.012;
}

// A single distance field joins overlapping impressions without seams.
// The two shoulders contain the material displaced from the middle.
float relief(vec2 m) {
    float d = 1.0-m.x;
    float trough = 1.0-smoothstep(.16,.68,d);
    float bank = 1.0-smoothstep(.0,.245,abs(d-.66));
    float cord = 1.0-smoothstep(.015,.295,d);
    float burnt = smoothstep(.54,.65,m.y);
    return -.0105*trough + .0041*bank + (.0092+.0028*burnt)*cord;
}

vec3 ash(vec2 p,vec2 st,float edge,float aa) {
    vec4 base = texture(bed,st);
    vec2 m = texture(marks,st).rg;
    float grain = base.b-.5;
    float d = 1.0-m.x;
    float press = 1.0-smoothstep(.39,.86,d);
    float burnt = smoothstep(.53,.65,m.y);
    float grit = h21(floor((p+1.0)*672.0));
    float broken = n2(p*187.0);
    float irregular = grain*.14 + (broken-.5)*.065;
    float powder = 1.0-smoothstep(.177,.253,d+irregular);
    float stray = smoothstep(.905,.99,grit)
                * (1.0-smoothstep(.25,.58,d)) * (1.0-powder);
    powder = max(powder,stray*.92);

    vec2 slope = (base.rg-.5)/.74;
    slope *= 1.0-.91*press;
    float low = 0.0;
    if (m.x > .003) {
        vec2 e = vec2(texel,0.0);
        float l = relief(texture(marks,st-e).rg);
        float r = relief(texture(marks,st+e).rg);
        float b = relief(texture(marks,st-e.yx).rg);
        float t = relief(texture(marks,st+e.yx).rg);
        slope += vec2(r-l,t-b)/max(.00001,4.0*texel);
        float z = relief(m);
        float high = relief(texture(marks,st-vec2(.0055,.0016)).rg);
        low = smoothstep(.001,.0065,high-z-.0021);
        slope += (vec2(grit,broken)-.5)*(.16*press+.32*powder);
    }
    vec3 normal = vec3(-slope,1.0);
    normal *= inversesqrt(max(.001,dot(normal,normal)));
    vec3 ray = vec3(-1.91,-.64,.67+moment.y)-vec3(p,0.0);
    float dist2 = max(.01,dot(ray,ray));
    ray *= inversesqrt(dist2);
    float facing = max(.0,dot(ray,normal));
    float lamp = 2.62/(1.87+dist2);
    float shadow = (1.0-.43*base.a*(1.0-press))*(1.0-.66*low);
    float rim = smoothstep(.0,.025,-edge);
    float inside = smoothstep(.0,.085,1.0+p.x);
    shadow *= (.37+.63*inside)*(.64+.36*rim);

    vec3 albedo = vec3(.89,.855,.798) * (1.0+grain*.34);
    vec3 incense = mix(vec3(.206,.147,.063),vec3(.302,.226,.103),
                       clamp(.49+grain+(.5-grit)*.47,.0,1.0));
    float rope = 1.0-smoothstep(.104,.183,d+irregular);
    float charred = burnt*(1.0-smoothstep(.20,.30,d+irregular));
    vec3 coal = vec3(.045,.029,.019)*(.68+.62*broken);
    albedo = mix(albedo,incense,powder);
    albedo = mix(albedo,coal,charred);
    float fissure = 1.0-smoothstep(.008,.045,abs(n2(p*vec2(81.,114.))-.47));
    fissure *= smoothstep(.52,.69,n2(p*48.0));
    vec3 spent = vec3(1.25,1.21,1.13)
               * (.91+.24*broken+.27*grain)*(1.0-.71*fissure);
    albedo = mix(albedo,spent,burnt*rope);

    vec2 source = p-startAt.xy;
    float hole = length(source);
    float first = startAt.z*(1.0-smoothstep(.015,.032,hole+grain*.004));
    albedo = mix(albedo,incense*.58,first);
    albedo *= 1.0-.36*first*(1.0-smoothstep(.0,.019,hole));

    // The cool component is light returned by the pale bed itself.
    vec3 bounce = vec3(.103,.099,.096)*(.80+.22*rim);
    bounce *= 1.0-.23*press-.16*low;
    vec3 direct = vec3(1.0,.845,.68)*lamp*(.087+1.58*facing)*shadow;
    vec3 c = albedo*(bounce+direct);
    vec3 bisector = ray+vec3(0.0,-.53,.848);
    bisector *= inversesqrt(max(.0001,dot(bisector,bisector)));
    float sheen = pow(max(0.0,dot(normal,bisector)),26.0);
    c += vec3(.088,.071,.049)*sheen*press*(1.0-powder)*lamp;
    c += first*vec3(.113,.034,.005)*(.65+.35*sin(moment.x*1.47))
       * (1.0-smoothstep(.002,.016,hole));

    vec2 v = p-fire.xy;
    float rr = dot(v,v);
    if (fire.z > .0001 && rr < .16) {
        vec2 axis = vec2(cos(fire.w),sin(fire.w));
        vec2 f = vec2(dot(v,axis),dot(v,vec2(-axis.y,axis.x)));
        float ember = length(vec2((f.x+.004)*.87,f.y));
        float core = 1.0-smoothstep(.013-aa,.0185+aa,
                                    ember+.003*(broken-.5));
        float lip = 1.0-smoothstep(.002,.014,
                    length(vec2(f.x-.006,f.y*.88)));
        float breath = 1.0+.043*sin(moment.x*6.1)+.024*sin(moment.x*9.7);
        float flux = fire.z*breath;
        vec3 toCoal = vec3(-v,.012);
        toCoal *= inversesqrt(max(.00001,dot(toCoal,toCoal)));
        float receive = max(.0,dot(normal,toCoal));
        c += albedo*vec3(1.0,.278,.047)*flux*
             (.00124/(rr+.00049))*(.24+.76*receive)
             * (1.0-smoothstep(.09,.16,rr));
        vec3 hot = vec3(1.84,.078,.009)*(.63+.67*broken)
                 + vec3(5.4,2.04,.43)*lip;
        c = mix(c,hot*flux,core*min(1.0,fire.z*3.0));
    }
    return c;
}

void main() {
    vec2 a = (uv-camera.xy)*camera.zw;
    vec2 p = unturn(a);
    float edge = box(p);
    float aa = max(.0004,fwidth(edge)*.64);
    vec3 c = texture(room,uv).rgb;
    c *= c;
    if (edge < aa) {
        vec2 st = clamp(p*.5+.5,vec2(.0001),vec2(.9999));
        vec3 dust = ash(p,st,edge,aa);
        c = mix(c,dust,1.0-smoothstep(-aa,aa,edge));
    }

    if (sparkAt.w > .0) {
        vec2 q = p-sparkAt.xy;
        float h = max(.0,sparkAt.z);
        float fall = dot(q,q)+.001+h*h;
        if (edge < .0) c += vec3(.00029,.000076,.000009)*sparkAt.w/fall;
        vec2 lifted = a-vec2(dot(sparkAt.xy,vec2(angle.x,-angle.y)),
                             dot(sparkAt.xy,angle.yx));
        lifted.y = lifted.y*.848-h*.53;
        float point = 1.0-smoothstep(.003,.008+aa,length(lifted));
        c += point*vec3(5.2,1.14,.10)*sparkAt.w;
    }

    vec3 veil = texture(air,uv).rgb;
    float depth = min(2.6,veil.r*1.65);
    vec3 silver = vec3(.35,.427,.51);
    vec3 caught = vec3(.91,.839,.69);
    vec3 smoke = silver*veil.r + (caught-silver)*veil.g
               + vec3(1.7,.48,.076)*veil.b;
    c = c*exp(-depth) + smoke*1.48/(1.0+.73*depth);

    // The feather is seen nearly edge-on. Its barbs trail the shaft
    // and just touch the ash, making a narrow contact shadow.
    if (moment.z >= .0 && moment.z < 1.0) {
        float y = p.y;
        float reach = 1.0-smoothstep(.91,1.085,abs(y));
        float bow = .033*(1.0-y*y);
        float x = p.x - (moment.z*2.29-1.145) - bow;
        float breadth = (.031+.038*max(.0,1.0-y*y))*reach;
        float barb = n2(vec2(y*381.0+x*126.0,21.8));
        float line = abs(x+.011);
        float mask = (1.0-smoothstep(breadth-aa,breadth+aa,
                     line+(.5-barb)*.012))*reach;
        float shaft = (1.0-smoothstep(.002,.005+aa,abs(x-.009)))*reach;
        float shade = (1.0-smoothstep(.0,.092,abs(x-.032)))*reach;
        c *= 1.0-.38*shade;
        vec3 quill = vec3(.097,.067,.041)*(.58+.68*barb)
                   * (.6+.4*smoothstep(-.047,.012,x));
        quill += vec3(.105,.078,.049)*shaft;
        c = mix(c,quill,max(mask,shaft));
    }
    frag = vec4(dither(film(max(vec3(0.0),c)),gl_FragCoord.xy),1.0);
}
`;

export default function picture(S) {
    const gl = S.gl;
    const bedPass = program(gl, SCREEN, BED, 'write / pressed ash');
    const roomPass = program(gl, SCREEN, ROOM, 'write / lacquer');
    const stampPass = program(gl, STAMP_V, STAMP_F, 'write / impressions');
    const threadPass = program(gl, THREAD_V, THREAD_F, 'write / silk');
    const finish = program(gl, SCREEN, FINISH, 'write / lamp');

    const N = 1024;
    const opts = { type: 'byte', filter: gl.LINEAR, wrap: gl.CLAMP_TO_EDGE,
                   channels: 4, depth: false };
    const bed = target(gl, N, N, opts);
    const marks = target(gl, N, N, opts);
    let room, air, view;
    let cx, cy, spanX, spanY, co, si, scale;
    const tilt = .8480481;
    const lift = .5299193;

    function plain() {
        gl.disable(gl.BLEND);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.disable(gl.SCISSOR_TEST);
        gl.colorMask(true,true,true,true);
    }

    function clear() {
        gl.clearColor(0,0,0,0);
        gl.clear(gl.COLOR_BUFFER_BIT);
    }

    function camera(pass) {
        gl.uniform4f(pass.u.camera,cx,cy,spanX,spanY);
        gl.uniform2f(pass.u.angle,co,si);
    }

    plain();
    bed.bind();
    bedPass.use();
    quad(gl);
    marks.bind();
    clear();

    const capacity = 4096;
    const stamps = new Float32Array(capacity*4);
    let count = 0;
    const dabVAO = gl.createVertexArray();
    const corners = gl.createBuffer();
    const dabBuffer = gl.createBuffer();
    gl.bindVertexArray(dabVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER,corners);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([
        -1,-1, 1,-1, -1,1, 1,1
    ]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,dabBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,stamps.byteLength,gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1,4,gl.FLOAT,false,16,0);
    gl.vertexAttribDivisor(1,1);
    gl.bindVertexArray(null);

    function work() {
        if (!count) return;
        plain();
        marks.bind();
        stampPass.use();
        gl.bindVertexArray(dabVAO);
        gl.bindBuffer(gl.ARRAY_BUFFER,dabBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,stamps,0,count*4);
        gl.enable(gl.BLEND);
        gl.blendEquation(gl.MAX);
        gl.blendFunc(gl.ONE,gl.ONE);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count);
        gl.blendEquation(gl.FUNC_ADD);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
        count = 0;
    }

    function dab(x,y,w,k) {
        if (count === capacity) work();
        let j = count++*4;
        stamps[j++] = x;
        stamps[j++] = y;
        stamps[j++] = Math.max(.35,Math.min(1.65,w));
        stamps[j] = k;
    }

    function lay(x,y,w) {
        dab(x,y,w,0);
    }

    function burn(x,y,w,age) {
        dab(x,y,w,1);
    }

    function wipe(u) {
        work();
        plain();
        marks.bind();
        if (u < 1) {
            const x = Math.max(0,Math.min(N,Math.ceil(
                (.5 + .5*(u*2.29-1.145+.019))*N
            )));
            if (!x) return;
            gl.enable(gl.SCISSOR_TEST);
            gl.scissor(0,0,x,N);
        }
        clear();
        gl.disable(gl.SCISSOR_TEST);
    }

    // Smoke lives in a vertical plane measured in tray units. The third
    // coordinate lets a fold turn towards the lamp and pass behind itself.
    const strands = 2;
    const length = 576;
    const total = length*strands;
    const x = new Float32Array(total);
    const y = new Float32Array(total);
    const z = new Float32Array(total);
    const height = new Float32Array(total);
    const age = new Float32Array(total);
    const energy = new Float32Array(total);
    const vx = new Float32Array(total);
    const vy = new Float32Array(total);
    const group = new Uint32Array(total);
    const vertices = new Float32Array((total*2+strands*4)*7);
    const smokeVAO = gl.createVertexArray();
    const smokeBuffer = gl.createBuffer();
    gl.bindVertexArray(smokeVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,vertices.byteLength,gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,4,gl.FLOAT,false,28,0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,16);
    gl.bindVertexArray(null);

    let head = 0, alive = 0, serial = 1, emitting = false;
    let oldX = 0, oldY = 0, oldHeat = 0;
    let elapsed = 0, clock = 0;
    const step = 1/96;
    const life = 5.82;
    const calm = S.calm ? .48 : 1;

    function resize(v) {
        const same = view && room && room.w === v.pw && room.h === v.ph
            && view.w === v.w && view.h === v.h && view.tall === v.tall;
        view = v;
        if (same) return;
        const tall = v.tall;
        const turn = tall ? -.018 : -.082;
        co = Math.cos(turn);
        si = Math.sin(turn);
        cx = tall ? .50 : .631;
        cy = tall ? .411 : .469;
        scale = tall ? Math.min(v.w*.455,v.h*.244)
                     : Math.min(v.w*.308,v.h*.453);
        scale = Math.max(1,scale);
        spanX = v.w/scale;
        spanY = v.h/(scale*tilt);

        if (room) room.free();
        if (air) air.free();
        room = target(gl,v.pw,v.ph,opts);
        air = target(gl,Math.max(1,Math.ceil(v.pw*.65)),
                       Math.max(1,Math.ceil(v.ph*.65)),opts);
        plain();
        room.bind();
        roomPass.use();
        camera(roomPass);
        quad(gl);
        air.bind();
        clear();
    }

    function at(px,py) {
        const a = (px/view.w-cx)*spanX;
        const b = (1-py/view.h-cy)*spanY;
        return { x: co*a+si*b, y: co*b-si*a };
    }

    function push(px,py,dx,dy) {
        const a = (px/view.w-cx)*spanX;
        const b = (1-py/view.h-cy)*spanY*tilt;
        const ux = dx/scale, uy = -dy/scale;
        const speed = Math.sqrt(ux*ux+uy*uy);
        const gain = calm*Math.min(3.6,.31/Math.max(.001,speed));
        for (let j=0;j<alive;j++) {
            const k = (head+length-1-j)%length;
            for (let f=0;f<strands;f++) {
                const i = k+f*length;
                const rx = x[i]-a;
                const ry = y[i]+height[i]*lift-z[i]*tilt-b;
                const rr = rx*rx+ry*ry;
                if (rr > .23) continue;
                const influence = gain*Math.exp(-rr*24)
                    * Math.min(1,height[i]*6);
                // Air slides around the moving finger.
                const dot = (rx*ux+ry*uy)/(.017+rr);
                vx[i] += influence*(ux-.57*rx*dot);
                vy[i] += influence*(uy-.57*ry*dot);
            }
        }
    }

    function release(a,b,heat) {
        for (let f=0;f<strands;f++) {
            const i = head+f*length;
            const side = f ? 1 : -1;
            x[i] = a+side*.0022;
            y[i] = b;
            z[i] = side*.0011;
            height[i] = 0;
            age[i] = 0;
            vx[i] = 0;
            vy[i] = 0;
            energy[i] = heat;
            group[i] = serial;
        }
        head = (head+1)%length;
        if (alive < length) alive++;
    }

    function advance(dt) {
        clock += dt;
        const damp = Math.exp(-dt*3.4);
        const wind = view.tall ? -.054 : -.151;
        const t = clock*calm;
        const slow = Math.sin(t*.69);
        const draught = Math.sin(t*1.06+.8);
        for (let j=0;j<alive;j++) {
            const k = (head+length-1-j)%length;
            for (let f=0;f<strands;f++) {
                const i = k+f*length;
                const h = height[i];
                const u = x[i];
                const v = y[i]+h*lift-z[i]*tilt;
                const a = age[i]+dt;
                age[i] = a;
                let mix = Math.min(1,Math.max(0,(h-.39)/.85));
                mix = mix*mix*(3-2*mix);
                const rise = .76/(1+.46*h);
                // Two travelling stream functions. Each derivative pair
                // has zero divergence, so sheets stretch as they turn.
                const A = 5.1*u+2.9*v+t*.67+z[i]*2.1;
                const B = 5.1*v-2.9*u-t*.81;
                const C = 9.3*u-5.7*v-t*.89+z[i]*3.4;
                const D = 9.3*v+5.7*u+t*.48;
                const sa = Math.sin(A), ca = Math.cos(A);
                const sb = Math.sin(B), cb = Math.cos(B);
                const sc = Math.sin(C), cc = Math.cos(C);
                const sd = Math.sin(D), cd = Math.cos(D);
                const curlX = .044*(2.9*ca*sb+5.1*sa*cb)
                            + .009*(-5.7*cc*sd+9.3*sc*cd);
                const curlY = -.044*(5.1*ca*sb-2.9*sa*cb)
                            - .009*(9.3*cc*sd+5.7*sc*cd);
                const curl = mix*calm;
                const drift = Math.min(1,h*.98);
                const lean = (.022*slow+.011*draught)*drift;
                x[i] += dt*(wind*drift+lean+curl*curlX+vx[i]);
                y[i] += dt*(curl*curlY+vy[i]);
                z[i] += dt*(-.011*drift+curl*.061*(sa*sb+cc*sd)
                         + (f ? 1 : -1)*.0025*drift);
                height[i] = h+dt*rise;
                vx[i] *= damp;
                vy[i] *= damp;
            }
        }
        while (alive && age[(head+length-alive)%length] >= life) alive--;
    }

    function tick(dt,s) {
        const e = s.ember;
        const heat = e ? Math.max(0,e.heat) : 0;
        const a = heat ? co*e.x-si*e.y : oldX;
        const b = heat ? (si*e.x+co*e.y)*tilt : oldY;
        if (heat && (!emitting || (a-oldX)**2+(b-oldY)**2 > .055)) {
            serial++;
            oldX = a;
            oldY = b;
            oldHeat = heat;
            release(a,b,heat);
        }
        emitting = heat > 0;
        let remaining = Math.max(0,dt);
        while (remaining > .0000001) {
            const delta = Math.min(remaining,step-elapsed);
            if (alive) advance(delta);
            else clock += delta;
            elapsed += delta;
            remaining -= delta;
            if (elapsed >= step-.0000001) {
                elapsed = 0;
                if (emitting) {
                    const k = 1-remaining/Math.max(.000001,dt);
                    release(oldX+(a-oldX)*k,oldY+(b-oldY)*k,
                            oldHeat+(heat-oldHeat)*k);
                }
            }
        }
        oldX = a;
        oldY = b;
        oldHeat = heat;
    }

    function ribbon() {
        air.bind();
        clear();
        if (alive < 2) return;
        const sx = 2/spanX, sy = 2/(spanY*tilt);
        const offsetX = 2*cx-1, offsetY = 2*cy-1;
        const minWidth = 1.55*spanX/air.w;
        let n = 0;
        for (let f=0;f<strands;f++) {
            let prevNx = -1, prevNy = 0;
            for (let j=0;j<alive;j++) {
                const k = (head+length-1-j)%length;
                const i = k+f*length;
                let before = (k+1)%length+f*length;
                let after = (k+length-1)%length+f*length;
                if (!j || group[before] !== group[i]) before = i;
                if (j===alive-1 || group[after] !== group[i]) after = i;
                const px = x[i];
                const py = y[i]+height[i]*lift-z[i]*tilt;
                const tx = x[after]-x[before];
                const ty = y[after]-y[before]+(height[after]-height[before])*lift
                         -(z[after]-z[before])*tilt;
                const ds = Math.sqrt(tx*tx+ty*ty);
                let nx = prevNx, ny = prevNy;
                if (ds > .00003) {
                    nx = -ty/ds;
                    ny = tx/ds;
                    if (nx*prevNx+ny*prevNy < 0) {
                        nx = -nx;
                        ny = -ny;
                    }
                }
                prevNx = nx;
                prevNy = ny;
                const h = height[i];
                const a = age[i];
                const turn = Math.min(1,Math.max(0,(h-.38)*1.07));
                const other = f ? k : k+length;
                const cross = Math.abs((x[other]-px)*nx+
                    (y[other]+height[other]*lift-z[other]*tilt-py)*ny);
                const thickness = .0062+.0048*h+
                    turn*(.011+Math.min(.046,cross*.56));
                const width = Math.max(minWidth,thickness);
                const nominal = (before===i || after===i ? 1 : 2)
                              *step*.40/(1+.46*h);
                const stretch = Math.min(1.37,nominal/Math.max(.0001,ds));
                const fold = 1/(1+cross*24);
                const fade = Math.min(1,Math.max(0,(life-a)*.57));
                let density = energy[i]*fade*fade*stretch*
                    (.136+.094*fold)*(.0068+.0055*turn)/width;
                density *= 1/(1+.14*a*a);
                if (f) density *= .63;
                if (before===i && (j || !emitting)) density = 0;
                if (after===i) density = 0;
                const lamp = Math.min(1,Math.max(0,
                    .26+.41*fold+.17*nx-.11*px-.095*h));
                const warmth = energy[i]*Math.exp(-h*14);
                if (before===i && n) {
                    // Degenerate triangles separate independent threads.
                    const last = n-7;
                    for (let r=0;r<7;r++) vertices[n++] = vertices[last+r];
                    vertices[n++] = (px-nx*width)*sx+offsetX;
                    vertices[n++] = (py-ny*width)*sy+offsetY;
                    vertices[n++] = -1;
                    vertices[n++] = 0;
                    vertices[n++] = 0;
                    vertices[n++] = 0;
                    vertices[n++] = 0;
                }
                for (let side=-1;side<=1;side+=2) {
                    vertices[n++] = (px+side*nx*width)*sx+offsetX;
                    vertices[n++] = (py+side*ny*width)*sy+offsetY;
                    vertices[n++] = side;
                    vertices[n++] = density;
                    vertices[n++] = lamp;
                    vertices[n++] = warmth;
                    vertices[n++] = 0;
                }
            }
        }
        threadPass.use();
        gl.bindVertexArray(smokeVAO);
        gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,vertices,0,n);
        gl.enable(gl.BLEND);
        gl.blendEquation(gl.FUNC_ADD);
        gl.blendFunc(gl.ONE,gl.ONE);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,n/7);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
    }

    function bind(unit,t,location) {
        gl.activeTexture(gl.TEXTURE0+unit);
        gl.bindTexture(gl.TEXTURE_2D,t.tex);
        gl.uniform1i(location,unit);
    }

    function draw(s) {
        work();
        plain();
        ribbon();
        screen(gl,view);
        finish.use();
        const u = finish.u;
        camera(finish);
        bind(0,room,u.room);
        bind(1,bed,u.bed);
        bind(2,marks,u.marks);
        bind(3,air,u.air);
        gl.uniform1f(u.texel,1/N);
        const e = s.ember;
        const a = s.start;
        const k = s.spark;
        const t = s.t || 0;
        const flame = calm*(.0072*Math.sin(t*1.79)
                     +.0039*Math.sin(t*3.71+.32)
                     +.0021*Math.sin(t*5.17));
        if (e) gl.uniform4f(u.fire,e.x,e.y,e.heat,e.turn || 0);
        else gl.uniform4f(u.fire,0,0,0,0);
        if (a) gl.uniform3f(u.startAt,a.x,a.y,a.show || 0);
        else gl.uniform3f(u.startAt,0,0,0);
        if (k) gl.uniform4f(u.sparkAt,k.x,k.y,k.up || 0,k.on ? 1 : 0);
        else gl.uniform4f(u.sparkAt,0,0,0,0);
        gl.uniform4f(u.moment,t,flame,s.feather == null ? -1 : s.feather,0);
        quad(gl);
        gl.activeTexture(gl.TEXTURE0);
    }

    resize(S.view);
    return { resize, at, lay, burn, wipe, tick, push, work, draw };
}