// Challenge data stays in the link and this browser. Only event names reach the counter.
export const readScore = (value) => typeof value === 'string' && /^(?:10|[0-9])$/.test(value) ? Number(value) : null;
export const cleanName = (value) => typeof value === 'string'
  ? [...value.normalize('NFC').replace(/[^\p{L}\p{M}\p{Nd} .'-]/gu, '').trim()].slice(0, 12).join('') : '';
export const answer = (score, target, name) => score === target ? `You both got ${score}.`
  : `You got ${score}. ${name || 'Somebody'} got ${target}.${score < target ? ' So close.' : ''}`;
export function scoreLink(seed, score, name) {
  const q = new URLSearchParams({ ten: seed, got: String(score), b: String(score) });
  const n = cleanName(name);
  if (n) q.set('n', n);
  return `https://pointcast.xyz/leave-it/?${q}`;
}
export function counter(send = (event) => fetch('/api/beat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ event }), credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
})) {
  const seen = new Set();
  return (event) => {
    if (seen.has(event)) return;
    seen.add(event);
    try { Promise.resolve(send(event)).catch(() => {}); } catch { /* play on */ }
  };
}
