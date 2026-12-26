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

float furrow(vec2 p) {
    float tooth = p.x * (110.0 / 3.0);
    float drag = n2(vec2(tooth*.29,p.y*2.1));
    float phase = tau*(tooth+.045*drag+.022*n2(p*vec2(11.0,3.2)));
    float depth = .75+.32*n2(vec2(tooth*.73,p.y*3.5));
    return depth*(.00064*cos(phase)+.00016*cos(phase*2.0+.6));
}

float surface(vec2 p) {
    return furrow(p)+.0011*n2(p*32.0)
                     +.00045*n2(p*119.0)
                     +.00019*n2(p*291.0);
}

void main() {
    vec2 p = uv*2.0-1.0;
    vec2 e = vec2(.0016,0.0);
    float z = surface(p);
    float sx = (surface(p+e)-surface(p-e))/.0032;
    float sy = (surface(p+e.yx)-surface(p-e.yx))/.0032;

    vec2 cell = p*88.0;
    vec2 id = floor(cell);
    vec2 q = fract(cell)-.25-.5*h22(id);
    float seed = h21(id+21.8);
    float r = length(q*vec2(1.0,1.35));
    float chip = step(.88,seed)*(1.0-smoothstep(.03,.25,r));
    float thrown = step(.88,seed)*
        (1.0-smoothstep(.03,.22,length((q-vec2(.23,.06))*vec2(.63,1.4))));
    sx -= chip*q.x*3.8;
    sy -= chip*q.y*4.2;

    vec2 toward = vec2(-.955,-.296);
    float horizon = 0.0;
    for (int i=1;i<=4;++i) {
        float d = float(i)*.0029;
        horizon = max(horizon,(surface(p+toward*d)-z)/d);
    }
    float occlusion = smoothstep(.13,.39,horizon);
    float grain = h21(gl_FragCoord.xy);
    float body = .5+.23*(n2(p*5.1)-.5)
                   +.18*(n2(p*23.0)-.5)
                   +.22*(n2(p*173.0)-.5)
                   +.37*(grain-.5)+chip*.18-thrown*.27;
    frag = vec4(clamp(vec2(sx,sy)*.74+.5,0.0,1.0),
                clamp(body,0.0,1.0),occlusion);
}
`;

const GEOMETRY = `
uniform vec4 camera;
uniform vec2 angle;

vec2 unturn(vec2 p) {
    return vec2(dot(p,angle),dot(p,vec2(-angle.y,angle.x)));
}

float box(vec2 p,float b,float r) {
    vec2 d = abs(p)-b+r;
    return min(max(d.x,d.y),0.0)+length(max(d,0.0))-r;
}

// The ash is the reference plane. The rim stands 5 mm above it.
// In the unforeshortened image a vertical unit projects .625 units.
vec2 rimPoint(vec2 a) {
    return unturn(a-vec2(0.0,.02840));
}

float opening(vec2 a,vec2 p) {
    return max(box(p,1.0,.015),box(rimPoint(a),1.0,.015));
}
`;

const ROOM = HEAD+GEOMETRY+`
in vec2 uv;
out vec4 frag;

vec2 boxNormal(vec2 p,float b,float r) {
    vec2 q = max(abs(p)-b+r,vec2(0.0))*sign(p);
    if (dot(q,q)<.0000001) {
        return abs(p.x)>abs(p.y) ? vec2(sign(p.x),0.0)
                                 : vec2(0.0,sign(p.y));
    }
    return q*inversesqrt(max(.0000001,dot(q,q)));
}

void main() {
    vec2 a = (uv-camera.xy)*camera.zw;
    vec2 p = unturn(a);
    vec2 top = rimPoint(a);
    vec2 bottom = unturn(a+vec2(0.0,.05114));
    float outer = box(top,1.06364,.039);
    float inner = box(top,1.0,.015);
    float foot = box(bottom,1.057,.034);
    float aa = max(.00035,fwidth(outer)*.66);

    // Old boards, planed along the length of the room.
    vec2 floorP = bottom;
    vec2 wood = floorP*vec2(1.6,31.0);
    wood.y += 1.35*n2(floorP*1.26)+.43*n2(floorP*4.6);
    float fibre = .47*n2(wood)+.29*n2(wood*vec2(3.8,4.7))
                 +.16*n2(wood*vec2(9.1,13.0))+.08*n2(floorP*391.0);
    float board = fract(floorP.y*.72+.29);
    float joint = 1.0-smoothstep(.0,.005,min(board,1.0-board));
    float ring = .5+.5*sin(wood.y*1.83+3.6*n2(wood*.32));
    vec2 lampFloor = floorP-vec2(-1.59,-.63);
    float reach = exp(-1.68*max(.0,foot));
    float spill = .57/(.71+dot(lampFloor,lampFloor));
    float penumbra = smoothstep(-.06,.39,
                         box(floorP-vec2(.19,.058),1.085,.095));
    float contact = smoothstep(-.009,.083,foot);
    vec3 c = vec3(.00265,.00202,.00173);
    vec3 boardLight = vec3(.030,.0185,.0114)
                    * (.28+.91*fibre+.12*ring)*(.99-.63*joint);
    c += boardLight*reach*(.16+1.37*spill)*(.19+.81*penumbra)
       * (.32+.68*contact);

    // Sweep the rounded cross section down to the floor.
    float side = min(outer,foot);
    for (int i=1;i<5;++i) {
        float u = float(i)*.2;
        side = min(side,box(mix(top,bottom,u),1.06364-.00664*u,
                            .039-.005*u));
    }
    vec2 outward = boxNormal(top,1.06364,.039);
    float left = max(0.0,-outward.x);
    float farSide = max(0.0,outward.y);
    float nearSide = max(0.0,-outward.y);
    float along = abs(top.x)>abs(top.y) ? top.y : top.x;
    float proximity = 1.0/(1.0+.49*dot(top+vec2(1.49,.52),
                                          top+vec2(1.49,.52)));
    float leftSoft = exp(-1.22*(top.y+.30)*(top.y+.30));
    float farSoft = exp(-1.17*(top.x+.73)*(top.x+.73));
    float nearSoft = exp(-1.54*(top.x+.85)*(top.x+.85));

    float depth = clamp(outer/.07954,0.0,1.0);
    float polish = .52*n2(top*vec2(4.0,58.0))
                  +.31*n2(top*vec2(12.0,116.0))
                  +.17*n2(top*vec2(28.0,326.0));
    vec3 wall = vec3(.0052,.00365,.0030)
              * (.73+.47*polish+.34*proximity);
    float reflected = (.18+.82*nearSoft)*nearSide
                     +1.4*left*leftSoft;
    wall += vec3(.025,.0148,.0096)*reflected
          * (.31+.69*exp(-18.0*(depth-.27)*(depth-.27)))
          * (.87+.24*polish);
    wall *= .44+.56*smoothstep(.0,.024,-foot);
    wall += vec3(.023,.012,.0065)*nearSoft
          * (1.0-smoothstep(.0,.006,abs(foot+.009)));
    c = mix(c,wall,1.0-smoothstep(-aa,aa,side));

    // The inner face is visible across the back of the box.
    float inside = box(p,1.0,.015);
    float backWall = (1.0-smoothstep(-aa,aa,inner))
                    *smoothstep(-aa,aa,inside);
    vec3 returnWall = vec3(.013,.009,.0067)
        +vec3(.057,.035,.021)*farSoft
        *(.32+.68*smoothstep(.0,.024,inside));
    returnWall *= .68+.32*smoothstep(.0,.008,inside);
    c = mix(c,returnWall,backWall);

    // A rolled lip catches a broad image of the lamp. The exposed
    // undercoat follows islands of wear along the crown.
    float crown = min(-outer,inner);
    float roundness = 1.0-smoothstep(.0,.018,max(.0,crown));
    float spec = exp(-.5*pow(abs(outer+.013)/.009,2.0));
    float insideSpec = exp(-.5*pow(abs(inner-.009)/.0065,2.0));
    float lacquerLight = .83*left*leftSoft+.72*farSide*farSoft
                         +.15*nearSide*nearSoft+.037;
    float waviness = n2(vec2(along*4.7,crown*41.0));
    float fine = n2(vec2(along*61.0,crown*179.0));
    vec3 lacquer = vec3(.0067,.0046,.0039)
                 *(.84+.26*waviness+.14*fine+.45*proximity);
    lacquer += vec3(.092,.059,.036)*lacquerLight
             *(.29+.46*spec+.25*insideSpec)*(.88+.23*waviness);
    lacquer += vec3(.025,.015,.0084)*proximity
             *(.28+.72*spec)*(.39+.61*roundness);

    float cornerWear = smoothstep(.89,1.045,min(abs(top.x),abs(top.y)));
    float abrasion = .58*n2(top*3.7+8.2)
                    +.27*n2(vec2(along*13.7,outer*32.0))
                    +.10*n2(top*83.0)+.05*n2(top*319.0);
    float band = abs(outer+.010+.004*(waviness-.5));
    float wear = smoothstep(.535,.655,abrasion+.24*cornerWear
                          -band*(9.2-3.7*cornerWear));
    wear *= 1.0-smoothstep(.011,.031,band);
    vec3 red = vec3(.165,.024,.010)
             *(.38+.64*proximity)*(.83+.27*fine);
    lacquer = mix(lacquer,red,wear*.87);
    lacquer += vec3(.033,.021,.012)*spec*lacquerLight;
    lacquer *= .58+.42*smoothstep(-.001,.006,inner);
    float rim = (1.0-smoothstep(-aa,aa,outer))*smoothstep(-aa,aa,inner);
    c = mix(c,lacquer,rim);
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
    gl_Position = vec4(dab.xy+corner*(.064*dab.z),0.0,1.0);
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
layout(location=1) in vec2 light;
out vec4 fibre;
void main() {
    gl_Position = vec4(pos.xy,0.0,1.0);
    fibre = vec4(pos.zw,light);
}
`;

const THREAD_F = `#version 300 es
precision highp float;
precision highp int;
in vec4 fibre;
out vec4 frag;
void main() {
    float u = fibre.x;
    float profile = max(.0,exp(-4.25*u*u)-.01427);
    float density = fibre.y*profile;
    frag = vec4(density,density*fibre.z,density*fibre.w,0.0);
}
`;

const FINISH = HEAD+GEOMETRY+`
in vec2 uv;
out vec4 frag;
uniform sampler2D room;
uniform sampler2D bed;
uniform sampler2D marks;
uniform sampler2D air;
uniform vec4 fire;
uniform vec3 startAt;
uniform vec4 sparkAt;
uniform vec4 moment;
uniform float texel;

float relief(vec2 m) {
    float d = 1.0-m.x;
    float trough = 1.0-smoothstep(.16,.68,d);
    float bank = 1.0-smoothstep(.0,.245,abs(d-.66));
    float cord = 1.0-smoothstep(.015,.295,d);
    float burnt = smoothstep(.48,.66,m.y);
    return -.0105*trough+.0041*bank+(.0092+.0016*burnt)*cord;
}

vec3 ash(vec2 p,vec2 st,float edge,float aa) {
    vec4 base = texture(bed,st);
    vec2 m = texture(marks,st).rg;
    float grain = base.b-.5;
    float d = 1.0-m.x;
    float press = 1.0-smoothstep(.39,.86,d);
    float burnt = smoothstep(.48,.65,m.y);
    float grit = h21(floor((p+1.0)*672.0));
    float broken = n2(p*187.0);
    float irregular = grain*.14+(broken-.5)*.065;
    float powder = 1.0-smoothstep(.177,.253,d+irregular);
    float stray = smoothstep(.905,.99,grit)
                *(1.0-smoothstep(.25,.58,d))*(1.0-powder);
    powder = max(powder,stray*.92);

    float rope = burnt*(1.0-smoothstep(.129,.202,
                             d+.37*irregular));
    vec2 slope = (base.rg-.5)/.74;
    slope *= 1.0-.91*press;
    float low = 0.0;
    if (m.x>.003) {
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
        slope *= 1.0-.69*rope;
        low *= 1.0-.91*rope;
    }

    vec3 normal = vec3(-slope,1.0);
    normal *= inversesqrt(max(.001,dot(normal,normal)));
    vec3 ray = vec3(-1.83,-.66,.53+moment.y)-vec3(p,0.0);
    float dist2 = max(.01,dot(ray,ray));
    ray *= inversesqrt(dist2);
    float facing = max(.0,dot(ray,normal));
    float lamp = 3.16/(2.08+dist2);
    float nearLamp = 1.0-smoothstep(.0,2.4,p.x+1.0);
    float shadow = (1.0-(.39+.21*nearLamp)*base.a*(1.0-press))
                  *(1.0-.66*low);

    // The finite lamp makes a penumbra behind both inner walls.
    float wallX = .04545*max(0.0,-ray.x)/max(.04,ray.z);
    float wallY = .04545*max(0.0,-ray.y)/max(.04,ray.z);
    float litX = smoothstep(.35*wallX-.009,1.44*wallX+.013,p.x+1.0);
    float litY = smoothstep(.31*wallY-.007,1.54*wallY+.012,p.y+1.0);
    float rim = smoothstep(.0,.021,-edge);
    shadow *= (.19+.81*litX*litY)*(.66+.34*rim);

    vec3 albedo = vec3(.89,.855,.798)*(1.0+grain*.34);
    vec3 incense = mix(vec3(.206,.147,.063),vec3(.302,.226,.103),
                       clamp(.49+grain+(.5-grit)*.47,.0,1.0));
    float charred = burnt*(1.0-smoothstep(.209,.274,d+irregular*.64));
    vec3 coal = vec3(.053,.034,.022)*(.78+.44*broken);
    albedo = mix(albedo,incense,powder);
    albedo = mix(albedo,coal,charred);
    vec3 spent = vec3(1.24,1.21,1.155)
               *(.925+.15*broken+.19*grain);
    albedo = mix(albedo,spent,rope);

    vec2 source = p-startAt.xy;
    float hole = length(source);
    float first = startAt.z*(1.0-smoothstep(.015,.032,hole+grain*.004));
    albedo = mix(albedo,incense*.58,first);
    albedo *= 1.0-.36*first*(1.0-smoothstep(.0,.019,hole));

    vec3 bounce = vec3(.086,.083,.081)*(.74+.26*rim)
                *(.89+.25*nearLamp);
    bounce *= 1.0-.23*press-.16*low;
    vec3 direct = vec3(1.0,.844,.681)*lamp
                *(.091+1.63*facing)*shadow;
    vec3 c = albedo*(bounce+direct);
    // Scattering inside the porous rope fills its own small shadows.
    vec3 ropeLight = spent*(bounce*1.54+vec3(1.0,.884,.754)
                 *lamp*(.15+1.39*ray.z)*(.52+.48*litX*litY));
    c = mix(c,ropeLight,.68*rope);
    vec3 bisector = ray+vec3(0.0,-.53,.848);
    bisector *= inversesqrt(max(.0001,dot(bisector,bisector)));
    float sheen = pow(max(0.0,dot(normal,bisector)),26.0);
    c += vec3(.088,.071,.049)*sheen*press*(1.0-powder)*lamp;
    c += first*vec3(.113,.034,.005)*(.65+.35*sin(moment.x*1.47))
       *(1.0-smoothstep(.002,.016,hole));

    vec2 v = p-fire.xy;
    float rr = dot(v,v);
    if (fire.z>.0001 && rr<.125) {
        vec2 axis = vec2(cos(fire.w),sin(fire.w));
        vec2 f = vec2(dot(v,axis),dot(v,vec2(-axis.y,axis.x)));
        float ember = length(vec2((f.x+.004)*.87,f.y));
        float core = 1.0-smoothstep(.013-aa,.0185+aa,
                                    ember+.003*(broken-.5));
        float lip = 1.0-smoothstep(.002,.014,length(vec2(f.x-.006,f.y*.88)));
        float breath = 1.0+.043*sin(moment.x*6.1)+.024*sin(moment.x*9.7);
        float flux = fire.z*breath;
        vec3 toCoal = vec3(-v,.019);
        toCoal *= inversesqrt(max(.00001,dot(toCoal,toCoal)));
        float receive = max(.0,dot(normal,toCoal));
        float incident = .0039/(rr+.00087)
                       *(.245+.755*receive)
                       *(1.0-smoothstep(.035,.115,rr));
        c += albedo*vec3(1.0,.245,.035)*flux*incident;
        vec3 hot = vec3(1.84,.078,.009)*(.63+.67*broken)
                 +vec3(5.4,2.04,.43)*lip;
        c = mix(c,hot*flux,core*min(1.0,fire.z*3.0));
    }
    return c;
}

void main() {
    vec2 a = (uv-camera.xy)*camera.zw;
    vec2 p = unturn(a);
    float edge = opening(a,p);
    float aa = max(.0004,fwidth(edge)*.64);
    vec3 c = texture(room,uv).rgb;
    c *= c;
    if (edge<aa) {
        vec2 st = clamp(p*.5+.5,vec2(.0001),vec2(.9999));
        c = mix(c,ash(p,st,edge,aa),1.0-smoothstep(-aa,aa,edge));
    }

    if (sparkAt.w>.0) {
        vec2 q = p-sparkAt.xy;
        float h = max(.0,sparkAt.z);
        float fall = dot(q,q)+.001+h*h;
        if (edge<.0) c += vec3(.00029,.000076,.000009)*sparkAt.w/fall;
        vec2 lifted = a-vec2(dot(sparkAt.xy,vec2(angle.x,-angle.y)),
                             dot(sparkAt.xy,angle.yx));
        lifted.y = lifted.y*.848-h*.53;
        float point = 1.0-smoothstep(.003,.008+aa,length(lifted));
        c += point*vec3(5.2,1.14,.10)*sparkAt.w;
    }

    // Integrate the side-lit sheets in linear light. The bed can be
    // brighter than the smoke while the room behind it is nearly black.
    vec3 veil = texture(air,uv).rgb;
    float depth = min(3.2,veil.r*1.85);
    vec3 cool = vec3(.36,.457,.553);
    vec3 warm = vec3(1.03,.947,.797);
    vec3 scattering = cool*veil.r+(warm-cool)*veil.g
                    +vec3(1.67,.47,.072)*veil.b;
    c = c*exp(-depth)+scattering*1.89/(1.0+.68*depth);

    if (moment.z>=.0 && moment.z<1.0) {
        float y = p.y;
        float reach = 1.0-smoothstep(.91,1.085,abs(y));
        float bow = .033*(1.0-y*y);
        float x = p.x-(moment.z*2.29-1.145)-bow;
        float breadth = (.031+.038*max(.0,1.0-y*y))*reach;
        float barb = n2(vec2(y*381.0+x*126.0,21.8));
        float line = abs(x+.011);
        float mask = (1.0-smoothstep(breadth-aa,breadth+aa,
                     line+(.5-barb)*.012))*reach;
        float shaft = (1.0-smoothstep(.002,.005+aa,abs(x-.009)))*reach;
        float shade = (1.0-smoothstep(.0,.092,abs(x-.032)))*reach;
        c *= 1.0-.38*shade;
        vec3 quill = vec3(.097,.067,.041)*(.58+.68*barb)
                   *(.6+.4*smoothstep(-.047,.012,x));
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
    const threadPass = program(gl, THREAD_V, THREAD_F, 'write / smoke');
    const finish = program(gl, SCREEN, FINISH, 'write / lamp');

    const N = 1024;
    const opts = {
        type: 'byte', filter: gl.LINEAR, wrap: gl.CLAMP_TO_EDGE,
        channels: 4, depth: false
    };
    const bed = target(gl,N,N,opts);
    const marks = target(gl,N,N,opts);
    let room, air, view;
    let cx, cy, spanX, spanY, co, si, scale;
    let lastW = 0, lastH = 0, lastTall = false;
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
        if (u<1) {
            const cut = Math.max(0,Math.min(N,Math.ceil(
                (.5+.5*(u*2.29-1.145+.019))*N
            )));
            if (!cut) return;
            gl.enable(gl.SCISSOR_TEST);
            gl.scissor(0,0,cut,N);
        }
        clear();
        gl.disable(gl.SCISSOR_TEST);
    }

    // Four material lines across a single sheet. Birth times are shared
    // so the separation of adjacent lines measures transverse stretch.
    const strands = 4;
    const length = 672;
    const total = length*strands;
    const step = 1/60;
    const life = 10.6;
    const calm = S.calm ? .55 : 1;
    const x = new Float32Array(total);
    const y = new Float32Array(total);
    const z = new Float32Array(total);
    const vx = new Float32Array(total);
    const vy = new Float32Array(total);
    const px = new Float32Array(total);
    const py = new Float32Array(total);
    const radius = new Float32Array(total);
    const height = new Float32Array(length);
    const age = new Float32Array(length);
    const energy = new Float32Array(length);
    const group = new Uint32Array(length);

    let head = 0, alive = 0, serial = 1;
    let emitting = false, clock = 0, elapsed = 0;
    let oldX = 0, oldY = 0, oldHeat = 0;

    // A separate strip begins after each break in combustion.
    const vertices = new Float32Array((total+strands)*12);
    const starts = new Int32Array(total);
    const sizes = new Int32Array(total);
    const smokeVAO = gl.createVertexArray();
    const smokeBuffer = gl.createBuffer();
    gl.bindVertexArray(smokeVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,vertices.byteLength,gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,4,gl.FLOAT,false,24,0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,16);
    gl.bindVertexArray(null);

    function resize(v) {
        const same = room && room.w === v.pw && room.h === v.ph
            && lastW === v.w && lastH === v.h && lastTall === v.tall;
        view = v;
        if (same) return;
        lastW = v.w;
        lastH = v.h;
        lastTall = v.tall;
        const turn = v.tall ? -.018 : -.082;
        co = Math.cos(turn);
        si = Math.sin(turn);
        cx = v.tall ? .50 : .631;
        cy = v.tall ? .411 : .469;
        scale = v.tall ? Math.min(v.w*.455,v.h*.244)
                       : Math.min(v.w*.308,v.h*.453);
        scale = Math.max(1,scale);
        spanX = v.w/scale;
        spanY = v.h/(scale*tilt);

        if (room) room.free();
        if (air) air.free();
        room = target(gl,v.pw,v.ph,opts);
        air = target(gl,Math.max(1,Math.ceil(v.pw*.68)),
                       Math.max(1,Math.ceil(v.ph*.68)),opts);
        plain();
        room.bind();
        roomPass.use();
        camera(roomPass);
        quad(gl);
        air.bind();
        clear();
    }

    function at(a,b) {
        const u = (a/view.w-cx)*spanX;
        const v = (1-b/view.h-cy)*spanY;
        return { x: co*u+si*v, y: co*v-si*u };
    }

    function push(a,b,dx,dy) {
        const u = (a/view.w-cx)*spanX;
        const v = (1-b/view.h-cy)*spanY*tilt;
        const ux = dx/scale, uy = -dy/scale;
        const speed = Math.sqrt(ux*ux+uy*uy);
        const gain = calm*Math.min(4.2,.33/Math.max(.001,speed));
        for (let j=0;j<alive;j++) {
            const k = (head+length-1-j)%length;
            const free = Math.min(1,height[k]*5);
            for (let f=0;f<strands;f++) {
                const i = k+f*length;
                const rx = x[i]-u;
                const ry = y[i]+height[k]*lift+z[i]*tilt-v;
                const rr = rx*rx+ry*ry;
                if (rr>.34) continue;
                const influence = gain*Math.exp(-rr*17)*free;
                const dot = (rx*ux+ry*uy)/(.018+rr);
                vx[i] += influence*(ux-.64*rx*dot);
                vy[i] += influence*(uy-.64*ry*dot);
            }
        }
    }

    function release(a,b,heat) {
        const k = head;
        age[k] = 0;
        height[k] = 0;
        energy[k] = heat;
        group[k] = serial;
        for (let f=0;f<strands;f++) {
            const i = k+f*length;
            const s = (f-1.5)/1.5;
            x[i] = a+s*.0033;
            y[i] = b;
            z[i] = s*.0012;
            vx[i] = 0;
            vy[i] = 0;
        }
        head = (head+1)%length;
        if (alive<length) alive++;
    }

    function ease(a) {
        a = Math.max(0,Math.min(1,a));
        return a*a*(3-2*a);
    }

    function advance(dt,moveX,moveY) {
        clock += dt;
        const t = clock*calm;
        const damp = Math.exp(-dt*2.65);
        const roomWind = view.tall ? -.038 : -.118;
        const slow = Math.sin(t*.61);
        const crossWind = Math.sin(t*.37+1.6);
        const big = 7.67945;
        const small = 19.74715;

        for (let j=0;j<alive;j++) {
            const k = (head+length-1-j)%length;
            const a = age[k]+dt;
            age[k] = a;

            // 9 cm/s at release, approaching 4 cm/s aloft.
            // At ten seconds h is 4.74 units. The air carries the
            // sheet another .60 units away across the tray.
            const h = height[k];
            const rise = .363636+.454545*Math.exp(-.405*a);
            height[k] = h+dt*rise;
            const free = ease(h/.62);
            const middle = ease((h-.88)/1.15);
            const upper = ease((h-2.52)/1.28);
            const follow = group[k] === serial && emitting
                ? Math.exp(-2.8*h*h) : 0;
            const breeze = roomWind*(.27*free+.73*middle);
            const sway = calm*middle*(.139*Math.sin(t*.71-h*2.26)
                       +.047*Math.sin(t*.43-h*1.38+.7));
            const carrying = .021*free+.074*middle;
            const diffusion = .0015*free+.009*middle+.031*upper;
            const strength = calm*(.012*middle+.988*upper);

            for (let f=0;f<strands;f++) {
                const i = k+f*length;
                const side = (f-1.5)/1.5;
                const u = x[i];
                const v = h+y[i]*.31;
                const w = z[i];

                // Partial derivatives of two stream functions. The
                // large rolls travel upward more slowly than the smoke.
                const A = big*(u+.28*w)+.49*t;
                const B = big*(v-.116*t)+.63;
                const C = small*(.84*u+.5426*v+.40*w)-1.31*t;
                const D = small*(.84*v-.5426*u-.071*t)+1.19;
                const sa = Math.sin(A), ca = Math.cos(A);
                const sb = Math.sin(B), cb = Math.cos(B);
                const sc = Math.sin(C), cc = Math.cos(C);
                const sd = Math.sin(D), cd = Math.cos(D);
                const curlX = .224*sa*cb+.067*(.5426*cc*sd+.84*sc*cd);
                const curlY = -.224*ca*sb-.067*(.84*cc*sd-.5426*sc*cd);

                x[i] = u+moveX*follow+dt*(
                    breeze+sway+.012*slow*free+strength*curlX
                    +side*diffusion+vx[i]);
                y[i] += moveY*follow+dt*(
                    strength*curlY*lift+vy[i]);
                z[i] = w+dt*(carrying+.009*crossWind*free
                    +strength*.082*(sa*sb+cc*sd)
                    +side*diffusion*.63);
                vx[i] *= damp;
                vy[i] *= damp;
            }
        }
        while (alive && age[(head+length-alive)%length]>=life) alive--;
    }

    function tick(dt,s) {
        const e = s.ember;
        const heat = e ? Math.max(0,e.heat) : 0;
        const a = heat ? co*e.x-si*e.y : oldX;
        const b = heat ? (si*e.x+co*e.y)*tilt : oldY;
        if (heat && (!emitting || (a-oldX)**2+(b-oldY)**2>.055)) {
            serial++;
            oldX = a;
            oldY = b;
            oldHeat = heat;
            release(a,b,heat);
        }
        emitting = heat>0;
        const duration = Math.max(.000001,dt);
        const dx = (a-oldX)/duration;
        const dy = (b-oldY)/duration;
        let remaining = Math.max(0,dt);
        while (remaining>.0000001) {
            const delta = Math.min(remaining,step-elapsed);
            if (alive) advance(delta,dx*delta,dy*delta);
            else clock += delta;
            elapsed += delta;
            remaining -= delta;
            if (elapsed>=step-.0000001) {
                elapsed = 0;
                if (emitting) {
                    const f = 1-remaining/duration;
                    release(oldX+(a-oldX)*f,oldY+(b-oldY)*f,
                            oldHeat+(heat-oldHeat)*f);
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
        if (alive<2) return;
        const sx = 2/spanX;
        const sy = 2/(spanY*tilt);
        const offsetX = 2*cx-1, offsetY = 2*cy-1;
        const minWidth = 1.57*spanX/air.w;
        let n = 0, runs = 0;

        // Project once, then use the same positions for every tangent
        // and for the measured separation across the sheet.
        for (let j=0;j<alive;j++) {
            const k = (head+length-1-j)%length;
            const h = height[k];
            for (let f=0;f<strands;f++) {
                const i = k+f*length;
                px[i] = x[i];
                py[i] = y[i]+h*lift+z[i]*tilt;
            }
        }

        for (let f=0;f<strands;f++) {
            const base = f*length;
            let prevNx = -1, prevNy = 0;
            let first = n;
            let previousGroup = 0;
            for (let j=0;j<alive;j++) {
                const k = (head+length-1-j)%length;
                const i = base+k;
                const g = group[k];
                const h = height[k];
                const a = age[k];
                const u = px[i], v = py[i];
                if (g!==previousGroup) {
                    if (n-first>=24) {
                        starts[runs] = first/6;
                        sizes[runs++] = (n-first)/6;
                    }
                    first = n;
                    previousGroup = g;
                    prevNx = -1;
                    prevNy = 0;
                }

                let b = (k+1)%length;
                let d = (k+length-1)%length;
                if (!j || group[b]!==g) b = k;
                if (j===alive-1 || group[d]!==g) d = k;
                let b2 = (b+1)%length;
                let d2 = (d+length-1)%length;
                if (j<2 || b===k || group[b2]!==g) b2 = b;
                if (j+2>=alive || d===k || group[d2]!==g) d2 = d;

                const tx = px[base+d2]-px[base+b2];
                const ty = py[base+d2]-py[base+b2];
                const ds = Math.sqrt(tx*tx+ty*ty);
                let nx = prevNx, ny = prevNy;
                if (ds>.000025) {
                    nx = -ty/ds;
                    ny = tx/ds;
                    if (nx*prevNx+ny*prevNy<0) {
                        nx = -nx;
                        ny = -ny;
                    }
                }
                prevNx = nx;
                prevNy = ny;

                const lo = f ? i-length : i;
                const hi = f<strands-1 ? i+length : i;
                const div = f===0 || f===strands-1 ? 1 : .5;
                const acrossX = (px[hi]-px[lo])*div;
                const acrossY = (py[hi]-py[lo])*div;
                const separation = Math.abs(acrossX*nx+acrossY*ny);
                const physical = Math.sqrt(acrossX*acrossX+
                    acrossY*acrossY+(z[hi]-z[lo])**2*div*div);
                const middle = ease((h-1.04)/1.29);
                const upper = ease((h-2.49)/1.39);
                const ageSpan = Math.max(step,age[d2]-age[b2]);
                const nominal = ageSpan*(lift*(.363636+
                    .454545*Math.exp(-.405*a))+.068*middle);
                const stretch = Math.max(.43,Math.min(5.0,
                    ds/Math.max(.00001,nominal)));
                const edgeOn = Math.min(1,separation/Math.max(.002,physical));
                const thickness = .0076+.0033*h+.008*middle+.024*upper;
                const spread = Math.min(.31,separation*1.47);
                let width = Math.max(minWidth,
                    thickness/Math.sqrt(stretch)+spread);
                if (b!==k) width = .72*width+.28*radius[base+b];
                radius[i] = width;

                const fade = 1-ease((a-7.17)/3.17);
                const tornEnd = b===k && (j || !emitting)
                    ? 0 : d===k ? 0 : 1;
                const mass = .00182+.0015*middle+.0023*upper;
                const catchLight = .77+.34*(1-edgeOn);
                let density = energy[k]*mass*fade*catchLight/
                    (Math.max(.0001,width)*Math.pow(stretch,.72));
                density *= .99-.29*upper;
                if (f===0 || f===3) density *= .77;
                density = Math.min(.31,density)*tornEnd;

                const lamp = Math.min(1,Math.max(0,
                    .54-.12*u-.052*h-.19*(f-1.5)
                    +.17*(1-edgeOn)+.09*nx));
                const warmth = energy[k]*Math.exp(-h*11.8);

                // Extend the youngest cross section to the live coal.
                // All older sections have already received the same
                // displacement, decaying smoothly with height.
                const anchor = !j && emitting && g===serial;
                const centerX = anchor ? oldX+(f-1.5)*.0022 : u;
                const centerY = anchor ? oldY : v;
                for (let side=-1;side<=1;side+=2) {
                    vertices[n++] = (centerX+side*nx*width)*sx+offsetX;
                    vertices[n++] = (centerY+side*ny*width)*sy+offsetY;
                    vertices[n++] = side;
                    vertices[n++] = density;
                    vertices[n++] = lamp;
                    vertices[n++] = warmth;
                }
            }
            if (n-first>=24) {
                starts[runs] = first/6;
                sizes[runs++] = (n-first)/6;
            }
        }

        if (!runs) return;
        threadPass.use();
        gl.bindVertexArray(smokeVAO);
        gl.bindBuffer(gl.ARRAY_BUFFER,smokeBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,vertices,0,n);
        gl.enable(gl.BLEND);
        gl.blendEquation(gl.FUNC_ADD);
        gl.blendFunc(gl.ONE,gl.ONE);
        for (let i=0;i<runs;i++) {
            gl.drawArrays(gl.TRIANGLE_STRIP,starts[i],sizes[i]);
        }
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