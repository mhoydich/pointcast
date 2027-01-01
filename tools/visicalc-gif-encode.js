const VC=require('./visicalc-gif.js');const sharp=require('./nouns/node_modules/sharp');const fs=require('fs');
const N=JSON.parse(fs.readFileSync('nouns20.json'));
(async()=>{const W=VC.W,H=VC.H,NF=VC.NF;
const nn=await sharp(Buffer.from(N['005'],'base64')).resize(190,190,{kernel:'nearest'}).png().toBuffer();
const frames=[];for(let f=0;f<NF;f++){frames.push(await sharp(Buffer.from(VC.scene(f))).composite([{input:nn,left:600,top:150}]).removeAlpha().raw().toBuffer())}
const cnt=new Map();for(const d of frames)for(let p=0;p<d.length;p+=3*3){const k=(d[p]<<16)|(d[p+1]<<8)|d[p+2];cnt.set(k,(cnt.get(k)||0)+1)}
const pal=[...cnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,256).map(e=>e[0]);while(pal.length<256)pal.push(0);
const cache=new Map();const near=k=>{let v=cache.get(k);if(v!==undefined)return v;const r=k>>16,g=(k>>8)&255,b=k&255;let bd=1e9;for(let i=0;i<256;i++){const q=pal[i];const d=(r-(q>>16))**2+(g-((q>>8)&255))**2+(b-(q&255))**2;if(d<bd){bd=d;v=i;if(!d)break}}cache.set(k,v);return v};
const out=[];const w16=v=>out.push(v&255,v>>8);for(const ch of 'GIF89a')out.push(ch.charCodeAt(0));w16(W);w16(H);out.push(0xF7,0,0);for(const q of pal)out.push(q>>16,(q>>8)&255,q&255);
out.push(0x21,0xFF,0x0B);for(const ch of 'NETSCAPE2.0')out.push(ch.charCodeAt(0));out.push(3,1,0,0,0);
function lzw(idx){const MIN=8,CLR=256,EOI=257;let size=MIN+1,next=258;let dict=new Map();const bytes=[];let acc=0,nb=0;const put=c=>{acc|=c<<nb;nb+=size;while(nb>=8){bytes.push(acc&255);acc>>>=8;nb-=8}};put(CLR);let cur=idx[0];for(let i=1;i<idx.length;i++){const k=idx[i];const key=cur*256+k;const v=dict.get(key);if(v!==undefined){cur=v;continue}put(cur);if(next<4096){dict.set(key,next++);if(next>(1<<size)&&size<12)size++}else{put(CLR);dict=new Map();size=MIN+1;next=258}cur=k}put(cur);put(EOI);if(nb>0)bytes.push(acc&255);return bytes}
for(let f=0;f<NF;f++){const d=frames[f];const idx=new Uint8Array(W*H);for(let p=0;p<W*H;p++)idx[p]=near((d[p*3]<<16)|(d[p*3+1]<<8)|d[p*3+2]);
out.push(0x21,0xF9,4,0);w16(VC.delay(f));out.push(0,0);out.push(0x2C);w16(0);w16(0);w16(W);w16(H);out.push(0);out.push(8);
const b=lzw(idx);for(let i=0;i<b.length;i+=255){const ch=b.slice(i,i+255);out.push(ch.length);for(const x of ch)out.push(x)}out.push(0)}
out.push(0x3B);fs.writeFileSync('vc/noun-school-023-visicalc.gif',Buffer.from(out));
const m=await sharp('vc/noun-school-023-visicalc.gif',{animated:true}).metadata();console.log(out.length,m.pages,m.width,m.height,cnt.size)})();
