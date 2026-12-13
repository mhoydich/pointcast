/* Ether Tides • optical layer. Draw light on glass; never sample the artwork. */
(() => {
  'use strict';
  const tau = Math.PI * 2;
  const tints = ['#60ffdc','#67bbff','#ff82af','#ffb74f','#a5f4ff','#c48aff'];
  const clamp = v => Math.min(1,Math.max(0,v));
  const tile = (w,h=w) => Object.assign(document.createElement('canvas'),{width:w,height:h});
  let water;

  // Trace a field of parallel rays through six crossed waves. Density at the
  // receiving plane gives us a soft caustic. Computed only once, never per frame.
  function pool() {
    if (water) return water;
    const n=320, k=2*n, rays=new Float32Array(n*n), sin=new Float32Array(k);
    for(let j=0;j<k;j++) sin[j]=Math.sin(j*tau/k);
    const waves=[[4,1,0,.61],[-2,6,97,.78],[3,4,243,.56],[6,-3,166,.81],[2,8,304,.44],[10,2,109,.44]];
    const dx=new Float32Array(k*k), dy=new Float32Array(k*k);
    for(const [a,b,phase,power] of waves) {
      const f=n*power/(tau*(a*a+b*b));
      for(let y=0,j=0;y<k;y++) {
        let m=(b*y+phase+k*10)%k;
        for(let x=0;x<k;x++,j++) {
          const t=f*sin[m]; dx[j]+=a*t; dy[j]+=b*t;
          m+=a; if(m>=k)m-=k; else if(m<0)m+=k;
        }
      }
    }
    for(let y=0,j=0;y<k;y++) for(let x=0;x<k;x++,j++) {
      const u=x*.5+dx[j]+n,v=y*.5+dy[j]+n;
      const i=Math.floor(u),l=Math.floor(v),r=u-i,s=v-l;
      const a=i%n,b=(a+1)%n,c=(l%n)*n,d=(c+n)%(n*n);
      rays[c+a]+=(1-r)*(1-s); rays[c+b]+=r*(1-s);
      rays[d+a]+=(1-r)*s; rays[d+b]+=r*s;
    }
    const surface=tile(n),ctx=surface.getContext('2d'), pixels=ctx.createImageData(n,n);
    for(let y=0,j=0;y<n;y++) for(let x=0;x<n;x++,j++) {
      const q=Math.max(0,1-((2*x/n-1)**2+(2*y/n-1)**2));
      const bright=clamp((rays[j]-2)/15);
      pixels.data[j*4+3]=Math.round(255*q*q*(.16+bright*.84));
    }
    ctx.putImageData(pixels,0,0);
    water=surface;
    return surface;
  }

  function optics(accent) {
    const map=tile(320), h=map.getContext('2d');
    h.drawImage(pool(),0,0); h.globalCompositeOperation='source-in';
    const dye=h.createLinearGradient(0,64,300,280);
    dye.addColorStop(0,accent); dye.addColorStop(.53,'#fbfeff'); dye.addColorStop(1,accent);
    h.fillStyle=dye; h.fillRect(0,0,320,320);
    const star=tile(128),s=star.getContext('2d');
    s.translate(64,64);
    const bloom=s.createRadialGradient(0,0,0,0,0,64);
    bloom.addColorStop(0,'#ffffff'); bloom.addColorStop(.12,accent+'9c');
    bloom.addColorStop(.38,accent+'33'); bloom.addColorStop(1,accent+'00');
    s.fillStyle=bloom; s.fillRect(-64,-64,128,128);
    s.fillStyle='white';
    for(let j=0;j<2;j++) {
      s.beginPath();s.moveTo(-64,0);s.quadraticCurveTo(0,2,0,8);
      s.quadraticCurveTo(0,2,64,0);s.quadraticCurveTo(0,-2,0,-8);
      s.quadraticCurveTo(0,-2,-64,0);s.fill();
      s.rotate(Math.PI/2);s.scale(.68,1);
    }
    const band=tile(320,2),b=band.getContext('2d');
    const g=b.createLinearGradient(0,0,320,0);
    for(const [at,color] of [[0,accent+'00'],[.29,accent+'20'],[.49,'#ffffff57'],[.5,'#ffffff5b'],[.54,accent+'31'],[.61,accent+'0c'],[1,accent+'00']]) g.addColorStop(at,color);
    b.fillStyle=g;b.fillRect(0,0,320,2);
    return {map,star,band};
  }

  window.TideLens=function(canvas) {
    const ctx=canvas.getContext('2d',{alpha:true});
    if(!ctx) return {move(){},rest(){},set(){},destroy(){}};
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const saver=!!navigator.connection?.saveData;
    Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',display:'block',pointerEvents:'none',mixBlendMode:'screen'});
    canvas.setAttribute('aria-hidden','true');
    let visible=true,dead=false,frame=0,timer=0,temp=0,prev=0,end=0,active=false,clock=0;
    let x=.56,y=.42,tx=x,ty=y,pressure=0,style=0,art=null;
    const stars=Array.from({length:49},(_,n)=>[
      (n*.618034+.1)%1,(n*.754878+.23)%1,n*3.97,.54+.49*Math.cos(n*76.1)
    ]);
    const stop=()=>{
      clearTimeout(timer);cancelAnimationFrame(frame);frame=timer=prev=0;
    };
    const request=()=>{if(!frame&&!dead&&visible&&!document.hidden)frame=requestAnimationFrame(draw)};
    function wake(){
      if(dead)return;
      end=performance.now()+24000;
      clearTimeout(timer);timer=0;request();
    }
    function resize(){
      if(dead)return;
      const width=canvas.clientWidth, height=canvas.clientHeight;
      if(!width||!height)return;
      const dpr=Math.min(2,window.devicePixelRatio||1,(saver?640:1080)/Math.max(width,height));
      const w=Math.max(1,Math.round(width*dpr)),h=Math.max(1,Math.round(height*dpr));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      wake();
    }
    function draw(now) {
      frame=0;
      if(dead||document.hidden||!visible)return;
      const W=canvas.width,H=canvas.height;
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,W,H);
      // Leave a completely clean print for people who disable motion.
      if(mq.matches||!W||!H)return;
      if(!art)art=optics(tints[style]);
      const dt=prev?Math.min(.11,(now-prev)/1000):.035;
      prev=now; clock+=dt;
      const a=clock+style*.85;
      const grip=1-Math.exp(-dt*(active?15:3.2));
      x+=(tx-x)*grip;y+=(ty-y)*grip;
      pressure+=((active?1:0)-pressure)*(1-Math.exp(-dt*(active?7:2.4)));
      temp*=Math.exp(-3.2*dt);
      const u=x+(1-pressure)*Math.cos(a*.24)*.10,v=y+(1-pressure)*Math.sin(a*.32)*.07;
      const L=.18+.77*pressure+.17*temp;
      ctx.setTransform(W,0,0,H,0,0);
      ctx.globalCompositeOperation='lighter';
      ctx.save();ctx.translate(u,v);ctx.rotate(-.42+(u-.5)*.4);
      ctx.globalAlpha=.24*L;
      ctx.drawImage(art.band,-.29,-1.5,.58,3);
      ctx.restore();
      // Two independently receding layers under the polished surface.
      ctx.save();ctx.translate(u,v);
      ctx.rotate(.24*Math.sin(a*.33)+.6*(u-.5));
      const swell=.017*Math.sin(a*.8);
      ctx.globalAlpha=.23*L;
      ctx.drawImage(art.map,-.39-swell,-.27,.78+swell*2,.56);
      ctx.rotate(2.1+.18*Math.cos(a*.64));ctx.translate(-.02,.035);
      ctx.globalAlpha=.135*L;
      ctx.drawImage(art.map,-.29,-.22,.58,.46-swell);
      ctx.restore();
      // A short spectral rim, thin at each end. The light source is a glint.
      ctx.save();ctx.translate(u,v);
      ctx.rotate(-.72+.31*(u-v)+.08*Math.sin(a*.68));
      const R=.18+.025*Math.cos(a*.52);
      const colors=['#ff995e',tints[style],'#7baaff'];
      for(let n=0;n<3;n++) {
        const radius=R+n*.0028;
        const rim=ctx.createLinearGradient(-.18,0,.18,0);
        const c=colors[n];
        rim.addColorStop(0,c+'00');rim.addColorStop(.43,c+'cf');
        rim.addColorStop(.58,c+'ff');rim.addColorStop(1,c+'00');
        ctx.strokeStyle=rim;
        ctx.beginPath();ctx.arc(0,R-.136,radius,-2.68,-.47);
        ctx.globalAlpha=.095*L;ctx.lineWidth=.007;ctx.stroke();
        ctx.globalAlpha=.28*L;ctx.lineWidth=Math.max(.001,1/W);ctx.stroke();
      }
      const theta=Math.sin(a*.72)*.48;
      const peak=.036+.014*Math.cos(a*2);
      ctx.translate(Math.sin(theta)*R,R-.136-Math.cos(theta)*R);
      ctx.rotate(theta+.48);ctx.globalAlpha=Math.min(1,.94*L);
      ctx.drawImage(art.star,-peak,-peak,peak*2,peak*2);
      ctx.restore();
      for(const [sx,sy,p,strength] of stars){
        const px=sx+.018*Math.cos(a*.45+p)+(u-.5)*strength*.046;
        const py=sy+.016*Math.sin(a*.49+p)+(v-.5)*strength*.046;
        const near=Math.max(0,1-((px-u)**2+(py-v)**2)*7);
        const flash=Math.pow(.5+.5*Math.sin(p+a*(.7+strength)),7);
        const intensity=(.05+.6*flash)*(.25+.8*near)*(.75+pressure*.5);
        const r=(.0026+.012*flash)*(.8+strength*.68);
        ctx.globalAlpha=intensity;ctx.drawImage(art.star,px-r,py-r,r*2,r*2);
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(now<end) timer=setTimeout(()=>{timer=0;request()},saver?76:(pressure>.02?22:59));
    }
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      if(visible)wake();else stop();
    }):null;
    function visibility(){if(document.hidden)stop();else wake()}
    ro?.observe(canvas);io?.observe(canvas);
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('resize',resize,{passive:true});
    if(mq.addEventListener)mq.addEventListener('change',wake);else mq.addListener(wake);
    resize();
    return {
      move(a,b){
        if(dead||mq.matches||!Number.isFinite(a)||!Number.isFinite(b))return;
        tx=clamp(a);ty=clamp(b);active=true;wake();
      },
      rest(){if(dead)return;active=false;tx=.56;ty=.42;wake()},
      set(i){if(dead)return;style=Number.isInteger(i)&&i>=0&&i<6?i:0;temp=1;art=null;wake()},
      destroy(){
        if(dead)return;
        dead=true;stop();art=null;
        io?.disconnect();ro?.disconnect();
        if(mq.removeEventListener)mq.removeEventListener('change',wake);else mq.removeListener(wake);
        document.removeEventListener('visibilitychange',visibility);
        window.removeEventListener('resize',resize);
        ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
      }
    };
  };
})();
