export const STORAGE_KEY = 'pointcast.ues.weather-sharing.v1';
export const MAX_RECORDS = 20;
const SCHEMA = 'ues.weather-sharing.v1';
const ZONES = ['coast', 'town', 'inland', 'hills'];
const EXPOSURES = ['sheltered', 'open', 'roof', 'unknown'];
const LENSES = ['provenance', 'time', 'exposure', 'privacy'];
const VARIABLES = {
  temperature: { units: ['Cel', 'degF'], canonical: 'Cel', min: -80, max: 60 },
  rain: { units: ['mm', 'in'], canonical: 'mm', min: 0, max: 1000 },
  wind: { units: ['m_s', 'mph'], canonical: 'm_s', min: 0, max: 150 },
};
const UNIT_LABELS = { Cel: '°C', degF: '°F', mm: 'mm', in: 'in', m_s: 'm/s', mph: 'mph' };
const DEFAULT_ZONE_NAMES = { coast: 'Coast', town: 'Town', inland: 'Inland', hills: 'Hills' };
const mounted = new WeakMap();

function number(value, label) {
  if (typeof value !== 'number' && typeof value !== 'string') throw new TypeError(`${label} must be a number.`);
  if (typeof value === 'string' && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim())) {
    throw new TypeError(`${label} must be a finite number.`);
  }
  const result = Number(value);
  if (!Number.isFinite(result)) throw new TypeError(`${label} must be a finite number.`);
  return result;
}

function utcTimestamp(value) {
  if (typeof value !== 'string') throw new TypeError('Enter an ISO 8601 timestamp with Z or an explicit offset.');
  const text = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(text);
  if (!match) throw new TypeError('Enter an ISO 8601 timestamp with Z or an explicit offset, for example 2026-10-03T16:00:00Z.');
  const [, year, month, day, hour, minute, second = '0', fraction = '', , sign, offsetHour, offsetMinute] = match;
  const date = new Date(0);
  date.setUTCFullYear(Number(year), Number(month) - 1, Number(day));
  date.setUTCHours(Number(hour), Number(minute), Number(second), Number(fraction.padEnd(3, '0')));
  if (date.getUTCFullYear() !== Number(year) || date.getUTCMonth() !== Number(month) - 1 ||
      date.getUTCDate() !== Number(day) || Number(hour) > 23 || Number(minute) > 59 || Number(second) > 59 ||
      (sign && (Number(offsetHour) > 23 || Number(offsetMinute) > 59)) || !Number.isFinite(Date.parse(text))) {
    throw new TypeError('That timestamp is not a valid calendar date and time.');
  }
  return new Date(text).toISOString();
}

/** Throws a readable validation error; ignores surplus fields and rebuilds all derived fields. */
export function normalizeObservation(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('The practice note must be an object.');
  if (!ZONES.includes(input.zone)) throw new TypeError('Choose one of the four broad zones.');
  const definition = VARIABLES[input.variable];
  if (!definition || !Object.hasOwn(VARIABLES, input.variable)) throw new TypeError('Choose temperature, rain or wind.');
  if (!definition.units.includes(input.unit)) throw new TypeError('Choose a unit compatible with the selected variable.');
  const value = number(input.value, 'Reading');
  let canonicalValue = value;
  if (input.unit === 'degF') canonicalValue = (value - 32) / 1.8;
  if (input.unit === 'in') canonicalValue = value * 25.4;
  if (input.unit === 'mph') canonicalValue = value * 0.44704;
  if (canonicalValue < definition.min || canonicalValue > definition.max) {
    throw new RangeError(`This practice guard accepts ${definition.min}–${definition.max} ${UNIT_LABELS[definition.canonical]}; it does not certify measurements.`);
  }
  const observedAt = utcTimestamp(input.observedAt);
  let originalObservedAt = input.observedAt.trim();
  if (Object.hasOwn(input, 'originalObservedAt')) {
    originalObservedAt = observedAt;
    try {
      if (utcTimestamp(input.originalObservedAt) === observedAt) originalObservedAt = input.originalObservedAt.trim();
    } catch { /* A mismatched or invalid saved original falls back to canonical UTC. */ }
  }
  let intervalMinutes = null;
  if (input.variable === 'rain') {
    intervalMinutes = number(input.intervalMinutes, 'Rain interval');
    if (!Number.isInteger(intervalMinutes) || intervalMinutes < 1 || intervalMinutes > 1440) throw new RangeError('Rain interval must be a whole number from 1 to 1440 minutes.');
  }
  if (!EXPOSURES.includes(input.exposure)) throw new TypeError('Choose sheltered, open, roof or unknown exposure.');
  const note = input.note ?? '';
  if (typeof note !== 'string' || note.length > 240) throw new TypeError('The note must be text of no more than 240 characters.');
  return {
    mode: 'practice',
    source: 'unverified-local-note',
    quality: 'unreviewed',
    zone: input.zone,
    variable: input.variable,
    value,
    unit: input.unit,
    canonical: { value: Math.round(canonicalValue * 1e6) / 1e6, unit: definition.canonical },
    observedAt,
    originalObservedAt,
    intervalMinutes,
    exposure: input.exposure,
    note,
  };
}

function sanitizedRecords(records) {
  if (!Array.isArray(records)) return [];
  const clean = [];
  for (const record of records) {
    try { clean.push(normalizeObservation(record)); } catch { /* Ignore invalid saved entries. */ }
    if (clean.length === MAX_RECORDS) break;
  }
  return clean;
}

/** Supports a plain record array or this client's versioned export envelope. */
export function restoreRecords(raw) {
  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (Array.isArray(parsed)) return sanitizedRecords(parsed);
    if (parsed?.schemaVersion !== SCHEMA) return [];
    return sanitizedRecords(parsed.records);
  } catch { return []; }
}

export function encodeExport(records) {
  return JSON.stringify({
    schemaVersion: SCHEMA,
    mode: 'practice',
    source: 'unverified-local-note',
    quality: 'unreviewed',
    records: sanitizedRecords(records),
  }, null, 2);
}

function csvCell(value) {
  if (typeof value === 'number') return String(value);
  let text = value == null ? '' : String(value);
  // Quoting alone does not stop spreadsheet formula execution.
  if (/^[\t\r\n]/.test(text) || /^\s*[=+\-@]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

export function toCSV(records) {
  const columns = ['mode', 'source', 'quality', 'zone', 'variable', 'value', 'unit', 'canonicalValue', 'canonicalUnit', 'observedAtUTC', 'originalObservedAt', 'intervalMinutes', 'exposure', 'note'];
  const rows = sanitizedRecords(records).map(record => [
    record.mode, record.source, record.quality, record.zone, record.variable,
    record.value, record.unit, record.canonical.value, record.canonical.unit,
    record.observedAt, record.originalObservedAt, record.intervalMinutes, record.exposure, record.note,
  ].map(csvCell).join(','));
  return [columns.join(','), ...rows].join('\r\n') + '\r\n';
}

function minutesBetween(start, end) {
  const difference = Date.parse(end) - Date.parse(start);
  return Number.isFinite(difference) && difference >= 0 ? Math.round(difference / 6000) / 10 : null;
}

/** Returns the same cleanup function when called twice on an already mounted root. */
export function initWeatherSharing(root, study = {}) {
  if (!root?.ownerDocument || !root.matches('[data-weather-sharing]')) return undefined;
  if (mounted.has(root)) return mounted.get(root);
  const document = root.ownerDocument;
  const window = document.defaultView;
  if (!window) return undefined;
  const query = selector => root.querySelector(selector);
  const listeners = [];
  const pendingDownloads = new Map();
  const listen = (node, event, handler) => {
    if (!node) return;
    node.addEventListener(event, handler);
    listeners.push(() => node.removeEventListener(event, handler));
  };
  const text = (selector, value) => { const node = query(selector); if (node) node.textContent = value; };
  const zoneName = id => study.zones?.find(zone => zone.id === id)?.name ?? DEFAULT_ZONE_NAMES[id] ?? 'Unknown zone';
  const form = query('[data-notebook-form]');
  const fieldset = query('[data-notebook-fieldset]');
  let storage = null;
  let storageUnavailable = false;
  let records = [];
  let initialStatus = 'Practice notebook ready. Notes are unverified and nothing is sent.';
  try {
    storage = window.localStorage;
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) {
      records = restoreRecords(raw);
      const saved = JSON.parse(raw);
      const candidate = Array.isArray(saved) ? saved : saved?.schemaVersion === SCHEMA ? saved.records : null;
      if (!Array.isArray(candidate) || (candidate.length && !records.length)) initialStatus = 'Saved notes could not be restored. Starting an empty practice notebook.';
      else initialStatus = `Restored ${records.length} unverified practice ${records.length === 1 ? 'note' : 'notes'}. Nothing is sent.`;
    }
  } catch {
    storageUnavailable = true;
    // A malformed saved value should not prevent a later successful save.
    if (!storage) initialStatus = 'Browser storage is unavailable. Practice notes stay in memory for this visit.';
    else initialStatus = 'Saved notes were unreadable. Starting an empty practice notebook.';
  }

  const status = message => text('[data-notebook-status]', message);
  const persist = () => {
    try {
      if (!storage) throw new Error('Storage unavailable');
      storage.setItem(STORAGE_KEY, encodeExport(records));
      storageUnavailable = false;
    } catch { storageUnavailable = true; }
  };
  const renderRecords = () => {
    const body = query('[data-records]');
    const empty = query('[data-empty]');
    if (body) {
      const placeholder = empty && body.contains(empty) ? empty.closest('tr') ?? empty : null;
      body.replaceChildren(...(placeholder ? [placeholder] : []));
      for (const record of records) {
        const row = document.createElement('tr');
        const reading = `${record.canonical.value} ${UNIT_LABELS[record.canonical.unit]}${record.variable === 'rain' ? ` / ${record.intervalMinutes} min` : ''}`;
        for (const value of [zoneName(record.zone), reading, record.observedAt, `${record.exposure} · unreviewed`]) {
          const cell = document.createElement('td');
          cell.textContent = value;
          row.append(cell);
        }
        body.append(row);
      }
    }
    if (empty) empty.hidden = records.length > 0;
    text('[data-record-count]', `${records.length} / ${MAX_RECORDS}`);
    for (const button of root.querySelectorAll('[data-export]')) button.disabled = !records.length;
  };
  const updateRainInterval = () => {
    const isRain = form?.elements.namedItem('variable')?.value === 'rain';
    const group = query('[data-rain-interval]');
    const input = form?.elements.namedItem('intervalMinutes');
    if (group) group.hidden = !isRain;
    if (input) { input.required = isRain; input.disabled = !isRain; }
  };
  listen(form?.elements.namedItem('variable'), 'change', updateRainInterval);
  listen(form, 'submit', event => {
    event.preventDefault();
    if (records.length >= MAX_RECORDS) { status('Notebook is full (20 practice notes). Export or clear it before adding another.'); return; }
    try {
      const input = {};
      for (const name of ['zone', 'variable', 'value', 'unit', 'observedAt', 'intervalMinutes', 'exposure', 'note']) input[name] = form.elements.namedItem(name)?.value;
      records.push(normalizeObservation(input));
      persist();
      renderRecords();
      status(storageUnavailable ? 'Practice note added. Browser storage is unavailable; notes stay in memory for this visit.' : 'Practice note saved in this browser. It remains unverified; nothing is sent.');
    } catch (error) { status(error.message); }
  });
  for (const button of root.querySelectorAll('[data-export]')) {
    listen(button, 'click', () => {
      if (!records.length) { status('Add a practice note before exporting.'); return; }
      const format = button.dataset.export;
      if (!['json', 'csv'].includes(format)) { status('Choose JSON or CSV export.'); return; }
      if (typeof window.URL?.createObjectURL !== 'function') { status('Downloads are unavailable in this browser. Your practice notes are still visible.'); return; }
      let url;
      let anchor;
      try {
        const content = format === 'json' ? encodeExport(records) : toCSV(records);
        const blob = new window.Blob([content], { type: format === 'json' ? 'application/json' : 'text/csv;charset=utf-8' });
        url = window.URL.createObjectURL(blob);
        anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `ues-weather-sharing-practice.${format}`;
        root.append(anchor);
        anchor.click();
        const timer = window.setTimeout(() => {
          try { window.URL.revokeObjectURL?.(url); } catch { /* Browser may already have released it. */ }
          pendingDownloads.delete(url);
        }, 1000);
        pendingDownloads.set(url, timer);
        status(`Practice ${format.toUpperCase()} download requested. The export contains unverified local notes.`);
      } catch {
        if (url) { try { window.URL.revokeObjectURL?.(url); } catch { /* Best effort. */ } }
        status('The download could not be created. Your practice notes are still visible.');
      } finally { anchor?.remove(); }
    });
  }
  listen(query('[data-clear]'), 'click', () => {
    records = [];
    renderRecords();
    try {
      if (!storage) throw new Error('Storage unavailable');
      storage.removeItem(STORAGE_KEY);
      storageUnavailable = false;
      status('Practice notebook cleared from this view and browser storage.');
    } catch {
      storageUnavailable = true;
      status('Practice notebook cleared in this view. Saved browser data could not be removed.');
    }
  });

  const stations = Array.isArray(study.networkStations) ? study.networkStations : [];
  let selectedStation = stations[0]?.id;
  let selectedLens = 'provenance';
  const renderNetwork = () => {
    const station = stations.find(item => item.id === selectedStation);
    if (!station) return;
    for (const button of root.querySelectorAll('[data-station]')) button.setAttribute('aria-pressed', String(button.dataset.station === selectedStation));
    for (const button of root.querySelectorAll('[data-lens]')) button.setAttribute('aria-pressed', String(button.dataset.lens === selectedLens));
    text('[data-station-name]', station.name);
    text('[data-station-reading]', `${station.value ?? 'Missing'} ${UNIT_LABELS[station.unit] ?? station.unit ?? ''} · fictional example`);
    let detail;
    if (selectedLens === 'time') {
      const age = minutesBetween(station.observedAt, study.sampleClock);
      const gap = minutesBetween(station.observedAt, station.receivedAt);
      const interval = typeof station.reportIntervalMinutes === 'number' && Number.isFinite(station.reportIntervalMinutes) && station.reportIntervalMinutes > 0 ? station.reportIntervalMinutes : null;
      detail = `Observed: ${station.observedAt ?? 'unknown'}. Received: ${station.receivedAt ?? 'unknown'}. Fixed sample clock: ${study.sampleClock ?? 'unknown'}. Declared reporting interval: ${interval == null ? 'unknown' : `${interval} minutes`}. Age at that clock: ${age == null ? 'unknown' : `${age} minutes`}. Example receipt gap: ${gap == null ? 'unknown' : `${gap} minutes`}. These fictional times do not establish network delivery or latency.`;
    } else if (selectedLens === 'exposure') {
      detail = `Exposure: ${station.exposure ?? 'unknown'}. Quality: ${station.quality ?? 'unreviewed'}. ${station.explanation ?? ''} Exposure metadata provides context; it does not verify this fictional reading.`;
    } else if (selectedLens === 'privacy') {
      detail = `Broad zone: ${zoneName(station.zone)}. This fictional example displays no coordinates or household identity. The notebook stores broad zones only; keep exact locations and personal details out of notes.`;
    } else {
      detail = `Fictional station; unverified example, not an official observation. ${station.explanation ?? ''} No operating sensor or verified reading is claimed.`;
    }
    text('[data-station-detail]', detail);
    text('[data-network-status]', `${station.name}: ${selectedLens} lens. Fictional example only.`);
  };
  for (const button of root.querySelectorAll('[data-station]')) listen(button, 'click', () => {
    if (!stations.some(station => station.id === button.dataset.station)) return;
    selectedStation = button.dataset.station;
    renderNetwork();
  });
  for (const button of root.querySelectorAll('[data-lens]')) listen(button, 'click', () => {
    if (!LENSES.includes(button.dataset.lens)) return;
    selectedLens = button.dataset.lens;
    renderNetwork();
  });

  let disposed = false;
  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    for (const remove of listeners) remove();
    if (fieldset) fieldset.disabled = true;
    for (const [url, timer] of pendingDownloads) {
      window.clearTimeout(timer);
      try { window.URL.revokeObjectURL?.(url); } catch { /* Best effort. */ }
    }
    pendingDownloads.clear();
    mounted.delete(root);
  };
  mounted.set(root, cleanup);
  renderRecords();
  updateRainInterval();
  renderNetwork();
  status(initialStatus);
  // Enable only after the submit listener has been installed. Without JavaScript
  // the page's disabled fieldset prevents notes from entering a GET query string.
  if (fieldset) fieldset.disabled = false;
  return cleanup;
}
