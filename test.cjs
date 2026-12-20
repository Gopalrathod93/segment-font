const assert = require("node:assert/strict");
const test = require("node:test");
const { segments, encode } = require("./core.js");
test("classic digit table", () => {
  assert.deepEqual(
    Array.from({ length: 10 }, (_, i) =>
      encode(segments(i), "ABCDEFGP", "Common cathode"),
    ),
    [63, 6, 91, 79, 102, 109, 125, 7, 127, 111],
  );
});
test("swapped wiring, polarity and validation", () => {
  assert.equal(encode("P", "PABCDEFG", "Common anode"), 254);
  assert.throws(() => encode("A", "AAA"));
  assert.throws(() => encode("X", "ABCDEFGP"));
});
