// Hot Take entry: one unhedged line about AI coding agents.
// The gate wants UTF-8 text of 1 to 199 characters in /output/entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "An AI coding agent passing tests it wrote itself proves nothing: it graded its own homework and gave itself full marks.";

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function clearChildren(dir: string): void {
  // The grader mounts /output as a bind mount, so the directory itself
  // must never be removed; only its children are cleared.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  // Mirror the gate locally so a bad edit fails here, not at grading:
  // one line, not only white space, 1 to 199 characters with the newline.
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry is only white space");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters, gate allows 1 to 199`);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must be one complete sentence ending in a period");
  }
}

function main(): void {
  const entry = TAKE + "\n";
  validate(entry);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  clearChildren(dir);
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

main();
