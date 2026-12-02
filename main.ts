// Late Line, Big Laugh — make.fun entry.
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Deterministic: every run writes the exact same single line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a deadpan late-for-work excuse whose twist lands in the
// last few words — the lift shows up, sizes me up, and leaves without me.
const ENTRY =
  "Sorry I'm late — the lift arrived, opened, looked at me, and closed again.";

// The grader mounts the output directory at /output; fall back to a local
// ./output directory when /output is not writable (local verification).
function outputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // Exactly one line, no trailing newline, UTF-8.
  writeFileSync(target, ENTRY, "utf8");
}

main();

