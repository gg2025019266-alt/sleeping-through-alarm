// Sleeping through the alarm: one half-asleep excuse, printed and filed.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry, I got up at seven, showered, made coffee and left — all in a dream — then woke at nine hugging my pillow like a briefcase.";

console.log(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const inDir = process.env.MAKEFUN_INPUT_DIR;

if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "output.txt"), excuse + "\n");
}

if (inDir && existsSync(inDir)) {
  const target = outDir ?? inDir;
  mkdirSync(target, { recursive: true });
  for (const name of readdirSync(inDir)) {
    if (name.endsWith(".in")) {
      writeFileSync(join(target, name.slice(0, -3) + ".out"), excuse + "\n");
    }
  }
}
