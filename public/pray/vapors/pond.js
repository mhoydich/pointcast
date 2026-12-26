(() => {
  'use strict';
  // The bar separates the two turns of a prayer, in roman and italic.
  const verses=[
    [
      'May a little of this light reach|the room where you wake.',
      'Let the first voice I use today|be gentle.',
      'Thank you for another morning|with you in it.',
      'May I notice who is missing|and go find them.',
      'Give me the courage to make|the call I keep putting off.',
      'Let me be as patient with myself|as I am with the flowers.',
      'For the hands that made my bread,|a morning of their own.',
      'May I leave a little time today|for something unexpected.',
      'When someone needs me,|let me put down what I’m holding.',
      'Let me look up in time|to see the heron leave.'
    ],
    [
      'May I remember the sound|of your laugh.',
      'Let the first step back to you|be mine.',
      'May someone say your name today|with love in their voice.',
      'Help me hear the whole story|before I answer.',
      'Let there be room at our table|for one more.',
      'May the kindness I’ve forgotten|still be growing somewhere.',
      'For those who tend the garden,|an afternoon in the shade.',
      'May I find the words to say|I was wrong.',
      'Let me keep an hour free|for an old friend.',
      'For everyone starting over,|someone to meet them halfway.'
    ],
    [
      'Keep a light on for everyone|still finding the way home.',
      'Let the people I love|sleep without worry tonight.',
      'May the ones who work all night|see a beautiful dawn.',
      'For the person beside the bed,|a hand to hold theirs.',
      'Let what I couldn’t finish today|wait quietly until morning.',
      'May my last words to you tonight|be kind.',
      'When I miss you most,|let a good memory come first.',
      'For the child afraid of the dark,|a familiar voice.',
      'Let me forgive myself|before the moon goes down.',
      'Hold close the names|I say in the dark.'
    ]
  ];
  const $=id=>document.getElementById(id);
  const room=$('room'),water=$('water'),sound=$('sound'),keep=$('keep'),motion=$('motion');
  const views=Array.from(document.querySelectorAll('.view'));
  const buttons=Array.from(document.querySelectorAll('[data-scene]'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mist=window.PondMist?.($('veil'),$('light'));
  const score=window.VaporsScore?.();
  const count=[0,0,0];
  const base=['Dawn','Rose','Moon'];
  let scene=0,selection,holding=null,px=.5,py=.52,quiet=false,playing=false,unlocking=false,soundToken=0;
  let paused=reduced.matches,toastTimer,saveToken=0;
  function toast(text){
    clearTimeout(toastTimer);
    $('message').textContent=text;
    toastTimer=setTimeout(()=>{$('message').textContent='';},4000);
  }
  function pauseMotion(p){
    paused=p;
    room.classList.toggle('still',p);
    const label=p?'Play motion':'Pause motion';
    motion.setAttribute('aria-label',label);motion.title=label;
    mist?.pause(p);
  }
  pauseMotion(paused);
  motion.onclick=()=>pauseMotion(!paused);
  reduced.addEventListener?.('change',e=>pauseMotion(e.matches));

  function showSound(on){
    playing=on;
    sound.setAttribute('aria-pressed',String(!quiet));
    sound.title=quiet?'Turn on sound':on?'Mute sound':'Sound starts when you touch the water. Tap to mute.';
    $('soundText').textContent=on?'Sound on':quiet?'Sound off':'Sound ready';
  }
  function silence(){
    ++soundToken;
    unlocking=false;
    score?.stop();
    showSound(false);
  }
  function listen(){
    if(quiet||unlocking||playing)return;
    const id=++soundToken;
    unlocking=true;
    const settle=ok=>{
      if(soundToken!==id)return;
      unlocking=false;
      if(!ok)quiet=true;
      showSound(Boolean(ok));
      if(!ok)toast('Sound is unavailable. The pond still responds.');
    };
    Promise.resolve(score?.start()).then(settle,()=>settle(false));
  }
  sound.onclick=()=>{
    quiet=!quiet;
    if(quiet)silence();
    else {showSound(false);listen();}
  };
  function showScene(index){
    if(holding!==null)finish(true);
    if(scene===index)return;
    scene=index;
    for(let i=0;i<3;i++){
      views[i].classList.toggle('active',i===index);
      buttons[i].setAttribute('aria-pressed',String(i===index));
    }
    room.dataset.state='rest';keep.hidden=true;
    $('words').replaceChildren();
    mist?.scene(index);score?.scene(index);
  }
  buttons.forEach((b,i)=>{b.onclick=()=>showScene(i);});
  function position(e){
    const r=water.getBoundingClientRect(),clamp=x=>Math.max(0,Math.min(1,x));
    px=clamp((e.clientX-r.left)/r.width);
    py=clamp((e.clientY-r.top)/r.height);
  }
  function begin(key){
    if(holding!==null)return;
    holding=key;keep.hidden=true;
    ++saveToken;
    room.dataset.state='hold';
    listen();
    if(!quiet)score?.touch(px,py);
    mist?.touch(px,py);
  }
  function finish(cancelled){
    if(holding===null)return;
    holding=null;
    if(!quiet)score?.release(px,py);
    mist?.release(px,py);
    if(cancelled){room.dataset.state='rest';return;}
    const i=count[scene]++%verses[scene].length;
    selection=verses[scene][i].split('|');
    const end=document.createElement('em');
    end.textContent=selection[1];
    $('words').replaceChildren(document.createTextNode(selection[0]+' '),end);
    room.dataset.state='prayer';
    keep.hidden=false;
    keep.disabled=false;
    keep.lastElementChild.textContent='Save prayer';
  }
  water.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||holding!==null)return;
    e.preventDefault();
    position(e);
    water.setPointerCapture(e.pointerId);
    begin(e.pointerId);
  });
  water.addEventListener('pointermove',e=>{
    if(e.pointerId!==holding)return;
    position(e);mist?.move(px,py);if(!quiet)score?.move(px,py);
  });
  water.addEventListener('pointerup',e=>{
    if(e.pointerId===holding){position(e);finish(false);}
  });
  for(const type of ['pointercancel','lostpointercapture'])
    water.addEventListener(type,e=>{if(e.pointerId===holding)finish(true);});
  water.addEventListener('contextmenu',e=>e.preventDefault());
  water.addEventListener('click',e=>{
    // Touch can also send a zero-detail click after pointerup. Only a
    // non-pointer activation (e.g. a screen reader) still needs a prayer.
    if(e.detail===0&&!e.pointerType&&!e.sourceCapabilities?.firesTouchEvents&&holding===null){px=.5;py=.51;begin('tap');finish(false);}
  });
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape'){
      finish(true);room.dataset.state='rest';keep.hidden=true;
      water.focus({preventScroll:true});return;
    }
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      showScene((scene+(e.key==='ArrowRight'?1:2))%3);
      buttons[scene].focus({preventScroll:true});return;
    }
    if(e.target!==water&&e.target!==document.body)return;
    if(e.key===' '||e.key==='Enter'){
      e.preventDefault();
      if(!e.repeat&&holding===null){px=.5;py=.51;begin('key');}
    }
  });
  document.addEventListener('keyup',e=>{
    if((e.key===' '||e.key==='Enter')&&holding==='key'){e.preventDefault();finish(false);}
  });
  function sleep(){finish(true);silence();}
  window.addEventListener('blur',()=>finish(true));
  document.addEventListener('pray:visibility',()=>{if(!window.PrayQuiet.active)sleep();});
  window.addEventListener('pagehide',e=>{sleep();if(!e.persisted)score?.destroy();});

  // Compose a keepsake locally, preserving the original plate and matching
  // the two typefaces. No account, uploaded name or server-side renderer.
  async function print(index,lines){
    const pic=views[index].querySelector("img");
    await Promise.all([pic.decode(),document.fonts.ready]);
    const page=document.createElement('canvas');
    page.width=1080;page.height=1350;
    const c=page.getContext('2d');
    const w=pic.naturalWidth,h=pic.naturalHeight,sw=Math.min(w,h*.8),sh=sw/.8;
    c.drawImage(pic,(w-sw)*[.56,.5,.59][index],(h-sh)*.38,sw,sh,0,0,1080,1350);
    const shade=c.createLinearGradient(0,470,0,1350);
    shade.addColorStop(0,'#16123b00');shade.addColorStop(.48,'#171133aa');shade.addColorStop(1,'#0e0b27eb');
    c.fillStyle=shade;c.fillRect(0,0,1080,1350);
    c.textAlign='center';
    c.textBaseline='middle';
    c.fillStyle='#fff8e9';
    const rows=[];
    for(let i=0;i<2;i++){
      const font=(i?'italic ':'')+'78px Pond, Georgia, serif';c.font=font;
      const words=lines[i].split(' ');
      let split=0,best=1e5;
      if(c.measureText(lines[i]).width>906){
        for(let q=1;q<words.length;q++){
          const width=Math.max(c.measureText(words.slice(0,q).join(' ')).width,c.measureText(words.slice(q).join(' ')).width);
          if(width<best){best=width;split=q;}
        }
      }
      if(split)rows.push([font,words.slice(0,split).join(' ')]);
      rows.push([font,words.slice(split).join(' ')]);
    }
    rows.forEach(([font,line],i)=>{c.font=font;c.fillText(line,540,927+(i-(rows.length-1)/2)*87,915);});
    c.fillStyle='#fcdbab';c.fillRect(496,1171,88,2);
    c.font='italic 56px Pond, Georgia, serif';c.fillText('Vapors',540,1230);
    c.font='500 21px sans-serif';c.fillText(base[index].toUpperCase().split('').join(' ')+'    ·    P O I N T C A S T',540,1291);
    return new Promise(resolve=>page.toBlob(resolve,'image/png'));
  }
  keep.onclick=async()=>{
    if(!selection)return;
    const id=++saveToken,index=scene;
    keep.disabled=true;
    try{
      const file=await print(index,selection);
      if(id!==saveToken||scene!==index||keep.hidden)return;
      if(!file)throw Error('Empty image');
      const link=document.createElement('a');
      link.download='Vapors-'+base[index]+'-'+count[index]+'.png';
      link.href=URL.createObjectURL(file);
      document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      keep.lastElementChild.textContent='Save again';
    }catch{toast('Couldn’t save the picture. Try again.');}
    finally{if(id===saveToken)keep.disabled=false;}
  };
})();
