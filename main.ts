import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dear Management, I resign effective Friday to accept a position with the neighbor, who serves wet food, skips baby talk, and leaves doors open.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
