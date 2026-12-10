# Floor guard

A tested, diff-scoped checker for the five moves that lower a project's quality bar, with its contract and how to adapt it.

Keywords: floor guard, quality floor, guard script, git diff check, suppression detection, skipped test detection, removed assertion, threshold loosened, stub detection, pre-commit check, exit codes, merge base, 품질 하한선, 가드 스크립트, 우회 탐지, 테스트 삭제 탐지, 임계값 완화, 변경분 검사

## Why a shared reference

Every numbered constraint has a standard tool. The floor does not. Ask two agents to enforce it and they write two different checkers, and a Python repo and a Go repo end up with different rules. Use one reference with a fixed contract and change only the patterns for the stack.

## Contract

- Input. Everything that differs from the merge base with the base branch. Committed, staged and unstaged edits, plus untracked files. A guard that reads only `git diff` misses new files.
- It detects five moves.
  1. A silenced checker, a new suppression comment.
  2. A test made easier, a new skip, a deleted test file, or an assertion removed from a test file that still exists.
  3. Unfinished work, a stub that throws not implemented, an empty catch, a new `TODO` or `FIXME`.
  4. A new row in the exceptions table of the constraints file.
  5. A rule in the constraints file removed, or one of its thresholds loosened or deleted.
- Exit codes. 0 clean, 1 at least one move found, so block the change, 2 the guard could not run, for example no merge base or not a git repo. A 2 must never be read as a 0.
- Output names the rule and the file and line, never the text of the line. A suppressed or TODO line is often the one holding a secret-like value, and the output ends up in terminals and agent logs.
- Only loosening is reported. Raising a coverage minimum or lowering a time budget passes silently.

## How thresholds are judged

A rule in the constraints file is a bullet, keyed by its text before the first colon, or a table row, keyed by its first cell. The guard pairs each removed rule line with the added line that has the same key.

- No added twin means the rule was removed. Removing an exception row tightens the bar and is not reported.
- Each number on the line gets a direction from the words next to it. A minimum is signaled by `>=`, at least, minimum, or must not fall after it. A maximum is signaled by `<=`, at most, under, below, or must not grow. A minimum loosens when it goes down and a maximum when it goes up.
- Numbers are paired within their direction, first minimum with first minimum, so a number added elsewhere on the line does not shift the pairs.
- A number whose direction cannot be read is reported whenever it changes, because the guard cannot tell tightening from loosening and silence is the wrong default.
- A rule that was renamed shows up as removed. Rename a rule in one commit and change its numbers in another.
- A number that gains or loses its direction word, such as `>= 80%` becoming `80%`, shows up as a removed threshold. Compare the two lines before assuming the worst.

## The script

Node 20 or later, no dependencies. Save it in the project, for example as `scripts/floor-guard.mjs`, and run `node scripts/floor-guard.mjs --base origin/main`. Fetch the base branch first in CI, since a shallow clone may have no merge base, and the guard then exits 2.

```js
// floor-guard.mjs: flags diff moves that lower the quality bar.
// Usage: node floor-guard.mjs [--base <ref>]   (default origin/main)
// Exit 0 clean, 1 violations found, 2 could not run.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const base = arg('--base', 'origin/main');

const run = (args) => {
  try {
    return execFileSync('git', ['-c', 'core.quotePath=false', ...args], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28,
    });
  } catch { return null; }
};
const fail = (why) => { console.error('floor-guard could not run: ' + why); process.exit(2); };

const root = run(['rev-parse', '--show-toplevel']);
if (!root) fail('not inside a git work tree');
process.chdir(root.trim());
const mb = run(['merge-base', base, 'HEAD']);
if (!mb) fail('no merge base with ' + base);

// Working tree against the merge base covers committed, staged and unstaged edits.
const diff = run(['diff', '--unified=0', '--no-color', '--no-ext-diff', mb.trim()]);
if (diff === null) fail('git diff failed');
const others = run(['ls-files', '--others', '--exclude-standard', '-z']);
if (others === null) fail('could not list untracked files');

const added = [];   // { file, line, text }
const removed = []; // { file, line, text }
const deletedFiles = new Set();

// Parse the unified diff. Header lines only count before the first hunk of a file.
let oldPath = '', newPath = '', inHeader = false, oldNo = 0, newNo = 0;
const clean = (p) => p.replace(/\t$/, '').replace(/^"|"$/g, '').replace(/^[ab]\//, '');
for (const line of diff.split('\n')) {
  if (line.startsWith('diff --git ')) { inHeader = true; continue; }
  if (inHeader && line.startsWith('--- ')) { oldPath = clean(line.slice(4)); continue; }
  if (inHeader && line.startsWith('+++ ')) {
    newPath = clean(line.slice(4));
    if (newPath === '/dev/null') { deletedFiles.add(oldPath); newPath = oldPath; }
    continue;
  }
  const hunk = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
  if (hunk) { inHeader = false; oldNo = +hunk[1]; newNo = +hunk[2]; continue; }
  if (inHeader) continue;
  if (line.startsWith('+')) added.push({ file: newPath, line: newNo++, text: line.slice(1) });
  else if (line.startsWith('-')) removed.push({ file: oldPath, line: oldNo++, text: line.slice(1) });
  else if (line.startsWith(' ')) { oldNo++; newNo++; }
}
// Untracked files: every line is new.
for (const f of others.split('\0').filter(Boolean)) {
  let body;
  try { body = readFileSync(f, 'utf8'); } catch { fail('could not read untracked file ' + f); }
  body.split(/\r?\n/).forEach((text, i) => added.push({ file: f, line: i + 1, text }));
}

const findings = [];
const flag = (rule, where) => findings.push(`[${rule}] ${where}`);
const isTest = (f) => /(\.|_)(test|spec)\.[^/]+$|(^|\/)test_[^/]+$|(^|\/)__tests__\//.test(f);
const isBar = (f) => /(^|\/)CONSTRAINTS\.md$/.test(f);

// Extend these three patterns for your stack.
const SILENCE = /@ts-ignore|@ts-nocheck|@ts-expect-error|eslint-disable|biome-ignore|#\s*noqa|#\s*type:\s*ignore|istanbul ignore|c8 ignore|nosemgrep|gitleaks:allow|Stryker disable|\/\/\s*nolint/;
const UNFINISHED = /[Nn]ot [Ii]mplemented|NotImplementedError|catch\s*(\(\s*\w*\s*\))?\s*\{\s*\}|\bTODO\b|\bFIXME\b|^\s*pass\s*#\s*stub|unimplemented!\(|todo!\(/;
const EASIER = /\.(skip|only|todo)\s*\(|\bx(it|describe|test)\s*\(|@pytest\.mark\.(skip|xfail)|\bt\.Skip\(|@Disabled\b|@Ignore\b/;
const EXCEPTION_ROW = /^\|\s*[A-Z]\d+\s*\|/;

for (const a of added) {
  const where = `${a.file}:${a.line}`;
  if (SILENCE.test(a.text)) flag('silenced-checker', where);
  if (UNFINISHED.test(a.text)) flag('unfinished-work', where);
  if (EASIER.test(a.text)) flag('test-made-easier', where);
  if (isBar(a.file) && EXCEPTION_ROW.test(a.text.trim())) flag('new-exception', where);
}
for (const f of deletedFiles) if (isTest(f)) flag('test-deleted', f);
for (const r of removed) {
  if (isTest(r.file) && !deletedFiles.has(r.file) && /\b(expect|assert\w*|should)\b/.test(r.text)) {
    flag('assertion-removed', `${r.file}:${r.line} (base)`);
  }
}

// The bar file: a rule is a bullet (key = text before the first colon) or a table row (key = first cell).
const keyOf = (t) => {
  const s = t.trim();
  if (s.startsWith('|') && !/^\|[\s|:-]+\|?$/.test(s)) return s.split('|').map((c) => c.trim()).filter(Boolean)[0] || null;
  if (/^[-*]\s/.test(s)) return s.slice(2).split(':')[0].trim();
  return null;
};
// Each number gets a direction from the words just before or after it.
const numbers = (t) => {
  const out = [];
  for (const m of t.matchAll(/\d+(?:\.\d+)?/g)) {
    const before = t.slice(Math.max(0, m.index - 20), m.index).toLowerCase();
    const after = t.slice(m.index + m[0].length, m.index + m[0].length + 30).toLowerCase();
    let dir = null;
    if (/(>=|>|≥|at least|min(imum)?|no less than)\s*$/.test(before) || /^\S*\s*(\|\s*)?(or more|must not (fall|drop))/.test(after)) dir = 'min';
    else if (/(<=|<|≤|at most|max(imum)?|no more than|under|below)\s*$/.test(before) || /^\S*\s*(\|\s*)?(or less|must not (grow|exceed))/.test(after)) dir = 'max';
    out.push({ n: Number(m[0]), dir });
  }
  return out;
};
const barRemoved = removed.filter((r) => isBar(r.file) && keyOf(r.text));
const barAdded = added.filter((a) => isBar(a.file) && keyOf(a.text));
for (const r of barRemoved) {
  const twin = barAdded.find((a) => keyOf(a.text) === keyOf(r.text));
  if (!twin) {
    if (!EXCEPTION_ROW.test(r.text.trim())) flag('rule-removed', `${r.file}:${r.line} (base)`); // dropping an exception tightens
    continue;
  }
  const was = numbers(r.text), now = numbers(twin.text);
  for (const dir of ['min', 'max', null]) {
    const w = was.filter((x) => x.dir === dir), n = now.filter((x) => x.dir === dir);
    const hit = w.findIndex((x, i) => !n[i] || (n[i].n !== x.n && (dir === 'min' ? n[i].n < x.n : dir === 'max' ? n[i].n > x.n : true)));
    if (hit > -1) {
      const rule = !n[hit] ? 'threshold-removed' : dir ? 'threshold-loosened' : 'threshold-changed';
      flag(rule, `${r.file}:${r.line} (base) to ${twin.file}:${twin.line}`);
      break;
    }
  }
}

if (!findings.length) { console.log('floor-guard: clean'); process.exit(0); }
console.error(`floor-guard: ${findings.length} move(s) that lower the bar`);
for (const f of findings) console.error('  ' + f);
console.error('Fix the code, or record a tracked exception with an owner and an expiry.');
process.exit(1);
```

## How it was tested

The script was run with Node 24 and Git 2.55 on Windows, in a scratch repo with a constraints file, a source file and two test files on a `main` branch, and a `work` branch for the changes.

| Change on the work branch | Result |
| --- | --- |
| None | `floor-guard: clean`, exit 0 |
| Coverage minimum raised from 80 to 85, LCP budget lowered from 2500 to 2000 | clean, exit 0 |
| Coverage minimum lowered to 70, CLS budget raised to 0.25, measured coverage lowered from 62.4 to 55.0 | three `threshold-loosened` findings, exit 1 |
| A floor bullet deleted | `rule-removed` with the base line |
| An exceptions row added | `new-exception` |
| An assertion removed from a test that stayed, another test file deleted | `assertion-removed` and `test-deleted` |
| A new untracked file, with a space in its name, holding a suppression comment, a not implemented throw, an empty catch and a skipped test | one finding of each kind, with file and line |
| A base ref that does not exist | `could not run`, exit 2 |
| Run outside a git repo | `could not run`, exit 2 |

## Adapting it

- The three patterns, silenced, unfinished and easier, are the only stack-specific part. Add your language's suppression, stub and skip forms. Keep the diff handling, the constraints file checks and the exit codes as they are.
- `.only` is in the easier pattern because a focused test silently skips the rest of the suite. Remove it if your runner already fails on focused tests in CI.
- To exempt a path, keep a small ignore file with one glob per line and check each finding's file against it before flagging, so an exemption is a tracked file and not a loosened rule.
- It is deliberately shallow. It catches the cheap roads to green that agents actually take, not a person determined to hide a change. That is the right trade for a check that runs on every diff. When it outgrows this, move to a dedicated runner.
- Wire it where it is cheap. It needs only git, so it fits the edit loop, a pre-commit hook and CI.

## Related

- [constraint-driven-development.md](constraint-driven-development.md), quality floor, the contract file this guard protects.
- [definition-of-done.md](definition-of-done.md), quality bar, the standing bar behind the floor.
- [executing-a-plan.md](executing-a-plan.md), threshold change, why a changed test or threshold is reported first.
- [../test-first.md](../test-first.md), skipped test, why a test that got easier proves nothing.
- [../code-review.md](../code-review.md), suppression, what a reviewer flags in the same diff.
- [../experiment-loop.md](../experiment-loop.md), guardrail, keeping the guard fixed while the code changes.
- [../retro/fix-levels.md](../retro/fix-levels.md), guard script, why a mechanical check beats a written rule.
