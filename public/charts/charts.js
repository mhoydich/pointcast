// The PointCast Charts: which tapes and boards people actually opened, this week against last week.
// Built only from the public counters (/api/listen and /api/pins): counts, no visitor data.
(async () => {
  const $ = s => document.querySelector(s);
  const C = window.ChipCode;
  const day = d => d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const today = new Date();
  const days = n => Array.from({ length: n }, (_, i) => day(new Date(today.getTime() - i * 86400000)));
  const thisWeek = days(7), lastWeek = days(14).slice(7);
  const sum = (d, list) => list.reduce((s, k) => s + (d?.[k] || 0), 0);
  const SRC = { qr: 'scanned a poster', x: 'from X', toy: 'from a toy', wall: 'from the poster wall', loom: 'from the Loom', tumblr: 'from Tumblr', other: 'direct' };

  const [listen, pins, tapes, chips] = await Promise.all([
    fetch('/api/listen').then(r => r.json()).catch(() => ({ playlists: [] })),
    fetch('/api/pins').then(r => r.json()).catch(() => ({ boards: [] })),
    fetch('/tapes/tapes.json').then(r => r.json()).then(d => d.tapes),
    fetch('/chips/chips.json').then(r => r.json()).then(d => d.boards),
  ]);

  function rank(rows) {
    rows.sort((a, b) => b.week - a.week || b.total - a.total || a.name.localeCompare(b.name));
    const prev = [...rows].sort((a, b) => b.last - a.last || b.total - a.total).map(r => r.key);
    rows.forEach((r, i) => {
      r.rank = i + 1;
      const was = prev.indexOf(r.key) + 1;
      r.move = r.last === 0 && r.week > 0 ? 'new' : r.week === 0 && r.last === 0 ? 'quiet' : was - r.rank;
      const top = Object.entries(r.from || {}).sort((a, b) => b[1] - a[1])[0];
      r.top = top ? SRC[top[0]] || top[0] : '';
    });
    return rows;
  }
  const T = rank(tapes.map(t => {
    const p = (listen.playlists || []).find(p => p.slug === t.slug) || {};
    return { key: t.slug, name: t.name, sub: `${t.id} · from the playlist “${t.playlist}”`, href: `/tapes/${t.slug}/`, colors: [t.ink, t.hi, t.field, t.card], fig: `/tapes/fig/${t.slug}.png`, total: p.total || 0, week: sum(p.days, thisWeek), last: sum(p.days, lastWeek), from: p.from };
  }));
  const B = rank(chips.map(b => {
    const p = (pins.boards || []).find(p => p.slug === b.slug) || {};
    return { key: b.slug, name: b.board, sub: `${b.id} · ${b.pins} pins`, href: `/chips/${b.slug}/`, colors: b.colors, board: b, total: p.total || 0, week: sum(p.days, thisWeek), last: sum(p.days, lastWeek), from: p.from };
  }));

  const wk = new Date(today.getTime() - 6 * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' });
  $('#week').textContent = `The seven days ending ${today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/Los_Angeles' })} (since ${wk})`;
  const totalWeek = T.reduce((s, r) => s + r.week, 0) + B.reduce((s, r) => s + r.week, 0);
  const totalAll = (listen.total || 0) + (pins.total || 0);
  $('#totals').textContent = `${totalWeek} opens this week · ${totalAll} all time`;

  function moveLabel(r) {
    if (r.move === 'new') return ['NEW', 'new', 'New this week'];
    if (r.move === 'quiet') return ['—', 'flat', 'Waiting for its first play'];
    if (r.move > 0) return [`▲${r.move}`, 'up', `Up ${r.move} from last week`];
    if (r.move < 0) return [`▼${-r.move}`, 'down', `Down ${-r.move} from last week`];
    return ['=', 'flat', 'Same as last week'];
  }
  async function art(r, size) {
    if (r.fig) { const i = new Image(); i.src = r.fig; i.alt = ''; i.width = size; i.height = size; return i; }
    const b = r.board, t = await C.traitsFromNames(b.traits);
    const { canvas } = await C.nounCanvas(t, { b: b.colors[b.paint.b], a: b.colors[b.paint.a], h: b.colors[b.paint.h], g: b.colors[b.paint.g] }, { size: 96, bg: b.colors[5] });
    return canvas;
  }
  async function fill(host, rows, unit) {
    for (const r of rows) {
      const [m, cls, title] = moveLabel(r);
      const li = document.createElement('li'); li.className = r.rank === 1 && r.week > 0 ? 'top1' : '';
      li.innerHTML = `<b class="rk">${r.rank}</b><span class="mv ${cls}" title="${title}">${m}</span><a class="ar"></a><span class="tx"><a class="nm"></a><small class="sb"></small></span><span class="ct"><b>${r.week}</b><small>${unit} this week</small></span><span class="sw">${r.colors.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
      li.querySelector('.nm').textContent = r.name; li.querySelector('.nm').href = r.href;
      li.querySelector('.sb').textContent = `${r.sub}${r.total ? ` · ${r.total} all time` : ''}${r.top ? ` · mostly ${r.top}` : ''}`;
      const a = li.querySelector('.ar'); a.href = r.href; a.setAttribute('aria-label', r.name); a.appendChild(await art(r, 52));
      host.appendChild(li);
    }
  }
  await fill($('#tapes'), T, 'plays');
  await fill($('#boards'), B, 'opens');

  // number one
  const best = [...T, ...B].sort((a, b) => b.week - a.week || b.total - a.total)[0];
  if (best && (best.week || best.total)) {
    $('#oneName').textContent = best.name; $('#oneName').href = best.href;
    $('#oneSub').textContent = `${best.week} this week · ${best.total} all time${best.top ? ` · mostly ${best.top}` : ''}`;
    const a = await art(best, 140); $('#oneArt').appendChild(a); $('#one').hidden = false;
    document.documentElement.style.setProperty('--hot', best.colors[1] || '#c8261b');
  }

  // where the plays come from
  const src = {};
  for (const r of [...T, ...B]) for (const [k, v] of Object.entries(r.from || {})) src[k] = (src[k] || 0) + v;
  const sTot = Object.values(src).reduce((s, v) => s + v, 0);
  const sh = $('#sources');
  for (const [k, v] of Object.entries(src).sort((a, b) => b[1] - a[1])) {
    const d = document.createElement('div'); d.className = 'src';
    d.innerHTML = `<span></span><i style="width:${Math.max(3, v / sTot * 100)}%"></i><b>${v}</b>`; d.querySelector('span').textContent = SRC[k] || k;
    sh.appendChild(d);
  }
  if (!sTot) sh.innerHTML = '<p class="quiet">No plays counted yet.</p>';

  // a poster of this week's chart
  $('#poster').addEventListener('click', async () => {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
    x.fillStyle = '#f5eedd'; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = '#c8261b'; x.fillRect(0, 0, 1080, 210);
    x.fillStyle = '#f5eedd'; x.font = '84px Marker'; x.fillText('THE CHARTS', 60, 120);
    x.font = '700 24px Jost'; try { x.letterSpacing = '4px'; } catch {} x.fillText(`POINTCAST · WEEK ENDING ${today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' }).toUpperCase()}`, 64, 175); try { x.letterSpacing = '0px'; } catch {}
    const rows = [...T.slice(0, 10).map(r => [r, 'plays']), ...B.slice(0, 5).map(r => [r, 'opens'])];
    let y = 270;
    x.fillStyle = '#1d1b18'; x.font = '700 22px Jost'; x.fillText('HOT TAPES', 64, y - 18);
    for (const [i, [r, u]] of rows.entries()) {
      if (i === 10) { y += 40; x.fillStyle = '#1d1b18'; x.font = '700 22px Jost'; x.fillText('HOT BOARDS', 64, y - 18); }
      const [m] = moveLabel(r);
      x.fillStyle = i === 0 || i === 10 ? '#c8261b' : '#1d1b18'; x.font = '700 40px Jost'; x.textAlign = 'right'; x.fillText(String(r.rank), 120, y + 30); x.textAlign = 'left';
      x.font = '700 16px Jost'; x.fillStyle = m.startsWith('▲') || m === 'NEW' ? '#2f8a44' : m.startsWith('▼') ? '#c8261b' : '#8a8279'; x.fillText(m, 136, y + 28);
      r.colors.forEach((cc, k) => { x.fillStyle = cc; x.fillRect(196 + k * 14, y + 6, 14, 30); });
      x.fillStyle = '#1d1b18'; x.font = '30px Marker'; x.fillText(r.name.slice(0, 34), 270, y + 31);
      x.font = '700 26px Jost'; x.textAlign = 'right'; x.fillText(`${r.week}`, 1010, y + 30); x.textAlign = 'left';
      x.strokeStyle = 'rgba(0,0,0,.12)'; x.beginPath(); x.moveTo(64, y + 50); x.lineTo(1016, y + 50); x.stroke();
      y += 62;
    }
    x.fillStyle = '#5b524b'; x.font = '500 18px Jost'; x.fillText(`${totalWeek} opens this week · counted at pointcast.xyz/charts · no visitor data`, 64, 1310);
    c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `pointcast-charts-${day(today)}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); });
  });
  $('#stamp').textContent = `Updated ${today.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' })} PT · refresh for the latest`;
})();
