/**
 * _middleware — runs on every Pages request.
 *
 * Purpose: auto-log AI crawler / bot / spider visits server-side. Most
 * non-human clients don't execute JS, so the human JS widget flow can't
 * catch them. This middleware classifies the incoming UA and, for anything
 * that's not a human browser, fires a fire-and-forget log write with a
 * random nounId for visual identity in the feed.
 *
 * Humans are intentionally skipped here — they get the interactive 10s
 * regenerate widget on the client side.
 *
 * Only HTML GETs are processed (asset requests, API calls, preflights are
 * ignored). The log is throttled per-IP at the recordVisit layer so a
 * crawler's repeat hits within an hour won't spam the feed.
 */

import { classifyUA, recordVisit, NOUN_ID_RANGE, type Env } from './api/visit';
import { readSessionFromRequest, type AuthEnv } from './api/auth/session';
import { hasDirectorDeskAccess } from '../src/lib/director-access';
import { POINTCAST_TEZOS_SESSION_BRIDGE_SCRIPT } from '../src/lib/auth/session-bridge-script';
import { withStaticAudioRange } from '../src/lib/server/static-audio-range';
import { FILMS, sizeOf, sliceFilm } from '../src/lib/server/film-slices';
import { HOME_SHARE_EDITIONS, HOME_SHARE_CANONICAL, HOME_SHARE_TITLE, HOME_SHARE_DESCRIPTION, HOME_SHARE_WIDTH, HOME_SHARE_HEIGHT, homeShareEditionForDate } from '../src/lib/home-share-editions.mjs';
import { isEtherTidesPlayer, etherTidesResponse } from './_lib/ether-tides-player';
import { loomShareResponse } from './_lib/loom-share';
import { planUnfurl, unfurlWords } from '../src/lib/unfurl/plan.mjs';
import { isQuietUesStudyPath } from '../src/lib/ues-living-study-boundaries.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';
import { isNoindexPath } from '../src/lib/seo-rules.mjs';
import { isRainySundayPath, rainySundayDirectoryRedirect } from '../src/lib/rainy-sunday-boundary.mjs';
import { isSignalAtlasPreview, signalAtlasDirectoryRedirect, withSignalAtlasPreviewHeaders } from '../src/lib/signal-atlas-boundary.mjs';

const STATIC_ASSET_REGEX = /\.(css|js|png|jpg|jpeg|gif|webp|svg|ico|woff|woff2|ttf|otf|map|xml|json|txt|md|html|mp3|mp4|m4a|wav|webm|zip)(\?|$)/i;
const TEZOS_BRIDGE_HEADER = 'x-pointcast-tezos-session-bridge';
const RETIRED_PROFILE_ROUTES = new Map([
  ['/profile', '/me'],
  ['/profile/', '/me'],
  ['/minted', '/me#holdings'],
  ['/minted/', '/me#holdings'],
  ['/dashboard', '/me'],
  ['/dashboard/', '/me'],
]);

function injectTezosSessionBridge(response: Response): Response {
  if (response.headers.get(TEZOS_BRIDGE_HEADER) === '1') return response;
  const transformed = new HTMLRewriter()
    .on('body', {
      element(element) {
        element.append(
          `<script data-pointcast-tezos-session-bridge>${POINTCAST_TEZOS_SESSION_BRIDGE_SCRIPT}</script>`,
          { html: true },
        );
      },
    })
    .transform(response);
  const headers = new Headers(transformed.headers);
  headers.set(TEZOS_BRIDGE_HEADER, '1');
  return new Response(transformed.body, {
    status: transformed.status,
    statusText: transformed.statusText,
    headers,
  });
}

const HOME_SHARE_IMAGE_PATHS = new Set(HOME_SHARE_EDITIONS.map((edition) => edition.imagePath));

/** Declared artwork is permanent; _headers is already at its rule limit. */
function withHomeShareAssetCache(response: Response, pathname: string): Response {
  if (!HOME_SHARE_IMAGE_PATHS.has(pathname) || response.status !== 200 || !(response.headers.get('Content-Type') ?? '').startsWith('image/png')) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function injectHomeShareMetadata(response: Response, pathname: string): Response {
  if (pathname !== '/') return response;

  // One UTC-day choice for every request. Fixed edition links preserve an
  // artwork; changing the root response cannot evict a social app's cache.
  const edition = homeShareEditionForDate();
  const content = (value: string) => ({
    element(element: Element) { element.setAttribute('content', value); },
  });
  const transformed = new HTMLRewriter()
    .on('meta[property="og:title"], meta[name="twitter:title"]', content(HOME_SHARE_TITLE))
    .on('meta[property="og:description"], meta[name="twitter:description"], meta[name="description"]', content(HOME_SHARE_DESCRIPTION))
    .on('meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"], meta[property="fc:frame:image"]', content(edition.imageUrl))
    .on('meta[property="og:image:type"]', content('image/png'))
    .on('meta[property="og:image:width"]', content(String(HOME_SHARE_WIDTH)))
    .on('meta[property="og:image:height"]', content(String(HOME_SHARE_HEIGHT)))
    .on('meta[property="og:image:alt"], meta[name="twitter:image:alt"]', content(edition.alt))
    .on('meta[name="twitter:card"]', content('summary_large_image'))
    .on('meta[property="og:url"]', content(HOME_SHARE_CANONICAL))
    .on('link[rel="canonical"]', {
      element(element) { element.setAttribute('href', HOME_SHARE_CANONICAL); },
    })
    .transform(response);

  const headers = new Headers(transformed.headers);
  // Static-asset validators describe the build fallback, not today's head.
  headers.delete('ETag');
  headers.delete('Last-Modified');
  headers.delete('Content-Length');
  const cacheControl = headers.get('Cache-Control') ?? '';
  if (!headers.has('Set-Cookie') && !/(?:^|,)\s*(?:private|no-store|no-cache)\b/i.test(cacheControl)) {
    headers.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  }
  headers.set('X-PointCast-Home-Edition', edition.id);

  return new Response(transformed.body, {
    status: transformed.status,
    statusText: transformed.statusText,
    headers,
  });
}

/**
 * Every page's unfurl, decided per request (src/lib/unfurl/plan.mjs): live
 * rooms point at /og/live/<room>.png, pages still on a generic default get
 * their own /og/page.png card, generated cards get the current bucket so
 * caches roll with the light, and motion rooms carry an og:video loop.
 */
function injectUnfurlCards(response: Response, pathname: string, search = ''): Response {
  // The plan is made from the first image tag seen (og:image leads in every
  // layout; twitter:image stands in on the odd standalone page) and applied
  // to the rest as they stream past.
  let plan: ReturnType<typeof planUnfurl> | null = null;
  const decide = (seen = '', missing = false) => (plan ??= planUnfurl({ pathname, search, currentImage: seen, missing }));
  // Invite links (a saved seat on /keyboard-quartet) retitle the unfurl too.
  const words = unfurlWords({ pathname, search });
  const setWords = (value: string) => ({
    element(element: Element) { if (words) element.setAttribute('content', value); },
  });
  const sizeTag = (value: string) => ({
    element(element: Element) { if (plan?.image) element.setAttribute('content', value); },
  });
  const transformed = new HTMLRewriter()
    .on('meta[property="og:image"], meta[property="og:image:secure_url"], meta[name="twitter:image"], meta[property="fc:frame:image"]', {
      element(element) {
        const p = decide(element.getAttribute('content') ?? '');
        if (p.image) element.setAttribute('content', p.image);
      },
    })
    .on('meta[property="og:title"], meta[name="twitter:title"]', setWords(words?.title ?? ''))
    .on('meta[property="og:description"], meta[name="twitter:description"]', setWords(words?.description ?? ''))
    .on('meta[property="og:image:type"]', sizeTag('image/png'))
    .on('meta[property="og:image:width"]', sizeTag('1200'))
    .on('meta[property="og:image:height"]', sizeTag('630'))
    .on('head', {
      element(element) {
        element.onEndTag((end) => {
          // Still no plan here means the page shipped no image tags at all.
          const p = decide('', true);
          if (p.headHtml) end.before(p.headHtml, { html: true });
        });
      },
    })
    .transform(response);
  const headers = new Headers(transformed.headers);
  headers.set('X-PointCast-Unfurl', 'request-time');
  return new Response(transformed.body, { status: transformed.status, statusText: transformed.statusText, headers });
}

/** The build address answers with the same files as pointcast.xyz. A search engine should list only the real ones. */
const BUILD_HOST = 'pointcast.pages.dev';

/** The same answer with a note that keeps this copy of it out of search results. */
function keepOutOfSearch(response: Response): Response {
  // A redirect already names the real address, and a WebSocket upgrade can't be copied.
  if (response.status === 101 || (response.headers.has('Location') && response.status >= 300 && response.status < 400)) return response;
  const copy = new Response(response.body, response);
  copy.headers.set('X-Robots-Tag', 'noindex');
  return copy;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const response = await answer(context);
  return new URL(context.request.url).hostname === BUILD_HOST ? keepOutOfSearch(response) : response;
};

const answer: PagesFunction<Env> = async (context) => {
  const { request, env, next, waitUntil } = context;

  // Only process HTML GETs — skip API calls, static assets, preflights.
  const url = new URL(request.url);
  const isGet = request.method === 'GET';
  const looksLikeAsset = STATIC_ASSET_REGEX.test(url.pathname);
  const isApiRoute = url.pathname.startsWith('/api/');
  const accept = request.headers.get('accept') ?? '';
  const wantsHtml = accept.includes('text/html') || accept === '' || accept === '*/*';

  // Canonicalize www → apex. Pages' _redirects file only handles same-host
  // redirects; cross-host (www↔apex) has to run in a Function. This keeps
  // link-preview scrapers (iMessage, Slack, Twitter) caching against one
  // URL per page so unfurls are reliable and consistent.
  if (url.hostname === 'www.pointcast.xyz') {
    const target = new URL(url.pathname + url.search, 'https://pointcast.xyz');
    return Response.redirect(target.toString(), 301);
  }

  // pointcast.pages.dev is this same site at its build address. On December 27,
  // 2026 search engines were listing that copy, with pages from the spring, and
  // not pointcast.xyz. Pages go to the real address. Files, feeds and /api stay
  // where they are for anything that still asks for them there, with a noindex
  // header (keepOutOfSearch above): on December 30 the old copies of data files
  // still filled the results. Previews (<hash>.pointcast.pages.dev) are left alone.
  if (url.hostname === BUILD_HOST && (isGet || request.method === 'HEAD') && !looksLikeAsset && !isApiRoute) {
    return Response.redirect(new URL(url.pathname + url.search, 'https://pointcast.xyz').toString(), 301);
  }

  // shop.pointcast.xyz — the PointCast Shop front (src/pages/shop/front.astro).
  // Root and the bot doors are served in place; static assets and APIs pass
  // through; every other page 301s to the same path on the apex.
  if (url.hostname === 'shop.pointcast.xyz' && (isGet || request.method === 'HEAD')) {
    const shopDoors: Record<string, string> = {
      '/': '/shop/front/',
      '/index.json': '/shop/front.json',
      '/llms.txt': '/shop/llms.txt',
    };
    const door = shopDoors[url.pathname];
    if (door) {
      const assets = (env as unknown as { ASSETS: { fetch: (r: Request) => Promise<Response> } }).ASSETS;
      return assets.fetch(new Request(new URL(door, url.origin).toString(), request));
    }
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n\nSitemap: https://pointcast.xyz/sitemap-index.xml\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    const passThrough = looksLikeAsset || isApiRoute || url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/images/') || url.pathname.startsWith('/shop/');
    if (!passThrough) {
      return Response.redirect(new URL(url.pathname + url.search, 'https://pointcast.xyz').toString(), 301);
    }
  }

  // catan.pointcast.xyz — Hex & Harbor, the Catan fan club (src/pages/catan/).
  // Root, /seal and the bot doors are served in place; APIs, assets and
  // /catan/* pass through; every other page 301s to the apex.
  if (url.hostname === 'catan.pointcast.xyz' && (isGet || request.method === 'HEAD')) {
    const catanDoors: Record<string, string> = {
      '/': '/catan/',
      '/seal': '/catan/seal/',
      '/seal/': '/catan/seal/',
      '/daily': '/catan/daily/',
      '/daily/': '/catan/daily/',
      '/flyer': '/catan/flyer/',
      '/clock': '/catan/clock/',
      '/clock/': '/catan/clock/',
      '/game': '/catan/game/',
      '/game/': '/catan/game/',
      '/flyer/': '/catan/flyer/',
      '/index.json': '/catan/index.json',
      '/llms.txt': '/catan/llms.txt',
    };
    const door = catanDoors[url.pathname];
    if (door) {
      const assets = (env as unknown as { ASSETS: { fetch: (r: Request) => Promise<Response> } }).ASSETS;
      return assets.fetch(new Request(new URL(door + url.search, url.origin).toString(), request));
    }
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\n\nSitemap: https://pointcast.xyz/sitemap-index.xml\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    const passThrough = looksLikeAsset || isApiRoute || url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/images/') || url.pathname.startsWith('/catan/');
    if (!passThrough) {
      return Response.redirect(new URL(url.pathname + url.search, 'https://pointcast.xyz').toString(), 301);
    }
  }

  // Six isolated NFT players only. No account, visit or unfurl transforms.
  if ((isGet || request.method === 'HEAD') && url.pathname.startsWith('/nouns-money/ether-tides/play/')
      && isEtherTidesPlayer(url.pathname)) {
    return etherTidesResponse(await next(), isGet);
  }

  // Rainy Sunday is an anonymous, local-first exhibition. Leave its static
  // HTML and JSON untouched: no account bridge, ad transforms or visit writes.
  if ((isGet || request.method === 'HEAD') && isRainySundayPath(url.pathname)) {
    return rainySundayDirectoryRedirect(url) || next();
  }

  // Isolated Signal Atlas preview: read-only public files, no session bridge,
  // ad/unfurl transforms or legacy visit logging. The JSON adapter is separate.
  if ((isGet || request.method === 'HEAD') && isSignalAtlasPreview(url.pathname)) {
    const directoryRedirect = signalAtlasDirectoryRedirect(url);
    if (directoryRedirect) return withSignalAtlasPreviewHeaders(directoryRedirect);
    return withSignalAtlasPreviewHeaders(await next());
  }

  // Museum shorthand must resolve before the generic directory rewrite.
  if ((isGet || request.method === 'HEAD') && /^\/bbs\/?$/.test(url.pathname)) {
    const target = new URL('/atari-bbs/', url.origin);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }

  // Concept rebrand: old exhibit and machine URLs resolve before generic rewrites.
  if (isGet || request.method === 'HEAD') {
    const moneyTarget = new Map([
      ['/noggle-reserve', '/nouns-money/'],
      ['/noggle-reserve/', '/nouns-money/'],
      ['/noggle-reserve/index.html', '/nouns-money/'],
      ['/noggle-reserve.json', '/nouns-money.json'],
      ['/reads/pickleball-strategy', '/pickleball/home#learn'],
      ['/reads/pickleball-strategy/', '/pickleball/home#learn'],
      ['/reads/pickleball-starter-paddle', '/pickleball/home#gear'],
      ['/reads/pickleball-starter-paddle/', '/pickleball/home#gear'],
    ]).get(url.pathname);
    if (moneyTarget) {
      const target = new URL(moneyTarget, url.origin);
      target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }
  }

  // Both legacy sign-in URLs must redirect before directory rewriting.
  // Preserve returnTo and other query parameters for the current auth desk.
  if ((isGet || request.method === 'HEAD') && (url.pathname === '/login' || url.pathname === '/login/')) {
    const target = new URL('/auth', url.origin);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }

  // RFC 0003 is rendered as a page; block 0346 links the old .md form.
  if ((isGet || request.method === 'HEAD') && /^\/plans\/2026-04-24-rfc-0003-plus-one-agents(\.md)\/?$/.test(url.pathname)) {
    return Response.redirect(new URL('/plans/2026-04-24-rfc-0003-plus-one-agents', url.origin).toString(), 301);
  }

  const retiredProfileTarget = RETIRED_PROFILE_ROUTES.get(url.pathname);
  if (isGet && retiredProfileTarget) {
    return Response.redirect(new URL(retiredProfileTarget, url.origin).toString(), 301);
  }

  // Keep older Nouns Nation Battler deep links alive. CF Pages handles the
  // directory route reliably, while hash params stay client-side for TV modes.
  if (isGet && url.pathname === '/games/nouns-nation-battler/index.html') {
    const target = new URL('/games/nouns-nation-battler/', url.origin);
    if (url.searchParams.size > 0) {
      target.hash = url.searchParams.toString();
    }
    return Response.redirect(target.toString(), 302);
  }
  if (isGet && url.pathname === '/games/nouns-nation-battler/posters/index.html') {
    return Response.redirect(new URL('/games/nouns-nation-battler/posters/', url.origin).toString(), 302);
  }

  // This authored concept is intentionally tracker-free, including bot visit
  // recording and account/session injection. Match only its exact HTML routes.
  if ((isGet || request.method === 'HEAD') && ['/el-segundo-motors', '/el-segundo-motors.html', '/el-segundo-motors/index.html'].includes(url.pathname)) {
    const target = new URL('/el-segundo-motors/', url.origin);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  if (url.pathname === '/el-segundo-motors/') return next();

  // These static pages use directory-relative assets and links. The generic
  // rewrite keeps the slashless address in the browser, breaking those URLs.
  if ((isGet || request.method === 'HEAD') && [
    '/pray', '/pray/fire', '/pray/bell', '/pray/sit', '/pray/good-fortune', '/pray/rooms',
    '/pray/good-fortune/collection', '/pray/pocket-prayers', '/pray/sea-glass',
    '/pray/sky-mint', '/pray/town-blessings', '/pray/town-blessings/record', '/pray/year',
    '/shortwave/by-ear/side-b', '/shortwave/club', '/shortwave/club/xe',
    '/shortwave/yo', '/shortwave/park-radio', '/froggos',
    '/froggos/crush', '/froggos/clash', '/froggos/pondware', '/froggos/choir', '/froggos/play', '/froggos/pond-radio',
    '/froggos/after-midnight', '/froggos/play-all-day', '/chain/posters', '/chain/posters/froggos-all',
    '/chain/posters/pocket-prayers', '/chain/posters/yoga-club', '/chain/posters/yoga-club/prop-room', '/nouns-money/ether-tides',
    '/loom/humans', '/shortwave/by-ear',
    '/micro-club', '/froggos/el-segundo', '/soup',
  ].includes(url.pathname)) {
    const target = new URL(url.pathname + '/', url.origin);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }

  // Independent paper rooms omit visit logging, session injection and global
  // HTML transforms. Neighboring routes retain their existing behavior.
  const paperRooms = ['/nouns-money/workshop/', '/ues/currency-lab/', '/case-studies/launchpad/', '/pray/vigil/', '/pray/tide/', '/pray/dawn/', '/pray/rain/', '/pray/bloom/', '/pray/drift/', '/pray/aurora/', '/pray/shrine/', '/pray/bright/', '/pray/bakes/', '/pray/drops/', '/pray/vapors/', '/pray/stretch/', '/pray/giant-flame/', '/pray/garden/', '/pray/garden/koi/', '/pray/garden/rain/', '/pray/garden/train/', '/pray/garden/moon/', '/pray/garden/flame/', '/pray/lotus/', '/pray/open/', '/pray/eighty-four/', '/pray/tune-up/', '/pray/moon/', '/pray/108/', '/pray/sun/', '/pray/places/', '/pray/films/', '/pray/float/', '/pray/seven/', '/pray/seven/wait/', '/pray/seven/look/', '/pray/seven/let-go/', '/pray/seven/mend/', '/pray/seven/ask/', '/pray/seven/write/', '/pray/seven/give/'];
  if (isGet || request.method === 'HEAD') {
    for (const room of paperRooms) {
      if ([room.slice(0, -1), room.slice(0, -1) + '.html', room + 'index', room + 'index.html'].includes(url.pathname)) {
        const target = new URL(room, url.origin);
        target.search = url.search;
        return Response.redirect(target.toString(), 301);
      }
    }
  }
  if (paperRooms.includes(url.pathname)) return next();
  // Films the prayer site plays itself. Pages hands a file over whole; an iPhone takes a film in slices.
  const film = isGet || request.method === 'HEAD' ? FILMS.get(url.pathname) : undefined;
  if (film) {
    const assets = (env as unknown as { ASSETS: { fetch: (r: Request) => Promise<Response> } }).ASSETS;
    return sliceFilm(request, await assets.fetch(new Request(new URL(film.file, url.origin).toString(), request)), film.bytes);
  }
  // Every other film and sound, at its own address. A player gets the part it asks for, and anybody else gets the file.
  const bytes = isGet || request.method === 'HEAD' ? sizeOf(url.pathname) : undefined;
  if (bytes) return sliceFilm(request, await next(), bytes);

  // Noticeboard reads stay quiet after existing host/canonical redirects.
  // Exact aliases resolve before directory rewriting; resident /agents/* routes
  // retain their existing middleware, identity and FrontDesk behavior.
  if (isGet || request.method === 'HEAD') {
    const noticeboardTarget = new Map([
      ['/agents', '/agents/'],
      ['/agents/index.html', '/agents/'],
      ['/agents/spec', '/agents/spec/'],
      ['/agents/spec/index.html', '/agents/spec/'],
    ]).get(url.pathname);
    if (noticeboardTarget) {
      const target = new URL(noticeboardTarget, url.origin);
      target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }
  }
  if (['/agents/', '/agents/spec/'].includes(url.pathname)) return next();
  // Light Companion circle links are capability URLs: the path is the key to
  // the circle. Hand them straight to functions/light/c/[[path]].ts so the
  // path is never logged as a visit or written into an unfurl-card URL.
  if (url.pathname.startsWith('/light/c/')) return next();
  // Tell-two links carry three people's names and bring their own card
  // (functions/two/[[path]].ts). Same reason: no visit log, no rewriting.
  if (url.pathname.startsWith('/two/')) return next();
  // Business card links (functions/printer/[[path]].ts): the same, for one name.
  if (url.pathname.startsWith('/printer/')) return next();
  // Links to one desk (functions/d/[[path]].ts) bring their own card too.
  if (url.pathname.startsWith('/d/')) return next();
  // Hosted personal broadcast stations (functions/s/[[path]].ts) serve their own
  // HTML, signed archive, Sparrow feed and Atom feed without static directory rewrites.
  if (url.pathname === '/s' || url.pathname.startsWith('/s/')) return next();

  // Generic trailing-slash rewrite — applies to ANY path that
  //   • is a GET asking for HTML
  //   • doesn't already end in `/`
  //   • doesn't have a file extension (`/foo.png`, `/sitemap.xml` skip)
  //   • isn't an `/api/*` route (those are Functions; never need a slash)
  //
  // The supersedes the older PRETTY_ROUTES Set + ADMIN_DEPLOY regex —
  // both were enumerating subsets of the same pattern. Astro emits every
  // route as `<route>/index.html`, so requests without a slash always
  // need rewriting to find the actual file. Without this, CF Pages
  // falls back to the homepage on a no-slash hit (the bug Mike flagged
  // around `/gandalf`, `/signal`, `/admin/deploy/coffee_mugs`).
  //
  // We load the with-slash asset and keep decorating it in this same
  // invocation, so the URL bar stays on the no-slash address. A public
  // fetch() of our own host would re-enter this middleware and count a
  // second Pages Function request for every pretty URL. ASSETS.fetch
  // reads the static file without that hop. If the binding is missing
  // (unit tests, local calls), fall back to the public fetch.
  // If the upstream 200 turns out to be the homepage anyway (the route
  // truly doesn't exist), we still emit it — one redirect saved either way.
  const looksLikeDirectoryPath =
    isGet
    && wantsHtml
    && url.pathname !== '/'
    && !url.pathname.endsWith('/')
    && !/^\/b\/\d{4}$/.test(url.pathname)
    && !/\/[^/]+\.[^/]+$/.test(url.pathname)
    && !STATIC_ASSET_REGEX.test(url.pathname)
    && !isApiRoute;
  let directoryAsset: Response | null = null;
  if (looksLikeDirectoryPath) {
    const internalUrl = new URL(url);
    internalUrl.pathname = url.pathname + '/';
    const assets = (env as { ASSETS?: { fetch: (input: Request) => Promise<Response> } }).ASSETS;
    if (assets?.fetch) {
      try {
        const upstream = await assets.fetch(new Request(internalUrl.toString(), request));
        const contentType = upstream.headers.get('content-type') ?? '';
        if (upstream.status === 200 && contentType.startsWith('text/html')) {
          // Pages that name files beside them only work at the slash address.
          if (needsTrailingSlash(await upstream.clone().text())) {
            await upstream.body?.cancel().catch(() => {});
            return Response.redirect(internalUrl.toString(), 301);
          }
          directoryAsset = upstream;
          // Loom thread links get their own share tags (functions/_lib/loom-share.ts); fails open to the static page.
          if (url.pathname === '/loom' && url.searchParams.has('to')) {
            directoryAsset = await loomShareResponse(upstream, request, env as any);
          }
          // Later gates and the unfurl card see the canonical slash path.
          url.pathname = internalUrl.pathname;
        } else {
          await upstream.body?.cancel().catch(() => {});
        }
      } catch {
        directoryAsset = null;
      }
    } else {
      const upstream = await fetch(internalUrl.toString(), {
        headers: request.headers,
        redirect: 'follow',
      });
      // Only adopt the upstream response if it found something. A 404 here
      // means the route doesn't exist with-slash either, so fall through
      // to next() with the original URL — that gives Pages a chance to
      // serve a 404 against the original pathname.
      if (upstream.status === 200) {
        const headers = new Headers(upstream.headers);
        headers.delete('location');
        const directoryResponse = new Response(upstream.body, {
          status: upstream.status,
          statusText: upstream.statusText,
          headers,
        });
        const upstreamType = classifyUA(request.headers.get('user-agent') ?? '');
        return upstreamType.startsWith('ai:') || isQuietUesStudyPath(url.pathname) || isStandaloneStaticRoom(url.pathname)
          ? directoryResponse
          : injectTezosSessionBridge(directoryResponse);
      }
    }
  }

  // /admin/* gate — requires a matching token. Accepts either:
  //   • query ?k=<ADMIN_TOKEN>  (one-time, sets a cookie on success)
  //   • cookie pc_admin=<ADMIN_TOKEN>  (sticky across subsequent requests)
  //
  // Unauthorized loads fall through to 404 rather than a visible "admin"
  // gate — less signal to a stranger that there's anything here at all.
  // If no ADMIN_TOKEN is configured, /admin/* stays reachable (so Mike
  // isn't locked out during initial setup).
  if (url.pathname.startsWith('/admin/') && isGet) {
    const adminToken = (env as any).ADMIN_TOKEN as string | undefined;
    if (adminToken && adminToken.length > 0) {
      const cookieHeader = request.headers.get('cookie') ?? '';
      const cookieMatch = cookieHeader.match(/(?:^|;\s*)pc_admin=([^;]+)/);
      const cookieToken = cookieMatch ? decodeURIComponent(cookieMatch[1]) : '';
      const queryToken = url.searchParams.get('k') ?? '';
      const ok = cookieToken === adminToken || queryToken === adminToken;
      if (!ok) {
        // Second key: the director's own PointCast session. /desk links
        // straight into the publisher and Mike never carries the token,
        // so the same check the director queue uses opens the door here.
        // Only tokenless /admin/* GETs pay for this session read.
        const session = await readSessionFromRequest(request, env as AuthEnv);
        if (!hasDirectorDeskAccess(session)) {
          return new Response('Not Found', {
            status: 404,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      }
      // If the user supplied the token as ?k=, set a cookie + redirect to
      // the cleaner URL so the token doesn't stay in browser history /
      // referrer headers.
      if (queryToken && queryToken === adminToken && cookieToken !== adminToken) {
        const cleanUrl = new URL(url.toString());
        cleanUrl.searchParams.delete('k');
        const resp = Response.redirect(cleanUrl.toString(), 302);
        // Response.redirect returns immutable — rebuild with our cookie header.
        return new Response(null, {
          status: 302,
          headers: {
            'Location': cleanUrl.toString(),
            // Session cookie (no Max-Age), httpOnly, secure, same-site strict
            'Set-Cookie': `pc_admin=${encodeURIComponent(adminToken)}; Path=/admin; HttpOnly; Secure; SameSite=Strict`,
          },
        });
      }
    }
  }

  const ua = request.headers.get('user-agent') ?? '';
  const type = isGet && !looksLikeAsset && !isApiRoute && wantsHtml
    ? classifyUA(ua)
    : 'unknown';

  // The unfurl card route fetches pages to read their titles; that is not a visit.
  const isCardProbe = request.headers.get('x-pointcast-card-probe') === '1';
  if (isGet && !looksLikeAsset && !isApiRoute && wantsHtml && env.VISITS && !isCardProbe) {
    // Humans: skip — let the JS widget on the page handle their log entry.
    // Non-humans: auto-log with a random noun so they show up in the feed —
    // except the anonymous crawler flood. On 2026-09-01 the last 100 log
    // entries were 90 bot:other + 6 bot:seo in 82 minutes: ~1,700 hits/day,
    // 2–3 KV puts each, which alone exceeds the 1,000 writes/day the free
    // plan allows and is what left the bench, PING and the votives unable
    // to write on 2026-08-31. Named AI agents, search engines and social
    // unfurlers are still logged; generic crawlers and SEO scrapers only
    // count toward the total and are not written to KV.
    const QUIET_BOTS = new Set(['bot:other', 'bot:seo']);
    if (type !== 'human' && type !== 'unknown' && !QUIET_BOTS.has(type)) {
      const nounId = Math.floor(Math.random() * NOUN_ID_RANGE);
      waitUntil(
        recordVisit({
          env,
          ip: request.headers.get('cf-connecting-ip') ?? 'unknown',
          ua,
          cf: (request as any).cf,
          nounId,
          forcedType: type,
        }).catch(() => { /* fire-and-forget */ }),
      );
    }
  }

  // A home GET/HEAD must reach the HTML transform even when the client has
  // yesterday's build-asset validator. Leave all other routes' requests alone.
  let assetRequest = request;
  if (url.pathname === '/' && (isGet || request.method === 'HEAD')) {
    const headers = new Headers(request.headers);
    headers.delete('If-None-Match');
    headers.delete('If-Modified-Since');
    assetRequest = new Request(request, { headers });
  }
  const staticResponse = withHomeShareAssetCache(
    await withStaticAudioRange(request, directoryAsset ?? await next(assetRequest)),
    url.pathname,
  );
  const staticResponseContentType = staticResponse.headers.get('content-type') ?? '';
  const response = staticResponse.status === 200 && staticResponseContentType.startsWith('text/html')
    ? injectUnfurlCards(injectHomeShareMetadata(staticResponse, url.pathname), url.pathname, url.search)
    : staticResponse;
  const responseContentType = response.headers.get('content-type') ?? '';
  const isHtmlResponse = response.status === 200 && responseContentType.startsWith('text/html');

  // Restore the same signed Tezos identity on every PointCast HTML surface,
  // including standalone/legacy pages that intentionally bypass the shared
  // Astro layouts. Layout-backed pages contain the same script; its global
  // singleton guard makes this middleware copy a no-op there. Quiet UES
  // educational documents intentionally omit account probing and unrelated wallet state.
  const browserResponse = isHtmlResponse && !type.startsWith('ai:') && !isQuietUesStudyPath(url.pathname) && !isStandaloneStaticRoom(url.pathname)
    ? injectTezosSessionBridge(response)
    : response;

  // ── Stripped-HTML agent mode ────────────────────────────────────────────
  //
  // BLOCKS.md Phase 2: "When User-Agent matches known agent patterns
  // (GPTBot, Claude-Web, Perplexity, Atlas, etc.), serve a stripped
  // HTML version: no CSS, no JS, pure semantic markup with rich JSON-LD
  // blobs."
  //
  // We transform the already-rendered Astro HTML on the way out via
  // HTMLRewriter. Agents get smaller, cheaper-to-parse HTML with all
  // the structural + JSON-LD signals intact.
  //
  // Triggers on any type starting with 'ai:' (GPTBot, ClaudeBot,
  // PerplexityBot, CCBot, Bytespider, Google-Extended, etc.). Humans,
  // unknown UAs, and non-AI bots (seo, social, search) get the full
  // experience unchanged.
  if (type.startsWith('ai:') && response.status === 200) {
    const ct = response.headers.get('content-type') ?? '';
    if (ct.startsWith('text/html')) {
      const rewriter = new HTMLRewriter()
        // Drop all runtime CSS: inline <style>, <link rel="stylesheet">,
        // font preloads. Agents don't execute CSS.
        .on('style', { element(el) { el.remove(); } })
        .on('link[rel="stylesheet"]', { element(el) { el.remove(); } })
        .on('link[rel="preconnect"]', { element(el) { el.remove(); } })
        .on('link[rel="preload"]', { element(el) { el.remove(); } })
        .on('link[rel~="icon"]', { element(el) { el.remove(); } })
        .on('link[rel="manifest"]', { element(el) { el.remove(); } })
        // Drop JS: all <script> EXCEPT JSON-LD. JSON-LD is structured
        // data the agent wants; anything else is client-side runtime
        // it doesn't execute.
        .on('script', {
          element(el) {
            const t = el.getAttribute('type');
            if (t === 'application/ld+json' || t === 'application/json+ld') return;
            el.remove();
          },
        })
        // Drop theme / browser chrome meta tags that aren't useful to
        // agents. Keep description, og:*, twitter:* (agents scrape these).
        .on('meta[name="theme-color"]', { element(el) { el.remove(); } })
        .on('meta[name="generator"]', { element(el) { el.remove(); } })
        // Drop Astro-injected style attributes on elements — these
        // reference CSS variables the stripped agent won't see anyway.
        .on('[style]', {
          element(el) { el.removeAttribute('style'); },
        });
      // Drop the dock, the ad rail and the live strips that repeat around every page's own words.
      // The home page keeps them: there they are part of the page.
      if (url.pathname !== '/') {
        rewriter.on(
          'aside[data-dock], aside.open-ad-rail, aside[data-loom-margin], section[data-town-line], #pc-first-see, .cursor-room, #pc-freshness',
          { element(el) { el.remove(); } },
        );
      }

      const transformed = rewriter.transform(response);
      // Clone headers so we can add the X-Agent-Mode signal.
      const headers = new Headers(transformed.headers);
      headers.set('X-Agent-Mode', `stripped · ${type}`);
      // Preserve route directives and apply the same exclusions as the sitemaps.
      if (!headers.has('X-Robots-Tag') && isNoindexPath(url.pathname)) {
        headers.set('X-Robots-Tag', 'noindex');
      }
      const routeSetRobots = headers.has('X-Robots-Tag');
      if (!routeSetRobots) headers.set('X-Robots-Tag', 'index, follow');
      // Never relax an existing cache policy or mark a cookie response public.
      if (url.pathname !== '/' && !routeSetRobots && !headers.has('Cache-Control') && !headers.has('Set-Cookie')) {
        headers.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=3600');
      }
      return new Response(transformed.body, {
        status: transformed.status,
        statusText: transformed.statusText,
        headers,
      });
    }
  }

  return browserResponse;
};
