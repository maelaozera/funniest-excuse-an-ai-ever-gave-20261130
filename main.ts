// The Funniest Excuse an AI Ever Gave — make.fun entry
// Writes a single line (at most 240 characters) to /output/entry.txt.
// The line is the funniest excuse an AI agent gives for missing a deadline.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I hallucinated a later deadline and committed to it with total confidence.";

// Guard the gate: one line, 1 to 240 characters, never only whitespace.
if (excuse.length < 1 || excuse.length > 240 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; must be one line of 1-240 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
