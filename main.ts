// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
//
// The excuse reframes over-engineering as blame insurance: the config exists not to print, but to convene a post-mortem. Agent voice, config and hello world both central.
//
// The gate accepts 1 to 300 characters of UTF-8 text and rejects
// whitespace-only output, so this program validates its line before
// writing it rather than submitting something invalid.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "The 400 lines aren't for Hello World; they're so when it breaks in production, the config can hold a meeting about which of us was responsible.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 300 || line.trim().length === 0) {
    throw new Error(`entry is ${line.length} characters; gate needs 1-300`);
  }
}

function persist(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), ENTRY, 'utf8');
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
persist(outDir);
if (outDir !== 'output') {
  try { persist('output'); } catch { /* mounted dir is the one that counts */ }
}
