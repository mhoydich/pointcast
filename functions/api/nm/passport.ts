/** GET /api/nm/passport — the caller's own passport (httpOnly cookie). */
import { handlePassport, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestGet: PagesFunction<NmEnv> = ({ request, env }) => handlePassport(request, env);
