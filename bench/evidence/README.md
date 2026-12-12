# Benchmark evidence

Each folder holds one benchmark run as it came out: `benchmark.png` and `benchmark.svg` are the chart, `results.json` has every run with each check, and `runs/` has each run's final answer, tool calls and checks. `index.html` shows the files each setup produced. Made by `node bench/evidence.mjs` from `bench/results`.

| Run | Tasks | Setup | Checks passed | Cost per task | Time per task | Subagents per task |
| --- | --- | --- | --- | --- | --- | --- |
| [2026-12-12T04-36-01](2026-12-12T04-36-01/benchmark.png) (regraded, see below) | aicoach, savequeue, shortcuts, tokens | base | 95% (8 runs) | $0.32 | 36 s | 0 |
| [2026-12-12T04-36-01](2026-12-12T04-36-01/benchmark.png) (regraded, see below) | aicoach, savequeue, shortcuts, tokens | skills | 89.5% (5 runs, 3 failed) | $0.99 | 144 s | 4 |
| [2026-12-12T04-36-01](2026-12-12T04-36-01/benchmark.png) (regraded, see below) | aicoach, savequeue, shortcuts, tokens | nopanel | 96.1% (7 runs, 1 failed) | $0.54 | 67 s | 0 |
| [2026-12-12T02-27-11](2026-12-12T02-27-11/benchmark.png) | review8, cachebug | skills | 86.7% (4 runs) | $0.38 | 49 s | 0 |
| [2026-12-12T02-16-08](2026-12-12T02-16-08/benchmark.png) | review8, cachebug | skills | 100% (4 runs) | $0.29 | 31 s | 0 |
| [2026-12-11T14-39-28](2026-12-11T14-39-28/benchmark.png) | review8, cachebug | base | 100% (4 runs) | $0.15 | 16 s | 0 |
| [2026-12-11T14-39-28](2026-12-11T14-39-28/benchmark.png) | review8, cachebug | skills | 100% (4 runs) | $0.27 | 26 s | 0 |
| [2026-12-11T14-39-28](2026-12-11T14-39-28/benchmark.png) | review8, cachebug | superpowers | 100% (4 runs) | $0.20 | 19 s | 0 |
| [2026-12-10T15-52-06](2026-12-10T15-52-06/benchmark.png) | excel, pivot | base | 71.4% (6 runs) | $0.28 | 37 s | 0 |
| [2026-12-10T15-52-06](2026-12-10T15-52-06/benchmark.png) | excel, pivot | skills | 100% (6 runs) | $0.63 | 83 s | 0 |
| [2026-12-08T14-15-25](2026-12-08T14-15-25/benchmark.png) | excel, word | base | 100% (2 runs) | $0.16 | 22 s | 0 |
| [2026-12-08T14-15-25](2026-12-08T14-15-25/benchmark.png) | excel, word | skills | 90.9% (2 runs) | $0.22 | 24 s | 0 |
| [2026-12-08T14-14-15](2026-12-08T14-14-15/benchmark.png) | excel, word | skills | 100% (2 runs) | $0.26 | 32 s | 0 |
| [2026-12-08T14-12-07](2026-12-08T14-12-07/benchmark.png) | excel, word | base | 100% (2 runs) | $0.19 | 36 s | not recorded |
| [2026-12-08T14-12-07](2026-12-08T14-12-07/benchmark.png) | excel, word | skills | 90.9% (2 runs) | $0.27 | 39 s | not recorded |
| [2026-12-08T14-11-05](2026-12-08T14-11-05/benchmark.png) | bugfix, feature | base | 90.9% (2 runs) | $0.15 | 16 s | not recorded |
| [2026-12-08T14-11-05](2026-12-08T14-11-05/benchmark.png) | bugfix, feature | skills | 90.9% (2 runs) | $0.15 | 16 s | not recorded |
| [2026-12-08T14-10-39](2026-12-08T14-10-39/benchmark.png) | email, review, analysis, seo | skills | 100% (4 runs) | $0.11 | 9 s | not recorded |
| [2026-12-08T14-08-05](2026-12-08T14-08-05/benchmark.png) | review, email, analysis, seo | base | 90.5% (4 runs) | $0.17 | 10 s | not recorded |
| [2026-12-08T14-08-05](2026-12-08T14-08-05/benchmark.png) | review, email, analysis, seo | skills | 90.5% (4 runs) | $0.21 | 13 s | not recorded |

**2026-12-12T04-36-01** was graded again on 2026-12-12 with the same checks for every setup; the first grading is in results-first-grading.json. Two checks were too strict for every setup alike: the tool_choice cause now accepts 'tool choice' in words, and a key with keyCode 229 outside a composition may be mapped by its code.
