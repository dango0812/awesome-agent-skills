# Preregistering a paid eval

How to write down what an eval measures, what each outcome means and when it stops, before any money is spent, so the result cannot be bent after the fact.

Keywords: eval plan, preregistration, preregister, eval design, llm eval, benchmark design, bars, arms, decisions, decoys, stop rules, held-out set, interim look, o'brien-fleming, futility, smoke test, stage 0, quick look, no-skill arm, ablation, 평가 계획, 사전 등록, 평가 설계, 실험 설계, 중단 규칙, 홀드아웃, 미끼 입력, 중간 분석

## The order of work

1. Preregistration. What counts, what each result means, what stops the run.
2. A zero cost dry run. The pipeline works on the real input shapes, with prices in the table.
3. A priced pilot. About three items per arm, settled against real charges, projected with an error band.
4. The approval ask. Only then is the owner asked to approve the full run.

Steps 2 to 4 are in `eval-pilot-and-spend.md`. Grader and judge checks are in `eval-grader-integrity.md`.

## Step 0. Size the question

Name the decision first. Write what you will do differently for each way the result could come out. If no result changes what you do, do not run it.

Then pick the size.

| Kind | Limits | What it may produce |
|---|---|---|
| Quick look | At most about 100 dollars and one day, a three line plan | No published number. It ends in one of three exits named up front, proceed, revise or kill, with one line saying what each would look like |
| Counted run | The full steps in this file and the next two | A number that gets published, or a decision to ship or cut |

A quick look that iterates on a skill or prompt picks its tasks from a smoke check where the baseline passes less than 75 percent, so there is room to improve.

Anything that publishes a number or ships a cut is a counted run.

A counted run that will cost 500 dollars or more first runs a smoke check (stage 0) costing under 25 dollars. It must show two things.

- The part under test is actually used, without being told to, on at least half of the tasks. A skill that never triggers cannot show an effect.
- The baseline passes less than 75 percent of tasks. If the baseline already passes nearly everything, no gain can show.

The dollar figures are one team's defaults. Scale them to your budget, but keep the idea. A cheap check that the effect can show at all, before the expensive run.

## Boundaries

- Spend nothing before the pilot, and in the pilot only what the spend ledger admits. A reservation the ledger refuses ends the step. Never retry to make room and never split a call to slip under the cap.
- The preregistered text is frozen once the pilot starts. A bar, arm, decoy, blinding rule or stop rule changed after a priced call makes a new eval with a new preregistration.
- Held-out sets named in the plan are never read during development, pasted into a prompt or summarized. The dry run reads development rows only.
- Cost admission is an estimate. Token price tables usually cover standard text tokens and leave out cache writes, tool fees, service tier and long context multipliers, media tokens and subscription (seat) metered runs. Reconcile with actual charges when each call settles, and keep unknown charges visible in every spend table.
- An unattended run never approves a priced run by itself. It writes the approval question as a pending gate and stops.

## The preregistration file

Every section is required and must be filled. Placeholder comments do not count.

| Section | What it holds |
|---|---|
| Bars | A `lesson:` line naming the public lesson the run is after, then one line per metric with name, pass bar and direction |
| Decisions | One `if <result>: <what we do>` line per way the run can come out. At least two, with different actions |
| Arms | One line per arm. The arm identity first (`<model>` or `<model>#<setup>`), its settings and its cost per item |
| Comparison | Whether any arm loads a skill stack or instruction set. If none does, a line saying why no bare arm is needed |
| Models | Every other model the run starts, such as a reader or a user simulator. A competitor system tested as its vendor ships it names its built in model here |
| Scoring | `judge: none`, or the judge model with its label count, agreement bar, per arm checking and reasoning effort. With two or more arms, a paired comparison, a 95 percent interval and the smallest detectable difference |
| Pilot | Per arm, uncounted. Its share (at most 10 percent of that arm's budget), what ran, the judge check, whether units can be supplied, every unit type, and a seed for the draw order that does not depend on the number of workers |
| Cost | The paid amount as a plain dollar figure (no "k", no ranges, no arithmetic), the meter, and a private ledger file that will get the actual cost and the decision it settled |
| Interim look | Only above 500 dollars. One look at 50 percent of units, with O'Brien-Fleming bounds and a futility rule |
| Decoys | Inputs the scorer must reject or score low. How many, how they were made, what a decoy pass proves |
| Stop rules | The spend cap, a bar missed in the pilot, a scorer below its agreement bar, the budget exhausted, the first quota or rate limit error on a seat metered arm |
| Held-out exposure | Every held-out set the plan touches, its prior exposure (which runs, which models), how each task machine was checked for answers, and how any grader that runs git in the agent's repo treats it as hostile |
| No-stack arm | Required when any arm loads a skill stack (below) |
| Blinding | The fixture root and the judge's labels (see `eval-grader-integrity.md`) |
| Diagnostics | Only if the summarizer counts diagnostics (below) |

## Arms

- Test the models people will actually use, which usually means current frontier models. Add a cheaper tier only with a stated question about that tier.
- Never use a model the provider has superseded or retired, unless the point is to test a competitor's product as its vendor ships it. Then name that model and say why.
- If the project has a model policy file (allowed and denied models per scope), follow it. A refused arm is replaced, never argued past.
- Price every arm per item from the provider's current pricing page. An arm without a price is priced or dropped before the dry run.
- An arm identity such as `<model>#no-stack` is priced by its model and gets its own pilot attempts. The same identity twice is an error.

## The no-stack arm

A head to head where any arm loads a skill stack or instruction set (review variants, preamble setups, trimmed skill sets, a model panel under a stack) also runs each model with no stack at all. Otherwise you cannot tell what the stack adds.

The bare arm gets the same input rows, the task text only as its prompt, the same tools, the same kind of panel, trials, judge and labels. Its row sits beside the variants in the results. The stack is not installed for it and is hidden from the run agent, and file reads are audited per arm. An arm that read a stack file is contaminated and gets zero credit.

## Decoys

Inputs the scorer must reject or score low. Write how many there are, how they were made, and what passing them proves. A scorer that passes a decoy is broken, and every score it gave is suspect.

## Diagnostics and planted cases

When the summarizer counts things (errors, refusals, skipped steps), declare them before freezing.

- The summarizer command, with a placeholder for the fixture path.
- A synthetic fixture file of records.
- One row per diagnostic with the count the fixture is built to produce. The summarizer's last output line is one JSON object of counts.

Run the summarizer on the fixture and check every count matches. Any count the results might report as zero gets a planted case. Its fixture holds at least one, so the expected count is one or more and the counter is shown to work. A zero from an untested counter is reported as unverified, outside the results tables.

## Checks the plan must pass

1. **Decisions before spend.** Each result names a different action. If every result leads to the same action, the eval changes nothing.
2. **A checked judge.** See `eval-grader-integrity.md`. Another family than every arm, at least 100 hand labels at a kappa of 0.6 or better, a paired comparison with a 95 percent interval and the smallest detectable difference stated now.
3. **Loop checks.** The pilot, cost, interim look (above 500 dollars) and stage 0 (500 dollars or more) sections are filled. The judge's per arm check and effort are set. Any arm that aims for a smaller change or less code has a regression test bar beside it, because a shorter diff can come from skipping the test. The held-out section says how answers on task machines were checked and how the grader treats the agent's repo.

## The interim look

Above 500 dollars, plan exactly one look at half the units, and no other. Stop early only at the bound.

With O'Brien-Fleming bounds for two looks at a two sided 5 percent level, stop for effect at the halfway look only if the test statistic exceeds 2.797 in absolute value (a nominal p of about 0.005). At the end, the bound is 1.977 (nominal p about 0.048). A simulation in this card's lab confirmed the pair keeps the overall false positive rate at 5 percent. Also write a futility rule, such as stopping when the halfway difference points the wrong way by more than a stated amount.

Taking unplanned extra looks and stopping when the numbers look good inflates false positives. That is why the look is fixed in advance.

## When the run ends without a result

A run that ends null, as a cut, at the "stop here" option of the approval ask, or on an exhausted budget is shelved work. Before closing it, write in its results file why it is shelved, what would reopen it and where the data is, and link that from the verdict.

## Related

- [eval-pilot-and-spend.md](eval-pilot-and-spend.md), shared keyword eval plan, the dry run, pilot, approval and results checks.
- [eval-grader-integrity.md](eval-grader-integrity.md), shared keyword decoys, judge calibration, grader locking and blinding.
- [model-comparison.md](model-comparison.md), shared keyword llm eval, the quick informal comparison.
- [noise-and-baselines.md](noise-and-baselines.md), shared keyword baseline, noise and significance for timings.
- [../retro/skill-eval-loop.md](../retro/skill-eval-loop.md), shared keyword with skill, without skill, the eval loop for a single skill.
- [../retro/skill-grader-and-comparator.md](../retro/skill-grader-and-comparator.md), shared keyword llm judge, grader and blind comparator roles.
- [../write-plan/definition-of-done.md](../write-plan/definition-of-done.md), shared keyword pass fail criteria, writing bars that can fail.
