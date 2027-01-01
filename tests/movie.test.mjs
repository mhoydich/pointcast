// Astra's own tests for public/weightless/movie.js, which turns a drawn film into an MP4 on somebody's phone.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

// Also works on Node versions that default .js to CommonJS outside a package.
const src = await readFile(new URL('../public/weightless/movie.js',import.meta.url))
const {mux,canFilm,film} = await import('data:text/javascript;base64,'+src.toString('base64'))
const u = (b,p) => b.readUInt32BE(p)
function boxes(b,p=0) {
  const result = []
  while (p < b.length) {
    const n = u(b,p)
    assert.ok(n >= 8 && p+n <= b.length)
    result.push([b.toString('ascii',p+4,p+8),b.subarray(p+8,p+n)])
    p += n
  }
  return result
}
const children = (b,p) => Object.fromEntries(boxes(b,p))
const list = b => Array.from({length:b.length/4-1},(_,i) => u(b,4+i*4))
const avcC = Buffer.from([1,100,0,40,255,225,0,1,103,1,0,1,104])
const video = Array.from({length:5},(_,i) => ({
  key:i%3===0,data:Buffer.alloc(i+2,100+i)
}))
const options = {width:1080,height:1350,fps:25,video,avcC}

for (const rate of [0,44100,48000]) test('MP4 with '+(rate || 'no')+' audio',() => {
  const priming = 2112
  const count = Math.ceil((priming+rate/5)/1024)
  const audio = rate ? {
    sampleRate:rate,channels:2,priming,
    asc:Buffer.from([rate===44100 ? 18 : 17,rate===44100 ? 16 : 144]),
    data:Array.from({length:count},(_,i) => Buffer.alloc(3+i%4,i+1))
  } : null
  const file = Buffer.from(mux({...options,audio}))
  const top = boxes(file)
  assert.deepEqual(top.map(x => x[0]),['ftyp','moov','mdat'])
  const moov = top[1][1], mv = children(moov).mvhd
  const scale = u(mv,12), duration = u(mv,16)
  assert.equal(duration/scale,.2)
  const tracks = boxes(moov).filter(x => x[0]==='trak')
  assert.equal(tracks.length,rate ? 2 : 1)
  const ranges = []
  for (const [,body] of tracks) {
    const {tkhd,mdia,edts} = children(body)
    const {mdhd,hdlr,minf} = children(mdia)
    const v = hdlr.toString('ascii',8,12)==='vide'
    const samples = v ? video.map(x => x.data) : audio.data
    const t = children(children(minf).stbl)
    assert.equal(u(tkhd,20),duration)
    assert.equal(u(mdhd,12),v ? scale : rate)
    assert.equal(u(mdhd,16),v ? duration : count*1024)
    assert.deepEqual(list(t.stts),[1,samples.length,v ? scale/25 : 1024])
    assert.deepEqual(list(t.stsc),[1,1,1,1])
    assert.deepEqual(list(t.stsz),[0,samples.length,...samples.map(x=>x.length)])
    const [n,...offsets] = list(t.stco)
    assert.equal(n,samples.length)
    assert.equal(offsets.length,n)
    offsets.forEach((p,i) => {
      const end = p+samples[i].length
      assert.deepEqual(file.subarray(p,end),samples[i])
      ranges.push([p,end])
    })
    const entry = children(t.stsd,8)
    if (v) {
      assert.deepEqual(list(t.stss),[2,1,4])
      assert.equal(edts,undefined)
      const info = children(entry.avc1,78)
      assert.deepEqual(info.avcC,avcC)
      assert.equal(info.colr.toString('hex'),'6e636c7800010001000100')
    } else {
      assert.deepEqual(list(children(edts).elst),[1,duration,priming,65536])
      assert.equal(u(entry.mp4a,24),rate*65536)
      assert.ok(children(entry.mp4a,28).esds.includes(Buffer.from([5,2,...audio.asc])))
    }
  }
  let pos = file.length-top[2][1].length
  for (const [p,end] of ranges.sort((a,b) => a[0]-b[0])) {
    assert.equal(p,pos)
    pos = end
  }
  assert.equal(pos,file.length)
})

test('fractional frame rate',() => {
  const file = Buffer.from(mux({...options,fps:30000/1001}))
  const mv = children(children(file).moov).mvhd
  assert.equal(u(mv,16)/u(mv,12),5*1001/30000)
})

test('the color label says what the encoder did',() => {
  const file = Buffer.from(mux({...options,color:{primaries:'bt709',transfer:'iec61966-2-1',matrix:'bt709',fullRange:true}}))
  assert.ok(file.includes(Buffer.from('636f6c726e636c78' + '0001000d000180','hex')))
})

test('no browser and pre-aborted export',async () => {
  assert.equal((await canFilm(options)).how,'none')
  const c = new AbortController()
  c.abort()
  await assert.rejects(film({signal:c.signal}),{name:'AbortError'})
})
