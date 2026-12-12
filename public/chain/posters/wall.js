import {readCollection,verifyFile,verifyStamp} from '../apps/collection-proof.js';

const fingerprint = 'a21a79958bb39b4e8149041ced5c901ad0614a8bfa3aded24b5cfd15adc24c7e';
const $ = id => document.getElementById(id);
const cards = Array.from(document.querySelectorAll('.print'));
const modal = $('poster');
const visible = () => cards.filter(c => !c.hidden);
function status(node,text,state='') { node.textContent=text;node.dataset.state=state; }
function filter() {
  for(const card of cards) card.hidden = ['set','kind'].some(id => $(id).value && $(id).value !== card.dataset[id]);
  const count = visible().length;
  document.querySelector('.total').textContent = count+' poster'+(count===1?'':'s');
  $('reset').hidden=count===cards.length;
}
for(const id of ['set','kind']) $(id).onchange=filter;
$('reset').onclick=()=>{ $('set').value=$('kind').value=''; filter(); };
async function get(url) {
  const r = await fetch(url,{credentials:'omit',redirect:'error'});
  if(!r.ok) throw Error('Missing file');
  return r;
}
let manifestRequest;
async function manifest() {
  if(!manifestRequest) manifestRequest=(async()=>{
    const raw=await (await get('manifest.json')).arrayBuffer();
    const m=await readCollection(raw,fingerprint);
    if(m.items.length!==40) throw Error('Incomplete release');
    return {raw,items:m.items};
  })().catch(error=>{manifestRequest=null;throw error;});
  return manifestRequest;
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
  $('index').textContent='POSTER '+id+' / 40';
  $('big').src=card.querySelector('img').src;
  $('big').alt=card.querySelector('img').alt;
  $('name').textContent=card.dataset.set;
  $('collection').textContent='Nouns Money';
  $('series').textContent=card.dataset.kind.toUpperCase();
  $('save').hidden=true;
  $('share').textContent='Copy link';
  status($('matches'),'Checking the original…');
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  try {
    const {items}=await manifest();
    if(seq!==turn) return;
    const item=items.find(item=>item.id===id);
    $('name').textContent=item.title;
    $('collection').textContent=item.collection+' · '+(item.collectionStatus==='founding'?'Founding collection':'Concept');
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
  history[replace?'replaceState':'pushState']({poster:true},'', '#'+card.dataset.id);
  show(card);
}
function route(){
  const card=cards.find(c=>'#'+c.dataset.id===location.hash);
  if(card){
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
filter();route();

$('local').onchange=async function(){
  const file=this.files?.[0];
  if(!file)return;
  const result=$('local-result');
  status(result,'Checking on this device…');
  try{
    const {items}=await manifest();
    let matched;
    for(const item of items){
      if(item.bytes===file.size && await verifyFile(file,item)){ matched=item; break; }
    }
    if(this.files[0]!==file)return;
    if(matched)status(result,'Matches poster '+matched.id+' · '+matched.title+' Use Verify stamp to check the manifest on PointCast.','good');
    else status(result,'No exact match. Use an original PNG, since a screenshot or a resized copy has different bytes.','bad');
  }catch{status(result,'Manifest unavailable. Try again.','bad');}
};
async function audit(full){
  const out=$('verdict');
  $('stamp').disabled=$('all').disabled=true;
  status(out,'Checking the seal, signatures and manifest…');
  try{
    const {items,raw}=await manifest();
    const receipt=await (await get('receipt.json')).json();
    const proof=await verifyStamp(raw,receipt);
    if(!proof.ok){status(out,proof.reason,'bad');return;}
    if(!full){status(out,'Verified. The signed stamp in block '+proof.stamp.height+' matches this manifest.','good');return;}
    let cursor=0,finished=0;
    const bad=[];
    async function work(){
      while(cursor<items.length){
        const item=items[cursor++];
        try{
          const bytes=await (await get(item.path)).arrayBuffer();
          if(!await verifyFile(bytes,item))bad.push(item.id);
        }catch{bad.push(item.id);}
        status(out,'Stamp verified. Checked '+(++finished)+' of '+items.length+' originals…');
      }
    }
    await Promise.all(Array.from({length:3},work));
    if(!bad.length) status(out,'Verified. All 40 original PNGs match the manifest stamped in block '+proof.stamp.height+'.','good');
    else status(out,'Stamp verified. Could not verify posters '+bad.sort().join(', ')+'.','bad');
  }catch{status(out,'Could not check the release. Try again or download the receipt.','bad');}
  finally{$('stamp').disabled=$('all').disabled=false;}
}
$('stamp').onclick=()=>audit(false);
$('all').onclick=()=>audit(true);
