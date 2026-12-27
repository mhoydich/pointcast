// Leave it? — the program behind the number on the last screen.
//
//   cc -O3 cue.c -lm -o cue && ./cue
//
// It throws 420,000 hard balls at somebody standing on the kitchen line and asks one thing about
// each of them: was it still climbing when it got there? Feet, seconds. Nobody's position here is
// real, but the flight is: 0.92 ounces, 2.92 inches across, 40 holes, sea-level air, no wind.

#include <math.h>
#include <stdint.h>
#include <stdio.h>
#define R (1.46 / 12)

static uint64_t s = 88172645463325252ULL;
static double U(void) { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return (s >> 11) * (1.0 / 9007199254740992.0); }
static double N(void) { double a = U(), b = U(); return sqrt(-2 * log(a + 1e-12)) * cos(6.283185307179586 * b); }

int main(void) {
  const double G = 32.174, L = .0042, DT = 1 / 480.;
  long at_you = 0, climbing = 0, climbing_in = 0, falling = 0, rule = 0;
  for (long i = 0; i < 420000; i++) {
    // Where they are: at their kitchen line, on the way in, or back at the baseline. How high they
    // meet it, how hard, how much topspin, and how much the air holds it up that day.
    double y0 = U() < .45 ? 7.2 + U() * 1.6 : U() < .6 ? 10 + U() * 6 : 17 + U() * 6;
    double h = .6 + U() * 4.2, mph = 28 + U() * 27, spin = U() * 1.3, D = .0098 + U() * .0028;
    // They mean to clear the tape by a little...
    double v0 = mph * 1.46667, net = 34 / 12. + R, want = net + .15 + U() * 1.3, lo = -.35, hi = .9;
    for (int k = 0; k < 22; k++) {
      double p = (lo + hi) / 2, y = 0, z = h, vy = v0 * cos(p), vz = v0 * sin(p);
      while (y < y0 && z > -5) {
        double V = hypot(vy, vz), ay = -D * V * vy + spin * L * V * vz, az = -G - D * V * vz - spin * L * V * vy;
        y += vy * DT; z += vz * DT; vy += ay * DT; vz += az * DT;
      }
      if (z < want) lo = p; else hi = p;
    }
    // ...and miss by a few degrees, the way people do.
    double p = (lo + hi) / 2 + N() * 3.2 * M_PI / 180, y = 0, z = h, vy = v0 * cos(p), vz = v0 * sin(p), t = 0;
    double zn = -9, zy = -9, up = 0, you = y0 + 7;
    while (z > R || vz > 0) {
      double V = hypot(vy, vz), ay = -D * V * vy + spin * L * V * vz, az = -G - D * V * vz - spin * L * V * vy;
      double yo = y, zo = z;
      y += vy * DT; z += vz * DT; vy += ay * DT; vz += az * DT; t += DT;
      if (yo < y0 && y >= y0) zn = zo + (z - zo) * (y0 - yo) / (y - yo);
      if (yo < you && y >= you) { zy = zo + (z - zo) * (you - yo) / (y - yo); up = vz; }
      if (t > 4) break;
    }
    if (zn < net || zy < 1.6 || zy > 6.8) continue; // in the net, too low to wonder about, or over your head
    int out = y - y0 > 22;
    at_you++;
    if (up > 0) { climbing++; climbing_in += !out; }
    else { falling++; rule += (zy * 12 > 46) == out; } // on its way down: leave it if it's above 46 inches
  }
  printf("%ld got to you. %ld were still climbing, and %ld of those stayed in.\n", at_you, climbing, climbing_in);
  printf("Of the %ld on their way down, 46 inches got %.0f%% right.\n", falling, 100. * rule / falling);
}
