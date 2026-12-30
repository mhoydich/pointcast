// Verifiable seasonal phenology and local watershed stewardship links
// for Align's 14 global places (plus a grounded fallback for custom coordinates).
// Seasonal notes reflect general astronomical/ecological rhythms by month and hemisphere —
// never fabricated live sightings.

const WATERSHED_PROFILES = {
  'el-segundo': {
    watershed: 'Santa Monica Bay & Coastal Dune Shelf',
    seasons: {
      winter: 'Winter North Pacific swells reshape the sandbars while cooler water nourishes giant kelp forests offshore.',
      spring: 'Upwelling brings cold, nutrient-rich water into Santa Monica Bay and spring tides draw silver grunion to sandy beaches.',
      summer: 'Morning marine layer cools the coastal dunes where the endangered El Segundo blue butterfly depends on coast buckwheat.',
      autumn: 'Clear offshore breezes open wide horizon views toward Catalina while kelp beds settle after summer warmth.',
    },
    stewards: [
      { name: 'Heal the Bay', url: 'https://healthebay.org/' },
      { name: 'The Bay Foundation', url: 'https://www.santamonicabay.org/' },
    ],
  },
  chaco: {
    watershed: 'Chaco Wash · San Juan & Colorado River Basin',
    seasons: {
      winter: 'Crisp high-desert air holds sharp winter solstice shadows across sandstone canyon walls and dormant sage.',
      spring: 'Snowmelt from distant San Juan peaks feeds the basin while desert winds carry pollen across the mesa.',
      summer: 'Late-summer monsoon thunderheads build over the plateau, turning dry arroyos briefly into living creeks.',
      autumn: 'Cool nights and clear high-altitude skies return as piñon pines and rabbitbrush mark the equinox turn.',
    },
    stewards: [
      { name: 'Western Resource Advocates', url: 'https://westernresourceadvocates.org/' },
      { name: 'Chaco Culture National Historical Park', url: 'https://www.nps.gov/chcu/' },
    ],
  },
  'santa-fe': {
    watershed: 'Santa Fe River & Upper Rio Grande',
    seasons: {
      winter: 'Snowpack accumulates high in the Sangre de Cristo Mountains — the frozen reservoir that sustains next spring’s watershed.',
      spring: 'High-country snowmelt releases down the Santa Fe River corridor as cottonwoods leaf out along the acequias.',
      summer: 'Afternoon convective storms sweep the mesas, bringing brief desert rain and cedar-scented air.',
      autumn: 'Aspen groves turn gold across the mountain slopes as daylight shortens toward the winter standstill.',
    },
    stewards: [
      { name: 'Santa Fe Watershed Association', url: 'https://www.santafewatershed.org/' },
    ],
  },
  aswan: {
    watershed: 'Upper Nile Granite Cataract & Desert Valley',
    seasons: {
      winter: 'Mild dry desert skies and steady north winds frame the river where ancient surveyors watched the winter solstice sun.',
      spring: 'Warm khamsin winds sweep across the desert margins as the sun climbs steeply toward the Tropic of Cancer.',
      summer: 'Near the northern tropic, midday sun stands nearly overhead while monsoon rains swell the Blue Nile far upstream in Ethiopia.',
      autumn: 'High seasonal flow carries river life north through Nubian sandstone and palms as temperatures soften.',
    },
    stewards: [
      { name: 'Nile Basin Initiative', url: 'https://nilebasin.org/' },
    ],
  },
  cairo: {
    watershed: 'Lower Nile & Mediterranean Delta',
    seasons: {
      winter: 'Cool river mist rises at dawn over delta fields fed by a river that has already traveled over 6,000 kilometers north.',
      spring: 'Migratory birds cross the Nile flyway between Africa and Eurasia as daylight lengthens quickly.',
      summer: 'Long dry days hold clear sunsets over the western desert escarpment while the river moderates valley heat.',
      autumn: 'Equinox balance settles across the delta where fresh river water meets the Mediterranean Sea.',
    },
    stewards: [
      { name: 'Nile Basin Initiative', url: 'https://nilebasin.org/' },
    ],
  },
  cusco: {
    watershed: 'Sacred Valley (Urubamba) · Amazon Headwaters',
    seasons: {
      winter: 'Clear dry Andean skies (June–August) reveal bright stars and crisp solstice sunrises over glaciated peaks.',
      spring: 'Early rains begin softening high-altitude terraces as meltwater descends toward the Urubamba and Amazon.',
      summer: 'Wet-season clouds (December–February) wrap the cordillera, recharging glaciers and cloud-forest springs.',
      autumn: 'Harvest light clears the valley as rain eases and snowlines gleam on Ausangate and Veronica.',
    },
    stewards: [
      { name: 'Amazon Conservation', url: 'https://www.amazonconservation.org/' },
    ],
  },
  kyoto: {
    watershed: 'Kamo River & Lake Biwa Basin',
    seasons: {
      winter: 'Cold mountain air settles in the Yamashiro ring of hills while cedar slopes hold quiet winter rain and snow.',
      spring: 'Mountain runoff fills the Kamo River as cherry and plum blossoms trace the warming weeks past the vernal equinox.',
      summer: 'Early-summer tsuyu rains feed moss gardens and watershed reservoirs before cicadas sound through humid twilight.',
      autumn: 'Crisp mountain air turns maple canopies scarlet above rivers flowing south toward Osaka Bay.',
    },
    stewards: [
      { name: 'WWF Japan', url: 'https://www.wwf.or.jp/' },
    ],
  },
  reykjavik: {
    watershed: 'Faxaflói Bay & Geothermal North Atlantic',
    seasons: {
      winter: 'Low skimming daylight lasts barely four hours while sub-arctic night opens wide skies above basalt coasts.',
      spring: 'Daylight expands by minutes each day as seabirds return to North Atlantic cliffs and meltwater feeds glacial rivers.',
      summer: 'Near the solstice, the sun brushes the northern horizon and twilight lingers through midnight.',
      autumn: 'Fast-returning darkness brings crisp sea wind and the first aurora season over Faxaflói Bay.',
    },
    stewards: [
      { name: 'Landvernd (Icelandic Environment Association)', url: 'https://landvernd.is/' },
    ],
  },
  nairobi: {
    watershed: 'Nairobi–Athi Basin & Karura Upland Catchment',
    seasons: {
      winter: 'Near the equator, day and night stay closely balanced while warm dry highland mornings bring wide rift-valley light.',
      spring: 'The long rains (March–May) nourish upland forests, volcanic soils, and seasonal streams descending toward the Indian Ocean.',
      summer: 'Cool overcast highland skies settle gently across the plateau between the two equatorial rain seasons.',
      autumn: 'Short rains (October–December) renew savannah grass and urban forest canopies around Karura.',
    },
    stewards: [
      { name: 'The Green Belt Movement', url: 'https://www.greenbeltmovement.org/' },
    ],
  },
  honolulu: {
    watershed: 'Koʻolau Ahupuaʻa · Mountain-to-Reef Catchment',
    seasons: {
      winter: 'North Pacific storms send long-period swells and humpback whales to Hawaiian waters while trade showers mist the ridges.',
      spring: 'Steady northeast trade winds lift ocean moisture up the Koʻolau cliffs, refilling volcanic aquifers below.',
      summer: 'South swells roll toward Oʻahu’s leeward reefs while the noon sun passes almost directly overhead.',
      autumn: 'Warm ocean water and gentle trade winds ease the island toward winter’s swell shift.',
    },
    stewards: [
      { name: 'Surfrider Foundation Oʻahu', url: 'https://oahu.surfrider.org/' },
    ],
  },
  sydney: {
    watershed: 'Sydney Harbour · Hawkesbury & Tasman Coast',
    seasons: {
      winter: 'Cool clear southern winters (June–August) trace northward-humpback migrations past sandstone headlands.',
      spring: 'Warming breezes wake coastal banksia and harbor kelp beds as days lengthen past the September equinox.',
      summer: 'Long southern summer days (December–February) bring afternoon sea breezes across Tasman surf and eucalyptus ridges.',
      autumn: 'Warm water lingers into golden autumn evenings while southern ocean swells build offshore.',
    },
    stewards: [
      { name: 'Australian Marine Conservation Society', url: 'https://www.marineconservation.org.au/' },
    ],
  },
  'new-york': {
    watershed: 'Hudson River Estuary & New York Bight',
    seasons: {
      winter: 'Brisk tidal currents push both north and south past Manhattan — the Mahicantuck, "the river that flows two ways."',
      spring: 'Shad and striped bass run upriver while Atlantic flyway warblers rest in city parks and coastal marshes.',
      summer: 'Warm estuarine tides support restored oyster reefs filtering harbor water beneath tall summer light.',
      autumn: 'Crisp northwest air clears the harbor horizon as hawks and monarchs ride coastal thermals south.',
    },
    stewards: [
      { name: 'Riverkeeper', url: 'https://www.riverkeeper.org/' },
    ],
  },
  london: {
    watershed: 'Tidal Thames Estuary & Chalk-Stream Tributaries',
    seasons: {
      winter: 'Twice-daily tides rise and fall up to seven meters along the foreshore under brief northern winter light.',
      spring: 'Chalk-fed tributaries swell with winter rain as swifts and wildflowers return along riverbanks.',
      summer: 'Long northern evenings stretch civil twilight past 10 PM while the tidal estuary breathes in from the North Sea.',
      autumn: 'Equinox mists settle over the Thames basin as leaves feed woodland soils upstream.',
    },
    stewards: [
      { name: 'Thames21', url: 'https://www.thames21.org.uk/' },
    ],
  },
  'cape-town': {
    watershed: 'Table Mountain Fynbos & Benguela Kelp Sea',
    seasons: {
      winter: 'Cold Atlantic fronts (June–August) bring life-giving winter rain to fynbos slopes and city mountain reservoirs.',
      spring: 'Wildflowers open across the Cape Floristic Kingdom while cold upwelling sustains dense offshore kelp forests.',
      summer: 'Strong southeasterly winds sweep Table Mountain’s cloud cloth while long southern light shines over Table Bay.',
      autumn: 'Calm clear days bridge summer wind and winter rain along the meeting ground of two oceans.',
    },
    stewards: [
      { name: 'Sea Change Project', url: 'https://seachangeproject.com/' },
    ],
  },
};

function meteorologicalSeason(lat, date = new Date()) {
  const m = (date instanceof Date ? date : new Date(date)).getUTCMonth(); // 0..11
  const north = lat >= 0;
  if (m === 11 || m <= 1) return north ? 'winter' : 'summer';
  if (m >= 2 && m <= 4) return north ? 'spring' : 'autumn';
  if (m >= 5 && m <= 7) return north ? 'summer' : 'winter';
  return north ? 'autumn' : 'spring';
}

export function watershedEcology(placeId, lat, waterName = 'your local watershed', date = new Date()) {
  const season = meteorologicalSeason(lat, date);
  const profile = WATERSHED_PROFILES[placeId];
  if (profile) {
    return {
      watershed: profile.watershed,
      seasonLabel: season[0].toUpperCase() + season.slice(1),
      note: profile.seasons[season],
      stewards: profile.stewards,
    };
  }
  const generic = {
    winter: `Short daylight and cool air invite patience while snowpack or winter rain quietly recharges ${waterName}.`,
    spring: `Lengthening light warms the soil and accelerates runoff through ${waterName} toward the sea.`,
    summer: `High solar arcs drive evaporation, cloud convection, and peak living growth across ${waterName}.`,
    autumn: `Shifting sunset horizons and cooler nights return fallen leaves and nutrients back into ${waterName}.`,
  };
  return {
    watershed: waterName,
    seasonLabel: season[0].toUpperCase() + season.slice(1),
    note: generic[season],
    stewards: [
      { name: 'Global Water Partnership', url: 'https://www.gwp.org/' },
    ],
  };
}
