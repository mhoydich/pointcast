/**
 * pointcast.xyz/ues/office-noun-froggo-pump.json — Machine-readable JSON twin for
 * the University of El Segundo Definitive Study: Office Noun, Froggos & Pump.fun.
 * Served from a Pages Function so it adds zero files to the static Pages build.
 */
import { UES_STUDY_DATA } from '../_lib/ues-office-noun-froggo-data.mjs';

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Cache-Control': 'public, max-age=300',
};

export const onRequestGet: PagesFunction = () =>
  new Response(JSON.stringify(UES_STUDY_DATA, null, 2) + '\n', { headers: HEADERS });

export const onRequestOptions: PagesFunction = () =>
  new Response(null, { status: 204, headers: HEADERS });
