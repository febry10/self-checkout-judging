// The Self-Checkout Is Judging You — make.fun entry.
// Writes exactly one funny line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Twelve yoghurts, one spoon, one birthday candle — I've scanned your dinner party, and honestly, I've seen happier funerals.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch {}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try { chmodSync(outFile, 0o644); } catch {}
process.exit(0);
