// Interactive Home Waters (El Segundo & Greater Los Angeles) controller
const dropsEl = document.getElementById('localDropsJson');
const DROPS = dropsEl ? JSON.parse(dropsEl.textContent || '[]') : [];

function selectDrop(id) {
  const drop = DROPS.find((d) => d.id === id) || DROPS[0];
  if (!drop) return;
  document.querySelectorAll('[data-drop-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dropBtn === drop.id)));
  const set = (elId, v) => { const el = document.getElementById(elId); if (el) el.textContent = v; };
  set('dropOrigin', drop.origin);
  set('dropSummary', drop.summary);

  const ol = document.getElementById('dropStops');
  if (ol) {
    ol.replaceChildren(...drop.stops.map((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      return li;
    }));
  }

  const links = document.getElementById('dropLinks');
  if (links) {
    links.replaceChildren(...drop.waterSlugs.map((slug) => {
      const a = document.createElement('a');
      a.className = 'w-chain-node';
      a.href = `/waters/explore/?body=${encodeURIComponent(slug)}`;
      a.textContent = slug.replace(/-/g, ' ');
      return a;
    }));
  }

  // Highlight path on local watershed SVG
  document.querySelectorAll('[data-watershed-path]').forEach((el) => {
    const active = el.dataset.watershedPath === drop.id;
    el.setAttribute('opacity', active ? '1' : '0.24');
    el.setAttribute('stroke-width', active ? '4.5' : '2');
  });
}

document.querySelectorAll('[data-drop-btn]').forEach((b) => {
  b.addEventListener('click', () => selectDrop(b.dataset.dropBtn));
});

function hydrateLocalLive(data) {
  const live = data?.live || {};
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const smb = live['santa-monica-bay'];
  if (smb?.marine) {
    set('locSwell', smb.marine.waveHeightM != null ? `${(smb.marine.waveHeightM * 3.28084).toFixed(1)} ft (${smb.marine.waveHeightM.toFixed(1)} m)` : '—');
    set('locPeriod', smb.marine.wavePeriodS != null ? `${smb.marine.wavePeriodS} s` : '—');
    set('locSeaTemp', smb.marine.seaTempC != null ? `${Math.round(smb.marine.seaTempC * 9 / 5 + 32)}°F (${smb.marine.seaTempC.toFixed(1)}°C)` : '—');
  }
  const la = live['los-angeles-river'];
  if (la?.river?.dischargeM3s != null) set('locLaFlow', `${la.river.dischargeM3s.toFixed(2)} m³/s`);
  const sg = live['san-gabriel-river'];
  if (sg?.river?.dischargeM3s != null) set('locSgFlow', `${sg.river.dischargeM3s.toFixed(2)} m³/s`);
  if (smb?.weather) set('locSky', `${smb.weather.condition} · ${smb.weather.tempC?.toFixed(1) ?? '—'}°C`);
}

window.addEventListener('waters:live', (e) => hydrateLocalLive(e.detail));
if (window.__watersLive) hydrateLocalLive(window.__watersLive);
selectDrop(DROPS[0]?.id);
