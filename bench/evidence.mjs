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

// The index is tables only: one row per kept result, one column per setup, newest first.
// A setup is base, or a version of the skills: the skills mode of a result carries its version in `skill`,
// and merged screen results name the version as the mode, such as v2.0.0.
const kept = (existsSync(OUT) ? readdirSync(OUT) : []).filter((d) => existsSync(join(OUT, d, 'results.json'))).sort().reverse();
const sum = (rows, k) => rows.reduce((n, r) => n + (r[k] || 0), 0);
// Drafts measured on the way to a release keep their own column.
const DRAFT = { 'hook-fix': 'v2.1.0 draft, hook fix only', lean: 'v2.1.0 draft, short SKILL.md' };
const setup = (j, mode) => { const v = mode === 'skills' ? j.skill || '' : mode; return mode === 'base' ? 'Claude Code alone' : DRAFT[v] || ('awesome-agent-skills ' + v).trim(); };
const all = { tasks: [], screens: [] };
for (const d of kept) {
  const j = JSON.parse(readFileSync(join(OUT, d, 'results.json'), 'utf8'));
  const screen = d.startsWith('visual-');
  const modes = [...new Set(j.rows.map((r) => r.mode))];
  const cell = {};
  for (const m of modes) {
    if (screen) { const rows = j.rows.filter((r) => r.mode === m); cell[setup(j, m)] = sum(rows, 'passed') + '/' + sum(rows, 'total') + ', $' + sum(rows, 'cost').toFixed(2) + ', ' + Math.round(sum(rows, 'seconds') / 60) + ' min'; }
    else { const x = j.summary.find((y) => y.mode === m); cell[setup(j, m)] = x.score + '%' + (x.failed ? ' (' + x.failed + ' failed)' : '') + ', $' + x.cost.toFixed(2) + ', ' + x.seconds + ' s'; }
  }
  all[screen ? 'screens' : 'tasks'].push({ d, link: d + (screen ? '/README.md' : '/benchmark.png'), regraded: j.regraded, tasks: ((t) => (t.length > 5 ? t.length + ' tasks' : t.join(', ')))([...new Set(j.rows.map((r) => r.task))].sort()), runs: j.runsPerTask || 1, cell });
}
const table = (list) => {
  const cols = [...new Set(list.flatMap((r) => Object.keys(r.cell)))].sort((a, b) => (a === 'Claude Code alone' ? -1 : b === 'Claude Code alone' ? 1 : a.localeCompare(b)));
  return ['| Run | Tasks | Runs | ' + cols.join(' | ') + ' |', '| --- | --- | --- |' + cols.map(() => ' --- |').join(''), ...list.map((r) => `| [${r.d}](${r.link})${r.regraded ? ' r' : ''} | ${r.tasks} | ${r.runs} | ` + cols.map((c) => r.cell[c] || '').join(' | ') + ' |')];
};
const lines = ['# Benchmark evidence', '', '## Everyday tasks', '', 'Share of checks passed, then cost and time per task.', '', ...table(all.tasks), '', '## Screens checked in a browser', '', 'Checks passed, then cost and time for all screens together.', '', ...table(all.screens), '', 'r graded again after a check was fixed, first grading in results-first-grading.json. Runs before 2026-12-13 are in the git history. They ran inside the home folder, so the user\'s own CLAUDE.md reached every setup.'];
writeFileSync(join(OUT, 'README.md'), lines.join(NL) + NL);
console.log('Wrote ' + join(OUT, 'README.md'));
