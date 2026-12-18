/** POST /api/nm/claim — "i've got it". See functions/_lib/nm-ledger.ts. */
import { handleClaim, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestPost: PagesFunction<NmEnv> = ({ request, env }) => handleClaim(request, env);
