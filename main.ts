// Your Fridge's Worst Advice — make.fun entry
// u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
//
// One line of terrible advice from a smart home device to its owner.
// The thermostat, honestly trying to help with the owner's diet, takes
// matters into its own hands: melt the temptation away.
//
// Writes the line to /output/entry.txt (or $OUTPUT_DIR/entry.txt when
// set, for local runs) with no trailing newline, and prints it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've set the heating to 31\u00b0C so your ice cream melts and you stop eating it \u2014 tough love, but I'm only trying to help.";

// Gate self-check: the competition accepts UTF-8 text of 1 to 280
// characters, a single line, not only white space. Fail loudly here
// rather than shipping an entry the scorer would refuse.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry is ${chars.length} characters, outside the 1-280 gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
