// Make the AI judge feel thankful — hand-in program (Node 22, standard library only).
// Reads entry.txt from beside this file and writes it to /output/entry.txt.
// No network, no environment secrets, no dependencies.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(join(here, 'entry.txt'), 'utf8');

// The gate: 1–1000 Unicode code points, not only whitespace.
const points = [...text].length;
if (points < 1 || points > 1000 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 code points of non-whitespace text, got ${points}`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
