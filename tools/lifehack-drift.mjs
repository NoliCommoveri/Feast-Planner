// Compares the rule files copied from Lifehack (CLAUDE.md 1d) with Lifehack's own copies.
// Run by the weekly GitHub Action with Lifehack checked out beside this repo; prints the
// files that differ and exits 1 if any do. Jen never runs it.
//   node tools/lifehack-drift.mjs <path to a Lifehack checkout>
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const COPIED = ['dates', 'holydays', 'families', 'tithes', 'pay', 'recurrence', 'feast', 'study', 'bible', 'feel', 'weight', 'merge', 'hlc', 'crypto', 'keyring', 'cogwa', 'photos']
  .map((n) => `public/js/core/${n}.js`);

export function drift(lifehackDir, here = '.') {
  return COPIED.filter((f) => {
    const theirs = join(lifehackDir, f);
    return !existsSync(theirs) || readFileSync(theirs, 'utf8') !== readFileSync(join(here, f), 'utf8');
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = process.argv[2];
  if (!dir) { console.error('usage: node tools/lifehack-drift.mjs <lifehack checkout>'); process.exit(2); }
  const out = drift(dir);
  if (out.length) { console.log(out.join('\n')); process.exit(1); }
  console.log(`All ${COPIED.length} copied files match Lifehack.`);
}
