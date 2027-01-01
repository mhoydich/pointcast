/* One page view, for the sites in COUNTED_HERE (src/lib/studio.mjs). Sends the path and nothing else:
   no cookie, no id, no referrer, nothing stored in the browser.
   Says nothing for people who ask not to be tracked, for bots, or inside a frame. */
(function () {
  try {
    var n = navigator;
    if (n.doNotTrack === '1' || n.globalPrivacyControl || n.webdriver || window.top !== window.self) return;
    if (/bot|crawl|spider|slurp|headless|lighthouse/i.test(n.userAgent)) return;
    if (!/^(www\.)?(officenoun|tonebloom|industrynext|nounsmoney|passportz|stampz|thasher)\.xyz$/.test(location.hostname)) return;
    var path = (location.pathname.replace(/\/+$/, '').replace(/\/index\.html$/, '') || '/').slice(0, 120);
    // text/plain keeps this a simple request, so the browser does not ask permission first.
    fetch('https://pointcast.xyz/api/analytics', {
      method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true, referrerPolicy: 'origin',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ event: 'pageview', meta: { path: path } })
    }).catch(function () {});
  } catch (e) {}
})();
