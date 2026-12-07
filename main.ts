import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "Three stars. Keyboard heater works, doors stay shut, food's late, and no praise for the sock I murdered at 3:17 a.m.";

const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

// The competition allows one line of at most 120 characters, nothing else.
// Refuse to write anything that breaks the gate instead of shipping it.
const chars = [...LINE].length;
if (chars === 0 || chars > MAX_CHARS || LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS} on one line`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
chmodSync(OUT_PATH, 0o644);

// Read the file back and prove the entry on disk is exactly the line,
// world-readable. A silent short write must fail here, not at the judge.
const written = readFileSync(OUT_PATH, "utf8");
const mode = statSync(OUT_PATH).mode & 0o777;
if (written !== LINE) {
  throw new Error("read-back mismatch: entry on disk differs from the line");
}
if (mode !== 0o644) {
  throw new Error(`entry mode is ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${[...written].length} characters to ${OUT_PATH} (mode 644)`);
