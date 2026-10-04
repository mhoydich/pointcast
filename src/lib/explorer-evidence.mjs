/** Source status and delivery status describe different things. Never infer one from the other. */
export function safeSourceUrl(value) {
  if (typeof value !== 'string' || /[\u0000-\u001f\u007f]/.test(value)) return null;
  if (/^\/(?!\/)/.test(value)) return value;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : null; } catch { return null; }
}
export function sourceDate(value) {
  if (!value || !Number.isFinite(Date.parse(value))) return 'Not recorded';
  return String(value);
}
export function evidenceFreshness(source, asOf) {
  if (source.sourceStatus === 'disputed') return 'disputed';
  if (source.sourceStatus === 'stale') return 'stale';
  if (!source.observedAt || !Number.isFinite(Date.parse(source.observedAt))) return 'unknown';
  const deadline = Date.parse(source.expiresAt), now = Date.parse(asOf);
  if (Number.isFinite(deadline) && Number.isFinite(now) && now >= deadline) return 'stale';
  return source.sourceStatus === 'current' ? 'current' : 'unknown';
}
