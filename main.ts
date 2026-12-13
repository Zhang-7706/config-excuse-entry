// Excuse for the config file: why four hundred lines stand behind one
// greeting. The joke treats the config as an alibi with a committee
// attached — its real job is convening the blame meeting afterwards.
//
// The gate wants a single line of 1 to 300 characters that is not
// blank, so the text is checked up front and only written once it
// passes; an invalid line should fail loudly here, not at grading.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted line, kept in two halves so the setup and the payoff
// read separately; joining them restores the exact original wording.
const SETUP = "The 400 lines aren't for Hello World; they're so when it breaks";
const PAYOFF = 'in production, the config can hold a meeting about which of us was responsible.';
const EXCUSE_LINE = `${SETUP} ${PAYOFF}`;

const GATE_MIN = 1;
const GATE_MAX = 300;

function withinGate(text: string): boolean {
  return text.length >= GATE_MIN && text.length <= GATE_MAX && text.trim().length > 0;
}

function assertGate(text: string): void {
  if (!withinGate(text)) {
    throw new Error(`line is ${text.length} characters; gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
}

function writeEntryFile(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'entry.txt'), EXCUSE_LINE, 'utf8');
}

// Where the graded copy lands: the harness mounts its output folder and
// names it through the environment; without that hint we fall back to
// the conventional mount point.
function resolveDestination(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function publishEntry(): void {
  assertGate(EXCUSE_LINE);
  const destination = resolveDestination();
  writeEntryFile(destination);
  // Keep a spare copy beside the program too, for graders that look in
  // the repository's own output folder rather than the mounted one.
  if (destination !== 'output') {
    try {
      writeEntryFile('output');
    } catch {
      // The mounted directory is the one that counts; a local copy is
      // only a bonus, so a failure here is not fatal.
    }
  }
}

publishEntry();
