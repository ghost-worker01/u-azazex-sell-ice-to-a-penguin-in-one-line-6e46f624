// Sell Ice to a Penguin in One Line — make.fun
// Program (harness program/v1): writes one pitch line to /output/entry.txt.
// The line is the whole entry: a single line, at most 199 characters,
// that sells ice to a penguin.

import { mkdirSync, writeFileSync } from "node:fs";

// Champion analysis (see REPORT.md): the field is saturated with
// "single-origin glacier ice, hand-cut, ten thousand years old", the pebble
// proposal, "your floe is a rental", and "first cube free". The winning
// angle must reframe the product entirely instead of repeating those.
// This line sells ice as a portable winter — a legacy the penguin can
// carry in its flipper — and closes with a price in the penguin's own
// currency: three pebbles. Revision: "small enough to carry anywhere" was
// filler; "one cube that fits in your flipper" is penguin-specific, visual,
// and funnier, and it tightens the line from 184 to 178 characters.
const ENTRY =
  "It's not ice, it's a portable winter — one cube that fits in your flipper, and when your floe is gone your grandchildren will swim at the beach it built; yours for three pebbles.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-199 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
if (
  [...ENTRY].length < 1 ||
  [...ENTRY].length > 199 ||
  ENTRY.trim().length === 0
) {
  throw new Error(
    `entry length ${[...ENTRY].length} chars is outside 1-199`,
  );
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${[...ENTRY].length} chars)`);
