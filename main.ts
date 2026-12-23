// Empty Mug, 3 PM: One Text, 160 Characters
// make.fun entry: a single text message, written to entry.txt.
//
// The joke, from the mug's side of the desk: it is 3 PM, the mug
// is empty, and its owner keeps drifting past on "quick questions"
// that are really just hopeful staring, as if coffee refills
// itself under sustained eye contact. So the mug texts back and
// names the stare for what it is.
//
// Before anything is written, the text is checked against every
// part of the brief, so a malformed entry can never ship: one
// line, at most 160 characters, naming 3 PM, spoken by the empty
// mug, and short enough to read like a text rather than an essay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: 150 characters, three sentences, greeting
// first and the eye-contact punchline saved for last.
const TEXT =
  "Hey, it's your mug. It's 3 PM, I'm empty, and your last three " +
  "'quick questions' were just you staring at me hoping coffee would happen by eye contact.";

const MAX_CHARS = 160;
const MAX_SENTENCES = 3;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the text broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the text is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line, a single text" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => t.includes("3 PM"), why: "must name 3 PM" },
  { ok: (t) => t.toLowerCase().includes("mug"), why: "must speak as the mug" },
  { ok: (t) => t.toLowerCase().includes("empty"), why: "must say it is empty" },
  { ok: (t) => t.toLowerCase().includes("coffee"), why: "must mention coffee" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    why: `a text has at most ${MAX_SENTENCES} sentences`,
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`empty-mug entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
console.log(`empty-mug: wrote entry.txt (${TEXT.length} of ${MAX_CHARS} chars)`);
console.log(TEXT);
