// Keeps every benchmark result as evidence in the repository: the chart as SVG and PNG, the raw rows,
// and each run's answer, tool calls and checks. bench/results is ignored by git, so this is what stays.
// Usage: node bench/evidence.mjs [stamp ...]   (no stamp: every result file in bench/results)
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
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

// The index lists every kept result, newest first, with the headline numbers of each setup.
const kept = (existsSync(OUT) ? readdirSync(OUT) : []).filter((d) => existsSync(join(OUT, d, 'results.json'))).sort().reverse();
const lines = ['# Benchmark evidence', '', 'Each folder holds one benchmark run as it came out: `benchmark.png` and `benchmark.svg` are the chart, `results.json` has every run with each check, and `runs/` has each run\'s final answer, tool calls and checks. `index.html` shows the files each setup produced. Made by `node bench/evidence.mjs` from `bench/results`.', '', '| Run | Tasks | Setup | Checks passed | Cost per task | Time per task | Subagents per task |', '| --- | --- | --- | --- | --- | --- | --- |'];
for (const d of kept) {
  const j = JSON.parse(readFileSync(join(OUT, d, 'results.json'), 'utf8'));
  const tasks = [...new Set(j.rows.map((r) => r.task))].join(', ');
  for (const m of j.summary) {
    // Older results did not record subagents, so they are counted from the tool calls each run kept.
    const mine = j.rows.filter((r) => r.mode === m.mode && !r.failed);
    const count = (r) => ('agents' in r ? r.agents : (() => { const t = join(OUT, d, 'runs', r.task, r.mode + '-' + (r.run || 1), 'trace.txt'); return existsSync(t) ? (readFileSync(t, 'utf8').match(/^(Agent|Task) /gm) || []).length : NaN; })());
    const n = mine.map(count);
    const agents = n.some(Number.isNaN) ? 'not recorded' : String(Math.round((10 * n.reduce((a, b) => a + b, 0)) / (n.length || 1)) / 10);
    lines.push(`| [${d}](${d}/benchmark.png)${j.regraded ? ' (regraded, see below)' : ''} | ${tasks} | ${m.mode} | ${m.score}% (${m.runs} runs${m.failed ? ', ' + m.failed + ' failed' : ''}) | $${m.cost.toFixed(2)} | ${m.seconds} s | ${agents} |`);
  }
}
// A result graded again after a check was found unfair says so, with the reason. The first grading is kept next to it as results-first-grading.json.
for (const d of kept) { const j = JSON.parse(readFileSync(join(OUT, d, 'results.json'), 'utf8')); if (j.regraded) lines.push('', '**' + d + '** was graded again on ' + j.regraded.at.slice(0, 10) + ' with the same checks for every setup; the first grading is in results-first-grading.json. ' + j.regraded.reason); }
writeFileSync(join(OUT, 'README.md'), lines.join(NL) + NL);
console.log('Wrote ' + join(OUT, 'README.md'));
