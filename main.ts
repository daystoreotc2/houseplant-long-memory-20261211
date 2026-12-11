// The Houseplant's Long Memory — make.fun round 8 entry.
// Writes the one-line note to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Take your time — I've memorised the sound of your keys passing my pot, " +
  "rationed my last green leaf, and told the fern you meant well.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), note + "\n", "utf8");
process.stdout.write(note + "\n");
