// Interactive 11-kilometer Depth Plunge & Live Sky-to-Water Bridge
const dataEl = document.getElementById('watersCatalogJson');
const CATALOG = dataEl ? JSON.parse(dataEl.textContent || '[]') : [];

const ZONES = [
  { max: 200, name: 'Epipelagic · Sunlight Zone', note: 'Photosynthesis, kelp forests, coral reefs, dolphins, and almost all coastal life.' },
  { max: 1000, name: 'Mesopelagic · Twilight Zone', note: 'Less than 1% of sunlight reaches here. Bioluminescent lanternfish migrate up every night.' },
  { max: 4000, name: 'Bathypelagic · Midnight Zone', note: 'Total darkness and near-freezing water (~4°C). Sperm whales dive this far hunting giant squid.' },
  { max: 6000, name: 'Abyssopelagic · The Abyss', note: 'Vast sediment plains covering over half of Earth’s solid surface under 400–600 atmospheres of pressure.' },
  { max: 12000, name: 'Hadalpelagic · Subduction Trenches', note: 'Tectonic trenches deeper than Mount Everest is tall. Only specialized snailfish, amphipods, and microbes survive.' },
];

function updateDepth(meters) {
  const d = Math.max(0, Math.min(10984, Number(meters) || 0));
  const atm = (1 + d / 10.08).toFixed(d < 100 ? 1 : 0);
  const zone = ZONES.find((z) => d <= z.max) || ZONES[ZONES.length - 1];

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('plungeDepth', `${d.toLocaleString()} m`);
  set('plungeFeet', `${Math.round(d * 3.28084).toLocaleString()} ft · ${atm} atm pressure`);
  set('plungeZone', zone.name);
  set('plungeZoneNote', zone.note);

  const marker = document.getElementById('plungeMarker');
  if (marker) {
    const pct = Math.min(92, (d / 10984) * 90 + 2);
    marker.style.top = `${pct.toFixed(1)}%`;
    marker.textContent = `Sounding line · ${d.toLocaleString()} m (${atm} atm)`;
  }

  const stillOpen = CATALOG.filter((w) => (w.maxDepthM || 0) >= d).sort((a, b) => a.maxDepthM - b.maxDepthM);
  set('plungeCount', `${stillOpen.length} of ${CATALOG.length} cataloged waters reach at least ${d.toLocaleString()} m deep`);

  const tagsEl = document.getElementById('plungeWaters');
  if (tagsEl) {
    tagsEl.replaceChildren(...stillOpen.map((w) => {
      const a = document.createElement('a');
      a.href = `/waters/explore/?body=${encodeURIComponent(w.slug)}`;
      a.textContent = `${w.name.split(' & ')[0]} (${w.maxDepthM.toLocaleString()} m)`;
      return a;
    }));
  }
}

const slider = document.getElementById('plungeSlider');
slider?.addEventListener('input', (e) => updateDepth(e.target.value));
document.querySelectorAll('[data-jump-depth]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const d = Number(btn.dataset.jumpDepth);
    if (slider) slider.value = String(d);
    updateDepth(d);
  });
});

function hydrateBridge(data) {
  const wrap = document.getElementById('skyWaterBridge');
  if (!wrap || !data?.live) return;
  const active = CATALOG
    .map((w) => ({ w, live: data.live[w.slug] }))
    .filter(({ live }) => live?.weather && (['rain', 'snow', 'storm'].includes(live.weather.regime) || (live.marine?.waveHeightM ?? 0) >= 2.2))
    .slice(0, 8);

  if (!active.length) {
    wrap.innerHTML = '<p>Skies over our 40 cataloged waters are mostly calm right now. <a href="/front/">Open Front ↗</a> to jump into live rain or snow anywhere on Earth.</p>';
    return;
  }

  wrap.replaceChildren(...active.map(({ w, live }) => {
    const card = document.createElement('article');
    card.className = 'w-card';
    const waveNote = live.marine?.waveHeightM != null ? ` · Swell ${live.marine.waveHeightM.toFixed(1)} m` : '';
    card.innerHTML = `
      <div>
        <span class="w-badge w-badge--${w.scale}">${w.scale}</span>
        <h3>${w.name}</h3>
        <p class="w-card-live">${live.weather.condition} · ${live.weather.tempC?.toFixed(1) ?? '—'}°C${waveNote}</p>
      </div>
      <div class="w-card-actions">
        <a href="/front/#at=${w.lat.toFixed(2)},${w.lon.toFixed(2)}">Ride this weather ↗</a>
        <a href="/waters/explore/?body=${encodeURIComponent(w.slug)}">Observatory</a>
      </div>
    `;
    return card;
  }));
}

window.addEventListener('waters:live', (e) => hydrateBridge(e.detail));
if (window.__watersLive) hydrateBridge(window.__watersLive);
updateDepth(600);
