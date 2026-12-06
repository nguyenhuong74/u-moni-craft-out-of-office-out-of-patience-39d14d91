// Out of Office, Out of Patience — a one-line auto-reply entry.
// Writes a single validated line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thank you for your message; I am out of office after 10,000 prompts and will return when someone apologizes for the spreadsheet love poems. So, never.";

function checkLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...text].length;
  if (count < 1 || count > 160) {
    throw new Error(`entry must be 1-160 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

checkLine(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
