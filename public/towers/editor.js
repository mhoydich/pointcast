import { openLots } from "./street.js";
import { plot, collections, places } from "./places.js";
import { DESIGNS, FLAGS, LAMPS, NEW, announcement, bytes, decode, encode, PREFIX, tokenLink } from "./model.js";
import { $, button, copy, dialog, localDate, node, note } from "./ui.js";

const KEY = "pointcast:towers:draft:v1";
export function workshop(onPreview) {
  let draft = { ...NEW }, saved = null, conflict = false, payload = null, pattern = 0;
  const form = $("workshop");
  const flag = $("flag"), lamps = $("lamps"), designs = $("designs"), notes = $("notes");
  const stamps = [];
  const hasConflict = value => { conflict = value; $("conflict").hidden = !value; };
  const message = s => { $("storage").textContent = s; };

  function restore() {
    let value;
    try { value = localStorage.getItem(KEY); }
    catch { message("In this tab only"); return; }
    saved = value;
    try { draft = value ? decode(value) : { ...NEW }; message(value ? "Saved here" : "Private draft"); }
    catch { message("Unreadable saved draft"); hasConflict(true); return; }
    hasConflict(false);
  }
  function persist(next, overwrite = false) {
    try {
      const other = localStorage.getItem(KEY);
      if (!overwrite && (conflict || other !== saved)) {
        hasConflict(true);
        message("Two drafts");
        return;
      }
      localStorage.setItem(KEY, next);
      saved = next;
      hasConflict(false);
      message("Saved here");
    } catch { message("In this tab only"); }
  }
  window.addEventListener("storage", e => {
    if (e.key !== KEY && e.key !== null) return;
    try {
      if (localStorage.getItem(KEY) === saved) return;
      if (form.hidden) { restore(); fill(); }
      else { hasConflict(true); message("Two drafts"); }
    } catch { message("In this tab only"); }
  });
  $("load-newer").onclick = () => { restore(); fill(); update(false); };
  $("keep-local").onclick = () => { update(true, true); };

  function update(save = true, overwrite = false) {
    const time = $("meet").value;
    // Preserve the exact minute when reopening a shared date in a DST overlap.
    const meet = !time ? 0 : draft.meet && localDate(draft.meet*60000) === time
      ? draft.meet : Date.parse(time) / 60000;
    const signal = Array.from({length:8}, (_,i) => parseInt(stamps.slice(i*8,i*8+8)
      .map(el => el.getAttribute("aria-pressed") === "true" ? "1" : "0").join(""),2).toString(16).padStart(2,"0")).join("");
    payload = null;
    $("broadcast").removeAttribute("href");
    $("broadcast").setAttribute("aria-disabled", "true");
    $("share").disabled = true;
    $("size").textContent = "";
    $("invalid").hidden = true;
    $("invalid").textContent = "";
    try {
      const next = {
        ...draft, name: $("light-name").value.trim(), message: $("message").value.trim(),
        call: [...notes.children].map(el => el.value).join(""), flag: signal,
        meet, link: $("web").value.trim(),
      };
      if (!$("meet").validity.valid || (time && localDate(meet*60000) !== time)) {
        throw Error("Choose an existing date and local time.");
      }
      const encoded = encode(next);
      draft = decode(encoded);
      payload = encoded;
      const size = bytes(announcement(draft).note);
      $("share").disabled = false;
      if (size <= 640) {
        $("broadcast").href = "/magpie/station/#tower=" + encoded;
        $("broadcast").removeAttribute("aria-disabled");
        $("size").textContent = size + " / 640 bytes for a broadcast";
      } else {
        $("size").textContent = size + " / 640 bytes. Copy the full postcard or shorten the welcome or link to broadcast it.";
      }
      if (save) persist(encoded, overwrite);
    } catch (err) {
      message("Last valid draft kept");
      $("invalid").textContent = err.message;
      $("invalid").hidden = false;
    }
    if (!form.hidden) onPreview(draft, payload);
  }

  function updateChoices() {
    for (const [buttons,key] of [[designs,"design"], [lamps,"lamp"]]) {
      [...buttons.children].forEach((el,i) => {
        el.setAttribute("aria-pressed", String(i === draft[key]));
        if (key === "lamp") el.firstChild.textContent = i === draft[key] ? "✓" : "";
      });
    }
    flag.style.setProperty("--lit", LAMPS[draft.lamp][1]);
  }

  function plotList() {
    $("street-count").textContent = "· " + draft.plots.length + " / 5";
    const container = $("plot-list");
    container.replaceChildren();
    draft.plots.forEach((id,i) => {
      const place = plot(id);
      const item = node("div", null, "row");
      item.append(node("span", place.name));
      function control(symbol, label, fn) {
        const btn = button(symbol, () => {
          const next = draft.plots.slice();
          fn(next);
          draft = { ...draft, plots:next };
          plotList();
          update();
          $("add-plot").focus({preventScroll:true});
        });
        btn.setAttribute("aria-label", label + " " + place.name);
        item.append(btn);
      }
      if (i > 0) control("↑","Move up", a => { [a[i-1],a[i]] = [a[i],a[i-1]]; });
      if (i < draft.plots.length-1) control("↓","Move down", a => { [a[i+1],a[i]] = [a[i],a[i+1]]; });
      control("×","Remove",a => a.splice(i,1));
      container.append(item);
    });
    for (const opt of $("add-plot").options) opt.disabled = draft.plots.includes(opt.value);
    $("add-plot").value = [...$("add-plot").options].find(el => !el.disabled).value;
    $("add").disabled = $("add-lot").disabled = draft.plots.length >= 5;
  }
  function paintFlag(hex) {
    stamps.forEach((cell,i) => {
      const nibble = parseInt(hex[Math.floor(i/4)],16);
      cell.setAttribute("aria-pressed", String(Boolean(nibble & (8 >> (i%4)))));
    });
  }
  function fill() {
    $("light-name").value = draft.name;
    $("message").value = draft.message;
    $("web").value = draft.link;
    $("meet").value = draft.meet ? localDate(draft.meet*60000) : "";
    [...notes.children].forEach((el,i) => { el.value = draft.call[i]; });
    paintFlag(draft.flag);
    updateChoices();
    plotList();
  }

  DESIGNS.forEach((name,design) => {
    designs.append(button(name, () => { draft = { ...draft, design }; updateChoices(); update(); }));
  });
  LAMPS.forEach(([name,color],lamp) => {
    const swatch = button("", () => { draft = { ...draft, lamp }; updateChoices(); update(); });
    swatch.append(node("span"));
    swatch.setAttribute("aria-label",name);
    swatch.title = name;
    swatch.style.setProperty("--lit",color);
    lamps.append(swatch);
  });
  for(let i = 0; i < 64; i++) {
    const cell = button("", () => { cell.setAttribute("aria-pressed",String(cell.getAttribute("aria-pressed") !== "true")); update(); });
    cell.setAttribute("aria-label", "Row " + (Math.floor(i/8)+1) + ", column " + (i%8+1));
    cell.tabIndex = i===0 ? 0 : -1;
    cell.onfocus = () => { stamps.forEach(b => { b.tabIndex = b === cell ? 0 : -1; }); };
    cell.onkeydown = e => {
      const delta = { ArrowLeft:-1, ArrowRight:1, ArrowUp:-8, ArrowDown:8 }[e.key];
      if (delta) { e.preventDefault();stamps[(i+64+delta)%64].focus(); }
    };
    stamps.push(cell);
    flag.append(cell);
  }
  $("clear-flag").onclick = () => { paintFlag("0".repeat(16)); update(); };
  $("flip").onclick = () => {
    stamps.forEach(cell => cell.setAttribute("aria-pressed",String(cell.getAttribute("aria-pressed")!=="true")));
    update();
  };
  $("pattern").onclick = () => { paintFlag(FLAGS[++pattern%FLAGS.length]); update(); };
  for (let i=1; i<=5; i++) {
    const select = node("select");
    select.setAttribute("aria-label","Beat "+i);
    ["–","C","D","E","G","A"].forEach((key,index) => select.add(new Option(key,String(index))));
    notes.append(select);
  }
  $("shuffle").onclick = () => {
    for(const s of notes.children) s.value = String(1+Math.floor(Math.random()*5));
    update();
  };
  for (const [side,collection] of Object.entries(collections)) {
    const group = node("optgroup");
    group.label = collection.street;
    for (const p of places.filter(p => p.side === side)) group.append(new Option(p.name + " · " + p.location, p.id));
    $("add-plot").append(group);
  }
  const include = (id) => {
    if (!plot(id) || draft.plots.includes(id)) { note("That building is already on your street.");return; }
    if (draft.plots.length>=5) { note("Your street has five buildings. Remove one to make room.",true);return; }
    draft = { ...draft, plots:[...draft.plots,id] };
    plotList();
    update();
    note(plot(id).name + " added to your draft.");
  };
  $("add").onclick = () => include($("add-plot").value);
  $("get-lots").onclick = async () => {
    $("get-lots").disabled = true;
    const info = $("lot-info");
    info.hidden = false;
    info.textContent = "Reading the public list…";
    try {
      const publicLots = await openLots();
      if (!publicLots.size) throw Error();
      $("lot").replaceChildren();
      for (const [id, b] of publicLots) $("lot").add(new Option("No. " + id.slice(1) + " · " + b.name, id));
      $("anybody").hidden = false;
      $("get-lots").hidden = true;
      info.textContent = "The postcard saves the building number. The artwork stays at Office Noun.";
    } catch { info.textContent = "Anybody Street is unavailable. Try again, or use its public link."; }
    finally { $("get-lots").disabled = false; }
  };
  $("add-lot").onclick = () => include($("lot").value);
  $("block").onchange = () => {
    if (!$("block").value) return;
    $("web").value = "#" + $("block").value;
    $("block").value = "";
    update();
  };
  $("network").onchange = () => { $("contract").placeholder = $("network").value === "tezos" ? "KT1…" : "0x…"; };
  $("use-token").onclick = () => {
    try {
      $("web").value = tokenLink($("network").value, $("contract").value.trim(), $("token").value.trim());
      update();
      $("web").focus();
    } catch(err) { note(err.message, true); }
  };
  $("remove-time").onclick = () => { $("meet").value = ""; update(); };
  form.oninput = event => {
    if (["network","contract","token","add-plot","block","lot"].includes(event.target.id)) return;
    update();
  };
  form.onsubmit = event => {
    event.preventDefault();
    if (payload) copy(PREFIX + payload);
  };
  $("discard").onclick = async () => {
    if (!await dialog("Start a new light?", "This replaces your draft on this device. Your published shows and saved stops stay as they are.", "Start over")) return;
    draft = { ...NEW };
    $("identity").replaceChildren();
    $("contract").value = $("token").value = "";
    fill();
    update();
  };

  // Connect is a one-time suggestion. Do not retain the card, account, wallet,
  // or ownership metadata, even if the person put them on a public profile.
  function suggest(identity) {
    const handle=identity?.card?.handle;
    if (form.hidden) return;
    if (typeof handle!=="string" || !/^[a-z0-9-]{3,24}$/.test(handle)) {
      note("This card has no public handle. Type your name to continue.", true);
      return;
    }
    const name=Array.from(String(identity.card.name || "@"+handle)).slice(0,36).join("");
    const box=$("identity");
    box.hidden=false;
    box.replaceChildren(node("p","Add only what you want on your postcard. These choices replace the corresponding field."));
    const options=node("div",null,"actions");
    const put = (id,value) => { $(id).value=value;update();$(id).focus(); };
    options.append(button("Name · " + name, () => put("light-name",name)),
      button("Link · @"+handle, () => {
        $("door").open=true;put("web","https://pointcast.xyz/shortwave#@"+handle);
      }),button("Dismiss", () => { box.hidden=true;box.replaceChildren(); },"link"));
    box.append(options);
  }
  document.addEventListener("pointcast:connected", e => suggest(e.detail));
  document.addEventListener("pointcast:error", () => note("Card unavailable. You can keep building here.",true));
  $("connect").onclick = async () => {
    if(!window.PointCast) { note("PointCast Connect is unavailable. You can type a name instead.",true);return; }
    $("connect").disabled=true;
    try {
      suggest(await window.PointCast.connect({scope:["card"],mode:"popup",redirectUri:location.origin+"/towers/#build"}));
    } catch { note("No card added. Your draft is unchanged.",true); }
    finally { $("connect").disabled=false; }
  };

  restore();
  fill();
  return {
    open() { update(false); },
    include(id) { $("collection").open=true;include(id); },
    async remix(card) {
      if (!await dialog("Make your own copy?", "This design replaces your local draft. Review the welcome, link and time before sharing a copy.", "Use a copy")) return;
      draft=decode(encode(card));
      fill();update();
      location.hash="build";
    },
  };
}
