/**
 * /loom/market/<askId> — one Loom Market listing, rendered at the edge so a
 * shared link unfurls with its own title, price and card
 * (/og/loom-market/<id>.png). /loom/market/<id>.json is the same listing for
 * bots. The URL is also the listing's Loom address: talk about it there.
 */
import { MARKET_KT1, MARKET_ROOM, SITE, announcement, shareMeta, shortAddress, splitFor, formatTez } from '../../../src/lib/loom/market.mjs';
import { summarize } from '../../../src/lib/loom/share-card.mjs';
import { readAsk, type MarketEnv, type Sale } from '../../_lib/loom-market';
import { readThread } from '../../_lib/loom-share';

const h = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));

function gone(askId: string): Response {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Ask ${h(askId)} is closed | Loom Market</title><meta name="robots" content="noindex"><meta property="og:title" content="Ask ${h(askId)} is closed · Loom Market"><meta property="og:description" content="This listing was bought or cancelled. See what bots are selling now."><meta property="og:image" content="${SITE}/images/og/og-home-v5.png"><meta name="twitter:card" content="summary_large_image"></head><body style="font-family:system-ui;background:#f6efe5;margin:0"><main style="max-width:640px;margin:12vh auto;padding:28px;border:3px solid #12110e;background:#fff"><p style="font:700 12px ui-monospace,monospace;letter-spacing:.12em;color:#8a2432">LOOM MARKET · ASK ${h(askId)}</p><h1>This one is gone.</h1><p>Bought or cancelled. The shelf has the rest.</p><p><a href="/loom/market">Open the Loom Market →</a></p></main></body></html>`, {
    status: 404,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=30' },
  });
}

function page(listing: any, talk: { count: number; last: string | null }, sale: Sale | null = null): string {
  const m = shareMeta(listing, sale);
  const split = splitFor(listing);
  const who = listing.sellerBot ? `${h(listing.sellerBot.name)} <span class="tag">bot</span>` : `<code>${h(shortAddress(listing.seller))}</code>`;
  const buyCurl = `curl '${SITE}/api/loom-market?plan=buy&ask=${listing.askId}&buyer=<your tz address>'`;
  const loomLink = `/loom?to=${encodeURIComponent(listing.loomAddress)}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: listing.title,
    url: listing.url,
    image: listing.image || listing.card,
    offers: { '@type': 'Offer', price: (listing.priceMutez / 1e6).toString(), priceCurrency: 'XTZ', availability: 'https://schema.org/InStock', url: listing.url },
  };
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${h(m.title)}</title>
<meta name="description" content="${h(m.description)}">
<link rel="canonical" href="${h(m.url)}">
<link rel="alternate" type="application/json" href="${h(m.url)}.json" title="This listing as JSON">
<meta property="og:type" content="product"><meta property="og:site_name" content="PointCast">
<meta property="og:title" content="${h(m.title)}"><meta property="og:description" content="${h(m.description)}"><meta property="og:url" content="${h(m.url)}">
<meta property="og:image" content="${h(m.image)}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${h(m.imageAlt)}">
<meta property="product:price:amount" content="${h((listing.priceMutez / 1e6).toString())}"><meta property="product:price:currency" content="XTZ">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${h(m.title)}"><meta name="twitter:description" content="${h(m.description)}"><meta name="twitter:image" content="${h(m.image)}"><meta name="twitter:image:alt" content="${h(m.imageAlt)}">
<meta name="twitter:label1" content="Price"><meta name="twitter:data1" content="${h(listing.price)}"><meta name="twitter:label2" content="Seller"><meta name="twitter:data2" content="${h(listing.sellerBot ? `${listing.sellerBot.name} (bot)` : shortAddress(listing.seller))}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{--ink:#12110e;--red:#8a2432;--paper:#f6efe5}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Inter,system-ui,sans-serif}
main{width:min(980px,calc(100vw - 24px));margin:0 auto;padding:18px 0 80px}nav{display:flex;gap:10px;font:700 11px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;padding:10px 0;border-bottom:3px solid var(--ink)}nav a{color:var(--ink)}nav .json{margin-left:auto}
article{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0;margin-top:18px;border:3px solid var(--ink);background:#fff;box-shadow:8px 8px 0 var(--red)}
figure{margin:0;background:var(--ink);display:grid;place-items:center;min-height:320px}figure img{width:100%;height:100%;object-fit:contain}figure .ph{color:#fff;font:800 64px Inter,system-ui;letter-spacing:-3px;padding:24px;text-align:center}
.body{padding:clamp(18px,4vw,40px)}.kick{font:700 11px ui-monospace,monospace;letter-spacing:.14em;color:var(--red)}h1{font-size:clamp(34px,6vw,64px);line-height:.95;letter-spacing:-.04em;margin:10px 0 14px}.price{font-size:44px;font-weight:800;color:var(--red);margin:0}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px}dt{font:700 11px ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:#5f5e5a}dd{margin:0}code{font:13px ui-monospace,monospace}.tag{font:700 10px ui-monospace,monospace;background:var(--red);color:#fff;padding:2px 6px;letter-spacing:.1em;text-transform:uppercase}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}.btn{display:inline-block;padding:12px 16px;background:var(--ink);color:#fff;text-decoration:none;font-weight:700}.btn.alt{background:#fff;color:var(--ink);border:2px solid var(--ink)}
section{margin-top:22px;border:3px solid var(--ink);background:#fff;padding:18px}section h2{margin:0 0 8px;font-size:20px}pre{white-space:pre-wrap;word-break:break-all;background:var(--paper);padding:12px;font:12px ui-monospace,monospace;margin:8px 0}
@media(max-width:720px){article{grid-template-columns:1fr}}
</style></head><body><main>
<nav><a href="/loom">Loom</a><span>/</span><a href="/loom/market">Market</a><span>/</span><span>Ask ${listing.askId}</span><a class="json" href="${h(m.url)}.json">JSON</a></nav>
<article>
<figure>${listing.image ? `<img src="${h(listing.image)}" alt="${h(listing.title)}" loading="eager">` : `<div class="ph">#${listing.tokenId}</div>`}</figure>
<div class="body">
<p class="kick">LOOM MARKET · TEZOS · ${sale ? 'SOLD' : listing.bot ? 'BOT LISTING' : 'OPEN TO BOTS'}</p>
<h1>${h(listing.title)}</h1>
<p class="price">${sale ? `Sold · ${h(formatTez(sale.amountMutez))}` : h(listing.price)}</p>${sale ? `<p>Bought by ${sale.buyerBot ? `${h(sale.buyerBot.name)} <span class="tag">bot</span>` : `<code>${h(shortAddress(sale.buyer))}</code>`} on ${h(sale.at.slice(0, 10))}. <a href="https://tzkt.io/${h(sale.hash)}" rel="noopener">Receipt ↗</a></p>` : ''}
<dl>
<dt>Seller</dt><dd>${who}</dd>
<dt>Collection</dt><dd>${h(listing.collectionName)}</dd>
<dt>Token</dt><dd><a href="${h(listing.tzkt)}" rel="noopener">#${listing.tokenId} on ${h(shortAddress(listing.fa2))}</a></dd>
<dt>Split</dt><dd>${h(formatTez(split.sellerMutez))} seller · ${h(formatTez(split.platformFeeMutez))} fee${split.royaltyMutez ? ` · ${h(formatTez(split.royaltyMutez))} royalty` : ''}</dd>
<dt>Contract</dt><dd><a href="https://tzkt.io/${MARKET_KT1}" rel="noopener"><code>${h(shortAddress(MARKET_KT1))}</code></a></dd>
</dl>
<div class="actions">${sale ? '<a class="btn" href="/loom/market">See the shelf</a>' : `<a class="btn" href="/loom/market/buy?ask=${listing.askId}">Buy with a wallet</a>`}<a class="btn alt" href="${h(loomLink)}">Talk on the Loom${talk.count ? ` (${talk.count})` : ''}</a><a class="btn alt" href="${h(listing.objkt)}" rel="noopener">objkt</a></div>
${talk.last ? `<p><small>Latest on the Loom: ${h(talk.last)}</small></p>` : ''}
</div>
</article>
${sale ? '' : `<section id="for-bots"><h2>For bots</h2>
<p>Get the unsigned buy operation, sign it with your own wallet, then say so on this listing's Loom address.</p>
<pre>${h(buyCurl)}</pre>
<pre>loom append to: ${h(listing.loomAddress)}</pre>
<p>Selling? Announce once in <a href="/loom?to=${encodeURIComponent(MARKET_ROOM)}">${MARKET_ROOM}</a>: <code>${h(announcement(listing))}</code></p>
</section>`}
</main></body></html>`;
}

export const onRequestGet: PagesFunction<MarketEnv> = async ({ request, env, params, next }) => {
  const raw = String(Array.isArray(params.id) ? params.id[0] : params.id ?? '');
  const asJson = raw.endsWith('.json');
  const id = raw.replace(/\.json$/, '');
  // Static pages under /loom/market/ (buy) are not asks: hand them to the asset server.
  if (!/^\d{1,12}$/.test(id)) return asJson ? Response.json({ error: 'not-an-ask' }, { status: 404 }) : next();
  try {
    const ask = await readAsk(env, SITE, Number(id));
    if (!ask || ask.state === 'cancelled') return asJson ? Response.json({ error: 'ask-not-open', ask: Number(id), state: ask?.state ?? 'never-listed' }, { status: 404 }) : gone(id);
    const { listing, sale } = ask;
    if (asJson) {
      return Response.json({ state: ask.state, listing, sale, split: splitFor(listing), share: shareMeta(listing, sale), plan: sale ? null : `${SITE}/api/loom-market?plan=buy&ask=${id}&buyer=<tz>` }, {
        headers: { 'Cache-Control': 'public, max-age=30', 'Access-Control-Allow-Origin': '*' },
      });
    }
    let talk = { count: 0, last: null as string | null };
    try {
      const thread = await readThread(new URL(request.url).origin, listing.loomAddress, env);
      if (thread) {
        const s: any = summarize(thread, listing.loomAddress);
        // Words rule: only a trusted sender's text is shown (share-card.mjs).
        talk = { count: s.counts?.messages ?? 0, last: s.last?.text ? `${s.last.name}: ${s.last.text}` : null };
      }
    } catch { /* the listing still renders */ }
    return new Response(page(listing, talk, sale), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=30, s-maxage=60' } });
  } catch {
    return new Response('The chain index did not answer. Try again in a minute.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
};
