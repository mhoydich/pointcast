// A small, hand-plotted harbor. Draw the landscape once per resize / change of
// light, then animate just the water, signals and ferry at twelve frames a second.
import { LAMPS, NEW } from "./model.js";

const skies = {
  sunset: ["#182050","#423478","#915291","#ed787c","#ffae76","#ffd890","#bd6783","#864579","#483669","#312955","#24396a","#2b4b79","#eba182"],
  night: ["#0b1135","#11204d","#1f3676","#395591","#5686aa","#92d4d9","#406798","#274b7b","#1b315b","#161f42","#0e204b","#17375d","#6bb8d0"],
  sunrise: ["#3371ac","#569fe0","#7ecbe7","#bee3e8","#ffd39a","#ffefbe","#93b5bd","#6286ab","#49648e","#30466b","#25658b","#3b8ca7","#ffd3aa"],
};
const ink = "#101939", shadow = "#212648", pine = "#19284a", cream = "#ffedbe";
const red = "#fb654e", rust = "#a63750", teal = "#51b6aa", gold = "#ffcf66";
const floor = Math.floor, round = Math.round, sin = Math.sin, cos = Math.cos, abs = Math.abs;
function random(seed) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
}

function tools(c) {
  function box(x,y,w,h,color) {
    c.fillStyle = color;
    c.fillRect(round(x),round(y),round(w),round(h));
  }
  function line(x,y,X,Y,color,w = 1) {
    const d = Math.max(1,Math.ceil(Math.max(abs(X-x),abs(Y-y))));
    for (let i=0;i<=d;i++) box(x+(X-x)*i/d,y+(Y-y)*i/d,w,w,color);
  }
  function taper(x,y,top,bottom,h,color) {
    for (let i=0;i<h;i++) {
      const radius = round(top+(bottom-top)*i/Math.max(1,h-1));
      box(x-radius,y+i,2*radius+1,1,color);
    }
  }
  function oval(x,y,w,h,color) {
    for (let i=-h;i<=h;i++) {
      const r = round(w*Math.sqrt(1-i*i/(h*h)));
      box(x-r,y+i,r*2+1,1,color);
    }
  }
  function glow(x,y,r,color,alpha = .6) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,color+"00");
    c.save(); c.globalAlpha *= alpha; box(x-r,y-r,r*2,r*2,g); c.restore();
  }
  return {box, line, taper, oval, glow};
}

function backdrop(ctx,w,sky) {
  const {box, line, oval, glow} = tools(ctx);
  const palette = skies[sky], rnd = random(720);
  const horizon = 146, sun = round(w*.665), high = sky === "night" ? 61 : 106;
  const grad = ctx.createLinearGradient(0,0,0,horizon);
  for (let i=0;i<6;i++) grad.addColorStop([0,.27,.52,.76,.9,1][i],palette[i]);
  box(0,0,w,horizon,grad);
  if (sky !== "sunrise") {
    for (let i=0;i<w*.24;i++) {
      const x = floor(rnd()*w), y = floor(rnd()*92);
      ctx.globalAlpha = .23+rnd()*.64;
      box(x,y,1,1,cream);
      if (i%16 === 0 && y<64) {
        box(x-1,y,3,1,cream); box(x,y-1,1,3,cream);
      }
    }
    ctx.globalAlpha = 1;
  }
  glow(sun,high,74,sky === "night" ? "#83aef5" : "#ffbd75",.55);
  const disk = sky === "night" ? 13 : 24;
  oval(sun,high,disk,disk,sky === "night" ? "#eaf9ec" : "#ffefb1");
  if (sky === "night") oval(sun-5,high-4,11,11,palette[2]);
  else {
    for (let i=5;i<25;i+=4) {
      const r=round(Math.sqrt(24*24-i*i));
      box(sun-r,high+i,r*2+1,i>14 ? 2 : 1,palette[i>16 ? 4 : 3]);
    }
  }
  // Long banks of cloud with little strips of light along the underside.
  for (let i=0;i<22;i++) {
    const x=round(rnd()*w), y=round(28+rnd()*91), size=5+floor(rnd()*17);
    ctx.globalAlpha = sky === "night" ? .21 : .43;
    const low = palette[y<68 ? 1 : 2];
    for(let j=0;j<4;j++) box(x+round(rnd()*size*1.5),y-j*2,size*(1+rnd()),2,low);
    box(x+5,y+2,size*2,1,palette[y<84 ? 3 : 5]);
    box(x+size*2+13,y-1,size*.63,1,low);
  }
  ctx.globalAlpha = 1;
  for(let j=0;j<3;j++) {
    let rough=0;
    for (let x=0;x<w;x++) {
      rough = rough*.95 + (rnd()-.5)*2.1;
      const y=round(123+j*8+sin(x*.037+j*6.91)*6+sin(x*.087+j*4)*3+sin(x*.018+j)*6+rough);
      box(x,y,1,horizon-y,palette[6+j]);
    }
  }
  // The far shore and a suspension bridge.
  for (let x=0;x<w;) {
    const b=1+floor(rnd()*4), h=2+floor(rnd()**3*13);
    box(x,horizon-h,b,h,palette[9]);
    if (rnd()<.6) box(x+1,horizon-h+1,1,1,palette[5]);
    x+=b+1;
  }
  const a=round(w*.285), b=round(w*.38);
  const length = b-a;
  box(a-length,137,length*3,2,palette[9]);
  for(const x of [a,b]) {
    box(x-1,111,3,35,palette[9]);box(x,109,1,1,red);
  }
  for(let i=-length;i<=length*2;i++){
    const u=i/length;
    const y= u<0 ? 113-u*23 : u>1 ? 113+(u-1)*23 : 113+sin(u*Math.PI)*16;
    if(i%5===0) box(a+i,y,1,138-round(y),palette[9]);
    box(a+i,y,1,1,palette[9]);
  }
  const water=ctx.createLinearGradient(0,horizon,0,224);
  water.addColorStop(0,palette[12]); water.addColorStop(.23,palette[11]); water.addColorStop(.66,palette[10]); water.addColorStop(1,"#101b38");
  box(0,horizon,w,82,water);
  for(let i=0;i<w*1.6;i++){
    const x=floor(rnd()*w),y=horizon+floor(rnd()*78);
    ctx.globalAlpha=.12+rnd()*.35;
    const s=abs(x-sun)<(y-132)*.24+rnd()*6;
    box(x,y,1+floor(rnd()*8),1,s ? palette[5] : rnd()<.4 ? palette[12] : palette[10]);
  }
  ctx.globalAlpha=1;
}

function landscape(ctx,w,card,sky) {
  const {box,line,oval,taper,glow}=tools(ctx), rnd=random(94);
  const X=round(w*.5), L=round(w*.16), R=round(w*.84), lamp=LAMPS[card.lamp][1];
  const night=sky==="night", snow=night?"#bcd0df":cream, shade=night?"#63749a":"#ae8daa";
  const leftLand=167,rightLand=173,land=158;
  const anchors = [[L,105],[X,77],[R,108]];
  function pineTree(x,y,h,color) {
    box(x-1,y-h,2,h,color);
    for(let j=0;j<4;j++) taper(x,y-h+j*h*.15,0,round(h*(.11+j*.024)),round(h*.32),color);
  }
  function island(x,y,r) {
    oval(x,y+13,r+7,4,ink);
    oval(x,y+15,r,1,"#495586");
    for(let i=0;i<r;i++){
      const dx=floor((rnd()*2-1)*r),h=round((1-abs(dx)/r)*11+rnd()*4);
      const base=y+14-h;
      box(x+dx-4,base,8,h+1,ink);
      box(x+dx-4,base,4,round(h*.65),rnd()>.53?"#4d4369":"#353157");
      box(x+dx-4,base,5,1,"#8b5972");
    }
    taper(x,y,r*.66,r-6,7,shadow);
    box(x-r*.62,y,r*1.24,2,"#41736a");box(x-r*.58,y,r*1.16,1,"#85a770");
    for(let i=0;i<8;i++){
      const u=round(x+(i-4)*r*.21);
      if (abs(x-u)>r*.39) pineTree(u,y+1,round(11+rnd()*24),i%2?ink:pine);
    }
  }
  function cabin(x,y,rooftop,wall) {
    box(x-9,y-14,19,14,ink); box(x-8,y-12,16,12,wall);box(x+4,y-12,4,12,shade);
    box(x+4,y-19,3,6,ink);taper(x,y-21,1,11,9,ink);taper(x,y-20,0,9,7,rooftop);
    box(x-9,y-14,18,1,rooftop);box(x-2,y-7,5,7,ink);box(x-1,y-6,3,6,rust);
    for (const dx of [-6,4]) {
      box(x+dx-1,y-9,4,6,ink);box(x+dx,y-8,2,3,gold);
    }
  }
  function rail(x,y,r) {
    box(x-r,y,r*2+1,2,ink);
    for(let j=-r;j<=r;j+=4) box(x+j,y,1,7,ink);
    box(x-r-1,y+6,2*r+3,3,ink);box(x-r,y+6,2*r+1,1,shade);
  }
  island(L,leftLand,Math.min(60,w*.138));
  island(R,rightLand,Math.min(64,w*.135));
  island(X,land,Math.min(69,w*.145));
  function mast(x,y,h) {
    for (const side of [-1,1]) line(x,y,x+side*7,y+h,ink,2);
    for(let j=0;j<5;j++) line(x+(j%2?-1:1)*j*1.4,y+h*j/5,x+(j%2?1:-1)*(j+1)*1.4,y+h*(j+1)/5,j%2?red:snow,2);
    box(x,y-8,1,13,ink); box(x-5,y+4,11,1,ink); box(x-4,y,9,1,ink);
  }
  // Shortwave house on the western headland.
  mast(L,113,32);
  cabin(L-17,leftLand,red,cream);
  box(L-11,134,28,leftLand-134,ink);box(L-10,135,26,31,snow);box(L+9,136,7,30,"#7d8ba4");
  box(L-13,133,32,3,ink);box(L-12,133,30,1,teal);
  box(L-8,138,21,10,ink);box(L-6,140,17,6,"#803852");
  for(let i=0;i<5;i++) box(L-5+i*3,143-abs(i-2),2,1+abs(i-2),cream);
  for(let dx=-8;dx<13;dx+=5) { box(L+dx,151,4,9,ink); box(L+dx+1,152,2,6,gold); }
  box(L-3,156,6,11,ink);
  // Office, turbine shed and a rooftop water tank on the east shore.
  cabin(R+16,rightLand,teal,snow);
  box(R,108,1,22,ink);box(R-16,124,26,49,ink);box(R-14,125,22,47,"#7bc4cf");
  box(R+4,125,5,47,"#506c9e");box(R-12,119,18,6,ink);box(R-10,120,14,4,"#b0ebdd");
  box(R-17,124,28,2,ink);
  for(let row=0;row<5;row++) for(let i=0;i<4;i++) {
    box(R-12+i*5,128+row*8,4,6,shadow);box(R-11+i*5,129+row*8,2,4,rnd()>.37?gold:"#8ad5e0");
  }
  box(R-6,166,7,7,ink);box(R-15,163,24,2,ink);box(R-14,163,23,1,snow);
  // Keeper's island, the central tower and the message pennant.
  if (w>=385) cabin(X-25,land,red,snow);
  const y=78;
  switch(card.design) {
    case 0:
      for(let j=0;j<61;j++) {
        const r=round(6+j*.135), stripe=(j>=11 && j<22)||(j>=35 && j<47);
        box(X-r-1,97+j,2*r+3,1,ink);box(X-r,97+j,2*r+1,1,stripe?red:snow);
        box(X+round(r*.35),97+j,round(r*.65)+1,1,stripe?rust:shade);
        box(X-r+1,97+j,1,1,stripe?"#ffb579":"#fff5cc");
      }
      for(let i=0;i<2;i++) {box(X-3,101+i*24,5,7,ink);box(X-2,102+i*24,2,4,lamp);}
      box(X-5,146,8,12,ink);box(X-3,148,4,10,rust);box(X-1,153,1,1,gold);
      box(X-11,95,23,5,ink);rail(X,87,12);break;
    case 1:
      mast(X,85,74);
      for(const side of [-1,1]) {
        line(X,88,X+side*28,157,ink);
        for(let i=0;i<3;i++){ box(X-9,102+i*12,19,2,ink);box(X-6,102+i*12,13,1,snow); }
      }
      cabin(X,land,rust,snow);break;
    case 2:
      box(X-15,108,31,50,ink);box(X-13,110,27,48,snow);box(X+7,110,7,48,shade);
      oval(X,106,19,20,ink);oval(X,107,17,19,teal);oval(X+3,109,13,19,"#337196");
      box(X-19,106,39,11,ink);box(X-18,107,37,6,teal);rail(X,111,20);
      line(X-8,104,X+13,90,ink,6);line(X-9,104,X+12,90,shade,3);
      for(let i=-1;i<=1;i++){ box(X+i*8-2,125,5,15,ink); box(X+i*8-1,127,3,9,lamp); }
      box(X-4,145,9,13,ink);break;
    case 3:
      taper(X,103,7,17,55,ink);taper(X,103,5,15,55,snow);
      taper(X,90,1,14,19,ink);taper(X,92,1,11,14,red);
      box(X-4,144,8,14,ink);box(X-2,146,4,12,rust);rail(X,131,16);break;
  }
  box(X-1,52,2,22,ink);box(X-1,51,2,2,lamp);
  box(X-9,y-8,19,18,ink);box(X-7,y-6,15,14,rust);box(X-6,y-5,13,12,lamp);
  box(X-4,y-3,9,8,cream);
  for (const i of [-5,4]) box(X+i,y-5,1,12,shadow);
  taper(X,60,0,11,11,ink); taper(X,62,0,8,7,red);
  box(X-11,70,23,2,ink);box(X-11,69,23,1,"#ff9670");box(X-10,85,21,3,ink);
  box(X-10,85,21,1,snow);
  // A personal 8×8 flag is always data, never a remote picture.
  const flagX=X+20;
  box(flagX,117,2,41,ink);box(flagX-1,115,4,2,gold);
  box(flagX+2,118,20,20,ink);
  for(let j=0;j<8;j++) {
    const bits=parseInt(card.flag.slice(2*j,2*j+2),16);
    for(let i=0;i<8;i++) if(bits & 128>>i) box(flagX+4+i*2,120+j*2,2,2,lamp);
  }
  for(const [x,y] of anchors.slice(0,1).concat(anchors.slice(2))) { glow(x,y,9,red); box(x-1,y-1,3,3,red); }
  for(const [x,y] of [[L,leftLand],[X,land],[R,rightLand]]) {
    box(x-13,y+10,26,2,ink);box(x-13,y+10,26,1,"#906075");
    for (let u=-11;u<=11;u+=11) box(x+u,y+9,2,10,ink);
  }
  return anchors;
}

function animate(ctx,w,anchors,t,sky,card,event) {
  const {box,line,glow,oval} = tools(ctx), rnd=random(3);
  const X=anchors[1][0], lamp=LAMPS[card.lamp][1];
  // Cold water with a warm path under the sun.
  for (let i=0;i<w*.3;i++) {
    const x=rnd()*w,y=176+rnd()*47;
    ctx.globalAlpha=.13+.13*sin(t*1.9+x);
    box(x+4*sin(t+y),y,2+floor(rnd()*6),1,skies[sky][5]);
  }
  ctx.globalAlpha=1;
  if (card.design===3) {
    for(let i=0;i<4;i++) {
      const a=t*.52+i*Math.PI*.5+.46, x=cos(a), y=sin(a);
      line(X,112,X+x*23,112+y*23,ink,2);
      for(let j=1;j<=4;j++) line(X+x*8+y*j,112+y*8-x*j,X+x*23+y*j,112+y*23-x*j,j===4?ink:cream);
    }
    oval(X,112,3,3,ink);oval(X,112,1,1,red);
  }
  const pulse = event?.index ?? -1;
  const beam=cos(t*.48+.25), side=beam>0?1:-1;
  const far=X+beam*w*.59;
  const gradient=ctx.createLinearGradient(X,77,far+side,83);
  gradient.addColorStop(0,lamp+"88"); gradient.addColorStop(1,lamp+"00");
  ctx.fillStyle=gradient;
  ctx.beginPath();ctx.moveTo(X+side*6,74);ctx.lineTo(far,62+sin(t*.48)*16);
  ctx.lineTo(far,98+sin(t*.48)*16);ctx.lineTo(X+side*6,81);ctx.fill();
  glow(X,78,24+sin(t*1.5)*3,lamp,.75);
  for(const [i,[x,y]] of anchors.entries()){
    if(i!==1 && sin(t*2.3+i*2)>.32) {glow(x,y,10,"#ff8b52");box(x-1,y-1,3,3,cream);}
    if(pulse===i) {
      const color=[cream,lamp,"#92f6d1"][i];
      glow(x,y,45,color,.71); box(x-2,y-2,5,5,cream);
      for(let j=0;j<2;j++) {
        ctx.strokeStyle=color; ctx.lineWidth=1; ctx.globalAlpha=Math.max(0,1-event.fraction);
        ctx.beginPath();ctx.arc(x,y,10+12*j+event.fraction*21,0,Math.PI*2);ctx.stroke();
      }
      ctx.globalAlpha=1;
    }
  }
  // Gulls, a tiny passenger ferry, harbor reflections and the foreground jetty.
  for(let i=0;i<3;i++) {
    const x=round(w*.25+sin(t*.19)*21)+i*10,y=round(75+sin(t*.73+i)*3)-i*5;
    const flap=round(1+sin(t*4+i));
    line(x-3,y-flap,x,y,ink);line(x,y,x+3,y-flap,ink);
  }
  const fx=round(((t*6+w*.285)%(w+40))-20),fy=round(197+sin(t*2)*.7);
  for(let i=0;i<5;i++)box(fx-20-rnd()*15+sin(t*2+i)*2,fy+4+i,4+i*2,1,"#607da0");
  box(fx-12,fy-3,19,5,snowColor());
  box(fx-5,fy-8,9,5,cream);box(fx-6,fy-9,11,2,red);box(fx,fy-13,1,4,ink);
  box(fx,fy-14,1,1,gold);box(fx-3,fy-6,5,2,pine);
  for(let i=-10;i<6;i+=4) box(fx+i,fy-2,2,2,gold);
  box(fx-15,fy+1,30,2,ink);box(fx-13,fy+3,26,2,red);box(fx-11,fy+5,22,1,ink);
  box(fx-16,fy+6,28,1,"#7184a6");
  function snowColor(){ return sky==="night" ? "#4f6882" : "#b1aec2"; }
  for(const side of [0,1]) {
    const x=side?w-1:0, dir=side?-1:1;
    for(let i=0;i<45;i++) box(x+dir*i,207+floor(i*.29)+round(rnd()*6),1,20,ink);
    for(const u of [7,18,29]) {
      box(x+dir*u-1,201+u*.38,3,17,ink);box(x+dir*u-1,201+u*.38,3,1,"#aa6871");
    }
    line(x,204,x+dir*28,214,ink);
  }
}

// No background sound. Each click plays one finite phrase on a soft bell.
const modes = [261.63,293.66,329.63,392,440];
let audio;
function chime(ac, time, freq) {
  for (const [factor,level,tail] of [[1,.075,1.25],[2.003,.018,.87],[3.01,.008,.45]]) {
    const oscillator=ac.createOscillator(), amp=ac.createGain();
    oscillator.frequency.value=freq*factor;
    amp.gain.setValueAtTime(.0001,time);
    amp.gain.exponentialRampToValueAtTime(level,time+.018);
    amp.gain.exponentialRampToValueAtTime(.0001,time+tail);
    oscillator.connect(amp);amp.connect(ac.destination);
    oscillator.start(time);oscillator.stop(time+tail+.02);
    oscillator.onended=()=>{oscillator.disconnect();amp.disconnect();};
  }
}

export function harbor(canvas) {
  const bg=document.createElement("canvas"), buffer=bg.getContext("2d",{alpha:false});
  const ctx=canvas.getContext("2d",{alpha:false}), motion=matchMedia("(prefers-reduced-motion: reduce)");
  let card=NEW, sky="sunset", anchors=[], width=0, playing=null, hold=false, visible=true;
  let frame, last=0, elapsed=0, resizeFrame=0, dirty=true;
  function draw(now=performance.now(), force=false) {
    clearTimeout(frame);
    const paused=motion.matches || hold;
    if (!visible || document.hidden || !width) return;
    if (!paused) elapsed+=Math.min(125,Math.max(0,now-last));
    last=now;
    let event;
    if(playing) {
      const u=(now-playing.time)/280;
      if (u>playing.steps.length+.3) playing=null;
      else if(u>=0 && !paused && playing.steps[floor(u)]?.tone) {
        event={index:playing.steps[floor(u)].index,fraction:u%1};
      }
    }
    if(!paused || force) {
      ctx.drawImage(bg,0,0);
      animate(ctx,width,anchors,elapsed/1000,sky,card,event);
    }
    if(!paused || playing) frame=setTimeout(()=>draw(),82);
  }
  function paint() {
    const available=canvas.getBoundingClientRect().width;
    if (!available) return;
    const desired=Math.max(302,Math.min(720,round(available/1.77)));
    if (width===desired && !dirty) return;
    dirty=false;
    if (width!==desired) {
      width=desired;
      bg.width=canvas.width=width;bg.height=canvas.height=224;
    }
    backdrop(buffer,width,sky);
    anchors=landscape(buffer,width,card,sky);
    draw(performance.now(),true);
  }
  const redraw=()=>draw(performance.now(),true);
  // Updating the backing size also changes the intrinsic height. Defer that
  // write to the next frame, outside WebKit's resize notification cycle.
  new ResizeObserver(()=>{
    if (!resizeFrame) resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;paint();});
  }).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw();}).observe(canvas);
  motion.addEventListener("change",redraw);
  document.addEventListener("visibilitychange",redraw);
  paint();
  return {
    update(next,weather) {
      const changed=next.design!==card.design || next.lamp!==card.lamp || next.flag!==card.flag || weather!==sky;
      card=next;sky=weather;
      if (changed) {dirty=true;paint();}
    },
    pause(value) {hold=value;redraw();},
    async play(chorus=false) {
      const Audio=window.AudioContext || window.webkitAudioContext;
      if(!Audio) throw Error("This browser can’t play the bells.");
      audio ??= new Audio();
      if(audio.state!=="running") await audio.resume();
      if(audio.state!=="running") throw Error("Allow sound here to hear the call.");
      const steps=[...card.call].map(n=>({index:1,tone:Number(n)}));
      if(chorus) {
        // The west and east headlands answer the visitor’s exact call in harmony.
        for (const index of [0,2]) for (const n of card.call) steps.push({index,tone:Number(n)});
      }
      const time=audio.currentTime+.04;
      steps.forEach(({tone,index},i)=>{
        if (tone) chime(audio,time+i*.28,modes[tone-1]*[.75,1,1.5][index]);
      });
      playing={time:performance.now()+40,steps};redraw();
      return steps.length*280+600;
    },
  };
}

/** A quiet frame for printing. Don't include the session UI or third-party art. */
export function printView(card, sky) {
  const paper=document.createElement("canvas");
  paper.width=720;paper.height=224;
  const ctx=paper.getContext("2d",{alpha:false});
  backdrop(ctx,720,sky);
  const anchors=landscape(ctx,720,card,sky);
  animate(ctx,720,anchors,0,sky,card);
  return paper;
}
