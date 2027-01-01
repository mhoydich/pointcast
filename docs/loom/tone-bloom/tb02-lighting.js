    // Both workshop rooms share one transparent pass over the existing atmosphere.
    const deskNoteVertexSource = `#version 300 es
      void main() {
        vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
        gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
      }`;
    const deskNoteFragmentSource = `#version 300 es
      precision highp float;
      uniform vec2 uResolution;
      uniform vec2 uCam;
      uniform float uTime;
      uniform float uEnergy;
      uniform float uNod;
      uniform sampler2D uNoun;
      uniform bool uOffice;
      out vec4 roomColor;

      // Orthographic cedar writing desk. Dimensions are in units of the short screen edge.
void officeBox(vec3 ro, vec3 rd, vec3 center, vec3 size, int material,
               inout float depth, inout vec3 normal, inout int surface) {
    vec3 local = ro - center;
    vec3 inv = 1.0 / (sign(rd) * max(abs(rd), vec3(0.00001)));
    vec3 t0 = (-size-local)*inv, t1 = (size-local)*inv;
    vec3 nearFace = min(t0,t1), farFace = max(t0,t1);
    float t = max(max(nearFace.x,nearFace.y),nearFace.z);
    if (t <= 0.0 || t >= depth || t > min(min(farFace.x,farFace.y),farFace.z)) return;
    // Round the lighting normal very slightly along the edges of the joinery.
    vec3 contact = local + t*rd;
    float bevel = min(0.0022, min(size.x,min(size.y,size.z))*0.42);
    normal = normalize(contact-clamp(contact, -size+bevel, size-bevel));
    depth = t;
    surface = material;
}

vec3 officeCedar(vec3 pos, vec3 normal) {
    // Saw lines follow the board's long axis. End grain turns onto the cut ends.
    float crossGrain = mix(pos.y*1.35+pos.z, pos.z, abs(normal.y));
    float curl = crossGrain*135.0 + 1.2*sin(pos.x*13.0+crossGrain*8.0)
                                   + 0.55*sin(pos.x*27.0-crossGrain*9.0);
    float grain = 0.5 + 0.5*sin(curl);
    float streak = smoothstep(0.80,0.97,grain) * 0.09;
    return mix(vec3(0.64,0.36,0.20), vec3(0.82,0.55,0.33), 0.53+0.23*sin(curl*0.27))
           * (1.0-streak);
}

vec4 officeRoom(vec2 p) {
    if (abs(p.x)>0.48 || p.y< -0.43 || p.y>0.44) return vec4(0.0);
    float yaw = 0.34 + clamp(uCam.x,-1.0,1.0)*0.17;
    float pitch = 0.32 + clamp(uCam.y,-1.0,1.0)*0.10;
    vec3 eye = vec3(sin(yaw)*cos(pitch), sin(pitch), cos(yaw)*cos(pitch));
    vec3 right = vec3(cos(yaw),0.0,-sin(yaw));
    vec3 up = cross(eye,right);
    vec3 rd = -eye, ro = eye + p.x*right + (p.y+0.008)*up;
    float depth = 3.0;
    vec3 normal = vec3(0.0);
    int surface = 0;

    // Slab, shallow drawer, inset pull, and two folded-steel trestles.
    officeBox(ro,rd,vec3(0.0,-0.046,0.0),vec3(0.369,0.019,0.160),1,depth,normal,surface);
    officeBox(ro,rd,vec3(-0.098,-0.093,0.007),vec3(0.178,0.027,0.130),1,depth,normal,surface);
    officeBox(ro,rd,vec3(-0.098,-0.084,0.140),vec3(0.049,0.003,0.004),2,depth,normal,surface);
    for (int i=0; i<2; ++i) {
        float x = i==0 ? -0.298 : 0.298;
        for (int j=0; j<2; ++j) {
            float z = j==0 ? -0.116 : 0.116;
            officeBox(ro,rd,vec3(x,-0.156,z),vec3(0.009,0.095,0.009),2,depth,normal,surface);
        }
        officeBox(ro,rd,vec3(x,-0.247,0.0),vec3(0.010,0.005,0.125),2,depth,normal,surface);
    }
    // Blackened brass easel, a stack of field notes, and a cedar pencil.
    officeBox(ro,rd,vec3(-0.063,-0.019,-0.050),vec3(0.138,0.008,0.044),2,depth,normal,surface);
    officeBox(ro,rd,vec3(0.191,-0.020,0.051),vec3(0.067,0.007,0.071),3,depth,normal,surface);
    officeBox(ro,rd,vec3(0.191,-0.0118,0.051),vec3(0.067,0.0014,0.071),4,depth,normal,surface);
    officeBox(ro,rd,vec3(0.195,-0.007,0.089),vec3(0.055,0.003,0.003),5,depth,normal,surface);

    // Nodding the free-standing square print only rotates it about its base.
    float nod = sin(clamp(uNod,0.0,1.0)*3.141593);
    float tilt = -0.065 + 0.21*nod;
    float c = cos(tilt), s = sin(tilt);
    mat2 untilt = mat2(c,-s,s,c);
    vec3 pivot = vec3(-0.063,-0.011,-0.050);
    vec3 tileRo = ro - pivot, tileRd = rd;
    tileRo.yz = untilt*tileRo.yz;
    tileRd.yz = untilt*tileRd.yz;
    vec3 tileNormal = vec3(0.0);
    officeBox(tileRo,tileRd,vec3(0.0,0.160,0.0),vec3(0.160,0.160,0.009),6,depth,tileNormal,surface);

    if (surface == 0) {
        // A diffuse footprint anchors the four feet to the ambient room.
        float floorT = (-0.253-ro.y)/rd.y;
        vec2 floorPos = (ro + rd*floorT).xz / vec2(0.35,0.16);
        float shade = 0.25*exp(-dot(floorPos,floorPos)*1.8);
        return vec4(vec3(0.19,0.105,0.069),shade);
    }

    vec3 pos = ro+depth*rd;
    vec3 paint;
    if (surface==6) {
        vec3 tilePos = tileRo + tileRd*depth;
        normal = tileNormal;
        normal.yz = transpose(untilt)*normal.yz;
        vec2 uv = (tilePos.xy-vec2(0.0,0.160))/0.304+0.5;
        if (tileNormal.z>0.99 && all(greaterThanEqual(uv,vec2(0.0))) && all(lessThan(uv,vec2(1.0)))) {
            // Full, unchanged portrait. Address a texel center to retain pixel edges.
            ivec2 extent = textureSize(uNoun,0);
            vec3 art = texelFetch(uNoun,ivec2(uv*vec2(extent)),0).rgb;
            return vec4(art,1.0);
        }
        paint = tileNormal.z>0.9 ? vec3(0.92,0.86,0.70) : vec3(0.26,0.16,0.11);
    } else if (surface==1) {
        paint = officeCedar(pos,normal);
        if (normal.y>0.8) {
            // Project the print's shadow onto the tabletop, away from the key.
            vec2 projected = pos.xz - pivot.xz;
            float shadow = smoothstep(-0.12,0.0,projected.y)*exp(-5.0*abs(projected.y))
                         * (1.0-smoothstep(0.12,0.22,abs(projected.x+0.045)));
            paint *= 1.0-0.21*shadow;
        }
    } else if (surface==2) {
        paint = vec3(0.21,0.22,0.21);
    } else if (surface==3) {
        paint = vec3(0.86,0.78,0.61);
    } else if (surface==4) {
        paint = vec3(0.31,0.38,0.32);
    } else {
        paint = vec3(0.88,0.48,0.15);
    }
    vec3 light = normalize(vec3(-0.46,0.80,0.52));
    float matte = 0.57+0.47*max(dot(normal,light),0.0);
    float sheen = pow(max(dot(normal,normalize(light+eye)),0.0),22.0);
    float rim = pow(1.0-clamp(dot(normal,eye),0.0,1.0),4.0);
    vec3 lit = paint*matte + vec3(1.0,0.86,0.65)*(sheen*0.12+rim*0.045);
    return vec4(lit,1.0);
}

      // All dimensions here are in note-space. The ray, view and lights share its frame.
mat2 moneyTurn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

vec3 moneyToLocal(vec3 v, vec3 angles) {
  v.xy = moneyTurn(-angles.z) * v.xy;
  v.yz = moneyTurn(-angles.x) * v.yz;
  v.xz = moneyTurn( angles.y) * v.xz;
  return v;
}

float moneyRect(vec2 p, vec2 halfSize) {
  vec2 q = abs(p) - halfSize;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float moneyRule(float distanceToRule, float width, float aa) {
  return 1.0 - smoothstep(max(0.0, width - .5 * aa), width + .5 * aa, abs(distanceToRule));
}

// An engine-turned rosette: several interleaved lobed ellipses on the plate.
float moneyRosette(vec2 p, vec2 radius, float aa) {
  vec2 q = p / radius;
  float r = length(q), a = atan(q.y, q.x);
  float lobe = .085 * sin(12.0 * a);
  float d = min(abs(r - (.79 + lobe)), abs(r - (.79 - lobe)));
  d = min(d, min(abs(r - .93), abs(r - .62)));
  return moneyRule(d * min(radius.x, radius.y), .00135, aa);
}

vec4 moneyRoom(vec2 p) {
  float t = uTime;
  vec3 angles = vec3(-.15 + .07 * sin(t * .23) + .12 * uCam.y,
                      .44 + .145 * t + .23 * sin(t * .31) + .28 * uCam.x,
                      -.084 + .052 * sin(t * .19));
  vec3 ro = moneyToLocal(vec3(0.0, 0.0, 1.42), angles);
  vec3 rd = moneyToLocal(normalize(vec3(p - vec2(0.0, .015 * sin(.51 * t)), -1.42)), angles);
  vec3 halfSize = vec3(.415, .214, .020);
  vec3 inv = mix(vec3(-1.0), vec3(1.0), step(vec3(0.0),rd)) / max(abs(rd), vec3(.00001));
  vec3 plane0 = (-halfSize - ro) * inv, plane1 = (halfSize - ro) * inv;
  vec3 nearPlane = min(plane0, plane1), farPlane = max(plane0, plane1);
  float enter = max(nearPlane.x, max(nearPlane.y, nearPlane.z));
  float leave = min(farPlane.x, min(farPlane.y, farPlane.z));
  float span = leave - enter;
  float softEdge = max(.0001, fwidth(span));
  float cover = smoothstep(-.5 * softEdge, .5 * softEdge, span);
  if (cover <= .0 || leave < .0) return vec4(0.0);

  vec3 at = clamp(ro + rd * enter, -halfSize, halfSize);
  vec3 faceAxis = nearPlane.z >= max(nearPlane.x, nearPlane.y) ? vec3(0,0,1) :
                  nearPlane.x >= nearPlane.y ? vec3(1,0,0) : vec3(0,1,0);
  // Rounded metal lip blends the true adjacent surface normals across 5 mm.
  vec3 bevel = max(abs(at) - halfSize + .005, 0.0);
  vec3 normal = normalize(sign(at) * (bevel + faceAxis * .0001));
  vec3 view = -rd;
  vec3 key = moneyToLocal(normalize(vec3(-.45, .72, .79)), angles);
  float facing = max(0.0, dot(normal, view));
  float fresnel = .06 + .94 * pow(1.0 - facing, 5.0);
  float specular = pow(max(dot(normal, normalize(key + view)), 0.0), 32.0);
  vec3 rayReflection = reflect(rd, normal);
  vec3 stripeAxis = moneyToLocal(normalize(vec3(.55, .74, .37)), angles);
  float softbox = 1.0 - smoothstep(.04, .33, abs(dot(rayReflection, stripeAxis) - .46));
  float aa = clamp(max(fwidth(at.x), fwidth(at.y)), .0007, .010);

  bool front = at.z >= 0.0;
  vec2 plate = vec2(front ? at.x : -at.x, at.y);
  vec3 pine = front ? vec3(.105,.30,.235) : vec3(.40,.245,.14);
  vec3 pale = front ? vec3(.61,.76,.56) : vec3(.80,.64,.39);
  vec3 gold = vec3(.90,.75,.47);
  vec3 color;
  float foil = 0.0;
  float portraitCoverage = 0.0;
  vec3 portraitColor = vec3(0.0);
  if (faceAxis.z > .5) {
    float rim = -moneyRect(plate,halfSize.xy);
    color = pine * (.91 + .13 * (plate.y / halfSize.y));
    float border = max(moneyRule(rim-.012,.0021,aa), moneyRule(rim-.028,.0011,aa));
    float seam = moneyRule(rim-.020-.0035*sin(plate.x*190.0 + plate.y*175.0),.00065,aa);
    color = mix(color, gold, .9 * border + .35 * seam);
    // A woven engraving centred under the cameo fades fully at the frame.
    float wave = plate.y + .014*sin(plate.x*19.0) + .012*sin(plate.x*35.0 + plate.y*8.0);
    float track = abs(fract(wave/.014+.5)-.5) * .014;
    float ink = moneyRule(track,.0007,aa) * smoothstep(.032,.042,rim);
    color = mix(color,pale,.24*ink);
    float roses = max(moneyRosette(plate-vec2(-.083,0), vec2(.173,.168), aa),
                      moneyRosette(plate-vec2(.266,0), vec2(.088,.108), aa));
    vec2 corner = abs(plate) - vec2(.344,.145);
    roses = max(roses, moneyRosette(corner,vec2(.030,.026),aa));
    color = mix(color,pale, .77*roses);

    // Square medal and full 32×32 source image, the same scale on each axis.
    vec2 medal = plate - vec2(-.083,0);
    const float side = .197;
    float square = moneyRect(medal,vec2(.5*side));
    float rimGold = moneyRule(square-.0065,.0023,aa);
    color = mix(color,gold,rimGold);
    if (square < aa) {
      vec4 art = texture(uNoun,clamp(medal/side+.5,0.0,1.0));
      portraitColor = mix(vec3(.86,.83,.68),art.rgb,art.a);
      portraitCoverage = 1.0-smoothstep(-.5*aa,.5*aa,square);
    }
    // Three graduated sound-level bars are stamped inside the small rosette.
    vec2 emblem = plate - vec2(.266,0);
    float stamp = min(moneyRect(emblem-vec2(-.019,-.017),vec2(.005,.012)),
                      moneyRect(emblem-vec2(0,-.004),vec2(.005,.025)));
    stamp = min(stamp,moneyRect(emblem-vec2(.019,.009),vec2(.005,.038)));
    foil = 1.0-smoothstep(-aa,aa,stamp);
    color = mix(color,gold,foil);
    foil = max(foil,max(rimGold, max(.68*border,.32*roses)));
  } else {
    // The cut edge reveals three foil laminations through the actual thickness.
    float edgeLine = moneyRule(abs(at.z)-.011,.0017,aa);
    color = mix(vec3(.30,.24,.15),gold,.28+.65*edgeLine);
    foil = .95;
  }

  float diffuse = .84 + .20 * max(dot(normal,key),0.0);
  color *= diffuse;
  color += vec3(1.0,.87,.67) * ((.08+.27*foil)*softbox + (.12+.42*foil)*specular +
                                 (.055+.42*foil)*fresnel)*(1.0+.14*uEnergy);
  color = mix(color, portraitColor, portraitCoverage);
  return vec4(clamp(color,0.0,1.0),cover);
}

      void main() {
        vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
        roomColor = uOffice ? officeRoom(p) : moneyRoom(p);
      }`;

    let deskNoteImage;
    let deskNotePass;
    let deskNoteFailed = false;
    glCanvas.addEventListener('webglcontextlost', () => {
      deskNotePass = null;
      deskNoteFailed = false;
    });

    function createDeskNotePass(gl, image) {
      const program = gl.createProgram();
      const vao = gl.createVertexArray();
      const texture = gl.createTexture();
      const shaders = [];
      try {
        if (!program || !vao || !texture) throw new Error('Unable to allocate the room overlay.');
        for (const [type, source] of [
          [gl.VERTEX_SHADER, deskNoteVertexSource], [gl.FRAGMENT_SHADER, deskNoteFragmentSource]
        ]) {
          const shader = gl.createShader(type);
          if (!shader) throw new Error('Unable to allocate a room shader.');
          gl.shaderSource(shader, source);
          gl.compileShader(shader);
          gl.attachShader(program, shader);
          shaders.push(shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(shaders.map(shader => gl.getShaderInfoLog(shader)).filter(Boolean).join('\n') ||
            gl.getProgramInfoLog(program) || 'Unable to link the room overlay.');
        }

        const oldTexture = gl.getParameter(gl.TEXTURE_BINDING_2D);
        const oldFlip = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);
        const oldPremultiply = gl.getParameter(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL);
        const oldConversion = gl.getParameter(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL);
        try {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        } finally {
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, oldFlip);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, oldPremultiply);
          gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, oldConversion);
          gl.bindTexture(gl.TEXTURE_2D, oldTexture);
        }

        const uniforms = {};
        for (const name of ['uResolution', 'uCam', 'uTime', 'uEnergy', 'uNod', 'uNoun', 'uOffice']) {
          uniforms[name] = gl.getUniformLocation(program, name);
        }
        return { program, vao, texture, uniforms };
      } catch (error) {
        gl.deleteProgram(program);
        gl.deleteTexture(texture);
        gl.deleteVertexArray(vao);
        throw error;
      } finally {
        for (const shader of shaders) gl.deleteShader(shader);
      }
    }

    function deskNoteIsActive() {
      if (!state.inRoom) return false;
      const id = currentRoom().id;
      return id === 'office-noun' || id === 'nouns-money';
    }

    function deskNoteIsStill() {
      return state.reducedMotion && deskNoteIsActive();
    }

    // These rooms also follow an OS motion change made during play.
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
      if (!deskNoteIsActive()) return;
      state.reducedMotion = event.matches;
      const chip = document.getElementById('calmChip');
      chip.classList.toggle('selected', event.matches);
      chip.setAttribute('aria-pressed', String(event.matches));
    });

    function renderLitDeskOrNote(room, t, energy, nod) {
      const office = room.id === 'office-noun';
      if (!office && room.id !== 'nouns-money') return false;
      const gl = gpu.gl;
      if (!gpu.ok || !gl || gl.isContextLost() || deskNoteFailed) return false;
      if (!deskNoteImage) {
        deskNoteImage = new Image();
        deskNoteImage.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgBAMAAACBVGfHAAAAJ1BMVEX//////fTl5d7V1+H/oh7QixEGiUAApVbsW0P/GgvBZxA0MjUAAADmsApOAAAAt0lEQVR42oWRMQ6CMBSGvxJsHOEG3KGLI0OvwM7GBRw8gKsn0UOQOJvoDbxBSVg0BnFoKQIKL2le8vX9/3uvFYphBC7LfAR8hC7nI4n0aCIJvELOVsjeVyjgfbeXiWsb3ey4Td1aINBQpjzPpvN47FN22puGWyD96lIZoAJpfs0hFKBjqCLak9/WuNOBy7oE2PTv0RwAjt4jSGD1siuEACK2ddeZB5qCLBuABoolSTH+KL3Y5T/4AHDWJHCX2pIFAAAAAElFTkSuQmCC';
      }
      if (!deskNoteImage.complete || !deskNoteImage.naturalWidth) return false;
      if (!deskNotePass) {
        try {
          deskNotePass = createDeskNotePass(gl, deskNoteImage);
        } catch (error) {
          deskNoteFailed = true;
          console.warn('Tone Bloom room overlay unavailable.', error);
          return false;
        }
      }

      const { program, vao, texture, uniforms } = deskNotePass;
      const oldProgram = gl.getParameter(gl.CURRENT_PROGRAM);
      const oldVao = gl.getParameter(gl.VERTEX_ARRAY_BINDING);
      const oldTexture = gl.getParameter(gl.TEXTURE_BINDING_2D);
      const textureUnit = gl.getParameter(gl.ACTIVE_TEXTURE) - gl.TEXTURE0;
      const wasBlending = gl.isEnabled(gl.BLEND);
      const srcRGB = gl.getParameter(gl.BLEND_SRC_RGB);
      const dstRGB = gl.getParameter(gl.BLEND_DST_RGB);
      const srcAlpha = gl.getParameter(gl.BLEND_SRC_ALPHA);
      const dstAlpha = gl.getParameter(gl.BLEND_DST_ALPHA);
      const rgbEquation = gl.getParameter(gl.BLEND_EQUATION_RGB);
      const alphaEquation = gl.getParameter(gl.BLEND_EQUATION_ALPHA);
      try {
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.enable(gl.BLEND);
        gl.blendEquation(gl.FUNC_ADD);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        const calm = state.reducedMotion;
        gl.uniform2f(uniforms.uResolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.uniform2f(uniforms.uCam, calm ? 0 : state.camX, calm ? 0 : state.camY);
        gl.uniform1f(uniforms.uTime, calm ? 0 : t);
        gl.uniform1f(uniforms.uEnergy, calm ? 0 : energy);
        gl.uniform1f(uniforms.uNod, calm ? 0 : nod);
        gl.uniform1i(uniforms.uNoun, textureUnit);
        gl.uniform1i(uniforms.uOffice, office ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        return true;
      } finally {
        gl.blendFuncSeparate(srcRGB, dstRGB, srcAlpha, dstAlpha);
        gl.blendEquationSeparate(rgbEquation, alphaEquation);
        if (!wasBlending) gl.disable(gl.BLEND);
        gl.bindTexture(gl.TEXTURE_2D, oldTexture);
        gl.bindVertexArray(oldVao);
        gl.useProgram(oldProgram);
      }
    }
