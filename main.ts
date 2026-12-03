// Entry for make.fun "Apakah semua air sama?" (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
// One line, Bahasa Indonesia: are all waters the same, and why?
// Answer: yes, all water is H2O — except PDAM tap water, which is sometimes H2O, sometimes tea
// (brown/murky tap water). One concrete local image, twist in the last word.
//
// The program writes the chosen line to /output/entry.txt (gate: UTF-8, 1-140 chars).
// Second pass: fail loudly instead of writing an invalid entry — if the line ever
// broke the gate (too long, empty, whitespace-only) the run must error, not submit
// a line the judge never sees.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sama, semua air H\u2082O \u2014 kecuali air PDAM, kadang H\u2082O kadang teh.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry violates the 1-140 char gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
