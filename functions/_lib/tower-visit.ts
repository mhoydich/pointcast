import { places, plot } from '../../public/towers/places.js';
import { addressOf, readLight, readPlace } from '../../public/towers/read.js';
import { getStationRow } from './stations-store.mjs';
import { hydrateStoredPacket, SITE_ORIGIN } from './station-protocol.mjs';

type Env = { AUTH_DB?: D1Database, ASSETS?: { fetch: (request: Request) => Promise<Response> } };

export async function towerVisit(args: Record<string, unknown>, env: Env) {
  if (!args || typeof args !== 'object' || Array.isArray(args) || Object.keys(args).length !== 1 ||
      typeof args.address !== 'string' || args.address.length > 30) return null;
  const address = args.address;
  const place = places.find(p => addressOf(p) === address);
  if (place) return readPlace(place);
  const no = /^lot\/([1-9][0-9]{0,6})$/.exec(address)?.[1];
  if (no) return readPlace(plot('a' + no));
  const code = /^station\/([a-zA-Z0-9]{1,16})$/.exec(address)?.[1]?.toUpperCase();
  if (!code) return null;
  if (code === 'MH') {
    const res = await env.ASSETS?.fetch(new Request(new URL('/towers.json', SITE_ORIGIN)));
    if (!res?.ok || !res.headers.get('content-type')?.includes('application/json')) return null;
    const catalog = await res.json() as { mh?: { code: string } };
    return catalog?.mh?.code === 'MH' ? catalog.mh : null;
  }
  if (!env.AUTH_DB) return null;
  const row = await getStationRow(env.AUTH_DB, code);
  if (!row) return null;
  return readLight(hydrateStoredPacket(row.packet, row));
}
