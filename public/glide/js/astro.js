/**
 * Astronomical calculations & California coastal gouache sky palettes
 * for El Segundo, CA (33.92° N, 118.42° W).
 *
 * World coordinate convention (Three.js right-handed):
 *   +X = East, +Y = Up, -Z = North, +Z = South
 */

export const EL_SEGUNDO_LAT = 33.92;
export const EL_SEGUNDO_LON = -118.42;

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const TWO_PI = Math.PI * 2;
const J2000_JD = 2451545.0;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function normalizeRad(rad) {
  const r = rad % TWO_PI;
  return r < 0 ? r + TWO_PI : r;
}

function normalizeDeg(deg) {
  const d = deg % 360;
  return d < 0 ? d + 360 : d;
}

function toJulianDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function altAzToDirection(altitude, azimuth) {
  const cosAlt = Math.cos(altitude);
  return [
    cosAlt * Math.sin(azimuth),   // +X = East
    Math.sin(altitude),           // +Y = Up
    -cosAlt * Math.cos(azimuth),  // -Z = North, +Z = South
  ];
}

function equatorialToHorizontal(raRad, decRad, lstRad, latRad) {
  const ha = lstRad - raRad;
  const sinLat = Math.sin(latRad);
  const cosLat = Math.cos(latRad);
  const sinDec = Math.sin(decRad);
  const cosDec = Math.cos(decRad);
  const cosHa = Math.cos(ha);
  const sinHa = Math.sin(ha);

  const sinAlt = clamp(sinLat * sinDec + cosLat * cosDec * cosHa, -1, 1);
  const altitude = Math.asin(sinAlt);

  // Azimuth clockwise from North (0 = N, pi/2 = E, pi = S, 3pi/2 = W)
  const east = -sinHa * cosDec;
  const north = sinDec * cosLat - cosDec * sinLat * cosHa;
  const azimuth = normalizeRad(Math.atan2(east, north));

  return { altitude, azimuth };
}

function getObliquityRad(T) {
  const eps0Deg =
    23 +
    (26 +
      (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) /
      60;
  const omega = (125.04 - 1934.136 * T) * DEG2RAD;
  return (eps0Deg + 0.00256 * Math.cos(omega)) * DEG2RAD;
}

function getSolarEquatorial(jd) {
  const d = jd - J2000_JD;
  const T = d / 36525.0;

  const L0 = normalizeDeg(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M =
    normalizeDeg(357.52911 + 35999.05029 * T - 0.0001537 * T * T) * DEG2RAD;

  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
    0.000289 * Math.sin(3 * M);

  const sunLon = L0 + C;
  const omega = (125.04 - 1934.136 * T) * DEG2RAD;
  const lambda = normalizeRad((sunLon - 0.00569 - 0.00478 * Math.sin(omega)) * DEG2RAD);
  const eps = getObliquityRad(T);

  const ra = normalizeRad(
    Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda))
  );
  const dec = Math.asin(clamp(Math.sin(eps) * Math.sin(lambda), -1, 1));

  return { ra, dec, lambda, eps, T, d };
}

/**
 * Local Mean Sidereal Time in radians [0, 2π).
 */
export function getLocalSiderealTime(date, lon = EL_SEGUNDO_LON) {
  const jd = toJulianDate(date);
  const d = jd - J2000_JD;
  const T = d / 36525.0;
  const gmstDeg =
    280.46061837 +
    360.98564736629 * d +
    0.000387933 * T * T -
    (T * T * T) / 38710000.0;
  return normalizeRad((gmstDeg + lon) * DEG2RAD);
}

/**
 * Exact solar position for a UTC Date at (lat, lon).
 * Returns { altitude, azimuth, altitudeDeg, azimuthDeg, direction: [x, y, z] }.
 */
export function getSunPosition(date, lat = EL_SEGUNDO_LAT, lon = EL_SEGUNDO_LON) {
  const jd = toJulianDate(date);
  const { ra, dec } = getSolarEquatorial(jd);
  const lst = getLocalSiderealTime(date, lon);
  const { altitude, azimuth } = equatorialToHorizontal(ra, dec, lst, lat * DEG2RAD);

  return {
    altitude,
    azimuth,
    altitudeDeg: altitude * RAD2DEG,
    azimuthDeg: azimuth * RAD2DEG,
    direction: altAzToDirection(altitude, azimuth),
  };
}

/**
 * Meeus low-precision lunar position & phase illumination.
 * Returns { altitude, azimuth, altitudeDeg, azimuthDeg, direction: [x, y, z], phase, fraction, waxing }.
 */
export function getMoonPosition(date, lat = EL_SEGUNDO_LAT, lon = EL_SEGUNDO_LON) {
  const jd = toJulianDate(date);
  const sun = getSolarEquatorial(jd);
  const d = sun.d;

  const L = normalizeDeg(218.316 + 13.176396 * d) * DEG2RAD;
  const M = normalizeDeg(134.963 + 13.064993 * d) * DEG2RAD;
  const F = normalizeDeg(93.272 + 13.22935 * d) * DEG2RAD;
  const Ms = normalizeDeg(357.529 + 0.98560028 * d) * DEG2RAD;
  const D = normalizeDeg(297.85 + 12.190749 * d) * DEG2RAD;

  // Geocentric ecliptic longitude & latitude (Meeus Ch. 47 leading terms)
  const lonRad = normalizeRad(
    L +
      (6.289 * Math.sin(M) +
        1.274 * Math.sin(2 * D - M) +
        0.658 * Math.sin(2 * D) +
        0.214 * Math.sin(2 * M) -
        0.186 * Math.sin(Ms) -
        0.114 * Math.sin(2 * F)) *
        DEG2RAD
  );

  const latRadEcl =
    (5.128 * Math.sin(F) +
      0.281 * Math.sin(M + F) +
      0.278 * Math.sin(M - F) +
      0.173 * Math.sin(2 * D - F)) *
    DEG2RAD;

  const distKm = 385001 - 20905 * Math.cos(M) - 3699 * Math.cos(2 * D - M);

  const eps = sun.eps;
  const sinLon = Math.sin(lonRad);
  const cosLon = Math.cos(lonRad);
  const sinLat = Math.sin(latRadEcl);
  const cosLat = Math.cos(latRadEcl);

  const ra = normalizeRad(
    Math.atan2(sinLon * Math.cos(eps) - Math.tan(latRadEcl) * Math.sin(eps), cosLon)
  );
  const dec = Math.asin(
    clamp(sinLat * Math.cos(eps) + cosLat * Math.sin(eps) * sinLon, -1, 1)
  );

  const lst = getLocalSiderealTime(date, lon);
  const horiz = equatorialToHorizontal(ra, dec, lst, lat * DEG2RAD);

  // Topocentric horizontal parallax correction
  const horParallax = Math.asin(6378.14 / distKm);
  const altitude = horiz.altitude - horParallax * Math.cos(horiz.altitude);
  const azimuth = horiz.azimuth;

  // Geocentric elongation & illuminated fraction
  const cosPhi = clamp(
    Math.sin(sun.dec) * Math.sin(dec) +
      Math.cos(sun.dec) * Math.cos(dec) * Math.cos(sun.ra - ra),
    -1,
    1
  );
  const phi = Math.acos(cosPhi);
  const sunDistKm = 149598000;
  const inc = Math.atan2(sunDistKm * Math.sin(phi), distKm - sunDistKm * Math.cos(phi));
  const fraction = (1 + Math.cos(inc)) * 0.5;

  const phaseAngle = normalizeRad(lonRad - sun.lambda);
  const phase = phaseAngle / TWO_PI; // 0 = new, 0.25 = 1Q, 0.5 = full, 0.75 = 3Q
  const waxing = phase < 0.5;

  return {
    altitude,
    azimuth,
    altitudeDeg: altitude * RAD2DEG,
    azimuthDeg: azimuth * RAD2DEG,
    direction: altAzToDirection(altitude, azimuth),
    phase,
    fraction,
    waxing,
  };
}

/**
 * Binary search for exact UTC Date when the sun's center crosses altitude = 0°
 * in the evening on the local Pacific calendar date of `date`.
 */
export function getSunsetUtc(date, lat = EL_SEGUNDO_LAT, lon = EL_SEGUNDO_LON) {
  let year;
  let month;
  let day;

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    year = Number(parts.find((p) => p.type === 'year').value);
    month = Number(parts.find((p) => p.type === 'month').value);
    day = Number(parts.find((p) => p.type === 'day').value);
  } catch {
    const approxLocal = new Date(date.getTime() + (lon / 15) * 3600000);
    year = approxLocal.getUTCFullYear();
    month = approxLocal.getUTCMonth() + 1;
    day = approxLocal.getUTCDate();
  }

  // Approximate local solar noon in UTC on that local calendar date
  const approxNoonUtcMs =
    Date.UTC(year, month - 1, day, 12, 0, 0) - (lon / 15) * 3600000;

  // Find actual solar noon within +/- 2 hours in 10-minute steps
  let peakMs = approxNoonUtcMs;
  let peakAlt = -Infinity;
  const stepMs = 10 * 60 * 1000;
  for (let ms = approxNoonUtcMs - 2 * 3600000; ms <= approxNoonUtcMs + 2 * 3600000; ms += stepMs) {
    const alt = getSunPosition(new Date(ms), lat, lon).altitude;
    if (alt > peakAlt) {
      peakAlt = alt;
      peakMs = ms;
    }
  }

  // Scan forward from solar noon to bracket the downward 0° crossing
  let lo = peakMs;
  let hi = peakMs;
  let prevAlt = peakAlt;
  let found = false;

  for (let offset = stepMs; offset <= 12 * 3600000; offset += stepMs) {
    const t = peakMs + offset;
    const alt = getSunPosition(new Date(t), lat, lon).altitude;
    if (prevAlt >= 0 && alt < 0) {
      lo = t - stepMs;
      hi = t;
      found = true;
      break;
    }
    prevAlt = alt;
  }

  if (!found) {
    return new Date(peakMs + 6 * 3600000);
  }

  // Binary search to < 1 millisecond accuracy
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) * 0.5;
    const alt = getSunPosition(new Date(mid), lat, lon).altitude;
    if (alt >= 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return new Date(Math.round((lo + hi) * 0.5));
}

// ---------------------------------------------------------------------------
// Bright Star Catalog (~165 J2000 stars: [RA_hours, Dec_deg, mag, B-V])
// Includes major constellations visible over Santa Monica Bay (33.92° N)
// ---------------------------------------------------------------------------
const STAR_CATALOG = [
  // Brightest navigational & landmark stars
  [6.7525, -16.7161, -1.46, 0.00],  // Sirius (α CMa)
  [6.3992, -52.6957, -0.74, 0.15],  // Canopus (α Car)
  [14.2610, 19.1824, -0.05, 1.23],  // Arcturus (α Boo)
  [18.6156, 38.7837, 0.03, 0.00],   // Vega (α Lyr)
  [5.2782, 45.9980, 0.08, 0.80],    // Capella (α Aur)
  [5.2423, -8.2016, 0.13, -0.03],   // Rigel (β Ori)
  [7.6550, 5.2250, 0.34, 0.42],     // Procyon (α CMi)
  [5.9195, 7.4071, 0.50, 1.85],     // Betelgeuse (α Ori)
  [19.8464, 8.8683, 0.76, 0.22],    // Altair (α Aql)
  [4.5987, 16.5093, 0.86, 1.54],    // Aldebaran (α Tau)
  [16.4901, -26.4320, 0.96, 1.83],  // Antares (α Sco)
  [13.4199, -11.1613, 0.97, -0.23], // Spica (α Vir)
  [7.7553, 28.0262, 1.14, 1.00],    // Pollux (β Gem)
  [22.9608, -29.6222, 1.16, 0.09],  // Fomalhaut (α PsA)
  [20.6905, 45.2803, 1.25, 0.09],   // Deneb (α Cyg)
  [10.1395, 11.9672, 1.35, -0.11],  // Regulus (α Leo)
  [6.9771, -28.9721, 1.50, -0.21],  // Adhara (ε CMa)
  [7.5767, 31.8883, 1.58, 0.03],    // Castor (α Gem)
  [17.5601, -37.1038, 1.62, -0.22], // Shaula (λ Sco)
  [5.4189, 6.3497, 1.64, -0.22],    // Bellatrix (γ Ori)
  [5.4382, 28.6074, 1.65, -0.13],   // Elnath (β Tau)
  [5.6036, -1.2019, 1.69, -0.18],   // Alnilam (ε Ori)
  [22.1372, -46.9610, 1.74, -0.13], // Alnair (α Gru)
  [12.9005, 55.9598, 1.77, -0.02],  // Alioth (ε UMa)
  [5.6793, -1.9426, 1.77, -0.21],   // Alnitak (ζ Ori)
  [11.0621, 61.7510, 1.79, 1.07],   // Dubhe (α UMa)
  [3.4054, 49.8612, 1.79, 0.48],    // Mirfak (α Per)
  [7.1399, -26.3932, 1.83, 0.67],   // Wezen (δ CMa)
  [18.4029, -34.3846, 1.85, -0.03], // Kaus Australis (ε Sgr)
  [13.7923, 49.3133, 1.86, -0.19],  // Alkaid (η UMa)
  [17.6220, -42.9978, 1.87, 0.40],  // Sargas (θ Sco)
  [5.9921, 44.9474, 1.90, 0.03],    // Menkalinan (β Aur)
  [6.6285, 16.3993, 1.93, 0.00],    // Alhena (γ Gem)
  [2.5303, 89.2641, 1.98, 0.60],    // Polaris (α UMi)
  [6.3783, -17.9559, 1.98, -0.23],  // Mirzam (β CMa)
  [9.4598, -8.6586, 1.98, 1.44],    // Alphard (α Hya)
  [2.1196, 23.4624, 2.00, 1.15],    // Hamal (α Ari)
  [10.3329, 19.8415, 2.01, 1.15],   // Algieba (γ Leo)
  [0.7265, -17.9866, 2.04, 1.02],   // Diphda (β Cet)
  [18.9211, -26.2967, 2.05, -0.22], // Nunki (σ Sgr)
  [1.1622, 35.6206, 2.06, 1.58],    // Mirach (β And)
  [0.1398, 29.0904, 2.06, -0.11],   // Alpheratz (α And)
  [5.7959, -9.6696, 2.06, -0.17],   // Saiph (κ Ori)
  [14.8451, 74.1555, 2.08, 1.47],   // Kochab (β UMi)
  [17.5822, 12.5600, 2.08, 0.15],   // Rasalhague (α Oph)
  [3.1361, 40.9556, 2.12, -0.05],   // Algol (β Per)
  [2.0650, 42.3297, 2.10, 1.37],    // Almach (γ And)
  [11.8177, 14.5721, 2.14, 0.09],   // Denebola (β Leo)
  [0.6751, 56.5373, 2.23, 1.17],    // Schedar (α Cas)
  [5.5334, -0.2991, 2.23, -0.22],   // Mintaka (δ Ori)
  [15.5781, 26.7147, 2.23, -0.02],  // Alphecca (α CrB)
  [17.9434, 51.4889, 2.23, 1.52],   // Eltanin (γ Dra)
  [20.3705, 40.2567, 2.23, 0.68],   // Sadr (γ Cyg)
  [13.3988, 54.9254, 2.23, 0.02],   // Mizar (ζ UMa)
  [0.1529, 59.1498, 2.27, 0.34],    // Caph (β Cas)
  [16.0056, -22.6217, 2.29, -0.12], // Dschubba (δ Sco)
  [16.8361, -34.2932, 2.29, 1.15],  // Larawag (ε Sco)
  [11.0307, 56.3824, 2.37, -0.02],  // Merak (β UMa)
  [21.7364, 9.8750, 2.39, 1.52],    // Enif (ε Peg)
  [14.7498, 27.0742, 2.37, 0.97],   // Izar (ε Boo)
  [0.9451, 60.7167, 2.47, -0.15],   // Gamma Cas (γ Cas)
  [23.0629, 28.0828, 2.42, 1.67],   // Scheat (β Peg)
  [17.1730, -15.7249, 2.43, 0.06],  // Sabik (η Oph)
  [11.8972, 53.6948, 2.44, 0.00],   // Phecda (γ UMa)
  [21.3096, 62.5856, 2.45, 0.22],   // Alderamin (α Cep)
  [23.0793, 15.2053, 2.49, -0.04],  // Markab (α Peg)
  [20.7702, 33.9703, 2.48, 1.03],   // Gienah Cyg (ε Cyg)
  [16.6054, -10.5671, 2.56, -0.02], // Zeta Oph (ζ Oph)
  [11.2351, 20.5237, 2.56, 0.12],   // Zosma (δ Leo)
  [5.5455, -17.8223, 2.58, 0.21],   // Arneb (α Lep)
  [16.0906, -19.8055, 2.62, -0.07], // Acrab (β Sco)
  [15.2833, -9.3829, 2.61, -0.11],  // Zubeneschamali (β Lib)
  [3.0380, 4.0897, 2.54, 1.64],     // Menkar (α Cet)
  [12.2635, -17.5419, 2.59, -0.11], // Gienah Crv (γ Crv)
  [19.0435, -29.8801, 2.60, 0.08],  // Ascella (ζ Sgr)
  [1.4303, 60.2353, 2.68, 0.13],    // Ruchbah (δ Cas)
  [13.9114, 18.3977, 2.68, 0.58],   // Muphrid (η Boo)
  [1.9107, 20.8080, 2.64, 0.13],    // Sheratan (β Ari)
  [5.9951, 37.2126, 2.65, -0.08],   // Mahasim (θ Aur)
  [16.5037, 21.4896, 2.77, 0.94],   // Kornephoros (β Her)
  [14.8480, -16.0418, 2.75, 0.15],  // Zubenelgenubi (α Lib)
  [19.7710, 10.6133, 2.72, 1.52],   // Tarazed (γ Aql)
  [17.7246, 4.5673, 2.77, 1.16],    // Cebalrai (β Oph)
  [15.7378, 6.4256, 2.63, 1.17],    // Unukalhai (α Ser)
  [13.0363, 10.9591, 2.83, 0.94],   // Vindemiatrix (ε Vir)
  [12.6943, -1.4494, 2.74, 0.36],   // Porrima (γ Vir)
  [18.4665, -25.4217, 2.81, 1.04],  // Kaus Borealis (λ Sgr)
  [18.3499, -29.8281, 2.70, 1.38],  // Kaus Media (δ Sgr)
  [5.1308, -5.0864, 2.79, 0.13],    // Cursa (β Eri)
  [16.6881, 31.6027, 2.81, 0.65],   // Zeta Her (ζ Her)
  [0.2206, 15.1836, 2.83, -0.23],   // Algenib (γ Peg)
  [17.5072, 52.3014, 2.79, 0.98],   // Rastaban (β Dra)
  [17.8175, -37.0434, 2.70, -0.20], // Lesath (υ Sco)
  [16.3997, -3.6943, 2.74, 1.58],   // Yed Prior (δ Oph)
  [5.6615, -34.0741, 2.65, -0.12],  // Phact (α Col)
  [3.7914, 24.1051, 2.87, -0.09],   // Alcyone (η Tau - Pleiades)
  [19.5120, 27.9597, 2.90, 1.13],   // Albireo (β Cyg)
  [19.0902, 13.8635, 2.99, 0.01],   // Okab (ζ Aql)
  [16.3999, 61.5142, 2.74, 0.91],   // Athebyne (η Dra)
  [21.5262, -5.5712, 2.90, 0.83],   // Sadalsuud (β Aqr)
  [22.0964, -0.3199, 2.95, 0.98],   // Sadalmelik (α Aqr)
  [21.7842, -16.1273, 2.85, 0.29],  // Deneb Algedi (δ Cap)
  [12.5734, -23.3968, 2.65, 0.89],  // Kraz (β Crv)
  [12.4978, -16.5154, 2.94, -0.05], // Algorab (δ Crv)
  [3.9644, 31.8836, 2.85, 0.12],    // Atik / Zeta Per (ζ Per)
  [3.9029, 40.0102, 2.89, -0.18],   // Epsilon Per (ε Per)
  [4.9499, 33.1661, 2.69, 1.53],    // Hassaleh (ι Aur)
  [6.3826, 22.5136, 2.87, 1.64],    // Tejat (μ Gem)
  [7.0684, 20.5703, 2.98, 1.40],    // Mebsuta (ε Gem)
  [5.4709, -20.7594, 2.84, 0.82],   // Nihal (β Lep)
  [6.4619, 17.9089, 2.97, 0.00],    // Alzirr/Propus neighbor (η Gem / γ)
  [5.0329, 43.8233, 2.99, 0.54],    // Almaaz (ε Aur)
  [15.3455, 71.8340, 3.05, 0.05],   // Pherkad (γ UMi)
  [14.5348, 38.3083, 3.03, 0.19],   // Seginus (γ Boo)
  [17.2441, 14.3903, 3.06, 1.44],   // Rasalgethi (α Her)
  [22.6911, 30.2213, 2.94, 0.86],   // Matar (η Peg)
  [22.8336, 24.6016, 3.49, 0.94],   // Homam/Mu Peg
  [19.7496, 45.1308, 2.87, -0.03],  // Fawaris (δ Cyg)
  [12.2571, 57.0326, 3.31, 0.08],   // Megrez (δ UMa)
  [10.2852, 42.9144, 3.05, 1.58],   // Tania Australis (μ UMa)
  [8.9869, 48.0418, 3.14, 0.19],    // Talitha (ι UMa)
  [11.1613, 44.4985, 3.01, 1.14],   // Psi UMa (ψ UMa)
  [10.8969, 34.2149, 3.83, 0.00],   // Praecipua (46 LMi)
  [11.2373, 15.4296, 3.33, 0.05],   // Chertan (θ Leo)
  [9.7642, 23.7743, 2.98, 0.80],    // Algenubi (ε Leo)
  [10.2783, 23.4173, 3.44, 0.31],   // Adhafera (ζ Leo)
  [10.1222, 16.7627, 3.52, -0.03],  // Eta Leo (η Leo)
  [1.8998, 63.6701, 3.38, -0.15],   // Segin (ε Cas)
  [1.6286, 48.6282, 3.57, 1.28],    // Upsilon Per / Phi Per
  [2.7190, 49.2285, 3.77, -0.04],   // Theta Per
  [1.8850, 29.5788, 3.41, 0.49],    // Mothallah (α Tri)
  [2.1591, 34.9873, 3.00, 0.14],    // Beta Tri (β Tri)
  [4.4770, 15.8709, 3.40, 0.18],    // Theta2 Tau (Hyades)
  [4.3299, 15.6276, 3.65, 0.99],    // Prima Hyadum (γ Tau)
  [4.4769, 19.1804, 3.53, 1.01],    // Ain (ε Tau)
  [3.7480, 24.1133, 3.70, -0.11],   // Electra (17 Tau - Pleiades)
  [3.8195, 24.0534, 3.62, -0.09],   // Atlas (27 Tau - Pleiades)
  [3.7637, 24.3678, 3.87, -0.07],   // Maia (20 Tau - Pleiades)
  [5.5855, 9.9342, 3.39, -0.18],    // Meissa (λ Ori)
  [5.5906, -5.9099, 2.77, -0.24],   // Hatysa (ι Ori)
  [4.8306, 6.9613, 3.19, 0.45],     // Tabit (π3 Ori)
  [5.3574, -2.3971, 3.35, -0.17],   // Eta Ori (η Ori)
  [7.3900, 21.9823, 3.53, 0.34],    // Wasat (δ Gem)
  [7.4525, 31.7848, 3.79, 1.18],    // Kappa Gem / Rho
  [7.3359, 16.5404, 3.58, 0.11],    // Lambda Gem
  [7.4015, -29.3031, 2.45, -0.08],  // Aludra (η CMa)
  [6.8331, -24.1842, 3.02, -0.19],  // Furud (ζ CMa)
  [6.3385, -30.0634, 3.02, -0.19],  // Zeta CMa
  [8.1260, -24.3043, 2.81, 0.46],   // Tureis (ρ Pup)
  [8.0597, -40.0032, 2.25, -0.27],  // Naos (ζ Pup)
  [7.4875, 8.2893, 2.90, -0.09],    // Gomeisa (β CMi)
  [8.7782, 6.4188, 3.11, 0.01],     // Minchir / Epsilon Hya
  [8.7209, 5.9456, 3.38, 0.68],     // Ashlesha (ε Hya)
  [10.8271, -16.1936, 3.11, 1.25],  // Alkes / Nu Hya
  [11.5500, -31.8576, 3.54, 1.12],  // Xi Hya
  [14.1066, -26.6824, 3.27, 1.12],  // Pi Hya
  [19.9219, 6.4068, 3.71, 0.86],    // Alshain (β Aql)
  [19.4246, 3.1148, 3.36, 0.32],    // Delta Aql (δ Aql)
  [19.0061, -4.8826, 3.43, -0.09],  // Lambda Aql (λ Aql)
  [18.8347, 33.3627, 3.52, 0.00],   // Sheliak (β Lyr)
  [18.9824, 32.6896, 3.24, -0.05],  // Sulafat (γ Lyr)
  [20.6606, 15.9121, 3.63, 0.44],   // Rotanev (β Del)
  [20.6259, 15.6951, 3.77, -0.06],  // Sualocin (α Del)
  [22.4870, 50.2825, 3.77, 0.01],   // Alpha Lac (α Lac)
  [23.6558, 77.6323, 3.21, 1.03],   // Errai (γ Cep)
  [21.4777, 70.5607, 3.23, -0.22],  // Alfirk (β Cep)
  [22.1815, 58.2013, 3.35, 1.57],   // Zeta Cep (ζ Cep)
  [11.5231, 69.3311, 3.82, -0.05],  // Giausar (λ Dra)
  [14.0732, 64.3758, 3.65, -0.05],  // Thuban (α Dra)
  [19.2089, 67.6615, 3.07, 1.00],   // Altais (δ Dra)
  [17.2506, 36.8092, 3.16, 1.44],   // Sarin / Pi Her (π Her)
  [16.7147, 38.9223, 3.50, 0.01],   // Eta Her (η Her)
  [17.9410, 29.2479, 3.71, 1.35],   // Theta Her / Xi Her
  [20.2940, -12.5082, 3.08, 0.79],  // Dabih (β Cap)
  [20.3016, -12.5448, 3.57, 1.07],  // Algedi (α2 Cap)
  [22.9107, -15.8208, 3.27, -0.06], // Skat (δ Aqr)
  [1.5247, 15.3458, 3.62, 1.37],    // Kullat Nunu (η Psc)
  [23.5993, 5.6263, 3.70, -0.10],   // Iota Psc / Gamma Psc
  [2.0339, 2.7637, 3.82, 0.03],     // Alrescha (α Psc)
  [3.9672, -13.5085, 2.95, 1.59],   // Zaurak (γ Eri)
  [3.5489, -9.4583, 3.73, 0.88],    // Ran (ε Eri)
  [4.1981, -6.8376, 4.04, -0.03],   // Beid (ο1 Eri)
  [13.5782, -0.5958, 3.38, 0.10],   // Heze (ζ Vir)
  [12.3320, -0.6668, 3.89, 0.05],   // Zaniah (η Vir)
  [11.8449, 1.7647, 3.61, 0.55],    // Zavijava (β Vir)
  [15.6572, 26.2974, 3.68, 0.28],   // Nusakan (β CrB)
  [16.1995, -19.4607, 3.92, -0.04], // Jabbah (ν Sco)
  [16.3531, -25.5928, 2.89, -0.13], // Alniyat (σ Sco)
  [16.5982, -28.2160, 2.82, -0.25], // Paikauhale (τ Sco)
  [17.7935, -39.0300, 2.99, 1.51],  // Girtab / κ Sco
];

/**
 * Convert B-V color index to a natural soft star hex color.
 */
function bvToHex(bv) {
  const t = clamp((bv + 0.3) / 2.2, 0, 1);
  // 5-stop blackbody-inspired palette (blue-white -> white -> cream -> gold -> amber)
  const stops = [
    [0.0, [176, 208, 255]],
    [0.2, [224, 236, 255]],
    [0.45, [252, 248, 238]],
    [0.72, [255, 224, 178]],
    [1.0, [255, 184, 132]],
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (t <= t1) {
      const f = (t - t0) / (t1 - t0);
      return rgbToHex(
        c0[0] + (c1[0] - c0[0]) * f,
        c0[1] + (c1[1] - c0[1]) * f,
        c0[2] + (c1[2] - c0[2]) * f
      );
    }
  }
  return '#ffb884';
}

/**
 * Returns visible catalog stars above the horizon (y > -0.02) in world coordinates.
 * Each item: { x, y, z, mag, color }.
 */
export function getStarDirections(date, lat = EL_SEGUNDO_LAT, lon = EL_SEGUNDO_LON) {
  const lst = getLocalSiderealTime(date, lon);
  const latRad = lat * DEG2RAD;
  const sinLat = Math.sin(latRad);
  const cosLat = Math.cos(latRad);
  const stars = [];

  for (let i = 0; i < STAR_CATALOG.length; i++) {
    const [raHours, decDeg, mag, bv] = STAR_CATALOG[i];
    const raRad = raHours * 15 * DEG2RAD;
    const decRad = decDeg * DEG2RAD;
    const ha = lst - raRad;
    const sinDec = Math.sin(decRad);
    const cosDec = Math.cos(decRad);
    const cosHa = Math.cos(ha);

    const y = clamp(sinLat * sinDec + cosLat * cosDec * cosHa, -1, 1);
    if (y <= -0.02) continue;

    const east = -Math.sin(ha) * cosDec;
    const north = sinDec * cosLat - cosDec * sinLat * cosHa;
    const az = Math.atan2(east, north);
    const cosAlt = Math.sqrt(Math.max(0, 1 - y * y));

    stars.push({
      x: cosAlt * Math.sin(az),
      y,
      z: -cosAlt * Math.cos(az),
      mag,
      color: bvToHex(bv),
    });
  }

  return stars;
}

// ---------------------------------------------------------------------------
// California Coastal Gouache Sky Palette
// ---------------------------------------------------------------------------

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r, g, b) {
  const rr = clamp(Math.round(r), 0, 255).toString(16).padStart(2, '0');
  const gg = clamp(Math.round(g), 0, 255).toString(16).padStart(2, '0');
  const bb = clamp(Math.round(b), 0, 255).toString(16).padStart(2, '0');
  return `#${rr}${gg}${bb}`;
}

function mixHex(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const f = clamp(t, 0, 1);
  return rgbToHex(
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f
  );
}

function lerp(a, b, t) {
  return a + (b - a) * clamp(t, 0, 1);
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

const PALETTE_STOPS = [
  {
    alt: -18,
    zenithColor: '#060a17',
    midSkyColor: '#0c1428',
    horizonColor: '#17233b',
    sunGlowColor: '#1f2b45',
    sunLightColor: '#6d84b3',
    sunIntensity: 0.08,
    ambientSkyColor: '#1b2847',
    ambientGroundColor: '#111420',
    fogColor: '#141e33',
    baseFog: 0.00018,
    waterDeepColor: '#060d1c',
    waterShallowColor: '#101d32',
    starVisibility: 1.0,
    cityLightIntensity: 1.0,
  },
  {
    alt: -12,
    zenithColor: '#080e20',
    midSkyColor: '#131d39',
    horizonColor: '#25314f',
    sunGlowColor: '#3a3959',
    sunLightColor: '#7b8cb8',
    sunIntensity: 0.12,
    ambientSkyColor: '#233154',
    ambientGroundColor: '#151826',
    fogColor: '#1f2944',
    baseFog: 0.00019,
    waterDeepColor: '#081124',
    waterShallowColor: '#14233b',
    starVisibility: 0.92,
    cityLightIntensity: 0.98,
  },
  {
    alt: -6,
    zenithColor: '#0d1630',
    midSkyColor: '#273158',
    horizonColor: '#624b6c',
    sunGlowColor: '#8d5b6e',
    sunLightColor: '#c98884',
    sunIntensity: 0.24,
    ambientSkyColor: '#3d4570',
    ambientGroundColor: '#221f2e',
    fogColor: '#4c3f5e',
    baseFog: 0.00020,
    waterDeepColor: '#0b162d',
    waterShallowColor: '#202d48',
    starVisibility: 0.62,
    cityLightIntensity: 0.88,
  },
  {
    alt: -3,
    zenithColor: '#162044',
    midSkyColor: '#62456e',
    horizonColor: '#cb716c',
    sunGlowColor: '#e2856c',
    sunLightColor: '#eb9774',
    sunIntensity: 0.42,
    ambientSkyColor: '#6d577c',
    ambientGroundColor: '#362b34',
    fogColor: '#9c626d',
    baseFog: 0.00021,
    waterDeepColor: '#0f1e38',
    waterShallowColor: '#363f5b',
    starVisibility: 0.28,
    cityLightIntensity: 0.70,
  },
  {
    alt: -0.5,
    zenithColor: '#20325a',
    midSkyColor: '#a3617c',
    horizonColor: '#ef8662',
    sunGlowColor: '#fca671',
    sunLightColor: '#ffad76',
    sunIntensity: 0.88,
    ambientSkyColor: '#9d768d',
    ambientGroundColor: '#4c3a39',
    fogColor: '#d98874',
    baseFog: 0.00022,
    waterDeepColor: '#142946',
    waterShallowColor: '#525c73',
    starVisibility: 0.06,
    cityLightIntensity: 0.45,
  },
  {
    alt: 2.5,
    zenithColor: '#2d4b75',
    midSkyColor: '#b78191',
    horizonColor: '#f6a777',
    sunGlowColor: '#ffd18d',
    sunLightColor: '#ffc889',
    sunIntensity: 1.42,
    ambientSkyColor: '#b999a0',
    ambientGroundColor: '#5c4b42',
    fogColor: '#e9ad8c',
    baseFog: 0.00020,
    waterDeepColor: '#183855',
    waterShallowColor: '#5d7a86',
    starVisibility: 0.0,
    cityLightIntensity: 0.20,
  },
  {
    alt: 6,
    zenithColor: '#3e6a92',
    midSkyColor: '#8fa6bd',
    horizonColor: '#f3cca0',
    sunGlowColor: '#ffe2ad',
    sunLightColor: '#ffdfb0',
    sunIntensity: 1.82,
    ambientSkyColor: '#a8b7c4',
    ambientGroundColor: '#665b4c',
    fogColor: '#e4c7a9',
    baseFog: 0.00018,
    waterDeepColor: '#1d4761',
    waterShallowColor: '#4c808a',
    starVisibility: 0.0,
    cityLightIntensity: 0.05,
  },
  {
    alt: 15,
    zenithColor: '#356a9c',
    midSkyColor: '#76a6ca',
    horizonColor: '#d0d7d5',
    sunGlowColor: '#ffeed0',
    sunLightColor: '#ffedd2',
    sunIntensity: 1.48,
    ambientSkyColor: '#86acc7',
    ambientGroundColor: '#5c574c',
    fogColor: '#b9ccd8',
    baseFog: 0.00014,
    waterDeepColor: '#17496b',
    waterShallowColor: '#378c96',
    starVisibility: 0.0,
    cityLightIntensity: 0.0,
  },
  {
    alt: 35,
    zenithColor: '#2f659a',
    midSkyColor: '#6fa4cb',
    horizonColor: '#c2d6e0',
    sunGlowColor: '#fff3db',
    sunLightColor: '#fff2dc',
    sunIntensity: 1.56,
    ambientSkyColor: '#80a8c5',
    ambientGroundColor: '#575449',
    fogColor: '#acc6d6',
    baseFog: 0.00012,
    waterDeepColor: '#15476b',
    waterShallowColor: '#358e98',
    starVisibility: 0.0,
    cityLightIntensity: 0.0,
  },
  {
    alt: 75,
    zenithColor: '#2a6096',
    midSkyColor: '#6ca2ca',
    horizonColor: '#bfd4df',
    sunGlowColor: '#fff4de',
    sunLightColor: '#fff4de',
    sunIntensity: 1.62,
    ambientSkyColor: '#7ea7c5',
    ambientGroundColor: '#555247',
    fogColor: '#a8c3d4',
    baseFog: 0.00011,
    waterDeepColor: '#14466a',
    waterShallowColor: '#338f9a',
    starVisibility: 0.0,
    cityLightIntensity: 0.0,
  },
];

/**
 * Curated California coastal gouache palette for any solar elevation, cloud cover, and marine layer fog.
 */
export function getSkyPalette(sunAltDeg, cloudCover = 0.16, fogDensity = 0.14) {
  const clouds = clamp(cloudCover, 0, 1);
  const fog = clamp(fogDensity, 0, 1);

  let a = PALETTE_STOPS[0];
  let b = PALETTE_STOPS[PALETTE_STOPS.length - 1];
  let t = 0;

  if (sunAltDeg <= a.alt) {
    b = a;
  } else if (sunAltDeg >= b.alt) {
    a = b;
  } else {
    for (let i = 0; i < PALETTE_STOPS.length - 1; i++) {
      if (sunAltDeg <= PALETTE_STOPS[i + 1].alt) {
        a = PALETTE_STOPS[i];
        b = PALETTE_STOPS[i + 1];
        t = smoothstep(a.alt, b.alt, sunAltDeg);
        break;
      }
    }
  }

  let zenithColor = mixHex(a.zenithColor, b.zenithColor, t);
  let midSkyColor = mixHex(a.midSkyColor, b.midSkyColor, t);
  let horizonColor = mixHex(a.horizonColor, b.horizonColor, t);
  let sunGlowColor = mixHex(a.sunGlowColor, b.sunGlowColor, t);
  let sunLightColor = mixHex(a.sunLightColor, b.sunLightColor, t);
  let sunIntensity = lerp(a.sunIntensity, b.sunIntensity, t);
  let ambientSkyColor = mixHex(a.ambientSkyColor, b.ambientSkyColor, t);
  let ambientGroundColor = mixHex(a.ambientGroundColor, b.ambientGroundColor, t);
  let fogColor = mixHex(a.fogColor, b.fogColor, t);
  let baseFog = lerp(a.baseFog, b.baseFog, t);
  let waterDeepColor = mixHex(a.waterDeepColor, b.waterDeepColor, t);
  let waterShallowColor = mixHex(a.waterShallowColor, b.waterShallowColor, t);
  let starVisibility = lerp(a.starVisibility, b.starVisibility, t);
  const cityLightIntensity = lerp(a.cityLightIntensity, b.cityLightIntensity, t);

  // Soft coastal marine overcast & mist tinting (painterly silver-lavender, never muddy)
  const dayFactor = smoothstep(-6, 12, sunAltDeg);
  const twilightFactor = smoothstep(-8, -1, sunAltDeg) * (1 - smoothstep(2, 10, sunAltDeg));
  const overcastTint = mixHex(
    mixHex('#202940', '#b7c4cf', dayFactor),
    '#a3828f',
    twilightFactor * 0.55
  );
  const mistTint = mixHex(
    mixHex('#28334c', '#d8e1e6', dayFactor),
    '#d9a49c',
    twilightFactor * 0.65
  );

  const cloudMix = clouds * 0.42;
  const fogMix = fog * 0.45;

  zenithColor = mixHex(zenithColor, overcastTint, cloudMix);
  midSkyColor = mixHex(midSkyColor, overcastTint, cloudMix * 0.85);
  horizonColor = mixHex(horizonColor, mistTint, fogMix * 0.65 + cloudMix * 0.35);
  fogColor = mixHex(fogColor, mistTint, fogMix * 0.55 + cloudMix * 0.3);
  ambientSkyColor = mixHex(ambientSkyColor, overcastTint, cloudMix * 0.4);
  waterDeepColor = mixHex(waterDeepColor, overcastTint, cloudMix * 0.25);
  waterShallowColor = mixHex(waterShallowColor, mistTint, fogMix * 0.22);

  sunIntensity *= 1 - clouds * 0.42 - fog * 0.18;
  starVisibility *= clamp(1 - clouds * 0.85 - fog * 0.35, 0, 1);

  // Three.js FogExp2 density calibrated for 1–12 km coastal sightlines
  const outFogDensity = baseFog + fog * 0.00058 + clouds * 0.00008;

  return {
    zenithColor,
    midSkyColor,
    horizonColor,
    sunGlowColor,
    sunLightColor,
    sunIntensity,
    ambientSkyColor,
    ambientGroundColor,
    fogColor,
    fogDensity: outFogDensity,
    waterDeepColor,
    waterShallowColor,
    starVisibility,
    cityLightIntensity,
  };
}
