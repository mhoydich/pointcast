/* Painted air behind the wheels. Coordinates are CSS pixels, time is in seconds. */
window.makeWeather = function (canvas) {
  'use strict';
  const c = canvas.getContext('2d');
  if (!c) {
    const pass = () => {};
    return {select: pass, spin: pass, land: pass, bloom: pass, stop: pass};
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, min, max, PI, random} = Math;
  const tau = 2*PI, wrap = v => v-Math.floor(v);
  const colors = [
    ['#bcfffb','#fff6ce','#81f4ff'], ['#ff8893','#e84567','#ffc3c3'],
    ['#ffce77','#fff6da','#ff8753'], ['#ffac39','#ff6a28','#fff2a4'],
    ['#bdf1f7','#f2fffb','#98c3f8'], ['#ffd450','#fff4ad','#ffb336'],
    ['#1fe1bb','#ffb13a','#ff6244'], ['#82ffe8','#e1ffff','#caa0ff'],
    ['#fff299','#ff8778','#74d9df'], ['#ffebaa','#f3f4ff','#dbd9fa']
  ];
  const star = new Path2D('M0 -1 Q.06 -.06 .72 0 Q.06 .06 0 1 Q-.06 .06 -.72 0 Q-.06 -.06 0 -1');
  const petal = new Path2D('M-.1 -.66 Q-.64 -1.18 -.8 -.6 C-1.16 .05 -.2 .82 .35 1 C.5 .07 1.12 -.64 .36 -.98 Q.18 -.97 -.1 -.66Z');
  const plume = new Path2D('M0 1 C-.18 .81 -.37 .32 -.29 -.09 L-.12 .07 L-.28 -.22 Q-.29 -.6 .35 -1 Q.58 -.57 .46 -.12 L.29 .12 L.45 .01 Q.31 .67 0 1Z');
  const hex = new Path2D('M0 -1 L.866 -.5 L.866 .5 L0 1 L-.866 .5 L-.866 -.5Z');
  const stars = Array.from({length:128},()=>[random(), random(), random(), random()*tau]);
  let w, h, unit, dial, id=0, mode=0, on=false, time=0, last=0, energy=0, turning=-5000, particles=[];
  const visible = () => on && !motion.matches && window.PrayQuiet.active;

  function resize() {
    w = canvas.clientWidth || innerWidth;
    h = canvas.clientHeight || innerHeight;
    const d = min(devicePixelRatio || 1, 1.8, Math.sqrt(2150000/(w*h)));
    canvas.width = Math.round(w*d);
    canvas.height = Math.round(h*d);
    c.setTransform(d,0,0,d,0,0);
    unit = min(1.35,max(.71,min(w,h)/620));
    dial = min(w*.8, h*.82, 770);
  }

  function mist(x,y,r,color,alpha,squash=1) {
    c.save();
    c.translate(x,y); c.scale(1,squash);
    const g=c.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,color); g.addColorStop(1,color+'00');
    c.fillStyle=g; c.globalAlpha=alpha;
    c.fillRect(-r,-r,2*r,2*r);
    c.restore();
  }

  function line(x,y,X,Y,weight) {
    c.lineWidth=weight;
    c.beginPath(); c.moveTo(x,y); c.lineTo(X,Y); c.stroke();
  }
  function ellipse(x,y,rx,ry,fill=true) {
    c.beginPath(); c.ellipse(x,y,rx,ry,0,0,tau);
    if(fill) c.fill(); else c.stroke();
  }

  // A fold of satin, a feather, or a tumbling strip of paper.
  function fold(x,y,r,p) {
    c.save(); c.translate(x,y);
    c.rotate((mode===8?p:.69*sin(p))+.4);
    c.scale(r*(.19+.81*Math.abs(cos(p*1.24))),r);
    if(mode===8) c.fillRect(-.45,-1,.9,2);
    else {
      c.fill(mode===1?petal:plume);
      c.strokeStyle='#fff3c180';
      if(mode===1) {
        c.fillStyle='#8f073c66';
        c.beginPath(); c.moveTo(-.1,-.66); c.quadraticCurveTo(.38,-.25,.35,1);
        c.quadraticCurveTo(-.28,-.24,-.1,-.66); c.fill();
        line(-.07,-.59,.18,.34,.06);
      } else {
        line(-.08,1.26,.33,-.92,.058);
        for(let j=-.5;j<.6;j+=.24) line(.12-.19*j,j,.38-.22*j,j-.31,.027);
      }
    }
    c.restore();
  }

  function bee(x,y,p,r) {
    c.save(); c.translate(x,y); c.rotate(.37*sin(p)); c.scale(r,r);
    c.fillStyle='#ffdc65'; ellipse(0,0,6.8,3.7);
    c.fillStyle='#4b2413'; ellipse(5.8,-.6,2.9,2.9);
    c.fillRect(-3.4,-3.6,1.7,7); c.fillRect(1,-3.7,1.8,7.3);
    c.fillStyle='#fffbebdb'; c.rotate(.42);
    ellipse(-3,-3,5,2+1.5*sin(p*15)); ellipse(0,-5,2.3,3+sin(p*13));
    c.restore();
  }

  function veil() {
    // A slow ribbon, with the same folds reflected below.
    for(let j=0;j<2;j++){
      const phase=time*.36+j, shade=j===1?'#b8a2ff':'#62ffc7';
      const ribbon=new Path2D();
      for(let n=-4;n<=84;n++){
        const u=n/80;
        const y=.19+.052*j+.049*sin(phase+u*6)+.026*cos(phase*1.4-u*13);
        ribbon.lineTo(w*u,h*y);
      }
      c.save(); c.strokeStyle=shade;
      for(const thickness of [.013,.025,.048,.081,.133]){
        c.translate(0,-h*thickness*.33);
        c.lineWidth=h*thickness;
        c.globalAlpha=.057+.03*energy;
        c.stroke(ribbon);
      }
      c.restore();
      mist(w*(.5+.37*sin(.23*time+j)),h*(.84+j*.027),w*.24,shade,.09,.055);
    }
  }

  function environment() {
    const t=time;
    if(mode===7) veil();
    if(mode===2 || mode===8) {
      for(let i=0;i<9;i++){
        const p=wrap(i*.17+t*(mode===2?.082:.024));
        const x=(i%2 ? 1-p:p)*w;
        const y=h*(mode===2?.83-.16*p-.04*sin(i*7):.33+.051*i+.035*cos(t*.5+i));
        mist(x,y,(mode===2?80:164)*unit,'#fff5dd',.135*sin(PI*p),mode===2?.59:.18);
      }
    }
    if(mode===9 || mode===7) {
      const phase=wrap((t+.4)/7.6);
      if(phase<.19) {
        let p=phase/.19, x=w*(.82-.71*p), y=h*(.05+.215*p);
        const g=c.createLinearGradient(x,y,x+w*.2,y-h*.061);
        g.addColorStop(0,'#fffae5');g.addColorStop(1,'#fff5d000');
        c.strokeStyle=g; c.globalAlpha=sin(p*PI)*.75;
        line(x,y,x+w*.2,y-h*.061,1.24*unit);
        mist(x,y,10*unit,'#fff6bd',sin(p*PI));
      }
    }
    const n=[56,23,32,61,128,50,17,71,24,85][mode];
    for(let i=0;i<n;i++){
      const [a,b,d,k]=stars[i];
      const p=t*(.58+d*.63)+k, r=unit*(.45+d);
      let x=w*a, y=h*b;
      const color=colors[mode][i%3];
      const fade=.35+.65*(.5+.5*sin(p*1.72));
      c.fillStyle=c.strokeStyle=color;
      c.globalAlpha=fade*(.76+.2*energy);
      switch(mode) {
        case 0:
          if(i%3){
            y=h*(.715+.28*b)+4*sin(p);
            x+=12*cos(p);
            line(x-9*r,y,x+9*r,y-1,r);
            if(d>.7) line(x,y-4*r,x,y+4*r,1);
          } else {
            y=h*(1.03-wrap(b+t*.044)*.91);
            x+=14*cos(p);
            c.lineWidth=.85; ellipse(x,y,r*4,r*4,false);
            ellipse(x-r,y-r*2,r,r);
          }
          break;
        case 1: case 6: case 8:
          x=w*(a<.5 ? a*.63:1-(1-a)*.63)+27*unit*sin(p);
          y=h*(1.14*wrap(b+t*(.021+d*.037))-.07);
          fold(x,y,r*(mode===1?9:mode===6?13:4.7),p);
          break;
        case 2:
          x=w*(1.32*wrap(a-t*(.19+d*.126))-.22);
          y=h*(.63+.055*(i%5))+4*sin(p);
          line(x,y,x+r*38,y,1.55*r);
          mist(x,y,11*r,color,fade*.55,.55);
          break;
        case 3: case 5:
          if(mode===3) {
            const up=wrap(b+t*(.06+.06*d));
            y=h*(1.04-up*.93);
            x+=unit*(19*sin(p*2)+22*cos(p));
            c.globalAlpha*=1-up*up;
            line(x,y,x-1,y+4*r,r*1.3);
          } else {
            x+=26*unit*sin(p*.85);y+=24*unit*cos(p);
            if(i<3){bee(w*(i%2?.85:.14)+unit*32*sin(p),y*.6+h*.25,p,r);break;}
            ellipse(x,y,1.9*r,1.9*r);
          }
          mist(x,y,r*7,color,c.globalAlpha*.53);
          break;
        case 4: {
          const u=wrap(b+t*(.42+.33*d));
          const base=h*(.76+.24*a), dx=w*wrap(a*11.3);
          c.globalAlpha=.17+.29*d;
          if(u<.9) {
            x=(dx+(1-u)*76)%w;y=base*(u/.9);
            line(x,y,x-2*r,y+17*r,r*.84);
          } else {
            c.lineWidth=.7;
            ellipse(dx+7,base,(u-.9)*130,(u-.9)*21,false);
          }
          break;
        }
        case 7: case 9:
          c.save(); c.translate(x,y*.74);
          const size=r*(i%8===0?6.8:1.8);
          c.scale(size,size); c.fill(star); c.restore();
      }
    }
  }

  function scatter(reel=-1) {
    if(!visible()) return;
    const big=reel<0, count=big?96:16;
    for(let i=0;i<count;i++){
      const angle=big ? i*tau/count+random()*.045 : -PI/2+(random()-.5)*2.35;
      particles.push({angle,big,reel,age:-random()*.12,life:big?2.2+random()*1.65:.74+random()*.55,
        reach:.67+random()*.64, r:(.35+random())*unit, i});
    }
  }

  function bloomAir(dt) {
    for(let j=particles.length-1;j>=0;j--) {
      const s=particles[j], u=(s.age+=dt)/s.life;
      if(u<0) continue;
      if(u>=1){particles.splice(j,1);continue;}
      const a=s.angle, q=(1-(1-u)**3)*s.reach;
      let x=w*.5, y=h*.49;
      if(s.big) {
        x+=(dial*.25+w*q*.36)*cos(a);
        y+=(dial*.135+h*q*.43)*sin(a);
      } else {
        x+=.29*dial*(s.reel-1+q*cos(a));
        y+=dial*(-.19+.26*q*sin(a));
      }
      const r=s.r*(1-u*.53), k=s.i+u*6;
      x+=sin(k)*24*u;
      y+=h*(mode===3 ? -.29*u : .16*u*u);
      const col=colors[mode][(s.i+Math.floor(s.i/3))%3];
      c.fillStyle=c.strokeStyle=col;
      c.globalAlpha=min(1,10*u)*(1-u*u)*.92;
      if(s.i%3===0 && [1,6,8].includes(mode)) fold(x,y,r*10,k);
      else if(s.i%4===0 && [0,4,5].includes(mode)) {
        c.save(); c.translate(x,y); c.scale(r*6,r*6); c.rotate(k);
        c.lineWidth=.16;
        if(mode===5)c.stroke(hex);else ellipse(0,0,1,1,false);
        c.restore();
      } else if(mode===2 || mode===3) {
        line(x,y,x-cos(a)*12*r,y-sin(a)*12*r,1.8*r);
      } else {
        c.save(); c.translate(x,y); c.rotate(.3*sin(k));
        const size=r*(3+4*sin(k)**2);
        c.scale(size,size); c.fill(star); c.restore();
      }
    }
  }

  function draw(now) {
    if(!visible()){id=0;return;}
    id=requestAnimationFrame(draw);
    if(now-last<(energy||particles.length?15:32))return;
    const dt=min(.08,(now-last)/1000);
    last=now;
    energy=max(0,min(1,(now-turning)/440,(4200-now+turning)/600));
    time+=dt*(1+energy*1.5);
    c.clearRect(0,0,w,h);
    environment();
    bloomAir(dt);
  }
  function refresh() {
    cancelAnimationFrame(id);
    id=0;particles=[];turning=-5000;energy=0;
    c.clearRect(0,0,w,h);
    if(visible()){last=performance.now();id=requestAnimationFrame(draw);}
  }
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('pray:visibility',refresh);
  if(motion.addEventListener) motion.addEventListener('change',refresh);
  else motion.addListener(refresh);
  resize();
  return {
    select(index){mode=colors[index]?Number(index):0;on=true;time=0;refresh();},
    spin(){if(!on){on=true;refresh();} turning=performance.now();},
    land(i){scatter(i);},
    bloom(){turning=-5000;scatter();},
    stop(){on=false;refresh();}
  };
};
