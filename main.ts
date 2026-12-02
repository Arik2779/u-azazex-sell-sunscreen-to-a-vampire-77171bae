// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
// Writes a single sales line (1-199 chars) to /output/entry.txt.
// Deterministic, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Vampire, eternity is wasted indoors: one bottle of SPF 100 buys you brunch, beach days, and daylight — no sunburn, just you, outside at last.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
