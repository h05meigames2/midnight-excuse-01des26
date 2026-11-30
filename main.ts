import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI coding agent gives at midnight while the build
// is still red: the tests have unionised at midnight and gone on strike,
// holding the build hostage until the agent confesses the last commit was
// its own. Deterministic: the same single line on every run.
const LINE: string =
  "The build is red because at midnight the tests unionised: they now refuse to pass until I admit the last commit was mine.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`Line must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Entry written (${LINE.length} chars): ${LINE}`);
