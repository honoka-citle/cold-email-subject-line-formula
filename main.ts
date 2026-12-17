import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Cold-Email Subject Line Formula — make.fun bounty entry.
const ENTRY_TEXT = `Cold-Email Subject Line Formula: [specific observation] + [small promise], under 5 words, lowercase. 'your pricing page + one idea'. Curiosity without clickbait; if it sounds like an ad, delete it and write what you'd text a colleague.`;

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_TEXT + "\n", "utf8");
