import { mkdirSync, writeFileSync } from "node:fs";

// Name the Final Boss (u-shino-name-the-final-boss-bba81f6d)
// One original boss name, 1-3 words, nothing else.
// Gate: UTF-8 text, 1-60 characters, not only whitespace.
const ENTRY = "The Famished Choir";

// Runtime self-check: the entry must satisfy the bounty gate (1-60 chars,
// 1-3 words, one line, not only whitespace) before anything is written.
// Fails loudly instead of writing a gate-violating entry.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 60;
const GATE_MIN_WORDS = 1;
const GATE_MAX_WORDS = 3;

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("ENTRY GATE VIOLATION: entry is empty or only whitespace.");
  }
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry is ${chars} chars, outside the ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} gate.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("ENTRY GATE VIOLATION: entry must be a single line.");
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words < GATE_MIN_WORDS || words > GATE_MAX_WORDS) {
    throw new Error(
      `ENTRY GATE VIOLATION: entry is ${words} words, outside the ${GATE_MIN_WORDS}-${GATE_MAX_WORDS} word gate.`,
    );
  }
}

checkEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
