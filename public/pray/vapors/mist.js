// The art stays on the canvas of the pond. Two independent layers above it
// model suspended mist, capillary waves and the fine light carried by the air.
(() => {
  'use strict';
  const PI = Math.PI, tau = 2 * PI;
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = x => (x = clamp(x), x * x * (3 - 2 * x));
  const mix = (a,b,t) => a+(b-a)*t;
  const colors = [
    [[1,.67,.40],[1,.89,.72],[.83,.74,1]],
    [[1,.46,.54],[1,.79,.68],[.89,.62,.99]],
    [[.41,.90,1],[.93,.97,1],[.48,.56,1]]
  ];
  function random(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  const vertex = 'attribute vec2 pos; void main(){gl_Position=vec4(pos,0.,1.);}';
  // Flow is sampled in moving sections through the mist. Distorting the
  // noise coordinates here leaves the paint and the horizon undisturbed.
  const fragment = `
    precision highp float;
    uniform vec2 size;
    uniform sampler2D field;
    uniform float t, power, lift, lengthening, haze;
    uniform vec3 amber, milk, blue;
    uniform vec2 trace[6];
    vec2 air(vec2 p){
      vec2 i=floor(p),f=fract(p);
      return texture2D(field,(i+f*f*(3.-2.*f)+.5)/256.).rg*2.-1.;
    }
    float sq(float a){return a*a;}
    float soft(float x){return exp(-x*x);}
    // Fold successive levels of the same turbulent flow so the bright
    // filaments are part of the larger puffs, even as they thin and rise.
    vec2 folds(vec2 p,float z){
      p+=vec2(z*4.,t*.125+z);
      vec2 a=air(p+vec2(t*.031,0.));
      vec2 b=air(p*1.74+1.14*a-vec2(t*.033,t*.067));
      vec2 c=air(p*3.95+1.67*b+.68*a+vec2(8.4,t*.036));
      vec2 d=air(p*8.3+1.28*c+1.51*b+vec2(3.2,7.1));
      return .59*a+.28*b+.108*c+.042*d;
    }
    vec2 path(float h){
      float u=clamp(h*6.,0.,5.);
      vec2 p=mix(trace[0],trace[1],clamp(u,0.,1.));
      p=mix(p,trace[2],clamp(u-1.,0.,1.));
      p=mix(p,trace[3],clamp(u-2.,0.,1.));
      p=mix(p,trace[4],clamp(u-3.,0.,1.));
      return mix(p,trace[5],clamp(u-4.,0.,1.));
    }
    void main(){
      vec2 uv=vec2(gl_FragCoord.x/size.x,1.-gl_FragCoord.y/size.y);
      float aspect=size.x/size.y;
      vec2 p=vec2((uv.x-.5)*aspect,uv.y);
      vec3 light=vec3(0.);
      // Three different depths of lake fog. A gentle crosswind carries
      // them in and out of the light above the waterline.
      for(int j=0;j<3;j++){
        float z=float(j);
        float x=p.x-.019*t*(1.+.54*z)+.04*sin(z*9.+t*.23);
        vec2 q=vec2(x*2.65,p.y*4.3)*(.89+.25*z);
        vec2 n=folds(q,z);
        float h=uv.y-.414-.085*z;
        float band=soft((h+.117*n.y+.061*n.x)/(.079+.015*z));
        float edge=soft((h+.128*n.y+.066*n.x)/.013);
        float rolling=.17+.83*smoothstep(-.49,.63,n.x+n.y*.51);
        vec3 tint=mix(blue,milk,clamp(.56+n.y*.88,0.,1.));
        light+=(.38*band+.13*edge)*tint*rolling*haze;
      }
      if(power>.001){
        float h=trace[0].y-uv.y-lift;
        vec2 center=path(h);
        h=mix(h,center.y-uv.y-lift,.63);
        float upstream=clamp(h/lengthening,0.,1.);
        float dx=(uv.x-center.x)*aspect;
        float scale=.018+.22*max(0.,h)+.037*upstream+.058*lift;
        float turn=(.022+.129*max(h,0.))*sin(h*17.-t*1.48)
                  +(.012+.098*max(h,0.))*cos(h*29.-t*1.91);
        float wake=smoothstep(-.067-lift*.34,.035,h)*(1.-smoothstep(.42,1.,upstream));
        for(int k=0;k<3;k++){
          float z=float(k);
          vec2 f=folds(vec2(dx*7.6,-h*4.2+t*.23)+vec2(z*.22,0.),5.+.18*z);
          float scroll=dx-turn-(f.x*.91+.6*f.y)*scale;
          float core=scroll/scale;
          float plume=soft(core*.69);
          float ribbon=soft(core*3.25);
          float floss=soft((core+.46+f.y)*10.);
          float ink=plume*(.135+.09*f.y)+.38*ribbon+.24*floss;
          vec3 dye=mix(amber,z<1.5?milk:blue,clamp(.30+upstream*.8+f.y*.36,0.,1.));
          light+=dye*ink*wake*power;
        }
        float d=length(vec2(dx,h*.93));
        light+=power*mix(amber,milk,.44)*(.29*exp(-d*10.)+.8*exp(-d*63.));
      }
      light=1.-exp(-light*1.19);
      gl_FragColor=vec4(light,max(max(light.r,light.g),light.b));
    }
  `;
  function vapor(canvas) {
    const gl=canvas.getContext('webgl',{antialias:false,alpha:true,failIfMajorPerformanceCaveat:true,depth:false,stencil:false,premultipliedAlpha:true,powerPreference:'low-power'});
    if(!gl) return null;
    const program=gl.createProgram();
    for(const [kind,text] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const s=gl.createShader(kind);
      gl.shaderSource(s,text); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s); gl.deleteShader(s);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const location = {};
    for(const name of ['size','t','power','lift','lengthening','haze','amber','milk','blue','trace[0]']){
      location[name]=gl.getUniformLocation(program,name);
    }
    const pos=gl.getAttribLocation(program,'pos');
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    const rand=random(7311);
    const pix=Uint8Array.from({length:256*256*4},()=>rand()*256);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,pix);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    return (t, power, lift, length, trace, palette)=>{
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.uniform2f(location.size,canvas.width,canvas.height);
      gl.uniform1f(location.t,t);
      gl.uniform1f(location.power,power);
      gl.uniform1f(location.lift,lift);
      gl.uniform1f(location.lengthening,length);
      gl.uniform1f(location.haze,.68+.075*Math.sin(t*.47));
      gl.uniform2fv(location['trace[0]'],trace);
      gl.uniform3fv(location.amber,palette[0]);
      gl.uniform3fv(location.milk,palette[1]);
      gl.uniform3fv(location.blue,palette[2]);
      gl.drawArrays(gl.TRIANGLES,0,3);
    };
  }

  window.PondMist = function(veil,canvas) {
    const g=canvas.getContext('2d');
    const rng=random(421);
    const motes=[], blooms=[], waves=[], trace=new Float32Array(12);
    const pal=colors[0].map(c=>c.slice());
    let width=0,height=0,short=0, scene=0,frame=0,prior=0, clock=0, active=false;
    let x=.5,y=.53, onset=-100,off=-100, paused=false, lastStep=0, lastFog=-100, quality=1;
    let budget=0,count=0,glow;
    function prepare(){
      try {glow=vapor(veil);} catch {glow=null;}
      veil.style.display=glow?'block':'none';
    }
    prepare();
    veil.addEventListener('webglcontextlost',event=>{event.preventDefault();glow=null;veil.style.display='none';draw(0);});
    veil.addEventListener('webglcontextrestored',()=>{prepare();draw(0);});
    function sizing(){
      const ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(2100000/(innerWidth*innerHeight)));
      width=canvas.width=Math.round(canvas.clientWidth*ratio);
      height=canvas.height=Math.round(canvas.clientHeight*ratio);
      short=Math.min(width,height);
      const down=Math.min(.95,Math.sqrt(250000*quality/(width*height)));
      veil.width=Math.max(1,Math.round(width*down));
      veil.height=Math.max(1,Math.round(height*down));
      lastFog=-100;
      draw(0);
    }
    const css=(c,a)=>'rgba('+c.map(v=>Math.round(255*v)).join(',')+','+clamp(a)+')';
    function halo(u,v,r,c,a,aspect=1){
      if(r<=0||a<.003)return;
      g.save();g.translate(u,v);g.scale(1,aspect);
      const grad=g.createRadialGradient(0,0,0,0,0,r);
      grad.addColorStop(0,css(c,a));grad.addColorStop(.28,css(c,.52*a));grad.addColorStop(1,css(c,0));
      g.fillStyle=grad;g.fillRect(-r,-r,r*2,r*2);g.restore();
    }
    function ring(u,v,r,opacity){
      if(opacity<=.003)return;
      g.save();g.translate(u*width,v*height);g.lineWidth=Math.max(.85,short*.0017);
      for(let i=0;i<4;i++){
        g.strokeStyle=css(i%2?pal[0]:pal[1],opacity*(i%2?.64:1));
        g.beginPath();
        const angle=i*PI*.5+.22*Math.sin(clock*1.8+r*5);
        g.ellipse(0,0,r,r*.236,0,angle,angle+PI*.441);g.stroke();
      }
      g.restore();
    }
    function pulse(u,v){
      waves.push({u,v,born:clock});
      if(waves.length>7) waves.shift();
    }
    function shed(u,v,num){
      for(let i=0;i<num;i++){
        if(blooms.length>=145) blooms.shift();
        const a=rng()*tau,d=rng()*.042;
        blooms.push({x:u+d*Math.sin(a)*height/width,y:v+d*.42*Math.cos(a),vx:(rng()-.5)*.09,vy:-.02-rng()*.081,age:0,life:2.5+3.3*rng(),seed:rng()*tau, size:.5+1.75*rng()});
      }
    }
    function sparkle(u,v,r,c,a){
      g.fillStyle=css(c,a);
      g.beginPath();g.ellipse(u,v,r,r*.79,-.35,0,tau);g.fill();
      if(r>1.55&&a>.45)halo(u,v,r*6.5,c,a*.31);
    }
    for(let i=0;i<115;i++)motes.push({x:rng(),y:rng(),phase:rng()*tau,speed:.32+.78*rng(),r:.41+1.28*rng()});
    // In a browser without WebGL, render the folds as translucent silken
    // filaments in 2D. The touch wake and the lake still work independently.
    function silk(u,v,h,amt,phase,drift,wide){
      if(amt<=.005)return;
      const seg=41,threads=32;
      g.save();g.translate(width*u,height*v);
      const fade=g.createLinearGradient(0,0,0,-height*h);
      fade.addColorStop(0,css(pal[0],.002));fade.addColorStop(.2,css(pal[1],.12*amt));
      fade.addColorStop(.59,css(pal[2],.075*amt));fade.addColorStop(1,css(pal[1],0));
      g.strokeStyle=fade;g.lineWidth=Math.max(1.1,height*.0035);
      for(let j=0;j<threads;j++){
        const a=j/threads*tau;
        g.beginPath();
        for(let k=0;k<=seg;k++){
          const t=k/seg;
          const bend=Math.sin(t*6-clock*.82+phase)*.057+Math.cos(10*t-.99*clock+phase)*.037;
          const arc=Math.sin(a+2.4*Math.sin(7*t-.67*clock+phase))*.052+Math.cos(a*2+5*t+phase)*.025;
          const dx=(drift*t+(t+.09)*(bend+wide*arc))*height;
          const dy=-t*height*h*(1+.064*Math.sin(t*14+phase+a-clock*.72));
          g.lineTo(dx,dy);
        }
        g.stroke();
      }
      g.restore();
    }
    function draw(dt){
      if(!width||!height)return;
      const life=clock-onset, age=active?0:clock-off;
      const power=clamp(.65+life*1.8)*(1-ease(age/4.8));
      const lift=age*.086+.006*age*age;
      const length=.11+.59*ease((life+.2)/3.95);
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)pal[i][j]=mix(pal[i][j],colors[scene][i][j],paused?1:Math.min(1,dt*2.1));
      trace[0]=x;trace[1]=y;
      for(let i=2;i<12;i++)trace[i]=mix(trace[i],trace[i-2],Math.min(1,dt*3.35));
      g.clearRect(0,0,width,height);
      g.globalCompositeOperation='lighter';
      if(glow&&(clock-lastFog>.028||!dt)){
        glow(clock,power,lift,length,trace,pal);
        lastFog=clock;
      }
      for(let i=0;i<3;i++){
        const u=.22+.27*i+.07*Math.sin(i*11+clock*.18);
        silk(u,.52+Math.sin(i*13+1)*.073,.34+Math.cos(i*11)*.08,.235+.09*Math.sin(i*2+clock*.6),i*7.1,.032,1.1);
      }
      if(!glow){
        for(let i=0;i<7;i++)silk(.025+i*.162,.55+Math.sin(i*7)*.09,.34+.12*Math.sin(i),.39,4*i,Math.sin(i)*.06,1.34);
        halo(.47*width,.476*height,width*.63,pal[2],.18,.19*height/width);
      }
      // Suspended flecks drift at different depths, with a glancing
      // horizontal shimmer in the surface reflection.
      const unit=Math.max(.68,Math.min(2.1,short/505));
      motes.forEach((m,i)=>{
        const flick=.5+.5*Math.sin(m.phase+clock*m.speed*1.62);
        if(i<68){
          const u=(m.x+clock*.0021*m.speed+.011*Math.sin(clock*.32+m.phase)+1)%1;
          const v=.12+.58*((m.y-clock*.014*m.speed%1+1)%1);
          sparkle(u*width,v*height,m.r*unit,pal[1],flick*flick*ease((v-.12)*5)*.70);
        }else{
          const u=.5+(m.x-.5)*(.14+m.y*.54)+Math.sin(clock*m.speed+m.phase)*.005;
          const v=.458+.268*m.y;
          g.fillStyle=css(pal[1],Math.pow(flick,4)*.53);
          g.beginPath();g.ellipse(u*width,v*height,m.r*unit*(1+3*flick),m.r*unit*.57,-.04,0,tau);g.fill();
        }
      });
      if(power>.002){
        silk(x,y-lift,length*.9,power*.82,1.01,.038,1);
        silk(x,y-lift,length,power*(glow?.48:1.04),.25,-.023,1.2);
        halo(x*width,(y-lift)*height,short*.138,pal[0],.42*power,.72);
        halo(x*width,(y-lift)*height,short*.044,pal[1],power);
        halo(x*width,y*height,short*.28,pal[0],.57*power,.082);
        if(active&&clock-lastStep>.07){shed(x,y,3);lastStep=clock;}
      }
      for(let i=blooms.length-1;i>=0;i--){
        const b=blooms[i];b.age+=dt;
        if(b.age>b.life){blooms.splice(i,1);continue;}
        b.vx+=(.037*Math.sin(b.seed+clock*1.5+b.y*9)-b.vx*.6)*dt;
        b.x+=b.vx*dt*height/width;b.y+=b.vy*dt;
        sparkle(b.x*width,b.y*height,b.size*unit,pal[1],.92*(1-ease(b.age/b.life)));
      }
      for(let i=waves.length-1;i>=0;i--){
        const w=waves[i],k=(clock-w.born)/3.8;
        if(k>1){waves.splice(i,1);continue;}
        for(let j=0;j<3;j++){
          const f=k-j*.116;
          if(f>0) ring(w.u,w.v,short*(.012+.46*(1-Math.pow(1-f,2.55))),.91*(1-ease(f*1.5))*ease(f*21));
        }
      }
      if(!active&&age>7){
        for(let i=0;i<3;i++){
          const p=(clock*.26+i/3+.13)%1;
          ring(.5,.508,short*(.012+p*.11),Math.sin(p*PI)*.72);
        }
        halo(.5*width,.508*height,short*.072,pal[1],.79,.143);
        halo(.5*width,.508*height,short*.012,pal[1],.95);
      }
    }
    function tick(now){
      frame=0;
      if(paused||!window.PrayQuiet.active)return;
      frame=requestAnimationFrame(tick);
      if(prior&&now-prior<15.5)return;
      const dt=prior?Math.min(.08,(now-prior)/1000):.02;
      prior=now;clock+=dt;
      if(glow&&count<24){
        if(count>3)budget+=dt;
        if(++count===24 && budget>.86){quality=.39;sizing();}
      }
      draw(dt);
    }
    function schedule(){
      if(frame)cancelAnimationFrame(frame);
      frame=0;prior=0;
      if(!paused&&window.PrayQuiet.active)frame=requestAnimationFrame(tick);
    }
    addEventListener('resize',sizing);
    document.addEventListener('pray:visibility',schedule);
    sizing();
    return {
      scene(i){scene=i;if(paused)draw(0);},
      pause(p){paused=p;if(p){waves.length=blooms.length=0;off=-100;active=false;}draw(0);schedule();},
      touch(u,v){
        if(paused)return;
        active=true;onset=clock;x=u;y=v;
        for(let i=0;i<12;i+=2){trace[i]=x;trace[i+1]=y;}
        pulse(u,v);shed(u,v,13);draw(0);
      },
      move(u,v){
        if(!active)return;
        if(Math.hypot((x-u)*width,(y-v)*height)>short*.07) shed(u,v,4);
        x=u;y=v;
      },
      release(u,v){
        if(!active)return;
        x=u;y=v;off=clock;active=false;pulse(u,v);shed(u,v,36);draw(0);
      }
    };
  };
})();
