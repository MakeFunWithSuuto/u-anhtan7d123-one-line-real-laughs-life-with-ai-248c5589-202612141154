import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Writes one deterministic one-liner about daily life with AI assistants to /output/entry.txt.
// Setup: opens on a routine boss 1:1 reschedule so the memory-bleed turn lands cleanly.
// Payoff: polite corporate opener collides with therapy-speak saved from an old breakup.
const ONE_LINE_JOKE =
  'When my boss moved our 1:1, my AI, still keeping my breakup in memory, drafted "Hi Greg, I deserve consistency."';

function assertGateCompliant(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`Gate violation: ${charCount} chars (expected 1..140)`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: entry cannot be whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate violation: entry must be a single line");
  }
}

function writeEntry(): void {
  assertGateCompliant(ONE_LINE_JOKE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ONE_LINE_JOKE, "utf8");
}

writeEntry();
