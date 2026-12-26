/* When it’s midnight where they are: pointcast.xyz/newyear/
 * By Astra (GPT-6.3), December 26, 2026. Every time comes from Intl and the zone’s own name. ?now=2026-12-31T20:59:50-08:00 sets the clock, to try it.
 * The list of people stays on their phone. */
'use strict'
const $ = id => document.getElementById(id)
const who=$('who'), where=$('where'), options=$('options')
const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.’']/g,'').trim()
const places = []
for (const line of `America/New_York|new jersey,-74,40,nj newark trenton jersey city|new york,-74,41,ny nyc buffalo manhattan brooklyn queens bronx usa united states|philadelphia,-75,40,philly pa pennsylvania|boston,-71,42,ma massachusetts|washington dc,-77,39,d.c. district of columbia|miami,-80,26,fl florida tampa orlando|atlanta,-84,34,ga georgia|raleigh,-79,36,nc north carolina charlotte|south carolina,-81,34,sc charleston|virginia,-77,38,va richmond|west virginia,-82,38,wv|maryland,-77,39,md baltimore|delaware,-76,40,de|connecticut,-73,42,ct hartford|rhode island,-71,42,ri providence|vermont,-73,44,vt|new hampshire,-72,43,nh|maine,-70,44,me|ohio,-83,40,oh columbus cleveland cincinnati
America/Detroit|detroit,-83,42,mi michigan
America/Indiana/Indianapolis|indianapolis,-86,40,in indiana indy
America/Kentucky/Louisville|louisville,-86,38,ky kentucky
America/Chicago|chicago,-88,42,il illinois|dallas,-97,33,tx texas san antonio|austin,-98,30,texas|houston,-95,30,texas|nashville,-87,36,tn tennessee|new orleans,-90,30,la louisiana nola|alabama,-87,33,al birmingham|arkansas,-92,35,ar little rock|mississippi,-90,32,ms jackson|st. louis,-90,39,mo missouri|kansas,-97,38,ks wichita|oklahoma,-98,35,ok tulsa|iowa,-94,42,ia des moines|omaha,-96,41,ne nebraska|north dakota,-97,47,nd fargo|south dakota,-97,44,sd sioux falls|minneapolis,-93,45,mn minnesota st paul|milwaukee,-88,43,wi wisconsin madison|pensacola,-87,30,florida
America/Denver|denver,-105,40,co colorado|utah,-112,41,ut salt lake city slc|new mexico,-107,35,nm albuquerque|montana,-112,47,mt|wyoming,-105,41,wy|el paso,-106,32,texas
America/Boise|boise,-116,44,id idaho
America/Phoenix|phoenix,-112,33,az arizona tucson
America/Los_Angeles|los angeles,-118,34,la lax california ca usa san diego|san francisco,-122,38,sf bay area california|seattle,-122,48,wa washington|portland,-123,46,or oregon|las vegas,-115,36,nv nevada
America/Anchorage|anchorage,-150,61,ak alaska
Pacific/Honolulu|honolulu,-158,21,hi hawaii
America/St_Johns|st. john’s,-53,48,newfoundland canada
America/Halifax|halifax,-64,45,nova scotia canada
America/Toronto|toronto,-79,44,ontario canada|montréal,-74,46,montreal quebec canada
America/Edmonton|calgary,-114,51,alberta canada
America/Vancouver|vancouver,-123,49,bc british columbia canada
America/Mexico_City|mexico city,-99,19,cdmx méxico
America/Cancun|cancún,-87,21,mexico
America/Havana|havana,-82,23,cuba
America/Jamaica|kingston,-77,18,jamaica
America/Puerto_Rico|san juan,-66,18,pr puerto rico
America/Santo_Domingo|santo domingo,-70,18,dominican republic
America/Costa_Rica|san josé,-84,10,costa rica
America/Panama|panama city,-80,9
America/Bogota|bogotá,-74,5,colombia
America/Lima|lima,-77,-12,peru
America/Caracas|caracas,-67,10,venezuela
America/Guayaquil|quito,-78,0,ecuador
America/La_Paz|la paz,-68,-16,bolivia
America/Santiago|santiago,-71,-33,chile
America/Argentina/Buenos_Aires|buenos aires,-58,-35,argentina
America/Montevideo|montevideo,-56,-35,uruguay
America/Sao_Paulo|são paulo,-47,-24,brazil brasil|rio de janeiro,-43,-23,brazil brasil
America/Manaus|manaus,-60,-3,brazil
Atlantic/Reykjavik|reykjavík,-22,64,iceland
Atlantic/Azores|azores,-26,38,portugal
Atlantic/Cape_Verde|praia,-24,15,cape verde
Europe/London|london,0,51,uk britain england united kingdom|manchester,-2,53,england uk|edinburgh,-3,56,scotland uk
Europe/Dublin|dublin,-6,53,ireland
Europe/Lisbon|lisbon,-9,39,portugal
Europe/Madrid|madrid,-4,40,spain|barcelona,2,41,spain
Europe/Paris|paris,2,49,france
Europe/Rome|rome,12,42,italy roma
Europe/Berlin|berlin,13,52,germany deutschland
Europe/Amsterdam|amsterdam,5,52,netherlands holland
Europe/Brussels|brussels,4,51,belgium
Europe/Zurich|zürich,9,47,switzerland
Europe/Vienna|vienna,16,48,austria
Europe/Prague|prague,14,50,czechia czech republic
Europe/Warsaw|warsaw,21,52,poland
Europe/Budapest|budapest,19,47,hungary
Europe/Stockholm|stockholm,18,59,sweden
Europe/Oslo|oslo,11,60,norway
Europe/Copenhagen|copenhagen,13,56,denmark
Europe/Helsinki|helsinki,25,60,finland
Europe/Athens|athens,24,38,greece
Europe/Kyiv|kyiv,31,50,ukraine kiev
Europe/Istanbul|istanbul,29,41,turkey türkiye
Europe/Moscow|moscow,38,56,russia
Africa/Casablanca|casablanca,-8,34,morocco
Africa/Cairo|cairo,31,30,egypt
Africa/Accra|accra,0,6,ghana
Africa/Dakar|dakar,-17,15,senegal
Africa/Lagos|lagos,3,6,nigeria
Africa/Nairobi|nairobi,37,-1,kenya
Africa/Addis_Ababa|addis ababa,39,9,ethiopia
Africa/Johannesburg|johannesburg,28,-26,south africa joburg|cape town,18,-34,south africa
Asia/Jerusalem|jerusalem,35,32,israel
Asia/Beirut|beirut,36,34,lebanon
Asia/Riyadh|riyadh,47,25,saudi arabia
Asia/Dubai|dubai,55,25,uae united arab emirates
Asia/Tehran|tehran,51,36,iran
Asia/Kabul|kabul,69,35,afghanistan
Asia/Karachi|karachi,67,25,pakistan
Asia/Kolkata|mumbai,73,19,india bombay|new delhi,77,29,india|bengaluru,78,13,india bangalore
Asia/Colombo|colombo,80,7,sri lanka
Asia/Kathmandu|kathmandu,85,28,nepal
Asia/Dhaka|dhaka,90,24,bangladesh
Asia/Yangon|yangon,96,17,myanmar burma
Asia/Bangkok|bangkok,101,14,thailand
Asia/Ho_Chi_Minh|ho chi minh city,107,11,saigon vietnam
Asia/Singapore|singapore,104,1,sg
Asia/Kuala_Lumpur|kuala lumpur,102,3,malaysia
Asia/Jakarta|jakarta,107,-6,indonesia
Asia/Makassar|bali,115,-8,indonesia
Asia/Manila|manila,121,15,philippines
Asia/Hong_Kong|hong kong,114,22,hk china
Asia/Shanghai|beijing,116,40,china|shanghai,121,31,china
Asia/Taipei|taipei,122,25,taiwan
Asia/Seoul|seoul,127,38,south korea
Asia/Tokyo|tokyo,140,36,japan
Asia/Yekaterinburg|yekaterinburg,61,57,russia
Asia/Novosibirsk|novosibirsk,83,55,russia
Asia/Yakutsk|yakutsk,130,62,russia
Asia/Vladivostok|vladivostok,132,43,russia
Asia/Anadyr|anadyr,178,65,russia
Australia/Perth|perth,116,-32,australia
Australia/Eucla|eucla,129,-32,australia
Australia/Darwin|darwin,131,-12,australia
Australia/Adelaide|adelaide,139,-35,australia
Australia/Brisbane|brisbane,153,-27,australia queensland
Australia/Sydney|sydney,151,-34,australia nsw
Australia/Melbourne|melbourne,145,-38,australia victoria
Pacific/Auckland|auckland,175,-37,nz new zealand
Pacific/Chatham|chatham islands,-177,-44,new zealand
Pacific/Fiji|suva,178,-18,fiji
Pacific/Guam|guam,145,13
Pacific/Apia|apia,-172,-14,samoa
Pacific/Kiritimati|kiritimati,-157,2,kiribati christmas island
Pacific/Tahiti|tahiti,-150,-18,french polynesia
Pacific/Pago_Pago|pago pago,-171,-14,american samoa
Etc/GMT+12|baker island,-176,0,howland island`.split('\n')) {
  const [zone,...entries] = line.split('|')
  for (const entry of entries) {
    const [name,x,y,extra=''] = entry.split(',')
    places.push({zone,name,x:+x,y:+y,extra,terms:clean(extra)})
  }
}
const start = Date.now()
const test = Date.parse((new URLSearchParams(location.search).get('now') || '').replace(/ (\d\d:\d\d)$/,'+$1'))
const now = () => Date.now() + (Number.isFinite(test) ? test-start : 0)
const phoneZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
let local,clock,day,short
const format=o=>new Intl.DateTimeFormat('en-US',{timeZone:local,...o})
const time = t => clock.format(t).replace(/\s+/g,' ').toLowerCase()
const cache = new Map()
function midnight(zone,year) {
  const key=zone+year
  if (cache.has(key)) return cache.get(key)
  let fmt
  const fields={year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}
  try { fmt=new Intl.DateTimeFormat('en-US',{...fields,timeZone:zone}) }
  catch (e) {
    const old={'Europe/Kyiv':'Europe/Kiev','Asia/Yangon':'Asia/Rangoon','Asia/Kathmandu':'Asia/Katmandu'}[zone]
    if (!old) throw e
    fmt=new Intl.DateTimeFormat('en-US',{...fields,timeZone:old})
  }
  // Solve for the instant whose local calendar reads January 1 at 00:00.
  const target=Date.UTC(year,0,1)
  let t=target
  for (let i=0;i<5;i++) {
    const d={}
    for (const p of fmt.formatToParts(t)) d[p.type]=+p.value
    const delta=target-Date.UTC(d.year,d.month-1,d.day,d.hour%24,d.minute)
    if (!delta) { cache.set(key,t); return t }
    t+=delta
  }
  throw Error('no midnight in '+zone)
}
const me={}
let year,first,last
function season(t) {
  local=phoneZone()
  clock=format({hour:'numeric',minute:'2-digit',hour12:true})
  day=format({weekday:'long'})
  short=format({weekday:'short'})
  me.zone=local
  me.name=local.split('/').pop().replaceAll('_',' ').toLowerCase()
  const home=places.find(p=>p.zone===local && p.name===me.name) ||
    places.find(p=>p.zone===local) || places.find(p=>clean(p.name)===clean(me.name)) ||
    places.find(p=>{
      try { return format({timeZone:p.zone}).resolvedOptions().timeZone===local }
      catch { return false }
    })
  year=new Date(t-60*3600000).getUTCFullYear()+1
  $('tonight').textContent='new year · '+year
  $('status').textContent=''
  for (const p of [...places,me]) p.at=midnight(p.zone,year)
  first=places.find(p=>p.zone==='Pacific/Kiritimati').at
  last=places.at(-1).at
  me.x=home?.x ?? Math.max(-177,Math.min(177,(Date.UTC(year,0,1)-me.at)/240000))
  me.y=home?.y ?? 0
  $('before').textContent='still '+(year-1)
  $('after').textContent='already '+year
}
season(now())
const key='midnight.people.1'
let saved=[], selected=null, added=false, matches=[], active=-1, passed
let snapshot
function reloadList(){
  if (!$('storage').hidden) return
  try {
    const raw=localStorage.getItem(key)||'[]'
    if(raw===snapshot)return
    snapshot=raw
    saved=[]
    for (const [name,city] of JSON.parse(raw)) {
    const p=places.find(q=>q.name===city)
    if (p && typeof name==='string' && name.trim()) saved.push({name,p})
  }
} catch { $('storage').hidden=false }
}
reloadList()
function sync(){
  const old=saved
  reloadList()
  if(old!==saved) render()
}
addEventListener('storage',sync)
addEventListener('pageshow',sync)
function store() {
  try { localStorage.setItem(key,snapshot=JSON.stringify(saved.map(s=>[s.name,s.p.name]))) }
  catch { $('storage').hidden=false }
}
function message(s='') {
  $('message').textContent=s
  $('message').hidden=!s
}
function closeList() {
  options.hidden=true
  where.setAttribute('aria-expanded','false')
  where.removeAttribute('aria-activedescendant')
  active=-1
}
function highlight(i) {
  active=i
  Array.from(options.children).forEach((el,k)=>el.setAttribute('aria-selected',k===i))
  where.setAttribute('aria-activedescendant','opt'+i)
  fitList()
}
// Keep the list in the part of the screen the keyboard leaves free
function fitList() {
  if (options.hidden) return
  const v=window.visualViewport, top=v?.offsetTop || 0
  const r=where.getBoundingClientRect()
  const above=r.top-top-12
  const below=top+(v?.height || innerHeight)-r.bottom-12
  const up=below<148 && above>below
  options.style.top=up?'auto':'calc(100% + 6px)'
  options.style.bottom=up?'calc(100% + 6px)':'auto'
  options.style.maxHeight=Math.min(265,Math.max(52,up?above:below))+'px'
  const el=options.children[active]
  if (!el) return
  const y=el.offsetTop
  if (y<options.scrollTop) options.scrollTop=y
  else if (y+el.offsetHeight>options.scrollTop+options.clientHeight)
    options.scrollTop=y+el.offsetHeight-options.clientHeight
}
for (const viewport of [window,window.visualViewport]) {
  viewport?.addEventListener('resize',fitList)
  viewport?.addEventListener('scroll',fitList,{passive:true})
}
function search() {
  closeList()
  const q=clean(where.value)
  if (!q) { matches=[]; return }
  function score(p) {
    const n=clean(p.name), a=' '+p.terms
    if (q==='la' && n==='los angeles') return 0
    if (q.length>2 && n.startsWith(q+' ')) return .5
    return n===q ? 0 : (a+' ').includes(' '+q+' ') ? 1 :
      n.startsWith(q) ? 2 : (' '+n).includes(' '+q) ? 3 :
      a.includes(' '+q) ? 4 : n.includes(q) ? 5 : 6
  }
  matches=places.filter(p=>score(p)<6).sort((a,b)=>score(a)-score(b)).slice(0,10)
  options.replaceChildren()
  matches.forEach((p,i)=>{
    const el=document.createElement('div')
    el.textContent=p.name
    el.id='opt'+i
    el.setAttribute('role','option')
    el.onmousedown=e=>e.preventDefault()
    el.onclick=()=>choose(p)
    options.append(el)
  })
  if (!matches.length) {
    message('try a nearby city.')
    return
  }
  options.hidden=false
  where.setAttribute('aria-expanded','true')
  highlight(0)
}
function choose(p,name=who.value,done=false) {
  closeList()
  message()
  selected=p
  who.value=name
  where.value=p.name
  if (document.activeElement===where) where.blur()
  update(done)
}
where.oninput=()=>{
  message()
  selected=null
  update(false)
  search()
}
where.onfocus=()=>{ if (where.value && !selected) search() }
function outside(e) {
  if (e.target!==where && !options.contains(e.target)) closeList()
}
document.addEventListener('pointerdown',outside,true)
document.addEventListener('focusin',outside,true)
where.onkeydown=e=>{
  if (e.isComposing) return
  if (e.key==='Escape') { closeList(); return }
  if (e.key==='ArrowDown' || e.key==='ArrowUp') {
    e.preventDefault()
    if (options.hidden) search()
    else highlight((active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length)
  } else if (!options.hidden && (e.key==='Enter'||e.key==='Tab')) {
    if (e.shiftKey) { closeList();return }
    e.preventDefault()
    choose(matches[active])
    $('add').focus({preventScroll:true})
  }
}
who.oninput=()=>{
  if(selected===me){
    selected=places.find(p=>p.zone===local&&p.name===where.value)
    if(!selected)where.value=''
  }
  message();update(false)
}
function update(done) {
  added=done
  $('add').classList.toggle('extra',done)
  $('add').lastElementChild.textContent=done?'add someone else':'put them on the list'
  $('answer').hidden=!selected
  paint()
  if (!selected) return
  const name=who.value.trim()
  $('video').hidden=!name
  $('video').href='/clips/for/'+encodeURIComponent(name.replace(/\s+/g,'_'))+'?say=newyear'
  passed=undefined
  answer(now())
}
$('form').onsubmit=e=>{
  e.preventDefault()
  if (added) {
    selected=null
    who.value=where.value=''
    update(false)
    who.focus()
    return
  }
  const name=who.value.trim()
  if (!name) { who.focus(); message('a name, please.'); return }
  if (!selected && clean(where.value)) {
    search()
    if (matches.length===1 || matches.some(p=>clean(p.name)===clean(where.value))) choose(matches[0])
  }
  if (!selected) { where.focus(); message('choose a place from the list.'); return }
  if (!saved.some(s=>s.name===name && s.p===selected)) saved.push({name,p:selected})
  store()
  render()
  update(true)
  $('status').textContent=name+' is on the list.'
  $('sentence').focus({preventScroll:true})
  $('answer').scrollIntoView({block:'nearest'})
}
function answer(t) {
  const p=selected
  if (!p) return
  const left=Math.ceil((p.at-t)/1000), past=left<=0
  if (past!==passed) {
    passed=past
    const here=p===me
    const el=$('sentence')
    const big=document.createElement('em')
    big.textContent=past?year:time(p.at)
    if (past) el.replaceChildren('it’s already ',big,here?' here.':' there.')
    else el.replaceChildren(here?'your midnight is ':'midnight in '+p.name+' is ',
      big,here?' on ':' for you, ',day.format(p.at).toLowerCase()+'.')
    $('remind').hidden=past
  }
  const units=[[86400,'day'],[3600,'hour'],[60,'minute'],[1,'second']]
  let n=left
  const parts=[]
  for (const [size,word] of units) {
    const count=Math.floor(n/size)
    if (count>0) parts.push(count+' '+word+(count===1?'':'s'))
    n%=size
  }
  $('remind').hidden=left<=300
  const line=past?'happy new year, '+(who.value.trim()||p.name)+'.':'in '+parts.join(', ')+'.'
  if($('until').textContent!==line)$('until').textContent=line
}
let list=[],pins,next
function render() {
  pins=new Set([me,...saved.map(s=>s.p)])
  next=0
  list=[...saved,{name:'you',p:me}].sort((a,b)=>a.p.at-b.p.at)
  $('rows').replaceChildren()
  list.forEach(({name,p},i)=>{
    const row=document.createElement('div')
    row.className='row'
    const pick=document.createElement('button')
    pick.className='pick'
    const stamp=document.createElement('time')
    stamp.dateTime=new Date(p.at).toISOString()
    const when=document.createElement('small')
    when.textContent=short.format(p.at).toLowerCase()
    stamp.append(when,time(p.at))
    stamp.setAttribute('aria-label',day.format(p.at)+' '+time(p.at))
    const text=document.createElement('span'), b=document.createElement('b')
    b.textContent=name
    text.append(b,', '+p.name)
    pick.append(stamp,text)
    pick.onclick=()=>{
      choose(p,p===me?'':name,true)
      $('sentence').focus()
      $('answer').scrollIntoView({block:'center'})
    }
    row.append(pick)
    if (p!==me) {
      const remove=document.createElement('button')
      remove.className='remove'
      remove.setAttribute('aria-label','remove '+name+' in '+p.name)
      remove.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>'
      remove.onclick=()=>{
        saved.splice(saved.indexOf(list[i]),1)
        store()
        if (p===selected && who.value.trim()===name) update(false)
        render()
        $('rows').children[Math.min(i,list.length-1)].firstChild.focus()
        $('status').textContent=name+' removed.'
      }
      row.append(remove)
    }
    row.classList.toggle('lit',p.at<=now())
    $('rows').append(row)
  })
}
render()
const iso=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')
const escapeText=s=>s.replace(/[\\,;]/g,c=>'\\'+c).replace(/\r?\n/g,'\\n')
function fold(s) {
  let line='',out='',len=0
  const encoder=new TextEncoder()
  for (const c of s) {
    const n=encoder.encode(c).length
    if (len+n>75) {out+=line+'\r\n';line=' ';len=1}
    line+=c
    len+=n
  }
  return out+line
}
$('remind').onclick=e=>{
  const p=selected, t=p.at
  if (t<=now()) {e.preventDefault();return}
  // An iPhone opens an event straight from an address, but not from a file a page made. Only the place goes in the address, not who it's for.
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) {
    $('remind').removeAttribute('download')
    $('remind').href='/api/midnight-ics?'+new URLSearchParams({place:p.name,at:String(t/1000)})
    return
  }
  const title=escapeText('midnight in '+p.name+(who.value.trim()?' for '+who.value.trim():''))
  const url=who.value.trim()?'https://pointcast.xyz'+$('video').getAttribute('href'):'https://pointcast.xyz/sparkler/'
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//midnight//new year//EN',
    'BEGIN:VEVENT','UID:'+Date.now()+'-'+Math.random().toString(36).slice(2)+'@pointcast.xyz',
    'DTSTAMP:'+iso(Date.now()),'DTSTART:'+iso(t),'DTEND:'+iso(t+300000),
    'SUMMARY:'+title,'URL:'+url,'DESCRIPTION:'+escapeText(url),
    'BEGIN:VALARM','TRIGGER:-PT5M','ACTION:DISPLAY','DESCRIPTION:'+title,
    'END:VALARM','END:VEVENT','END:VCALENDAR','']
  const href=URL.createObjectURL(new Blob([lines.map(fold).join('\r\n')],{type:'text/calendar;charset=utf-8'}))
  $('remind').href=href
  setTimeout(()=>URL.revokeObjectURL(href),60000)
}
const map=$('map'), ctx=map.getContext('2d')
const layer=document.createElement('canvas'), ink=layer.getContext('2d')
let painted
const mask=`00000VF_-00000000000
00003____m1m00000000
000V7u7__W00080_0000
001_WV1_-0000n____00
1__m7dmV-00_01_____u
7____nu__W3-________
1____08VW07R________
0u__y3W400FH______v0
0m7_-3m0026V______30
401__dy00D4_______20
G00____003V______z00
000V_Vn003_______z00
000__du001_uS____v00
000___W007YyS____X00
000V_-0047FNy___yW00
000V_-0000u7____yY00
0007_y0003y1____yS00
0007_u0007______-000
0003y8000F_-yV__y000
0000u0000V___Z__w000
0G00Sc000____n-_0000
0800FYu00___l0yU2000
00001m406___y0OF2000
00000G000V__u0OB20W0
00000Fy00F__-0001000
000003-007__y0C49000
0G0003_W007_u00CS000
000007_W007_u006w000
000007_y003_m006QE00
000007__W03_W00203W0
000003__003_W00000m0
000003__003_W0000D00
C00001_-003_Y0000v00
060000_-003_60003_W1
000000Vy003_4000F_m0
000000_u001_4000F_u0
000000_m001-0000F_u0
000000_W001y0000F_u0
000000_0000u0000E7m0
000000-00000000003m0
000001y0000000000002
000001u00000000000W4
m00001u0000000000008
000001m0000000000000
000001m0000000000000
000000m0000000000000
00000000000000000000`.replace(/\s/g,'')
const land=[]
for (let i=0;i<120*47;i++) {
  const bits='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'.indexOf(mask[Math.floor(i/6)])
  if (!(bits & (32>>(i%6)))) continue
  const x=i%120*3-178.5, y=81-Math.floor(i/120)*3
  let best=Infinity, near
  for (const p of places) {
    const d=(x-p.x)**2+((y-p.y)*.72)**2
    if (d<best) {best=d; near=p}
  }
  land.push({x,y,near,r:Math.random()})
}
function prepare(canvas) {
  const scale=Math.min(3,devicePixelRatio||1), w=canvas.clientWidth,h=canvas.clientHeight
  canvas.width=Math.round(w*scale)
  canvas.height=Math.round(h*scale)
  const c=canvas.getContext('2d')
  c.scale(scale,scale)
  return c
}
function dot(c,x,y,r,color) {
  c.beginPath()
  c.fillStyle=color
  c.arc(x,y,r,0,2*Math.PI)
  c.fill()
}
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color)
  g.addColorStop(1,color.slice(0,7)+'00')
  dot(c,x,y,r,g)
}
function star(c,x,y,r) {
  c.fillStyle='#fff4cd'
  c.beginPath()
  c.moveTo(x,y-r)
  for (const [a,b] of [[.68,0],[0,1],[-.68,0],[0,-1]]) c.quadraticCurveTo(x,y,x+a*r,y+b*r)
  c.fill()
}
function fire(c,x,y,r,f,seed) {
  c.save()
  c.translate(x,y)
  c.globalAlpha=Math.min(1,6*f,3*(1-f))
  glow(c,0,0,r,'#ffbd6338')
  c.lineCap='round'
  for (let k=0;k<23;k++) {
    const a=k*2.4+seed, length=r*(.58+.42*Math.sin(k*45)**2)
    const d=length*(1-(1-f)**3)
    const u=Math.cos(a), v=Math.sin(a), tail=d*(.2+.77*f)
    const color=k%3?'#ffd38b':'#fff8d7'
    c.strokeStyle=color
    c.lineWidth=Math.max(.7,r/30)
    c.beginPath()
    c.moveTo(tail*u,tail*v+r*f*f*.12)
    c.quadraticCurveTo(d*u*.8,d*v*.8,d*u,d*v+r*f*f*.3)
    c.stroke()
    dot(c,d*u,d*v+r*f*f*.3,Math.max(.8,r/34),color)
  }
  c.restore()
}
let w,h,unit
function resize() {
  const sky=$('sky'), c=prepare(sky)
  for (let i=0;i<sky.clientWidth*sky.clientHeight/2900;i++) {
    const x=Math.random()*sky.clientWidth,y=Math.random()*sky.clientHeight
    c.globalAlpha=(.15+Math.random()*.65)*(1-y/sky.clientHeight*.85)
    if (i%24) dot(c,x,y,.35+Math.random()*.8,'#e2edff')
    else star(c,x,y,2+Math.random()*3)
  }
  const b=$('burst'), bc=prepare(b), s=b.clientWidth
  fire(bc,.48*s,.46*s,.45*s,.48,1)
  star(bc,.88*s,.17*s,.072*s)
  star(bc,.8*s,.86*s,.05*s)
  prepare(map)
  layer.width=map.width
  layer.height=map.height
  ink.setTransform(ctx.getTransform())
  painted=null
  w=map.clientWidth
  h=map.clientHeight
  unit=w/124
  paint()
}
const X=x=>w/2+x*unit/3
const Y=y=>h/2+(12-y)*unit/3
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches, phase=.482, prev=performance.now(), live=false
function mode() {
  $('preview').dataset.paused=paused
  $('preview').setAttribute('aria-label',(paused?'play':'pause')+' midnight preview')
}
mode()
$('preview').onclick=()=>{paused=!paused;mode();paint()}
reduce.onchange=()=>{paused=reduce.matches;mode();paint()}
function paint() {
  if(!layer.width||!layer.height)return // not measured yet
  const t=now(), m=performance.now()
  live=t>=first
  if (!live && !paused) phase=(phase+Math.min(m-prev,200)/96000)%1
  prev=m
  const instant=live?t:first+phase*(last-first)
  const meridian=(midnight('UTC',year)-instant)/240000
  const line=X(meridian>135 ? 135+(meridian-135)*.6 : meridian)
  ctx.clearRect(0,0,w,h)
  ctx.save()
  ctx.translate(line,h/2)
  ctx.scale(1,2.65)
  glow(ctx,0,0,unit*10,'#ffcb704d')
  ctx.restore()
  // Only repaint the land when another civil time zone crosses midnight.
  const count=places.reduce((n,p)=>n+(p.at<=instant),0)
  if (count!==painted) {
    painted=count
    ink.clearRect(0,0,w,h)
    const blue=['#598bd2','#8bb8f1','#b0d8ff'],gold=['#ec9948','#ffca72','#fff0bd']
    for (const p of land) {
      const x=X(p.x),y=Y(p.y),lit=p.near.at<=instant
      const color=(lit?gold:blue)[Math.floor(p.r*3)]
      dot(ink,x,y,unit*(.29+.09*p.r),color)
      if (lit && p.r>.88) glow(ink,x,y,unit*1.9,'#ffb74866')
    }
  }
  ctx.drawImage(layer,0,0,w,h)
  ctx.save()
  ctx.shadowBlur=10
  ctx.shadowColor='#ffba65'
  ctx.strokeStyle='#ffdf99'
  ctx.lineWidth=Math.max(1,unit*.26)
  ctx.beginPath()
  ctx.moveTo(line,unit*2)
  ctx.lineTo(line,h-unit*2)
  ctx.stroke()
  star(ctx,line,unit*2,unit*1.8)
  star(ctx,line,h-unit*2,unit*1.5)
  ctx.restore()
  const anim=live ? !reduce.matches : !paused
  const a=anim?m/1000:1.3
  star(ctx,line,unit*3+(h-unit*6)*((a/8)%1),unit*1.3)
  const towns=places.filter(p=>instant>=p.at && instant-p.at<3600000 && !pins.has(p))
  for (let i=0;i<Math.min(3,towns.length);i++) {
    const f=(a*.37+i*.37)%1
    const p=towns[(Math.floor(a*.37+i*.37)*3+i)%towns.length]
    fire(ctx,X(p.x),Y(p.y)-unit*2,unit*(i===0?5:3.6),f,i)
  }
  if (selected && selected!==me) {
    const x=X(me.x),y=Y(me.y),u=X(selected.x),v=Y(selected.y)
    ctx.save()
    ctx.strokeStyle='#fff5dede'
    ctx.lineWidth=Math.max(1,unit*.26)
    ctx.setLineDash([unit*.6,unit*.9])
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.quadraticCurveTo((x+u)/2,Math.max(-h*.12,Math.min(y,v)-h*.3),u,v)
    ctx.stroke()
    ctx.restore()
  }
  for (const p of selected&&!pins.has(selected)?[...pins,selected]:pins) {
    const x=X(p.x),y=Y(p.y),r=Math.max(3,unit*.84)
    const recent=t>=p.at && t-p.at<60000
    const color=p.at<=t?'#ffda88':'#fff8e8'
    dot(ctx,x,y,r*1.8,'#152445cb')
    dot(ctx,x,y,r,color)
    if (p===me) dot(ctx,x,y,r*.52,'#22335a')
    if (recent) fire(ctx,x,y,r*7,reduce.matches ? .45 : (.12+(t-p.at)/2400)%1,3)
    if (p===selected) {
      ctx.strokeStyle=color
      ctx.lineWidth=1.25
      ctx.beginPath()
      ctx.arc(x,y,r*2.2,0,2*Math.PI)
      ctx.stroke()
    }
  }
}
let visible=true,timer
function tick(force=false){
  if(document.hidden)return
  const t=now()
  if(phoneZone()!==local||t>=Date.UTC(year,0,3,12)){
    painted=null
    season(t)
    if(selected===me)where.value=me.name
    passed=undefined
    render()
  }
  answer(t)
  const hits=[]
  while(next<list.length&&list[next].p.at<=t){
    const {p,name}=list[next]
    const row=$('rows').children[next++]
    if(t-p.at<60000&&!row.classList.contains('lit'))hits.push(name)
    row.classList.add('lit')
  }
  if(hits.length)$('status').textContent='happy new year, '+(hits.length>4?'everyone':hits.join(', '))+'.'
  const active=t>=first,done=t>=last+60000
  $('preview').hidden=active
  $('live').hidden=!active
  $('live').textContent=done?'arrived':'live'
  map.setAttribute('aria-label',done?'everywhere is in '+year:(active?'live':'preview')+' map. gold means '+year+'.')
  if(visible&&(force||painted==null||active!==live||active&&t<last+61000))paint()
}
window.addEventListener('resize',resize)
// inside some apps a page opens before it has a size: measure again as soon as it gets one
if (window.ResizeObserver) new ResizeObserver(()=>{if(map.clientWidth!==w||map.clientHeight!==h)resize()}).observe(map)
// Safari can hand back a page that slept through midnight
function refresh() {
  if (document.hidden) return
  tick(true)
  paint()
  fitList()
}
document.addEventListener('visibilitychange',refresh)
window.addEventListener('pageshow',refresh)
window.addEventListener('focus',refresh)
resize()
tick()
new IntersectionObserver(([e])=>{
  visible=e.isIntersecting
  if(visible)paint()
}).observe(map)
let second
function pulse(){
  clearTimeout(timer)
  if(document.hidden)return
  const t=now(),s=Math.floor(t/1000)
  const fresh=s!==second
  if(fresh){second=s;tick()}
  const move=visible&&(live?!reduce.matches&&t<last+60000&&t%900000<60000:!paused)
  if(move&&!fresh)paint()
  timer=setTimeout(pulse,Math.min(move?100:1000,(s+1)*1000-now()))
}
document.addEventListener('visibilitychange',pulse)
window.addEventListener('pageshow',pulse)
pulse()
