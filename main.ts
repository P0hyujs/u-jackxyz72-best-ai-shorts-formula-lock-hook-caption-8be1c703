import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "0-2s: alarm 06:00, $412->$438, 'My AI traded while I slept.' " +
  "CAPS word-by-word bold white, yellow $/nums, bottom. " +
  "MAP: 02:00 buy, 03:30 sell, 05:00 stake, 16s loss, 24s balance + " +
  "'Tomorrow: red day?' TOOLS: CapCut/ElevenLabs 9:16. " +
  "SERIES: answer yesterday's Q, plant the next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
// Gate self-check (RULES.txt): entry.txt must be UTF-8 text of 1-280 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-280`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
