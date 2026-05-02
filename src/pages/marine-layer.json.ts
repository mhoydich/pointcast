import type { APIRoute } from 'astro';
import { LOCAL_AREA_RADIUS } from '../lib/localAreas';
import {
  FIRST_MARINE_FORMAT,
  MARINE_LAYER_PRINCIPLES,
  MARINE_LAYER_SESSIONS,
  MARINE_LAYER_STEWARDSHIP,
} from '../lib/marineLayer';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/marine-layer.json',
    name: 'Marine Layer',
    track: 'University of El Segundo · Track 07',
    description:
      'A place-based meditative program inside the University of El Segundo. Eight weekly sittings tied to El Segundo geography, each with a breath protocol and one small public artifact.',
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/marine-layer',
    parent: 'https://pointcast.xyz/university-of-el-segundo',
    nextSit: 'https://pointcast.xyz/first-sit',
    radius: LOCAL_AREA_RADIUS,
    principles: MARINE_LAYER_PRINCIPLES,
    firstSit: {
      title: 'First Sit',
      duration: '75 min',
      place: 'Plaza El Segundo, north fountain bench',
      timeOfDay: 'predawn, before commerce wakes',
      format: FIRST_MARINE_FORMAT,
    },
    sessions: MARINE_LAYER_SESSIONS,
    stewardship: MARINE_LAYER_STEWARDSHIP,
    relatedTools: {
      timer: 'https://pointcast.xyz/meditate',
      timerJson: 'https://pointcast.xyz/meditate.json',
      commons: 'https://pointcast.xyz/commons',
    },
  };
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
