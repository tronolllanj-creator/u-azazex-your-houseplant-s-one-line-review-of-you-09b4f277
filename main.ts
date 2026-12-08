// MakeFun Code Competition Entrypoint
// Entry validated: output is 1-199 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "I have survived three winters of your aggressive space-heater blasts and your habit of feeding me cold coffee dregs simply to watch me writhe in chemical agony.";

if (!(
  LINE.length >= 1 &&
  LINE.length <= 199 &&
  LINE.trim().length > 0 &&
  !LINE.includes("\n")
)) {
  throw new Error("Validation failed");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf-8");

console.log(outputPath);
console.log(LINE.length);
