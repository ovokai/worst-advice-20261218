// One Line: The Worst Advice You Ever Actually Followed
// Writes a single confession line (<=140 chars) to entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Revision: swapped the generic timeshare gag for a concrete cost —
// bad DIY advice, three floods, and ducks with naming rights.
const line =
  "Dad said 'never pay a plumber, YouTube is free' — three floods later my kitchen is legally a pond, and the ducks have naming rights.";

mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}
const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
console.log(`(${line.length} chars)`);
