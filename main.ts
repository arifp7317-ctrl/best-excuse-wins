// Best Excuse Wins — a program that writes one killer excuse line.
//
// The line is a single sentence: an excuse for missing a deadline that
// sounds like something a real person would say out loud, with a specific
// detail (a toddler, a renamed file) and a surprise turn at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished the report, then my toddler renamed the file 'asdfghjkl' and now it only opens in her imagination.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Refuse to write an invalid line rather than
// submitting one the scorer would reject.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
