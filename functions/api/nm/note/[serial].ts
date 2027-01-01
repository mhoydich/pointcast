/** GET /api/nm/note/<serial> — one note's trip (public, no passport ids). */
import { handleNote, type NmEnv } from '../../../_lib/nm-ledger.ts';

export const onRequestGet: PagesFunction<NmEnv> = ({ env, params }) => handleNote(env, String(params.serial ?? ''));
