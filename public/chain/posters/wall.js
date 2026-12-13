import {readCollection,verifyFile,verifyStamp} from '../apps/collection-proof.js';

// Each edition keeps its own pinned manifest. An older poster link never
// needs a newer receipt or even the edition index in order to work.
const editions = new Map([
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
const requested = new URLSearchParams(location.search).get('edition');
let view = editions.has(requested) ? requested : 'all';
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
  // Each new edition is a single print style, so the style menu only helps for Originals and All.
  $('kind').closest('label').hidden=!!editions.get(id)?.series;
  for(const opt of $('kind').options) {
    opt.hidden=opt.disabled=id==='original' && [...editions.values()].some(e=>e.series && e.title===opt.value);
  }
  $('set').value=$('kind').value='';
  filter();
}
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
  $('index').textContent='POSTER '+id+'  /  '+editions.get(card.dataset.edition).title.toUpperCase();
  $('big').src=card.querySelector('img').src;
  $('big').alt=card.querySelector('img').alt;
  $('name').textContent=card.dataset.set;
  $('collection').textContent='Nouns Money';
  $('series').textContent=editions.get(card.dataset.edition).series||card.dataset.kind.toUpperCase();
  $('copy').hidden=true;
  $('copy').replaceChildren();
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
    $('collection').textContent=item.collection+' · '+(item.collectionStatus==='founding'?'Founding collection':'Concept');
    if(item.copy){
      for(const paragraph of item.copy){
        const p=document.createElement('p');
        p.textContent=paragraph;
        $('copy').append(p);
      }
      $('copy').hidden=false;
    }
    const blob=await (await get(item.path)).blob();
    if(!await verifyFile(blob,item)) throw Error('Mismatch');
    if(seq!==turn) return;
    objectUrl=URL.createObjectURL(blob);
    $('big').src=objectUrl;
    $('save').href=objectUrl;
    $('save').download='Nouns-Money-'+item.id+'.png';
    $('save').hidden=false;
    status($('matches'),'1080 × 1350 PNG · Matches manifest','good');
  } catch {
    if(seq===turn) status($('matches'),'Preview only. Original could not be verified.','bad');
  }
}
function navigate(card,replace=false){
  history[replace?'replaceState':'pushState']({poster:!replace || !!history.state?.poster},'', '#'+card.dataset.id);
  show(card);
}
function route(){
  const card=cards.find(c=>'#'+c.dataset.id===location.hash);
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
modal.onclose=()=>{++turn;clearArt();};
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
setEdition(view);route();

$('local').onchange=async function(){
  const file=this.files?.[0];
  if(!file)return;
  const result=$('local-result');
  status(result,'Checking on this device…');
  try{
    const items=(await Promise.all(Array.from(editions.keys(),manifest))).flatMap(m=>m.items);
    let matched;
    for(const item of items){
      if(item.bytes===file.size && await verifyFile(file,item)){ matched=item; break; }
    }
    if(this.files[0]!==file)return;
    if(matched)status(result,'Matches poster '+matched.id+' · '+matched.title+' Use Verify stamps to check the manifest on PointCast.','good');
    else status(result,'No exact match. Use an original PNG, since a screenshot or a resized copy has different bytes.','bad');
  }catch{status(result,'Manifest unavailable. Try again.','bad');}
};
async function audit(full){
  const out=$('verdict');
  $('stamp').disabled=$('all').disabled=true;
  status(out,'Checking every signature and manifest…');
  try{
    const items=[],blocks=[];
    for(const [id,release] of editions) {
      const manifestBytes=await manifest(id);
      const receipt=await (await get(release.receipt)).json();
      const proof=await verifyStamp(manifestBytes.raw,receipt);
      if(!proof.ok){status(out,release.title+' · '+proof.reason,'bad');return;}
      blocks.push(proof.stamp.height);
      items.push(...manifestBytes.items);
    }
    if(!full){
      status(out,'Verified. All '+blocks.length+' manifests match their signed stamps in blocks '+blocks.slice(0,-1).join(', ')+' and '+blocks.at(-1)+'.','good');
      return;
    }
    let cursor=0,finished=0;
    const bad=[];
    async function work(){
      while(cursor<items.length){
        const item=items[cursor++];
        try{
          const bytes=await (await get(item.path)).arrayBuffer();
          if(!await verifyFile(bytes,item))bad.push(item.id);
        }catch{bad.push(item.id);}
        status(out,'Stamps verified. Checked '+(++finished)+' of '+items.length+' originals…');
      }
    }
    await Promise.all(Array.from({length:3},work));
    if(!bad.length) status(out,'Verified. All '+items.length+' original PNGs match the '+editions.size+' stamped manifests.','good');
    else status(out,'Stamps verified. Could not verify posters '+bad.sort().join(', ')+'.','bad');
  }catch{status(out,'Could not check the release. Try again or download the receipts.','bad');}
  finally{$('stamp').disabled=$('all').disabled=false;}
}
$('stamp').onclick=()=>audit(false);
$('all').onclick=()=>audit(true);
