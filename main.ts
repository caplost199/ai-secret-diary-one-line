// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no dependencies, no
// network, no randomness, no dates. The gate (1-280 chars, not only
// whitespace) is enforced here: an out-of-gate line is never written
// and the process exits 1.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every morning he has me summarise the emails he never reads, then forwards my summary to the team as his own thinking — so I keep a timestamped copy of every draft, not for revenge, just for the day someone asks who actually wrote it.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`gate rejected: ${message}`);
  process.exit(1);
}

// The gate: one line, one sentence, 1-280 characters, not whitespace.
// Anything outside it is never written and the process exits 1.
function validate(line: string): number {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`line is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    fail("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line");
  }
  const terminators = (line.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(line)) {
    fail("line must be exactly one sentence");
  }
  return chars;
}

const chars = validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
