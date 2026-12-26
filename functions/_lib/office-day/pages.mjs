/** What /day answers with: a small page per shared result, and an RSS feed of results. Pure, so tests can read it. */
import { COUNT, FIRST_DAY, HOME, caption, comma, date, footnote, key, link, officePull, picture, pull, readWall, sentence, shareLink, tags } from './core.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Link previews read this and see the result's own picture. People are sent straight on to the machine. */
export function sharePage(p, d) {
  const title = esc(sentence(p)), words = esc(`${d.long}. ${footnote(p, d)} Pull your own, it's free.`), image = esc(picture(p, d, true)), to = esc(link(p, d));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${words}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${HOME}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Office Noun">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${words}">
<meta property="og:url" content="${esc(shareLink(p, d))}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${words}">
<meta name="twitter:image" content="${image}">
<style>body{margin:0;background:#ff9fb0;color:#13204d;font:700 20px/1.3 Jost,"Helvetica Neue",Arial,sans-serif}main{max-width:520px;margin:0 auto;padding:20px}img{display:block;width:100%;height:auto}a{color:inherit;display:inline-block;padding:14px 0}</style>
<script>if(!/bot|crawl|external|preview|embed|whatsapp/i.test(navigator.userAgent))location.replace(${JSON.stringify(link(p, d))})</script>
</head>
<body><main><a href="${to}">open it on the machine</a><img src="${esc(picture(p, d))}" width="1200" height="1500" alt="${title}"></main></body>
</html>`;
}

/** the date at the office, El Segundo time */
export const officeDate = (now) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

/**
 * Results as RSS, picture included, so anything that turns a feed into posts can put them on a blog.
 * The office's own pull for each of the last 14 days, plus the newest pages people hung on the wall.
 */
export function feed(messages, now) {
  const items = readWall(messages, 40);
  for (let i = 0; i < 14; i++) { const on = officeDate(new Date(now.getTime() - i * 864e5)), d = date(on); if (on < FIRST_DAY || !d) break; items.push({ p: pull(officePull(on)), d, at: `${on}T17:00:00.000Z`, office: true }); }
  const seen = new Set(), rows = items.filter((r) => Date.parse(r.at) <= now.getTime() && !seen.has(key(r.p, r.d)) && seen.add(key(r.p, r.d))).sort((a, b) => (a.at < b.at ? 1 : -1));
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
<title>a day at the office</title>
<link>${HOME}</link>
<description>Pages from the Office Noun day machine: the office's own pull each day, and the ones people hung on the wall. ${comma(COUNT)} possible days.</description>
<language>en</language>
${rows.map(({ p, d, at }) => `<item>
<title>${esc(sentence(p))}</title>
<link>${esc(link(p, d))}</link>
<guid isPermaLink="false">${key(p, d)}</guid>
<pubDate>${new Date(at).toUTCString()}</pubDate>
<description>${esc(`<p><img src="${picture(p, d)}" width="1200" height="1500" alt="${esc(sentence(p))}"></p><p>${esc(caption(p, d)).replace('\n', '<br>')}</p>`)}</description>
<enclosure url="${esc(picture(p, d))}" type="image/png" length="0"/>
<media:content url="${esc(picture(p, d))}" type="image/png" medium="image" width="1200" height="1500"/>
${tags(p, d).map((t) => `<category>${esc(t)}</category>`).join('')}
</item>`).join('\n')}
</channel>
</rss>`;
}
