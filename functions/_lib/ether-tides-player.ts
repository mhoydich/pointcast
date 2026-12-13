// These six standalone HTML works can play in OpenSea frames. Keep the gallery,
// other routes and any fallback HTML under the site's ordinary framing rules.
const player = /^\/nouns-money\/ether-tides\/play\/(beacon|passage|gas-bloom|block-break|cold-storage|finality)\/$/;
const policy = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
  "object-src 'none'", "connect-src 'none'", "form-action 'none'", "base-uri 'none'",
  "frame-ancestors 'self' https://opensea.io https://*.opensea.io https://openseauserdata.com https://*.openseauserdata.com",
].join('; ');

export const isEtherTidesPlayer = (path: string) => player.test(path);

export async function etherTidesResponse(response: Response, isGet: boolean): Promise<Response> {
  if (response.status !== 200 || !response.headers.get('Content-Type')?.startsWith('text/html')) return response;
  if (isGet && !(await response.clone().text()).includes('<script defer src="../player.js"></script>')) return response;
  const headers = new Headers(response.headers);
  headers.delete('X-Frame-Options');
  headers.set('Content-Security-Policy', policy);
  headers.set('Access-Control-Allow-Origin', '*');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
