# Skill eval loop

The full loop for building or improving a skill against test prompts, comparing runs with and without it, grading, benchmarking, human review and iteration.

Keywords: skill eval, eval loop, test prompts, with skill, without skill, baseline run, benchmark, pass rate, assertions, grading, human review, feedback, iteration, skill workspace, timing, tokens, improve a skill, skill creator, 스킬 평가, 벤치마크, 기준 실행, 통과율, 검증 항목, 반복 개선, 사람 검토

## Where you are in the loop

The whole process, in order.

1. Decide what the skill should do and roughly how.
2. Draft it.
3. Write a few realistic test prompts and run an agent with the skill on them, plus a baseline.
4. Evaluate the results with the user, both by reading outputs and by numbers.
5. Rewrite the skill from that feedback and any glaring flaw in the numbers.
6. Repeat until satisfied.
7. Grow the test set and run at a larger scale.
8. Tune the description for triggering. See [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md).

Work out which step the user is at and start there. Someone with an idea starts at 1. Someone with a draft starts at 3. If the user wants to skip formal evals and just iterate by eye, do that, and say in the report what was not measured.

Speak to the user's level. Words like eval and benchmark are usually fine. Explain terms like JSON or assertion in a few words unless the user clearly knows them.

## 1. Capture the intent

If the conversation already shows the workflow, such as "turn this into a skill", pull the answers from it first, such as the tools used, the step order, the user's corrections and the input and output formats. Then ask only for the gaps, and get confirmation before moving on.

Answer four questions.

1. What should the skill let the agent do?
2. When should it load? Which user phrases and situations?
3. What is the expected output format?
4. Should it have test cases? Skills with checkable outputs, such as file transforms, data extraction, code generation or fixed workflow steps, benefit from them. Skills with subjective outputs, such as a writing style or visual design, often do better with human review alone. Suggest the default for the kind of skill and let the user decide.

Then interview for edge cases, formats, example files, success criteria and dependencies. Ask a few questions at a time, the most important first, not a wall of them. Research in parallel where you can, such as existing docs or similar skills, so the user does less work. Do not write test prompts until this part is settled.

Headless, take the answers from the request and the record, pick reasonable defaults for the rest, and list each assumed answer in the report.

## 2. Draft

Write the skill per [skill-anatomy.md](skill-anatomy.md) and [skill-body-patterns.md](skill-body-patterns.md). Then read the draft again with fresh eyes and improve it before any test.

## 3. Test prompts

Write two or three prompts a real user would actually type. Show them to the user and ask whether they look right or need more. Save them as data, without assertions yet.

```json
{
  "skill_name": "example-skill",
  "evals": [
    {
      "id": 1,
      "prompt": "The user's task, as they would type it",
      "expected_output": "What a good result looks like, in words",
      "files": ["evals/files/sample1.pdf"],
      "expectations": []
    }
  ]
}
```

Full record shapes are in [skill-grader-and-comparator.md](skill-grader-and-comparator.md).

## 4. Run with and without, together

Keep results in a workspace folder next to the skill, such as `<skill-name>-workspace/`, with one folder per round (`iteration-1/`, `iteration-2/`) and one per test case inside it. Give each case a descriptive name, not `eval-0`, and use that name for its folder. Create folders as you go.

For each test case, start two runs at the same time, one with the skill and one baseline. Starting them together means they finish together and see the same conditions.

The baseline depends on the job.

- New skill. The same prompt with no skill. Save under `without_skill/`.
- Improving a skill. The old version. Copy the skill to a snapshot folder before editing anything, point the baseline at the snapshot, and save under `old_skill/`.

A run's brief carries the skill path (none for the baseline), the task, the input files or "none", where to save outputs, and which outputs matter, such as "the .docx file" or "the final CSV".

Write a small metadata file per case with its id, name, prompt and assertions (empty for now). If a round uses new or changed prompts, write fresh metadata for those cases rather than assuming it carries over.

If there are no subagents, run each test case yourself, one at a time, by reading the skill and following it. This is weaker, since you wrote the skill and know what it should do, so lean on the human review step and skip the baseline and the numbers. If parallel runs time out, run them one after another.

## 5. Draft assertions while the runs go

Use the waiting time. Draft assertions for each case and explain them to the user. If assertions already exist, review them and explain what each checks.

- An assertion is a statement about the output that can be checked objectively, with a name that says what it checks, so a reader of the results understands it at a glance.
- It must be hard to pass without doing the work. "The file exists" passes for an empty file. "The file has twelve rows and the total in B13 equals the sum of B1 to B12" does not.
- Do not force assertions on subjective qualities, such as tone or visual design. Leave those to human review.
- Prefer a script over judgment for anything a script can check. It is faster, more reliable and reusable across rounds.

Add the assertions to the case metadata and the eval file once drafted.

## 6. Record time and tokens as each run ends

When a run finishes, the host's completion notice often carries its token count and duration. Save them at once to a timing file in that run's folder. Many hosts keep them nowhere else, so if you do not capture them as each run ends, they are gone. Process each notice as it arrives.

```json
{ "total_tokens": 84852, "duration_ms": 23332, "total_duration_seconds": 23.3 }
```

## 7. Grade, aggregate, analyse, show

1. Grade each run against its assertions, with a grader subagent or yourself, following [skill-grader-and-comparator.md](skill-grader-and-comparator.md). Save one grading file per run with each assertion's text, pass or fail and evidence.
2. Aggregate into a benchmark. For each configuration, the mean, standard deviation, minimum and maximum of pass rate, time and tokens, and the difference between configurations. List the with-skill result before its baseline.

```js
// node aggregate.mjs runs.json
// runs: [{ "configuration": "with_skill", "result": { "pass_rate": 0.8, "time_seconds": 40, "tokens": 3800 } }, ...]
import { readFileSync } from 'node:fs';
const runs = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const stats = (xs) => {
  const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n;
  const sd = n > 1 ? Math.sqrt(xs.reduce((a, x) => a + (x - mean) ** 2, 0) / (n - 1)) : 0;
  return { mean: +mean.toFixed(3), stddev: +sd.toFixed(3), min: Math.min(...xs), max: Math.max(...xs) };
};
const summary = {};
for (const config of [...new Set(runs.map((r) => r.configuration))]) {
  const mine = runs.filter((r) => r.configuration === config);
  summary[config] = Object.fromEntries(['pass_rate', 'time_seconds', 'tokens']
    .map((k) => [k, stats(mine.map((r) => r.result[k]))]));
}
const [a, b] = Object.keys(summary); // first seen minus second seen
summary.delta = Object.fromEntries(['pass_rate', 'time_seconds', 'tokens']
  .map((k) => [k, +(summary[a][k].mean - summary[b][k].mean).toFixed(3)]));
console.log(JSON.stringify(summary, null, 2));
```

This ran on Node 24 on 2026-12-08. With two runs per configuration it gave a pass rate of 0.85 with the skill against 0.35 without, a difference of 0.5, using the sample standard deviation.

3. Do an analyst pass over the numbers to find what averages hide, such as assertions that pass with and without the skill (they measure nothing), flaky cases with wide spread, and the time and token cost of the gain. The checklist is in [skill-grader-and-comparator.md](skill-grader-and-comparator.md).
4. Put the results in front of the user before you start revising on your own judgment. That ordering matters, because the user's reading of real outputs is the main signal. Show, for each test case, the prompt, the output (rendered where possible, or the file path to open), the previous round's output collapsed, the grades collapsed, and a place for their comments, with last round's comments shown beneath. Add a second view with the benchmark, per configuration and per case, plus the analyst's notes. A generated static HTML page works anywhere. Without a display, write the page to a file and give the path, or show each case inline and ask "anything you would change?".
5. Collect the comments as one record per run, such as `{ "run_id": "eval-0-with_skill", "feedback": "the chart has no axis labels" }`. An empty comment means the user found it fine.

Headless, nobody reviews. Do the grading and analyst pass, revise only on clear failures, and report that no human review took place.

## 8. Improve the skill

This is the core of the loop. Focus on the cases with specific complaints.

1. Generalise from the feedback. You are iterating on three examples, but the skill will run on thousands of different prompts. A fiddly change that fixes only these cases, or a pile of rigid musts, makes it worse in use. For a stubborn issue, try a different framing or way of working. It is cheap to try.
2. Keep it lean. Remove parts that do not pull their weight. Read the transcripts, not only the outputs. If the skill makes the agent spend time on something unproductive, cut that part and see what happens.
3. Explain the why. Even when the user's feedback is short or annoyed, work out what they actually need and put that understanding into the text. Capitalised always and never, or very rigid structure, are a yellow flag. Reframe with the reason where you can.
4. Look for repeated work across test cases. If every run wrote its own similar helper script or took the same multi-step route, write that script once, put it in the skill's `scripts/` folder and tell the skill to use it.

Write a revision, then read it fresh and improve it again before rerunning. Take the time. This step decides the skill's quality.

## 9. Repeat

1. Apply the changes.
2. Rerun every test case, baselines included, into the next round's folder. For a new skill the baseline stays "no skill". For an existing skill, choose whether the baseline is the version the user came with or the previous round, and say which.
3. Show the results with the previous round alongside.
4. Wait for the user's comments, read them, improve, repeat.

Stop when the user is happy, when all comments are empty, or when rounds stop making meaningful progress.

When the set is stable, grow it and run several repetitions per configuration, three by default, so the spread means something. For noise and keep-or-revert rules, see `experiment-loop`.

## Blind comparison

When the user asks whether the new version is really better, give both outputs to an independent judge without saying which is which, then have a second pass explain why the winner won. Details in [skill-grader-and-comparator.md](skill-grader-and-comparator.md). It needs subagents and is optional. Human review is usually enough.

## Updating an existing skill

- Keep the original name and folder name. A skill installed as `research-helper` stays `research-helper`, not `research-helper-v2`.
- The installed copy may be read only. Copy it to a writable place, edit there, and package from the copy.
- If the host takes a packaged file, build it from the copy and give the user its path.
- When code changes a name or flag that a skill teaches, update the skill in the same change.

## Check before you call it done

- A run without the skill (or with the old one) failed or did worse on the cases that motivated the change.
- Runs with the skill pass, over several repetitions, and assertions that pass both ways have been dropped or replaced.
- The user saw real outputs, or the report says why not.
- The change generalises beyond the test prompts.
- The case that prompted the work was rerun in a fresh session and now goes right.

## Related

- [skill-grader-and-comparator.md](skill-grader-and-comparator.md), grader, blind comparison, record shapes. The judging roles and data used here.
- [skill-testing-with-subagents.md](skill-testing-with-subagents.md), baseline, pressure. The scenario-based test for discipline skills.
- [skill-descriptions-and-discovery.md](skill-descriptions-and-discovery.md), trigger eval. The last step, tuning when the skill loads.
- [skill-editing-and-diet.md](skill-editing-and-diet.md), tasks before cuts. The same loop used to trim a skill safely.
- [skill-from-a-workflow.md](skill-from-a-workflow.md), capture from a session. Where step 1 often starts.
- [../experiment-loop.md](../experiment-loop.md), benchmark, noise band. Measuring a score and keeping only real gains.
- [../verify-work.md](../verify-work.md), evidence, rerun. Proving the result in a fresh session.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md), baseline, spread. Deciding whether a pass rate change is real.
- [../experiment-loop/eval-pilot-and-spend.md](../experiment-loop/eval-pilot-and-spend.md), eval cost, pilot. Running a cheap pilot before many runs.
- [../experiment-loop/model-comparison.md](../experiment-loop/model-comparison.md), several models. Running one skill across models fairly.
- [measuring-a-skill-change.md](measuring-a-skill-change.md), headroom, placebo, noise. Proving a change helps before claiming it.
