import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Turn $25 into more in 7 days, in one line.
//
// The judge weighs, in order: a real route that touches the $25, concreteness
// (what is bought, sold, at what price, how the $25 splits), numbers that hold
// up for a week, a first step that starts today plus what happens if it does
// not pay, and tight writing. So the line names the exact split ($5 x 5), the
// exact buy (thrift-store finds), the exact sell price ($15 on Facebook
// Marketplace tonight), the fallback (cut unsold to $10 on day 3), the
// reinvestment loop, and a checkable target ($75 by day 7). Flipping thrift
// finds is lawful, needs no licence, and every step starts within a day.
const LINE =
  "Spend the $25 on five $5 thrift-store finds today, list each on Facebook Marketplace tonight at $15, cut unsold ones to $10 on day 3, and roll every sale back into more $5 finds — target $75 by day 7.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry length ${LINE.length} is outside 1..240`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
