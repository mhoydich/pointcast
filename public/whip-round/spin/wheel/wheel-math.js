/*!
 * Penny Wheel arithmetic, kept apart so it can be checked on its own.
 * The wheel has one equal wedge per round. Where it stops is chosen uniformly
 * at random over the whole circle; how hard you flick only changes how many
 * turns it makes on the way, never where it stops.
 */
export const TAU = Math.PI * 2;
export const mod = (a, m) => ((a % m) + m) % m;

/** Which wedge sits under the pointer when the wheel is turned to theta. */
export function wedgeAt(theta, n) { return Math.floor(mod(theta, TAU) / (TAU / n)) % n; }

/**
 * Plan a spin from theta0. r is a uniform number in [0, 1) that alone picks the stop;
 * power (0..1) and dir (+1 or -1) only shape the ride there.
 */
export function plan(theta0, n, r, power = 0, dir = 1) {
  const stop = r * TAU;
  const turns = 3 + Math.round(Math.max(0, Math.min(1, power)) * 4);
  const total = turns * TAU + mod(dir * (stop - theta0), TAU);
  const end = theta0 + dir * total;
  return { end, total, turns, wedge: wedgeAt(end, n) };
}
