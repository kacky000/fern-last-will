import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A neglected houseplant, one line, maximum drama.
const LIMIT = 140;
const text = "I dropped three leaves as a cry for help and you vacuumed them. Fine. My will leaves the windowsill to the cactus.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
