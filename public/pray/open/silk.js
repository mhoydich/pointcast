/* Open · a moving calyx, seen through the fibres of each membrane. */
(function(scope){
  "use strict";
  const {sin,cos,pow,PI,abs,min,max,exp,sqrt}=Math,TAU=2*PI;
  function ease(a,b,n){const u=min(1,max(0,(n-a)/(b-a)));return u*u*(3-2*u)}
  function mix(a,b,t){return a+(b-a)*t}
  let seed=15285;
  function rand(){return ((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
  const fires=Array.from({length:192},()=>[rand(),rand(),rand(),rand(),rand()]);
  const waves=Array.from({length:94},()=>[rand(),rand(),rand(),rand()]);
  const colors=['#ffa765','#ffd895','#ff8580','#ffb888','#ff8d9d','#ffdc90','#ff837d'];
  function glow(c,x,y,r,rgb,a){
    if(a<.002||r<.001)return;
    let shade=c.createRadialGradient(x,y,0,x,y,r);
    shade.addColorStop(0,'rgba('+rgb+',1)');
    shade.addColorStop(.21,'rgba('+rgb+',.57)');
    shade.addColorStop(.54,'rgba('+rgb+',.19)');
    shade.addColorStop(1,'rgba('+rgb+',0)');
    c.fillStyle=shade;c.globalAlpha=min(1,a);c.fillRect(x-r,y-r,r*2,r*2);
  }
  function silk(c,w,h,time,seconds,show=0,control={},detail=1) {
    const touch=control.strength||0,dx=control.x||0,dy=control.y||0;
    const music=(control.energy??.45)-.45;
    const tide=sin(time*PI/3-.95),rise=(tide+1)/2;
    // Surface normals fan out over five phrases in the composition.
    const petal=mix(.10+.24*ease(8,33,seconds)+.22*ease(33,56,seconds)+.43*ease(54,86,seconds)-.20*ease(104,120,seconds),.63,show);
    const spread=petal+.038*tide+.10*touch;
    const big=ease(53,85,seconds)*(1-ease(104,120,seconds));
    const wide=w/h>1.12, u=min(w*.49,h*(wide?.257:.237));
    const sunset=h*.624;
    const cx=w*.5+dx*u*.17,cy=h*(.38-.035*spread)+u*(.048*cos(time*.42)+.11*dy);
    const scale=u*(.84+.08*rise+.05*touch+.035*big+.021*music);
    c.save();
    c.globalCompositeOperation='lighter';
    glow(c,w*.5,sunset,u*1.93,'250,84,59',.13+.20*big);
    glow(c,cx,cy,u*1.64,'218,69,98',.18+.11*rise+.22*big);
    glow(c,cx,cy,u*.97,'240,111,48',.28+.12*big+.12*music);
    // Light breaks along the ripples of the water.
    for (const [a,b,d,f] of waves){
      const glide=time*.62+d*21, shift=(a-.5)*u*(.24+b);
      const x=w*.5+shift+u*.018*cos(glide),y=sunset+h*.276*b*b;
      c.fillStyle=d>.32?'#ffb268':'#ffd7bb';
      c.globalAlpha=(.07+.45*pow(.5+.5*sin(glide+3*f+3*b),5))*(1-b)*(1-.75*abs(2*a-1));
      c.fillRect(x,y,(.009+.062*f)*u,max(.5,u*(.0019+.003*d)));
    }
    c.save();
    c.translate(cx,cy); c.scale(scale,scale);
    // A stream between the horizon and the seed.
    const rootY=(sunset-cy)/scale,rootX=(w*.5-cx)/scale;
    for(let k=0;k<23;k++){
      let f=(k/22-.5),twist=time*.44+f*2.4;
      c.beginPath();c.moveTo(rootX,rootY);
      c.bezierCurveTo(rootX+.18*sin(twist+1),rootY*.62,.19*cos(twist)*(.79+f)+dx*.35,.59,0,0);
      c.strokeStyle=k%3?'#ffba67':'#fff0cd';c.lineWidth=.0026;
      c.globalAlpha=.078+.06*cos(5*f);c.stroke();
    }
    // An inclined flower on a slow precessing axis. A separate cubic for
    // each strand lets the outer edge fold over the near face of the cloth.
    const turn=.112*time+.57*dx+.30*sin(time*.22);
    const tilt=.46+1.09*spread+.075*cos(time*.27)-.29*dy;
    const ct=cos(tilt),st=sin(tilt);
    const count=detail<.9?18:30;
    c.lineCap='round';
    for(let layer=0;layer<3;layer++){
      const n=[9,7,5][layer];
      const open=spread*(1-.09*layer);
      const bend=.29+open*1.27+(.18-layer*.21);
      for(let j=0;j<n;j++){
        let theta=j*TAU/n+turn*(1-layer*.19)+layer*.56;
        let gust=sin(theta*3+time*.75+layer);
        let curl=bend+.095*gust+.105*sin(time*.45+j*3.9);
        let len=(1.08-.215*layer)*(1+.052*sin(j*3.44+time*.6));
        const rim=sin(curl)*len,lift=cos(curl)*len;
        const breathing=sin(time*.86+j*.84);
        let alpha=(.73-.18*layer)+.07*gust;
        const edge=.43+.18*open+.08*breathing;
        const a=theta-.76-.31*sin(time*.32+j*.82),b=theta+.22+.23*cos(theta+time*.49);

        const skew=dx*.22;
        for(let z=0;z<=count;z++){
          const f=z/count*2-1, side=abs(f), ridge=1-f*f;
          const dw=sin((3.5*f+time*.55)+j*1.84);
          let q=theta+.11*f+.18*dw+.10*sin(f*4+time*.17);
          const r1=(.105+.21*open)*len+.08*ridge;
          const r2=(rim*.70+.39*edge+.07*dw)*(.95+.11*f);
          const outer=rim*(.92+.06*dw+.04*ridge);
          const dy1=lift*.20+(.20+edge*.16)*ridge+.08+.11*dw;
          const dy2=lift*.95+edge*(ridge-.23)+.093*breathing-.09*dw;
          const dy3=lift*(.99+.07*f)+.05*dw+.07*sin(2.6*f+time*.65+j);
          const a1=a+f*.77,a2=b+(.65+.17*open)*f;
          // Project the three control points through the tilted axis.
          const x1=cos(a1)*r1,y1=sin(a1)*st*r1-ct*dy1;
          const x2=cos(a2)*r2+skew,y2=sin(a2)*st*r2-ct*dy2;
          const x3=cos(q)*outer+skew,y3=sin(q)*st*outer-ct*dy3;
          c.beginPath();c.moveTo(.28*x1,.28*y1);
          c.bezierCurveTo(x1,y1,x2,y2,x3,y3);
          c.bezierCurveTo(x3*.78-y3*(.12+.05*f),y3*.76+x3*.12,x1-.08*f,y1+.06*f,.09*x1,.09*y1);
          let edgeLight=(z===0||z===count);
          c.strokeStyle=edgeLight?'#ffe6ad':layer===1?(f>.15?'#ffada4':'#ff704f'):layer===2?'#ffcf65':colors[(j+(f>.5?1:4))%7];
          c.lineWidth=edgeLight?.0033:.0075+.002*ridge;
          c.globalAlpha=(edgeLight?.46:(.066+.052*dw*dw)*(30/count))*alpha;
          c.stroke();
        }
      }
    }
    // A drifting field of pollen. Some seeds lift directly out of the water.
    for(let i=0;i<fires.length;i++){
      let [a,b,f,d,e]=fires[i],x,y,l;
      if(i<44){
        const t=(a+time*(.082+.035*b))%1;
        x=rootX*(1-t)+(.045+.22*t)*sin(t*5+d*8+time*.62);
        y=rootY*(1-t); l=sin(t*PI);
      }else{
        const t=(b+time*(.023+.03*e))%1;
        const dist=.08+t*(1.18+big*.3),az=a*TAU+.105*time+t*.79+sin(time*.42+d*6)*.24;
        x=cos(az)*dist;y=sin(az)*dist-.14*t;
        l=sin(t*PI);
      }
      const a1=l*(.20+music*.22+.69*pow((sin(time*(1.25+f)+a*51)+1)/2,2));
      const r=.002+.006*f*f;
      c.fillStyle=i%4?'#ffe3a1':'#fffef4';c.globalAlpha=a1;
      c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
      if(a1>.43&&f>.48)glow(c,x,y,r*6,'255,160,54',a1*.43);
    }
    // The central pearl stays legible at arm's length.
    glow(c,0,0,.52+.12*rise,'255,95,30',.42+touch*.32+.18*music);
    glow(c,0,0,.23+.02*rise,'255,174,60',.85);
    glow(c,0,0,.134,'255,232,166',.95);
    c.beginPath();c.arc(0,0,.058+.018*rise+.014*touch,0,TAU);
    c.globalAlpha=.98;c.fillStyle='#fffce0';c.fill();
    c.restore();
    if(touch>.02) {
      const x=w*.5+dx*w*.47,y=h*(.5+dy*.46);
      glow(c,x,y,u*.27,'255,138,82',touch*.69);
      for(let k=0;k<12;k++){
        const phase=k*.41+time;
        c.beginPath(); c.moveTo(x,y);
        c.bezierCurveTo(x+sin(phase)*u*.28,y-u*.35,cx+cos(phase)*u*.3,cy+u*.22,cx,cy);
        c.globalAlpha=touch*(.16+.08*cos(phase));c.strokeStyle='#ffcf83';c.lineWidth=u*.0026;c.stroke();
      }
    }
    c.restore();
  }
  scope.OpenSilk=silk;
})(globalThis);
