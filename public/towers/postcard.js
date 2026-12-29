import { printView } from "./coast.js";
import { LAMPS, HOME } from "./model.js";

let library;
async function qr(address) {
  if(!address.startsWith(HOME+"#") || address.length>2200) throw Error("This link is too long to print clearly. Copy it instead.");
  // Use the MIT-licensed encoder already shipped with PointCast. No link is
  // submitted to a QR service or URL shortener.
  library ??= new Promise((resolve,reject)=>{
    const tag=document.createElement("script");
    tag.src="/tapes/vendor/qrcode.js";
    tag.onload=()=>resolve(window.qrcode);
    tag.onerror=()=>reject(Error("The print desk is unavailable. Copy the link instead."));
    document.head.append(tag);
  }).catch(e=>{library=null;throw e;});
  const factory=await library;
  const code=factory(0,"M");
  code.addData(address,"Byte");
  code.make();
  return code;
}

function fit(ctx,text,x,y,max,font,min,family) {
  let size=font;
  do { ctx.font=size+"px "+family;size-=1; }
  while (ctx.measureText(text).width>max && size>=min);
  ctx.fillText(text,x,y,max);
}

// Intentionally separate printable art from the signed statement. Scanning the
// QR opens the current public station, or the exact unsigned postcard.
export async function postcardArt(card, sky, path, code) {
  const stamp=await qr(HOME+path);
  await Promise.all([document.fonts.load("54px Archivo"),document.fonts.load("22px Space")]);
  const canvas=document.createElement("canvas");
  canvas.width=1440;canvas.height=940;
  const c=canvas.getContext("2d",{alpha:false});
  c.fillStyle="#fff6da";c.fillRect(0,0,1440,940);
  c.imageSmoothingEnabled=false;
  c.drawImage(printView(card,sky),0,0,1440,448);
  const ink="#111b38",mono="Space,monospace";
  c.fillStyle=ink;
  c.fillRect(0,448,1440,12);
  c.fillStyle=ink;
  c.font="24px "+mono;
  c.fillText(code ? "POINTCAST  /  STATION "+code : "POINTCAST  /  SHARED POSTCARD",60,526);
  c.fillText("LIGHT TOWERS",796,526);
  c.fillRect(60,550,910,3);
  fit(c,card.name,60,642,910,82,28,"Archivo,sans-serif");
  // Wrap without splitting surrogate pairs. The whole welcome fits at 23px.
  let lines, size=32;
  do {
    c.font=size+"px system-ui";
    lines=[""];
    for(const word of card.message.split(/\s+/u)) {
      const current=lines.at(-1), next=current ? current+" "+word : word;
      if(c.measureText(next).width<=908) lines[lines.length-1]=next;
      else {
        if(current)lines.push("");
        for(const ch of word) {
          if(c.measureText(lines.at(-1)+ch).width>908) lines.push(ch);
          else lines[lines.length-1]+=ch;
        }
      }
    }
    size--;
  } while(lines.length>3 && size>=18);
  lines.forEach((s,i)=>c.fillText(s,60,702+i*41,910));
  c.fillRect(60,823,910,3);
  c.font="22px "+mono;
  c.fillText(card.meet ? "OPEN HOUSE  "+new Date(card.meet*60000).toISOString().slice(0,16).replace("T"," ")+" UTC" :
    "STATION CALL  "+[...card.call].map(n=>["–","C","D","E","G","A"][n]).join("  "),60,884);
  c.fillText("pointcast.xyz/towers",700,884);
  c.fillStyle=ink;
  c.fillRect(1016,491,390,398);
  c.fillStyle=LAMPS[card.lamp][1];c.fillRect(1022,497,378,386);
  c.fillStyle="#ffffff";c.fillRect(1030,505,362,370);
  const count=stamp.getModuleCount(), scale=Math.floor(362/(count+8));
  const left=1211-Math.floor(count*scale/2),top=690-Math.floor(count*scale/2);
  c.fillStyle=ink;
  for(let row=0;row<count;row++) for(let col=0;col<count;col++) {
    if(stamp.isDark(row,col)) c.fillRect(left+scale*col,top+scale*row,scale,scale);
  }
  c.font="18px "+mono;
  c.textAlign="center";
  c.fillText(code ? "SCAN FOR THE CURRENT STATION" : "SCAN TO OPEN THIS POSTCARD",1211,918);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error("Couldn’t print this light.")),"image/png"));
}
