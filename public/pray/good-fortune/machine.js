/* Good Fortune. The hash is a public reading number. No names, accounts or saved state. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const body = document.body, motion = matchMedia('(prefers-reduced-motion: reduce)');
  const signs = ['Sun','Heart','Moon','Dove','Star','Rose','Bell','Butterfly','Wave'];
  // Keep these indexes stable. Every reading has its own constellation.
  const rows = ['342','707','351','000','526','614','282','356','843',
    '757','153','467','883','061','505','313','838','575','728',
    '666','353','466','317','602','888','333','454','260','657',
    '515','020','705','646','111','777','242'].map(line => [...line].map(Number));
  const sheet = $('sheet'), machine = $('machine'), arm = document.querySelector('.arm');
  const reels = Array.from(document.querySelectorAll('.wheel canvas'), c => c.getContext('2d'));
  const random = max => Math.floor(Math.random()*max);
  let interrupted = false, mute = false, current = -1, busy = false, visible = [0,1,2], bag = [], endSong;
  function sound(action, value) {
    try { window.FortuneSound?.[action](value); } catch { /* Silence never blocks the reading. */ }
  }
  function next() {
    if (!bag.length) {
      bag = rows.map((_,i) => i);
      for (let i = bag.length-1; i>0; --i) {
        const j = random(i+1);
        [bag[i],bag[j]] = [bag[j],bag[i]];
      }
      if (bag.at(-1) === current) [bag[0],bag[bag.length-1]] = [bag.at(-1),bag[0]];
    }
    if (bag.at(-1) === current && bag.length>1) bag.unshift(bag.pop());
    return bag.pop();
  }
  function drawSign(ctx,id,x,y,w,h) {
    if (!sheet.naturalWidth) {
      ctx.fillStyle='#693708'; ctx.font='italic '+(w*.32)+'px Georgia';
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(signs[id],x+w/2,y+h/2,w); return;
    }
    const cell = sheet.naturalWidth / 3;
    ctx.drawImage(sheet,(id%3)*cell+1,Math.floor(id/3)*cell+1,cell-2,cell-2,x,y,w,h);
  }
  function drawReel(ctx,id,route,at=0) {
    const {width:w,height:h} = ctx.canvas;
    ctx.clearRect(0,0,w,h);
    const size = Math.min(w*.855,h*.78);
    if (!route) return drawSign(ctx,id,(w-size)/2,(h-size)/2,size,size);
    // The wheel surface foreshortens at its upper and lower edges.
    const first = Math.floor(at);
    for(let n=first-1;n<=first+2;n++) {
      if (n<0 || n>=route.length) continue;
      const d = at-n;
      if (Math.abs(d)>1.14) continue;
      const height = size*Math.cos(d*.96);
      const cy = h*.5+h*.91*Math.sin(d*1.11);
      drawSign(ctx,route[n],(w-size)/2,cy-height/2,size,height);
    }
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio||1,3);
    reels.forEach((ctx,i) => {
      const c=ctx.canvas;
      c.width=Math.max(1,Math.round(c.clientWidth*dpr));
      c.height=Math.max(1,Math.round(c.clientHeight*dpr));
      ctx.imageSmoothingQuality='high';
      drawReel(ctx,visible[i]);
    });
  }
  if(window.ResizeObserver) new ResizeObserver(resize).observe(machine);
  else window.addEventListener('resize',resize);
  // A chase across the individual bulbs in the painted frame.
  [[13.13,[216,289,363,437,511,586,662,1322,1397,1472,1546,1620,1693,1766]],
   [86.28,[215,289,363,437,511,586,662,737,813,889,1094,1170,1246,1322,1397,1472,1546,1620,1693,1766]]]
  .forEach(([y,list],row) => list.forEach((x,i) => {
    const bulb = document.createElement('i');
    bulb.className='light';bulb.style.left=(x/19.83-1.85)+'%';
    bulb.style.top=y-3.7+'%';
    bulb.style.animationDelay=(-(row ? i : list.length-i)*.058)+'s';
    $('case').append(bulb);
  }));
  // Small distant stars and a shower of warm light when the chord resolves.
  const field=$('stars'), sky=field.getContext('2d');
  const dust=Array.from({length:67},(_,i)=>[Math.random(),Math.random(),Math.random()*7,i%9===0 ? 3+Math.random()*3 : .45+Math.random()]);
  let sparks=[], last=0, raf=0;
  function star(x,y,r,alpha) {
    sky.globalAlpha=Math.min(1,Math.max(0,alpha));sky.fillStyle='#ffe5a8';
    sky.beginPath();
    if(r<1.8) sky.arc(x,y,r,0,Math.PI*2);
    else {
      sky.moveTo(x,y-r*1.5);
      for(const [sx,sy] of [[.16,-.18],[1,0],[.16,.18],[0,1.5],[-.16,.18],[-1,0],[-.16,-.18]])
        sky.lineTo(x+sx*r,y+sy*r);
    }
    sky.fill();
  }
  function frame(t) {
    if(!window.PrayQuiet.active || motion.matches) { raf=0;return; }
    raf=requestAnimationFrame(frame);
    if(t-last<(sparks.length?16:40))return;
    last=t;
    const w=field.clientWidth,h=field.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
    if(field.width!==Math.round(w*dpr)||field.height!==Math.round(h*dpr)){
      field.width=Math.round(w*dpr);field.height=Math.round(h*dpr);
      sky.scale(dpr,dpr);
    }
    sky.clearRect(0,0,w,h);
    for(const [x,y,p,r] of dust)star(x*w,y*h*.86+5*Math.cos(.00042*t+p),r,.48+.39*Math.sin(t*.0015+p*6));
    sparks=sparks.filter(pt=>{
      const u=(t-pt.t)/pt.life;
      if(u>=1)return false;
      const f=1-(1-u)**3;
      star(pt.x+pt.vx*f,pt.y-pt.vy*f+u*u*100,pt.r*(1-u*.7),(1-u)*(.75+.25*Math.cos(u*21)));
      return true;
    });
  }
  function wake() {
    if (motion.matches) sky.clearRect(0,0,field.width,field.height);
    else if (!raf && window.PrayQuiet.active) raf=requestAnimationFrame(frame);
  }
  motion.addEventListener?.('change',wake);
  document.addEventListener('pray:visibility',()=>{
    if (!window.PrayQuiet.active) {interrupted = true;sound('finish');body.classList.remove('sounding');}
    else wake();
  });
  wake();
  function burst() {
    if(motion.matches)return;
    const box=machine.getBoundingClientRect();
    for(let i=0;i<86;i++){
      const a=Math.random()*Math.PI*2, v=box.width*(.31+Math.random()*.54);
      sparks.push({x:box.left+box.width*.5,y:box.top+box.height*.5,
        vx:v*Math.cos(a),vy:v*Math.sin(a)*.68+45,r:random(5)+1,t:performance.now(),life:1700+random(1800)});
    }
  }
  function transition(reading) {
    const before=machine.getBoundingClientRect();
    body.classList.toggle('read',reading);
    $('guide').hidden=reading;
    $('blessing').hidden=!reading;
    document.querySelector('.tools').hidden=!reading;
    $('spin').querySelector('span').textContent=reading?'Spin again':busy?'Spinning…':'Spin for a prayer';
    const after=machine.getBoundingClientRect();
    if(!motion.matches && machine.animate && before.width!==after.width) {
      const x=before.x-after.x+(before.width-after.width)/2;
      const y=before.y-after.y+(before.height-after.height)/2;
      machine.animate([{transform:'translate('+x+'px,'+y+'px) scale('+before.width/after.width+')'},{transform:'none'}],
        {duration:630,easing:'cubic-bezier(.2,.7,.17,1)'});
      if(reading)$('blessing').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],
        {duration:650,delay:140,easing:'ease-out',fill:'backwards'});
    }
    resize();
  }
  function setBusy(value) {
    busy=value;body.classList.toggle('spinning',value);
    for(const id of ['spin','lever']) {
      $(id).setAttribute('aria-disabled',String(value));
      $(id).disabled=false;
    }
  }
  function reveal(id,played) {
    current=id;visible=rows[id];const data=window.Fortunes[id];
    $('title').textContent=data.title;
    $('prayer').textContent=data.prayer;
    $('gesture').textContent=data.gesture;
    if(played && !interrupted) {sound('bloom');burst();}
    setBusy(false);transition(true);
    $('case').setAttribute('aria-hidden','false');
    $('case').setAttribute('role','img');
    $('case').setAttribute('aria-label',visible.map(i=>signs[i]).join(', '));
    if(played)try {history.replaceState(null,'','#prayer-'+(id+1));}catch{}
  }
  function spin() {
    if(busy)return;
    interrupted=false;
    setBusy(true);
    sound('start');sound('spin');
    body.classList.add('sounding');
    clearTimeout(endSong);
    endSong=setTimeout(()=>body.classList.remove('sounding'),11900);
    $('copy').hidden=true;$('status').textContent='';
    $('case').setAttribute('aria-hidden','true');
    $('guide').textContent='Breathe in slowly…';
    transition(false);
    const id=next(),target=rows[id];
    const routes=target.map((end,i)=>{
      const route=[visible[i]];
      while(route.length<19+6*i)route.push((route.at(-1)+1+random(8))%9);
      if(route.at(-1)===end)route.pop();
      route.push(end);return route;
    });
    const landed=[false,false,false], start=performance.now();
    let exhale=false;
    function run(now) {
      const elapsed=Math.max(0,now-start);
      if(!exhale&&elapsed>1740){$('guide').textContent='…and let it go.';exhale=true;}
      reels.forEach((ctx,i)=>{
        if(landed[i])return;
        const delay=i*56, duration=2400+i*700-delay;
        const t=Math.max(0,(elapsed-delay)/duration);
        if(t>=1) {
          landed[i]=true;visible=visible.slice();visible[i]=target[i];
          drawReel(ctx,target[i]);
          if(!interrupted && elapsed<4200)sound('land',i);
          if(!motion.matches) {
            ctx.canvas.animate?.([{transform:'translateY(-2%)'},{transform:'translateY(2.7%)'},{transform:'none'}],{duration:175,easing:'ease-out'});
            ctx.canvas.parentNode.animate?.([{filter:'brightness(1.3)'},{filter:'none'}],{duration:430});
          }
        } else if(!motion.matches) {
          // Integrate a short acceleration, a coast and a long deceleration.
          const p=t<.15 ? t*t/.3 : t<.55 ? t-.075 : .7-(1-t)**2/.9;
          drawReel(ctx,0,routes[i],p/.7*(routes[i].length-1));
        }
      });
      if(elapsed<4000)requestAnimationFrame(run);
      else reveal(id,true);
    }
    requestAnimationFrame(run);
  }
  $('spin').onclick=spin;
  // Tap the handle, or pull down to cock it. Keyboard activation uses click.
  const lever=$('lever');
  let drag=null;
  lever.onpointerdown=e=>{
    if(lever.disabled||busy||!e.isPrimary||e.button!==0)return;
    drag=e.clientY;lever.setPointerCapture(e.pointerId);
  };
  lever.onpointermove=e=>{
    if(drag===null||!e.isPrimary)return;
    const pull=Math.min(1,Math.max(0,(e.clientY-drag)/(lever.clientHeight*.38)));
    if(!motion.matches)arm.style.transform='translateY('+(pull*64)+'%) rotate('+(3+pull*6)+'deg)';
  };
  lever.onpointercancel=()=>{arm.style.transform='';drag=null;};
  lever.onpointerup=e=>{
    if(drag===null||!e.isPrimary)return;
    const pulled=e.clientY-drag>12;
    lever.onpointercancel();
    if(pulled) {
      spin();
      for(const a of arm.getAnimations?.() || []) a.currentTime=290;
    }
  };
  lever.onclick=spin;
  $('sound').onclick=()=>{
    mute=!mute;sound('mute',mute);
    if(!mute){sound('start');sound('tap');}
    $('sound').setAttribute('aria-pressed',String(!mute));
    $('soundLabel').textContent=mute?'Sound off':'Sound on';
  };
  if(!window.AudioContext&&!window.webkitAudioContext)$('sound').hidden=true;
  function openLink() {
    if(busy)return;
    const match=location.hash.match(/^#prayer-([1-9]\d?)$/);
    const id=match ? Number(match[1])-1 : -1;
    if(rows[id])reveal(id,false);
    else {setBusy(false);resize();}
  }
  window.addEventListener('hashchange',openLink);
  if(sheet.complete)openLink();
  else { sheet.onload=openLink;sheet.onerror=openLink; }
  const linkFor=id=>'https://pointcast.xyz/pray/good-fortune/#prayer-'+(id+1);
  $('share').onclick=async()=>{
    const id=current, data=window.Fortunes[id], url=linkFor(id);
    $('status').textContent='';$('copy').hidden=true;
    if(navigator.share) {
      try { await navigator.share({title:'Good Fortune · '+data.title,text:data.prayer,url}); return; }
      catch(e){if(e.name==='AbortError')return;}
    }
    try {await navigator.clipboard.writeText(data.prayer+'\n'+url);$('status').textContent='Prayer and link copied.';}
    catch {
      $('status').textContent='Copy this link to share the prayer.';
      $('copy').hidden=false;$('copy').value=url;$('copy').select();
    }
  };
  $('save').onclick=async()=>{
    const id=current, data=window.Fortunes[id];
    $('status').textContent='';
    try {
      await document.fonts.ready;
      const card=document.createElement('canvas');card.width=1080;card.height=1440;
      const ctx=card.getContext('2d');
      ctx.fillStyle='#061330';ctx.fillRect(0,0,1080,1440);
      if($('sky').naturalWidth)ctx.drawImage($('sky'),0,0,1080,1440);
      const shade=ctx.createLinearGradient(0,0,0,1440);
      shade.addColorStop(0,'#030c2300');shade.addColorStop(.7,'#071735af');shade.addColorStop(1,'#060d2391');
      ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1440);
      ctx.strokeStyle='#ffe1a9cc';ctx.lineWidth=2;ctx.strokeRect(40,40,1000,1360);
      ctx.strokeStyle='#ffe1a966';ctx.strokeRect(50,50,980,1340);
      ctx.textAlign='center';ctx.fillStyle='#ffde9a';
      ctx.font='26px Arial';ctx.fillText('P O I N T C A S T    ✦    P R A Y',540,158);
      ctx.font='italic 132px Cormorant, Georgia';ctx.fillStyle='#fff2d6';
      ctx.fillText('Good Fortune',540,336);
      rows[id].forEach((symbol,i)=>{
        ctx.save();ctx.translate(290+i*250,535);
        ctx.beginPath(); ctx.arc(0,0,106,0,Math.PI*2); ctx.fill();
        ctx.lineWidth=6;ctx.strokeStyle='#ffc36d';ctx.stroke();ctx.clip();
        ctx.globalCompositeOperation='multiply';drawSign(ctx,symbol,-88,-88,176,176);
        ctx.restore();
      });
      ctx.font='38px Arial'; ctx.fillStyle='#ffdf9b';
      ctx.fillText('✦   '+data.title.toUpperCase().split('').join(' ')+'   ✦',540,790);
      ctx.fillStyle='#fff4df';ctx.font='68px Cormorant, Georgia';
      const lines=[''];
      for(const word of data.prayer.split(' ')){
        const line=(lines.at(-1)+' '+word).trim();
        if(ctx.measureText(line).width>840)lines.push(word);
        else lines[lines.length-1]=line;
      }
      lines.forEach((line,i)=>ctx.fillText(line,540,1020+(i-(lines.length-1)/2)*79));
      ctx.fillStyle='#ffedc7';ctx.font='27px Arial';
      ctx.fillText('pointcast.xyz/pray/good-fortune',540,1326);
      const blob=await new Promise(r=>card.toBlob(r,'image/png'));
      if(!blob)throw Error();
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);
      a.download='Good-Fortune-'+data.title.replaceAll(' ','-')+'.png';
      body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    } catch { $('status').textContent='Couldn’t save the card. You can still share the prayer.'; }
  };
})();
