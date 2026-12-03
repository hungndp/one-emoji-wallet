// One Emoji for Your Wallet Today — make.fun bounty entry.
// Writes exactly one emoji to /output/entry.txt (no trailing newline)
// and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The wallet mood on Dec 3, 2026: Bitcoin flushed ~9% in a day, the
// whole book bled, and the chart points one way only — down. One emoji,
// no words, no punctuation, nothing else.
const EMOJI = "📉";

function buildLine(): string {
  return EMOJI;
}

const LINE = buildLine();
const CHAR_LIMIT = 280; // chars — the gate caps the file at 280

// Character count in code points, so an emoji counts as one character
// the way the gate counts it.
function charCount(line: string): number {
  return [...line].length;
}

function checkLine(line: string): void {
  if (charCount(line) < 1 || charCount(line) > CHAR_LIMIT) {
    throw new Error(`line is ${charCount(line)} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // Exactly one emoji and nothing else: one grapheme, no letters,
  // no digits, no punctuation, no second emoji.
  if ([...line].length !== 1) {
    throw new Error("line must be exactly one emoji");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
