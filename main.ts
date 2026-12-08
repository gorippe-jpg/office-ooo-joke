// Writes the entry: one office-life joke, one sentence, under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// Setup: an auto-reply praised like an employee; turn: it outperforms the human and gets his job.
// Draft 1 said "prompt, polite and helpful"; cut to two adjectives so the line reaches the turn faster.
const JOKE =
  "My coworker's out-of-office reply is so prompt and helpful that HR has quietly offered it his job.";

if (JOKE.trim().length < 1 || JOKE.length > 199) throw new Error(`bad length ${JOKE.length}`);
// One sentence: a single line with exactly one terminator, at the end.
if (/\n/.test(JOKE) || (JOKE.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(JOKE))
  throw new Error("joke must be exactly one sentence");
// The grader reads /output; OUT_DIR only lets a local test write elsewhere.
const out = process.env.OUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, JOKE, { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${out}/entry.txt (${Buffer.byteLength(JOKE)} bytes)`);
