// Musical scores for "It takes eight" (F Major, 80 BPM, 32 bars, 128 beats, 96.000 s exact).
// Two complete 8-part acoustic chamber arrangements:
//   1. "original" — "Hold the Room" (original 96-second cyclic composition)
//   2. "auld"     — "Auld Lang Syne" (traditional Scottish air, public domain, with synced lyrics)
// Zero external dependencies. Browser & Node compatible. CC0.
(function (root) {
  "use strict";

  var BPM = 80;
  var BEAT_SEC = 60 / BPM; // 0.75 s exact
  var BEAT_MS = BEAT_SEC * 1000; // 750 ms exact
  var BEATS_PER_BAR = 4;
  var TOTAL_BARS = 32;
  var TOTAL_BEATS = TOTAL_BARS * BEATS_PER_BAR; // 128 exact
  var CYCLE_MS = TOTAL_BEATS * BEAT_MS; // 96000 ms exact

  // Pitch table (MIDI note numbers)
  var N = {
    A1: 33, Bb1: 34, B1: 35,
    C2: 36, Db2: 37, D2: 38, Eb2: 39, E2: 40, F2: 41, Fs2: 42, G2: 43, Ab2: 44, A2: 45, Bb2: 46, B2: 47,
    C3: 48, Db3: 49, D3: 50, Eb3: 51, E3: 52, F3: 53, Fs3: 54, G3: 55, Ab3: 56, A3: 57, Bb3: 58, B3: 59,
    C4: 60, Db4: 61, D4: 62, Eb4: 63, E4: 64, F4: 65, Fs4: 66, G4: 67, Ab4: 68, A4: 69, Bb4: 70, B4: 71,
    C5: 72, Db5: 73, D5: 74, Eb5: 75, E5: 76, F5: 77, Fs5: 78, G5: 79, Ab5: 80, A5: 81, Bb5: 82, B5: 83,
    C6: 84, D6: 86, E6: 88, F6: 89, G6: 91, A6: 93
  };

  // Helper constructors
  function note(bar, b, midi, dur, vel, art) {
    var ev = { beat: bar * 4 + b, midi: midi, dur: dur, vel: vel };
    if (art) ev.art = art;
    return ev;
  }

  function drum(bar, b, kind, dur, vel) {
    return { beat: bar * 4 + b, kind: kind, dur: dur, vel: vel };
  }

  function sortEvents(parts) {
    for (var i = 0; i < parts.length; i++) {
      parts[i].sort(function (a, b) { return a.beat - b.beat; });
    }
    return parts;
  }

  // =========================================================================
  // SCORE A: "Hold the Room" (Original, 32 bars, F Major)
  //   Sec A (0-7):   Fmaj7 | Dm9 | Bbmaj7 | C6 | Fmaj7 | Am7 | Gm7 | C9sus4
  //   Sec B (8-15):  Bbmaj7 | C7/Bb | Am7 | Dm7 | Gm9 | C13 | Fmaj7 | F7/Eb
  //   Sec C (16-23): Bbmaj7 | Bbm7 | F/A | D7b9 | Gm9 | C13sus4-C9 | Am7 | Dm9
  //   Sec D (24-31): Gm9 | C9 | Am7 | Dm9 | Gm7 | C13sus4 | Fmaj9 | F6/C
  // =========================================================================
  function buildOriginal() {
    var bass = [];
    var drums = [];
    var pianoL = [];
    var pianoR = [];
    var strings = [];
    var horn = [];
    var bells = [];
    var voices = [];

    // --- PART 0: UPRIGHT BASS ("the floor") ---
    // Section A: spacious, tender, slightly lonely upright bass with gentle pickups
    bass.push(
      note(0, 0, N.F2, 2.6, 0.72),
      note(0, 3, N.C3, 0.85, 0.50),
      note(1, 0, N.D2, 2.7, 0.70),
      note(1, 3, N.A2, 0.85, 0.48),
      note(2, 0, N.Bb1, 2.6, 0.72),
      note(2, 3, N.F2, 0.85, 0.52),
      note(3, 0, N.C2, 2.4, 0.70),
      note(3, 2.5, N.G2, 0.9, 0.50),
      note(3, 3.5, N.E2, 0.45, 0.46),
      note(4, 0, N.F2, 2.6, 0.74),
      note(4, 3, N.C3, 0.85, 0.52),
      note(5, 0, N.A2, 2.5, 0.70),
      note(5, 3, N.E2, 0.85, 0.50),
      note(6, 0, N.G2, 2.4, 0.72),
      note(6, 2.5, N.D2, 0.9, 0.52),
      note(6, 3.5, N.F2, 0.45, 0.46),
      note(7, 0, N.C2, 2.0, 0.72),
      note(7, 2, N.G2, 1.3, 0.56),
      note(7, 3.5, N.A2, 0.45, 0.54) // half-step pickup to Bb2!
    );

    // Section B: warm walking jazz-chamber line
    bass.push(
      note(8, 0, N.Bb2, 1.8, 0.78),
      note(8, 2, N.F2, 1.4, 0.62),
      note(8, 3.5, N.A2, 0.45, 0.54),
      note(9, 0, N.Bb2, 1.8, 0.76),
      note(9, 2, N.G2, 1.3, 0.62),
      note(9, 3.5, N.Bb2, 0.45, 0.54),
      note(10, 0, N.A2, 1.8, 0.76),
      note(10, 2, N.E2, 1.4, 0.60),
      note(10, 3.5, N.G2, 0.45, 0.52),
      note(11, 0, N.D2, 1.8, 0.76),
      note(11, 2, N.A2, 1.3, 0.62),
      note(11, 3.5, N.F2, 0.45, 0.52),
      note(12, 0, N.G2, 1.8, 0.78),
      note(12, 2, N.D2, 1.3, 0.62),
      note(12, 3.5, N.F2, 0.45, 0.54),
      note(13, 0, N.C2, 1.8, 0.78),
      note(13, 2, N.G2, 1.3, 0.64),
      note(13, 3.5, N.E2, 0.45, 0.56),
      note(14, 0, N.F2, 1.8, 0.80),
      note(14, 2, N.C3, 1.3, 0.64),
      note(14, 3.5, N.F2, 0.45, 0.56),
      note(15, 0, N.Eb2, 1.9, 0.80),
      note(15, 2, N.C2, 1.3, 0.64),
      note(15, 3.5, N.A1, 0.45, 0.58) // climbs A1 -> Bb1 into climax!
    );

    // Section C: deep grounded foundation under the choir bloom
    bass.push(
      note(16, 0, N.Bb1, 1.9, 0.86),
      note(16, 2, N.F2, 1.4, 0.70),
      note(16, 3.5, N.D2, 0.45, 0.60),
      note(17, 0, N.Bb1, 1.9, 0.86),
      note(17, 2, N.F2, 1.4, 0.70),
      note(17, 3.5, N.Ab2, 0.45, 0.62),
      note(18, 0, N.A1, 1.9, 0.86),
      note(18, 2, N.F2, 1.4, 0.70),
      note(18, 3.5, N.C2, 0.45, 0.60),
      note(19, 0, N.D2, 1.9, 0.86),
      note(19, 2, N.A2, 1.3, 0.70),
      note(19, 3.5, N.Fs2, 0.45, 0.62),
      note(20, 0, N.G2, 1.9, 0.86),
      note(20, 2, N.D2, 1.4, 0.70),
      note(20, 3.5, N.F2, 0.45, 0.60),
      note(21, 0, N.C2, 1.9, 0.86),
      note(21, 2, N.G2, 1.4, 0.72),
      note(21, 3.5, N.Bb2, 0.45, 0.62),
      note(22, 0, N.A2, 1.9, 0.88),
      note(22, 2, N.E2, 1.4, 0.72),
      note(22, 3.5, N.G2, 0.45, 0.62),
      note(23, 0, N.D2, 1.9, 0.86),
      note(23, 2, N.A2, 1.4, 0.70),
      note(23, 3.5, N.F2, 0.45, 0.58)
    );

    // Section D: warm exhale back to solitary intimacy, seamless turnaround into bar 0
    bass.push(
      note(24, 0, N.G2, 2.2, 0.78),
      note(24, 2.5, N.D2, 1.2, 0.60),
      note(25, 0, N.C2, 2.2, 0.76),
      note(25, 2.5, N.G2, 1.2, 0.58),
      note(26, 0, N.A2, 2.4, 0.72),
      note(26, 3, N.E2, 0.85, 0.52),
      note(27, 0, N.D2, 2.4, 0.72),
      note(27, 3, N.A2, 0.85, 0.50),
      note(28, 0, N.G2, 2.5, 0.68),
      note(28, 3, N.D2, 0.85, 0.48),
      note(29, 0, N.C2, 2.4, 0.68),
      note(29, 2.5, N.G2, 1.2, 0.50),
      note(30, 0, N.F2, 3.4, 0.70),
      note(31, 0, N.C2, 2.0, 0.62),
      note(31, 2, N.G2, 1.2, 0.46),
      note(31, 3.5, N.E2, 0.45, 0.44) // seamless pickup to bar 0 F2!
    );

    // --- PART 1: BRUSHED DRUMS ("soft swing") ---
    for (var b = 0; b < 32; b++) {
      var isA = b < 8;
      var isB = b >= 8 && b < 16;
      var isC = b >= 16 && b < 24;
      var isD = b >= 24;

      var swirlVel = isA ? 0.34 : isB ? 0.44 : isC ? 0.54 : (b < 28 ? 0.42 : 0.30);
      var kickVel = isA ? 0.28 : isB ? 0.38 : isC ? 0.50 : (b < 28 ? 0.36 : 0.24);
      var tapVel = isA ? 0.32 : isB ? 0.44 : isC ? 0.54 : (b < 28 ? 0.40 : 0.28);

      // Soft felt kick heartbeat on beat 1 (plus gentle beat 3 pulse in B & C)
      drums.push(drum(b, 0, "kick", 0.5, kickVel));
      if ((isB || isC) && b % 2 === 0) {
        drums.push(drum(b, 2.0, "kick", 0.45, kickVel * 0.62));
      }
      if (isC && b % 2 === 1) {
        drums.push(drum(b, 2.667, "kick", 0.4, kickVel * 0.58));
      }

      // Figure-8 continuous brush swirls on beats 1, 2, 3, 4
      drums.push(drum(b, 0.0, "swirl", 0.92, swirlVel * 0.92));
      drums.push(drum(b, 1.0, "swirl", 0.88, swirlVel * 1.05));
      drums.push(drum(b, 2.0, "swirl", 0.92, swirlVel * 0.88));
      drums.push(drum(b, 3.0, "swirl", 0.88, swirlVel * 1.02));

      // Jazz triplet swing brush taps on 2, 2.667, 4, 4.667
      if (b < 30) {
        drums.push(drum(b, 1.0, "tap", 0.22, tapVel));
        drums.push(drum(b, 1.667, "tap", 0.18, tapVel * 0.65));
        drums.push(drum(b, 3.0, "tap", 0.22, tapVel * 1.04));
        if (b !== 7 && b !== 15 && b !== 23 && b !== 29) {
          drums.push(drum(b, 3.667, "tap", 0.18, tapVel * 0.62));
        }
      } else if (b === 30) {
        drums.push(drum(b, 1.0, "tap", 0.24, 0.26));
        drums.push(drum(b, 3.0, "tap", 0.24, 0.22));
      }

      // Warm ride shimmer enters in Section B & blooms in Section C
      if (isB || isC) {
        var rVel = isC ? 0.36 : 0.26;
        drums.push(drum(b, 0.0, "ride", 0.95, rVel));
        drums.push(drum(b, 1.0, "ride", 0.65, rVel * 0.82));
        drums.push(drum(b, 1.667, "ride", 0.35, rVel * 0.72));
        drums.push(drum(b, 2.0, "ride", 0.95, rVel * 0.90));
        drums.push(drum(b, 3.0, "ride", 0.65, rVel * 0.85));
        drums.push(drum(b, 3.667, "ride", 0.35, rVel * 0.74));
      } else if (isD && b < 28) {
        drums.push(drum(b, 0.0, "ride", 1.1, 0.22));
        drums.push(drum(b, 2.0, "ride", 1.0, 0.18));
      }

      // Delicate wooden rim whisper on phrase turnarounds
      if (b === 9 || b === 11 || b === 13 || b === 18 || b === 20 || b === 22 || b === 25) {
        drums.push(drum(b, 3.0, "rim", 0.18, isC ? 0.34 : 0.26));
      }
      // Soft lift turnaround taps at bar 7, 15, 23
      if (b === 7 || b === 15 || b === 23) {
        drums.push(drum(b, 3.333, "tap", 0.18, tapVel * 0.80));
        drums.push(drum(b, 3.667, "tap", 0.18, tapVel * 0.92));
      }
    }

    // --- PART 2: PIANO LEFT HAND ("warm chords") ---
    // Open root-7th/10th felt upright voicings with expressive rolls
    var lhChords = [
      // Section A
      [0, [N.F3, N.C4, N.E4], [N.A3, N.E4], 0.56],
      [1, [N.D3, N.A3, N.C4, N.E4], [N.A3, N.C4], 0.54],
      [2, [N.Bb2, N.F3, N.A3, N.D4], [N.F3, N.A3], 0.56],
      [3, [N.C3, N.G3, N.A3, N.E4], [N.G3, N.E4], 0.54],
      [4, [N.F3, N.C4, N.E4], [N.A3, N.C4], 0.58],
      [5, [N.A2, N.E3, N.G3, N.C4], [N.E3, N.G3], 0.56],
      [6, [N.G2, N.D3, N.F3, N.Bb3], [N.D3, N.F3], 0.56],
      [7, [N.C3, N.G3, N.Bb3, N.D4], [N.C3, N.E3, N.Bb3], 0.58],
      // Section B
      [8, [N.Bb2, N.F3, N.A3, N.D4], [N.F3, N.A3, N.D4], 0.64],
      [9, [N.Bb2, N.E3, N.G3, N.C4], [N.E3, N.G3, N.C4], 0.62],
      [10, [N.A2, N.E3, N.G3, N.C4], [N.E3, N.G3, N.C4], 0.64],
      [11, [N.D3, N.A3, N.C4, N.F4], [N.A3, N.C4, N.F4], 0.64],
      [12, [N.G2, N.D3, N.F3, N.A3], [N.D3, N.F3, N.Bb3], 0.64],
      [13, [N.C3, N.E3, N.Bb3, N.A4], [N.E3, N.Bb3, N.D4], 0.64],
      [14, [N.F3, N.A3, N.C4, N.E4], [N.A3, N.C4, N.E4], 0.66],
      [15, [N.Eb3, N.A3, N.C4, N.F4], [N.Eb3, N.A3, N.C4], 0.68],
      // Section C (rich, golden, rolled voicings)
      [16, [N.Bb2, N.F3, N.A3, N.D4], [N.F3, N.A3, N.D4], 0.74],
      [17, [N.Bb2, N.F3, N.Ab3, N.Db4], [N.F3, N.Ab3, N.Db4], 0.74],
      [18, [N.A2, N.F3, N.A3, N.C4], [N.F3, N.A3, N.C4], 0.74],
      [19, [N.D3, N.Fs3, N.C4, N.Eb4], [N.Fs3, N.A3, N.C4], 0.72],
      [20, [N.G2, N.D3, N.F3, N.Bb3], [N.D3, N.F3, N.A3], 0.74],
      [21, [N.C3, N.F3, N.Bb3, N.D4], [N.C3, N.E3, N.Bb3, N.D4], 0.74],
      [22, [N.A2, N.E3, N.G3, N.C4], [N.E3, N.G3, N.C4], 0.76],
      [23, [N.D3, N.A3, N.C4, N.E4], [N.A3, N.C4, N.F4], 0.74],
      // Section D (warm exhale)
      [24, [N.G2, N.D3, N.F3, N.A3], [N.D3, N.F3, N.Bb3], 0.64],
      [25, [N.C3, N.E3, N.Bb3, N.D4], [N.E3, N.G3, N.Bb3], 0.62],
      [26, [N.A2, N.E3, N.G3, N.C4], [N.E3, N.G3], 0.58],
      [27, [N.D3, N.A3, N.C4, N.E4], [N.A3, N.C4], 0.56],
      [28, [N.G2, N.D3, N.F3, N.Bb3], [N.D3, N.F3], 0.54],
      [29, [N.C3, N.G3, N.Bb3, N.D4], [N.C3, N.E3, N.Bb3], 0.54],
      [30, [N.F3, N.C4, N.E4, N.G4], null, 0.54],
      [31, [N.C3, N.A3, N.D4], null, 0.46]
    ];

    for (var i = 0; i < lhChords.length; i++) {
      var c = lhChords[i];
      var barIdx = c[0];
      var mainChord = c[1];
      var ansChord = c[2];
      var vel = c[3];
      if (ansChord) {
        pianoL.push(note(barIdx, 0, mainChord, 2.2, vel, "roll"));
        pianoL.push(note(barIdx, 2.5, ansChord, 1.4, vel * 0.78));
      } else {
        pianoL.push(note(barIdx, 0, mainChord, 3.6, vel, "roll"));
      }
    }

    // --- PART 3: PIANO RIGHT HAND ("the tune") ---
    // Section A: sparse, tender lyrical motif (bars 1, 3, 6-7), leaving space for Horn in bars 4-5!
    pianoR.push(
      note(0, 2.5, N.A4, 1.3, 0.52),
      note(1, 0.0, N.G4, 1.4, 0.56),
      note(1, 1.5, N.F4, 1.0, 0.50),
      note(1, 2.5, N.E4, 1.4, 0.48),
      note(3, 0.5, N.E4, 0.9, 0.52),
      note(3, 1.5, N.G4, 1.0, 0.56),
      note(3, 2.5, N.A4, 0.9, 0.58),
      note(3, 3.5, N.G4, 0.5, 0.50),
      // Bar 4-5: rests tenderly while Horn sighs!
      note(6, 0.5, N.D5, 1.0, 0.56),
      note(6, 1.5, N.C5, 1.0, 0.54),
      note(6, 2.5, N.Bb4, 1.3, 0.52),
      note(7, 0.0, N.A4, 1.5, 0.56),
      note(7, 2.0, N.G4, 1.6, 0.50)
    );

    // Section B: memorable singable melody with call-and-response handoffs to Horn (bars 10-11, 14-15)
    pianoR.push(
      note(8, 0.0, N.D5, 1.4, 0.68),
      note(8, 1.5, N.C5, 0.9, 0.62),
      note(8, 2.5, N.A4, 1.0, 0.60),
      note(8, 3.5, N.F4, 0.5, 0.54),
      note(9, 0.0, N.G4, 1.0, 0.64),
      note(9, 1.0, N.A4, 1.0, 0.66),
      note(9, 2.0, N.C5, 1.4, 0.70),
      note(9, 3.5, N.E5, 0.5, 0.64),
      note(10, 0.0, N.C5, 1.6, 0.62), // hands off to Horn!
      // Bar 11: quiet chord shimmer while Horn finishes phrase
      note(12, 0.0, N.A4, 0.9, 0.64),
      note(12, 1.0, N.Bb4, 1.0, 0.66),
      note(12, 2.0, N.D5, 1.4, 0.72),
      note(12, 3.5, N.C5, 0.5, 0.64),
      note(13, 0.0, N.Bb4, 1.0, 0.66),
      note(13, 1.0, N.A4, 1.4, 0.68),
      note(13, 2.5, N.G4, 1.3, 0.60),
      // Bar 14-15: Horn & Voices lead; Piano RH adds warm upper punctuation into the climax
      note(14, 2.5, [N.A4, N.E5], 1.4, 0.56, "roll"),
      note(15, 1.0, N.C5, 1.2, 0.62),
      note(15, 2.5, [N.A4, N.Eb5], 1.4, 0.66, "roll")
    );

    // Section C: golden upper voicings & radiant counter-melody beneath the choir
    pianoR.push(
      note(16, 0.0, [N.A4, N.F5], 1.6, 0.72, "roll"),
      note(16, 2.0, N.D5, 0.9, 0.64),
      note(16, 3.0, N.C5, 0.9, 0.62),
      note(17, 0.0, [N.Ab4, N.Db5], 2.0, 0.70, "roll"),
      note(17, 2.5, N.F5, 1.3, 0.64),
      note(18, 0.0, [N.A4, N.C5, N.F5], 2.2, 0.72, "roll"),
      note(18, 2.5, N.E5, 1.2, 0.62),
      note(19, 0.0, [N.A4, N.Eb5], 1.8, 0.68, "roll"),
      note(19, 2.0, N.D5, 1.0, 0.64),
      note(19, 3.0, N.C5, 0.9, 0.60),
      note(20, 0.0, N.Bb4, 1.0, 0.66),
      note(20, 1.0, N.D5, 1.0, 0.70),
      note(20, 2.0, [N.A4, N.F5], 1.8, 0.74, "roll"),
      note(21, 0.0, [N.Bb4, N.D5], 1.8, 0.68, "roll"),
      note(21, 2.0, [N.Bb4, N.E5], 1.8, 0.72, "roll"),
      note(22, 0.0, [N.C5, N.G5], 1.8, 0.76, "roll"),
      note(22, 2.0, N.E5, 1.0, 0.68),
      note(22, 3.0, N.C5, 0.9, 0.64),
      note(23, 0.0, [N.A4, N.E5], 2.2, 0.72, "roll"),
      note(23, 2.5, N.D5, 1.3, 0.62)
    );

    // Section D: gentle affectionate decrescendo & closing sigh
    pianoR.push(
      note(24, 1.5, N.A4, 1.2, 0.56),
      note(24, 3.0, N.Bb4, 0.9, 0.54),
      note(25, 0.0, N.D5, 1.0, 0.58),
      note(25, 1.0, N.C5, 1.0, 0.56),
      note(25, 2.0, N.Bb4, 1.0, 0.52),
      note(25, 3.0, N.G4, 0.9, 0.48),
      note(26, 0.0, N.A4, 2.4, 0.52),
      // Bar 27: Horn takes its last phrase while Piano RH rests
      note(28, 0.0, N.F4, 1.0, 0.48),
      note(28, 1.0, N.G4, 1.0, 0.50),
      note(28, 2.0, N.Bb4, 1.2, 0.52),
      note(28, 3.25, N.A4, 0.7, 0.48),
      note(29, 0.0, N.G4, 2.6, 0.48),
      note(30, 0.5, [N.A4, N.G5], 2.8, 0.46, "roll"),
      note(31, 1.0, N.A4, 1.4, 0.42),
      note(31, 2.5, N.G4, 1.2, 0.36)
    );

    // --- PART 4: STRINGS ("long breath" — Cello + Viola/Violin 2-part swells) ---
    // Section A: enters hushed at bar 2, rests bar 4, swells bars 5-7
    strings.push(
      note(2, 0, [N.D4, N.A4], 3.8, 0.44),
      note(3, 0, [N.E4, N.A4], 3.4, 0.42),
      note(5, 0, [N.C4, N.G4], 3.8, 0.46),
      note(6, 0, [N.Bb3, N.F4], 3.8, 0.48),
      note(7, 0, [N.D4, N.G4], 3.6, 0.50)
    );

    // Section B: lush 2-part chamber harmony breathing in 2-bar arches
    strings.push(
      note(8, 0, [N.D4, N.A4], 3.9, 0.56),
      note(9, 0, [N.E4, N.G4], 3.6, 0.54),
      note(10, 0, [N.C4, N.G4], 3.8, 0.56),
      note(11, 0, [N.D4, N.F4], 3.6, 0.56),
      note(12, 0, [N.Bb3, N.A4], 3.8, 0.58),
      note(13, 0, [N.E4, N.Bb4], 3.6, 0.60),
      note(14, 0, [N.C4, N.A4], 3.8, 0.62),
      note(15, 0, [N.Eb4, N.A4], 3.8, 0.66)
    );

    // Section C: soaring rich 2-voice cello+violin harmonies lifting under the Voices
    strings.push(
      note(16, 0, [N.D4, N.Bb4], 3.9, 0.76),
      note(17, 0, [N.Db4, N.Ab4], 3.9, 0.78),
      note(18, 0, [N.C4, N.A4], 3.9, 0.76),
      note(19, 0, [N.C4, N.Fs4], 3.9, 0.74),
      note(20, 0, [N.D4, N.Bb4], 3.9, 0.76),
      note(21, 0, [N.D4, N.Bb4], 2.0, 0.74),
      note(21, 2, [N.E4, N.Bb4], 1.9, 0.78),
      note(22, 0, [N.E4, N.C5], 3.9, 0.80),
      note(23, 0, [N.F4, N.D5], 3.8, 0.76)
    );

    // Section D: warm golden exhale fading gently into silence before the barline
    strings.push(
      note(24, 0, [N.D4, N.Bb4], 3.8, 0.62),
      note(25, 0, [N.E4, N.Bb4], 3.5, 0.56),
      note(26, 0, [N.C4, N.G4], 3.6, 0.50),
      note(27, 0, [N.C4, N.F4], 3.5, 0.46),
      note(28, 0, [N.Bb3, N.F4], 3.6, 0.42),
      note(29, 0, [N.D4, N.G4], 3.4, 0.40),
      note(30, 0, [N.A3, N.E4], 3.8, 0.36)
    );

    // --- PART 5: HORN ("brass line" — velvety flugelhorn) ---
    // Section A: warm 2-bar flugelhorn sigh answering Piano right on bars 4-5!
    horn.push(
      note(4, 0.5, N.C5, 1.5, 0.56),
      note(4, 2.0, N.A4, 1.0, 0.52, "legato"),
      note(4, 3.0, N.G4, 0.9, 0.48, "legato"),
      note(5, 0.0, N.E4, 2.6, 0.50, "legato")
    );

    // Section B: warm counter-melody answers on bars 10-11 and 14-15
    horn.push(
      note(10, 0.5, N.E4, 1.0, 0.58),
      note(10, 1.5, N.G4, 1.0, 0.62, "legato"),
      note(10, 2.5, N.C5, 1.4, 0.66, "legato"),
      note(11, 0.0, N.A4, 1.6, 0.62, "legato"),
      note(11, 2.0, N.F4, 1.4, 0.56, "legato"),
      note(14, 0.0, N.A4, 1.4, 0.64),
      note(14, 1.5, N.G4, 1.0, 0.60, "legato"),
      note(14, 2.5, N.F4, 1.3, 0.58, "legato"),
      note(15, 0.0, N.A4, 2.2, 0.66, "legato"),
      note(15, 2.5, N.C5, 1.3, 0.68, "legato")
    );

    // Section C: noble warm brass counter-line weaving beneath the choir
    horn.push(
      note(16, 0.5, N.D5, 2.4, 0.68),
      note(16, 3.0, N.C5, 0.9, 0.64, "legato"),
      note(17, 0.0, N.Db5, 2.2, 0.68, "legato"),
      note(17, 2.5, N.Bb4, 1.3, 0.64, "legato"),
      note(18, 0.0, N.C5, 2.8, 0.70, "legato"),
      note(19, 0.5, N.D5, 1.4, 0.66),
      note(19, 2.0, N.C5, 1.0, 0.62, "legato"),
      note(19, 3.0, N.A4, 0.9, 0.60, "legato"),
      note(20, 0.0, N.G4, 2.2, 0.64, "legato"),
      note(20, 2.5, N.A4, 1.3, 0.66, "legato"),
      note(21, 0.0, N.Bb4, 2.0, 0.68, "legato"),
      note(21, 2.0, N.C5, 1.8, 0.70, "legato"),
      note(22, 0.0, N.E5, 2.2, 0.72, "legato"),
      note(22, 2.5, N.C5, 1.3, 0.66, "legato"),
      note(23, 0.0, N.A4, 3.0, 0.66, "legato")
    );

    // Section D: two last tender sighs as the room quiets
    horn.push(
      note(24, 0.0, N.A4, 1.4, 0.56),
      note(24, 1.5, N.G4, 1.0, 0.52, "legato"),
      note(24, 2.5, N.F4, 1.3, 0.48, "legato"),
      note(25, 0.0, N.E4, 2.2, 0.46, "legato"),
      note(27, 0.5, N.F4, 1.2, 0.50),
      note(27, 2.0, N.A4, 1.2, 0.52, "legato"),
      note(27, 3.25, N.G4, 0.7, 0.48, "legato"),
      note(28, 0.0, N.F4, 2.4, 0.46, "legato"),
      note(29, 1.0, N.G4, 1.2, 0.44),
      note(29, 2.25, N.E4, 1.5, 0.40, "legato")
    );

    // --- PART 6: BELLS ("high shimmer" — celesta & tuned handbells) ---
    // Section A: candlelight glints on glass
    bells.push(
      note(2, 1.0, N.A5, 2.2, 0.46),
      note(6, 0.0, N.F6, 2.0, 0.42),
      note(7, 1.0, N.D6, 1.8, 0.44),
      note(7, 2.5, N.C6, 1.4, 0.42)
    );

    // Section B: sparkling upper chimes & descending turnaround triads
    bells.push(
      note(9, 1.0, N.G5, 1.4, 0.48),
      note(9, 2.0, N.C6, 1.8, 0.52),
      note(11, 2.0, N.A5, 1.6, 0.48),
      note(13, 1.0, N.A5, 0.9, 0.52),
      note(13, 1.75, N.G5, 0.9, 0.50),
      note(13, 2.5, N.E5, 1.0, 0.48),
      note(13, 3.25, N.C5, 1.2, 0.46),
      note(15, 2.0, N.F6, 1.8, 0.54)
    );

    // Section C: crystalline chime peaks on the golden hour climax
    bells.push(
      note(16, 0.0, N.F6, 2.2, 0.62),
      note(16, 2.0, N.D6, 1.8, 0.54),
      note(17, 1.0, N.F6, 2.0, 0.56),
      note(18, 0.0, N.C6, 2.2, 0.58),
      note(18, 2.0, N.A5, 1.8, 0.50),
      note(20, 0.0, N.A5, 1.6, 0.54),
      note(20, 2.0, N.F6, 2.0, 0.60),
      note(21, 2.0, N.E6, 1.8, 0.58),
      note(22, 0.0, N.G6, 2.2, 0.64),
      note(22, 2.0, N.E6, 1.8, 0.56),
      note(23, 0.0, N.F6, 2.4, 0.62)
    );

    // Section D: delicate 4-note descending lullaby + closing glint
    bells.push(
      note(26, 0.5, N.E6, 1.8, 0.50),
      note(26, 2.5, N.C6, 1.8, 0.48),
      note(27, 0.5, N.A5, 1.8, 0.46),
      note(27, 2.5, N.F5, 2.0, 0.44),
      note(29, 2.0, N.G5, 1.8, 0.40),
      note(30, 1.0, N.C6, 2.2, 0.42),
      note(31, 1.0, N.A5, 2.0, 0.36)
    );

    // --- PART 7: VOICES ("the eighth" — human choir singing "oohs") ---
    // Section A: quiet breathy shimmer hinting at what's coming on bars 6-7
    voices.push(
      note(6, 0.0, [N.G4, N.Bb4], 3.8, 0.38),
      note(7, 0.0, [N.G4, N.C5], 3.5, 0.42)
    );

    // Section B: warm 2-voice & opening 3-voice swells on bars 10-11 and 14-15
    voices.push(
      note(10, 0.0, [N.A4, N.C5], 3.8, 0.52),
      note(11, 0.0, [N.A4, N.D5], 3.6, 0.54),
      note(14, 0.0, [N.F4, N.A4, N.C5], 3.8, 0.60),
      note(15, 0.0, [N.F4, N.A4, N.Eb5], 3.9, 0.66) // magical pull into Bbmaj7!
    );

    // Section C: THE HAIR-STANDS-UP MOMENT — radiant 3-voice close-harmony choir bloom!
    // Voice leading: [F4,A4,D5] -> [F4,Ab4,Db5] -> [F4,A4,C5] -> [Fs4,A4,Eb5] -> [G4,Bb4,D5] -> [G4,Bb4,E5] -> [A4,C5,E5] -> [A4,C5,F5]
    voices.push(
      note(16, 0.0, [N.F4, N.A4, N.D5], 3.95, 0.84),
      note(17, 0.0, [N.F4, N.Ab4, N.Db5], 3.95, 0.88), // minor-IV goosebumps!
      note(18, 0.0, [N.F4, N.A4, N.C5], 3.95, 0.86),
      note(19, 0.0, [N.Fs4, N.A4, N.Eb5], 3.95, 0.84), // chromatic pull to Gm9!
      note(20, 0.0, [N.G4, N.Bb4, N.D5], 3.95, 0.86),
      note(21, 0.0, [N.G4, N.Bb4, N.D5], 2.0, 0.84),
      note(21, 2.0, [N.G4, N.Bb4, N.E5], 1.95, 0.88),
      note(22, 0.0, [N.A4, N.C5, N.E5], 3.95, 0.92), // soaring golden peak!
      note(23, 0.0, [N.A4, N.C5, N.F5], 2.4, 0.90),
      note(23, 2.4, [N.A4, N.C5, N.E5], 1.5, 0.82)
    );

    // Section D: affectionate decrescendo & one last glowing Fmaj9 breath
    voices.push(
      note(24, 0.0, [N.G4, N.Bb4, N.D5], 3.8, 0.64),
      note(25, 0.0, [N.G4, N.Bb4, N.D5], 3.4, 0.52),
      note(26, 0.0, [N.A4, N.C5], 3.6, 0.44),
      note(27, 0.0, [N.F4, N.A4], 3.2, 0.38),
      note(30, 0.0, [N.F4, N.A4, N.C5], 3.5, 0.44) // fades like breath into bar 31!
    );

    return {
      id: "original",
      title: "Hold the Room",
      subtitle: "Original, 96 seconds, round and round",
      key: "F Major",
      bpm: BPM,
      totalBars: TOTAL_BARS,
      totalBeats: TOTAL_BEATS,
      events: sortEvents([bass, drums, pianoL, pianoR, strings, horn, bells, voices]),
      lyrics: []
    };
  }

  // =========================================================================
  // SCORE B: "Auld Lang Syne" (Traditional Scottish Air, F Major, 32 bars)
  //   Bars 0-7  (with pickup on beat 127.0): Verse 1
  //   Bars 8-15 (with pickup on beat 31.0):  Chorus 1
  //   Bars 16-23 (with pickup on beat 63.0): Warm Instrumental Interlude (Horn + Bells + Strings)
  //   Bars 24-31 (with pickup on beat 95.0): Big Room Singalong Chorus (All 8 + Radiant Choir!)
  // =========================================================================
  function buildAuldLangSyne() {
    var bass = [];
    var drums = [];
    var pianoL = [];
    var pianoR = [];
    var strings = [];
    var horn = [];
    var bells = [];
    var voices = [];

    // Helper: push Verse melody (starting with pickup on pickupBar beat 3)
    function pushVerseMelody(target, startBar, pickupBar, vel, art) {
      target.push(
        note(pickupBar, 3.0, N.C4, 0.95, vel * 0.88),
        // Line 1: Should auld acquaintance be forgot,
        note(startBar + 0, 0.0, N.F4, 1.45, vel, art),
        note(startBar + 0, 1.5, N.F4, 0.48, vel * 0.92, art),
        note(startBar + 0, 2.0, N.F4, 0.95, vel, art),
        note(startBar + 0, 3.0, N.A4, 0.95, vel * 1.04, art),
        note(startBar + 1, 0.0, N.G4, 1.45, vel, art),
        note(startBar + 1, 1.5, N.F4, 0.48, vel * 0.92, art),
        note(startBar + 1, 2.0, N.G4, 0.95, vel * 0.96, art),
        note(startBar + 1, 3.0, N.A4, 0.95, vel * 0.96, art),
        // Line 2: and never brought to mind?
        note(startBar + 2, 0.0, N.F4, 1.45, vel, art),
        note(startBar + 2, 1.5, N.F4, 0.48, vel * 0.94, art),
        note(startBar + 2, 2.0, N.A4, 0.95, vel * 1.04, art),
        note(startBar + 2, 3.0, N.C5, 0.95, vel * 1.08, art),
        note(startBar + 3, 0.0, N.D5, 2.85, vel * 1.10, art),
        note(startBar + 3, 3.0, N.D5, 0.95, vel * 1.00, art),
        // Line 3: Should auld acquaintance be forgot,
        note(startBar + 4, 0.0, N.C5, 1.45, vel * 1.06, art),
        note(startBar + 4, 1.5, N.A4, 0.48, vel * 0.96, art),
        note(startBar + 4, 2.0, N.A4, 0.95, vel * 0.98, art),
        note(startBar + 4, 3.0, N.F4, 0.95, vel * 0.96, art),
        note(startBar + 5, 0.0, N.G4, 1.45, vel, art),
        note(startBar + 5, 1.5, N.F4, 0.48, vel * 0.92, art),
        note(startBar + 5, 2.0, N.G4, 0.95, vel * 0.96, art),
        note(startBar + 5, 3.0, N.A4, 0.95, vel * 0.96, art),
        // Line 4: and auld lang syne?
        note(startBar + 6, 0.0, N.F4, 1.45, vel, art),
        note(startBar + 6, 1.5, N.D4, 0.48, vel * 0.92, art),
        note(startBar + 6, 2.0, N.D4, 0.95, vel * 0.96, art),
        note(startBar + 6, 3.0, N.C4, 0.95, vel * 0.94, art),
        note(startBar + 7, 0.0, N.F4, 2.85, vel * 1.02, art)
      );
    }

    // Helper: push Chorus melody (starting with pickup on pickupBar beat 3)
    function pushChorusMelody(target, startBar, pickupBar, vel, art) {
      target.push(
        note(pickupBar, 3.0, N.D5, 0.95, vel * 0.96),
        // Line 1: For auld lang syne, my dear,
        note(startBar + 0, 0.0, N.C5, 1.45, vel * 1.06, art),
        note(startBar + 0, 1.5, N.A4, 0.48, vel * 0.96, art),
        note(startBar + 0, 2.0, N.A4, 0.95, vel * 0.98, art),
        note(startBar + 0, 3.0, N.F4, 0.95, vel * 0.96, art),
        note(startBar + 1, 0.0, N.G4, 1.45, vel, art),
        note(startBar + 1, 1.5, N.F4, 0.48, vel * 0.94, art),
        note(startBar + 1, 2.0, N.G4, 0.95, vel * 0.98, art),
        note(startBar + 1, 3.0, N.D5, 0.95, vel * 1.04, art),
        // Line 2: for auld lang syne,
        note(startBar + 2, 0.0, N.C5, 1.45, vel * 1.06, art),
        note(startBar + 2, 1.5, N.A4, 0.48, vel * 0.96, art),
        note(startBar + 2, 2.0, N.A4, 0.95, vel * 1.00, art),
        note(startBar + 2, 3.0, N.C5, 0.95, vel * 1.06, art),
        note(startBar + 3, 0.0, N.D5, 2.85, vel * 1.12, art),
        note(startBar + 3, 3.0, N.D5, 0.95, vel * 1.04, art),
        // Line 3: we'll take a cup o' kindness yet,
        note(startBar + 4, 0.0, N.C5, 1.45, vel * 1.06, art),
        note(startBar + 4, 1.5, N.A4, 0.48, vel * 0.96, art),
        note(startBar + 4, 2.0, N.A4, 0.95, vel * 0.98, art),
        note(startBar + 4, 3.0, N.F4, 0.95, vel * 0.96, art),
        note(startBar + 5, 0.0, N.G4, 1.45, vel, art),
        note(startBar + 5, 1.5, N.F4, 0.48, vel * 0.94, art),
        note(startBar + 5, 2.0, N.G4, 0.95, vel * 0.98, art),
        note(startBar + 5, 3.0, N.A4, 0.95, vel * 0.98, art),
        // Line 4: for auld lang syne.
        note(startBar + 6, 0.0, N.F4, 1.45, vel, art),
        note(startBar + 6, 1.5, N.D4, 0.48, vel * 0.94, art),
        note(startBar + 6, 2.0, N.D4, 0.95, vel * 0.98, art),
        note(startBar + 6, 3.0, N.C4, 0.95, vel * 0.96, art),
        note(startBar + 7, 0.0, N.F4, 2.85, vel * 1.06, art)
      );
    }

    // --- PART 0: UPRIGHT BASS (4 cycles of the classic 8-bar progression) ---
    // Bars: 0:F | 1:Gm7-C7 | 2:Dm7-F/C | 3:Bbmaj7 | 4:F/A-Dm7 | 5:Gm7-C7 | 6:Bbmaj7-C7 | 7:F
    for (var sec = 0; sec < 4; sec++) {
      var o = sec * 8;
      var v = sec === 0 ? 0.72 : sec === 1 ? 0.78 : sec === 2 ? 0.74 : 0.86;
      bass.push(
        note(o + 0, 0, N.F2, 1.9, v),
        note(o + 0, 2, N.C3, 1.7, v * 0.80),
        note(o + 1, 0, N.G2, 1.9, v * 0.96),
        note(o + 1, 2, N.C2, 1.7, v * 0.92),
        note(o + 2, 0, N.D2, 1.9, v),
        note(o + 2, 2, N.C2, 1.7, v * 0.90),
        note(o + 3, 0, N.Bb1, 2.0, v * 1.02),
        note(o + 3, 2, N.F2, 1.4, v * 0.82),
        note(o + 3, 3.5, N.G2, 0.45, v * 0.72),
        note(o + 4, 0, N.A2, 1.9, v),
        note(o + 4, 2, N.D2, 1.7, v * 0.94),
        note(o + 5, 0, N.G2, 1.9, v * 0.96),
        note(o + 5, 2, N.C2, 1.7, v * 0.94),
        note(o + 6, 0, N.Bb1, 1.9, v),
        note(o + 6, 2, N.C2, 1.7, v * 0.94),
        note(o + 7, 0, N.F2, 2.2, v * 1.02),
        note(o + 7, 2.5, N.C2, 1.3, v * 0.78)
      );
    }

    // --- PART 1: BRUSHED DRUMS (warm swaying Scottish parlor groove) ---
    for (var b = 0; b < 32; b++) {
      var sIdx = Math.floor(b / 8); // 0=V1, 1=Ch1, 2=Interlude, 3=BigCh
      var sw = sIdx === 0 ? 0.36 : sIdx === 1 ? 0.46 : sIdx === 2 ? 0.40 : 0.54;
      var kk = sIdx === 0 ? 0.30 : sIdx === 1 ? 0.42 : sIdx === 2 ? 0.34 : 0.52;
      var tp = sIdx === 0 ? 0.32 : sIdx === 1 ? 0.44 : sIdx === 2 ? 0.36 : 0.52;

      drums.push(drum(b, 0.0, "kick", 0.5, kk));
      if (sIdx === 1 || sIdx === 3) {
        drums.push(drum(b, 2.0, "kick", 0.45, kk * 0.65));
      }
      drums.push(drum(b, 0.0, "swirl", 0.92, sw));
      drums.push(drum(b, 1.0, "swirl", 0.88, sw * 1.06));
      drums.push(drum(b, 2.0, "swirl", 0.92, sw * 0.92));
      drums.push(drum(b, 3.0, "swirl", 0.88, sw * 1.04));

      drums.push(drum(b, 1.0, "tap", 0.22, tp));
      drums.push(drum(b, 3.0, "tap", 0.22, tp * 1.04));
      if (sIdx >= 1) {
        drums.push(drum(b, 1.667, "tap", 0.18, tp * 0.62));
        drums.push(drum(b, 3.667, "tap", 0.18, tp * 0.64));
      }
      if (sIdx === 1 || sIdx === 3) {
        var rv = sIdx === 3 ? 0.38 : 0.26;
        drums.push(drum(b, 0.0, "ride", 0.95, rv));
        drums.push(drum(b, 2.0, "ride", 0.95, rv * 0.90));
        drums.push(drum(b, 3.0, "ride", 0.65, rv * 0.82));
      }
      if (b % 4 === 3) {
        drums.push(drum(b, 3.0, "rim", 0.18, 0.30));
      }
    }

    // --- PART 2: PIANO LEFT HAND (rich hymn-chamber rolled chords) ---
    var auldBars = [
      [[N.F3, N.A3, N.C4], [N.F3, N.C4, N.E4]],
      [[N.G3, N.Bb3, N.D4], [N.C3, N.E3, N.Bb3]],
      [[N.D3, N.A3, N.C4], [N.C3, N.A3, N.C4]],
      [[N.Bb2, N.F3, N.A3, N.D4], [N.Bb2, N.F3, N.D4]],
      [[N.A2, N.F3, N.C4], [N.D3, N.A3, N.F4]],
      [[N.G2, N.D3, N.F3, N.Bb3], [N.C3, N.E3, N.Bb3]],
      [[N.Bb2, N.F3, N.D4], [N.C3, N.G3, N.Bb3]],
      [[N.F3, N.A3, N.C4], [N.F3, N.A3, N.C4]]
    ];
    for (var s2 = 0; s2 < 4; s2++) {
      var v2 = s2 === 0 ? 0.56 : s2 === 1 ? 0.64 : s2 === 2 ? 0.58 : 0.74;
      for (var k = 0; k < 8; k++) {
        var barNo = s2 * 8 + k;
        pianoL.push(note(barNo, 0, auldBars[k][0], 1.9, v2, "roll"));
        pianoL.push(note(barNo, 2, auldBars[k][1], 1.8, v2 * 0.86));
      }
    }

    // --- PART 3: PIANO RIGHT HAND (carries Verse 1, Chorus 1, and Final Chorus melody; delicate arpeggios in Interlude) ---
    pushVerseMelody(pianoR, 0, 31, 0.66);
    pushChorusMelody(pianoR, 8, 7, 0.72);
    // Interlude (bars 16-23): warm supportive upper chords while Horn & Bells shine!
    pianoR.push(
      note(16, 0, [N.A4, N.C5], 2.4, 0.50, "roll"),
      note(17, 0, [N.Bb4, N.D5], 1.8, 0.48, "roll"),
      note(17, 2, [N.Bb4, N.E5], 1.8, 0.50, "roll"),
      note(18, 0, [N.A4, N.F5], 2.2, 0.52, "roll"),
      note(19, 0, [N.A4, N.D5], 3.2, 0.54, "roll"),
      note(20, 0, [N.C5, N.F5], 1.8, 0.52, "roll"),
      note(20, 2, [N.A4, N.F5], 1.8, 0.50, "roll"),
      note(21, 0, [N.Bb4, N.D5], 1.8, 0.50, "roll"),
      note(21, 2, [N.Bb4, N.E5], 1.8, 0.52, "roll"),
      note(22, 0, [N.A4, N.D5], 1.8, 0.52, "roll"),
      note(22, 2, [N.G4, N.C5], 1.8, 0.50, "roll"),
      note(23, 0, [N.A4, N.C5, N.F5], 2.8, 0.54, "roll")
    );
    pushChorusMelody(pianoR, 24, 23, 0.78);

    // --- PART 4: STRINGS (lush 2-part cello+violin swells throughout) ---
    var strProg = [
      [N.A3, N.F4], [N.Bb3, N.G4], [N.A3, N.F4], [N.D4, N.Bb4],
      [N.C4, N.A4], [N.Bb3, N.G4], [N.D4, N.Bb4], [N.C4, N.A4]
    ];
    for (var s4 = 0; s4 < 4; s4++) {
      var v4 = s4 === 0 ? 0.46 : s4 === 1 ? 0.62 : s4 === 2 ? 0.66 : 0.80;
      for (var k4 = 0; k4 < 8; k4++) {
        // Gentle breath on bar 0-1 in Verse 1 so Piano & Bass open intimately
        if (s4 === 0 && k4 < 2) continue;
        strings.push(note(s4 * 8 + k4, 0, strProg[k4], 3.85, v4));
      }
    }

    // --- PART 5: HORN (warm counter-line in Chorus 1, FEATURED SOLO in Interlude bars 16-23, noble counter-line in Final Chorus!) ---
    // Verse 1: tender warm echo at bars 4-7
    horn.push(
      note(4, 0, N.A4, 2.2, 0.50),
      note(5, 0, N.G4, 1.8, 0.48, "legato"),
      note(5, 2, N.E4, 1.6, 0.46, "legato"),
      note(6, 0, N.F4, 1.8, 0.50, "legato"),
      note(6, 2, N.E4, 1.6, 0.48, "legato"),
      note(7, 0, N.F4, 2.6, 0.52, "legato")
    );
    // Chorus 1: soaring warm harmony beneath the singalong
    horn.push(
      note(8, 0, N.A4, 2.8, 0.58),
      note(9, 0, N.Bb4, 1.8, 0.58, "legato"),
      note(9, 2, N.G4, 1.8, 0.56, "legato"),
      note(10, 0, N.A4, 2.8, 0.60, "legato"),
      note(11, 0, N.Bb4, 2.8, 0.64, "legato"),
      note(12, 0, N.A4, 2.8, 0.60, "legato"),
      note(13, 0, N.Bb4, 1.8, 0.58, "legato"),
      note(13, 2, N.G4, 1.8, 0.56, "legato"),
      note(14, 0, N.F4, 1.8, 0.58, "legato"),
      note(14, 2, N.G4, 1.8, 0.58, "legato"),
      note(15, 0, N.A4, 2.6, 0.60, "legato")
    );
    // Interlude (bars 16-23): FEATURED VELVETY FLUGELHORN SOLO on the full air!
    pushVerseMelody(horn, 16, 15, 0.72, "legato");
    // Final Chorus (bars 24-31): noble brass harmony soaring with the room
    horn.push(
      note(24, 0, N.A4, 2.8, 0.68),
      note(25, 0, N.Bb4, 1.8, 0.68, "legato"),
      note(25, 2, N.G4, 1.8, 0.66, "legato"),
      note(26, 0, N.A4, 2.8, 0.70, "legato"),
      note(27, 0, N.Bb4, 2.8, 0.74, "legato"),
      note(28, 0, N.A4, 2.8, 0.70, "legato"),
      note(29, 0, N.Bb4, 1.8, 0.68, "legato"),
      note(29, 2, N.G4, 1.8, 0.66, "legato"),
      note(30, 0, N.F4, 1.8, 0.68, "legato"),
      note(30, 2, N.E4, 1.8, 0.66, "legato"),
      note(31, 0, N.F4, 2.6, 0.70, "legato")
    );

    // --- PART 6: BELLS (New Year's Eve midnight chimes & sparkling celesta) ---
    // Verse 1: gentle glints
    bells.push(
      note(3, 0, N.F6, 2.2, 0.46),
      note(7, 0, N.C6, 2.4, 0.48)
    );
    // Chorus 1: bright festive chimes
    bells.push(
      note(8, 0, N.F6, 2.0, 0.54),
      note(10, 0, N.A5, 1.8, 0.50),
      note(11, 0, N.D6, 2.2, 0.56),
      note(12, 0, N.C6, 2.0, 0.52),
      note(14, 0, N.F6, 1.8, 0.52),
      note(15, 0, N.A5, 2.4, 0.54)
    );
    // Interlude (bars 16-23): sparkling midnight bell obbligato answering the Horn!
    bells.push(
      note(16, 2, N.C6, 1.6, 0.52),
      note(17, 2, N.E6, 1.6, 0.52),
      note(18, 2, N.A5, 1.4, 0.52),
      note(19, 0, N.F6, 2.2, 0.58),
      note(19, 2, N.D6, 1.6, 0.52),
      note(20, 0, N.C6, 1.6, 0.54),
      note(20, 2, N.A5, 1.6, 0.52),
      note(21, 0, N.Bb5, 1.4, 0.50),
      note(21, 2, N.G5, 1.6, 0.50),
      note(22, 0, N.F6, 1.4, 0.54),
      note(22, 2, N.E6, 1.4, 0.52),
      note(23, 0, N.C6, 2.0, 0.56),
      note(23, 2, N.F6, 1.6, 0.60)
    );
    // Final Chorus (bars 24-31): celebratory midnight handbells!
    bells.push(
      note(24, 0, N.F6, 2.2, 0.64),
      note(24, 2, N.C6, 1.8, 0.56),
      note(25, 2, N.E6, 1.8, 0.58),
      note(26, 0, N.F6, 2.0, 0.60),
      note(27, 0, N.D6, 2.4, 0.66),
      note(27, 2, N.F6, 1.8, 0.60),
      note(28, 0, N.C6, 2.0, 0.60),
      note(29, 2, N.E6, 1.8, 0.58),
      note(30, 0, N.D6, 1.8, 0.58),
      note(30, 2, N.C6, 1.8, 0.58),
      note(31, 0, N.F6, 2.6, 0.64)
    );

    // --- PART 7: VOICES (human choir singing warm "oohs" — blooms on Chorus 1 & radiant on Final Chorus!) ---
    // Verse 1: gentle whisper on bar 6-7
    voices.push(
      note(6, 0, [N.F4, N.Bb4], 2.0, 0.40),
      note(6, 2, [N.G4, N.Bb4], 1.9, 0.42),
      note(7, 0, [N.F4, N.A4], 3.2, 0.46)
    );
    // Chorus 1 (bars 8-15): warm 3-voice choir harmony supporting the room singing!
    voices.push(
      note(8, 0, [N.F4, N.A4, N.C5], 3.9, 0.66),
      note(9, 0, [N.G4, N.Bb4, N.D5], 2.0, 0.66),
      note(9, 2, [N.G4, N.Bb4, N.E5], 1.9, 0.68),
      note(10, 0, [N.F4, N.A4, N.C5], 3.9, 0.70),
      note(11, 0, [N.F4, N.Bb4, N.D5], 3.8, 0.74),
      note(12, 0, [N.F4, N.A4, N.C5], 3.9, 0.70),
      note(13, 0, [N.G4, N.Bb4, N.D5], 2.0, 0.68),
      note(13, 2, [N.G4, N.Bb4, N.E5], 1.9, 0.70),
      note(14, 0, [N.F4, N.Bb4, N.D5], 2.0, 0.70),
      note(14, 2, [N.G4, N.Bb4, N.C5], 1.9, 0.70),
      note(15, 0, [N.F4, N.A4, N.C5], 3.4, 0.68)
    );
    // Interlude: quiet halo on bars 22-23 lifting into the Final Chorus
    voices.push(
      note(22, 0, [N.F4, N.Bb4], 2.0, 0.44),
      note(22, 2, [N.G4, N.C5], 1.9, 0.48),
      note(23, 0, [N.F4, N.A4, N.C5], 3.6, 0.56)
    );
    // Final Singalong Chorus (bars 24-31): FULL RADIANT HAIR-STANDS-UP CHOIR!
    voices.push(
      note(24, 0, [N.F4, N.A4, N.C5], 3.95, 0.86),
      note(25, 0, [N.G4, N.Bb4, N.D5], 2.0, 0.86),
      note(25, 2, [N.G4, N.Bb4, N.E5], 1.95, 0.88),
      note(26, 0, [N.A4, N.C5, N.F5], 3.95, 0.90),
      note(27, 0, [N.F4, N.Bb4, N.D5], 3.95, 0.92),
      note(28, 0, [N.A4, N.C5, N.F5], 3.95, 0.90),
      note(29, 0, [N.G4, N.Bb4, N.D5], 2.0, 0.86),
      note(29, 2, [N.G4, N.Bb4, N.E5], 1.95, 0.88),
      note(30, 0, [N.F4, N.Bb4, N.D5], 2.0, 0.86),
      note(30, 2, [N.G4, N.Bb4, N.E5], 1.95, 0.86),
      note(31, 0, [N.F4, N.A4, N.C5], 3.3, 0.84)
    );

    // Synced lyrics for Verse 1 (bars 0-7), Chorus 1 (bars 8-15), and Final Chorus (bars 24-31)
    // Each line spans exactly 8 beats (starting on the 1-beat pickup) so the words sweep across all 8 phones!
    function chorusLines(offset, sectionName) {
      return [
        {
          section: sectionName,
          startBeat: offset - 1,
          endBeat: offset + 7,
          line: "For auld lang syne, my dear,",
          words: [
            { text: "For", beat: offset - 1 },
            { text: "auld", beat: offset + 0 },
            { text: "lang", beat: offset + 1.5 },
            { text: "syne,", beat: offset + 2 },
            { text: "my", beat: offset + 3 },
            { text: "dear,", beat: offset + 4 }
          ]
        },
        {
          section: sectionName,
          startBeat: offset + 7,
          endBeat: offset + 15,
          line: "for auld lang syne,",
          words: [
            { text: "for", beat: offset + 7 },
            { text: "auld", beat: offset + 8 },
            { text: "lang", beat: offset + 10 },
            { text: "syne,", beat: offset + 12 }
          ]
        },
        {
          section: sectionName,
          startBeat: offset + 15,
          endBeat: offset + 23,
          line: "we'll take a cup o' kindness yet,",
          words: [
            { text: "we'll", beat: offset + 15 },
            { text: "take", beat: offset + 16 },
            { text: "a", beat: offset + 17.5 },
            { text: "cup", beat: offset + 18 },
            { text: "o'", beat: offset + 19 },
            { text: "kindness", beat: offset + 20 },
            { text: "yet,", beat: offset + 22 }
          ]
        },
        {
          section: sectionName,
          startBeat: offset + 23,
          endBeat: offset + 31,
          line: "for auld lang syne.",
          words: [
            { text: "for", beat: offset + 23 },
            { text: "auld", beat: offset + 24 },
            { text: "lang", beat: offset + 26 },
            { text: "syne.", beat: offset + 28 }
          ]
        }
      ];
    }

    var lyrics = [
      {
        section: "Verse 1",
        startBeat: -1, // wraps to beat 127.0!
        endBeat: 7,
        line: "Should auld acquaintance be forgot,",
        words: [
          { text: "Should", beat: -1 },
          { text: "auld", beat: 0 },
          { text: "acquaintance", beat: 1.5 },
          { text: "be", beat: 4 },
          { text: "forgot,", beat: 5.5 }
        ]
      },
      {
        section: "Verse 1",
        startBeat: 7,
        endBeat: 15,
        line: "and never brought to mind?",
        words: [
          { text: "and", beat: 7 },
          { text: "never", beat: 8 },
          { text: "brought", beat: 10 },
          { text: "to", beat: 11 },
          { text: "mind?", beat: 12 }
        ]
      },
      {
        section: "Verse 1",
        startBeat: 15,
        endBeat: 23,
        line: "Should auld acquaintance be forgot,",
        words: [
          { text: "Should", beat: 15 },
          { text: "auld", beat: 16 },
          { text: "acquaintance", beat: 17.5 },
          { text: "be", beat: 20 },
          { text: "forgot,", beat: 21.5 }
        ]
      },
      {
        section: "Verse 1",
        startBeat: 23,
        endBeat: 31,
        line: "and auld lang syne?",
        words: [
          { text: "and", beat: 23 },
          { text: "auld", beat: 24 },
          { text: "lang", beat: 26 },
          { text: "syne?", beat: 28 }
        ]
      }
    ]
      .concat(chorusLines(32, "Chorus"))
      .concat(chorusLines(96, "Chorus"));

    return {
      id: "auld",
      title: "Auld Lang Syne",
      subtitle: "Traditional Scottish air, public domain",
      key: "F Major",
      bpm: BPM,
      totalBars: TOTAL_BARS,
      totalBeats: TOTAL_BEATS,
      events: sortEvents([bass, drums, pianoL, pianoR, strings, horn, bells, voices]),
      lyrics: lyrics
    };
  }

  var SONGS = {
    original: buildOriginal(),
    auld: buildAuldLangSyne()
  };

  function getSong(songId) {
    return SONGS[songId] || SONGS.original;
  }

  // Per-instrument envelope profiles (in beats) for smooth stage lighting
  var ENV_PROFILES = [
    { atk: 0.04, rel: 0.55 }, // 0: Bass
    { atk: 0.02, rel: 0.45 }, // 1: Brushed drums
    { atk: 0.03, rel: 0.65 }, // 2: Piano left
    { atk: 0.03, rel: 0.65 }, // 3: Piano right
    { atk: 0.38, rel: 0.72 }, // 4: Strings
    { atk: 0.14, rel: 0.48 }, // 5: Horn
    { atk: 0.02, rel: 1.55 }, // 6: Bells
    { atk: 0.44, rel: 0.88 }  // 7: Voices
  ];

  // Returns an 8-element Array of smooth values in [0, 1] representing how lit each player is at posMs
  function getActivityAt(songId, posMs) {
    var song = getSong(songId);
    var wrappedMs = ((posMs % CYCLE_MS) + CYCLE_MS) % CYCLE_MS;
    var beat = wrappedMs / BEAT_MS;
    var out = [0, 0, 0, 0, 0, 0, 0, 0];

    for (var p = 0; p < 8; p++) {
      var list = song.events[p];
      var prof = ENV_PROFILES[p];
      var peak = 0;
      for (var i = 0; i < list.length; i++) {
        var ev = list[i];
        var dt = beat - ev.beat;
        // Handle seamless loop wrap-around at beat 0 / 128
        if (dt < -TOTAL_BEATS * 0.5) dt += TOTAL_BEATS;
        else if (dt > TOTAL_BEATS * 0.5) dt -= TOTAL_BEATS;

        var totalSpan = ev.dur + prof.rel;
        if (dt < 0 || dt > totalSpan) continue;

        var env = 0;
        if (dt < prof.atk) {
          env = dt / prof.atk;
        } else if (dt <= ev.dur) {
          // Gentle natural decay during held notes for percussive/plucked instruments
          if (p <= 3 || p === 6) {
            var frac = (dt - prof.atk) / Math.max(0.05, ev.dur);
            env = Math.pow(1 - frac * 0.42, 1.2);
          } else {
            env = 1.0;
          }
        } else {
          var relFrac = (dt - ev.dur) / prof.rel;
          env = Math.pow(Math.max(0, 1 - relFrac), 2.1);
        }

        // Scale smoothly by event velocity so loud blooms glow brighter than quiet hints
        var val = env * (0.28 + 0.72 * Math.min(1, ev.vel || 0.7));
        if (val > peak) peak = val;
      }
      out[p] = peak > 1 ? 1 : peak;
    }
    return out;
  }

  // Returns synced lyric display state for "auld" or null for "original" / instrumental interlude
  function getLyricAt(songId, posMs, partId) {
    var song = getSong(songId);
    if (!song.lyrics || song.lyrics.length === 0) return null;

    var wrappedMs = ((posMs % CYCLE_MS) + CYCLE_MS) % CYCLE_MS;
    var beat = wrappedMs / BEAT_MS;
    // Map beat >= 127.0 into [-1, 0) so the pickup "Should" matches Line 0 seamlessly
    var lookupBeat = beat >= TOTAL_BEATS - 1 ? beat - TOTAL_BEATS : beat;

    var found = null;
    for (var i = 0; i < song.lyrics.length; i++) {
      var entry = song.lyrics[i];
      if (lookupBeat >= entry.startBeat && lookupBeat < entry.endBeat) {
        found = entry;
        break;
      }
    }
    if (!found) return null;

    var words = [];
    var activeWordIdx = 0;
    for (var w = 0; w < found.words.length; w++) {
      words.push(found.words[w].text);
      if (lookupBeat >= found.words[w].beat) {
        activeWordIdx = w;
      }
    }

    var nWords = words.length;
    var pId = typeof partId === "number" && partId >= 0 && partId < 8 ? Math.floor(partId) : 0;
    var partWordStart = Math.floor((pId * nWords) / 8);
    var partWordEnd = Math.max(partWordStart, Math.min(nWords - 1, Math.floor(((pId + 1) * nWords) / 8) - 1));
    var lineProgress = Math.max(0, Math.min(1, (lookupBeat - found.startBeat) / (found.endBeat - found.startBeat)));
    var activePhoneIdx = Math.min(7, Math.floor(lineProgress * 8));
    var isMyTurn = activeWordIdx >= partWordStart && activeWordIdx <= partWordEnd;

    return {
      line: found.line,
      words: words,
      activeWordIdx: activeWordIdx,
      partWordStart: partWordStart,
      partWordEnd: partWordEnd,
      isMyTurn: isMyTurn,
      section: found.section,
      lineProgress: lineProgress,
      activePhoneIdx: activePhoneIdx
    };
  }

  var api = {
    BPM: BPM,
    BEAT_SEC: BEAT_SEC,
    BEAT_MS: BEAT_MS,
    BEATS_PER_BAR: BEATS_PER_BAR,
    TOTAL_BARS: TOTAL_BARS,
    TOTAL_BEATS: TOTAL_BEATS,
    CYCLE_MS: CYCLE_MS,
    SONGS: SONGS,
    getSong: getSong,
    getActivityAt: getActivityAt,
    getLyricAt: getLyricAt
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.EIGHT_SCORE = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
