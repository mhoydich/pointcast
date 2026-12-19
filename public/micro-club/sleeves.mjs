const el=id=>document.getElementById(id);
async function setup(){
 const response=await fetch('./art/sleeves.json');
 if(!response.ok)return;
 const {sleeves}=await response.json();
 let current=0,rev=0;
 async function flip(step){
  const turn=++rev;
  current=(current+step+sleeves.length)%sleeves.length;
  const item=sleeves[current];
  const number=String(current+1).padStart(2,'0');
  try{
   const images=[item.noun,item.frog].map(src=>{const pic=new Image();pic.src='./art/'+src;return pic});
   await Promise.all(images.map(pic=>pic.decode()));
   if(turn!==rev)return;
   el('noun').src=images[0].src;el('noun').alt=item.name+' Noun';
   el('frog').src=images[1].src;el('frog').alt=item.alt;
   el('album').style.setProperty('--jacket',item.color);
   el('num').textContent=number;el('id').textContent='#'+item.token;
   el('count').textContent='Sleeve '+number+' / '+String(sleeves.length).padStart(2,'0');
   el('pair').textContent=item.name+' Noun × Froggos #'+item.token;
  }catch{if(turn===rev)el('count').textContent='Sleeve unavailable. Try another.'}
 }
 el('next').onclick=()=>flip(1);el('prev').onclick=()=>flip(-1);
 document.querySelector('.switch').hidden=false;
}
setup().catch(()=>{ /* The first sleeve and every project link work without JavaScript. */ });
