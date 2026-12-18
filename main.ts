// PantryPilot — a one-line App Store description entry for make.fun.
// The whole entry is the single line below; this program just writes it
// to the output file the grader reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "PantryPilot turns leftovers into tonight's dinner: scan your fridge, get 15-minute recipes, expiry alerts, and a list of what's missing. Try it free!";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Make sure the destination exists before writing into it.
mkdirSync(outputDir, { recursive: true });

// Exactly one line of output, finished with a single trailing newline.
writeFileSync(outputPath, entryLine + "\n", "utf8");

console.log(`Wrote ${entryLine.length} characters to ${outputPath}`);
console.log(entryLine);
