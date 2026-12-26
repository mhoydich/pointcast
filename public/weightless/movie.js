// Turns a drawn film and its sound into an MP4 on the phone that is showing it. Written by Astra (GPT-6.3) for pointcast.xyz/clips/for/ , December 26, 2026.
// AVC samples are length-prefixed. Each AAC sample is one raw AAC-LC access unit.
const bytes = (...a) => Uint8Array.of(...a)
const zero = n => new Uint8Array(n)
const str = s => bytes(...Array.from(s, c => c.charCodeAt(0)))
const u16 = n => bytes(n >> 8, n)
const u32 = n => bytes(n >>> 24, n >>> 16, n >>> 8, n)
const sum = a => a.reduce((n, x) => n + x.length, 0)
const words = a => {
  const b = zero(a.length * 4), v = new DataView(b.buffer)
  a.forEach((x, i) => v.setUint32(i * 4, x))
  return b
}
function join(parts) {
  const out = zero(sum(parts))
  let p = 0
  for (const b of parts) { out.set(b, p); p += b.length }
  return out
}
const box = (name, ...p) => join([u32(8 + sum(p)), str(name), ...p])
const full = (name, flags, ...p) => box(name, u32(flags), ...p)
const matrix = words([65536,0,0,0,65536,0,0,0,1 << 30])
const check = (ok, msg = 'Unsupported or incomplete MP4') => {
  if (!ok) throw new Error(msg)
}

function runs(a) {
  const r = []
  for (const x of a) {
    if (r.length && r[r.length - 1] === x) r[r.length - 2]++
    else r.push(1, x)
  }
  return words([r.length / 2, ...r])
}

function mp4a({ channels, sampleRate, asc }) {
  const desc = (tag, ...p) => {
    check(sum(p) < 128)
    return join([bytes(tag, sum(p)), ...p])
  }
  const config = desc(4, bytes(64,21,0,32,0), words([256000,128000]), desc(5, asc))
  return box('mp4a', zero(6), u16(1), zero(8), u16(channels), u16(16),
    u32(0), u32(sampleRate * 65536),
    full('esds', 0, desc(3, u16(2), bytes(0), config, desc(6, bytes(2)))))
}

const frameTicks = fps => Math.abs(fps * 1001 - Math.round(fps * 1001)) < 1e-6 ? 1001 : 1000

// What the encoder says it did with color: primaries, transfer, matrix, full range
const codes = {bt709:1,bt470bg:5,smpte170m:6,bt2020:9,'bt2020-ncl':9,smpte432:12,
  linear:8,'iec61966-2-1':13,pq:16,hlg:18,rgb:0}
const colr = c => box('colr', str('nclx'), ...['primaries','transfer','matrix']
  .map(k => u16(codes[c?.[k]] ?? 1)), bytes(c?.fullRange ? 128 : 0))

function build({ width, height, fps, video, avcC, audio, color }, timing) {
  const n = video.length
  check(n && video[0].key && avcC?.length && fps > 0, 'Missing AVC configuration or keyframe')
  const step = frameTicks(fps)
  const scale = timing?.scale || Math.round(fps * step)
  const duration = timing?.duration || n * step
  const ft = box('ftyp', str('isom'), u32(512), str('isomiso2avc1mp41'))
  const entry = box('avc1', zero(6), u16(1), zero(16), u16(width), u16(height),
    words([72 << 16,72 << 16,0]), u16(1), zero(32), u16(24), u16(-1),
    box('avcC', avcC), colr(color))
  const tracks = [], chunks = []
  function track(id, rate, data, sample, deltas, skip, offsets) {
    const v = id === 1, sizes = data.map(b => b.length)
    const pos = zero(4 * data.length)
    let ticks = 0
    data.forEach((b, i) => {
      check(b.length && deltas[i] > 0, 'Empty media sample')
      chunks.push({ b, time: (ticks - skip) / rate, id, i })
      ticks += deltas[i]
    })
    check(ticks <= 0xffffffff && ticks - (v ? 0 : skip) >= Math.floor(duration * rate / scale),
      'Audio ends early or track is too long')
    const sync = v ? video.flatMap((x,i) => x.key ? [i + 1] : []) : []
    const table = box('stbl', full('stsd', 0, u32(1), sample),
      full('stts', 0, runs(deltas)), offsets ? full('ctts', 0, runs(offsets)) : zero(0),
      v ? full('stss', 0, words([sync.length, ...sync])) : zero(0),
      full('stsc', 0, words([1,1,1,1])),
      full('stsz', 0, words([0,data.length,...sizes])),
      full('stco', 0, u32(data.length), pos))
    const minf = box('minf', v ? full('vmhd', 1, zero(8)) : full('smhd', 0, u32(0)),
      box('dinf', full('dref', 0, u32(1), full('url ', 1))), table)
    const mdia = box('mdia', full('mdhd', 0, words([0,0,rate,ticks]), u16(0x55c4), u16(0)),
      full('hdlr', 0, u32(0), str(v ? 'vide' : 'soun'), zero(13)), minf)
    const tk = full('tkhd', 7, words([0,0,id,0,duration]), zero(12),
      u16(v ? 0 : 256), u16(0), matrix, words(v ? [width << 16,height << 16] : [0,0]))
    const edit = v && !skip ? zero(0) :
      box('edts', full('elst', 0, words([1,duration,skip,65536])))
    tracks.push(box('trak', tk, edit, mdia))
  }
  // Reordered encoder output stays in decode order. Shift PTS and edit off the shift.
  const pts = video.map((f,i) => ((f.index ?? i) - i) * step)
  const shift = pts.reduce((m,x) => Math.max(m,-x), 0)
  track(1, scale, video.map(x => x.data), entry, timing?.deltas || video.map(() => step),
    shift, shift ? pts.map(x => x + shift) : null)
  if (audio) track(2, audio.sampleRate, audio.data, mp4a(audio),
    audio.data.map(() => 1024), audio.priming || 0)
  const moov = box('moov', full('mvhd', 0, words([0,0,scale,duration,65536]),
    u16(256), zero(10), matrix, zero(24), u32(3)), ...tracks)
  // Patch the finished moov. stco is the last box in each track.
  let end = moov.length
  const tables = []
  for (let i = tracks.length - 1; i >= 0; i--) {
    const count = i ? audio.data.length : n
    tables[i] = new DataView(moov.buffer, end - count * 4, count * 4)
    end -= tracks[i].length
  }
  let offset = ft.length + moov.length + 8
  chunks.sort((a,b) => a.time - b.time)
  for (const c of chunks) {
    tables[c.id - 1].setUint32(c.i * 4, offset)
    offset += c.b.length
  }
  check(offset < 2 ** 32, 'MP4 exceeds 32-bit offsets')
  return [ft, moov, u32(offset - ft.length - moov.length), str('mdat'), ...chunks.map(x => x.b.blob ?? x.b)]
}

export function mux(options) { return join(build(options)) }

// Read the audio or video track from a MediaRecorder MP4. Box positions point
// to payloads. Chunk offsets and fragment data offsets point into the file.
function read(b, audio) {
  const v = new DataView(b.buffer, b.byteOffset, b.length)
  const u = p => v.getUint32(p), wide = p => u(p) * 2 ** 32 + u(p+4)
  const name = p => String.fromCharCode(...b.subarray(p,p+4))
  function boxes({p,end}, type, skip = 0) {
    const a = []
    for (let s = p + skip; s + 8 <= end;) {
      const size = u(s), head = size === 1 ? 16 : 8
      const next = size === 1 ? s + wide(s+8) : size ? s + size : end
      check(next >= s + head && next <= end)
      if (name(s+4) === type) a.push({s,p:s+head,end:next})
      s = next
    }
    return a
  }
  const one = (x,t,k) => boxes(x,t,k)[0]
  const root = {p:0,end:b.length}, moov = one(root,'moov')
  check(one(root,'ftyp') && moov, 'Recorder did not produce MP4')
  const md = t => one(t,'mdia')
  const tr = boxes(moov,'trak').find(t =>
    name(one(md(t),'hdlr').p+8) === (audio ? 'soun' : 'vide'))
  check(tr, 'Missing recorded track')
  const tk = one(tr,'tkhd').p, mh = one(md(tr),'mdhd').p
  const id = u(tk + (b[tk] ? 20 : 12)), scale = u(mh + (b[mh] ? 20 : 12))
  const tab = one(one(md(tr),'minf'),'stbl'), sd = one(tab,'stsd')
  const entry = audio ? one(sd,'mp4a',8) : one(sd,'avc1',8) || one(sd,'avc3',8)
  check(entry && scale, audio ? 'Recorder did not produce AAC' : 'Recorder did not produce H.264')
  const data = [], times = [], keys = []
  const media = boxes(root,'mdat')
  function add(p,size,key,time) {
    check(size && media.some(m => p >= m.p && p + size <= m.end))
    data.push(b.subarray(p,p+size))
    times.push(time)
    keys.push(key)
    return p + size
  }
  const sz = one(tab,'stsz')?.p
  if (sz && u(sz+8)) {
    const co = one(tab,'stco'), off = co || one(tab,'co64')
    const sc = one(tab,'stsc').p, ss = one(tab,'stss')?.p
    const sync = new Set()
    if (ss) for (let i=0;i<u(ss+4);i++) sync.add(u(ss+8+i*4))
    const st = one(tab,'stts').p
    const ct = one(tab,'ctts')?.p
    let cc = 0, next = 0
    let k = 0, i = 0, j = 0, until = 0, time = 0
    for (let c=1;c<=u(off.p+4);c++) {
      if (k+1 < u(sc+4) && c === u(sc+20+k*12)) k++
      let p = co ? u(off.p+4+c*4) : wide(off.p+c*8)
      for (let a=0;a<u(sc+12+k*12);a++,i++) {
        if (i === until) until += u(st+8+8*j++)
        if (ct && i === next) next += u(ct+8+8*cc++)
        const pts = time + (ct ? v.getInt32(ct+4+8*cc) : 0)
        p = add(p,u(sz+4) || u(sz+12+4*i),!ss || sync.has(i+1),pts)
        time += u(st+4+8*j)
      }
    }
    check(i === u(sz+8))
  }
  const mvex = one(moov,'mvex')
  const defaults = mvex ? boxes(mvex,'trex') : []
  let clock = 0
  for (const moof of boxes(root,'moof')) {
    let prev = moof.s
    for (const traf of boxes(moof,'traf')) {
      const h = one(traf,'tfhd').p, f = u(h), tid = u(h+4)
      const d = defaults.find(x => u(x.p+4) === tid)?.p
      let q = h+8
      const take = () => { q += 4; return u(q-4) }
      const base = f & 1 ? wide(q) : f & 0x20000 ? moof.s : prev
      if (f & 1) q += 8
      if (f & 2) q += 4
      const dur = f & 8 ? take() : d && u(d+12)
      const size = f & 16 ? take() : d && u(d+16)
      const flags = f & 32 ? take() : d && u(d+20)
      const dt = one(traf,'tfdt')?.p
      if (tid === id && dt) clock = b[dt] ? wide(dt+4) : u(dt+4)
      let p = base
      for (const run of boxes(traf,'trun')) {
        const r = u(run.p), count = u(run.p+4)
        q = run.p+8
        if (r & 1) p = base + (take() | 0)
        const first = r & 4 ? take() : flags
        for (let i=0;i<count;i++) {
          const len = r & 256 ? take() : dur
          const n = r & 512 ? take() : size
          const bits = r & 1024 ? take() : i ? flags : first
          const pts = r & 2048 ? take() : 0
          if (tid === id) {
            add(p,n,!(bits & 65536),clock + (pts | 0))
            clock += len
          }
          p += n
        }
      }
      prev = p
    }
  }
  check(data.length, 'Recorder returned no samples')
  if (!audio) {
    const av = one(entry,'avcC',78)
    check(av)
    return {data, times:times.map(x => (x-times[0])/scale), keys, avcC:b.subarray(av.p,av.end)}
  }
  const ver = v.getUint16(entry.p+8)
  const skip = ver === 2 ? 64 : ver === 1 ? 44 : 28
  const wave = one(entry,'wave',skip)
  const es = one(entry,'esds',skip) || (wave && one(wave,'esds'))
  check(es, 'Missing AAC configuration')
  let p = es.p+4
  function descriptor(tag) {
    check(b[p++] === tag)
    let n = 0
    do { check(p < es.end); n = 128*n + (b[p] & 127) } while (b[p++] & 128)
    check(p+n <= es.end)
    return n
  }
  descriptor(3)
  const flags = b[p+2]
  p += 3
  if (flags & 128) p += 2
  if (flags & 64) p += b[p]+1
  if (flags & 32) p += 2
  descriptor(4)
  p += 13
  const len = descriptor(5), asc = b.subarray(p,p+len)
  const channels = (asc[1] >> 3) & 15
  const sampleRate = [96000,88200,64000,48000,44100,32000,24000,22050,16000,12000,11025,8000,7350][(v.getUint16(p)>>7)&15]
  check(asc[0] >> 3 === 2 && sampleRate && channels, 'Expected AAC-LC')
  const ed = one(tr,'edts'), el = ed && one(ed,'elst')?.p
  let priming = 0
  if (el) for (let i=0;i<u(el+4);i++) {
    const start = b[el] ? wide(el+16+i*20) : u(el+12+i*12)
    if (start < 2**31) { priming = Math.round(start*sampleRate/scale); break }
  }
  return {data,asc,sampleRate,channels,priming}
}

const G = globalThis, AC = G.AudioContext || G.webkitAudioContext
const even = n => 2 * Math.ceil(n/2)
const support = async (type, config) => {
  try { return (await type.isConfigSupported(config)).supported } catch { return false }
}
function mime(kind, codecs) {
  const base = kind + '/mp4'
  const accepts = x => G.MediaRecorder?.isTypeSupported?.(x)
  for (const codec of codecs) {
    const quoted = base + ';codecs="' + codec + '"'
    if (accepts(quoted)) return quoted
    const type = base + ';codecs=' + codec
    if (accepts(type)) return type
  }
  // Older Safari advertises only the container. Other engines may default to Opus.
  if (G.navigator?.vendor === 'Apple Computer, Inc.' && accepts(base)) return base
}

async function plan({width:w,height:h,fps,sound,bitrate=6000000}) {
  const none = why => ({ok:false,how:'none',why})
  const width = even(w), height = even(h)
  if (![w,h,fps,bitrate].every(x => Number.isFinite(x) && x > 0) ||
      width > 65535 || height > 65535) return none('Invalid dimensions, frame rate or bitrate.')
  if (!G.document?.createElement('canvas').getContext('2d')) return none('A 2D canvas is required.')
  const a = {codec:'mp4a.40.2',sampleRate:sound?.sampleRate || 48000,
    numberOfChannels:sound?.numberOfChannels || 2,bitrate:128000,aac:{format:'aac'}}
  const x = Math.ceil(width/16), y = Math.ceil(height/16)
  const levels = [[30,1620,40500,10],[31,3600,108000,14],[32,5120,216000,20],
    [40,8192,245760,20],[41,8192,245760,50],[42,8704,522240,50],
    [50,22080,589824,135],[51,36864,983040,240],[52,36864,2073600,240]]
  const level = levels.find(([,m,r,b]) => x*y <= m && Math.max(x,y)**2 <= 8*m &&
    x*y*fps <= r && bitrate <= b*1e6)
  if (!level) return none('The requested size or rate exceeds H.264 level 5.2.')
  const codecs = ['6400','4D40','42E0'].map(p => 'avc1.' + p + level[0].toString(16))
  if (G.VideoFrame && G.VideoEncoder) for (const codec of codecs) {
    const v = {codec,width,height,framerate:fps,bitrate,avc:{format:'avc'},latencyMode:'quality'}
    if (!await support(G.VideoEncoder,v)) continue
    if (!sound || (G.AudioData && await support(G.AudioEncoder,a)))
      return {ok:true,how:'fast',why:'WebCodecs',v,a}
    const type = mime('audio',[a.codec])
    if (AC && type) return {ok:true,how:'mixed',why:'MediaRecorder supplies AAC.',v,type}
    break
  }
  const type = mime('video',[...codecs,'avc1'].map(c => sound ? c+','+a.codec : c))
  if (type && AC && G.HTMLCanvasElement?.prototype.captureStream)
    return {ok:true,how:'live',why:'Real-time MP4 recording.',type}
  return none(sound ? 'No MP4 recorder with H.264 and AAC is available.' :
    'No H.264 MP4 recorder is available.')
}

export async function canFilm(options) {
  const {ok,how,why} = await plan(options)
  return {ok,how,why}
}

const sleep = ms => new Promise(resolve => setTimeout(resolve,ms))
const us = t => Math.round(t * 1e6)
function encoder(j, Type, config) {
  const data = []
  let description, color
  const enc = new Type({
    error:j.fail,
    output(chunk,meta) {
      try {
        const d = meta?.decoderConfig?.description
        color = meta?.decoderConfig?.colorSpace || color
        if (d?.byteLength) {
          const next = ArrayBuffer.isView(d)
            ? new Uint8Array(d.buffer,d.byteOffset,d.byteLength).slice()
            : new Uint8Array(d).slice()
          check(!description || (description.length === next.length &&
            description.every((x,i) => next[i] === x)), 'Encoder changed configuration')
          description = next
        }
        const out = zero(chunk.byteLength)
        chunk.copyTo(out)
        // An encoded picture leaves the page's own memory as it arrives. The tables only need its length.
        const payload = Type === G.VideoEncoder ? {length:out.length,blob:new Blob([out])} : out
        data.push({data:payload,key:chunk.type === 'key',time:chunk.timestamp})
      } catch (e) { j.fail(e) }
    }
  })
  j.clean.push(() => { if (enc.state !== 'closed') enc.close() })
  enc.configure(config)
  async function waitWhile(busy) {
    for (let i=0;busy();i++) {
      await j.visible()
      if (!busy()) break
      check(i<2000 && enc.state!=='closed','Encoder stopped responding. Retry with this tab open.')
      await sleep(5)
    }
  }
  return {
    ready(limit) { return waitWhile(() => enc.encodeQueueSize >= limit) },
    push(frame,opts) {
      try { enc.encode(frame,opts) } finally { frame.close() }
    },
    async finish() {
      await j.visible()
      let pending=true, error
      enc.flush().then(()=>{ pending=false },e=>{ error=e; pending=false })
      await waitWhile(()=>pending)
      if (error) throw error
      enc.close()
      return {data,description,color}
    }
  }
}

async function picture(j) {
  const {fps,count,ctx,canvas,draw} = j
  const enc = encoder(j,VideoEncoder,j.v)
  let nextKey = 0
  for (let i=0;i<count;i++) {
    await j.visible()
    await enc.ready(1)
    await draw(ctx,i/fps,i)
    await j.visible()
    const timestamp = us(i/fps), keyFrame = i >= Math.round(nextKey*fps)
    if (keyFrame) nextKey += 2
    enc.push(new VideoFrame(canvas,{timestamp,duration:us((i+1)/fps)-timestamp}),{keyFrame})
    j.progress((i+1)/count * (j.sound ? .7 : .98))
    if (i%3 === 0) await sleep(0)
  }
  const {data:video,description:avcC,color} = await enc.finish()
  check(video.length === count, 'H.264 encoder dropped frames')
  const seen = new Set()
  for (const f of video) {
    f.index = Math.round(f.time * fps / 1e6)
    check(f.index >= 0 && f.index < count && !seen.has(f.index), 'Invalid frame timestamp')
    seen.add(f.index)
  }
  return {video,avcC,color}
}

// Measure encoder delay and recorder startup together. A short chirp in the
// discarded lead-in is located by decoding only the first half-second as ADTS.
const lead = .2, marker = .05
function chirp(t) { return .15 * Math.sin(2*Math.PI*(900*t + 50000*t*t)) }
function pcm(j) {
  const s = j.sound, rate = s.sampleRate, start = Math.round(rate*lead)
  const length = Math.round(rate*j.seconds)
  const frames = start + length + Math.ceil(.3*rate)
  const buffer = j.how === 'mixed' || j.how === 'live'
    ? j.ac.createBuffer(s.numberOfChannels,frames,rate) : null
  const planes = []
  for (let i=0;i<s.numberOfChannels;i++) {
    const x = buffer ? buffer.getChannelData(i) : new Float32Array(frames)
    for (let k=0;k<rate*.04;k++) x[Math.round(marker*rate)+k] = chirp(k/rate)
    x.set(s.getChannelData(i).subarray(0,length),start)
    planes.push(x)
  }
  return buffer || planes
}

async function align(j,a) {
  const {sampleRate:r,channels:c,asc,data} = a
  let skip = Math.round(lead*r) + a.priming
  try {
    const decoder = j.how === 'fast' ? new OfflineAudioContext(c,1,r) : j.ac
    const packets = []
    for (const b of data.slice(0,Math.ceil(.5*r/1024))) {
      const n = b.length+7
      packets.push(bytes(255,241,64 | ((asc[0]&7)<<3) | (asc[1]>>5),
        c<<6 | n>>11,n>>3,n<<5 | 31,252),b)
    }
    const buf = await Promise.race([
      decoder.decodeAudioData(join(packets).buffer),
      sleep(2500).then(() => null)
    ])
    if (!buf) throw new Error('AAC timing probe timed out')
    const x = buf.getChannelData(0), rate = buf.sampleRate
    let best = 0, pos = -1
    const ref = Float32Array.from({length:Math.floor(rate*.04)},(_,i) => chirp(i/rate))
    for (let i=0;i<Math.min(rate*.15,x.length-ref.length);i++) {
      let score = 0
      for (let k=0;k<ref.length;k+=4) score += ref[k]*x[i+k]
      if (score > best) { best = score; pos = i }
    }
    if (best > ref.length*.0006) skip = Math.round((pos/rate + lead-marker)*r)
  } catch { /* Fall back to the edit list or the first encoder timestamp. */ }
  const cut = Math.max(0,Math.floor(skip/1024)-1)
  a.priming = skip-cut*1024
  a.data = data.slice(cut,Math.ceil((skip+j.seconds*r)/1024))
  return a
}

async function soundtrack(j) {
  const enc = encoder(j,AudioEncoder,j.a), planes = pcm(j)
  const {sampleRate,numberOfChannels} = j.a
  for (let i=0;i<planes[0].length;i+=1024) {
    await j.visible()
    await enc.ready(8)
    const data = new Float32Array(1024*numberOfChannels)
    planes.forEach((x,c) => data.set(x.subarray(i,i+1024),1024*c))
    enc.push(new AudioData({format:'f32-planar',sampleRate,numberOfChannels,
      numberOfFrames:1024,timestamp:us(i/sampleRate),data}))
    if (i%16384 === 0) {
      j.progress(.7 + .28*i/planes[0].length)
      await sleep(0)
    }
  }
  const {data,description} = await enc.finish()
  check(data.length, 'No AAC output')
  const asc = description || u16(4096 | (sampleRate === 44100 ? 4 : 3)<<7 | numberOfChannels<<3)
  return align(j,{data:data.map(x => x.data),asc,sampleRate,channels:numberOfChannels,
    priming:Math.max(0,Math.round(-data[0].time*sampleRate/1e6))})
}

// Preserve the capture clock, including held frames. Cut any trailing video
// recorded while draining AAC and end the final sample on the frame boundary.
function livePicture(j,b) {
  const {data,keys,times,avcC} = read(b,false)
  const step = frameTicks(j.fps)
  const scale = Math.round(j.fps*step), duration = j.count*step
  const video = [], deltas = []
  let last = 0
  for (let i=0;i<data.length;i++) {
    const t = Math.round(times[i]*scale)
    if (t >= duration) break
    if (i) {
      check(t > last,'Live recorder produced out-of-order video')
      deltas.push(t-last)
    }
    video.push({data:data[i],key:keys[i]})
    last = t
  }
  deltas.push(duration-last)
  return {video,avcC,timing:{scale,duration,deltas}}
}

async function record(j,live) {
  const {ac,sound,canvas,ctx,fps,seconds,count} = j
  check(ac, 'Audio clock unavailable. Start recording from a tap.')
  for (let i=0;ac.state !== 'running';i++) {
    await j.visible()
    check(i < 150,'Tap to enable the audio clock.')
    await sleep(20)
  }
  await j.visible()
  let source, track
  const stream = new MediaStream()
  j.clean.push(() => stream.getTracks().forEach(t => t.stop()))
  if (sound) {
    const buf = pcm(j)
    const dest = ac.createMediaStreamDestination()
    stream.addTrack(dest.stream.getAudioTracks()[0])
    source = ac.createBufferSource()
    source.buffer = buf
    source.connect(dest)
    j.clean.push(() => { try { source.stop() } catch {} source.disconnect(); dest.disconnect() })
  }
  if (live) {
    await j.draw(ctx,0,0)
    await j.visible()
    track = canvas.captureStream(fps).getVideoTracks()[0]
    stream.addTrack(track)
  }
  const parts = []
  let stopped = false, rec, problem
  for (const mimeType of new Set(live ? [j.type] : [j.type,'audio/mp4','video/mp4'])) {
    if (mimeType !== j.type && !MediaRecorder.isTypeSupported(mimeType)) continue
    try {
      const r = new MediaRecorder(stream,{mimeType,audioBitsPerSecond:128000,
        ...(live && {videoBitsPerSecond:j.bitrate})})
      r.onstop = () => { stopped = true }
      r.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
      r.onerror = e => j.fail(e.error || new Error('MP4 recording failed'))
      r.start()
      rec = j.rec = r
      break
    } catch (e) {
      if (e.name !== 'NotSupportedError') throw e
      problem = e
    }
  }
  if (!rec) throw problem
  j.clean.push(() => { if (rec.state !== 'inactive') rec.stop() })
  const start = ac.currentTime
  source?.start(start)
  track?.requestFrame?.()
  let last = 0, previous = -1, stalled = 0
  const end = seconds + (sound ? lead+.25 : .06)
  for (;;) {
    await j.visible()
    const t = ac.currentTime-start
    stalled = t === previous ? stalled+1 : 0
    previous = t
    check(stalled < (live ? 600 : 120),'The audio clock stopped. Try recording again.')
    check(rec.state !== 'inactive', 'MP4 recording stopped early')
    const i = Math.min(count-1,Math.floor(t*fps))
    if (live && i > last) {
      await j.draw(ctx,i/fps,i)
      await j.visible()
      track.requestFrame?.()
      last = i
    }
    const fraction = Math.min(1,t/end)
    j.progress(live ? .98*fraction : .7+.28*fraction)
    if (t >= end) break
    await sleep(live ? 5 : 25)
  }
  rec.stop()
  for (let i=0;!stopped;i++) {
    await j.visible()
    check(i < 500,'Recorder did not finish writing the MP4.')
    await sleep(20)
  }
  j.rec = null
  const b = new Uint8Array(await new Blob(parts).arrayBuffer())
  await j.visible()
  const audio = sound ? await align(j,read(b,true)) : null
  return {...(live && livePicture(j,b)),audio}
}

async function run(j) {
  Object.assign(j,await plan(j))
  check(j.ok,j.why)
  await j.visible()
  const canvas = j.canvas = document.createElement('canvas')
  canvas.width = j.width
  canvas.height = j.height
  const release = () => { canvas.width = canvas.height = 0 }
  j.clean.push(release)
  j.ctx = canvas.getContext('2d',{alpha:false})
  check(j.ctx,'Unable to create the recording canvas')
  canvas.addEventListener('contextlost',()=>j.fail(new Error('Canvas lost. Retry at a smaller size.')),{once:true})
  j.progress(0)
  let result
  if (j.how === 'live') result = await record(j,true)
  else {
    result = await picture(j)
    release()
    await j.visible()
    if (j.how === 'mixed') Object.assign(result,await record(j,false))
    else if (j.sound) result.audio = await soundtrack(j)
  }
  await j.visible()
  const blob = new Blob(build({...j,...result},result.timing),{type:'video/mp4'})
  j.progress(1)
  return {blob,seconds:j.seconds,how:j.how}
}

export async function film({width,height,fps,seconds,draw,sound=null,
  bitrate=6000000,onProgress,signal}) {
  const abortError = () => new DOMException('Recording aborted','AbortError')
  if (signal?.aborted) throw abortError()
  const count = Math.round(seconds*fps)
  check(Number.isSafeInteger(count) && count > 0 && typeof draw === 'function','Invalid length or draw callback')
  if (sound) check([44100,48000].includes(sound.sampleRate) &&
    [1,2].includes(sound.numberOfChannels),'Use mono or stereo at 44100 or 48000 Hz')
  let ac, failure, reject, wake
  const failed = new Promise((_,no) => { reject = no })
  function fail(e) {
    if (!failure) { failure = e || new Error('Recording failed'); reject(failure) }
  }
  const abort = () => fail(abortError())
  const j = {width:even(width),height:even(height),fps,seconds:count/fps,count,
    draw,sound,bitrate,clean:[],fail,
    progress(p) { if (!failure) onProgress?.(p) },
    async visible() {
      while (!failure && G.document?.hidden) await new Promise(r => { wake = r })
      if (failure) throw failure
    }}
  // Keep user activation through construction AND resume, before probing codecs.
  if (AC && (sound || G.MediaRecorder)) {
    try {
      ac = new AC(sound ? {sampleRate:sound.sampleRate} : {})
      ac.resume().catch(() => {})
    } catch {}
  }
  j.ac = ac
  function visibility() {
    if (j.how !== 'live' && j.how !== 'mixed') {
      if (!G.document.hidden) wake?.()
      return
    }
    try {
      if (G.document.hidden) {
        if (j.rec?.state === 'recording') j.rec.pause()
        ac?.suspend().catch(fail)
      } else {
        if (j.rec?.state === 'paused') j.rec.resume()
        ac?.resume().catch(fail)
        wake?.()
      }
    } catch (e) { fail(e) }
  }
  signal?.addEventListener('abort',abort,{once:true})
  G.document?.addEventListener('visibilitychange',visibility)
  try {
    return await Promise.race([failed,run(j)])
  } finally {
    failure ||= abortError()
    signal?.removeEventListener('abort',abort)
    G.document?.removeEventListener('visibilitychange',visibility)
    wake?.()
    for (const clean of j.clean.reverse()) try { clean() } catch {}
    ac?.close().catch(() => {})
  }
}
