import {readCollection,verifyFile,verifyStamp} from '../apps/collection-proof.js';

// Each edition keeps its own pinned manifest. An older poster link never
// needs a newer receipt or even the edition index in order to work.
const editions = new Map([
  ['gift-wrap', {title:'Gift Wrap', file:'gift-wrap/manifest.json', receipt:'gift-wrap/receipt.json', count:8,
    hash:'454d93b85186ca3e8f50891db1d4a226c75116ddd7da9d176946f60eeae0258c', series:'GIFT WRAP · EIGHT SHEETS OF PAPER WITH NOUNS', download:'Gift-Wrap-'}],
  ['storybook', {title:'Storybook', file:'storybook/manifest.json', receipt:'storybook/receipt.json', count:8,
    hash:'6a4324051ac32cb98edb7e9381b7a285815fd5b7ebe2f107ffec85b5cfa4ed2e', series:'STORYBOOK · ORIGINAL PLATES WITH NOUNS', download:'Storybook-'}],
  ['mash-100', {title:'Mash 100', file:'mash-100/manifest.json', receipt:'mash-100/receipt.json', count:100,
    hash:'1a77f65252f6b75f5a3e9adfa9ae4f9948257e415aaa6e771be5a16e55a60afe', series:'MASH 100 · A TRADING-CARD SET', download:'Mash-100-'}],
  ['gem-city-ii', {title:'Gem City II', file:'gem-city-ii/manifest.json', receipt:'gem-city-ii/receipt.json', count:8,
    hash:'366ddbe55b5e0122d23b0eb5d2cbc5935863f891ca6bdbf8f4b554dc2644bdec', series:'GEM CITY II · FROGGOS AND PUBLIC-DOMAIN FRIENDS', download:'Gem-City-II-'}],
  ['gem-city', {title:'Gem City', file:'gem-city/manifest.json', receipt:'gem-city/receipt.json', count:8,
    hash:'4f18ae5accd6939344d941eb18b4de0fd97f90acdd77d1763efbcdb5478ad34d', series:'GEM CITY · EIGHT POP PAINTINGS WITH FLOATING GEMS', download:'Gem-City-'}],
  ['casual-friday', {title:'Casual Friday', file:'casual-friday/manifest.json', receipt:'casual-friday/receipt.json', count:8,
    hash:'85b530326ace1b31e48bb23c20847192629fbd00d62d8af01d083b3104bf3fa0', series:'CASUAL FRIDAY · EIGHT POSTERS FOR THE END OF THE WEEK', download:'Casual-Friday-'}],
  ['skeleton-crew', {title:'Skeleton Crew', file:'skeleton-crew/manifest.json', receipt:'skeleton-crew/receipt.json', count:8,
    hash:'e8c37ce51aa2b3edb6db1000c4b347299207e88b7699b5460396e43fdd008f94', series:'SKELETON CREW · EIGHT SKELETON POSTERS', download:'Skeleton-Crew-'}],
  ['paint-chips', {title:'Paint Chips', file:'paint-chips/manifest.json', receipt:'paint-chips/receipt.json', count:8,
    hash:'71a6519bc151c652d6e71212e0d7ac6d80259297a77c5c5289a52cff04ef9d16', series:'PAINT CHIPS · PINTEREST BOARDS BY MHOYDICH', download:'Paint-Chips-'}],
  ['mixtapes-2', {title:'Mixtapes Vol. 2', file:'mixtapes-2/manifest.json', receipt:'mixtapes-2/receipt.json', count:7,
    hash:'2b10354b57c67956557d6ba2c22d89b8ffe01d8cbccb45191950e7043b56c495', series:'MIXTAPES VOL. 2 · PLAYLISTS BY MHOYDICH', download:'Mixtapes-Vol2-'}],
  ['mixtapes', {title:'Mixtapes', file:'mixtapes/manifest.json', receipt:'mixtapes/receipt.json', count:8,
    hash:'292090808a224d9a56348a5d77934b2cd38c04f0e9ba0c4c01d3d95af78cde30', series:'MIXTAPES · PLAYLISTS BY MHOYDICH', download:'Mixtapes-'}],
  ['canyon-moon', {title:'Canyon Moon ’77', file:'canyon-moon/manifest.json', receipt:'canyon-moon/receipt.json', count:12,
    hash:'4cd9d854285999f999ca824166bc6bcb3be4038b54f2b11648a26087555a24e6', series:'CANYON MOON ’77 · NOUNS, FROGGOS, TEZ DOZEN', download:'Canyon-Moon-'}],
  ['long-shadow', {title:'Long Shadow ’73', file:'long-shadow/manifest.json', receipt:'long-shadow/receipt.json', count:12,
    hash:'5daa5d3f39ef788f5889937dd1a632dc2d31b34d4e56aa881de0c583dec5a020', series:'LONG SHADOW ’73 · NOUNS, FROGGOS, TEZ DOZEN', download:'Long-Shadow-'}],
  ['carnaby-66', {title:'Carnaby ’66', file:'carnaby-66/manifest.json', receipt:'carnaby-66/receipt.json', count:12,
    hash:'32bf9ad8e2ee034a0744ef756ceafc3409608440930ecac2cd0ab3584b87626d', series:'CARNABY ’66 · NOUNS, FROGGOS, TEZ DOZEN', download:'Carnaby-66-'}],
  ['surf-wagon', {title:'Surf Wagon ’63', file:'surf-wagon/manifest.json', receipt:'surf-wagon/receipt.json', count:12,
    hash:'a7856091a7505f75d25dc3fcf48ec6f597f3d29c771fd430244aee7fb3f02fa2', series:'SURF WAGON ’63 · NOUNS, FROGGOS, TEZ DOZEN', download:'Surf-Wagon-'}],
  ['pause-and-refresh', {title:'Pause & Refresh', file:'pause-and-refresh/manifest.json', receipt:'pause-and-refresh/receipt.json', count:8,
    hash:'a824541a1894f914fe49631c9dbd257035deabd65440fe619d26af280d295dba', series:'PAUSE & REFRESH · 1950s COLA AMERICANA'}],
  ['red-and-black', {title:'Red & Black', file:'red-and-black/manifest.json', receipt:'red-and-black/receipt.json', count:8,
    hash:'2bfb7262116f79940e3cbaada364600401ded40992930d252f53b46ab151d924', series:'RED & BLACK · 1960s DDB SPOT COLOR'}],
  ['corner-signs', {title:'Corner Signs', file:'corner-signs/manifest.json', receipt:'corner-signs/receipt.json', count:8,
    hash:'a175cf771de8c8449fd4103cd4e49b14c8bc242cdaf034a00566951041b37c73', series:'CORNER SIGNS · SOUTH LA HAND-PAINTED', download:'Corner-Signs-'}],
  ['froggos-corner-signs', {title:'Froggos · Corner Signs', file:'froggos-corner-signs/manifest.json', receipt:'froggos-corner-signs/receipt.json', count:8,
    hash:'69230de90e105ac2d1131fdfe295088d6cc763e2bc8c00fe01c5fe9464d6bea9', series:'FROGGOS MONEY · CORNER SIGNS', download:'Froggos-Corner-Signs-'}],
  ['el-segundo-print-shop', {title:'El Segundo Print Shop', file:'el-segundo-print-shop/manifest.json', receipt:'el-segundo-print-shop/receipt.json', count:4,
    hash:'85028442f69d745e23eba1bc80db8df5ce055c048035d0e273002e8028f9dd16', series:'EL SEGUNDO PRINT SHOP', download:'El-Segundo-Print-Shop-'}],
  ['club-douze', {title:'Club Douze', file:'club-douze/manifest.json', receipt:'club-douze/receipt.json', count:4,
    hash:'c66fadd7f7fa8c0fc404812b20dca203d3ac7ed669fec27ff521ed058afb7fc5', series:'CLUB DOUZE', download:'Club-Douze-'}],
  ['tez-dozen', {title:'Tez Dozen ’88', file:'tez-dozen/manifest.json', receipt:'tez-dozen/receipt.json', count:9,
    hash:'d4eff3c0ce47132b32c1a7658430a819a6917b4f708f3ac4758df17835b389e2', series:'TEZ DOZEN · 1988 TRIBUTE'}],
  ['prop-room', {title:'The Prop Room', file:'yoga-club/prop-room/manifest.json', receipt:'yoga-club/prop-room/receipt.json', count:8,
    hash:'5c45f83989c23979ec17e474e572eb6b93b9c56ae8941c9ed13803404f5a2424', series:'THE PROP ROOM · LOOSE CHANGE YOGA CLUB'}],
  ['atari-130xe', {title:'Atari 130XE', file:'atari-130xe/manifest.json', receipt:'atari-130xe/receipt.json', count:4,
    hash:'011f08b2607840399a965663386d35024ce9cd767d86905f73f5789a49d2d8fa', series:'FROGGOS AFTER HOURS · 1988'}],
  ['plain-english', {title:'Plain English', file:'plain-english/manifest.json', receipt:'plain-english/receipt.json', count:8,
    hash:'cd141af07122e334251412c7642b80151f071001cb01d6611f8b1f52016fbee0', series:'PLAIN ENGLISH · 1960s DDB STYLE'}],
  ['yoga-club', {title:'Yoga Club', file:'yoga-club/manifest.json', receipt:'yoga-club/receipt.json', count:9,
    hash:'df21d5d8d514652bb77563e59ae6a24af60dcfabd498d4d50783cc28d2be04a7', series:'LOOSE CHANGE YOGA CLUB · NOUNS MONEY × FROGGOS'}],
  ['town-blessings', {title:'Town Blessings', file:'town-blessings/manifest.json', receipt:'town-blessings/receipt.json', count:8,
    hash:'081007034a022eadc8fbcb52683e913e54087e5fbc10d423feae2b12a7a5f080', series:'TOWN BLESSINGS · EL SEGUNDO'}],
  ['froggos', {title:'Froggos · DDB ’60s', file:'froggos/manifest.json', receipt:'froggos/receipt.json', count:8,
    hash:'7584fd40221584bfb5c3595d856d150083f09146e859ff1979e311ff69e05d47', series:'FROGGOS MONEY · DDB 1960s STYLE'}],
  ['borrowed-light', {title:'Borrowed Light', file:'borrowed-light/manifest.json', receipt:'borrowed-light/receipt.json', count:8,
    hash:'2cdc9100506c896985d8d4be4db2ae2debb84d0e723017f4290e1ce506c01743', series:'BORROWED LIGHT · INSPIRED BY MONET'}],
  ['pocket-prayers', {title:'Pocket Prayers', file:'pocket-prayers/manifest.json', receipt:'pocket-prayers/receipt.json', count:8,
    hash:'55f9aa26d1ca13c4cf696a7ff688077c1a7519c313b40f0e1dbba7c1ae0f9df7', series:'POCKET PRAYERS'}],
  ['sunny-side', {title:'Sunny Side', file:'sunny-side/manifest.json', receipt:'sunny-side/receipt.json', count:8,
    hash:'77a2b4c0e06eac0cc3d1cb93454d7f8d78932d4a456a0874625cf2f00b978320', series:'SUNNY SIDE · CALIFORNIA IN THE 1970s'}],
  ['fine-print', {title:'The Fine Print', file:'fine-print/manifest.json', receipt:'fine-print/receipt.json', count:8,
    hash:'faf0b4875dd2a9fa8d07ddd88bc8e5928e5700a9d04daf16a66be31d159ae625', series:'THE FINE PRINT · 1960s STYLE'}],
  ['big-type', {title:'Big Type', file:'big-type/manifest.json', receipt:'big-type/receipt.json', count:8,
    hash:'3a079cd0fd506f235c3d117363e85d872a4b89572a9d483c3f6ec97de35f62b2', series:'BIG TYPE · 1960s STYLE'}],
  ['painted-notes', {title:'Painted Notes', file:'painted-notes.json', receipt:'painted-notes-receipt.json', count:8,
    hash:'86a070f511a960c715304d305e39b98c3d0ad1a77b0eb9f283e62fa8c34b37a9', series:'INSPIRED BY WELLS RICH GREENE · 1960s'}],
  ['small-ads', {title:'Small Ads', file:'small-ads.json', receipt:'small-ads-receipt.json', count:8,
    hash:'7f42dc7801c3f59a69047cdf16abb0aeeb1720876dc96976c7b6bd81e53d93c0', series:'INSPIRED BY DDB · 1960s'}],
  ['original', {title:'Originals', file:'manifest.json', receipt:'receipt.json', count:40,
    hash:'a21a79958bb39b4e8149041ced5c901ad0614a8bfa3aded24b5cfd15adc24c7e'}],
]);
const $ = id => document.getElementById(id);
const cards = Array.from(document.querySelectorAll('.print'));
const modal = $('poster');
const visible = () => cards.filter(c => !c.hidden);
function status(node,text,state='') { node.textContent=text;node.dataset.state=state; }
const number = card => card.dataset.number || card.dataset.id;
const requested = () => new URLSearchParams(location.search).get('edition');
const filePath = (release,item) => new URL(item.path, new URL(release.file, location.href));
let view;
function filter() {
  const selected = id => $(id).value;
  for(const card of cards) {
    card.hidden = (view!=='all' && card.dataset.edition!==view) ||
      ['set','kind'].some(id => selected(id) && selected(id)!==card.dataset[id]);
  }
  const count = visible().length;
  const filtered = !!(selected('set') || selected('kind'));
  $('reset').hidden = !filtered;
  document.querySelector('.total').textContent = filtered ? count+' poster'+(count===1?'':'s') : '';
}
function setEdition(id) {
  view=id;
  for(const a of document.querySelectorAll('[data-view]')){
    if(a.dataset.view===id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  $('kind').closest('label').hidden=!!editions.get(id)?.series;
  for(const opt of $('kind').options) {
    opt.hidden=opt.disabled=!!opt.value && id!=='all' && !cards.some(c=>c.dataset.edition===id && c.dataset.kind===opt.value);
  }
  $('set').value=$('kind').value='';
  filter();
}
for(const link of document.querySelectorAll('[data-view]')) link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  if(location.href!==link.href)history.pushState(null,'',link.href);
  setEdition(link.dataset.view);
};
for(const id of ['set','kind']) $(id).onchange=filter;
$('reset').onclick=()=>{ $('set').value=$('kind').value=''; filter(); };
async function get(url) {
  const r = await fetch(url,{credentials:'omit',redirect:'error'});
  if(!r.ok) throw Error('Missing file');
  return r;
}
const requests=new Map();
function manifest(id) {
  if(!requests.has(id)) requests.set(id,(async()=>{
    const release=editions.get(id);
    const raw=await (await get(release.file)).arrayBuffer();
    const m=await readCollection(raw,release.hash);
    if(m.items.length!==release.count) throw Error('Incomplete release');
    return {raw,items:m.items};
  })().catch(error=>{requests.delete(id);throw error;}));
  return requests.get(id);
}
let current,objectUrl,turn=0;
function clearArt(){
  $('big').removeAttribute('src');
  if(objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl=null;
}
async function show(card) {
  const seq=++turn;
  current=card;
  const id=card.dataset.id;
  clearArt();
  $('index').textContent='POSTER '+number(card)+'  /  '+editions.get(card.dataset.edition).title.toUpperCase();
  $('big').src=card.querySelector('img').src;
  $('big').alt=card.querySelector('img').alt;
  $('name').textContent=card.dataset.set;
  $('collection').textContent=(card.dataset.edition.startsWith('froggos')||card.dataset.cast==='froggo')?'Froggos Money':card.dataset.cast==='tez-dozen'?'Tez Dozen':'Nouns Money';
  $('series').textContent=editions.get(card.dataset.edition).series||card.dataset.kind.toUpperCase();
  $('copy').hidden=true;
  $('copy').replaceChildren();
  const reader=$('reader');
  const town=card.dataset.edition==='town-blessings';
  const tez=card.dataset.set==='Tez Dozen';
  const atari=card.dataset.edition==='atari-130xe';
  const props=card.dataset.edition==='prop-room';
  const yoga=props || card.dataset.edition==='yoga-club';
  reader.hidden=!atari && !yoga && !town && card.dataset.edition!=='pocket-prayers';
  if(atari){
    reader.textContent='Read the story';
    reader.href='https://hoydich.wordpress.com/2026/12/13/froggos-after-hours-atari-130xe/';
  } else if(yoga){
    reader.textContent=props?'Open The Prop Room':'Open Yoga Club';
    reader.href=(props?'yoga-club/prop-room/#':'yoga-club/#')+id;
  } else if(!reader.hidden){
    reader.textContent=town?'Read Town Blessings':'Read Pocket Prayers';
    reader.href=town?'/pray/town-blessings/#'+id:'pocket-prayers/#'+id.slice(2);
  } else reader.removeAttribute('href');
  $('save').hidden=true;
  $('share').textContent='Copy link';
  status($('matches'),'Checking the original…');
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  try {
    const {items}=await manifest(card.dataset.edition);
    if(seq!==turn) return;
    const item=items.find(item=>item.id===id);
    $('name').textContent=item.title;
    $('collection').textContent=tez ? 'Tez Dozen · AI-assisted fan art' : atari ? item.subject+' · AI-assisted fan art' : item.collection+' · '+(item.collectionStatus==='founding'?'Founding collection':'Concept');
    if(tez){
      const sources=document.createElement('p');
      sources.append(item.sources.length===1?'Original on Objkt · ':'Originals on Objkt · ');
      item.sources.forEach(({url,name},i)=>{
        const link=document.createElement('a');
        link.href=url;
        link.textContent=name;
        if(i) sources.append(' + ');
        sources.append(link);
      });
      $('copy').append(sources);
      $('copy').hidden=false;
    }
    if(item.copy){
      for(const paragraph of Array.isArray(item.copy)?item.copy:[item.copy]){
        const p=document.createElement('p');
        p.textContent=paragraph;
        $('copy').append(p);
      }
      $('copy').hidden=false;
    }
    const blob=await (await get(filePath(editions.get(card.dataset.edition),item))).blob();
    if(!await verifyFile(blob,item)) throw Error('Mismatch');
    if(seq!==turn) return;
    objectUrl=URL.createObjectURL(blob);
    $('big').src=objectUrl;
    $('save').href=objectUrl;
    $('save').download=(editions.get(card.dataset.edition).download || (tez?'Tez-Dozen-88-':atari?'Froggos-After-Hours-':card.dataset.edition==='froggos'?'Froggos-Money-':'Nouns-Money-'))+number(card)+'.png';
    $('save').hidden=false;
    status($('matches'),item.width+' × '+item.height+' PNG · Matches manifest','good');
  } catch {
    if(seq===turn) status($('matches'),'Preview only. Original could not be verified.','bad');
  }
}
function navigate(card,replace=false){
  history[replace?'replaceState':'pushState']({poster:!replace || !!history.state?.poster},'', '#'+number(card));
  show(card);
}
function route(){
  const id=requested(), target=editions.has(id)?id:'all';
  if(target!==view)setEdition(target);
  const card=cards.find(c=>'#'+number(c)===location.hash||'#'+c.dataset.id===location.hash);
  if(card){
    if(view!=='all' && view!==card.dataset.edition) {
      history.replaceState(history.state,'',location.pathname+location.hash);
      setEdition('all');
    }
    if(card.hidden) $('reset').click();
    show(card);
  } else if(modal.open) modal.close();
}
function leave(){
  if(history.state?.poster) history.back();
  else{history.replaceState(null,'',location.pathname+location.search);modal.close();}
}
function step(dir){
  const list=visible();
  navigate(list[(list.indexOf(current)+list.length+dir)%list.length],true);
}
for(const card of cards)card.onclick=event=>{
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  event.preventDefault();navigate(card);
};
$('close').onclick=leave;
$('prev').onclick=()=>step(-1);
$('next').onclick=()=>step(1);
modal.oncancel=event=>{event.preventDefault();leave();};
modal.onclose=()=>{if(!modal.open){++turn;clearArt();}};
modal.onclick=e=>{if(e.target===modal)leave();};
modal.onkeydown=e=>{
  if(e.key==='ArrowLeft')step(-1);
  if(e.key==='ArrowRight')step(1);
};
$('compare').onclick=e=>{
  e.preventDefault();modal.close();history.replaceState(null,'','#proof');$('proof').scrollIntoView();
};
$('share').onclick=async()=>{
  try {await navigator.clipboard.writeText(location.href);$('share').textContent='Copied';}
  catch {window.prompt('Copy this poster link', location.href);}
};
window.addEventListener('popstate',route);
route();

$('local').onchange=async function(){
  const file=this.files?.[0];
  if(!file)return;
  const result=$('local-result');
  status(result,'Checking on this device…');
  try{
    const results=await Promise.allSettled(Array.from(editions.keys(),manifest));
    const items=results.filter(r=>r.status==='fulfilled').flatMap(r=>r.value.items);
    let matched,kind='poster';
    for(const item of items){
      if(item.bytes===file.size && await verifyFile(file,item)){ matched=item; break; }
      if(item.note?.bytes===file.size && await verifyFile(file,item.note)){ matched=item; kind='art note'; break; }
    }
    if(this.files[0]!==file)return;
    if(matched){
      const card=cards.find(c=>c.dataset.id===matched.id);
      status(result,'Matches '+kind+' '+number(card)+' · '+editions.get(card.dataset.edition).title+' · '+matched.title+' Use Verify stamps to check the manifest on PointCast.','good');
    }
    else if(results.some(r=>r.status==='rejected'))status(result,'One or more manifests unavailable. Try again.','bad');
    else status(result,'No exact match. Use an original PNG, since a screenshot or a resized copy has different bytes.','bad');
  }catch{status(result,'Manifest unavailable. Try again.','bad');}
};
async function audit(full){
  const out=$('verdict');
  $('stamp').disabled=$('all').disabled=true;
  status(out,'Checking signatures and manifests…');
  try{
    const items=[],blocks=[];
    for(const [id,release] of editions) {
      const manifestBytes=await manifest(id);
      const receipt=await (await get(release.receipt)).json();
      const proof=await verifyStamp(manifestBytes.raw,receipt);
      if(!proof.ok){status(out,release.title+' · '+proof.reason,'bad');return;}
      blocks.push(proof.stamp.height);
      for(const item of manifestBytes.items)items.push({release,item});
    }
    if(!full){
      status(out,'Verified. All '+blocks.length+' manifests match their signed stamps in blocks '+blocks.join(', ')+'.','good');
      return;
    }
    let cursor=0,finished=0;
    const bad=[];
    async function work(){
      while(cursor<items.length){
        const {release,item}=items[cursor++];
        try{
          const bytes=await (await get(filePath(release,item))).arrayBuffer();
          if(!await verifyFile(bytes,item))bad.push(item.id);
        }catch{bad.push(item.id);}
        status(out,'Stamps verified. Checked '+(++finished)+' of '+items.length+' originals…');
      }
    }
    await Promise.all(Array.from({length:3},work));
    if(!bad.length) status(out,'Verified. All '+items.length+' original PNGs match their stamped manifests.','good');
    else status(out,'Stamps verified. Could not verify posters '+bad.sort().join(', ')+'.','bad');
  }catch{status(out,'Could not check the release. Try again or download the receipts.','bad');}
  finally{$('stamp').disabled=$('all').disabled=false;}
}
$('stamp').onclick=()=>audit(false);
$('all').onclick=()=>audit(true);
