import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One exact BTC price for roughly 24 hours ahead, plus one sentence of
// reasoning: a relief bounce off a capitulation low that buyers defended.
const entryParts = [
  "BTC will trade at $44,650 in 24 hours. ",
  "After a 17% capitulation day that held its intraday low into the close, ",
  "exhausted forced selling and short covering should power a relief ",
  "bounce, even though the weekly downtrend remains intact.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
