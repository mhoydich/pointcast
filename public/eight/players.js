// The eight players of "It takes eight".
// Each player has one whole real Office Noun (from office-noun.js / office-traits.js),
// one instrument, and one matte printed stage color. Zero external dependencies. CC0.
(function (root) {
  "use strict";

  var PLAYERS = [
    {
      id: 0,
      number: 1,
      key: "bass",
      name: "Bass",
      shortName: "Bass",
      hint: "the floor",
      nounDay: 14,
      bg: "#213b31",
      bgRest: "#182c24",
      bgLit: "#2f5747",
      ink: "#f3ead8",
      mutedInk: "#b8c7be",
      glow: "#e7b96b",
      accent: "#d99d4e",
      lightText: true,
      pan: -0.58
    },
    {
      id: 1,
      number: 2,
      key: "drums",
      name: "Brushed drums",
      shortName: "Drums",
      hint: "soft swing",
      nounDay: 12,
      bg: "#7c392b",
      bgRest: "#612b20",
      bgLit: "#9d4b39",
      ink: "#f6ece0",
      mutedInk: "#dec2b6",
      glow: "#f2c37c",
      accent: "#ebb063",
      lightText: true,
      pan: -0.40
    },
    {
      id: 2,
      number: 3,
      key: "pianoL",
      name: "Piano left",
      shortName: "Piano L",
      hint: "warm chords",
      nounDay: 11,
      bg: "#26324d",
      bgRest: "#1b2439",
      bgLit: "#36486e",
      ink: "#f2ebde",
      mutedInk: "#b7c1d6",
      glow: "#ebd08c",
      accent: "#dfbd6e",
      lightText: true,
      pan: -0.22
    },
    {
      id: 3,
      number: 4,
      key: "pianoR",
      name: "Piano right",
      shortName: "Piano R",
      hint: "the tune",
      nounDay: 18,
      bg: "#c28632",
      bgRest: "#9c6a24",
      bgLit: "#dba047",
      ink: "#1f1711",
      mutedInk: "#4d361c",
      glow: "#fff4d2",
      accent: "#3d2814",
      lightText: false,
      pan: -0.06
    },
    {
      id: 4,
      number: 5,
      key: "strings",
      name: "Strings",
      shortName: "Strings",
      hint: "long breath",
      nounDay: 19,
      bg: "#5e2430",
      bgRest: "#471a24",
      bgLit: "#7e3343",
      ink: "#f6ebe1",
      mutedInk: "#d9b9bf",
      glow: "#f2b99b",
      accent: "#e89d7c",
      lightText: true,
      pan: 0.12
    },
    {
      id: 5,
      number: 6,
      key: "horn",
      name: "Horn",
      shortName: "Horn",
      hint: "brass line",
      nounDay: 16,
      bg: "#5b5a2b",
      bgRest: "#45441f",
      bgLit: "#78773b",
      ink: "#f5eedc",
      mutedInk: "#d3d1b3",
      glow: "#f5d27a",
      accent: "#ecc15b",
      lightText: true,
      pan: 0.28
    },
    {
      id: 6,
      number: 7,
      key: "bells",
      name: "Bells",
      shortName: "Bells",
      hint: "high shimmer",
      nounDay: 15,
      bg: "#36566e",
      bgRest: "#284154",
      bgLit: "#497392",
      ink: "#f4f1ea",
      mutedInk: "#bfd0dc",
      glow: "#fff5d6",
      accent: "#f2dfaa",
      lightText: true,
      pan: 0.44
    },
    {
      id: 7,
      number: 8,
      key: "voices",
      name: "Voices",
      shortName: "Voices",
      hint: "the eighth",
      nounDay: 40,
      bg: "#492d46",
      bgRest: "#372035",
      bgLit: "#684264",
      ink: "#f6eee6",
      mutedInk: "#d4bfd2",
      glow: "#f7cca0",
      accent: "#f0b884",
      lightText: true,
      pan: 0.58
    }
  ];

  var CYCLE_SECONDS = 96;
  var CYCLE_MS = CYCLE_SECONDS * 1000;
  var BPM = 80;
  var BEAT_SECONDS = 60 / BPM; // 0.75s exact
  var BEAT_MS = BEAT_SECONDS * 1000; // 750ms exact
  var BEATS_PER_BAR = 4;
  var TOTAL_BARS = 32;
  var TOTAL_BEATS = TOTAL_BARS * BEATS_PER_BAR; // 128 exact

  var exported = {
    PLAYERS: PLAYERS,
    CYCLE_SECONDS: CYCLE_SECONDS,
    CYCLE_MS: CYCLE_MS,
    BPM: BPM,
    BEAT_SECONDS: BEAT_SECONDS,
    BEAT_MS: BEAT_MS,
    BEATS_PER_BAR: BEATS_PER_BAR,
    TOTAL_BARS: TOTAL_BARS,
    TOTAL_BEATS: TOTAL_BEATS
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  }
  root.EIGHT_PLAYERS = PLAYERS;
  root.EIGHT_CONFIG = exported;
})(typeof globalThis !== "undefined" ? globalThis : window);
