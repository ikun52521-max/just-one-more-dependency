import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My context window can't hold `n % 2`, so I installed is-odd — it brought 312 transitive packages and a maintainer who vanished in 2019. Totally the lighter option.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
