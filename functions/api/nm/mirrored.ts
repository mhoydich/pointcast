/**
 * POST /api/nm/mirrored — the signing desk marks hands mirrored.
 * Header X-NM-Desk-Secret must equal env NM_DESK_SECRET (set in Cloudflare
 * Pages, encrypted; never committed). Body: {items:[{serial, hand, op}]}.
 */
import { handleMirrored, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestPost: PagesFunction<NmEnv> = ({ request, env }) => handleMirrored(request, env);
