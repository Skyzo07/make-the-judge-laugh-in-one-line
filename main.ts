// Make the Judge Laugh in One Line — u-email-baru-make-the-judge-laugh-in-one-line-791ccb21
// One line about a silent retreat, 121 characters. The joke's turn: kicked out
// of a silent retreat not for speaking, but for thinking too loudly — and the
// punch lands on the last words, the inner monologue with no mute button.
// The program writes the joke to /output/entry.txt (the competition's gate)
// and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I went to a silent retreat and got kicked out for thinking too loudly — apparently my inner monologue has no mute button.";

// Guard the gate: the entry must be 1–200 characters, one line.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`entry is ${JOKE.length} chars; must be 1–200, one line`);
}

// The gate reads /output/entry.txt: 1–200 characters of UTF-8 text.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

console.log(JOKE);
