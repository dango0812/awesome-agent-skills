# Baselines and noise

How to take a baseline that later runs can be compared with, measure the run to run spread, and decide whether a difference is real.

Keywords: baseline, noise, noise band, variance, run to run variation, median, range, interleaving, alternating runs, warmup, cold cache, rank sum test, mann-whitney, statistical significance, benchmark noise, flaky benchmark, ab test, 기준선, 노이즈, 편차, 분산, 중앙값, 범위, 교차 실행, 워밍업, 순위합 검정, 통계적 유의성, 벤치마크

## The rule in one line

A difference smaller than the spread between repeated runs of the same code is no difference.

## Taking a baseline

1. Run the untouched code with the exact command, data, build mode and machine that later runs will use.
2. Run it at least five times. Twice is the floor for a quick loop. Use five or more when the call is close or the metric is noisy.
3. Record the median and the range (min and max) of each metric, the run count, the time, the branch and commit, and the biggest contributors (slowest stages, largest files).
4. Save it as the current baseline and also as an immutable copy with a timestamp in the name, so you can see trends later.
5. Never overwrite the baseline outside an explicit baseline step. Later runs are saved as runs, not as the baseline.

A stored baseline that lacks a run count counts as one run. One run on either side makes any comparison inconclusive. Say so and take a fresh baseline.

A baseline of zero makes a percentage change meaningless. Report the absolute change instead, and still apply absolute thresholds.

## Why the first run lies

The first run after a start pays for cold caches, lazy initialization, JIT compilation, disk reads and process startup. In a check on this card's lab machine, the first page load in a fresh browser took about 530 ms to the first byte, and the next four took 125 to 140 ms. Do one warmup run per side and do not record it, or record it and leave it out of the median.

## Interleave the sides

Run A, B, A, B rather than all of A then all of B. Warmup, thermal throttling, background jobs and cache state then hit both sides alike. On a busy machine this matters more than run count. Check load before you start. On Linux `uptime` and `nproc`, on Windows Task Manager or `Get-Counter '\Processor(_Total)\% Processor Time'` in PowerShell. If the machine is busy, interleave and say so in the report.

A stored baseline from earlier cannot be interleaved with today's run. Compare the delta against both sides' ranges instead, and prefer a fresh interleaved baseline for any close call.

## Reading the spread

| Situation | Verdict |
|---|---|
| Delta smaller than either side's range | No measurable difference, whatever threshold it crosses |
| Ranges do not overlap, five or more runs each | Likely real. Still name the limiter (see `vet-the-number.md`) |
| Ranges overlap but medians differ | Close call. Run more, then use a rank test |
| Ranges very wide | The measurement is too noisy. Fix the setup (quieter machine, longer runs, more samples per run) before comparing |

## A rank test for close calls

The Mann-Whitney U test (also called the rank sum test) compares two sets of timings without assuming they are normal. Use the harness's own statistics if it has them. Otherwise this Node script times two commands, interleaved, and prints medians, ranges and the test. It was run on Node 24 for this card.

```js
// abtest.mjs. Usage: node abtest.mjs "<command A>" "<command B>" [runs]
import { execSync } from 'node:child_process';

const [a, b, n = '5'] = process.argv.slice(2);
const runs = Number(n);
const time = (cmd) => { const t = process.hrtime.bigint(); execSync(cmd, { stdio: 'ignore' }); return Number(process.hrtime.bigint() - t) / 1e6; };

time(a); time(b); // one warmup each, not recorded
const A = [], B = [];
for (let i = 0; i < runs; i++) {
  if (i % 2 === 0) { A.push(time(a)); B.push(time(b)); } else { B.push(time(b)); A.push(time(a)); }
}

const median = (xs) => { const s = [...xs].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const range = (xs) => [Math.min(...xs), Math.max(...xs)];

// Mann-Whitney U, normal approximation with tie correction, two-sided.
const mannWhitney = (x, y) => {
  const all = [...x.map((v) => [v, 0]), ...y.map((v) => [v, 1])].sort((p, q) => p[0] - q[0]);
  const ranks = new Array(all.length);
  let tie = 0;
  for (let i = 0; i < all.length;) {
    let j = i; while (j + 1 < all.length && all[j + 1][0] === all[i][0]) j++;
    const r = (i + j + 2) / 2; for (let k = i; k <= j; k++) ranks[k] = r;
    const t = j - i + 1; tie += t ** 3 - t; i = j + 1;
  }
  const n1 = x.length, n2 = y.length, N = n1 + n2;
  const r1 = all.reduce((s, p, i) => s + (p[1] === 0 ? ranks[i] : 0), 0);
  const u = r1 - n1 * (n1 + 1) / 2;
  const sd = Math.sqrt(n1 * n2 / 12 * ((N + 1) - tie / (N * (N - 1))));
  const z = (u - n1 * n2 / 2) / sd;
  const erf = (v) => { const s = Math.sign(v); v = Math.abs(v); const t = 1 / (1 + 0.3275911 * v); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-v * v)); };
  return { u, z, p: 1 - erf(Math.abs(z) / Math.SQRT2) };
};

const fmt = (xs) => `median ${median(xs).toFixed(1)} ms, range ${range(xs).map((v) => v.toFixed(1)).join(' to ')} ms`;
console.log('A', fmt(A));
console.log('B', fmt(B));
const mw = mannWhitney(A, B);
console.log(`rank-sum U=${mw.u} z=${mw.z.toFixed(2)} p=${mw.p.toFixed(3)} (normal approximation, rough below about 8 runs per side)`);
```

How to read it. A p value under 0.05 says the two sets of timings are unlikely to come from the same distribution. It does not say the gain matters (see question 6 in `vet-the-number.md`). With five runs per side the smallest possible two-sided p is about 0.008, so five runs can only detect a clean separation. Use eight or more runs per side when the gap is small.

On the lab machine, two identical Node startups ranged from 400 ms to 1.4 s across eight runs. That is the kind of spread that makes single runs worthless.

## Benchmarks that flake in CI

Shared CI runners are noisy. Do not gate on a single run. Compare the median of several runs, compare a trend over several builds, or gate on deterministic numbers such as bundle bytes, which do not vary with load.

## After a guard fires

When a regression check or monitor fires, take a fresh baseline before proposing a fix. The old baseline may no longer describe the code or the environment.

## Related

- [vet-the-number.md](vet-the-number.md), shared keyword run to run variation, question 5 and the report format.
- [loop-setup.md](loop-setup.md), shared keyword baseline run, where the first baseline is taken.
- [web-page-benchmark.md](web-page-benchmark.md), shared keyword median, five runs per page and range based thresholds.
- [eval-grader-integrity.md](eval-grader-integrity.md), shared keyword noise, the A/A noise check for evals.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md), shared keyword flaky, telling a flake from a real failure.
- [../retro/skill-testing-with-subagents.md](../retro/skill-testing-with-subagents.md), shared keyword variance, repeated runs when testing instructions.
