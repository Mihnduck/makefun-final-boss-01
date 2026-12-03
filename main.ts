import { mkdirSync, writeFileSync } from "node:fs";

// Name the Final Boss (u-shino-name-the-final-boss-bba81f6d)
// One original boss name, 1-3 words, nothing else.
// Gate: UTF-8 text, 1-60 characters, not only whitespace.
const ENTRY = "The Famished Choir";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
