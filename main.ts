import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const CHAR_LIMIT = 160;
const ENTRY_TEXT = "Sorry I'm late—my blazer wouldn't button, so I spent twenty minutes rethinking my entire diet before spotting \"Greg\" on the dry-cleaner tag.";

function writeEntry(): void {
  const charCount = [...ENTRY_TEXT].length;
  if (charCount === 0 || charCount > CHAR_LIMIT) {
    throw new Error(`Entry length ${charCount} outside 1..${CHAR_LIMIT}`);
  }
  if (ENTRY_TEXT.includes("\n") || ENTRY_TEXT.includes("\r")) {
    throw new Error("Entry must be a single line with no trailing newline");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const destination = resolve(outDir, "entry.txt");
  writeFileSync(destination, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(destination, 0o644);
  }
}

writeEntry();
