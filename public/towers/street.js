import { ANYBODY, collections, plot } from "./places.js";
import { $, link, node } from "./ui.js";

// Office Noun's Anybody Street, public 32×32 drawings only. Use the published
// palette and row/run format from https://officenoun.xyz/lot/draw.js. A number
// in a postcard alone is never enough to display a drawing.
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const palette = ["","#13204d","#fffdf2","#a9adb8","#b5793f","#d8281e",
  "#f58a2b","#ffc110","#4fae5a","#3f86e0","#8a4fc0","#ff9fb0"];
export function unpackLot(code) {
  if(typeof code!=="string" || !/^[A-Za-z0-9_-]{2,1024}$/.test(code)) return null;
  const result = new Uint8Array(1024);
  let offset = 0;
  for(const char of code) {
    const n = alphabet.indexOf(char);
    if(n<60) {
      const pixels = 16 >> (n%5);
      if(offset%32+pixels>32 || offset+pixels>1024) return null;
      result.fill(Math.floor(n/5),offset,offset+pixels);
      offset+=pixels;
    } else {
      const end=offset+32*(8>>(n-60));
      if(!offset || offset%32 || end>1024) return null;
      while(offset<end) {result[offset]=result[offset-32];offset++;}
    }
  }
  return offset===1024 ? result : null;
}

export function reviewedLots(data) {
  if(!Array.isArray(data?.buildings)) throw Error("No public buildings found.");
  const text = s => typeof s==="string" && s.length<=80 && !/[\p{Cc}\p{Cs}\u202a-\u202e\u2066-\u2069]/u.test(s);
  const map = new Map();
  for(const b of data.buildings.slice(0,512)) {
    if(!Number.isSafeInteger(b?.no) || b.no<1 || b.no>9999999 || !text(b.name) || !b.name || !text(b.by || "")) continue;
    const art=unpackLot(b.art), id="a"+b.no;
    if(art && !map.has(id)) map.set(id,{id,name:b.name,by:b.by || "Anonymous",art});
  }
  return map;
}

let requested;
async function getLots() {
  const response=await fetch(ANYBODY+"street.json",{credentials:"omit",redirect:"error",
    referrerPolicy:"no-referrer",signal:AbortSignal.timeout(9000)});
  if(!response.ok || !response.body) throw Error("Street unavailable");
  const reader=response.body.getReader(), decoder=new TextDecoder("utf-8",{fatal:true});
  let size=0, text="";
  try {
    while(true) {
      const {done,value}=await reader.read();
      if(done) break;
      size+=value.byteLength;
      if(size>512*1024) throw Error("Street too large");
      text+=decoder.decode(value,{stream:true});
    }
  } finally { await reader.cancel().catch(()=>{}); }
  return reviewedLots(JSON.parse(text+decoder.decode()));
}
export function openLots() {
  requested ??= getLots().catch(err=>{requested=undefined;throw err;});
  return requested;
}

function tile(building) {
  const canvas=node("canvas");
  canvas.width=32;canvas.height=32;
  canvas.setAttribute("role","img");
  canvas.setAttribute("aria-label",building.name+" by "+building.by);
  const brush=canvas.getContext("2d");
  building.art.forEach((value,i)=>{
    if(!value)return;
    brush.fillStyle=palette[value];
    brush.fillRect(i%32,Math.floor(i/32),1,1);
  });
  return canvas;
}

export function promenade(card) {
  const dialog=$("promenade"), row=$("parade"), artists=new Set();
  $("promenade-title").textContent=card.name+" · Next door";
  $("close-street").onclick=()=>dialog.close();
  row.replaceChildren();
  for(const id of card.plots) {
    const p=plot(id), drawn=p.side==="a";
    const item=link("",drawn?p.original:"#place="+id,"piece");
    const frame=node("figure"), name=node("b",p.name), credit=node("small");
    item.append(frame,name,credit);
    item.onclick=()=>dialog.close();
    row.append(item);
    if(drawn) {
      artists.add("Anybody Street · CC0");
      frame.textContent="Checking the street…";
      credit.textContent="Anybody Street";
      openLots().then(map=>{
        const b=map.get(id);
        if(!b) {frame.textContent="Outside the current list";return;}
        frame.replaceChildren(tile(b));
        name.textContent=b.name;
        credit.textContent=b.by+" · No. "+p.token;
      }).catch(()=>{frame.textContent="Open original ↗";});
    } else {
      const info=collections[p.side];
      artists.add(info.street+" by "+info.by);
      credit.textContent=info.street+" · #"+p.token;
      const image=node("img");
      image.alt=p.name+" by "+info.by;
      image.referrerPolicy="no-referrer";
      image.onerror=()=>{frame.textContent="Visit stop ↗";};
      image.src=p.image;
      frame.append(image);
    }
  }
  $("artists").textContent=Array.from(artists).join("  /  ")+" · via Office Noun";
  dialog.showModal();
}
