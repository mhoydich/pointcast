/** POST /api/nm/restore {token} — bring a saved passport link onto this device. */
import { handleRestore, type NmEnv } from '../../_lib/nm-ledger.ts';

export const onRequestPost: PagesFunction<NmEnv> = ({ request, env }) => handleRestore(request, env);
