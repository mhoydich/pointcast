// 36 meteorological watchpoints covering every latitude, coast, mountain snowband,
// rainforest, storm track, and ocean corridor so live rain, snow, clouds, and wind
// are always reachable somewhere on Earth right now.
export const FRONT_STATIONS = [
  { id: 'el-segundo', name: 'El Segundo', region: 'California', lat: 33.919, lon: -118.416, note: 'PointCast home shore & marine layer' },
  { id: 'forks', name: 'Olympic Peninsula', region: 'Washington', lat: 47.950, lon: -124.385, note: 'Pacific Northwest rain coast' },
  { id: 'rainier', name: 'Mount Rainier', region: 'Washington', lat: 46.853, lon: -121.760, note: 'Cascade alpine snowpack' },
  { id: 'tahoe', name: 'Lake Tahoe', region: 'Sierra Nevada', lat: 39.097, lon: -120.032, note: 'High Sierra winter storms' },
  { id: 'anchorage', name: 'Anchorage', region: 'Alaska', lat: 61.218, lon: -149.900, note: 'Gulf of Alaska storm track' },
  { id: 'fairbanks', name: 'Fairbanks', region: 'Interior Alaska', lat: 64.838, lon: -147.716, note: 'Subarctic snow & aurora sky' },
  { id: 'honolulu', name: 'Honolulu', region: 'Hawaii', lat: 21.307, lon: -157.858, note: 'Pacific trade winds & passing showers' },
  { id: 'tahiti', name: 'Tahiti', region: 'South Pacific', lat: -17.651, lon: -149.426, note: 'Tropical South Pacific convergence' },
  { id: 'mexico-city', name: 'Mexico City', region: 'Mexico', lat: 19.433, lon: -99.133, note: 'High-valley afternoon thunderheads' },
  { id: 'new-orleans', name: 'New Orleans', region: 'Gulf Coast', lat: 29.951, lon: -90.071, note: 'Warm Gulf moisture corridor' },
  { id: 'chicago', name: 'Chicago', region: 'Lake Michigan', lat: 41.878, lon: -87.630, note: 'Great Lakes winds & fronts' },
  { id: 'mt-washington', name: 'Mount Washington', region: 'New Hampshire', lat: 44.271, lon: -71.303, note: 'Notorious alpine wind & rime summit' },
  { id: 'new-york', name: 'New York', region: 'Atlantic Coast', lat: 40.713, lon: -74.006, note: 'Nor’easter & coastal jet corridor' },
  { id: 'nuuk', name: 'Nuuk', region: 'Greenland', lat: 64.181, lon: -51.722, note: 'Labrador Sea polar air' },
  { id: 'reykjavik', name: 'Reykjavík', region: 'Iceland', lat: 64.147, lon: -21.943, note: 'Icelandic Low & North Atlantic gales' },
  { id: 'bergen', name: 'Bergen', region: 'Norway', lat: 60.391, lon: 5.322, note: 'Fjord rain capital of Europe' },
  { id: 'fort-william', name: 'Scottish Highlands', region: 'Scotland', lat: 56.820, lon: -5.105, note: 'Atlantic squalls over Ben Nevis' },
  { id: 'london', name: 'London', region: 'United Kingdom', lat: 51.507, lon: -0.128, note: 'Thames & Atlantic fronts' },
  { id: 'chamonix', name: 'Chamonix · Mont Blanc', region: 'French Alps', lat: 45.924, lon: 6.869, note: 'High Alpine snowfall & ridge wind' },
  { id: 'madrid', name: 'Madrid', region: 'Spain', lat: 40.417, lon: -3.704, note: 'Iberian plateau clear & frontal skies' },
  { id: 'tromso', name: 'Tromsø', region: 'Arctic Norway', lat: 69.649, lon: 18.955, note: 'Polar night snow & sea breeze' },
  { id: 'cairo', name: 'Cairo', region: 'Egypt', lat: 30.044, lon: 31.236, note: 'Nile Delta & Saharan dry air' },
  { id: 'nairobi', name: 'Nairobi', region: 'Kenya', lat: -1.292, lon: 36.822, note: 'East African highland rainbands' },
  { id: 'cape-town', name: 'Cape Town', region: 'South Africa', lat: -33.925, lon: 18.424, note: 'Tablecloth cloud & Cape Doctor wind' },
  { id: 'mumbai', name: 'Mumbai', region: 'India', lat: 19.076, lon: 72.878, note: 'Arabian Sea coastal breeze & monsoon' },
  { id: 'cherrapunji', name: 'Cherrapunji', region: 'Meghalaya, India', lat: 25.270, lon: 91.732, note: 'One of Earth’s wettest mountain ridges' },
  { id: 'singapore', name: 'Singapore', region: 'Equatorial Asia', lat: 1.352, lon: 103.820, note: 'Equatorial convective thunder & rain' },
  { id: 'taipei', name: 'Taipei', region: 'Taiwan', lat: 25.033, lon: 121.565, note: 'East China Sea moisture & mountains' },
  { id: 'tokyo', name: 'Tokyo', region: 'Japan', lat: 35.676, lon: 139.650, note: 'Tokyo Bay & Kuroshio currents' },
  { id: 'sapporo', name: 'Sapporo', region: 'Hokkaido, Japan', lat: 43.062, lon: 141.354, note: 'Sea-effect powder snow belt' },
  { id: 'yakutsk', name: 'Yakutsk', region: 'Siberia', lat: 62.035, lon: 129.675, note: 'Deep Siberian winter cold dome' },
  { id: 'sydney', name: 'Sydney', region: 'Australia', lat: -33.869, lon: 151.209, note: 'Tasman Sea onshore swells' },
  { id: 'milford-sound', name: 'Milford Sound', region: 'New Zealand', lat: -44.641, lon: 167.897, note: 'Fiordland waterfalls & Southern Ocean rain' },
  { id: 'manaus', name: 'Manaus · Amazon', region: 'Brazil', lat: -3.119, lon: -60.022, note: 'Amazon flying rivers & rain forest' },
  { id: 'quito', name: 'Quito · Andes', region: 'Ecuador', lat: -0.181, lon: -78.468, note: 'Equatorial cloud forest at 2,850 m' },
  { id: 'punta-arenas', name: 'Punta Arenas', region: 'Patagonia, Chile', lat: -53.164, lon: -70.917, note: 'Strait of Magellan Roaring Fifties' },
];

export function decodeWmo(code, rainMm = 0, snowfallCm = 0, cloudPct = 0) {
  const c = Number(code);
  if (c >= 95 && c <= 99) return { regime: 'storm', label: c >= 96 ? 'Thunderstorm with hail' : 'Thunderstorm', verb: 'Thundering' };
  if ((c >= 71 && c <= 77) || c === 85 || c === 86 || (Number(snowfallCm) > 0.01)) {
    const label = c === 75 || c === 86 ? 'Heavy snow' : c === 73 ? 'Snowfall' : c === 77 ? 'Snow grains' : 'Light snow';
    return { regime: 'snow', label, verb: 'Snowing' };
  }
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || (Number(rainMm) > 0.05)) {
    const label = c === 65 || c === 82 ? 'Heavy rain' : c === 63 || c === 81 ? 'Steady rain' : c >= 51 && c <= 57 ? 'Drizzle' : 'Rain showers';
    return { regime: 'rain', label, verb: 'Raining' };
  }
  if (c === 45 || c === 48) return { regime: 'fog', label: c === 48 ? 'Freezing fog' : 'Fog & mist', verb: 'In fog' };
  if (c === 3 || Number(cloudPct) >= 75) return { regime: 'cloud', label: 'Overcast clouds', verb: 'Under clouds' };
  if (c === 2 || Number(cloudPct) >= 35) return { regime: 'cloud', label: 'Partly cloudy', verb: 'Drifting clouds' };
  if (c === 1) return { regime: 'clear', label: 'Mainly clear', verb: 'Open sky' };
  return { regime: 'clear', label: 'Clear sky', verb: 'Clear air' };
}
