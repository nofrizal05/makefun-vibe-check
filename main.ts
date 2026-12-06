/**
 * Vibe Check — one funny, specific line naming the vibe this codebase gives off.
 *
 * Entry for make.fun competition "Vibe Check"
 * (u-pucuys-vibe-check-d15fe71b).
 *
 * The program writes exactly one sentence — 1 to 199 characters, no padding —
 * to /output/entry.txt, where the sealed scorer reads it and the judge
 * compares it two at a time. Deterministic: the same line on every run.
 * Standard library only; no network, no randomness, no wall-clock.
 */

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "My codebase is a group project where one function named handleStuff does 90% of the work while the other four hundred functions just watch.";

function main(): void {
  // One sentence, no padding: strip surrounding whitespace, then hold the
  // line to the gate's own rules — 1 to 199 characters, a single line,
  // and not only white space — so an invalid line fails loudly here
  // instead of silently scoring 0 in the sealed scorer.
  const line: string = LINE.trim();
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (!/\S/.test(line)) {
    throw new Error("entry line must not be only white space");
  }
  mkdirSync("/output", { recursive: true });
  const outPath = "/output/entry.txt";
  writeFileSync(outPath, line, "utf8");
  // The file must be readable by the grader: mode 0644, never 0600.
  chmodSync(outPath, 0o644);
  console.log(line);
  console.log(`(wrote ${line.length} chars to ${outPath})`);
}

main();
