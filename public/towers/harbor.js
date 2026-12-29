import { hostedPageFor, inspect, openLibrary, receiveHosted, subscribe } from "../sparrow-stations/library.js";
import { promenade } from "./street.js";
import { byId, blocks, collections, gap, nearby, office, places, plot, radio } from "./places.js";
import { calendar, decode, encode, DESIGNS, HOME, KEEP_GOING, LAMPS, NIGHT_SHIFT, readAnnouncement, standard, stationCode, stationLight } from "./model.js";
import { harbor } from "./coast.js";
import { workshop } from "./editor.js";
import { $, button, copy, dateText, link, node, note } from "./ui.js";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const scene = harbor($("sea"));
let bookshelf;
const studio = workshop((card, payload) => renderLight(card, { local:true, payload }));
const SAVED = "pointcast:towers:stops:v1";
const dial = new Map([["MH",{code:"MH", latest_title:"PointCast MH"}]]);
const walks = new Map([
  ["#night-shift",{card:NIGHT_SHIFT, description:"A four-stop walk · try it", badge:"☾"}],
  ["#keep-going",{card:KEEP_GOING, description:"Swap one stop and pass it on", badge:"♫"}],
]);
const skies = ["sunset","night","sunrise"];
const names = ["Sunset","Night","Sunrise"];
let view = 0, sky = 0, mutedMotion = false, busy = false, active = standard("MH");
let lane = "", selected = "", offset = 0, directoryNote = "Checking public stations…";
let stops = readStops(), more = false, loading = false, timer, stationError = false;
const flight = () => [...dial.keys()].map(code=>"#station="+code);
const routeFor = p => "#place=" + p.id;
const placeList = side => places.filter(p => p.side === side);
const callName = card => [...card.call].map(n => ["–","C","D","E","G","A"][n]).join(" ");
const lampFor = code => "#station="+code;

function readStops() {
  try {
    const list = JSON.parse(localStorage.getItem(SAVED) || "[]");
    if (!Array.isArray(list)) return [];
    return [...new Set(list.slice(0,80).filter(s => {
      if (typeof s !== "string") return false;
      if (s.startsWith("#place=")) return byId.has(s.slice(7));
      if (s.startsWith("#station=")) return !!stationCode(s.slice(9));
      try { return s.startsWith("#light=") && !!decode(s.slice(7)); } catch { return false; }
    }))];
  } catch { return []; }
}

function syncPins() {
  for(const el of document.querySelectorAll("[data-pin]")) {
    const on = stops.includes(el.dataset.pin);
    el.textContent = on ? "★ Saved" : "☆ Save";
    el.title = on ? "Remove from saved stops" : "Save on this device";
    el.setAttribute("aria-pressed", String(on));
  }
}
function bookmark(path) {
  const key = button("☆ Save", () => {
    const before = readStops();
    const on = before.includes(path);
    if (!on && before.length >= 80) { note("Your saved list is full. Remove a stop first.",true);return; }
    const after = on ? before.filter(s => s !== path) : [path,...before];
    try { localStorage.setItem(SAVED,JSON.stringify(after)); }
    catch { note("This browser couldn’t save. Copy the address instead.",true);return; }
    stops = after;
    syncPins();
    if(lane === "saved") showList();
    note(on ? "Removed from saved stops." : "Saved on this device. See Saved to return.");
  }, "heart");
  key.dataset.pin = path;
  return key;
}
window.addEventListener("storage", e => {
  if (e.key !== null && e.key !== SAVED) return;
  stops = readStops(); syncPins();
  if(lane === "saved") showList();
});

function weather() {
  scene.update(active, skies[sky]);
  $("sky").querySelector("span").textContent = names[sky];
  $("sky").setAttribute("aria-label", names[sky] + ". Change sky to " + names[(sky+1)%3]);
  $("pause").hidden = motion.matches;
  $("pause").textContent = mutedMotion ? "▶" : "Ⅱ";
  $("pause").title = mutedMotion ? "Resume motion" : "Pause motion";
  $("pause").setAttribute("aria-label",$("pause").title);
}
$("sky").onclick = () => { sky = (sky+1)%3;weather(); };
$("pause").onclick = () => {
  mutedMotion = !mutedMotion;
  scene.pause(mutedMotion);
  weather();
};
motion.addEventListener("change", () => {
  weather();
  if (lane === "t" || lane === "d") walk(byId.get(selected.slice(7)));
});
function audioButtons() {
  for(const b of document.querySelectorAll(".play, #ring")) b.disabled = busy;
}
async function play(all) {
  if(busy) return;
  busy=true;audioButtons();
  try {
    const duration = await scene.play(all);
    const current = $("ring");
    const restore = [...current.childNodes];
    current.textContent = all ? "Calling both shores…" : callName(active);
    setTimeout(() => { current.replaceChildren(...restore);busy=false;audioButtons(); }, duration);
  } catch {
    busy=false;audioButtons();
    note("Sound is blocked here. The notes are " + callName(active) + ".",true);
  }
}
$("ring").onclick = () => play(true);

function tile(path, title, sub, badge) {
  const a = link("",path,"stop");
  const text = node("span",null,"text");
  const label=node("b", title);
  label.dir="auto";
  text.append(label,node("span",sub,"stamp"));
  if (badge) a.append(node("span", badge, "number"));
  a.append(text,node("span","↗","arrow"));
  if(path===selected) a.setAttribute("aria-current","true");
  return a;
}
const buildingTile = p => tile(routeFor(p),p.name,collections[p.side].street+" · "+p.location,p.side==="d"?"DS":"TF");
function stopTile(path) {
  if(path.startsWith("#place=")) return buildingTile(byId.get(path.slice(7)));
  if(path.startsWith("#light=")) {
    const card=decode(path.slice(7));
    return tile(path,card.name,"Saved postcard", "✦");
  }
  const code=path.slice(9), station=dial.get(code);
  return tile(path, code, station?.latest_title || "Visit station", "◉");
}
function showList() {
  const list=$("list"), q=$("search").value.trim().toLowerCase();
  list.replaceChildren();
  function add(element, extra="") {
    if((element.textContent+" "+extra).toLowerCase().includes(q)) list.append(element);
  }
  let text="";
  if(lane==="d"||lane==="t") {
    for(const p of placeList(lane)) {
      if(p.id===radio) {
        const missing=node("div",null,"stop gap");
        missing.append(node("span","35","number"),node("span",gap.name+" · gap in the collection"));
        add(missing,gap.token);
      }
      add(buildingTile(p), p.token+" "+p.id);
    }
    text=lane==="d" ? "51 works · No. 35 is a gap. Look for both No. 42s." : "35 plots · Walking times use one minute per block in the game.";
    $("search").placeholder="Name, number or token";
  } else if(lane==="saved") {
    stops.forEach(s=>add(stopTile(s)));
    text=stops.length ? "Saved on this device. Open a stop to remove its star." : "Star a tower or building to find it here.";
    $("search").placeholder="Search saved stops";
  } else {
    flight().forEach(s=>add(stopTile(s)));
    for (const [path, walk] of walks) add(tile(path,walk.card.name,walk.description,walk.badge));
    text=directoryNote;
    $("search").placeholder="Code or show title";
    if(!q) {
      list.append(tile("#build","Build your tower","Make a light for your station","＋"));
      list.append(tile("#place="+radio,"Walk the streets","86 collected buildings","⚑"));
    }
  }
  $("directory-info").textContent = text;
  if (!list.children.length && q) list.append(node("p","No matches here. Try another name or number.","fine"));
  $("more").hidden = lane!=="stations" || (!more && !stationError);
  $("more").textContent = stationError ? "Retry directory" : "More stations";
  $("more").disabled = loading;
}

async function directory() {
  if (loading) return;
  loading=true;
  $("more").disabled=true;
  try {
    const res=await fetch("/api/stations?limit=50&offset="+offset,{credentials:"omit",redirect:"error",
      cache:"no-store",signal:AbortSignal.timeout(12000)});
    if(!res.ok) throw Error();
    const data=await res.json();
    if(!data.ok || !Array.isArray(data.stations)) throw Error();
    let count=0;
    for(const entry of data.stations) {
      const code=stationCode(entry?.code);
      if (!code) continue;
      if (code!=="MH") count++;
      // Never navigate to a link returned by a directory, even a first-party one.
      dial.set(code,{code,latest_title:String(entry.latest_title || code).slice(0,200)});
    }
    offset+=count;
    more=count>0 && data.total>offset+Number(dial.has("MH"));
    stationError=data.storage==="unavailable";
    directoryNote=stationError?"The directory is incomplete. Try again later." :
      dial.size+" public station"+(dial.size===1?"":"s")+(more?" shown":"")+" · Open a light to check its signed shows.";
  } catch { stationError=true;directoryNote="Directory unavailable. You can still visit MH and both streets."; }
  finally { loading=false;showList();addresses(); }
}
$("more").onclick=directory;
$("search").oninput=showList;

function addresses() {
  const list=$("addresses");
  list.replaceChildren();
  for (const [path, walk] of walks) list.append(new Option(walk.card.name,path.slice(1)));
  for(const code of dial.keys()) list.append(new Option("Station "+code,"station/"+code));
  for(const p of places) list.append(new Option(p.name+" · "+p.location,collections[p.side].path+"/"+p.token));
}
function findStop(raw) {
  const typed=raw.trim().replace(/^pc:\/\//i,""), query=typed.toLowerCase();
  if(!query) return null;
  if(["harbor","saved","build"].includes(query) || walks.has("#"+query)) return "#"+query;
  if(query==="postcard" && selected.startsWith("#light=")) return selected;
  if(query==="dream" || query==="dream street" || query==="dream-street") return "#place="+radio;
  if(query==="turf") return "#place="+office;
  const code=stationCode(query.replace(/^station\//,""));
  if(code && (dial.has(code) || query.startsWith("station/"))) return lampFor(code);
  const match=places.find(p=>{
    const c=collections[p.side], pair=c.contract+"/"+p.token;
    if([p.id,p.name,p.token,c.path+"/"+p.token,p.original].some(s=>s.toLowerCase()===query)) return true;
    const forms=[p.market,pair,c.chain.toLowerCase()+"/"+pair];
    return p.side==="d" ? forms.includes(typed) : forms.some(s=>s.toLowerCase()===query);
  });
  return match ? routeFor(match) : code ? lampFor(code) : null;
}
$("go").onsubmit=e=>{
  e.preventDefault();
  const path=findStop($("address").value);
  if(!path) note("Try MH, Rhapsody Radio House or turf/1782.",true);
  else if(path===selected) route();
  else location.hash=path;
};
$("address").onfocus=()=>{ $("address").select(); };
function turn(direction) {
  const paths = lane==="saved" && stops.length ? stops :
    lane==="d"||lane==="t" ? placeList(lane).map(routeFor) :
    flight().concat([...walks.keys(),"#place="+radio,"#place="+office]);
  let i=paths.indexOf(selected);
  if (i<0) i=direction>0?-1:0;
  location.hash=paths[(i+direction+paths.length)%paths.length];
}
$("next").onclick=()=>turn(1);
$("prev").onclick=()=>turn(-1);
$("wander").onclick=()=>{
  const available=places.filter(p=>routeFor(p)!==selected);
  location.hash=routeFor(available[Math.floor(Math.random()*available.length)]);
};

function panel(label,title,message) {
  const info=node("div",null,"info");
  const heading=node("h2",title);
  heading.dir="auto";
  info.append(node("div",label,"eyebrow"),heading);
  if (message) {
    const welcome=node("p",message); welcome.dir="auto";info.append(welcome);
  }
  const actions=node("div",null,"actions");
  $("visit").replaceChildren(info,actions);
  $("shelf").replaceChildren();
  $("shelf").hidden=true;
  return {info,actions};
}

function shelf(title,entries) {
  const container=$("shelf"), group=node("div",null,"actions");
  container.hidden=false;
  if (title) container.append(node("h3",title));
  group.append(...entries);
  container.append(group);
}

// A printed station card is an excerpt. The QR always resolves to the station.
function excerpt(text, max) {
  const clean=text.replace(/\s+/gu," ").trim();
  if(Array.from(clean).length<=max) return clean;
  const start=Array.from(clean).slice(0,max-1).join("");
  const sentence=start.match(/^.*[.!?](?= )/u)?.[0];
  return sentence || start.trimEnd()+"…";
}

function printButton(card, path, code) {
  const btn=button("Save PNG",async()=>{
    if (btn.disabled) return;
    btn.disabled=true;
    const weather=skies[sky];
    try {
      const {postcardArt}=await import("./postcard.js");
      const image=await postcardArt(card,weather,path,code);
      if(!btn.isConnected) return;
      const a=node("a");
      a.download=code ? "light-tower-"+code+".png" : "light-tower.png";
      a.href=URL.createObjectURL(image);
      document.body.append(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    } catch(err) {note(err.message || "Could not save the image.",true);}
    finally { btn.disabled=false; }
  },"print");
  btn.title=code ? "Printable art with a QR code for this station" : "Print this postcard with its full link in a QR code";
  return btn;
}

function saveCalendar(card, code) {
  const url=URL.createObjectURL(new Blob([calendar(card, Date.now(), code)],{type:"text/calendar;charset=utf-8"}));
  const a=node("a");
  a.href=url;a.download="pointcast-open-house.ics";
  document.body.append(a);
  a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function appointment(card, code) {
  const when=card.meet*60000, end=when+1800000;
  const wrap=node("div",null,"meeting");
  const details=node("div"), title=node("b");
  details.append(title,node("small",dateText(when)+" · 30 min · "+new Date(when).toISOString().slice(0,16).replace("T"," ")+" UTC"));
  const btn=button("Save to calendar",()=>saveCalendar(card,code));
  function tick() {
    const now=Date.now(), mins=Math.ceil((when-now)/60000);
    title.textContent=(now>=end ? "Past open house" : now>=when ? "Open house · scheduled now" :
      mins<61 ? "Open house in "+mins+" min" : "Open house");
    btn.hidden=now>=end;
  }
  tick();clearInterval(timer);timer=setInterval(tick,15000);
  wrap.append(details,btn);
  $("shelf").hidden=false;
  $("shelf").append(wrap);
}
function followButton({db,decision}) {
  const saved=()=>link("In Sparrow ↗","/sparrow/stations/","button following");
  if (decision.previous && decision.change==="same") return saved();
  const name=decision.previous ? "Save new shows" : "Follow here";
  const follow=button(name,async()=>{
    follow.disabled=true;
    try {
      await subscribe(db,decision,false);
      if (!follow.isConnected) return;
      const next=saved();
      follow.replaceWith(next);
      next.focus({preventScroll:true});
      note("Saved to Sparrow on this device. Your unread shows are waiting there.");
    } catch {
      if(!follow.isConnected) return;
      note("Sparrow couldn’t save this copy. Reopen the station and try again.",true);
      follow.disabled=false;
    }
  },"follow");
  follow.title="Keep this signed station in Sparrow on this device";
  return follow;
}

function renderLight(card, {local=false, payload, station=null, post=null, sample=false, library=null}={}) {
  clearInterval(timer);
  active=card;weather();
  const code=station?.code, last=station?.shows.at(-1);
  const native=station && !post?.card;
  const title=native ? (readAnnouncement(last)?.reset ? code : last.title) : card.name;
  const message=native ? (readAnnouncement(last)?.reset ? "The standard light is back." : last.note) : card.message;
  const label=local ? (payload ? "Your preview · on this device" : "Preview · last valid design") :
    code ? [code,"Signature checked",station.shows.length+" show"+(station.shows.length===1?"":"s")].join(" · ") :
      sample ? "Sample walk · unsigned" : "Shared postcard · unsigned";
  const {info,actions}=panel(label,title,message);
  $("beacon").textContent=code || (local?"Preview":sample?card.name:"Postcard");
  $("beacon").href="#visit";
  $("beacon").onclick=focusVisit;
  $("sea").setAttribute("aria-label",LAMPS[card.lamp][0]+" light on a "+DESIGNS[card.design].toLowerCase()+" between Dream Street and Turf. Five beats: "+callName(card)+".");
  if (card === KEEP_GOING) {
    info.append(link("Block 0306 · keep going ↗",card.link,"profile"),
      node("small","Its caption, 12345, plays as C D E G A. Choose Make a copy to change the street."));
  } else if (card.link) {
    const neighbor=card.link.startsWith(HOME+"#station=") && stationCode(card.link.slice((HOME+"#station=").length));
    if (neighbor && card.link===HOME+lampFor(neighbor)) {
      info.append(link("Next light · "+neighbor+" →",lampFor(neighbor),"profile"));
    } else {
      const url=link(card.link+" ↗",card.link,"profile");
      info.append(node("small","Visitor link · check the address before opening"),url);
    }
  }
  if(code && post?.card && post.index!==station.shows.length-1) {
    const row=node("p","Latest broadcast · ","fine");
    row.append(link(last.title,hostedPageFor(code)+"#post-"+station.posts.at(-1)));
    info.append(row);
  }
  if(code) {
    const proof=node("details");
    proof.append(node("summary","Station details"),node("small",post?.card
      ? "The design appears in signed show "+(post.index+1)+". The signature confirms the station key. Links and collections are the broadcaster’s choices."
      : "Standard harbor light. No custom design is active for this station."),
      node("small","Station key · "+station.owner),node("small","Tip · "+station.tip_hash),
      link("Signed file ↗",hostedPageFor(code)+"station.json","fine"));
    info.append(proof);
    actions.append(link("Listen →",hostedPageFor(code),"primary"));
    if(library) actions.append(followButton(library));
    else proof.append(node("small","Sparrow storage is unavailable. Your saved station history could not be compared."));
    if(library?.decision.previous) proof.append(node("small","Matches the history in Sparrow on this device."));
  }
  const listen=button("♪ Play call",()=>play(false),"play");
  listen.title=callName(card);
  actions.append(listen);
  if (!local) {
    const stop=sample ? "#light="+encode(card) : selected;
    const print=native ? {...card,name:excerpt(title,36),message:excerpt(message,120)} : card;
    actions.append(bookmark(stop),button("Copy link",()=>copy(HOME+selected)),printButton(print,stop,code));
    if (!native) actions.append(button("Make a copy",()=>studio.remix(card)));
  } else {
    actions.append(node("span",callName(card),"stamp"));
    if (payload) actions.append(printButton(card,"#light="+payload));
  }
  if (card.meet && (!local || payload)) appointment(card,code);
  if (card.plots.length) {
    shelf(sample ? "Walk the street · "+card.plots.length+" stops" : "Next door",[button("View street ↗",()=>promenade(card),"show-street"),...card.plots.map(id=> {
      const p=plot(id);
      return link(p.name+" ↗",p.side==="a"?p.original:routeFor(p),"button");
    })]);
    $("shelf").append(node("small","View street loads the artists’ buildings from Office Noun.","fine"));
  }
  if (!code && !local) {
    info.append(node("p","Anyone can make or copy this design. Check the public station for signed versions.","fine"));
  }
  syncPins();audioButtons();
}
// Move focus within the builder without changing its fragment or sharing a draft.
for (const [id,destination] of [["to-preview","window"],["to-edit","workshop"],["to-share","share"]]) {
  $(id).onclick=()=>{
    const target=destination==="share" ? ($("invalid").hidden ? $("share") : $("invalid")) : $(destination);
    if(target.tagName!=="BUTTON") target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:destination==="share"?"center":"start"});
  };
}
function focusVisit(e) {
  e.preventDefault();
  $("visit").focus({preventScroll:true});
  $("visit").scrollIntoView({block:"nearest"});
}

async function visitStation(code, request) {
  $("beacon").textContent=code;
  $("beacon").href="#visit";
  $("beacon").onclick=focusVisit;
  active=standard(code);weather();
  panel("Station "+code,"Checking the signed file…","");
  try {
    const copy=await receiveHosted(code);
    if(view!==request) return;
    // Compare a prior local subscription before displaying its replacement.
    // Visiting must never advance a checkpoint or clear unread shows.
    bookshelf ??= openLibrary().catch(()=>null);
    const db=await bookshelf;
    const library=db ? {db,decision:await inspect(db,copy)} : null;
    if(view!==request) return;
    const {station}=copy, post=stationLight(station.shows);
    renderLight(post?.card || standard(code),{station,post,library});
  } catch {
    if(view!==request) return;
    const {actions}=panel("Station "+code+" · unverified","No checked signal","The file may be unavailable, invalid or different from your saved history. Its design hasn’t been loaded.");
    actions.append(button("Try again",()=>route()),link("Open station page",hostedPageFor(code),"button"));
  }
}

function walk(place, allowMotion=false) {
  const collection=collections[place.side], isDream=place.side==="d";
  const row=placeList(place.side), pos=row.indexOf(place);
  const street=$("street");
  $("walk").dataset.side=place.side;
  $("walk-title").textContent=collection.street;
  $("plot-count").textContent=(pos+1)+" / "+row.length;
  street.replaceChildren();
  const hidden=isDream && motion.matches && !allowMotion;
  for(const step of [-1,0,1]) {
    const p=row[(pos+row.length+step)%row.length];
    const card=step ? link("",routeFor(p),"piece") : node("div",null,"piece");
    const panel=node("figure");
    const caption=node("b",p.name);
    if(!step) card.setAttribute("aria-current","true");
    if(hidden) panel.textContent=p.location;
    else {
      // Only catalog entries can supply images. A visitor's URL is never loaded.
      const image=node("img");
      image.alt=p.name+" by "+collection.by;
      image.referrerPolicy="no-referrer";
      image.onerror=()=>{ panel.textContent="Open original ↗"; };
      image.src=p.image;
      panel.append(image);
    }
    card.append(panel,caption);
    street.append(card);
  }
  $("art-credit").replaceChildren(document.createTextNode("Art by "),link(collection.by,collection.credit),
    document.createTextNode(" · via "),link("Office Noun",place.original));
  if(hidden) $("art-credit").append(document.createTextNode(" · "),button("Show moving art",()=>walk(place,true),"link"));
  const meters=blocks(byId.get(office),place);
  const text=isDream ? "Dream Street · "+place.location :
    "Turf "+place.location+" · "+(meters===0 ? "The starting office" : meters+" blocks from the Office");
  const {info,actions}=panel(collection.chain+" · "+text,place.name,"");
  const links=node("p",null,"fine");
  links.append(link("Token #"+place.token+" ↗",place.market),document.createTextNode("  ·  "),
    link("December 2026 receipt ↗",place.receipt));
  const proof=node("details");
  const contractUrl=(isDream ? "https://tzkt.io/" : "https://etherscan.io/address/")+collection.contract;
  proof.append(node("summary","Contract & collection"),
    node("small",collection.street+" · "+(isDream?"Tezos FA2":"Ethereum ERC-721")),
    link(collection.contract,contractUrl,"fine"),
    node("p","This is a record of a past purchase. Placing a link on your street carries no ownership or land rights.","fine"));
  info.append(links,proof);
  if(isDream && (place.id===radio || place.location==="No. 34")) {
    const gapNote=node("p","The gap between Nos. 34 and 36 belongs to ","fine");
    gapNote.append(link("Crypto X Change",gap.url),document.createTextNode(", outside the 51 collected works."));
    info.append(gapNote);
  }
  if(!isDream && meters>0) info.append(node("p","Lunch game · Round trip from the Office with 20 minutes to eat takes "+(20+2*meters)+" minutes.","fine"));
  actions.append(button("＋ Add to my street",()=>{
    studio.include(place.id);
    location.hash="build";
  },"primary"),link("Open original ↗",place.original,"button"),bookmark(selected),button("Copy link",()=>copy(HOME+selected)));
  const neighbors=nearby(place.id);
  shelf(isDream ? "Next door" : "Nearest on the Turf grid",neighbors.map(p=> link(p.name+(isDream ? "" : " · "+blocks(place,p)+" blocks"),routeFor(p),"button")));
  syncPins();
}

function route() {
  const request=++view;
  if ($("status").hasAttribute("data-error")) note();
  const hash=location.hash;
  let code=null, place=null, card=null;
  const edit=hash==="#build", saved=hash==="#saved", sample=walks.get(hash);
  if(sample) {card=sample.card;sky=1;}
  else if(hash.startsWith("#station=")) code=stationCode(hash.slice(9));
  else if(hash.startsWith("#place=")) place=byId.get(hash.slice(7));
  else if(hash.startsWith("#light=")) {
    try { card=decode(hash.slice(7)); } catch { /* No partial or implicit import. */ }
  }
  if(!card && !code && !edit && !saved && !place) {
    code="MH";
    if(hash && hash!=="#harbor" && hash!=="#main") {
      note("This address didn’t open. Your draft is safe. Showing MH.", true);
    }
  }
  clearInterval(timer);
  const nextLane=saved ? "saved" : place ? place.side : "stations";
  if(lane!==nextLane) $("search").value="";
  lane=nextLane;
  selected=edit||card||saved ? hash : place ? routeFor(place) : lampFor(code);
  $("stage").hidden=!!place;
  $("walk").hidden=!place;
  $("ring").hidden=!!place;
  $("travel").hidden=edit;
  $("pins").hidden=edit;
  $("build").hidden=edit;
  $("workshop").hidden=!edit;
  $("close-editor").hidden=!edit;
  $("directory").hidden=edit;
  document.body.classList.toggle("editing",edit);
  for(const tab of document.querySelectorAll("[data-lane]")) {
    if(tab.dataset.lane===lane) tab.setAttribute("aria-current","page");
    else tab.removeAttribute("aria-current");
  }
  showList();
  // Write the address once per navigation. Neither a late station response
  // nor repainting a street for a motion change should overwrite what was typed.
  const address=$("address");
  if(edit) studio.open();
  else if(place) {
    address.value=collections[place.side].path+"/"+place.token;
    walk(place);
  } else if(card) {
    address.value=sample ? selected.slice(1) : "postcard";
    renderLight(card,{sample});
  } else if(saved) {
    address.value="saved";
    $("beacon").textContent="MH";$("beacon").href="#station=MH";$("beacon").onclick=null;
    active=standard("MH");weather();
    const {actions}=panel("Local collection","Your saved stops",stops.length ? "Return to a tower, a shared postcard or a building below." : "Visit a station or a building, then choose Save.");
    actions.append(link("My stations in Sparrow","/sparrow/stations/","button"),link("Visit MH",lampFor("MH"),"button"),link("Visit the Office",routeFor(byId.get(office)),"button"));
  } else {
    address.value=code;
    visitStation(code,request);
  }
  if (request>1) {
    window.scrollTo({top:0,behavior:"instant"});
    const target=saved ? $("directory") : $("window");
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    if(saved) target.scrollIntoView({block:"nearest"});
  }
}
window.addEventListener("hashchange",route);
window.addEventListener("pageshow",e=>{
  if (!e.persisted) return;
  stops=readStops();
  offset=0;
  route();directory();
});
document.querySelector(".skip").onclick=e=>{
  e.preventDefault();
  $("main").tabIndex=-1;
  $("main").focus();
};
route();
directory();
// The first-party client handles both popup and mobile redirect returns. Install
// its event listeners before it consumes any one-time code from a redirect.
if (location.hash === "#build" || new URLSearchParams(location.search).has("pc_state")) loadConnect();
else window.addEventListener("hashchange",()=>{ if (location.hash==="#build") loadConnect(); });
function loadConnect() {
  if ($("pc-connect")) return;
  const client=node("script");
  client.id="pc-connect";
  client.src="/connect.js";
  document.head.append(client);
}
