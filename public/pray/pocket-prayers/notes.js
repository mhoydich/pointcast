// A print is always drawn locally from a complete, unmodified Noun.
const notePaper=(()=>{
 const cache=new Map();
 const number=ids=>String(1+ids[0]*64+ids[1]*8+ids[2]).padStart(3,'0');
 const subject=ids=>series[[0,1,5,2,4,6,3,7][ids[0]]];
 const load=src=>{
   if(!cache.has(src))cache.set(src,new Promise((ok,no)=>{
     const img=new Image();img.onload=()=>ok(img);img.onerror=()=>{cache.delete(src);no(Error('Image unavailable'))};img.src=src
   }));
   return cache.get(src);
 };
 function assets(ids){
  const p=subject(ids);
  return Promise.all([load('media/art/noun-'+p.id+'.png'), load('media/art/scene-'+p.id+'.webp'),load('media/art/gems.webp'),
   ...['400 70px Prayer','italic 70px Prayer','700 58px Prayer','700 28px DM','400 22px DM'].map(v=>document.fonts.load(v))]);
 }
 function warm(ids){assets(ids).catch(()=>{});}
 async function print(ids,lines){
  const [noun,scene,gems]=await assets(ids);
  const p=subject(ids), c=document.createElement('canvas');
  c.width=1200;c.height=1500;
  const g=c.getContext('2d'),cream='#fff4da';
  g.drawImage(scene,0,-145,1200,1500);
  const veil=g.createLinearGradient(0,0,0,1030);
  veil.addColorStop(0,p.ink+'ed');veil.addColorStop(.44,p.ink+'88');veil.addColorStop(.86,p.ink+'00');
  g.fillStyle=veil;g.fillRect(0,0,1200,1060);
  g.fillStyle=p.ink;g.fillRect(0,1240,1200,260);
  g.strokeStyle=p.gold;g.lineWidth=1.7;g.strokeRect(32,32,1136,1436);
  g.beginPath();g.moveTo(32,1240);g.lineTo(1168,1240);g.stroke();
  const words=(s,y,font,col=cream,x=600,w=1050,spacing=0)=>{
   g.font=font;g.fillStyle=col;g.textAlign='center';g.letterSpacing=spacing+'px';g.fillText(s,x,y,w)
  };
  words('POCKET PRAYERS',110,'700 26px DM',p.gold,600,910,8);
  for(let i=0;i<3;i++){
   const v=ids[i],sz=104;
   g.drawImage(gems,(v%4)*gems.width/4,Math.floor(v/4)*gems.height/2,gems.width/4,gems.height/2,600+(i-1)*124-sz/2,137,sz,sz);
  }
  g.save();g.shadowColor='#13092491';g.shadowBlur=14;g.shadowOffsetY=3;
  let size=97;
  lines.forEach((s,i)=>{g.font=(i===lines.length-1?'italic ':'')+'97px Prayer';size=Math.min(size,Math.floor(97*1030/g.measureText(s).width))});
  lines.forEach((s,i)=>words(s,363+(3-lines.length)*49+i*110,(i===lines.length-1?'italic ':'')+size+'px Prayer'));
  g.restore();
  function ring(r,color,wt,fill){
   g.beginPath();g.arc(600,1326,r,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=color;g.lineWidth=wt;g.stroke();
  }
  ring(161,p.gold,2,p.ink);
  for(let j=0;j<12;j++){
   g.beginPath();for(let n=0;n<=700;n++){
    const t=n/700*Math.PI*2,r=141+16*Math.sin(35*t+j*Math.PI/6);
    g.lineTo(600+Math.cos(t)*r,1326+Math.sin(t)*r);
   }
   g.strokeStyle=p.gold;g.lineWidth=.87;g.stroke();
  }
  ring(123,p.gold,1.8);g.imageSmoothingEnabled=false;
  g.drawImage(noun,520,1246,160,160);
  words('Nouns Money',1350,'700 63px Prayer',cream,247,365);
  words('A different kind of rich.',1400,'italic 35px Prayer',p.gold,247,357);
  words(p.word+'   /   '+number(ids),1347,'700 30px DM',cream,957,370,2);
  words('Art note, no cash value, CC0.',1399,'400 23px DM',p.gold,957,360);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(new File([b],'Pocket-Prayer-'+number(ids)+'.png',{type:'image/png'})):no(Error('Save unavailable')),'image/png'));
 }
 return {number,subject,warm,print};
})();
