// Funniest Excuse for Sleeping Through Your Alarm (one-liner entry)
// slug: u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c; writes $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I told my smart speaker 'snooze for five' at 6; it heard 'five hours' and proudly kept time while I slept.";
const MAX_CHARS = 140;

function validate(text: string): number {
  const chars = [...text].length;
  const ok = chars >= 1 && chars <= MAX_CHARS && !text.includes("\n");
  if (!ok) throw new Error(`gate failed: ${chars} chars`);
  return chars;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = validate(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
