// One Line Only: Your Cat's Honest Review of You
// Writes exactly one line (<=120 chars) to /output/entry.txt.
// Deterministic: no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: food's late, doors stay locked, and calls my 3 a.m. zoomies 'a problem' — from the laptop I let him borrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
