// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// Writes a single-line defense of a strange food pairing to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pickles in a milkshake aren't a stunt — the cold keeps the pickle crisp, the salt makes the sugar taste louder, and the crunch lands like a punchline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
