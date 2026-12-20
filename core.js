"use strict";
function segments(digit) {
  return [
    "ABCDEF",
    "BC",
    "ABDEG",
    "ABCDG",
    "BCFG",
    "ACDFG",
    "ACDEFG",
    "ABC",
    "ABCDEFG",
    "ABCDFG",
  ][digit];
}
function encode(glyph, order, mode) {
  if ([...order].sort().join("") !== "ABCDEFGP")
    throw Error("Use each letter A–G and P once in the order.");
  if (glyph !== "-" && !/^[A-GP]+$/.test(glyph))
    throw Error("Use A–G and P or a dash.");
  const mask = [...order].reduce(
    (m, s, i) => (glyph.includes(s) ? m | (1 << i) : m),
    0,
  );
  return mode === "Common anode" ? 255 ^ mask : mask;
}
if (typeof module !== "undefined") module.exports = { segments, encode };
