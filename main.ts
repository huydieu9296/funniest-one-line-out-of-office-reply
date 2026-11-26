// Validator for the funniest one-line out-of-office reply.
// Reads entry.txt next to this script, checks it is a single line of at most
// 200 characters, and writes it to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const entry = readFileSync(entryPath, "utf8").trim();

if (entry.length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
if (entry.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (entry.length > 200) {
  console.error(`entry is ${entry.length} characters, over the 200 limit`);
  process.exit(1);
}

// Count code points as well as UTF-16 units, so multi-byte characters
// cannot sneak past the limit under a different counting method.
const codePoints = [...entry].length;
if (codePoints > 200) {
  console.error(`entry is ${codePoints} code points, over the 200 limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");
console.log(`OK: ${entry.length} characters -> ${outPath}`);
console.log(entry);
