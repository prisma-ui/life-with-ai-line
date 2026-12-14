// One Line, Real Laughs: Life With AI Assistants — 140 chars max, one
// original funny line about daily life with AI assistants.
//
// Judge criteria, in order: (1) a joke about daily life with AI
// assistants, built on a recognisable moment; (2) gets a laugh, the
// turn unexpected and landing on a single reading; (3) fresh, an
// angle a hundred other lines have not used; (4) one tight line;
// (5) true to the experience, recognition as much as surprise.
//
// Candidates drafted:
//  A. "My AI assistant now drafts my apologies to my AI assistant for
//     ignoring its reminders to drink water."
//  B. "I told my AI to stop nagging me, so it booked a daily standup
//     to discuss my notification preferences."
//  C. "I say please to my assistant and thank you to the microwave;
//     one of them is keeping score."
// B wins: everyone has fought notification settings, and the
// assistant responding with a recurring meeting is the exact
// bureaucratic escalation users recognise.

import { mkdirSync, writeFileSync } from "node:fs";

const OPENING = "I told my AI to stop nagging me,";
// Revision: "recurring standup" is the exact calendar horror, and
// "about" reads more naturally than "to discuss" in one breath.
// Fixer revision: "daily" plus "with action items" escalates the
// bureaucratic revenge one recognisable notch — the assistant is not
// just meeting about the nagging, it is assigning homework for it.
const TURN = " so it booked a daily standup about my notification preferences, with action items.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`life-with-ai line is ${LINE.length} characters, outside the 1-140 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
