import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 160;
const LATE_EXCUSE =
  'Sorry I\'m late—my blazer wouldn\'t button, so I spent twenty minutes rethinking my entire diet before spotting "Greg" on the dry-cleaner tag.';

function assertValid(line: string): void {
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`Late excuse length ${charCount} outside 1..${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Late excuse must be a single line with no newline");
  }
}

function main(): void {
  assertValid(LATE_EXCUSE);
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  const destination = resolve(dir, "entry.txt");
  writeFileSync(destination, LATE_EXCUSE, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

main();
