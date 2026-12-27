// Checks the puzzles and stations inside index.html. No packages needed: node tests/check.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const html = read("index.html"), sources = read("SOURCES.md");
const errors = [];
const cut = (from, to) => {
  const i = html.indexOf(from), j = html.indexOf(to, i);
  if (i < 0 || j < 0) throw new Error(`Could not find "${from}" in index.html`);
  return html.slice(i, j + to.length);
};

const { PUZZLES, WORLD, ART, layout, clean } = vm.runInNewContext(`
  const COLS = 13, ROWS = 4;
  const row = undefined;
  ${cut("const PUZZLES = {", "\n};")}
  ${cut("const clean=", "\n")}
  ${cut("function layout(text){", "\n}")}
  ${cut("const WORLD=[", "\n];")}
  ${cut("const ART=(()=>{", "\n})();")}
  ({ PUZZLES, WORLD, ART, layout, clean });
`);

const seen = new Set();
function phrase(raw, where) {
  const text = clean(raw);
  if (!/^[A-Z0-9 '&,.!?-]+$/.test(text) || !/[A-Z]/.test(text)) errors.push(`${where}: "${raw}" has characters the board can't show`);
  if (!layout(text)) errors.push(`${where}: "${raw}" doesn't fit on 4 lines of 13`);
  if (seen.has(text)) errors.push(`${where}: "${raw}" is a duplicate`);
  seen.add(text);
}

for (const [cat, list] of Object.entries(PUZZLES)) list.split("|").forEach((p) => phrase(p, cat));
for (const s of WORLD) {
  const where = `${s.name}, ${s.city}`;
  const list = s.p.split("|");
  if (list.length < 2) errors.push(`${where}: needs at least two phrases`);
  list.forEach((p) => phrase(p, where));
  if (!s.land || !s.h || s.f?.length !== 3) errors.push(`${where}: needs a country, a history and three facts`);
  if (!(Math.abs(s.at?.[0]) <= 180 && Math.abs(s.at?.[1]) <= 90)) errors.push(`${where}: "at" must be [longitude, latitude]`);
  if (!sources.includes(`**${s.name}**, ${s.city}`)) errors.push(`${where}: missing from SOURCES.md`);
}
if (ART.length !== WORLD.length) errors.push(`${WORLD.length} stations but ${ART.length} drawings`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${seen.size} phrases, ${WORLD.length} stations`);
