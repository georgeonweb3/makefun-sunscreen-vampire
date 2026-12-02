// Sell Sunscreen to a Vampire — make.fun program/v1 entry (Node 22).
// Tournament winner B2 revised after live-field check: Tuesday + survived-everything
// already in field; hunters + careless sunrise + their job ships for freshness.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "You dodged hunters for 400 years. SPF 50 keeps one careless sunrise from finishing their job.";

const MAX_CHARS = 199;
const MAX_WORDS = 30;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`gate: ${words} words, max ${MAX_WORDS}`);
  if (/[\[\](){}]/.test(text)) throw new Error("brief: stage-direction punctuation found");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
