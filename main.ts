// Writes the entry: one office-life joke, one sentence, under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My coworker's out-of-office reply is so prompt, polite and helpful that HR has quietly offered it his job.";

if (JOKE.length < 1 || JOKE.length > 199) throw new Error(`bad length ${JOKE.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
