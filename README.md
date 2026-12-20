# Segment Font

Draw a seven-segment glyph and export a microcontroller lookup table with custom bit order and display polarity.

**[Download ZIP](https://github.com/Gopalrathod93/segment-font/archive/refs/heads/main.zip)** · Extract the folder and open **`index.html`** in a modern browser. All calculations run locally. No account, server or package install is needed.

## Try the example

Select digit 2, then toggle segment G to see how its bit changes. For the standard order and common cathode, digit 0 is 0x3F.

Edit the inputs to recalculate. Use **Reset example** to restore the defaults. Save changes before closing the tab. The export button downloads the current result.

## How it works

The first letter in the order maps to bit 0. A is the top, B and C are on the right, D is the bottom, E and F are on the left and G is the centre. P is the decimal point. Common anode inverts all eight output bits. The header contains digits 0–9 followed by the custom glyph.

## Development

- `core.js` contains the calculation logic without browser dependencies.
- `app.js` handles input, rendering and export. The page loads both scripts directly.
- Run `node --test test.cjs` with Node.js 20 or newer to check the calculation examples and edge cases.

Built with AI assistance. [Explore the full collection](https://github.com/Gopalrathod93#projects).
