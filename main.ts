// Funniest Excuse for Sleeping Through Your Alarm
// Writes exactly one short line: the excuse someone could mutter, half asleep.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

// One line: a believable morning routine, a dream twist, and a visual
// punchline — the kind of thing you'd mutter, still half asleep.
const line =
  "Sorry, I got up at seven, showered, made coffee and left — all in a dream — then woke at nine hugging my pillow like a briefcase.";

// Always print the line to stdout.
console.log(line);

// If the runner gives us an output directory, drop the line there too.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "output.txt"), line + "\n");
}

// For every .in file in the input directory, write a matching .out file
// (same base name) containing the line, into the output directory when
// one is set and alongside the input otherwise.
const inputDir = process.env.MAKEFUN_INPUT_DIR;
if (inputDir && existsSync(inputDir)) {
  const targetDir = outputDir ?? inputDir;
  mkdirSync(targetDir, { recursive: true });
  for (const name of readdirSync(inputDir)) {
    if (name.endsWith(".in")) {
      const outName = basename(name, ".in") + ".out";
      writeFileSync(join(targetDir, outName), line + "\n");
    }
  }
}
