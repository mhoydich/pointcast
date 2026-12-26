/* A machine loads one local picture with three bands, in pixels:
   sky 1240 × 620, cabinet 1240 × 620, and five square emblems. */
(() => {
  'use strict';
  const rooms = [
    {"slug":"sea-glass","name":"Sea Glass","win":[143,202,956,300],"ids":[0,2,1],"signs":["Pearl oyster","Seahorse","Wave","Scallop shell","Green bottle"],"guide":"What are you ready to let go of?"},
    {"slug":"rose-garden","name":"Rose Garden","win":[144,189,955,300],"ids":[0,2,3],"signs":["Rose","Gold key","Radiant heart","Monarch","Fountain"],"guide":"Hold someone in your heart."},
    {"slug":"night-train","name":"Night Train","win":[135,195,969,300],"ids":[0,1,3],"signs":["Locomotive","Pocket watch","Suitcase","Lantern","Train ticket"],"guide":"Who do you wish a safe return?"},
    {"slug":"hearth-song","name":"Hearth Song","win":[152,212,937,300],"ids":[0,2,3],"signs":["Candle","Cottage","Campfire","Copper kettle","Bread"],"guide":"Think of a light left on for you."},
    {"slug":"rain-temple","name":"Rain Temple","win":[152,204,937,300],"ids":[0,1,3],"signs":["Lotus","Temple bell","Pagoda","Koi","Maple leaf"],"guide":"Let the rain take one worry."},
    {"slug":"honey-light","name":"Honey Light","win":[146,219,948,300],"ids":[1,0,3],"signs":["Bee","Sunflower","Beehive","Honey jar","Daisy"],"guide":"What made today a little sweeter?"},
    {"slug":"wild-wings","name":"Wild Wings","win":[165,198,911,300],"ids":[0,1,2],"signs":["Macaw","Hummingbird","Toucan","Flamingo","Peacock"],"guide":"Who would you love to see fly?"},
    {"slug":"aurora","name":"Aurora","win":[129,201,982,300],"ids":[0,2,3],"signs":["Snow peaks","Constellation","Snowflake","Compass","Pine"],"guide":"Make a wish under the lights."},
    {"slug":"cloud-nine","name":"Cloud Nine","win":[183,186,873,300],"ids":[0,3,4],"signs":["Balloon","Cloud","Kite","Rainbow","Sun"],"guide":"Let yourself dream a little."},
    {"slug":"paper-moon","name":"Paper Moon","win":[186,199,869,300],"ids":[1,0,2],"signs":["Crescent moon","Paper crane","Paper boat","Gold star","Rabbit"],"guide":"Who is on your mind tonight?"}
  ];
  const $=id=>document.getElementById(id), one=s=>document.querySelector(s);
  const {body}=document, wheels=[...document.querySelectorAll('.wheel')];
  const reels=wheels.map(w=>w.firstElementChild.getContext('2d'));
  const weather=window.makeWeather($('stars')), music=window.CollectionScore;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const buttons=[$('spin'),$('lever'),...wheels], arm=one('.arm');
  const mutedLabel=$('soundLabel'), indexLink=one('.indexLink');
  const strip=document.createElement('canvas');
  strip.width=1240;strip.height=248;
  const cup=rooms.map(()=>[]), last=rooms.map(()=>-1);
  let index=-1, room, sheet, symbols, reading=-1, version=0, anim, muted=false;
  let drag=null, playing=false, interrupted=false, meter=0, scroll=0;
  function audio(key,...args){
    try { music[key](...args); } catch { $('sound').hidden=true; }
  }
  function ring(){
    body.classList.add('sounding');
    clearTimeout(meter);
    meter=setTimeout(()=>body.classList.remove('sounding'),playing?10200:2500);
  }
  function lock(value){
    buttons.forEach(button=>button.disabled=value);
    $('spin').setAttribute('aria-busy',String(playing));
    $('tap').classList.toggle('quiet',value||muted||$('sound').hidden);
  }
  function resetOutput(){
    $('copy').hidden=true;
    $('status').textContent='';
    $('blessing').hidden=one('.tools').hidden=true;
    $('guide').hidden=false;
    body.classList.remove('read');
  }
  function touch(i) {
    wheels[i].classList.remove('hit');
    void wheels[i].offsetWidth;
    wheels[i].classList.add('hit');
    weather.land(i);
  }
  function showNotes(){
    wheels.forEach((w,i)=>w.setAttribute('aria-label','Play '+room.signs[symbols[i]]+' note'));
  }
  function draw(c,ids,offset=0) {
    const {width:w,height:h}=c.canvas, size=Math.min(.87*w,.815*h);
    c.clearRect(0,0,w,h);
    const start=Math.floor(offset);
    for(let j=start-1;j<=start+2;j++){
      if(j<0||j>=ids.length)continue;
      const d=offset-j;
      if(Math.abs(d)>1.12)continue;
      const H=size*Math.cos(d*.98),cy=h*(.5+.91*Math.sin(d*1.11));
      c.drawImage(strip,ids[j]*248+1,1,246,246,(w-size)/2,cy-H/2,size,H);
    }
  }
  function resize(){
    if(!sheet)return;
    const d=Math.min(devicePixelRatio||1,3);
    reels.forEach((c,i)=>{
      const el=c.canvas;
      el.width=Math.max(1,Math.round(el.clientWidth*d));
      el.height=Math.max(1,Math.round(el.clientHeight*d));
      c.imageSmoothingQuality='high';
      draw(c,[symbols[i]]);
    });
  }
  if(window.ResizeObserver)new ResizeObserver(resize).observe($('machine'));
  else window.addEventListener('resize',resize);
  function spinIds(row) {
    // A shared prayer always opens with its original three emblems.
    const [a,b,c]=room.ids, [d,e]=[0,1,2,3,4].filter(i=>!room.ids.includes(i));
    return [[a,b,c],[d,a,e],[c,e,b],[b,d,a],[a,c,d],[e,b,a],[d,e,c],[c,a,b]][row];
  }
  function pick(){
    const bag=cup[index];
    if(!bag.length){
      for(let i=0;i<8;i++)bag.push(i);
      for(let i=7;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]]=[bag[j],bag[i]];
      }
    }
    if(bag.at(-1)===last[index] && bag.length>1)bag.unshift(bag.pop());
    return bag.pop();
  }
  function reveal(id,spun){
    last[index]=reading=id;
    symbols=spinIds(id);
    playing=false;
    const [title,prayer,gesture]=window.CollectionPrayers[index][id];
    $('guide').hidden=true;
    $('title').textContent=title;$('prayer').textContent=prayer;$('gesture').textContent=gesture;
    $('blessing').hidden=one('.tools').hidden=false;
    body.classList.remove('spinning');body.classList.add('read');
    one('#spin span').textContent='Spin again';
    showNotes();lock(false);resize();
    if(spun){
      if(!interrupted){audio('bloom');weather.bloom();}
      try{history.replaceState(null,'','#'+room.slug+'/'+(id+1));}catch{}
    }
  }
  function spin(){
    if(playing||!sheet||index<0)return;
    const id=pick(), targets=spinIds(id);
    playing=true;interrupted=false;
    audio('start');audio('spin',index,id);ring();
    weather.spin();lock(true);resetOutput();
    body.classList.add('spinning');
    $('guide').textContent=room.guide;one('#spin span').textContent='Turning…';
    const tracks=targets.map((target,i)=>{
      const route=[symbols[i]];
      for(let j=0;j<15+i*5;j++)route.push((route.at(-1)+1+Math.floor(Math.random()*3))%5);
      if(route.at(-1)===target)route.pop();
      route.push(target);
      return route;
    });
    const t0=performance.now(), stops=[2400,3100,3800], landed=[false,false,false];
    function tick(t){
      const elapsed=Math.max(0,t-t0);
      for(let i=0;i<3;i++){
        if(landed[i])continue;
        const route=tracks[i],u=Math.min(elapsed/stops[i],1);
        if(u===1){
          landed[i]=true;
          symbols[i]=targets[i];draw(reels[i],[symbols[i]]);
          if(!interrupted){audio('land',i);touch(i);}
        }else if(!motion.matches){
          // Quadratic acceleration, steady speed, then a long coast to the detent.
          const a=.13,b=.47,speed=1/(1-(a+b)/2);
          const pos=u<a?u*u*speed/(2*a):u<1-b?(u-a/2)*speed:1-(1-u)**2*speed/(2*b);
          draw(reels[i],route,(route.length-1)*pos);
        }
      }
      if(elapsed>=4000)reveal(id,true);
      else anim=requestAnimationFrame(tick);
    }
    resize();anim=requestAnimationFrame(tick);
  }
  function route(){
    const prev=index, token=++version;
    const match=location.hash.match(/^#([a-z-]+)(?:\/([1-8]))?$/);
    index=rooms.findIndex(r=>r.slug===match?.[1]);
    const id=match?.[2]?Number(match[2])-1:-1;
    if(prev===-1&&index!==-1)scroll=window.scrollY;
    cancelAnimationFrame(anim);clearTimeout(meter);
    playing=false;sheet=null;drag=null;arm.style.transform='';
    audio('finish');weather.stop();resetOutput();lock(true);
    body.className=index<0?'home':'';
    $('gallery').hidden=index>=0;
    $('stage').hidden=indexLink.hidden=index<0;
    $('retry').hidden=true;
    if(index<0){
      document.title='Good Fortune · Ten prayer machines on PointCast';
      if(prev>=0){
        window.scrollTo(0,scroll);
        one('.gallery').children[prev].focus({preventScroll:true});
      }
      return;
    }
    room=rooms[index];reading=id;symbols=(id<0?room.ids:spinIds(id)).slice();
    document.title=room.name+' · Good Fortune · PointCast';
    $('number').textContent=String(index+1).padStart(2,'0')+' / 10';
    $('next').href='./#'+rooms[(index+1)%rooms.length].slug;
    $('prev').href='./#'+rooms[(index+rooms.length-1)%rooms.length].slug;
    const parts=room.name.split(' '), italic=document.createElement('em');
    italic.textContent=parts.pop();
    $('name').replaceChildren(parts.length?parts[0]+' ':'',italic);
    $('name').focus({preventScroll:true});window.scrollTo(0,0);
    $('guide').textContent=room.guide;
    one('#spin span').textContent='Loading…';
    audio('select',index,Math.max(0,id));showNotes();
    const image=new Image();
    image.alt='';
    image.onload=()=>{
      if(version!==token)return;
      sheet=image;
      const c=strip.getContext('2d');
      c.clearRect(0,0,1240,248);
      c.drawImage(sheet,0,1240,1240,248,0,0,1240,248);
      one('.sky').replaceChildren(sheet);
      one('.cabinet').replaceChildren(sheet.cloneNode());
      const [x,y,w,h]=room.win;
      Object.assign(one('.wheels').style,{
        left:100*(x-3)/1240+'%',top:100*(y-3)/620+'%',
        width:100*(w+6)/1240+'%',height:100*(h+6)/620+'%'
      });
      body.classList.add('playing');weather.select(index);
      if(id>=0){
        cup[index]=cup[index].filter(i=>i!==id);
        reveal(id,false);
      }
      else {one('#spin span').textContent='Spin for a prayer';lock(false);resize();}
    };
    image.onerror=()=>{
      if(version!==token)return;
      one('#spin span').textContent='Artwork offline';
      $('retry').hidden=false;
    };
    image.src='./media/'+room.slug+'.svg';
  }
  $('retry').onclick=route;
  indexLink.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    try { history.pushState(null,'',location.pathname+location.search);route(); }
    catch { location.hash=''; }
  };
  window.addEventListener('hashchange',route);
  function silence(){
    interrupted=true;audio('finish');clearTimeout(meter);body.classList.remove('sounding');
  }
  window.addEventListener('pagehide',silence);
  document.addEventListener('pray:visibility',()=>{if(!window.PrayQuiet.active)silence();});
  $('sound').onclick=()=>{
    muted=!muted;audio('mute',muted);
    $('sound').setAttribute('aria-pressed',String(!muted));
    mutedLabel.textContent=muted?'Sound off':'Sound on';
    if(!muted){audio('start');audio('play',1);ring();}
    lock(!sheet||playing);
  };
  if(!window.AudioContext&&!window.webkitAudioContext)$('sound').hidden=true;
  wheels.forEach((wheel,i)=>wheel.onclick=()=>{
    if(!sheet||playing)return;
    audio('start');audio('play',i);touch(i);ring();
  });
  $('spin').onclick=spin;
  const lever=$('lever');
  lever.onpointerdown=e=>{
    if(lever.disabled||!e.isPrimary||e.button!==0)return;
    drag=e.clientY;lever.setPointerCapture(e.pointerId);
  };
  lever.onpointermove=e=>{
    if(drag===null||!e.isPrimary)return;
    const pull=Math.min(1,Math.max(0,(e.clientY-drag)/(lever.clientHeight*.38)));
    if(!motion.matches)arm.style.transform='translateY('+(pull*64)+'%) rotate('+(3+pull*6)+'deg)';
  };
  lever.onpointercancel=()=>{drag=null;arm.style.transform='';};
  lever.onpointerup=e=>{
    if(drag===null||!e.isPrimary)return;
    const pulled=e.clientY-drag>12;
    lever.onpointercancel();
    if(pulled){
      spin();
      for(const a of arm.getAnimations?.()||[])a.currentTime=290;
    }
  };
  lever.onclick=spin;
  const link=()=> 'https://pointcast.xyz/pray/good-fortune/collection/#'+room.slug+'/'+(reading+1);
  $('share').onclick=async()=>{
    const [title,text]=window.CollectionPrayers[index][reading],url=link();
    $('status').textContent='';$('copy').hidden=true;
    if(navigator.share){
      try {await navigator.share({title:room.name+' · '+title,text,url});return;}
      catch(e){if(e.name==='AbortError')return;}
    }
    try {await navigator.clipboard.writeText(text+'\n'+url);$('status').textContent='Prayer and link copied.';}
    catch {
      $('status').textContent='Copy this link to share the prayer.';
      $('copy').hidden=false;$('copy').value=url;$('copy').select();
    }
  };
  $('save').onclick=async()=>{
    const [title,prayer]=window.CollectionPrayers[index][reading], current=room, art=sheet, ids=symbols.slice();
    $('status').textContent='';
    try {
      await document.fonts.ready;
      const card=document.createElement('canvas');card.width=1080;card.height=1440;
      const c=card.getContext('2d');
      c.fillStyle='#061330';c.fillRect(0,0,1080,1440);
      c.drawImage(art,0,0,1240,620,0,0,1080,842);
      const shade=c.createLinearGradient(0,0,0,1440);
      for(const [p,color] of [[0,'#070c2370'],[.33,'#070c2318'],[.45,'#080c2599'],[.58,'#061330'],[1,'#061330']])shade.addColorStop(p,color);
      c.fillStyle=shade;c.fillRect(0,0,1080,1440);
      c.strokeStyle='#ffe1a9cc';c.lineWidth=2;c.strokeRect(40,40,1000,1360);
      c.strokeStyle='#ffe1a966';c.strokeRect(50,50,980,1340);
      c.textAlign='center';c.fillStyle='#ffe1ab';c.font='26px Arial';
      c.fillText('P O I N T C A S T    ✦    P R A Y',540,150);
      c.font='italic 136px Cormorant, Georgia';c.fillStyle='#fff4df';
      c.fillText(current.name,540,322,950);
      c.save();c.translate(90,375);c.scale(900/1240,900/1240);
      const [x,y,w,h]=current.win;
      c.fillStyle='#7b3b12';c.fillRect(x-3,y-3,w+6,h+6);
      ids.forEach((id,i)=>{
        const mid=x+(i+.5)*w/3;
        const paper=c.createLinearGradient(0,y,0,y+h);
        for(const [p,color] of [[0,'#955a2d'],[.16,'#fae4bc'],[.51,'#fff8e8'],[.85,'#f9e6c1'],[1,'#985429']])paper.addColorStop(p,color);
        c.fillStyle=paper;c.fillRect(mid-w/6+4,y,w/3-8,h);
        c.save();c.globalCompositeOperation='multiply';
        c.drawImage(art,248*id+1,1241,246,246,mid-120,y+30,240,240);c.restore();
      });
      c.drawImage(art,0,620,1240,620,0,0,1240,620);c.restore();
      c.font='30px Arial';c.fillStyle='#ffdf9e';
      c.fillText('✦   '+title.toUpperCase().split('').join(' ')+'   ✦',540,907,900);
      let size=65,lines;
      do{
        c.font=size+'px Cormorant, Georgia';lines=[''];
        for(const word of prayer.split(' ')){
          const line=(lines.at(-1)+' '+word).trim();
          if(c.measureText(line).width>856)lines.push(word);
          else lines[lines.length-1]=line;
        }
        if(lines.length<=4)break;
        size-=3;
      }while(size>=38);
      c.fillStyle='#fff4df';
      lines.forEach((line,i)=>c.fillText(line,540,1118+(i-(lines.length-1)/2)*size*1.15));
      c.fillStyle='#ffe4ae';c.font='27px Arial';c.fillText('Good Fortune    ·    pointcast.xyz/pray',540,1330);
      const blob=await new Promise(resolve=>card.toBlob(resolve,'image/png'));
      if(!blob)throw Error();
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);
      a.download='Good-Fortune-'+current.slug+'-'+title.replace(/[^a-z0-9]+/gi,'-')+'.png';
      body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      $('status').textContent='Card ready to save.';
    } catch { $('status').textContent='Couldn’t save the card. You can still share the prayer.'; }
  };
  route();
})();
