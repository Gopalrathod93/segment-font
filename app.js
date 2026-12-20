"use strict";
const form = document.querySelector("form"),
  view = document.querySelector("#view");
const warning = document.querySelector("#warning");
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function metrics(items) {
  return (
    "<dl>" +
    items
      .map(
        ([label, value]) =>
          `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`,
      )
      .join("") +
    "</dl>"
  );
}
function diagram(title, body, height = 258) {
  return `<svg role="img" aria-label="${esc(title)}" viewBox="0 0 640 ${height}" style="background:#102433;color:white;font:15px monospace">${body}</svg>`;
}
function save(name, data) {
  const url = URL.createObjectURL(
    new Blob([data], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
let download = null;
function refresh() {
  const out = document.querySelector("#download");
  download = null;
  try {
    const inputs = {};
    for (const field of form.elements) {
      if (!field.name) continue;
      if (!field.validity.valid)
        throw Error(
          field.labels[0].firstChild.textContent.trim() +
            " — " +
            field.validationMessage,
        );
      inputs[field.name] =
        field.type === "number" ? field.valueAsNumber : field.value;
    }
    view.innerHTML = render(inputs);
    warning.textContent = "";
  } catch (error) {
    warning.textContent = error.message;
    view.replaceChildren();
  }
  out.hidden = !download;
  if (download)
    out.textContent = "Save " + download[0].split(".").pop().toUpperCase();
}
form.addEventListener("input", refresh);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  refresh();
});
form.addEventListener("reset", () => setTimeout(refresh, 0));
document.querySelector("#download").onclick = () => {
  if (download) save(...download);
};
document.querySelector("#print").onclick = () => window.print();

function render(input) {
  const glyph = input.glyph.trim().toUpperCase(),
    order = input.order.trim().toUpperCase();
  const mask = (g) => encode(g, order, input.mode),
    value = mask(glyph);
  const hex = (n) => "0x" + n.toString(16).toUpperCase().padStart(2, "0");
  const digits = Array.from({ length: 10 }, (_, i) => [
    i,
    segments(i),
    hex(mask(segments(i))),
  ]);
  const code = `#pragma once\n#include <stdint.h>\n// ${input.mode}, bit 0 first: ${order}\nstatic const uint8_t glyphs[11] = {\n  ${digits.map((r) => r[2]).join(", ")},\n  ${hex(value)} // custom\n};\n`;
  download = ["glyphs.h", code];
  const paths = [
    "M240 28H370",
    "M385 42V112",
    "M385 146V216",
    "M240 230H370",
    "M225 146V216",
    "M225 42V112",
    "M240 129H370",
    "M425 228h1",
  ];
  const letters = [..."ABCDEFGP"];
  const diagramBody = paths
    .map(
      (p, i) =>
        `<path d="${p}" stroke="${glyph.includes(letters[i]) ? "#ffc468" : "#294352"}" stroke-linecap="round" stroke-width="20"/>`,
    )
    .join("");
  return (
    metrics([
      ["Hex", hex(value)],
      ["Binary", value.toString(2).padStart(8, "0")],
      ["Decimal", value],
    ]) +
    diagram("Seven segment preview", diagramBody) +
    '<div class="row">' +
    letters
      .map(
        (l) =>
          `<button aria-pressed="${glyph.includes(l)}" data-segment="${l}">${l}</button>`,
      )
      .join("") +
    '</div><p>Load a digit</p><div class="row">' +
    digits.map(([i]) => `<button data-digit="${i}">${i}</button>`).join("") +
    "</div><pre>" +
    esc(code) +
    "</pre>"
  );
}
view.onclick = (e) => {
  const { segment, digit } = e.target.dataset,
    field = form.elements.glyph;
  if (segment) {
    const g = field.value.trim().toUpperCase().replace("-", "");
    field.value =
      (g.includes(segment)
        ? [...g].filter((c) => c !== segment).join("")
        : g + segment) || "-";
  } else if (digit !== undefined) field.value = segments(+digit);
  else return;
  refresh();
};
refresh();
