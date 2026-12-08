/**
 * GET /api/nm/pending.json — hands not yet mirrored on Tezos, for the signing
 * desk. Each row carries the claimant's own tz, or a passport_index the desk
 * maps to a custodial address from its own seed. No names, no contacts.
 */
import { handlePending, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestGet: PagesFunction<NmEnv> = ({ env }) => handlePending(env);
