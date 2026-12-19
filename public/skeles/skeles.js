/* Skeles shelf. Reads which Randomly Common Skeles three wallets hold from TzKT, falls back to a dated snapshot.
   Everything from the chain is rendered with textContent. Links are built only from the fixed contract + digit ids.
   Images come from objkt's media CDN, the same place /pond reads them from (ipfs.io now rate-limits browsers). Art is shown unaltered: a plain <img> of John Karel's own thumbnail, never drawn on, cropped or recoloured. */
(function () {
  "use strict";
  var D = window.SKELES_DATA;
  var CONTRACT = "KT1HZVd9Cjc2CMe3sQvXgbxhpJkdena21pih";
  var API = "https://api.tzkt.io/v1/tokens/balances";
  var PAGE = "https://pointcast.xyz/skeles/";
  var WALLETS = [
    { k: "c", addr: "tz1UWibBbQXvuSkThsLUGAaL4R5j7X3PSCKj", title: "The collector", sub: "officenoun.tez", verb: "Bought" },
    { k: "m", addr: "tz2FjJhB1gb9Xc2qNB7QgFkdBZkGCCRMxdFw", title: "Mike's Kukai wallet", sub: "", verb: "Acquired" },
    { k: "k", addr: "tz28VHDkPm9do7KyjARgW2nFFQ9DjfbaWR9x", title: "The old kansasdao wallet", sub: "kansasdao.tez (lapsed)", verb: "Acquired" }
  ];
  var CATS = ["Hat", "Glasses", "Body", "Arm", "Hand", "Bottom", "Top", "Background"];
  var ID = /^\d{1,80}$/, CID = /^[A-Za-z0-9]{46,100}$/, ADDR = /^tz[1-4][1-9A-HJ-NP-Za-km-z]{33}$/;
  var $ = function (id) { return document.getElementById(id); };
  var items = [], mode = "snapshot";

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = String(text); return n; }
  function clean(s, max) {
    s = typeof s === "string" ? s : "";
    s = s.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u206f\ufeff]/g, " ").replace(/\s+/g, " ").trim();
    var a = Array.from(s); return a.length > max ? a.slice(0, max).join("") : s;
  }
  function tokenUrl(id) { return "https://objkt.com/tokens/" + CONTRACT + "/" + id; }
  function imgUrl(cid) { return CID.test(cid || "") ? "https://assets.objkt.media/file/assets-003/" + cid + "/artifact" : ""; }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); if (!m) return "";
    var mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2] - 1];
    return +m[3] + " " + mon + " " + m[1];
  }

  /* ---------- data ---------- */
  function fromSnapshot() {
    return D.snapshot.map(function (s) { return { w: s.w, id: s.id, name: s.name, cid: s.thumb, got: s.got, attrs: s.attrs }; });
  }
  function cidOf(uri) { var m = /^ipfs:\/\/([A-Za-z0-9]{46,100})$/.exec(typeof uri === "string" ? uri : ""); return m ? m[1] : ""; }
  function fromRow(row, wkey) {
    var t = row && row.token, c = t && t.contract;
    if (!t || !c || c.address !== CONTRACT) return null;
    var id = String(t.tokenId);
    if (!ID.test(id) || !(Number(row.balance) > 0)) return null;
    var m = t.metadata || {}, cid = cidOf(m.thumbnailUri);
    if (!cid && Array.isArray(m.formats)) m.formats.forEach(function (f) { if (!cid && f && f.dimensions && f.dimensions.value === "350x350") cid = cidOf(f.uri); });
    if (!cid) cid = cidOf(m.displayUri) || cidOf(m.artifactUri);
    var attrs = [];
    if (Array.isArray(m.attributes)) m.attributes.forEach(function (a) {
      if (a && CATS.indexOf(a.name) > -1 && typeof a.value === "string") attrs.push([a.name, clean(a.value, 16)]);
    });
    return { w: wkey, id: id, name: clean(m.name, 40) || "Skele", cid: cid, got: (row.firstTime || "").slice(0, 10), attrs: attrs };
  }
  function loadLive() {
    return Promise.all(WALLETS.map(function (w) {
      var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 9000);
      var url = API + "?account=" + w.addr + "&token.contract=" + CONTRACT + "&balance.gt=0&limit=200";
      return fetch(url, { signal: ctl.signal, headers: { accept: "application/json" } }).then(function (r) {
        clearTimeout(timer); if (!r.ok) throw new Error("http " + r.status); return r.json();
      }).then(function (rows) {
        if (!Array.isArray(rows)) throw new Error("shape");
        return rows.map(function (x) { return fromRow(x, w.k); }).filter(Boolean);
      });
    })).then(function (lists) {
      var all = [];
      lists.forEach(function (l) { l.sort(function (a, b) { return a.got < b.got ? -1 : a.got > b.got ? 1 : a.id < b.id ? -1 : 1; }); all = all.concat(l); });
      return all;
    });
  }

  /* ---------- poster + wallets ---------- */
  function renderGrid() {
    var g = $("sk-grid"); g.textContent = "";
    $("sk-count").textContent = items.length;
    if (!items.length) { g.appendChild(el("li", "sk-empty", "None of the three wallets hold a Skele right now.")); return; }
    items.forEach(function (it, i) {
      it.n = i + 1;
      var li = el("li", "sk-tile"), a = el("a");
      a.href = tokenUrl(it.id); a.target = "_blank"; a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", "Skele " + it.n + ", " + it.name + ", on objkt");
      var src = imgUrl(it.cid);
      if (src) {
        var im = document.createElement("img");
        im.src = src; im.width = 350; im.height = 350; im.loading = "lazy"; im.decoding = "async";
        im.alt = "Randomly Common Skele " + it.name;
        im.addEventListener("error", function () { var ph = el("span", "sk-ph", "image not loading"); im.replaceWith(ph); });
        a.appendChild(im);
      } else a.appendChild(el("span", "sk-ph", "no image"));
      a.appendChild(el("span", "sk-no", "No. " + it.n));
      li.appendChild(a); g.appendChild(li);
    });
  }
  function renderWallets() {
    var box = $("sk-wallets"); box.textContent = "";
    WALLETS.forEach(function (w) {
      var mine = items.filter(function (it) { return it.w === w.k; });
      var s = el("div", "sk-wal");
      s.appendChild(el("h3", "", w.title + " · " + mine.length));
      var p = el("p", "sk-addr");
      var a = el("a", "", w.addr); a.href = "https://objkt.com/users/" + w.addr; a.target = "_blank"; a.rel = "noopener noreferrer";
      p.appendChild(a); if (w.sub) p.appendChild(document.createTextNode(" · " + w.sub));
      s.appendChild(p);
      var ul = el("ul");
      if (!mine.length) ul.appendChild(el("li", "", "None right now."));
      mine.forEach(function (it) {
        var li = el("li");
        var l = el("a", "", "No. " + it.n + "  " + it.name); l.href = tokenUrl(it.id); l.target = "_blank"; l.rel = "noopener noreferrer";
        li.appendChild(l);
        if (it.got) li.appendChild(el("span", "sk-d", w.verb + " " + fmtDate(it.got)));
        ul.appendChild(li);
      });
      s.appendChild(ul); box.appendChild(s);
    });
  }

  /* ---------- trait explorer ---------- */
  var showAll = false, LIMIT = 15;
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function renderBars() {
    var cat = $("sk-cat").value, only = $("sk-only").checked;
    var rows = (D.traits[cat] || []).map(function (r) { return { v: r[0], n: r[1] }; });
    var ours = {};
    items.forEach(function (it) { it.attrs.forEach(function (a) { if (a[0] === cat) (ours[a[1]] = ours[a[1]] || []).push(it.n); }); });
    Object.keys(ours).forEach(function (v) { if (!rows.some(function (r) { return r.v === v; })) rows.push({ v: v, n: null }); });
    var ourCount = Object.keys(ours).length;
    var list = only ? rows.filter(function (r) { return ours[r.v]; }) : rows;
    var max = rows.length ? rows[0].n : 1;
    var shown = (only || showAll) ? list : list.slice(0, LIMIT);
    var bars = $("sk-bars"); bars.textContent = "";
    shown.forEach(function (r) {
      var li = el("li", "sk-row" + (ours[r.v] ? " sk-ours" : ""));
      li.appendChild(el("span", "sk-v", r.v));
      var tr = el("span", "sk-track"), f = el("span", "sk-fill");
      f.style.display = "block"; f.style.width = r.n == null ? "1%" : Math.max(1, Math.round(r.n / max * 100)) + "%";
      tr.appendChild(f); li.appendChild(tr);
      li.appendChild(el("span", "sk-n", r.n == null ? "n/a" : fmt(r.n) + " · " + (r.n / D.total * 100).toFixed(2) + "%"));
      if (ours[r.v]) li.appendChild(el("span", "sk-ourtag", "Ours: No. " + ours[r.v].join(", No. ")));
      bars.appendChild(li);
    });
    if (!shown.length) bars.appendChild(el("li", "sk-row", "None of ours carry a value in this trait."));
    $("sk-tx-sum").textContent = cat + ": " + (D.traits[cat] || []).length + " values. Our " + items.length + " Skeles carry " + ourCount + " different ones. Showing " + shown.length + " of " + list.length + ", most common first.";
    var more = $("sk-more");
    more.hidden = only || list.length <= LIMIT;
    more.textContent = showAll ? "Show the top " + LIMIT + " only" : "Show all " + list.length + " values";
  }
  function initTraits() {
    var sel = $("sk-cat");
    CATS.forEach(function (c) { var o = el("option", "", c); o.value = c; sel.appendChild(o); });
    sel.addEventListener("change", function () { showAll = false; renderBars(); });
    $("sk-only").addEventListener("change", renderBars);
    $("sk-more").addEventListener("click", function () { showAll = !showAll; renderBars(); });
  }

  /* ---------- share ---------- */
  var TEXT = "Our Skeles: the Randomly Common Skeles by John Karel that PointCast's wallets own.";
  function say(msg) { $("sk-sharemsg").textContent = msg; }
  function copy() {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(PAGE);
    return new Promise(function (ok, no) {
      var t = document.createElement("textarea"); t.value = PAGE; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? ok() : no(); } catch (e) { no(e); } t.remove();
    });
  }
  function copyThen(msg) { copy().then(function () { say(msg); }, function () { say("Copy did not work. The link is " + PAGE); }); }
  function initShare() {
    $("sk-text").href = "sms:?&body=" + encodeURIComponent(TEXT + " " + PAGE);
    $("sk-copy").addEventListener("click", function () { copyThen("Link copied."); });
    $("sk-share").addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({ title: "OUR SKELES", text: TEXT, url: PAGE }).then(function () { say("Shared."); }, function (e) { if (!e || e.name !== "AbortError") copyThen("Sharing failed, so the link is copied."); });
      } else copyThen("This browser has no share sheet, so the link is copied.");
    });
  }

  /* ---------- go ---------- */
  function paint() { renderGrid(); renderWallets(); renderBars(); }
  initShare(); initTraits();
  items = fromSnapshot(); paint();
  var asOf = "snapshot of 17 Dec 2026";
  $("sk-status").textContent = "Reading the wallets live…";
  loadLive().then(function (live) {
    items = live; mode = "live"; paint();
    $("sk-status").textContent = "Live from TzKT, read " + new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC. " + live.length + " Skeles held now.";
  }, function () {
    mode = "snapshot"; $("sk-status").textContent = "Live read unavailable. Showing the " + asOf + " (" + items.length + " Skeles).";
  });
})();
