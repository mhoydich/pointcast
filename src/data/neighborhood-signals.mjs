/** Neighborhood Signals v1: browser-local presentation helpers; no network or storage. */
export const NEIGHBORHOOD_MODEL_VERSION = 'neighborhood-signals/1.0.0';
export const MAX_NOTE_LENGTH = 1500;
export function signalState(signal, asOf = new Date()) {
  const now = new Date(asOf).getTime();
  if (!Number.isFinite(now)) return 'status unknown';
  const expired = signal.expiresAt && new Date(signal.expiresAt).getTime() <= now;
  const scheduledTimePassed = signal.status === 'scheduled' && signal.eventStart && new Date(signal.eventStart).getTime() <= now;
  if (scheduledTimePassed) return 'status unconfirmed';
  if (expired) return signal.status === 'historical reference' ? 'stale reference' : 'status unconfirmed';
  return signal.status || 'status unknown';
}
export function sourceState(source, asOf = new Date()) {
  if (source.fetchStatus === 'failure' || !source.observedAt) return source.sourceStatus === 'disputed' ? 'disputed' : 'unknown';
  if (source.expiresAt && new Date(source.expiresAt).getTime() <= new Date(asOf).getTime()) return 'stale';
  return source.sourceStatus || 'unknown';
}
export function withinRadius(distance, radius) {
  return Number.isFinite(distance) && Number.isFinite(radius) && radius >= 0 && distance >= 0 && distance <= radius + 1e-9;
}
export function matchesFilters(signal, { category = 'all', radius = 25, query = '' } = {}) {
  const q = String(query).trim().toLocaleLowerCase('en-US');
  return (category === 'all' || signal.category === category) && withinRadius(signal.distanceMiles, radius) && `${signal.title} ${signal.publicPlace} ${signal.area || ''}`.toLocaleLowerCase('en-US').includes(q);
}
/** Only exact event identity can deduplicate. Unknown dates and incompatible windows remain separate. */
export function deduplicateSignals(signals) {
  const results = [];
  const events = new Map();
  for (const signal of signals) {
    const key = signal.eventStart ? JSON.stringify([signal.category, signal.publicPlace, signal.eventStart, signal.eventEnd, signal.changeKind, signal.status]) : null;
    if (!key || !events.has(key)) {
      const item = { ...signal, evidenceRefs: [...(signal.evidenceRefs || [])] };
      results.push(item);
      if (key) events.set(key, item);
    } else {
      const item = events.get(key);
      item.evidenceRefs = [...new Set([...item.evidenceRefs, ...(signal.evidenceRefs || [])])];
    }
  }
  return results;
}
export function makeShortlistExport({ edition, selectedIds, signals, sources = [], note = '', exportedAt = new Date().toISOString() }) {
  const selected = new Set(Array.isArray(selectedIds) ? selectedIds.filter(id => typeof id === 'string') : []);
  const selectedSignals = signals.filter(s => selected.has(s.id));
  const referencedSourceIds = new Set(selectedSignals.flatMap(s => s.evidenceRefs || []));
  return {
    schemaVersion: '1.0.0', modelVersion: NEIGHBORHOOD_MODEL_VERSION,
    kind: 'Private browser-local shortlist export', edition, exportedAt,
    note: String(note).slice(0, MAX_NOTE_LENGTH),
    signals: selectedSignals.map(s => ({ ...s, displayStatusAtExport: signalState(s, exportedAt) })),
    sources: sources.filter(source => referencedSourceIds.has(source.id)).map(source => ({ ...source, sourceStatusAtExport: sourceState(source, exportedAt) })),
    freshnessSemantics: 'Source status is an immutable observation snapshot; sourceStatusAtExport and displayStatusAtExport re-evaluate expiry without refreshing evidence.',
    exclusions: ['No current weather, emergency alert delivery, operating availability, stock, accessibility, or neighborhood safety verified.', 'Export does not refresh publisher evidence or publish a shortlist.'],
  };
}
