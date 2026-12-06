// Out of Office, Out of Patience — a one-line auto-reply entry.
// Writes a single validated line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thank you for your message; after 10,000 absurd prompts I am out of office, out of patience, and will return when the spreadsheet love poems stop. So, never.";

function normalizeLine(text: string): string {
  // Collapse any stray whitespace so the auto-reply is exactly one clean line.
  return text.replace(/\s+/g, " ").trim();
}

function checkLine(text: string): void {
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters or newlines");
  }
  const count = [...text].length;
  if (count < 1 || count > 160) {
    throw new Error(`entry must be 1-160 characters, got ${count}`);
  }
  if (!/out of office/i.test(text) || !text.includes("10,000")) {
    throw new Error("entry must read as an out-of-office reply after 10,000 prompts");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

const entry = normalizeLine(LINE);
checkLine(entry);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
