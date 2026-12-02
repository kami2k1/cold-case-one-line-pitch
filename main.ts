// COLD CASE — a one-line game pitch for make.fun's
// "Pitch a Game in One Line" bounty (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The entry is a single line of at most 140 characters. It has to do the work
// of a whole pitch: name the game, show its hook, and make a publisher's
// acquisitions editor want to play it before reading anything else.
//
// The pitch (123 characters, no trailing newline in the output file):
//
//   COLD CASE: solve murders by tasting the victim's last meal — every
//   flavour is a clue, and the killer seasoned the evidence.
//
// Why this line, word by word:
// - "COLD CASE" names the game and puns on the genre: a cold case is an
//   unsolved murder, and the meal in question is literally cold.
// - "solve murders by tasting the victim's last meal" is the whole game in
//   one clause: the mechanic (taste as detective vision) and the goal.
//   Tasting is a sense no detective game has built its loop around, so the
//   premise is original rather than a familiar genre with a new coat of paint.
// - "every flavour is a clue" makes the play concrete on a first read: the
//   player pictures themselves tasting, and each flavour mapping to a clue.
// - "the killer seasoned the evidence" closes with the twist and the joke:
//   the murderer tampered with the dish, so the cook is the suspect and the
//   evidence itself was cooked. No filler, no hype, no cliche.
//
// The program writes exactly that line to entry.txt. It is deterministic:
// the same line every run, so the two grading runs match byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "COLD CASE: solve murders by tasting the victim's last meal — every flavour is a clue, and the killer seasoned the evidence.";

// The grader mounts a fresh, writable /output and sets MAKEFUN_OUTPUT_DIR
// to it (in a container /output is the mount itself). Locally, run with
// e.g. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// The gate counts characters: 1 to 140, not only white space. Fail loudly
// rather than writing an entry the gate would refuse.
const length = [...PITCH].length;
if (length < 1 || length > 140 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${length} characters, must be 1-140`);
}

mkdirSync(outputDir, { recursive: true });
// No trailing newline: a newline is a character, and the line is the entry.
writeFileSync(entryPath, PITCH, "utf8");
console.log(`wrote ${entryPath} (${length} characters)`);
