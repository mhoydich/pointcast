/** GET /api/nm/ledger.json — all 100 notes, totals and top lists. */
import { handleLedger, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestGet: PagesFunction<NmEnv> = ({ env }) => handleLedger(env);
