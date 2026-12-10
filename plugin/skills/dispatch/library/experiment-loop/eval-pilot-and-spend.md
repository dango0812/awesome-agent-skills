# Dry run, pilot and spend control for evals

How to test an eval pipeline for free, run a small priced pilot, project the full cost with an error band, ask for approval, and check results before any number leaves the run.

Keywords: eval cost, dry run, stub model, pilot run, cost projection, spend cap, budget cap, spend ledger, reservation, rate limit, quota, seat metered, approval gate, output token budget, retry prompt, results check, shelved eval, eval report, 평가 비용, 드라이 런, 파일럿, 비용 추정, 예산 한도, 지출 기록, 승인, 결과 검증

This file picks up after the preregistration in `eval-preregistration.md` is complete and checked.

## Step 2. A zero cost dry run

Run the whole pipeline over the real development rows with a stub model that costs nothing. Every item on this checklist must pass before the pilot.

| Check | What it proves |
|---|---|
| Price table | Every arm has a price row |
| Output budget | The output token limit is at or above a reasoning floor, about 8,192 tokens. A reasoning model spends output tokens thinking, and a smaller limit cuts off the answer the scorer reads |
| Retry prompt | The exact text sent on a retry is printed in full. A retry with no new text repeats the same failure at the same price |
| Reservation fits the cap | One call, the largest row plus the output budget, priced, fits under the cap. A provider refuses a reservation the cap cannot hold |
| Model tier | Cheaper tier arms only with a stated tier question. Costs recomputed at frontier prices |
| Model generation | No superseded or retired model as an arm |
| Row fields | Every row has the fields the prompt needs. Fix the rows, not the prompt |

Write the dry run result to a file. The pilot refuses to start without a passing one.

## Step 3. The priced pilot

The pilot is uncounted and runs per arm on at most a tenth of that arm's budget. On each arm's own outputs it shows that the part under test ran, that the judge passes its label check there, and that units can be supplied. It draws at least one unit of every type the counted run uses, in an order from a fixed seed that does not depend on the number of workers, so a restart at another concurrency draws the same items. An arm that fails is fixed, or left out and reported as left out.

### The spend ledger

Keep a ledger file in the run folder, guarded by a file lock shared by all workers.

- Reserve before each call. Admit the call only if spent plus reserved plus unknown plus this estimate is at or under the cap.
- Reserve about three attempts per arm for the pilot.
- After each call, settle it with the actual cost from the provider's usage field, or mark it unknown when the call ran on a subscription seat or through a CLI that does not report cost.
- A refused reservation ends the step. Never retry to make room and never split a call to fit.

### Seat metered arms

An arm on a subscription with no extra charge per call is declared at the start. Its attempts hold none of the cap, settle as unknown, and get a "seat metered" line instead of a cost projection. If such an arm turns out to bill a real charge, project it as priced. The first quota or rate limit error on a seat metered arm ends the run. No retry, no new attempt. Release the unstarted reservations.

### The pilot report

Print a spend table and regenerate it at every later gate of the run.

- Spent, reserved and unknown charges.
- The worst case with one call in flight per worker, and the worst case overrun against the cap.
- Per paid arm, its mean cost per item, deviation, projection and band.
- The arms summed. Cost per item, deviation, the projection to the full item count and a 95 percent band.

Stop and report, without asking for approval, when the pilot missed a preregistered bar, when the budget is exhausted, or when the projection exceeds the cap.

## Step 4. The approval ask

First check the model judge. Hand label at least the preregistered number of outputs (development or calibration rows), with each row's arm, and run the agreement check from `eval-grader-integrity.md`. With per arm checking, each arm must meet the bar on its own.

Then price every other paid gate the plan names (another benchmark or eval command that spends) from the project's call plan, without running it. Pass the command text through a file, never through a shell argument. A gate that cannot be priced, has a stale plan, lacks a price or exceeds the cap is not approvable as priced. Only the owner can accept an unpriced gate, with a stated reason.

Present in this order, with nothing before it.

1. The projection line.
2. The spend table.
3. Each gate's price.
4. The pilot's result per bar.
5. The judge agreement line.
6. The plan's decision lines.
7. The stop rules.

Then ask one question.

- A) Run the full item count at the projected cost. Recommended only when the projection is within the cap.
- B) Cut arms or items. Recompute the projection first.
- C) Stop here and keep the pilot results as the record.

Unattended, write this question as a pending approval item and end the run in a "waiting for approval" state. Never approve a priced run yourself.

The approved full run keeps settling every attempt into the same ledger and reprints the spend table at each gate. An exhausted budget stops it. Above 500 dollars it takes the one preregistered look at half the units and stops on its O'Brien-Fleming or futility bound. It takes no other look.

## Step 5. Results

Write the results as one Markdown table, one row per arm identity, with each no-stack row beside its variants. Before any number leaves the run (a report, a status block, a pull request body), check it.

| Refusal | Fix |
|---|---|
| A no-stack row is missing from a table that holds the other arms | Add it. A plan with no stack needs none |
| Model judge numbers without passing labels | Run the judge check first |
| Labels made by a model, with no line naming that model | Name it in the results |
| A zero in a results table that is not a planted, tested counter | Declare and test the counter, or report the zero as unverified outside the tables |
| A failures column with no answer-only column beside it | Add the answer-only count, failures on the final answer by the grader's own rule |

Write the actual paid and metered cost, and the decision the run settled (or "none"), to the private ledger. The public results carry the decision, not the cost.

Open the results file with two or three plain takeaways, what works first, then what did not, each with its number ("We learned X. You should do Y."). Cost appears only as part of a lesson. Nothing appears without a stated reason.

A run that ends null, as a cut, at option C or on an exhausted budget is shelved. Its results file says why, what would reopen it, and where the data is.

## Further hardening for large runs

Not required for every eval, but worth doing as runs grow.

- **Instrument audit.** Read every failing transcript of one development round before freezing the scorer. Check generated test worlds for duplicate identifiers, codes that look like words and generic phrases. Run mutation tests both ways (break a good output, fix a bad one, check the score moves).
- **Steady state.** Background queues empty when a snapshot is taken, and the queue depth recorded as a gate.
- **Sealed paths.** Declare paths the agent must not quote from. Check outputs for long word sequences from them and add a provenance line.
- **Off machine persistence.** Long runs sync their state to another machine on a schedule.
- **Memory preflight.** Concurrency times measured memory per process must stay under about 70 percent of RAM. Refuse to start otherwise.
- **Power tables.** Statements about power and risk cite a committed power calculation, with a sensitivity table over the obvious alternative rules.
- **Soak tests.** Hours of mixed load against a long lived server, with a watchdog for a pinned CPU with no progress.

## Related

- [eval-preregistration.md](eval-preregistration.md), shared keyword spend cap, the plan this step executes.
- [eval-grader-integrity.md](eval-grader-integrity.md), shared keyword judge calibration, the judge check in step 4.
- [model-comparison.md](model-comparison.md), shared keyword dry run, the provider check before a quick comparison.
- [running-the-loop.md](running-the-loop.md), shared keyword unattended run, never approving one's own spending.
- [../split-work/cost-and-models.md](../split-work/cost-and-models.md), shared keyword token cost, counting cost across agents.
- [../handoff/save-note.md](../handoff/save-note.md), shared keyword shelved eval, leaving a note that lets someone reopen the work.
