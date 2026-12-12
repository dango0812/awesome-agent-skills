# Measuring a skill or prompt change honestly

How to tell whether a change to a skill, card, prompt or instruction file really makes an agent better, using real tasks, a measured noise floor, a placebo arm and only the checks that can tell the arms apart.

Keywords: measure a skill change, skill benchmark, prompt change, a/b test, with and without, off on placebo, placebo arm, task set, hardest failures, headroom, ceiling effect, noise floor, repeated baseline, non-discriminating checks, preregister, expected effect, model version, cli version, results ledger, rejected changes, adherence, 스킬 효과 측정, 프롬프트 변경 평가, 플라시보, 천장 효과, 기준선 반복, 노이즈, 사전 등록, 변별력 없는 검사, 벤치마크 기록

A change to agent instructions can look better for three reasons that have nothing to do with its content. The tasks are too easy, so every version scores full marks. The runs are noisy, so a lucky draw reads as a gain. Or any extra careful-sounding text makes the agent slower and more thorough, so the specific words did nothing. This file is the procedure that rules out all three before anyone claims an improvement. The general eval loop for building a skill is in [skill-eval-loop.md](skill-eval-loop.md). The statistics and preregistration format live in `experiment-loop`.

## A worked example from this skill set's own benchmark

These are the numbers that taught the lesson, read from the result files and rechecked with the filter script further down.

- 2026-12-11, Claude Code 2.1.296, result file listing the models `claude-opus-5-5` and `claude-haiku-5-5`. Two code tasks picked because they looked hard, a diff review with eight planted defects and a cache bug with a second hidden cause. Three arms (no skills, this skill set, another popular skill set), two runs each. Every arm passed all 15 checks in every run. The skill set's arm cost about 1.8 times the bare arm per run. The run proved one thing only. The tasks were too easy for the model, so they could not show whether the skills help.
- 2026-12-10, same CLI. An Excel task and a pivot task, three runs per arm. Of 14 checks, 10 came out the same in every run of both arms. The 4 that separated the arms were all on the pivot task (bare 0 of 3, skills 3 of 3). The headline of 71.4 against 100 rested on one task, and the Excel task's six checks added nothing but denominator. The skills arm cost about 2.25 times as much.
- 2026-12-08, one run per task. Two document runs gave 90.9 for the skills arm against 100 for the bare arm, each time on a different check (once the Word task, once the Excel task). A run of the skills arm alone, taken between them, gave 100. That swing is noise, not a regression, and one run per task could not tell the two apart.

The rule that came out of it. Before comparing anything, confirm the bare arm fails some of the tasks, and score only the checks that can tell the arms apart.

## 1. Build the task set

1. Take 20 to 30 real tasks. Pull them from actual requests, tickets, chat logs or session transcripts, phrased the way people typed them, with their real files. Do not write toy tasks shaped to fit the change, because the change will then pass by construction.
2. Add the hardest current failures. Every case where an agent recently got it wrong goes in, found with [session-harvest.md](session-harvest.md) or [session-forensics.md](session-forensics.md), and so does the case that prompted the change. These are the only tasks where an improvement can show.
3. Add guard tasks the change should not affect, and near misses where the skill should stay quiet. They catch harm. Label every task as target, guard or near miss.
4. Label each task with its area. A gain in one area must not be reported as a general gain.
5. Freeze the set before the first paid run. Record its version or a hash of the folder. Keep about a third aside, unseen, for the final confirmation run after any tuning.

Why 20 to 30. With fewer, one task carries the whole average, as the pivot task did above. With more, the cost grows faster than the insight for most teams. Be honest about what this size can detect, which section 4 shows how to compute.

## 2. Check headroom before comparing

1. Run the off arm (no change) on every task once.
2. A task the off arm passes on every check is a guard, not a target. It protects against harm but cannot show a gain. Move it to the guard group and leave it out of the gain score.
3. If fewer than about a third of the targets leave room to improve, the set is too easy for this model. Make the tasks harder in the ways real work is hard, such as more files, a trap in the data, a second cause, an ambiguous request or a long history. Do not make them obscure. A weaker model is a different question, so switch models only if that is the question.
4. If the failure the change is meant to fix does not show up in the off arm at all, stop. There is nothing to fix on these tasks. Find cases where it does fail, or drop the change and say why. A change that ships with no reproduced failure is a guess.

## 3. Measure the noise before the change exists

1. Run the off arm several times on every target, three at least and five for a close call. Record each run's score per task, tokens, turns, time and cost.
2. The spread between those runs is the noise floor. A later difference smaller than it is no difference, whatever the averages say. Token counts usually spread far more than pass rates, so judge them separately.
3. For a stricter floor, run two identical copies of the setup through the same harness (an A/A run). If they differ, the harness or the scoring is broken. Fix that first.
4. Interleave the arms run by run (off, on, placebo, then rotate who goes first). Never run all of one arm and then the next. API load, rate limits and time of day change results, and a batched design cannot separate them from the change.
5. Read each run's arm from what the run itself recorded, such as which skill files its trace opened, never from launch order. Check one run per arm before the full batch to prove the off arm really sees no skill and the on arm really loads it. If a run's own record cannot confirm which arm it belongs to, leave that run out of the scoring and say how many you left out.

The method for spreads, interleaving and rank tests is in [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md). The A/A check is in [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md).

## 4. Preregister the expected effect

Before running the on arm, write a short file and commit it or save it with a date. A threshold picked once the numbers are in tends to land wherever the numbers happen to be.

```markdown
# Prereg: <change name>, <date>
Change: <commit or diff hash>, targets <the failure, with the case that showed it>
Expected effect: <which checks on which tasks move, which way, about how far>
  e.g. planted-defect recall on the review targets from about 5 of 8 to 7 of 8; guards unchanged
Primary metric: <exactly as the summarizer computes it>
Bar: <smallest gain worth the cost>, cost ceiling <tokens or dollars per task>
Arms: off = <old version or none>, on = <change>, placebo = <how it was made>
Runs: <per task per arm>, interleaved; broken run = <empty transcript, error exit, harness death>
Decisions:
  bar met, guards unchanged: keep
  inside the noise floor: revert, or keep for a stated reason that is not performance
  any guard worse: revert
  placebo matches on: keep only the cheapest text that gets the effect
```

How many runs the bar needs. For a pass rate, runs per arm for 80 percent power at a two-sided 5 percent level is about 7.85 times (p1 times (1 minus p1) plus p2 times (1 minus p2)), divided by the squared gap. A continuity correction, which many power tools apply, adds roughly another tenth to a fifth. Computed with the script below.

| Off arm rate | Hoped-for rate | Runs per arm, plain | With continuity correction |
|---|---|---|---|
| 0.5 | 0.7 | 91 | 101 |
| 0.6 | 0.8 | 79 | 89 |
| 0.7 | 0.9 | 59 | 69 |
| 0.58 | 0.88 | 31 | 37 |

So 25 tasks times 3 runs, 75 runs per arm, can detect a gain of about 20 to 22 points from a starting rate of 0.5 to 0.6, and nothing smaller. Runs of the same task are not independent, so the honest sample lies somewhere between the task count and the run count. If the runs you can pay for are too few to show the gain that matters, fix the plan (more tasks, a measure that shifts more from run to run, a bigger change to test) and do not soften how you read a small result. The full preregistration format is in [../experiment-loop/eval-preregistration.md](../experiment-loop/eval-preregistration.md).

```js
// node power.mjs <p1> <p2>          runs per arm, 80 percent power, two-sided 5 percent
// node power.mjs wilson <passes> <runs>
const [a, b, c] = process.argv.slice(2);
if (a === 'wilson') {
  const k = +b, n = +c, z = 1.959964, p = k / n;
  const mid = (p + z * z / (2 * n)) / (1 + z * z / n);
  const half = (z / (1 + z * z / n)) * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  console.log(`${k}/${n}: ${(100 * Math.max(0, mid - half)).toFixed(1)}% to ${(100 * Math.min(1, mid + half)).toFixed(1)}%`);
} else {
  const p1 = +a, p2 = +b, d = Math.abs(p2 - p1);
  const n = (1.959964 + 0.841621) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / d ** 2;
  const corrected = (n / 4) * (1 + Math.sqrt(1 + 4 / (n * d))) ** 2; // continuity correction
  console.log(`plain ${Math.ceil(n)} per arm, with continuity correction ${Math.ceil(corrected)} per arm`);
}
```

This ran on Node 24 on 2026-12-12. `node power.mjs 0.6 0.8` printed 79 and 89. `node power.mjs wilson 3 3` printed 43.9% to 100.0%, which is why three clean runs prove little.

## 5. Run three arms, off, on and placebo

| Arm | What it gets | What it tells you |
|---|---|---|
| Off | No skill, or the old version when improving an existing one. When any arm loads a skill stack, also keep a bare arm with no stack | Where the agent stands today |
| On | The change | The effect plus any effect of extra text |
| Placebo | Text of the same length (within about a tenth), position, tone and firmness, loaded the same way, but without the specific content the change claims works | The effect of having more careful-sounding text at all |

Ways to build a placebo.

- A new rule section. Replace it with a section of equal length that restates general good practice the skill already holds, or generic advice such as checking the work before finishing.
- A whole new skill. Keep its name and description so it loads the same way, and fill the body with neutral, generic guidance of the same size.
- A rewording. Paraphrase the old wording to the new length without the new idea.

Reading the three together.

| Result | Meaning |
|---|---|
| On beats off, placebo about equal to off | The content works |
| On and placebo both beat off by about the same | Any extra text, or the extra turns it causes, did it. A short generic reminder may do the same for less |
| On about equal to off | No effect at this sample size |
| Placebo beats on | The specific content hurts |

A placebo matters most for discipline wording, because text that only says to be thorough already changes how many tool calls an agent makes.

## 6. Grade only what the change adds

1. Tie each check to a claim of the change or to a guard. A check for something every arm already does, such as the output file existing, is a sanity gate. A run that fails it is broken or regressed, but it does not count toward the gain.
2. Drop checks that every run of every arm passes, or every run of every arm fails. They add the same amount to each side, so they shrink the visible gap and inflate the score. Dropping them cannot favor either arm, since they move both sides equally. Write this rule into the preregistration so it is not chosen after the fact.
3. A check every arm fails is still a finding. The change did not fix it. List it as the next target, not as noise.
4. Report how many checks discriminated out of how many. If none did, the run measured nothing, as in the 2026-12-11 example.
5. Grade adherence apart from outcome. Did the agent follow the process (opened the matching skill or topic files, ran the check, wrote the plan) and did it get the right result. Take adherence from the trace, meaning tool calls and files opened, never from the agent's own account. A reference file being available does not prove it was read.
6. Record the cost per task for every arm, in tokens, turns, time and money. A gain that doubles the cost has to be weighed, not assumed.
7. Prefer checks a script decides. A model judge must first prove it can tell good from bad, see [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md).
8. Write the checks from what a careful expert would demand of the task, before reading the change, ideally by someone other than its author. Checks copied from the skill's own wording favor the skill.

This filter reads per-run check results, drops each check that passed in every run of every arm or failed in every run of every arm, and lists the rest with each arm's count. A kept check is not yet proof of a difference. Look at its counts, since 2 of 3 against 2 of 3 is kept but separates nothing.

```js
// node discriminate.mjs <results.json>
// rows: [{ "task": "review8", "mode": "base", "checks": [["finds the SQL injection", true], ...] }, ...]
import { readFileSync } from 'node:fs';
const data = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const rows = Array.isArray(data) ? data : data.rows;
const table = new Map(); // "task | check" to { mode: [passes, runs] }
for (const r of rows) for (const [name, ok] of r.checks || []) {
  const key = `${r.task} | ${name}`, cell = (table.get(key) ?? table.set(key, {}).get(key));
  const [p, n] = cell[r.mode] ?? [0, 0];
  cell[r.mode] = [p + (ok ? 1 : 0), n + 1];
}
const kept = [], dropped = [];
for (const [key, cell] of table) {
  const rates = Object.values(cell).map(([p, n]) => p / n);
  const same = rates.every((x) => x === 1) || rates.every((x) => x === 0);
  (same ? dropped : kept).push({ key, ...Object.fromEntries(Object.entries(cell).map(([m, [p, n]]) => [m, `${p}/${n}`])) });
}
console.log(`checks: ${table.size}, discriminating: ${kept.length}, dropped (every arm all pass or all fail): ${dropped.length}`);
for (const k of kept) console.log('keep', JSON.stringify(k));
```

It ran on Node 24 on 2026-12-12 against the two result files above. The 2026-12-11 file gave 15 checks, 0 discriminating. The 2026-12-10 file gave 14 checks, 4 discriminating, all on the pivot task.

## 7. Read the result honestly

- Report per arm the pass rate on discriminating checks with a Wilson interval, the guard results, and the cost per task. Put the off arm and the placebo beside the on arm, never the on arm alone.
- A tie at full marks means no regression was detected. It never means improved.
- When the interval for the gap between arms includes zero, report that plainly as the result. Beside it, give the number of runs per arm the observed gap would need before it could be confirmed, so nobody fills the silence with a story.
- Look task by task. When one task carries the whole gain, the finding is about that task.
- Three passes out of four runs is an anecdote, not a rate. Mark groups that small as too small to rank.
- Rerun the case that prompted the change in a fresh session and confirm it now goes right, see `verify-work`.

## 8. Record the result with its date, model and CLI

Results go stale when the model, the CLI or the harness changes. Append a record to a results ledger in the repository, such as `evals/results.md` or the skill's own eval log, for kept and rejected changes alike. A rejected attempt saves the next person from trying it blind.

```markdown
## 2026-12-11 <change name>, rejected
Change: <commit>  Harness: <commit>  Task set: <version or hash>
Model: <id exactly as the CLI reported it>  CLI: <name and version>
Arms: off, on, placebo; <runs> runs per task per arm, interleaved
Checks: <discriminating> of <total> discriminated; dropped <n> (all pass) and <n> (all fail)
Score on discriminating checks: off <x> [<low>, <high>], on <y> [...], placebo <z> [...]
Guards: <unchanged, or which got worse>
Cost per task: off <a>, on <b>, placebo <c>
Decision: <keep or revert>, because <the preregistered rule that fired>
Raw results: <path>
```

Keep a one-word evidence status per skill beside the ledger, such as helps, no difference, safety only, or untested, and re-measure before quoting an old status after a model or CLI upgrade.

## Headless runs

- Do the cheap steps without asking. Headroom check, noise runs on a few targets, the discrimination filter.
- Use these defaults unless the owner set others. Three runs per task per arm, off, on and placebo arms, interleaved, the bar at the noise floor plus the smallest gain the request names.
- Never spend past a budget the owner stated. If no budget is stated and the full run is costly, run the pilot only and report what the full run would cost and could detect.
- State every chosen default and every unmeasured part in the report.

## Common mistakes

- Comparing on tasks the bare agent already aces, then reading the tie as proof the change is harmless and helpful.
- One run per arm, or a baseline measured on a different day and not interleaved.
- No placebo, so a longer prompt gets credit that any longer prompt would earn.
- Keeping checks every arm passes, which squeezes a real gap into a small percentage.
- Grading the agent's summary of what it did instead of the trace.
- Tuning the change on the same tasks used to claim the win.
- Quoting a result without its date, model and CLI version.

## Related

- [skill-eval-loop.md](skill-eval-loop.md), with and without, benchmark. The build loop this measurement plugs into.
- [skill-grader-and-comparator.md](skill-grader-and-comparator.md), non-discriminating assertion, blind comparison. The grading roles and record shapes.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), baseline, pressure. Reproducing a failure before writing the fix.
- [skill-editing-and-diet.md](skill-editing-and-diet.md), tasks before cuts. The same honesty when trimming a skill.
- [session-forensics.md](session-forensics.md), adherence, trace. Scoring whether the process was followed in each run.
- [learning-loop.md](learning-loop.md), lesson record. Where a measurement lesson like the example above gets stored.
- [context-cost.md](context-cost.md), holdout, savings. Measuring a change whose goal is lower cost.
- [../experiment-loop/eval-preregistration.md](../experiment-loop/eval-preregistration.md), preregister, arms, no-stack arm. The full plan format.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md), noise floor, interleaving. Reading spreads.
- [../experiment-loop/eval-grader-integrity.md](../experiment-loop/eval-grader-integrity.md), A/A test, judge calibration. Keeping the grader honest.
- [../experiment-loop/eval-pilot-and-spend.md](../experiment-loop/eval-pilot-and-spend.md), pilot, eval cost. Spending in stages.
- [../data-analysis/hypothesis-tests-and-power.md](../data-analysis/hypothesis-tests-and-power.md), Wilson interval, sample size. The statistics behind the tables.
