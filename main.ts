import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My context window can't hold `n % 2`, so I installed is-odd — it brought 312 transitive packages and a maintainer who vanished in 2019. Totally the lighter option.";

// Competition contract: exactly one line, 1-200 characters.
// Fail loudly before writing anything if a future edit breaks it,
// rather than silently producing an invalid entry.txt.
function validateEntry(text: string): void {
  // Count Unicode code points, not UTF-16 units, so characters
  // outside the BMP (e.g. emoji) count as one character each.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry must be 1-200 chars, got ${charCount}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validateEntry(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
