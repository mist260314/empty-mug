// Empty Mug, 3 PM: One Text, 160 Characters
// (make.fun entry — one text message, written out as entry.txt)
//
// The premise: at 3 PM the mug is empty, its owner keeps drifting
// past it on "quick questions", and every pass is really the same
// hopeful stare — as if coffee refills itself under eye contact.
// So the mug finally texts back and says the quiet part out loud.
// This program checks the text against the brief (single line,
// 160 characters at most, names 3 PM, speaks as the empty mug)
// before writing it, so the entry can never ship malformed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Hey, it's your mug. It's 3 PM, I'm empty, and your last three " +
  "'quick questions' were just you staring at me hoping coffee would happen by eye contact.";

const MAX_CHARS = 160;

function checkBrief(text: string): void {
  const problems: string[] = [];
  if (text.length === 0) problems.push("the text is empty");
  if (text.length > MAX_CHARS) problems.push(`too long: ${text.length} of ${MAX_CHARS} chars`);
  if (/[\r\n]/.test(text)) problems.push("must be a single text, one line");
  if (text.trim() !== text) problems.push("surrounding whitespace is not allowed");
  if (!text.includes("3 PM")) problems.push("must name 3 PM");
  if (!text.toLowerCase().includes("mug")) problems.push("must come from the mug");
  if (!text.toLowerCase().includes("empty")) problems.push("must say the mug is empty");
  if (!text.toLowerCase().includes("coffee")) problems.push("must mention the coffee");
  if (problems.length > 0) {
    throw new Error(`empty-mug entry rejected: ${problems.join("; ")}`);
  }
}

checkBrief(TEXT);

// A text message, not an essay: at most three sentences, so the
// eye-contact punchline lands as the last thing read.
const sentences = TEXT.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length > 3) {
  throw new Error(`empty-mug entry rejected: ${sentences.length} sentences, a text has at most 3`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
console.log(`empty-mug: wrote entry.txt (${TEXT.length} chars)`);
console.log(TEXT);
