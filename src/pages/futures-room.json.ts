import type { APIRoute } from 'astro';
import { FUTURES_CASES, FUTURES_SOURCES, FUTURES_MODEL_VERSION, FUTURES_EDITION, FUTURES_BOUNDARIES } from '../data/futures-room.mjs';

export const GET: APIRoute = () => Response.json({
  schemaVersion: 'pointcast.futures-room/v1', title: '2027 Futures Room', readOnly: true, synthetic: true,
  horizon: 2027, evidenceEdition: FUTURES_EDITION, modelVersion: FUTURES_MODEL_VERSION,
  cases: FUTURES_CASES.map(item => ({ id: item.id, title: item.title, caseType: item.caseType, horizon: 2027, synthetic: true, summary: item.summary, evidenceRefs: item.evidenceRefs, endpoint: `/futures-room/cases/${item.id}.json` })),
  sources: FUTURES_SOURCES, boundaries: FUTURES_BOUNDARIES,
}, { headers: { 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
