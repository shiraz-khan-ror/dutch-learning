#!/usr/bin/env node
// Offline data checks for the vocab files. Run: node test/validate-data.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "js");
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ["data-a0.js", "data-a1.js", "data-a2.js", "data-b1.js"]) {
  vm.runInContext(fs.readFileSync(path.join(dir, file), "utf8"), sandbox, { filename: file });
}

const levels = sandbox.window.DUTCH_LEVELS || [];
const errors = [];
const warnings = [];
const ids = new Map();
const levelIds = [];
let total = 0;

const has = (v) => typeof v === "string" && v.trim().length > 0;

for (const level of levels) {
  levelIds.push(level.id);
  if (!has(level.title && level.title.en) || !has(level.title && level.title.ur)) errors.push(`${level.id}: missing title`);
  if (!has(level.blurb && level.blurb.en) || !has(level.blurb && level.blurb.ur)) errors.push(`${level.id}: missing blurb`);
  let count = 0;
  for (const unit of level.units || []) {
    if (!has(unit.id) || !has(unit.title && unit.title.en) || !has(unit.title && unit.title.ur)) errors.push(`${level.id}: bad unit`);
    if (!unit.emoji) warnings.push(`${unit.id}: no emoji`);
    for (const w of unit.words || []) {
      const id = `${unit.id}-${count}`;
      count++;
      total++;
      for (const key of ["nl", "en", "ur", "xNl", "xEn", "xUr", "pos"]) {
        if (!has(w[key])) errors.push(`${id} (${w.nl || "?"}): missing ${key}`);
      }
      if (w.pos === "noun" && !has(w.art)) errors.push(`${id} (${w.nl}): noun without article`);
      if (w.art && !["de", "het"].includes(w.art)) errors.push(`${id} (${w.nl}): bad article ${w.art}`);
      if (ids.has(w.nl.toLowerCase())) errors.push(`duplicate Dutch word "${w.nl}" in ${id} and ${ids.get(w.nl.toLowerCase())}`);
      ids.set(w.nl.toLowerCase(), id);
      const pos = (w.pos || "").toLowerCase();
      if (w.pos === "noun" && w.art && w.xNl && !w.xNl.toLowerCase().includes(w.nl.toLowerCase())) {
        warnings.push(`${unit.id}: example for noun "${w.nl}" does not contain the word`);
      }
      if (pos === "verb" && w.xNl && !w.xNl.toLowerCase().includes(w.nl.toLowerCase())) {
        warnings.push(`${unit.id}: example for verb "${w.nl}" does not contain the infinitive: "${w.xNl}"`);
      }
    }
    if (!(unit.words || []).length) errors.push(`${unit.id}: unit has no words`);
  }
  console.log(`${level.id}: ${level.units.length} units, ${count} words`);
}

if (levelIds.join(",") !== "A0,A1,A2,B1") errors.push(`levels should be A0,A1,A2,B1 (got ${levelIds.join(",")})`);
console.log(`Total: ${total} words`);

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log("  - " + w);
}
if (errors.length) {
  console.error(`\nErrors (${errors.length}):`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
console.log("\nData OK");
