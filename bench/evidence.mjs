// Keeps every benchmark result as local evidence: the chart as SVG and PNG, the raw rows,
// and each run's answer, tool calls and checks. Both bench/results and bench/evidence are ignored by git.
// Usage: node bench/evidence.mjs [stamp ...]   (no stamp: every result file in bench/results)
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NL = String.fromCharCode(10);
const HERE = dirname(fileURLToPath(import.meta.url));
const RESULTS = join(HERE, 'results');
const OUT = join(HERE, 'evidence');
const wanted = process.argv.slice(2);
const stamps = (existsSync(RESULTS) ? readdirSync(RESULTS) : []).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).filter((s) => !wanted.length || wanted.includes(s)).sort();

for (const s of stamps) {
  const r = spawnSync(process.execPath, [join(HERE, 'report.mjs'), join(RESULTS, s + '.json'), '--out', join(OUT, s)], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(s + ': ' + (r.stderr || '').trim().split(NL).pop()); process.exitCode = 1; } else console.log('kept ' + s);
  if (existsSync(join(RESULTS, s + '.json.orig'))) copyFileSync(join(RESULTS, s + '.json.orig'), join(OUT, s, 'results-first-grading.json'));
}

// The README of the repository shows the numbers, so no index is written here.
