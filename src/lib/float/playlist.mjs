// One minute of recorded material. Shift one six-second segment at a time.
// Repeated media timestamps start a new HLS discontinuity sequence each lap.
export const SECONDS = 6, SEGMENTS = 10, WINDOW = 6;
export function playlist(now) {
  const seq = Math.floor(now / (SECONDS * 1000)) - WINDOW;
  const head = [
    '#EXTM3U', '#EXT-X-VERSION:7', '#EXT-X-INDEPENDENT-SEGMENTS',
    '#EXT-X-TARGETDURATION:' + SECONDS, '#EXT-X-MEDIA-SEQUENCE:' + seq,
    '#EXT-X-DISCONTINUITY-SEQUENCE:' + Math.floor(seq / SEGMENTS),
    '#EXT-X-MAP:URI="/float/tape/head.mp4"',
  ];
  for (let i = seq; i < seq + WINDOW; i++) {
    const index = i % SEGMENTS;
    if (index === 0 && i !== seq) head.push('#EXT-X-DISCONTINUITY');
    head.push('#EXT-X-PROGRAM-DATE-TIME:' + new Date(i * SECONDS * 1000).toISOString(),
      '#EXTINF:6.000,Float', '/float/tape/sea-' + String(index).padStart(2, '0') + '.m4s');
  }
  return head.join('\n') + '\n';
}

export function program(request, now = Date.now()) {
  const headers = {
    'Content-Type': 'application/vnd.apple.mpegurl',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range',
    'X-Content-Type-Options': 'nosniff',
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, {
    status: 405, headers: { ...headers, Allow: 'GET, HEAD, OPTIONS' },
  });
  return new Response(request.method === 'HEAD' ? null : playlist(now), { headers });
}
