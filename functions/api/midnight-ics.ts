/**
 * /api/midnight-ics?place=new+jersey&at=1798779600, and &lang=es for the Spanish page
 * New Year's in one place, as a calendar event with an alarm five minutes before. An iPhone offers to add it when it comes from an address like this,
 * which it won't do for a file a page made. pointcast.xyz/newyear/ sends the place and the time, never who it's for. Nothing is kept.
 */
const stamp = (seconds: number) => new Date(seconds * 1000).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const handle: PagesFunction = async ({ request }) => {
  const q = new URL(request.url).searchParams, at = Number(q.get('at')), now = Math.floor(Date.now() / 1000);
  const place = (q.get('place') || '').normalize('NFC').replace(/[^\p{L}\p{M} .’'-]/gu, '').trim().slice(0, 40);
  if (!place || !Number.isInteger(at) || at < now || at > now + 400 * 86400) return new Response('a place and a time, please.', { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  const es = q.get('lang') === 'es', link = `https://pointcast.xyz/${es ? 'es/' : ''}newyear/`, title = `${es ? 'medianoche en' : 'midnight in'} ${place}`, body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//pointcast//newyear//EN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:midnight-${at}@pointcast.xyz`, `DTSTAMP:${stamp(now)}`, `DTSTART:${stamp(at)}`, `DTEND:${stamp(at + 300)}`, `SUMMARY:${title}`, `URL:${link}`, `DESCRIPTION:${link}`, 'BEGIN:VALARM', 'TRIGGER:-PT5M', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  return new Response(request.method === 'HEAD' ? null : body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'inline; filename="midnight.ics"', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
