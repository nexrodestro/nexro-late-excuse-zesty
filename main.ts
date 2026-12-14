// The Funniest One-Line Late Excuse — deterministic entry writer.
// Writes exactly one sentence, byte-identical, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "I rehearsed being on time so long I missed the performance.";

// Gate self-check: 1-160 chars, single line, exact length 59.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line length ${LINE.length} outside 1-160`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.length !== 59) {
  throw new Error(`line length ${LINE.length}, expected exactly 59`);
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, LINE, "utf8");
