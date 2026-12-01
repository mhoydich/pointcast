import { buildPlayLayerManifest } from './play-layer';

export const PLAY_JSON_TWIN_NAMES = [
  'quests',
  'routes',
  'builders',
  'civic',
  'pet',
  'radio',
  'walk',
  'room-weather',
  'nouns/drum-club',
] as const;

export type PlayJsonTwinName = (typeof PLAY_JSON_TWIN_NAMES)[number];

function surface(manifest: ReturnType<typeof buildPlayLayerManifest>, id: string) {
  return manifest.surfaces.find((item) => item.id === id) ?? null;
}

export function playJsonTwin(name: PlayJsonTwinName) {
  const manifest = buildPlayLayerManifest();
  const base = {
    schema: 'pointcast.play-json-twin/v1',
    source: 'https://pointcast.xyz/play.json',
    generatedFrom: 'play layer manifest',
  };
  if (name === 'quests') {
    return {
      ...base,
      quests: manifest.quests,
      receipt: manifest.agentContracts.quests,
    };
  }
  if (name === 'routes') return { ...base, routes: manifest.routes };
  if (name === 'builders') return { ...base, builders: manifest.builders };
  if (name === 'civic') return { ...base, civic: manifest.civic };
  if (name === 'pet') return { ...base, pet: manifest.pet };
  if (name === 'radio') return { ...base, radio: manifest.radio };
  if (name === 'walk') return { ...base, dailyWalk: manifest.dailyWalk };
  if (name === 'room-weather') return { ...base, roomWeather: manifest.roomWeather };
  return { ...base, surface: surface(manifest, 'nouns-drum-club') };
}

export function playJsonResponse(name: PlayJsonTwinName) {
  return new Response(JSON.stringify(playJsonTwin(name), null, 2), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
      'access-control-allow-origin': '*',
    },
  });
}
