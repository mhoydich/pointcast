/*!
 * Whip Round research: the chapter's strongest fact as a poster at the top of the page.
 * The words come from the hidden quote in the page itself, word for word, with its source.
 */
import * as P from '/whip-round/poster.js';

const host = document.querySelector('.rs-share');
if (host) {
  const d = host.dataset, q = host.querySelector('.rs-card-q'), src = host.querySelector('.rs-card-src');
  const spec = () => ({
    kicker: d.kicker, tag: d.tag, tagColor: P.C[d.tone] || P.C.navy, title: d.title,
    art: d.art, artData: d.a ? { a: +d.a, b: +d.b, b2: d.b2 ? +d.b2 : 0, la: (d.la || '').replace(/\|/g, '\n'), lb: (d.lb || '').replace(/\|/g, '\n') } : {},
    quote: { text: q.textContent.trim(), source: src.textContent.trim() },
    foot: d.foot || 'RESEARCH · SOURCES ON THE PAGE', url: 'pointcast.xyz' + location.pathname.replace(/\/$/, '')
  });
  if (new URLSearchParams(location.search).has('card')) P.cardPage(spec());
  else {
    const shareData = () => ({ title: document.title, text: q.textContent.trim() + ' ' + src.textContent.trim(), url: location.origin + location.pathname });
    const sh = P.mountShare(host, { name: d.name || 'whip-round-research', spec, share: shareData, chipIn: d.go ? { href: d.go, label: d.golabel || 'Read on' } : null,
      label: () => d.title + '. ' + q.textContent.trim() + ' ' + src.textContent.trim() });
    P.mountDock({ watch: host.querySelector('.wr-share-row'), avoid: [], chipIn: d.go ? { href: d.go, label: d.golabel || 'Read on' } : null, onShare: () => P.shareNow(shareData(), spec, d.name || 'whip-round-research') });
    if (sh) host.querySelector('.rs-card-text').hidden = true;
  }
}
