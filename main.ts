// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
// Writes a single sales line (1-199 chars) to /output/entry.txt.
// Deterministic, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Vampire, eternity is wasted indoors: one bottle of SPF 100 buys you brunch, beach days, and daylight — no sunburn, just you, outside at last.";

// Gate check: entry must be a single non-blank line of 1-199 UTF-8 chars.
// Fail before writing anything, so an invalid entry never lands in /output.
const lineChars = [...LINE].length;
if (
  lineChars < 1 ||
  lineChars > 199 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim().length === 0
) {
  console.error(
    `Invalid entry line: ${lineChars} chars, single-line=${!LINE.includes("\n") && !LINE.includes("\r")}, non-blank=${LINE.trim().length > 0}.`,
  );
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
