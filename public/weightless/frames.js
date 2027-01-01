// Hands you the pictures of an MP4 one at a time, in order, on the phone that has it. Written by Astra (GPT-6.3) for pointcast.xyz/midnights/ , December 26, 2026.
// const film = await open(blob); film.at(i) gives picture i on one borrowed canvas, so draw it before asking for the next, and close() when you're done.
// An ArrayBuffer is read where it is, so leave it alone until then. Files it doesn't fully understand are refused, never guessed at.
const check = (ok, why) => { if (!ok) throw Error('frames: ' + why) }

function part(b, p, n) {
  check(p >= 0 && n >= 0 && p + n <= b.length, 'truncated MP4 field')
  return b.subarray(p, p + n)
}

const u16 = (b,p) => part(b,p,2)[0]*256 + b[p+1]
const u32 = (b,p) => u16(b,p)*65536 + u16(b,p+2)

function wide(b,p,signed=false) {
  let hi = u32(b,p)
  const x = (signed ? hi|0 : hi)*4294967296 + u32(b,p+4)
  check(Number.isSafeInteger(x), '64-bit value exceeds safe precision')
  return x
}

const tag = (b,p) => String.fromCharCode(...part(b,p,4))

function boxes(b,p=0) {
  const map = new Map()
  while (p < b.length) {
    const size = u32(b,p), type = tag(b,p+4)
    const h = size === 1 ? 16 : 8
    const n = size === 1 ? wide(b,p+8) : size || b.length-p
    if (!map.has(type)) map.set(type,[])
    map.get(type).push(part(b,p+h,n-h))
    p += n
  }
  return (type,mode) => {
    const a = map.get(type) || []
    if (mode === 'all') return a
    check(a.length === 1 || (!a.length && mode === '?'), 'missing or duplicate '+type)
    return a[0]
  }
}

function version(b) {
  check(b[0] === 0 || b[0] === 1, 'unsupported box version')
  return b[0]
}

function rows(b,size,fn) {
  const n = u32(b,4)
  check(b.length === 8+n*size, 'bad sample table length')
  for (let i=0; i<n; i++) fn(8+i*size,i)
}

const bytes = (...v) => Uint8Array.of(...v)
const word = x => bytes(x>>>24,x>>>16,x>>>8,x)

const join = (...a) => {
  const b = new Uint8Array(a.reduce((n,v)=>n+v.length,0))
  let p=0
  for (const v of a) { b.set(v,p); p+=v.length }
  return b
}

function box(type,...a) {
  const b=join(...a)
  return join(word(8+b.length),bytes(...[...type].map(c=>c.charCodeAt(0))),b)
}

// Read the SPS up to the color fields. Fill gaps in the decoder's private copy.
function avc(av,col,w,h) {
  check(av[0]===1 && (av[5]&31)===1, 'expected one AVC sequence parameter set')
  const len = u16(av,6), nal = part(av,8,len)
  check((nal[0]&31)===7 && av[8+len], 'missing AVC parameter sets')
  let pos=9+len

  for(let j=0;j<av[8+len];j++) {
    const size=u16(av,pos)
    check((part(av,pos+2,size)[0]&31)===8, 'bad AVC picture parameter set')
    pos+=size+2
  }

  let bits='', p=0
  for(let i=1;i<len;i++) {
    if(nal[i]===3 && nal[i-1]===0 && nal[i-2]===0) continue
    bits+=nal[i].toString(2).padStart(8,'0')
  }

  function read(n=1) {
    check(p+n<=bits.length,'truncated SPS')
    p+=n
    return n ? parseInt(bits.slice(p-n,p),2) : 0
  }

  function ue() {
    let n=0
    while(!read()) check(++n<31,'invalid SPS code')
    return 2**n-1+read(n)
  }

  const profile=read(8)
  read(16); ue()

  if(profile===100) {
    check(ue()===1 && !ue() && !ue(), 'expected 8-bit 4:2:0 AVC')
    read()
    if(read()) for(let i=0;i<8;i++) if(read()) {
      let s=8
      for(let j=0;s && j<(i<6?16:64);j++) {
        const v=ue()
        s=(s+((v&1)?(v+1)/2:-v/2))&255
      }
    }
  } else check([66,77,88].includes(profile),'unsupported H.264 profile')

  ue()
  const poc=ue()
  if(!poc) ue()
  else if(poc===1) {
    read();ue();ue()
    for(let n=ue();n;n--) ue()
  } else check(poc===2,'invalid picture order')

  ue();read()
  let width=(ue()+1)*16, height=(ue()+1)*16
  check(read(),'interlaced AVC is unsupported')
  read()
  if(read()) { width-=2*(ue()+ue()); height-=2*(ue()+ue()) }
  check(width===w && height===h,'SPS and sample dimensions differ')

  const start=p
  const vui=read()
  let prefix='100', format='101', range, prim=2, transfer=2, matrix=2

  if(vui) {
    if(read()) {
      const sar=read(8)
      if(sar===255) check(read(16)===read(16),'non-square AVC pixels')
      else check(sar<=1,'non-square AVC pixels')
    }
    if(read()) read()
    prefix=bits.slice(start,p)
    if(read()) {
      format=bits.slice(p,p+3); read(3); range=read()
      if(read()) { prim=read(8); transfer=read(8); matrix=read(8) }
    }
  }

  const pick=(v,i)=>v!==2?v:col && u16(col,i)!==2?u16(col,i):1
  if(col) check(['nclx','nclc'].includes(tag(col,0)),'unsupported color profile')
  prim=pick(prim,4); transfer=pick(transfer,6); matrix=pick(matrix,8)
  range ??= col && tag(col,0)==='nclx' ? part(col,10,1)[0]>>>7 : 0

  const primaries=({1:'bt709',5:'bt470bg',6:'smpte170m'})[prim]
  const trc=({1:'bt709',6:'smpte170m',13:'iec61966-2-1'})[transfer]
  const mat=({1:'bt709',5:'bt470bg',6:'smpte170m'})[matrix]
  check(primaries && trc && mat,'unsupported color space or HDR')

  const colorSpace={primaries,transfer:trc,matrix:mat,fullRange:!!range}
  const colr=box('colr',bytes(110,99,108,120,0,prim,0,transfer,0,matrix,range<<7))
  const rgb=[prim,transfer,matrix].map(x=>x.toString(2).padStart(8,'0')).join('')

  bits=bits.slice(0,start)+prefix+'1'+format+range+'1'+rgb+(vui?'':'000000')+bits.slice(p)
  bits=bits.replace(/0+$/,'')

  const out=[nal[0]]
  for(let i=0;i<bits.length;i+=8) {
    const x=parseInt(bits.slice(i,i+8).padEnd(8,'0'),2)
    if(x<=3 && out.at(-1)===0 && out.at(-2)===0) out.push(3)
    out.push(x)
  }

  check(out.length<65536,'SPS too large')
  const description=join(av.slice(0,6),bytes(out.length>>8,out.length),
    Uint8Array.from(out),av.slice(8+len))
  const codec='avc1.'+[...av.slice(1,4)].map(x=>x.toString(16).padStart(2,'0')).join('')

  return {colr,config:{codec,description:description.buffer,codedWidth:w,codedHeight:h,colorSpace}}
}

function parse(file) {
  const top=boxes(file), moov=boxes(top('moov')), mv=moov('mvhd')
  check(!top('moof','all').length && !moov('mvex','?'),'fragmented MP4 is unsupported')

  const streams=moov('trak','all').map(t=>boxes(t)).filter(tr=>
    tag(boxes(tr('mdia'))('hdlr'),8)==='vide')
  check(streams.length===1,'expected one video track')

  const tr=streams[0], tk=tr('tkhd'), md=boxes(tr('mdia')), mh=md('mdhd')
  const scale=b=>u32(b,version(b)?20:12)
  const rate=scale(mh), movieRate=scale(mv)
  check(rate && movieRate,'zero timescale')

  const minf=boxes(md('minf')), st=boxes(minf('stbl')), sd=st('stsd')
  check(u32(sd,4)===1,'multiple sample descriptions')

  const entry=boxes(sd,8)('avc1'), ex=boxes(entry,78)
  const w=u16(entry,24), h=u16(entry,26)
  check(w && h && u16(entry,6)===1,'invalid video sample entry')

  const ref=boxes(minf('dinf'))('dref')
  check(u32(ref,4)===1 && (u32(boxes(ref,8)('url '),0)&1),'external media reference')

  const aspect=ex('pasp','?')
  check(!aspect || u32(aspect,0)===u32(aspect,4),'non-square pixels')
  check(!ex('clap','?'),'clean aperture crop is unsupported')

  const av=ex('avcC'), {config,colr}=avc(av,ex('colr','?'),w,h)

  const m=version(tk)?52:40
  check(u32(tk,m+36)===w*65536 && u32(tk,m+40)===h*65536,'scaled track is unsupported')

  const [a,b,c,d]=[0,4,12,16].map(i=>(u32(tk,m+i)|0)/65536)
  check([a,b,c,d].every(Number.isInteger) && a*a+b*b===1 && c*c+d*d===1 &&
    a*c+b*d===0 && !u32(tk,m+8) && !u32(tk,m+20) && u32(tk,m+32)===1<<30,
    'unsupported track transform')

  const width=b?h:w,height=b?w:h
  const transform=[a,b,c,d,Math.max(0,-a*w,-c*h),Math.max(0,-b*w,-d*h)]

  const sz=st('stsz'), fixed=u32(sz,4), n=u32(sz,8)
  check(n>0 && n<=1000000 && sz.length===(fixed?12:12+4*n),'invalid sample count')

  const samples=Array.from({length:n},(_,i)=>({size:fixed||u32(sz,12+4*i),i}))
  const co=st('co64','?'), off=co||st('stco'), sc=st('stsc')
  check(!co || !st('stco','?'),'ambiguous chunk offsets')

  const chunkCount=u32(off,4), runs=[]
  rows(sc,12,p=>{
    const first=u32(sc,p), count=u32(sc,p+4)
    check(first<=chunkCount && (runs.length?first>runs.at(-1).first:first===1)
      && count && u32(sc,p+8)===1,'invalid stsc')
    runs.push({first,count})
  })

  const mdats=top('mdat','all')
  let j=0,r=0

  rows(off,co?8:4,(p,i)=>{
    if(runs[r+1]?.first===i+1) r++
    let x=co?wide(off,p):u32(off,p)
    check(runs[r] && j+runs[r].count<=n,'chunk sample overflow')

    for(let k=0;k<runs[r].count;k++) {
      const s=samples[j++]
      check(s.size && mdats.some(z=>x>=z.byteOffset && x+s.size<=z.byteOffset+z.length),
        'sample outside mdat')
      s.data=part(file,x,s.size)
      x+=s.size
    }
  })

  check(j===n,'incomplete chunk table')

  let end=0
  for(const s of samples.slice().sort((a,b)=>a.data.byteOffset-b.data.byteOffset)) {
    check(s.data.byteOffset>=end,'overlapping samples')
    end=s.data.byteOffset+s.size
  }

  function times(t,fn) {
    let i=0
    rows(t,8,p=>{
      const count=u32(t,p), x=u32(t,p+4)
      check(count && i+count<=n,'invalid timing run')
      for(let k=0;k<count;k++) fn(samples[i++],x)
    })
    check(i===n,'incomplete timing table')
  }

  let ticks=0
  times(st('stts'),(s,x)=>{
    check(x,'zero sample duration')
    s.pts=ticks; ticks+=x
  })

  const ct=st('ctts','?')
  if(ct) times(ct,(s,x)=>{s.pts+=version(ct)?x|0:x})

  const order=samples.slice().sort((x,y)=>x.pts-y.pts)
  const origin=order[0].pts, step=ticks/n, fps=rate/step
  check(origin>=0 && ticks<=0xffffffff && fps<=1000,'unsupported video timing')

  order.forEach((s,i)=>{
    check((!i || s.pts>order[i-1].pts) && Math.abs(s.pts-origin-i*step)<=Math.min(1,step*.1),
      'variable or ambiguous frame timing')
    s.rank=i
    s.time=Math.round((s.pts-origin)*1e6/rate)
  })

  const sync=st('stss','?')
  let last=0

  if(sync) rows(sync,4,p=>{
    const id=u32(sync,p)
    check(id>last && id<=n,'invalid sync sample')
    samples[id-1].sync=true
    last=id
  })

  const field=(av[4]&3)+1
  check(field!==3,'invalid AVC length size')

  let key=-1
  for(const s of samples) {
    let idr=false, picture=false

    for(let p=0;p<s.size;) {
      let length=0
      for(const x of part(s.data,p,field)) length=length*256+x
      p+=field
      const type=part(s.data,p,length)[0]&31
      check(length && type && type!==7 && type!==8,'bad or changing AVC sample')
      if(type===5) idr=true
      if(type===1 || type===5) picture=true
      p+=length
    }

    check(picture,'sample has no picture')
    if(idr && (!sync || s.sync)) key=s.i
    check(key>=0,'no starting IDR keyframe')
    s.key=key
  }

  // Map the movie timeline to presentation ranks, including blank edits.
  const edits=tr('edts','?'), view=[]

  if(edits) {
    const el=boxes(edits)('elst'), v=version(el)

    rows(el,v?20:12,p=>{
      const dur=v?wide(el,p):u32(el,p)
      const start=v?wide(el,p+8,true):u32(el,p+4)|0
      check(u32(el,p+(v?16:8))===65536 && start>=-1,'unsupported edit rate or time')

      const f=start===-1?0:Math.round((start-origin)/step)
      const len=Math.round(dur*fps/movieRate)

      check(len>0 && view.length+len<=1000000 &&
        Math.abs(dur-len*movieRate/fps)<=1.001 &&
        (start===-1 || (f>=0 && f+len<=n && Math.abs(order[f].pts-start)<=Math.min(1,step*.1))),
        'edit is outside the track or cuts through a frame')

      for(let i=0;i<len;i++) view.push(start===-1?-1:f+i)
    })

    check(view.length,'empty edit list')
  } else {
    for(let i=0;i<n;i++) view.push(i)
  }

  // Give the video element the same colors and one unrotated, unedited track.
  function movie() {
    const patch=(b,p,value)=>b.set(word(value),p)

    function header(b,p,value) {
      const out=b.slice()
      if(version(b)) { patch(out,p,0); p+=4 }
      patch(out,p,value)
      return out
    }

    const vm=header(mv,version(mv)?24:16,ticks)
    patch(vm,version(vm)?20:12,rate)

    const vt=header(tk,version(tk)?28:20,ticks)
    ;[65536,0,0,0,65536,0,0,0,1<<30,w<<16,h<<16].forEach((x,i)=>patch(vt,m+4*i,x))

    const av1=box('avc1',entry.slice(0,78),
      box('avcC',new Uint8Array(config.description)),colr)
    const tables=[box('stsd',sd.slice(0,8),av1)]

    for(const type of ['stts','ctts','stss','stsc','stsz','stco','co64']) {
      const t=st(type,'?')
      if(t) tables.push(box(type,t))
    }

    const mi=box('minf',box('vmhd',minf('vmhd')),
      box('dinf',minf('dinf')),box('stbl',...tables))
    const media=box('mdia',box('mdhd',mh),box('hdlr',md('hdlr')),mi)
    const edit=box('edts',box('elst',word(0),word(1),word(ticks),word(origin),word(65536)))
    const meta=box('moov',box('mvhd',vm),box('trak',box('tkhd',vt),edit,media))

    // Keep every mdat at its original offset, even with a leading moov.
    const parts=[]
    for(let p=0;p<file.length;) {
      const size=u32(file,p), type=tag(file,p+4)
      const len=size===1?wide(file,p+8):size||file.length-p
      check(len<=0xffffffff,'file too large for video element')
      parts.push(word(size||len),
        type==='moov'?bytes(102,114,101,101):file.subarray(p+4,p+8),
        file.subarray(p+8,p+len))
      p+=len
    }

    return new Blob([...parts,meta],{type:'video/mp4'})
  }

  return {w,h,width,height,transform,config,view,order,samples,fps,movie}
}

// Request one picture. Feed a little extra only when the decoder needs it.
function decoder(track,target,hardware) {
  const {samples,config}=track
  const ready=new Map(), sent=new Map()

  // Keep at most five outputs, plus the one currently arriving.
  let cursor=target.key, wanted=target.rank, budget=5
  let error,dead=false,draining=false,done=false,wake

  function signal() { wake?.() }
  function fail(e) { error=e; signal() }

  const dec=new VideoDecoder({
    error:fail,
    output(frame) {
      const s=sent.get(frame.timestamp)
      if(!dead && !s) fail(Error('unexpected decoder timestamp'))
      sent.delete(frame.timestamp)

      if(!dead && s && s.rank>=wanted && s.rank<wanted+5)
        ready.set(s.rank,frame)
      else frame.close()

      signal()
    }
  })

  function close() {
    dead=true
    if(dec.state!=='closed') dec.close()
    for(const f of ready.values()) f.close()
    ready.clear(); sent.clear(); signal()
  }

  dec.ondequeue=signal

  try {
    dec.configure({...config,hardwareAcceleration:hardware})
  } catch(e) { close(); throw e }

  async function get(s) {
    wanted=s.rank
    const until=performance.now()+8000

    while(true) {
      if(error) throw error
      check(!dead,'decoder interrupted')

      if(ready.has(wanted)) {
        const f=ready.get(wanted)
        ready.delete(wanted)
        wanted++
        return f
      }

      if(done) return null

      while(!draining && cursor<samples.length && dec.decodeQueueSize<4 &&
            sent.size+ready.size<budget) {
        const x=samples[cursor++]
        sent.set(x.time,x)
        dec.decode(new EncodedVideoChunk({
          data:x.data,timestamp:x.time,type:x.key===x.i?'key':'delta'
        }))
      }

      // Never feed a delta after flush. Restart at an IDR if necessary.
      if(!draining && (cursor===samples.length || sent.size+ready.size>=24)) {
        draining=true
        dec.flush().then(()=>{ done=true;signal() },fail)
      }

      check(performance.now()<until,'decoder timed out')

      await new Promise(resolve=>{
        const timer=setTimeout(()=>{
          if(!draining) budget=Math.min(24,budget+3)
          wake()
        },draining?200:18)
        wake=()=>{clearTimeout(timer); wake=null;resolve()}
      })
    }
  }

  return {get,close}
}

// A seeked event alone can still leave the old picture on screen.
function player(track) {
  const v=document.createElement('video')
  check(v.requestVideoFrameCallback,'frame-accurate video seeking is unavailable')
  v.muted=true; v.playsInline=true; v.preload='auto'
  v.setAttribute('aria-hidden','true')
  v.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none'

  const url=URL.createObjectURL(track.movie())
  document.documentElement.append(v)
  let cancel

  function get(s) {
    return new Promise((resolve,reject)=>{
      let id,seen=false,ended=false,actual

      const timer=setTimeout(()=>finish(Error('frames: no verified picture for '+
        s.rank+' (media time '+actual+')')),8000)

      function finish(e) {
        clearTimeout(timer)
        v.removeEventListener('loadedmetadata',seek)
        v.removeEventListener('seeked',complete)
        v.removeEventListener('error',bad)
        if(id!=null) v.cancelVideoFrameCallback(id)
        cancel=null
        if(e) reject(e)
        else resolve(v)
      }

      function bad() {
        finish(Error('frames: video failed: '+(v.error?.message||'media error')))
      }

      function seek() {
        try {
          check(v.videoWidth===track.w && v.videoHeight===track.h,
            'unexpected video size')
          v.addEventListener('seeked',complete)
          v.currentTime=s.time/1e6+.5/track.fps
        } catch(e) { finish(e) }
      }

      function complete() {
        ended=true
        if(seen) finish()
      }

      function picture(_,info) {
        actual=info.mediaTime
        seen=Math.abs(actual-s.time/1e6)<Math.min(.002,.2/track.fps)
        if(!seen) id=v.requestVideoFrameCallback(picture)
        else if(ended) finish()
      }

      cancel=()=>finish(Error('frames: seek interrupted'))
      v.addEventListener('error',bad)

      try {
        if(!v.src) {
          v.addEventListener('loadedmetadata',seek)
          v.src=url; v.load()
        } else seek()
        if(cancel) id=v.requestVideoFrameCallback(picture)
      } catch(e) { finish(e) }
    })
  }

  return {
    get,
    close() {
      cancel?.()
      v.removeAttribute('src'); v.load(); v.remove()
      URL.revokeObjectURL(url)
    }
  }
}

export async function open(source) {
  check(source instanceof Blob || source instanceof ArrayBuffer,
    'expected Blob or ArrayBuffer')

  let track=parse(new Uint8Array(
    source instanceof Blob ? await source.arrayBuffer() : source
  ))
  source=null

  const {width,height,fps}=track, count=track.view.length
  const canvas=document.createElement('canvas')
  canvas.width=width; canvas.height=height

  const ctx=canvas.getContext('2d',{alpha:false,colorSpace:'srgb'})
  check(ctx,'cannot allocate drawing canvas')

  let wc,video,closed=false,busy=false,hidden=document.hidden,epoch=0,resume
  let mode=globalThis.VideoDecoder && globalThis.EncodedVideoChunk ? 0 : 2
  let previous=-2

  function reset() {
    wc?.close(); wc=null
    video?.close(); video=null
    previous=-2
  }

  // The tab may lose its decoder while suspended. Retry the pending rank.
  function pause() {
    hidden=true; epoch++; reset()
  }

  function visibility() {
    if(document.hidden) pause()
    else { hidden=false; resume?.() }
  }

  document.addEventListener('visibilitychange',visibility)
  window.addEventListener('pagehide',pause)
  window.addEventListener('pageshow',visibility)

  function close() {
    if(closed) return
    closed=true; epoch++
    document.removeEventListener('visibilitychange',visibility)
    window.removeEventListener('pagehide',pause)
    window.removeEventListener('pageshow',visibility)
    reset(); resume?.()
    track=null; canvas.width=canvas.height=0
  }

  function paint(image) {
    check(!ctx.isContextLost?.(),'drawing canvas lost')
    ctx.setTransform(...track.transform)
    ctx.drawImage(image,0,0)
    check(!ctx.isContextLost?.(),'drawing canvas lost')
  }

  async function at(i) {
    check(!busy,'await the previous at() first')
    check(Number.isInteger(i) && i>=0 && i<count,'frame index out of range')
    busy=true

    try {
      for(;;) {
        while(hidden && !closed) await new Promise(ok=>{resume=ok})
        check(!closed,'reader is closed')

        const token=epoch, rank=track.view[i]
        if(rank===previous) return canvas

        if(rank===-1) {
          reset()
          ctx.resetTransform()
          ctx.fillStyle='black'
          ctx.fillRect(0,0,width,height)
          previous=rank
          return canvas
        }

        const s=track.order[rank]

        try {
          if(mode===2) {
            video??=player(track)
            const image=await video.get(s)
            if(token!==epoch) continue
            paint(image)
          } else {
            if(rank!==previous+1) reset()

            const make=()=>decoder(track,s,mode?'no-preference':'prefer-hardware')
            wc??=make()

            let f=await wc.get(s)

            if(!f && token===epoch) {
              // A flush can release more frames than the retention limit.
              reset(); wc=make(); f=await wc.get(s)
            }

            try {
              if(token!==epoch) continue
              check(f && f.displayWidth===track.w && f.displayHeight===track.h,
                'missing picture or unexpected dimensions')
              paint(f)
            } finally { f?.close() }
          }

          if(i===count-1)reset() // the last picture is on the canvas, so the decoder can go
          previous=rank
          return canvas
        } catch(e) {
          if(token!==epoch) continue
          reset()
          if(mode===2) throw e
          mode++
        }
      }
    } finally { busy=false }
  }

  return {width,height,fps,count,seconds:count/fps,at,close}
}
