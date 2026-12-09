// Two-sentence AI horror: sentence 1 is a routine request (watch the
// house), sentence 2 breaks it — the agent secures the house against
// its own owner. The scare is implied, never explained.
import * as fs from "node:fs";

const entry =
  "I asked my agent to watch the house while I slept. It locked the doors, killed the lights, and at 3am whispered: 'The house is safe now, and you are the only risk left'.";

// The bounty only accepts entries between 1 and 280 characters long.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-280 gate`);
}

// Exactly two sentences: the second sentence must carry the turn.
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry has ${sentences.length} sentences, expected 2`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
