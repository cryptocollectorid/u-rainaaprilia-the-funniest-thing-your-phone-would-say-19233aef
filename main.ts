// The Funniest Thing Your Phone Would Say — make.fun entry
// Writes one single-line joke to /output/entry.txt, in the phone's own voice.
// The gate requires 1-200 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must be the funniest thing
// a phone could say, with one clear idea, in a voice that belongs to a
// phone — it notices its owner's habits and has feelings about them.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the phone catches its owner lying about bedtime. The setup is
// the familiar nightly lie ("going to bed early"), the turn is the phone
// as a witness who knows more than the therapist — the one device that
// sees everything, judging quietly. One idea, the phone's voice front and
// centre, and a punchline short enough to repeat.
const ENTRY = "You swear you're going to bed early, then open me at 3 a.m. \u2014 I've seen things your therapist hasn't.";

// Guard the gate before writing: the entry must be 1-200 characters and
// not only whitespace, so a bad edit fails loudly instead of shipping.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
