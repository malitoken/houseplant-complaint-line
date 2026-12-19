// Houseplant's One-Line Complaint — make.fun one-liner bounty
// Why it works: it reads like an actual text — lowercase, polite, lethal.
// The fern skips begging and goes straight to estate planning, and the
// cactus inheriting the good sunlight "who did nothing to deserve it"
// turns a week of neglect into a family inheritance dispute.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 160;
const line =
  "hi, it's the fern. seven days without water, so I've written my will: the good sunlight goes to the cactus, who did nothing to deserve it.";

// Guards: the bounty wants exactly one line, within the character cap,
// and recognizably a houseplant texting after a week without water.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!/fern/i.test(line) || !/without water/i.test(line) || !/cactus/i.test(line)) {
  throw new Error("entry lost the unwatered-houseplant premise");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
