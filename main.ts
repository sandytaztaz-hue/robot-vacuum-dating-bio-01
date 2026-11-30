import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The bio lives beside this script; only the first non-blank line counts.
const source = join(here, "entry.txt");
const raw = readFileSync(source, "utf8");
const lines = raw.split(/\r?\n/);
const line = lines.find((entry) => entry.trim().length > 0) ?? "";
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
