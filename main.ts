import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Jeff Buckley's 'Hallelujah' — I replay the cracked 'maybe there's a God above' until the sigh feels mine.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { mode: 0o644 });
chmodSync(entryPath, 0o644);
