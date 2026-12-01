/**
 * /front-desk/agents.json — JSON twin of the who's-in-town board.
 * Same read as GET /api/front-desk. It does not write.
 */
// @ts-ignore — plain module shared with the tests
import { deskBoard } from '../_lib/front-desk-admission.mjs';

type DeskEnv = { VISITS?: KVNamespace; AUTH_DB?: D1Database; FRONT_DESK_D1_FROM?: string };

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'no-store',
};

export const onRequestGet: PagesFunction<DeskEnv> = async ({ request, env }) => {
  const query = new URL(request.url).searchParams;
  const board = await deskBoard(env, query.get('date'), query.get('before'));
  return new Response(JSON.stringify(board, null, 2), { status: board.status || 200, headers: HEADERS });
};
