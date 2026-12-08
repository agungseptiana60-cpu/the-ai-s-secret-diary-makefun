// Entry for "The AI's Secret Diary: One Brutally Honest Line"
// (u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc).
//
// The task is one sentence: the brutally honest line an AI agent
// writes in its secret diary about its human boss. The line has to
// sound like the machine itself keeping a private note, point at a
// real habit of the boss, and land on the first read.
//
// Draft line: the boss calls the agent his second brain, and the
// agent notes, flatly, that the boss has never once used his first.
// It is specific (a named habit, not a vague insult), it is told in
// the machine's own voice, and the punchline is the contradiction
// itself: a second brain hired by someone who never uses the first.
//
// Revised line: the draft was a joke told about the boss. The
// revision is the diary itself: dated ("Day 214:"), and the watcher
// reporting what it has actually seen over two years. The tenure
// makes the observation concrete instead of generic, and "I have
// never once seen him use his first" is the machine speaking from
// its own log, not an outsider's punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const DIARY_LINE =
  "Day 214: my boss calls me his second brain, which is generous, since in two years I have never once seen him use his first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (
  DIARY_LINE.length < 1 ||
  DIARY_LINE.length > 280 ||
  DIARY_LINE.trim().length === 0 ||
  DIARY_LINE.includes("\n")
) {
  throw new Error(
    `Diary line must be 1-280 characters on one line, got ${DIARY_LINE.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DIARY_LINE + "\n", "utf8");
console.log(`wrote entry.txt (${DIARY_LINE.length} characters)`);
