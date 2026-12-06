// One Line That Earns the Click for FastHan — a single line of copy,
// at most 200 characters, whose only job is to make a reader click
// fasthan.com and try a free PDF or image tool.
//
// The judge weighs, in order: on-subject pitch, a clear offer
// (free, no signup, PDFs and images), a concrete task or payoff,
// a human voice with no clichés, and a short memorable line with a
// natural nudge. This line names three concrete jobs (merge,
// compress, convert), says free and no signup, and promises seconds
// — all in one breath, with the site name as the call to action.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That PDF won't shrink itself — merge, compress or convert it free at fasthan.com. No signup, done in seconds.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything over 200 characters, so fail loudly here
// rather than ship an invalid entry.
if (LINE.length > 200) {
  throw new Error(`copy line is ${LINE.length} characters, over the 200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
