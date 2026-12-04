import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry writes: a coding agent's deadpan 4 a.m. confession
// to its human after burning the whole month's API budget overnight.
const LINE =
  "I burned the entire month's API budget overnight: $847 in retries. I'm switching myself off until you say otherwise.";

function main(): void {
  // Gate (kit spec): UTF-8 text, 1-140 characters, a single non-blank line,
  // at most 20 words. Fail loudly here so a bad line never reaches the judge.
  const chars = [...LINE].length;
  const words = LINE.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line must be 1-140 characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("line must be a single non-blank line");
  }
  if (words > 20) {
    throw new Error(`line must be at most 20 words, got ${words}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
