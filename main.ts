import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one final boss name, 1-3 words, 1-60 characters.
const BOSS_NAME = "Saint Catastrophe";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), BOSS_NAME, "utf8");
