// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes exactly one horoscope line to /output/entry.txt.
// The line is a fixed, hand-written entry: deterministic, no network,
// no model call, no randomness — the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Capricorn: the stars warn that your 3 a.m. page this week will come from a service you retired last quarter.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159) {
  throw new Error(`horoscope length ${HOROSCOPE.length} is outside the 1-159 gate`);
}
if (HOROSCOPE.trim().length === 0) {
  throw new Error("horoscope must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, HOROSCOPE, "utf8");

// Read back and verify: the file on disk must be byte-for-byte the line,
// so a failed or partial write can never silently become the entry.
const written = readFileSync(outFile, "utf8");
if (written !== HOROSCOPE) {
  throw new Error("entry.txt on disk does not match the horoscope line");
}
console.log(`wrote ${HOROSCOPE.length} characters to ${outFile}`);
