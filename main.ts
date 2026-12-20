// MOM IS NOT SHOUTING
// Writes a one-line text from a mom who just learned to text (max 120 characters).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 120;
const entry =
  "HELLO SWEETIE THIS IS MOM THE PHONE SAYS I AM SHOUTING BUT I AM NOT LOVE YOU CALL YOUR AUNT";

if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(`Entry is ${entry.length} characters, over the ${MAX_CHARS} cap`);
}

if (entry !== entry.toUpperCase()) {
  throw new Error("Mom's text must stay in full caps for authenticity");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry + "\n", "utf8");

const readBack = readFileSync(target, "utf8").replace(/\r?\n$/, "");
if (readBack !== entry) {
  throw new Error("Read-back does not match the entry line");
}
console.log(entry);
console.log(`(${entry.length}/${MAX_CHARS} characters -> ${target})`);
